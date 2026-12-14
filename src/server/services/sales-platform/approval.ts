/**
 * Human approval workflow for SalesOutreachDraft.
 * Never sends without explicit approval; content change requires re-approval.
 */

import { prisma } from "@/server/db/prisma";
import { isEmailSuppressed } from "@/server/services/prospects/suppressions";
import {
  assembleOutreachDraft,
  type CopyBrief,
} from "./copywriter";
import {
  contentFingerprint,
  gateOutboundSend,
  validateOutreachEmail,
} from "./email-qc";
import { getSalesPlatformConfig } from "./config";
import { addBusinessDays } from "./business-days";
import type { SalesEntityId } from "./identities";
import type { SalesPipelineId } from "./pipelines";

export async function listPendingApprovalDrafts(input?: {
  pipeline?: SalesPipelineId;
  take?: number;
}) {
  return prisma.salesOutreachDraft.findMany({
    where: {
      approvedAt: null,
      rejectedAt: null,
      sentAt: null,
      qcPassed: true,
      lead: input?.pipeline ? { pipeline: input.pipeline } : undefined,
    },
    include: {
      lead: true,
    },
    orderBy: { createdAt: "asc" },
    take: input?.take ?? 50,
  });
}

export async function createDraftForLead(input: {
  leadId: string;
  brief: CopyBrief;
}) {
  const assembled = assembleOutreachDraft(input.brief);
  const draft = await prisma.salesOutreachDraft.create({
    data: {
      leadId: input.leadId,
      channel: "email",
      locale: input.brief.locale,
      subject: assembled.subject,
      bodyText: assembled.bodyText,
      signatureText: assembled.signatureText,
      complianceFooter: assembled.complianceFooter,
      qcPassed: assembled.qc.passed,
      qcFailuresJson: {
        failures: assembled.qc.failures,
        warnings: assembled.qc.warnings,
      },
    },
  });

  await prisma.salesLead.update({
    where: { id: input.leadId },
    data: {
      status: assembled.qc.passed ? "PENDING_APPROVAL" : "DRAFT_GENERATED",
      recommendedServiceKey: assembled.recommendedServiceKey,
    },
  });

  await prisma.salesLeadActivity.create({
    data: {
      leadId: input.leadId,
      kind: "draft_generated",
      summary: assembled.qc.passed
        ? "Draft passed QC — pending approval"
        : `Draft failed QC: ${assembled.qc.failures.slice(0, 3).join("; ")}`,
      metaJson: { draftId: draft.id, qc: assembled.qc },
    },
  });

  return { draft, qc: assembled.qc };
}

export async function approveDraft(input: {
  draftId: string;
  approvedByUserId: string;
  editedSubject?: string;
  editedBody?: string;
}) {
  const draft = await prisma.salesOutreachDraft.findUnique({
    where: { id: input.draftId },
    include: { lead: true },
  });
  if (!draft) return { ok: false as const, error: "draft_not_found" };
  if (draft.sentAt) return { ok: false as const, error: "already_sent" };
  if (draft.rejectedAt) return { ok: false as const, error: "rejected" };

  const subject = input.editedSubject?.trim() || draft.subject;
  const bodyText = input.editedBody?.trim() || draft.bodyText;
  const lead = draft.lead;
  if (!lead.email) return { ok: false as const, error: "missing_email" };

  const suppressed = await isEmailSuppressed(lead.email);
  const qc = validateOutreachEmail({
    pipeline: lead.pipeline as SalesPipelineId,
    entity: lead.entity as SalesEntityId,
    locale: draft.locale === "ar" ? "ar" : "en",
    messageObjective:
      lead.pipeline === "BUSINESS_PARTNER" ? "partner_referral" : "direct_sale",
    toEmail: lead.email,
    subject,
    bodyText,
    signatureText: draft.signatureText,
    complianceFooter: draft.complianceFooter,
    recommendedServiceKey: lead.recommendedServiceKey,
    claimedPersonalization: {
      companyName: lead.companyName ?? undefined,
      fullName: lead.fullName ?? undefined,
    },
  });
  if (!qc.passed) {
    await prisma.salesOutreachDraft.update({
      where: { id: draft.id },
      data: {
        subject,
        bodyText,
        qcPassed: false,
        qcFailuresJson: { failures: qc.failures, warnings: qc.warnings },
      },
    });
    return { ok: false as const, error: "qc_failed", qc };
  }

  const updated = await prisma.salesOutreachDraft.update({
    where: { id: draft.id },
    data: {
      subject,
      bodyText,
      qcPassed: true,
      qcFailuresJson: { failures: [], warnings: qc.warnings },
      approvedAt: new Date(),
      approvedByUserId: input.approvedByUserId,
      rejectedAt: null,
    },
  });

  await prisma.salesLead.update({
    where: { id: lead.id },
    data: {
      status: "APPROVED",
      approvedDraftId: draft.id,
      outreachEligible: !suppressed,
    },
  });

  await prisma.salesLeadActivity.create({
    data: {
      leadId: lead.id,
      kind: "approved",
      summary: `Draft approved by ${input.approvedByUserId}`,
      metaJson: {
        draftId: draft.id,
        fingerprint: contentFingerprint({
          toEmail: lead.email,
          subject,
          bodyText,
        }),
        suppressed,
      },
    },
  });

  return { ok: true as const, draft: updated, suppressed };
}

export async function rejectDraft(input: {
  draftId: string;
  reason: string;
  rejectedByUserId: string;
}) {
  const draft = await prisma.salesOutreachDraft.findUnique({
    where: { id: input.draftId },
  });
  if (!draft) return { ok: false as const, error: "draft_not_found" };

  await prisma.salesOutreachDraft.update({
    where: { id: draft.id },
    data: {
      rejectedAt: new Date(),
      approvedAt: null,
      approvedByUserId: null,
    },
  });
  await prisma.salesLead.update({
    where: { id: draft.leadId },
    data: { status: "DRAFT_GENERATED", approvedDraftId: null },
  });
  await prisma.salesLeadActivity.create({
    data: {
      leadId: draft.leadId,
      kind: "rejected",
      summary: input.reason.slice(0, 500),
      metaJson: { draftId: draft.id, by: input.rejectedByUserId },
    },
  });
  return { ok: true as const };
}

/**
 * Mark approved draft as sent (caller performs SMTP). Schedules first follow-up.
 * Dry-run / emergency pause enforced via gate.
 */
export async function markDraftSent(input: {
  draftId: string;
  providerMessageId?: string | null;
  dryRun?: boolean;
}) {
  const cfg = getSalesPlatformConfig();
  const draft = await prisma.salesOutreachDraft.findUnique({
    where: { id: input.draftId },
    include: { lead: true },
  });
  if (!draft?.lead.email) return { ok: false as const, error: "not_found" };
  if (!draft.approvedAt) return { ok: false as const, error: "not_approved" };
  if (draft.sentAt) return { ok: false as const, error: "already_sent" };

  const suppressed = await isEmailSuppressed(draft.lead.email);
  const fp = contentFingerprint({
    toEmail: draft.lead.email,
    subject: draft.subject,
    bodyText: draft.bodyText,
  });
  const gate = gateOutboundSend({
    pipeline: draft.lead.pipeline as SalesPipelineId,
    entity: draft.lead.entity as SalesEntityId,
    locale: draft.locale === "ar" ? "ar" : "en",
    messageObjective:
      draft.lead.pipeline === "BUSINESS_PARTNER"
        ? "partner_referral"
        : "direct_sale",
    toEmail: draft.lead.email,
    subject: draft.subject,
    bodyText: draft.bodyText,
    signatureText: draft.signatureText,
    complianceFooter: draft.complianceFooter,
    recommendedServiceKey: draft.lead.recommendedServiceKey,
    approved: true,
    contentFingerprintAtApproval: fp,
    currentContentFingerprint: fp,
    suppressed,
    dryRun: input.dryRun ?? cfg.dryRunDefault,
    emergencyPause: cfg.emergencyPause,
  });

  if (!gate.allowed) {
    return { ok: false as const, error: "gate_blocked", failures: gate.failures };
  }

  const now = new Date();
  await prisma.salesOutreachDraft.update({
    where: { id: draft.id },
    data: {
      sentAt: now,
      providerMessageId: input.providerMessageId ?? null,
    },
  });
  await prisma.salesLead.update({
    where: { id: draft.leadId },
    data: {
      status: "SENT",
      lastOutboundAt: now,
      followUpCount: 0,
      nextFollowUpAt: addBusinessDays(now, 4),
    },
  });
  await prisma.salesLeadActivity.create({
    data: {
      leadId: draft.leadId,
      kind: "sent",
      summary: "Outbound email marked sent",
      metaJson: { draftId: draft.id, providerMessageId: input.providerMessageId },
    },
  });

  return { ok: true as const };
}
