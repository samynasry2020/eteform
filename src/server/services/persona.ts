/**
 * Persona identity verification integration.
 *
 * Used by the Eteform ACSP evidence workflow: when a director is marked
 * `verification_source = acsp_eteform`, admin sends the client a link that
 * loads the Persona embedded flow on our own domain (see
 * /verify/persona/[inquiryId]). The result comes back over the webhook and
 * is stored on the director JSON (Order.directors[i].persona_*).
 *
 * White-label notes:
 * - The user-facing URL stays on eteform.com (embedded flow), not withpersona.com.
 * - Brand (logo, colors, fonts) is set on the Persona Inquiry Template.
 * - On sandbox / Startup tier a small "Powered by Persona" footer is shown
 *   inside the flow — removing it fully requires an enterprise plan.
 *
 * Docs:
 * - https://docs.withpersona.com/creating-inquiries.md
 * - https://docs.withpersona.com/embedded-flow
 * - https://docs.withpersona.com/webhooks-best-practices.md
 */

import { createHmac, timingSafeEqual } from "crypto";
import { readFile } from "fs/promises";

const SECRETS_FILE =
  process.env.PERSONA_SECRETS_PATH?.trim() || "/root/secrets/persona.env";

const PERSONA_API_BASE = "https://api.withpersona.com/api/v1";
const PERSONA_API_VERSION = "2023-01-05";

export type PersonaEnvironment = "sandbox" | "production";

export type PersonaConfig = {
  configured: boolean;
  environment: PersonaEnvironment;
  hasApiKey: boolean;
  environmentId: string | null;
  templateId: string | null;
  hasWebhookSecret: boolean;
  publicOrigin: string | null;
};

export type PersonaInquiryStatus =
  | "created"
  | "pending"
  | "completed"
  | "expired"
  | "failed"
  | "needs_review"
  | "approved"
  | "declined"
  | "unknown";

export type PersonaInquiry = {
  id: string;
  status: PersonaInquiryStatus;
  referenceId: string | null;
  createdAt: string | null;
  completedAt: string | null;
  decisionedAt: string | null;
  oneTimeLink: string | null;
  sessionToken: string | null;
};

let fileCache: Record<string, string> | null | undefined;

async function loadSecrets(): Promise<Record<string, string> | null> {
  if (fileCache !== undefined) return fileCache;
  try {
    const text = await readFile(SECRETS_FILE, "utf8");
    const out: Record<string, string> = {};
    for (const line of text.split("\n")) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eq = trimmed.indexOf("=");
      if (eq <= 0) continue;
      const key = trimmed.slice(0, eq).trim();
      let val = trimmed.slice(eq + 1).trim();
      if (
        (val.startsWith('"') && val.endsWith('"')) ||
        (val.startsWith("'") && val.endsWith("'"))
      ) {
        val = val.slice(1, -1);
      }
      out[key] = val;
    }
    fileCache = out;
    return out;
  } catch {
    fileCache = null;
    return null;
  }
}

function envValue(name: string): string | null {
  const v = process.env[name]?.trim();
  return v || null;
}

async function resolveSecret(name: string): Promise<string | null> {
  const fromEnv = envValue(name);
  if (fromEnv) return fromEnv;
  const file = await loadSecrets();
  return file?.[name]?.trim() || null;
}

export async function getPersonaConfig(): Promise<PersonaConfig> {
  const apiKey = await resolveSecret("PERSONA_API_KEY");
  const environmentId = await resolveSecret("PERSONA_ENVIRONMENT_ID");
  const templateId = await resolveSecret("PERSONA_INQUIRY_TEMPLATE_ID");
  const webhookSecret = await resolveSecret("PERSONA_WEBHOOK_SECRET");
  const envRaw = (await resolveSecret("PERSONA_ENV")) || "";
  const environment: PersonaEnvironment =
    envRaw.toLowerCase() === "production" ||
    (apiKey?.startsWith("persona_live_") ?? false) ||
    (apiKey?.startsWith("persona_production_") ?? false)
      ? "production"
      : "sandbox";
  const publicOrigin =
    envValue("NEXT_PUBLIC_SITE_URL") ||
    envValue("PERSONA_PUBLIC_ORIGIN") ||
    "https://eteform.com";
  return {
    configured: Boolean(apiKey && templateId),
    environment,
    hasApiKey: Boolean(apiKey),
    environmentId,
    templateId,
    hasWebhookSecret: Boolean(webhookSecret),
    publicOrigin,
  };
}

/** Public status for the admin UI — never leaks the API key. */
export async function getPersonaPublicStatus() {
  const cfg = await getPersonaConfig();
  return {
    configured: cfg.configured,
    environment: cfg.environment,
    hasApiKey: cfg.hasApiKey,
    environmentIdSet: Boolean(cfg.environmentId),
    templateIdSet: Boolean(cfg.templateId),
    webhookSecretSet: cfg.hasWebhookSecret,
    // Everything the admin UI needs to explain "why is IDV disabled?".
    message: cfg.configured
      ? `Persona ${cfg.environment} configured${
          cfg.hasWebhookSecret ? "" : " (webhook secret missing — set PERSONA_WEBHOOK_SECRET to trust callbacks)"
        }`
      : cfg.hasApiKey
        ? "Persona API key present but PERSONA_INQUIRY_TEMPLATE_ID missing — pick a template in the Persona dashboard."
        : "Persona not configured — set PERSONA_API_KEY (and template) in /root/secrets/persona.env.",
  };
}

async function apiKey(): Promise<string> {
  const key = await resolveSecret("PERSONA_API_KEY");
  if (!key) throw new Error("PERSONA_API_KEY missing");
  return key;
}

type PersonaAttrs = {
  status?: string;
  "reference-id"?: string | null;
  "created-at"?: string | null;
  "completed-at"?: string | null;
  "decisioned-at"?: string | null;
};

function normalizeStatus(raw: string | undefined | null): PersonaInquiryStatus {
  const s = String(raw || "").toLowerCase();
  switch (s) {
    case "created":
    case "pending":
    case "completed":
    case "expired":
    case "failed":
    case "needs_review":
    case "approved":
    case "declined":
      return s;
    default:
      return "unknown";
  }
}

type CreateInquiryOptions = {
  /**
   * Stable reference id (we use `order:<orderId>:dir:<index>`) so Persona
   * groups repeat inquiries into one Account.
   */
  referenceId: string;
  nameFirst?: string | null;
  nameLast?: string | null;
  emailAddress?: string | null;
  phoneNumber?: string | null;
  countryCode?: string | null;
  birthdate?: string | null;
  note?: string | null;
  /** URL to send the user to when the hosted flow finishes. */
  redirectUri?: string | null;
  /** Auto-create a session token (needed for embedded flow resume). */
  autoCreateSession?: boolean;
  /** Auto-create a one-time link (fallback if we can't use embedded). */
  autoCreateOneTimeLink?: boolean;
  /** Expiry override in seconds (default: template setting). */
  expiresInSeconds?: number;
};

export async function createInquiry(
  opts: CreateInquiryOptions,
): Promise<PersonaInquiry> {
  const cfg = await getPersonaConfig();
  if (!cfg.configured) {
    throw new Error(
      "Persona not configured (need PERSONA_API_KEY and PERSONA_INQUIRY_TEMPLATE_ID)",
    );
  }
  const key = await apiKey();

  const attributes: Record<string, unknown> = {
    "inquiry-template-id": cfg.templateId,
    // Required so webhooks can map inquiry → order:dir without a dashboard lookup.
    // Persona rejects setting BOTH this and meta.auto-create-account-reference-id
    // ("reference_id cannot be present with meta.auto_create_account_reference_id").
    // Keep inquiry reference-id; omit the meta twin. auto-create-account still
    // groups by the inquiry reference when enabled.
    "reference-id": opts.referenceId,
  };
  if (opts.nameFirst) attributes["name-first"] = opts.nameFirst;
  if (opts.nameLast) attributes["name-last"] = opts.nameLast;
  if (opts.emailAddress) attributes["email-address"] = opts.emailAddress;
  if (opts.phoneNumber) attributes["phone-number"] = opts.phoneNumber;
  if (opts.countryCode) attributes["address-country-code"] = opts.countryCode;
  if (opts.birthdate) attributes["birthdate"] = opts.birthdate;
  if (opts.note) attributes["note"] = opts.note;
  if (opts.redirectUri) attributes["redirect-uri"] = opts.redirectUri;

  // Persona rejects both session + one-time-link together — pick one. We prefer
  // the embedded session (white-label on eteform.com); the one-time-link path
  // is available for callers that explicitly need the Persona-hosted URL.
  const wantSession = opts.autoCreateSession !== false && !opts.autoCreateOneTimeLink;
  const wantOneTimeLink = Boolean(opts.autoCreateOneTimeLink);

  const meta: Record<string, unknown> = {
    "auto-create-account": true,
    // Do NOT set auto-create-account-reference-id when attributes.reference-id
    // is set — Persona 400s that combination (seen repeatedly in production).
    "auto-create-inquiry-session": wantSession,
    "auto-create-one-time-link": wantOneTimeLink,
  };
  if (opts.expiresInSeconds) {
    meta["expiration-after-create-interval-seconds"] = opts.expiresInSeconds;
  }

  // NOTE: Persona expects `meta` at the JSON:API top level, sibling of `data`.
  // Nesting it inside `data` is silently ignored (auto-create flags do nothing
  // and the session-token / one-time-link come back null).
  const body = JSON.stringify({
    data: { attributes },
    meta,
  });

  const idempotencyKey = `create:${opts.referenceId}:${Date.now()}`;

  const res = await fetch(`${PERSONA_API_BASE}/inquiries`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      "Persona-Version": PERSONA_API_VERSION,
      "Key-Inflection": "kebab",
      "Idempotency-Key": idempotencyKey,
    },
    body,
  });

  const json: unknown = await res.json().catch(() => ({}));
  if (!res.ok) {
    const errText =
      (json && typeof json === "object" && "errors" in json
        ? JSON.stringify((json as { errors: unknown }).errors).slice(0, 500)
        : `HTTP ${res.status}`) || "Persona create failed";
    console.warn("[persona] createInquiry failed", res.status, errText);
    throw new Error(`Persona create failed: ${errText}`);
  }

  return extractInquiry(json);
}

export async function getInquiry(inquiryId: string): Promise<PersonaInquiry> {
  if (!inquiryId?.startsWith("inq_")) {
    throw new Error("inquiryId must start with inq_");
  }
  const key = await apiKey();
  const res = await fetch(`${PERSONA_API_BASE}/inquiries/${inquiryId}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${key}`,
      "Persona-Version": PERSONA_API_VERSION,
      "Key-Inflection": "kebab",
    },
  });
  const json: unknown = await res.json().catch(() => ({}));
  if (!res.ok) {
    const errText =
      (json && typeof json === "object" && "errors" in json
        ? JSON.stringify((json as { errors: unknown }).errors).slice(0, 500)
        : `HTTP ${res.status}`) || "Persona fetch failed";
    throw new Error(`Persona fetch failed: ${errText}`);
  }
  return extractInquiry(json);
}

function extractInquiry(json: unknown): PersonaInquiry {
  const data =
    json && typeof json === "object" && "data" in json
      ? ((json as { data: unknown }).data as {
          id?: string;
          attributes?: PersonaAttrs;
        })
      : null;
  const meta =
    json && typeof json === "object" && "meta" in json
      ? ((json as { meta?: Record<string, unknown> }).meta ?? null)
      : null;
  const attrs = data?.attributes || {};
  return {
    id: String(data?.id || ""),
    status: normalizeStatus(attrs.status),
    referenceId: attrs["reference-id"] || null,
    createdAt: attrs["created-at"] || null,
    completedAt: attrs["completed-at"] || null,
    decisionedAt: attrs["decisioned-at"] || null,
    oneTimeLink:
      (meta && typeof meta["one-time-link"] === "string"
        ? (meta["one-time-link"] as string)
        : null) || null,
    sessionToken:
      (meta && typeof meta["session-token"] === "string"
        ? (meta["session-token"] as string)
        : null) || null,
  };
}

/**
 * Verify Persona webhook signature (Persona-Signature: t=<ts>,v1=<hex>[; ...]).
 * Returns true on any valid signature; supports rotating secrets which arrive
 * space-separated. Constant-time comparison.
 */
export async function verifyWebhookSignature(opts: {
  header: string | null;
  rawBody: string;
  secret?: string | null;
  maxSkewSeconds?: number;
}): Promise<{ ok: boolean; reason?: string }> {
  const secret =
    opts.secret ?? (await resolveSecret("PERSONA_WEBHOOK_SECRET"));
  if (!secret) return { ok: false, reason: "webhook_secret_missing" };
  if (!opts.header) return { ok: false, reason: "signature_header_missing" };

  const skew = opts.maxSkewSeconds ?? 5 * 60;
  const groups = opts.header.trim().split(/\s+/);
  for (const g of groups) {
    const pairs = g.split(",").reduce<Record<string, string>>((acc, p) => {
      const eq = p.indexOf("=");
      if (eq > 0) acc[p.slice(0, eq).trim()] = p.slice(eq + 1).trim();
      return acc;
    }, {});
    const t = pairs["t"];
    const v1 = pairs["v1"];
    if (!t || !v1) continue;
    const tsSec = Number(t);
    if (!Number.isFinite(tsSec)) continue;
    const nowSec = Date.now() / 1000;
    if (Math.abs(nowSec - tsSec) > skew) {
      return { ok: false, reason: "signature_stale" };
    }
    const computed = createHmac("sha256", secret)
      .update(`${t}.${opts.rawBody}`)
      .digest("hex");
    try {
      if (
        computed.length === v1.length &&
        timingSafeEqual(Buffer.from(computed), Buffer.from(v1))
      ) {
        return { ok: true };
      }
    } catch {
      // mismatched length or non-hex; continue to next candidate
    }
  }
  return { ok: false, reason: "signature_mismatch" };
}

/** Public URL a client can visit to run the embedded flow on eteform.com. */
export function buildEmbeddedFlowUrl(
  publicOrigin: string,
  inquiryId: string,
  _sessionToken?: string | null,
): string {
  const base = publicOrigin.replace(/\/$/, "");
  // Session tokens stay off the URL. The verify page resumes the inquiry server-side.
  return `${base}/verify/persona/${encodeURIComponent(inquiryId)}`;
}

/** Create a fresh embedded-flow session. The token is returned to the page, never put in a link. */
export async function resumeInquirySession(inquiryId: string): Promise<string | null> {
  if (!inquiryId?.startsWith("inq_")) {
    throw new Error("inquiryId must start with inq_");
  }
  const key = await apiKey();
  const res = await fetch(`${PERSONA_API_BASE}/inquiries/${inquiryId}/resume`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      "Persona-Version": PERSONA_API_VERSION,
      "Key-Inflection": "kebab",
    },
    body: JSON.stringify({}),
  });
  const json: unknown = await res.json().catch(() => ({}));
  if (!res.ok) {
    console.warn("[persona] resume failed", res.status);
    return null;
  }
  const meta =
    json && typeof json === "object" && "meta" in json
      ? ((json as { meta?: Record<string, unknown> }).meta ?? null)
      : null;
  return meta && typeof meta["session-token"] === "string"
    ? (meta["session-token"] as string)
    : null;
}

/** For unit tests only — reset the memoised secrets file. */
export function __resetPersonaSecretCache(): void {
  fileCache = undefined;
}
