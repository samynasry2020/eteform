/** Pure trust helpers for inbound webhook — no Prisma import. */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Known multi-part public suffixes — not registrable alone. */
const MULTI_PART_PUBLIC_SUFFIXES = new Set([
  "co.uk",
  "org.uk",
  "ac.uk",
  "gov.uk",
  "com.au",
  "net.au",
  "co.nz",
  "co.jp",
  "com.br",
  "co.za",
  "com.eg",
  "com.sa",
  "co.ae",
  "com.ae",
  "org.ae",
]);

export function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

export function isValidEmailAddress(email: string): boolean {
  return EMAIL_RE.test(email.trim());
}

export function extractMessageIds(headerValue: string | null | undefined): string[] {
  if (!headerValue) return [];
  const ids = headerValue.match(/<[^>]+>/g) ?? [];
  return ids.map((id) => id.replace(/[<>]/g, "").trim()).filter(Boolean);
}

function emailDomain(email: string): string | null {
  const parts = normalizeEmail(email).split("@");
  return parts.length === 2 && parts[1] ? parts[1] : null;
}

/** True when domain looks like a registrable org domain, not a public suffix. */
export function isRegistrableDomain(domain: string): boolean {
  const d = domain.toLowerCase().replace(/^\.+|\.+$/g, "");
  const labels = d.split(".").filter(Boolean);
  if (labels.length < 2) return false; // "com", "uk"
  const lastTwo = labels.slice(-2).join(".");
  if (MULTI_PART_PUBLIC_SUFFIXES.has(lastTwo) && labels.length < 3) {
    return false; // "co.uk"
  }
  return true;
}

/**
 * Organizational domain alignment.
 * Exact match, or subdomain of a registrable parent — never `com` ≈ `example.com`.
 */
export function domainsAligned(a: string, b: string): boolean {
  const left = a.toLowerCase().replace(/^\.+|\.+$/g, "");
  const right = b.toLowerCase().replace(/^\.+|\.+$/g, "");
  if (!left || !right) return false;
  if (left === right) return isRegistrableDomain(left);
  if (left.endsWith(`.${right}`) && isRegistrableDomain(right)) return true;
  if (right.endsWith(`.${left}`) && isRegistrableDomain(left)) return true;
  return false;
}

/**
 * From-aligned Authentication-Results check.
 *
 * Requires:
 * - `dmarc=pass` AND aligned `header.from`, or
 * - `dkim=pass` with `header.d` aligned to From (registrable domain)
 *
 * Rejects: unaligned SPF, bare `dmarc=pass` without header.from, `dmarc=fail`,
 * and public-suffix parents (`header.d=com`).
 */
export function authenticationResultsPass(
  authenticationResults: string | null | undefined,
  fromEmail?: string | null,
): boolean {
  if (!authenticationResults?.trim() || !fromEmail) return false;
  const fromDomain = emailDomain(fromEmail);
  if (!fromDomain || !isRegistrableDomain(fromDomain)) return false;

  const t = authenticationResults.toLowerCase();

  if (/\bdmarc\s*=\s*fail\b/.test(t)) return false;

  if (/\bdmarc\s*=\s*pass\b/.test(t)) {
    const headerFromRaw = t.match(
      /header\.from\s*=\s*([a-z0-9._+-]+@[a-z0-9.-]+|[a-z0-9.-]+)/,
    )?.[1];
    // Bare dmarc=pass without header.from is insufficient (caller-injected risk).
    if (!headerFromRaw) return false;
    const hfDomain = headerFromRaw.includes("@")
      ? emailDomain(headerFromRaw)
      : headerFromRaw;
    if (hfDomain && domainsAligned(hfDomain, fromDomain)) return true;
    return false;
  }

  for (const match of t.matchAll(/\bdkim\s*=\s*pass\b[^;]*/g)) {
    const seg = match[0];
    const d = seg.match(/header\.d\s*=\s*([a-z0-9.-]+)/)?.[1];
    if (d && domainsAligned(d, fromDomain)) return true;
  }

  return false;
}

export type InboundTrust = {
  emailValid: boolean;
  draftBound: boolean;
  authVerified: boolean;
  hasPriorOutbound: boolean;
  allowLeadMutation: boolean;
  allowGlobalSuppression: boolean;
  reason: string;
};

export function evaluateInboundTrust(input: {
  fromEmail: string;
  draftBound: boolean;
  /** True only after From-aligned Authentication-Results parse. */
  authVerified: boolean;
  hasPriorOutbound: boolean;
}): InboundTrust {
  const emailValid = isValidEmailAddress(input.fromEmail);
  if (!emailValid) {
    return {
      emailValid: false,
      draftBound: false,
      authVerified: input.authVerified,
      hasPriorOutbound: input.hasPriorOutbound,
      allowLeadMutation: false,
      allowGlobalSuppression: false,
      reason: "invalid_from_email",
    };
  }

  const trusted = input.draftBound || input.authVerified;
  if (!trusted) {
    return {
      emailValid: true,
      draftBound: input.draftBound,
      authVerified: input.authVerified,
      hasPriorOutbound: input.hasPriorOutbound,
      allowLeadMutation: false,
      allowGlobalSuppression: false,
      reason: input.hasPriorOutbound
        ? "unauthenticated_after_outbound"
        : "no_prior_outbound",
    };
  }

  return {
    emailValid: true,
    draftBound: input.draftBound,
    authVerified: input.authVerified,
    hasPriorOutbound: input.hasPriorOutbound,
    allowLeadMutation: true,
    // Shared ProspectSuppression only on reply-thread binding — never auth alone.
    allowGlobalSuppression: input.draftBound,
    reason: input.draftBound ? "draft_bound" : "auth_results_aligned",
  };
}
