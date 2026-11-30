/** Pure trust helpers for inbound webhook — no Prisma import. */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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

/** Organizational domain alignment (exact or subdomain). */
export function domainsAligned(a: string, b: string): boolean {
  const left = a.toLowerCase().replace(/^\.+|\.+$/g, "");
  const right = b.toLowerCase().replace(/^\.+|\.+$/g, "");
  if (!left || !right) return false;
  return left === right || left.endsWith(`.${right}`) || right.endsWith(`.${left}`);
}

/**
 * From-aligned Authentication-Results check.
 *
 * Unaligned `spf=pass` (envelope) is NOT enough — spoofed From often still
 * has SPF pass on the forwarder path. Require:
 * - `dmarc=pass`, or
 * - `dkim=pass` with `header.d` aligned to From domain
 *
 * Explicit `dmarc=fail` always rejects, even if SPF/DKIM substrings pass.
 */
export function authenticationResultsPass(
  authenticationResults: string | null | undefined,
  fromEmail?: string | null,
): boolean {
  if (!authenticationResults?.trim() || !fromEmail) return false;
  const fromDomain = emailDomain(fromEmail);
  if (!fromDomain) return false;

  const t = authenticationResults.toLowerCase();

  if (/\bdmarc\s*=\s*fail\b/.test(t)) return false;

  if (/\bdmarc\s*=\s*pass\b/.test(t)) {
    // Prefer header.from alignment when present; otherwise DMARC pass implies alignment.
    const headerFrom = t.match(/header\.from\s*=\s*([a-z0-9._+-]+@[a-z0-9.-]+|[a-z0-9.-]+)/)?.[1];
    if (headerFrom) {
      const hfDomain = headerFrom.includes("@")
        ? emailDomain(headerFrom)
        : headerFrom;
      if (hfDomain && !domainsAligned(hfDomain, fromDomain)) return false;
    }
    return true;
  }

  for (const match of t.matchAll(/\bdkim\s*=\s*pass\b[^;]*/g)) {
    const seg = match[0];
    const d = seg.match(/header\.d\s*=\s*([a-z0-9.-]+)/)?.[1];
    if (d && domainsAligned(d, fromDomain)) return true;
  }

  // SPF alone never authenticates From identity for CRM mutation.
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

  // Lead CRM mutation requires draft Message-ID binding OR From-aligned auth.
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
    allowGlobalSuppression: true,
    reason: input.draftBound ? "draft_bound" : "auth_results_aligned",
  };
}
