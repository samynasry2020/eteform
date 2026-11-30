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

/**
 * Parse Authentication-Results / ARC style strings.
 * Returns true only when SPF or DKIM reports pass (not a caller boolean).
 */
export function authenticationResultsPass(
  authenticationResults: string | null | undefined,
): boolean {
  if (!authenticationResults?.trim()) return false;
  const t = authenticationResults.toLowerCase();
  const spfPass = /\bspf\s*=\s*pass\b/.test(t);
  const dkimPass = /\bdkim\s*=\s*pass\b/.test(t);
  const dmarcPass = /\bdmarc\s*=\s*pass\b/.test(t);
  // Require at least one strong pass; reject explicit fails for those mechanisms.
  if (/\bspf\s*=\s*fail\b/.test(t) && !dkimPass && !dmarcPass) return false;
  return spfPass || dkimPass || dmarcPass;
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
  /** True only after parsing Authentication-Results (not a free JSON flag). */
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

  // Lead CRM mutation requires draft Message-ID binding OR verified auth results.
  // Prior outbound alone is insufficient (spoofed From after first send).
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
    reason: input.draftBound ? "draft_bound" : "auth_results_pass",
  };
}
