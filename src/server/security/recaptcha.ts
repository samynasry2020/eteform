import { recaptchaErrorMessage } from "@/lib/recaptcha";

const SITEVERIFY_URL = "https://www.google.com/recaptcha/api/siteverify";

let warnedMissingKeys = false;

export function getRecaptchaSecretKey(): string {
  return (process.env.RECAPTCHA_SECRET_KEY || "").trim();
}

export function isRecaptchaServerEnabled(): boolean {
  return getRecaptchaSecretKey().length > 0;
}

function minScore(): number {
  const raw = Number(process.env.RECAPTCHA_MIN_SCORE || "0.5");
  if (!Number.isFinite(raw)) return 0.5;
  return Math.min(1, Math.max(0, raw));
}

export type RecaptchaVerifyResult =
  | { ok: true; score?: number; action?: string; hostname?: string }
  | { ok: false; error: string; status: number };

/**
 * Verify a reCAPTCHA v3 (or v2) token with Google.
 * Fail-closed when the secret is configured and the token is missing/invalid.
 * When the secret is not configured, skips verification (deploy-safe until keys are set).
 */
export async function requireRecaptcha(
  token: unknown,
  opts: {
    action?: string;
    locale?: "ar" | "en";
    /** When true, reject even if keys are missing (use only after keys are live). */
    force?: boolean;
  } = {},
): Promise<RecaptchaVerifyResult> {
  const locale = opts.locale === "en" ? "en" : "ar";
  const secret = getRecaptchaSecretKey();
  const siteKey = (
    process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ||
    process.env.PUBLIC_RECAPTCHA_SITE_KEY ||
    ""
  ).trim();

  if (!secret || !siteKey) {
    if (!warnedMissingKeys) {
      warnedMissingKeys = true;
      console.warn(
        "[recaptcha] NEXT_PUBLIC_RECAPTCHA_SITE_KEY / RECAPTCHA_SECRET_KEY not set — verification skipped",
      );
    }
    if (opts.force) {
      return { ok: false, error: recaptchaErrorMessage(locale), status: 503 };
    }
    return { ok: true };
  }

  const value = typeof token === "string" ? token.trim() : "";
  if (!value) {
    return { ok: false, error: recaptchaErrorMessage(locale), status: 400 };
  }

  try {
    const body = new URLSearchParams();
    body.set("secret", secret);
    body.set("response", value);

    const res = await fetch(SITEVERIFY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
      signal: AbortSignal.timeout(8_000),
    });

    if (!res.ok) {
      console.error("[recaptcha] siteverify HTTP", res.status);
      return { ok: false, error: recaptchaErrorMessage(locale), status: 502 };
    }

    const data = (await res.json()) as {
      success?: boolean;
      score?: number;
      action?: string;
      hostname?: string;
      "error-codes"?: string[];
    };

    if (!data.success) {
      console.warn("[recaptcha] rejected", data["error-codes"] || []);
      return { ok: false, error: recaptchaErrorMessage(locale), status: 400 };
    }

    // v3 includes score; v2 checkbox has success only.
    if (typeof data.score === "number" && data.score < minScore()) {
      console.warn("[recaptcha] low score", data.score, data.action);
      return { ok: false, error: recaptchaErrorMessage(locale), status: 400 };
    }

    if (opts.action && data.action && data.action !== opts.action) {
      console.warn(
        "[recaptcha] action mismatch",
        data.action,
        "!=",
        opts.action,
      );
      return { ok: false, error: recaptchaErrorMessage(locale), status: 400 };
    }

    return {
      ok: true,
      score: data.score,
      action: data.action,
      hostname: data.hostname,
    };
  } catch (error) {
    console.error("[recaptcha] verify failed", error);
    return { ok: false, error: recaptchaErrorMessage(locale), status: 502 };
  }
}
