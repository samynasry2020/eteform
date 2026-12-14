/**
 * Deterministic email quality control before human approval.
 * Failures must be fixed — do not rely on a soft AI quality score alone.
 */

import {
  detectIdentityMix,
  formatComplianceFooter,
  type SalesEntityId,
} from "./identities";
import {
  containsBannedPromise,
  findUnapprovedPriceMentions,
  getServiceFact,
  getStaticSalesKnowledge,
} from "./knowledge-base";
import {
  assertPipelineSeparation,
  type SalesPipelineId,
} from "./pipelines";

export type OutreachDraftInput = {
  pipeline: SalesPipelineId;
  entity: SalesEntityId;
  locale: "en" | "ar";
  messageObjective: "direct_sale" | "partner_referral" | "reseller";
  toEmail: string;
  subject: string;
  bodyText: string;
  signatureText: string;
  complianceFooter?: string;
  recommendedServiceKey: string | null;
  /** Tokens that must appear if personalization claims them (e.g. company name). */
  claimedPersonalization?: { companyName?: string; fullName?: string };
  /** Evidence snippets the body may reference — body must not invent facts beyond these. */
  allowedEvidenceSnippets?: string[];
};

export type EmailQcResult = {
  passed: boolean;
  failures: string[];
  warnings: string[];
};

const INTERNAL_LEAK =
  /\b(leadScore|confidence|TODO|FIXME|as an AI|system prompt|disqualifyReason|QUALIFIED|DISQUALIFIED|chain.of.thought|internal note)\b/i;

const ROBOTIC =
  /\b(synergy|leverage our cutting-edge|hope this email finds you|just following up on my previous|touching base|circle back|game-changer)\b/i;

const GUARANTEE =
  /\b(guaranteed\s+(approval|bank|stripe|visa)|100%\s*success|we guarantee\s+(bank|stripe|visa)|حساب مضمون|نضمن|stripe\s+guaranteed)\b/i;

export function validateOutreachEmail(input: OutreachDraftInput): EmailQcResult {
  const failures: string[] = [];
  const warnings: string[] = [];
  const full = [input.subject, input.bodyText, input.signatureText, input.complianceFooter ?? ""].join(
    "\n",
  );

  if (!input.toEmail.includes("@")) {
    failures.push("Missing or invalid recipient email");
  }
  if (!input.subject.trim() || input.subject.trim().length < 4) {
    failures.push("Subject line too short");
  }
  if (input.subject.length > 120) {
    failures.push("Subject line excessively long");
  }
  if (!input.bodyText.trim() || input.bodyText.trim().length < 40) {
    failures.push("Body too short to be commercially meaningful");
  }
  if (input.bodyText.length > 4500) {
    failures.push("Body excessively long for cold outreach");
  }

  const pipelineErr = assertPipelineSeparation(input.pipeline, input.messageObjective);
  if (pipelineErr) failures.push(pipelineErr);

  failures.push(...detectIdentityMix(full, input.entity));

  if (INTERNAL_LEAK.test(full)) {
    failures.push("Internal AI / scoring language leaked into outbound copy");
  }
  if (ROBOTIC.test(full)) {
    failures.push("Robotic / generic sales phrasing detected");
  }
  if (GUARANTEE.test(full)) {
    failures.push("Unsupported guarantee language");
  }

  const banned = containsBannedPromise(full);
  for (const b of banned) {
    failures.push(`Banned promise: ${b}`);
  }

  const service = input.recommendedServiceKey
    ? getServiceFact(input.recommendedServiceKey, input.entity, getStaticSalesKnowledge())
    : null;
  if (input.recommendedServiceKey && !service) {
    failures.push(`Unknown recommendedServiceKey: ${input.recommendedServiceKey}`);
  }
  failures.push(...findUnapprovedPriceMentions(full, service));

  if (!input.signatureText.trim()) {
    failures.push("Missing sender signature");
  } else {
    const idHints =
      input.entity === "UK"
        ? /eteform\.com|Eteform\.com Ltd|09613257/i
        : /eteform\.ae|ETEFORM UAE/i;
    if (!idHints.test(input.signatureText)) {
      failures.push("Signature missing entity identification");
    }
  }

  const footerOk =
    /reply\s+[“"]?STOP[”"]?/i.test(full) ||
    /الرد بكلمة STOP/i.test(full) ||
    /\bunsubscribe\b/i.test(full);
  if (!footerOk) {
    failures.push("Missing legally required opt-out / STOP / unsubscribe instruction");
  }

  const company = input.claimedPersonalization?.companyName?.trim();
  if (company && company.length >= 3) {
    if (!full.toLowerCase().includes(company.toLowerCase())) {
      warnings.push("Company name claimed for personalization but not present in copy");
    }
  }

  // Arabic: basic script check when locale is ar
  if (input.locale === "ar") {
    const arabicChars = (input.bodyText.match(/[\u0600-\u06FF]/g) ?? []).length;
    if (arabicChars < 20) {
      failures.push("Arabic locale selected but body lacks sufficient Arabic script");
    }
  }

  // Speculative catalogue dump
  const serviceMentions = (
    full.match(
      /company formation|registered office|confirmation statement|corporation tax|free zone|تأسيس شركة|مكتب مسجل/gi,
    ) ?? []
  ).length;
  if (serviceMentions > 4) {
    failures.push("Looks like a generic service catalogue — focus on one primary opportunity");
  }

  return {
    passed: failures.length === 0,
    failures,
    warnings,
  };
}

export type SendGateInput = OutreachDraftInput & {
  approved: boolean;
  contentFingerprintAtApproval?: string;
  currentContentFingerprint?: string;
  suppressed: boolean;
  dryRun: boolean;
  emergencyPause: boolean;
};

export type SendGateResult = {
  allowed: boolean;
  failures: string[];
  qc: EmailQcResult;
};

export function contentFingerprint(parts: {
  toEmail: string;
  subject: string;
  bodyText: string;
}): string {
  const raw = `${parts.toEmail.trim().toLowerCase()}|${parts.subject.trim()}|${parts.bodyText.trim()}`;
  // Simple stable hash without crypto dependency for unit tests
  let h = 0;
  for (let i = 0; i < raw.length; i++) {
    h = (h * 31 + raw.charCodeAt(i)) | 0;
  }
  return `fp_${Math.abs(h)}`;
}

/**
 * Final gate immediately before send. Approval + QC + suppress + pause.
 */
export function gateOutboundSend(input: SendGateInput): SendGateResult {
  const qc = validateOutreachEmail(input);
  const failures: string[] = [...qc.failures];

  if (input.emergencyPause) {
    failures.push("Emergency pause is active — outbound blocked");
  }
  if (input.suppressed) {
    failures.push("Recipient is suppressed");
  }
  if (!input.approved) {
    failures.push("Human approval required before send");
  }
  if (
    input.approved &&
    input.contentFingerprintAtApproval &&
    input.currentContentFingerprint &&
    input.contentFingerprintAtApproval !== input.currentContentFingerprint
  ) {
    failures.push("Content changed after approval — re-approval required");
  }

  if (input.dryRun) {
    if (failures.length === 0) {
      return { allowed: false, failures: ["dry_run"], qc };
    }
    return { allowed: false, failures, qc };
  }

  return {
    allowed: failures.length === 0,
    failures,
    qc,
  };
}
