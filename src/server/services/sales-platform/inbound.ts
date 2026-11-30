/**
 * Apply classified inbound replies to SalesLead records.
 */

import { prisma } from "@/server/db/prisma";
import { suppressEmail } from "@/server/services/prospects/suppressions";
import {
  classifyInboundReply,
  type ReplyClassification,
} from "./reply-classifier";

function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

export async function ingestSalesPlatformReply(input: {
  fromEmail: string;
  toEmail?: string | null;
  subject?: string | null;
  bodyText: string;
  providerMessageId?: string | null;
}) {
  const classification = classifyInboundReply({
    subject: input.subject,
    bodyText: input.bodyText,
    fromEmail: input.fromEmail,
  });

  const emailNormalized = normalizeEmail(input.fromEmail);
  const lead = await prisma.salesLead.findFirst({
    where: { emailNormalized },
    orderBy: { updatedAt: "desc" },
  });

  if (!lead) {
    return {
      ok: true as const,
      matched: false,
      classification,
    };
  }

  await applyClassificationToLead({
    leadId: lead.id,
    email: lead.email || input.fromEmail,
    classification,
    subject: input.subject,
    providerMessageId: input.providerMessageId,
  });

  return {
    ok: true as const,
    matched: true,
    leadId: lead.id,
    classification,
  };
}

export async function applyClassificationToLead(input: {
  leadId: string;
  email: string;
  classification: ReplyClassification;
  subject?: string | null;
  providerMessageId?: string | null;
}) {
  const { classification } = input;
  const data: {
    status?: Parameters<typeof prisma.salesLead.update>[0]["data"] extends infer D
      ? D extends { status?: infer S }
        ? S
        : never
      : never;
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
  if (
    classification.category === "UNSUBSCRIBE" ||
    classification.category === "COMPLAINT"
  ) {
    data.outreachEligible = false;
    await suppressEmail({
      email: input.email,
      reason: `sales-platform:${classification.category}`.slice(0, 120),
      source: "sales-platform-inbound",
    });
  }
  if (classification.category === "BOUNCE_LIKE") {
    data.outreachEligible = false;
    await suppressEmail({
      email: input.email,
      reason: "sales-platform:bounce",
      source: "sales-platform-inbound",
    });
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
      },
    },
  });
}
