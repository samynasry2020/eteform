/**
 * Apply classified inbound replies to SalesLead records.
 *
 * Trust rules (security):
 * - fromEmail alone is never enough for CRM mutation or ProspectSuppression.
 * - Prefer binding via In-Reply-To / References → sent draft providerMessageId.
 * - Auth path requires From-aligned Authentication-Results (DMARC pass or
 *   DKIM pass with header.d aligned). Unaligned SPF alone is rejected.
 */

import { prisma } from "@/server/db/prisma";
import { suppressEmail } from "@/server/services/prospects/suppressions";
import {
  classifyInboundReply,
  type ReplyClassification,
} from "./reply-classifier";
import {
  authenticationResultsPass,
  evaluateInboundTrust,
  extractMessageIds,
  isValidEmailAddress,
  normalizeEmail,
  type InboundTrust,
} from "./inbound-trust";

export {
  authenticationResultsPass,
  evaluateInboundTrust,
  extractMessageIds,
  isValidEmailAddress,
  normalizeEmail,
} from "./inbound-trust";
export type { InboundTrust } from "./inbound-trust";

export async function ingestSalesPlatformReply(input: {
  fromEmail: string;
  toEmail?: string | null;
  subject?: string | null;
  bodyText: string;
  providerMessageId?: string | null;
  inReplyTo?: string | null;
  references?: string | null;
  /** Raw Authentication-Results header from the MTA — parsed, not a free boolean. */
  authenticationResults?: string | null;
}) {
  const classification = classifyInboundReply({
    subject: input.subject,
    bodyText: input.bodyText,
    fromEmail: input.fromEmail,
  });

  if (!isValidEmailAddress(input.fromEmail)) {
    return {
      ok: false as const,
      matched: false,
      error: "invalid_from_email",
      classification,
    };
  }

  const emailNormalized = normalizeEmail(input.fromEmail);
  const replyIds = [
    ...extractMessageIds(input.inReplyTo),
    ...extractMessageIds(input.references),
  ];

  let draftBound = false;
  let lead = null as Awaited<ReturnType<typeof prisma.salesLead.findFirst>>;

  if (replyIds.length) {
    const draft = await prisma.salesOutreachDraft.findFirst({
      where: {
        sentAt: { not: null },
        providerMessageId: { in: replyIds },
        lead: { emailNormalized },
      },
      include: { lead: true },
      orderBy: { sentAt: "desc" },
    });
    if (draft?.lead) {
      draftBound = true;
      lead = draft.lead;
    }
  }

  if (!lead) {
    lead = await prisma.salesLead.findFirst({
      where: { emailNormalized },
      orderBy: { updatedAt: "desc" },
    });
  }

  const authVerified = authenticationResultsPass(
    input.authenticationResults,
    input.fromEmail,
  );

  if (!lead) {
    return {
      ok: true as const,
      matched: false,
      classification,
      trust: evaluateInboundTrust({
        fromEmail: input.fromEmail,
        draftBound: false,
        authVerified,
        hasPriorOutbound: false,
      }),
    };
  }

  const hasPriorOutbound = Boolean(lead.lastOutboundAt) || draftBound;
  const trust = evaluateInboundTrust({
    fromEmail: input.fromEmail,
    draftBound,
    authVerified,
    hasPriorOutbound,
  });

  if (!trust.allowLeadMutation) {
    await prisma.salesLeadActivity.create({
      data: {
        leadId: lead.id,
        kind: "inbound_ignored",
        summary: `Ignored inbound: ${trust.reason}`,
        metaJson: { classification, trust, subject: input.subject },
      },
    });
    return {
      ok: true as const,
      matched: true,
      leadId: lead.id,
      ignored: true,
      trust,
      classification,
    };
  }

  await applyClassificationToLead({
    leadId: lead.id,
    email: lead.email || input.fromEmail,
    classification,
    subject: input.subject,
    providerMessageId: input.providerMessageId,
    allowGlobalSuppression: trust.allowGlobalSuppression,
    trust,
  });

  return {
    ok: true as const,
    matched: true,
    leadId: lead.id,
    ignored: false,
    trust,
    classification,
  };
}

export async function applyClassificationToLead(input: {
  leadId: string;
  email: string;
  classification: ReplyClassification;
  subject?: string | null;
  providerMessageId?: string | null;
  allowGlobalSuppression: boolean;
  trust?: InboundTrust;
}) {
  const { classification } = input;
  const data: {
    status?: never;
    nextFollowUpAt?: null;
    lastInboundAt: Date;
    outreachEligible?: boolean;
  } = {
    lastInboundAt: new Date(),
  };

  if (classification.stopFollowUps) {
    data.nextFollowUpAt = null;
  }
  if (classification.leadStatus) {
    data.status = classification.leadStatus as never;
  }

  const wantsSuppress =
    classification.category === "UNSUBSCRIBE" ||
    classification.category === "COMPLAINT" ||
    classification.category === "BOUNCE_LIKE";

  if (wantsSuppress) {
    data.outreachEligible = false;
    if (input.allowGlobalSuppression) {
      await suppressEmail({
        email: input.email,
        reason: `sales-platform:${classification.category}`.slice(0, 120),
        source: "sales-platform-inbound",
      });
    }
  }

  await prisma.salesLead.update({
    where: { id: input.leadId },
    data,
  });

  await prisma.salesLeadActivity.create({
    data: {
      leadId: input.leadId,
      kind: "inbound_reply",
      summary: `${classification.category} (${classification.confidence}%)`,
      metaJson: {
        classification,
        subject: input.subject,
        providerMessageId: input.providerMessageId,
        trust: input.trust ?? null,
        globalSuppressionApplied: wantsSuppress && input.allowGlobalSuppression,
      },
    },
  });
}
