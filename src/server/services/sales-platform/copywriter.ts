/**
 * Assemble outreach drafts from researched facts + approved identity/KB.
 * Does not invent personalization; caller must supply verified evidence.
 */

import {
  formatComplianceFooter,
  formatSignature,
  type SalesEntityId,
} from "./identities";
import {
  formatPriceClaim,
  getServiceFact,
  type ServiceFact,
} from "./knowledge-base";
import type { SalesPipelineId } from "./pipelines";
import { validateOutreachEmail, type OutreachDraftInput } from "./email-qc";

export type CopyBrief = {
  pipeline: SalesPipelineId;
  entity: SalesEntityId;
  locale: "en" | "ar";
  messageObjective: "direct_sale" | "partner_referral" | "reseller";
  toEmail: string;
  fullName?: string | null;
  companyName?: string | null;
  jobTitle?: string | null;
  recommendedServiceKey: string;
  buyingIntentEvidence: string;
  contactReason: string;
  /** Optional pre-written body (human or model). If omitted, a conservative scaffold is built. */
  bodyOverride?: string;
  subjectOverride?: string;
};

export type AssembledDraft = {
  subject: string;
  bodyText: string;
  signatureText: string;
  complianceFooter: string;
  recommendedServiceKey: string;
  qc: ReturnType<typeof validateOutreachEmail>;
  asOutreachInput: OutreachDraftInput;
};

function firstName(fullName: string | null | undefined): string {
  if (!fullName?.trim()) return "";
  return fullName.trim().split(/\s+/)[0] ?? "";
}

function scaffoldEn(brief: CopyBrief, service: ServiceFact): { subject: string; body: string } {
  const name = firstName(brief.fullName);
  const company = brief.companyName?.trim() || "your company";
  const price = formatPriceClaim(service);
  const greeting = name ? `Hi ${name},` : "Hello,";

  const subject =
    brief.subjectOverride?.trim() ||
    (brief.pipeline === "BUSINESS_PARTNER"
      ? `${service.nameEn} for your clients — ${company}`
      : `${service.nameEn} — ${company}`);

  const priceLine = price
    ? `For reference, our approved starting figure is ${price} (government fees listed separately where they apply).`
    : "I can share an accurate quote once we confirm the exact scope.";

  const body =
    brief.bodyOverride?.trim() ||
    [
      greeting,
      "",
      brief.contactReason.trim(),
      "",
      `The most relevant option on our side is ${service.nameEn}.`,
      brief.buyingIntentEvidence.trim().slice(0, 280),
      "",
      priceLine,
      "",
      `If useful, the next step is here: ${service.orderPath.startsWith("http") ? service.orderPath : `https://eteform.com${service.orderPath}`}.`,
      "",
      "Happy to answer a specific question if this is relevant — otherwise a short “not now” is fine.",
    ].join("\n");

  return { subject, body };
}

function scaffoldAr(brief: CopyBrief, service: ServiceFact): { subject: string; body: string } {
  const name = firstName(brief.fullName);
  const company = brief.companyName?.trim() || "شركتكم";
  const greeting = name ? `مرحباً ${name}،` : "مرحباً،";
  const price = formatPriceClaim(service);

  const subject =
    brief.subjectOverride?.trim() || `${service.nameAr} — ${company}`;

  const priceLine = price
    ? `للمرجعية، الرقم المعتمد يبدأ من ${price} (رسوم الجهات الحكومية منفصلة عند انطباقها).`
    : "نشارك عرض سعر دقيق بعد تأكيد النطاق.";

  const body =
    brief.bodyOverride?.trim() ||
    [
      greeting,
      "",
      brief.contactReason.trim(),
      "",
      `الخيار الأنسب لدينا هو: ${service.nameAr}.`,
      brief.buyingIntentEvidence.trim().slice(0, 280),
      "",
      priceLine,
      "",
      "إن كان الموضوع مناسباً يسعدنا توضيح نقطة محددة، وإلا يكفي رد مختصر.",
    ].join("\n");

  return { subject, body };
}

export function assembleOutreachDraft(brief: CopyBrief): AssembledDraft {
  const service = getServiceFact(brief.recommendedServiceKey, brief.entity);
  if (!service) {
    const signatureText = formatSignature(brief.entity);
    const complianceFooter = formatComplianceFooter(brief.entity, brief.locale);
    const asOutreachInput: OutreachDraftInput = {
      pipeline: brief.pipeline,
      entity: brief.entity,
      locale: brief.locale,
      messageObjective: brief.messageObjective,
      toEmail: brief.toEmail,
      subject: brief.subjectOverride || "Invalid service",
      bodyText: brief.bodyOverride || "Invalid service key",
      signatureText,
      complianceFooter,
      recommendedServiceKey: brief.recommendedServiceKey,
      claimedPersonalization: {
        companyName: brief.companyName ?? undefined,
        fullName: brief.fullName ?? undefined,
      },
    };
    return {
      subject: asOutreachInput.subject,
      bodyText: asOutreachInput.bodyText,
      signatureText,
      complianceFooter,
      recommendedServiceKey: brief.recommendedServiceKey,
      qc: validateOutreachEmail(asOutreachInput),
      asOutreachInput,
    };
  }

  const built =
    brief.locale === "ar" ? scaffoldAr(brief, service) : scaffoldEn(brief, service);
  const signatureText = formatSignature(brief.entity);
  const complianceFooter = formatComplianceFooter(brief.entity, brief.locale);
  const bodyText = `${built.body}\n\n${signatureText}\n\n${complianceFooter}`;

  const asOutreachInput: OutreachDraftInput = {
    pipeline: brief.pipeline,
    entity: brief.entity,
    locale: brief.locale,
    messageObjective: brief.messageObjective,
    toEmail: brief.toEmail,
    subject: built.subject,
    bodyText,
    signatureText,
    complianceFooter,
    recommendedServiceKey: brief.recommendedServiceKey,
    claimedPersonalization: {
      companyName: brief.companyName ?? undefined,
      fullName: brief.fullName ?? undefined,
    },
    allowedEvidenceSnippets: [brief.buyingIntentEvidence, brief.contactReason],
  };

  return {
    subject: built.subject,
    bodyText,
    signatureText,
    complianceFooter,
    recommendedServiceKey: brief.recommendedServiceKey,
    qc: validateOutreachEmail(asOutreachInput),
    asOutreachInput,
  };
}
