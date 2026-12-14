/**
 * Controlled follow-up workflow.
 * 1st after 4 business days; final after +7 business days; then stop.
 * Every follow-up creates a draft for human approval — never auto-sends.
 */

import { prisma } from "@/server/db/prisma";
import { isEmailSuppressed } from "@/server/services/prospects/suppressions";
import { addBusinessDays } from "./business-days";
import { createDraftForLead } from "./approval";
import type { SalesEntityId } from "./identities";
import type { SalesPipelineId } from "./pipelines";

const STOP_STATUSES = new Set([
  "REPLIED",
  "INTERESTED",
  "NOT_INTERESTED",
  "UNSUBSCRIBED",
  "SUPPRESSED",
  "BOUNCED",
  "CONVERTED",
  "DISQUALIFIED",
  "MEETING_SCHEDULED",
  "QUOTATION_SENT",
  "ORDER_CREATED",
  "PAYMENT_RECEIVED",
]);

export async function processDueFollowUps(input?: {
  now?: Date;
  limit?: number;
  dryRun?: boolean;
}) {
  const now = input?.now ?? new Date();
  const limit = input?.limit ?? 25;
  const due = await prisma.salesLead.findMany({
    where: {
      nextFollowUpAt: { lte: now },
      status: { in: ["SENT", "FOLLOW_UP_REQUIRED", "APPROVED"] },
      followUpCount: { lt: 2 },
      emailNormalized: { not: null },
    },
    orderBy: { nextFollowUpAt: "asc" },
    take: limit,
  });

  const results: Array<{
    leadId: string;
    action: string;
    detail?: string;
  }> = [];

  for (const lead of due) {
    if (STOP_STATUSES.has(lead.status)) {
      await prisma.salesLead.update({
        where: { id: lead.id },
        data: { nextFollowUpAt: null },
      });
      results.push({ leadId: lead.id, action: "skipped_terminal_status" });
      continue;
    }
    if (!lead.email) {
      results.push({ leadId: lead.id, action: "skipped_no_email" });
      continue;
    }
    const suppressed = await isEmailSuppressed(lead.email);
    if (suppressed) {
      await prisma.salesLead.update({
        where: { id: lead.id },
        data: {
          status: "SUPPRESSED",
          nextFollowUpAt: null,
          outreachEligible: false,
        },
      });
      results.push({ leadId: lead.id, action: "suppressed" });
      continue;
    }

    const n = lead.followUpCount;
    if (n >= 2) {
      await prisma.salesLead.update({
        where: { id: lead.id },
        data: { nextFollowUpAt: null },
      });
      results.push({ leadId: lead.id, action: "stopped_max_followups" });
      continue;
    }

    if (input?.dryRun) {
      results.push({
        leadId: lead.id,
        action: "would_create_followup_draft",
        detail: `followUp#${n + 1}`,
      });
      continue;
    }

    const locale = /[\u0600-\u06FF]/.test(lead.contactReason || "") ? "ar" : "en";
    const isFinal = n === 1;
    const reason =
      locale === "ar"
        ? isFinal
          ? "متابعة أخيرة بخصوص العرض السابق — بدون ضغط."
          : "متابعة قصيرة بعد أيام عمل قليلة بخصوص العرض السابق."
        : isFinal
          ? "Final short follow-up on the earlier note — no pressure."
          : "Brief follow-up a few business days after the earlier note.";

    const { draft, qc } = await createDraftForLead({
      leadId: lead.id,
      brief: {
        pipeline: lead.pipeline as SalesPipelineId,
        entity: lead.entity as SalesEntityId,
        locale,
        messageObjective:
          lead.pipeline === "BUSINESS_PARTNER"
            ? "partner_referral"
            : "direct_sale",
        toEmail: lead.email,
        fullName: lead.fullName,
        companyName: lead.companyName,
        jobTitle: lead.jobTitle,
        recommendedServiceKey:
          lead.recommendedServiceKey || "uk_company_formation",
        buyingIntentEvidence:
          lead.buyingIntentEvidence ||
          "Prior outreach already sent; following up once with permission checks.",
        contactReason: reason,
        subjectOverride:
          locale === "ar"
            ? isFinal
              ? `متابعة أخيرة — ${lead.companyName || "شركتكم"}`
              : `متابعة — ${lead.companyName || "شركتكم"}`
            : isFinal
              ? `Final note — ${lead.companyName || "your company"}`
              : `Following up — ${lead.companyName || "your company"}`,
      },
    });

    const nextCount = n + 1;
    await prisma.salesLead.update({
      where: { id: lead.id },
      data: {
        followUpCount: nextCount,
        status: "FOLLOW_UP_REQUIRED",
        // After first follow-up draft: schedule final window (+7 BD) only if QC ok
        // After final: clear schedule
        nextFollowUpAt:
          nextCount >= 2 || !qc.passed
            ? null
            : addBusinessDays(now, 7),
      },
    });

    await prisma.salesLeadActivity.create({
      data: {
        leadId: lead.id,
        kind: "followup_drafted",
        summary: `Follow-up #${nextCount} draft ${draft.id} (qc=${qc.passed})`,
        metaJson: { draftId: draft.id, qc, isFinal },
      },
    });

    results.push({
      leadId: lead.id,
      action: "followup_draft_created",
      detail: draft.id,
    });
  }

  return { processed: results.length, results };
}
