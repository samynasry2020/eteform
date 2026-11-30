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

export type InboundTrust = {
  emailValid: boolean;
  draftBound: boolean;
  authPass: boolean;
  hasPriorOutbound: boolean;
  allowLeadMutation: boolean;
  allowGlobalSuppression: boolean;
  reason: string;
};

export function evaluateInboundTrust(input: {
  fromEmail: string;
  draftBound: boolean;
  authPass: boolean;
  hasPriorOutbound: boolean;
}): InboundTrust {
  const emailValid = isValidEmailAddress(input.fromEmail);
  if (!emailValid) {
    return {
      emailValid: false,
      draftBound: false,
      authPass: input.authPass,
      hasPriorOutbound: input.hasPriorOutbound,
      allowLeadMutation: false,
      allowGlobalSuppression: false,
      reason: "invalid_from_email",
    };
  }
  if (!input.hasPriorOutbound && !input.draftBound) {
    return {
      emailValid: true,
      draftBound: input.draftBound,
      authPass: input.authPass,
      hasPriorOutbound: false,
      allowLeadMutation: false,
      allowGlobalSuppression: false,
      reason: "no_prior_outbound",
    };
  }
  const allowGlobalSuppression = input.draftBound || input.authPass;
  return {
    emailValid: true,
    draftBound: input.draftBound,
    authPass: input.authPass,
    hasPriorOutbound: input.hasPriorOutbound,
    allowLeadMutation: true,
    allowGlobalSuppression,
    reason: allowGlobalSuppression ? "trusted" : "lead_only_unauthenticated",
  };
}
