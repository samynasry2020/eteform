/**
 * Lead qualification — configurable thresholds.
 * Scoring never overrides privacy, suppression, or approval gates.
 */

import type { SalesEntityId } from "./identities";
import type { SalesPipelineId } from "./pipelines";
import { getServiceFact } from "./knowledge-base";

export type QualificationInput = {
  pipeline: SalesPipelineId;
  entity: SalesEntityId;
  fullName?: string | null;
  companyName?: string | null;
  jobTitle?: string | null;
  countryCode?: string | null;
  email?: string | null;
  emailSource?: string | null;
  emailVerifiedAt?: Date | string | null;
  linkedinUrl?: string | null;
  websiteUrl?: string | null;
  researchSourceUrls?: string[];
  buyingIntentEvidence?: string | null;
  contactReason?: string | null;
  recommendedServiceKey?: string | null;
  /** Explicit evidence that this is NOT a competing formation agent as the only “need”. */
  isCompetingFormationProvider?: boolean;
  separateServiceNeedEvidence?: string | null;
  suppressed?: boolean;
  unsubscribed?: boolean;
  jurisdictionAllowsOutreach?: boolean;
  /** 0–100 research confidence from researcher */
  researchConfidence?: number;
};

export type QualificationThresholds = {
  minLeadScore: number;
  minConfidence: number;
  requireEmail: boolean;
  requireIntentEvidence: boolean;
  requireResearchSource: boolean;
};

export const DEFAULT_THRESHOLDS: QualificationThresholds = {
  minLeadScore: 55,
  minConfidence: 50,
  requireEmail: true,
  requireIntentEvidence: true,
  requireResearchSource: true,
};

export type QualificationResult = {
  eligible: boolean;
  status: "QUALIFIED" | "DISQUALIFIED" | "VERIFICATION_REQUIRED";
  leadScore: number;
  confidence: number;
  reasons: string[];
  disqualifyReason: string | null;
  recommendedServiceKey: string | null;
};

function scoreAuthority(title: string | null | undefined): number {
  if (!title) return 5;
  const t = title.toLowerCase();
  if (/\b(founder|co-?founder|ceo|owner|managing director|md|partner)\b/.test(t)) return 25;
  if (/\b(director|cfo|coo|general manager|gm)\b/.test(t)) return 20;
  if (/\b(head of|vp|vice president|manager)\b/.test(t)) return 12;
  return 6;
}

function scoreIntent(evidence: string | null | undefined): number {
  if (!evidence || evidence.trim().length < 20) return 0;
  const e = evidence.toLowerCase();
  let s = 15;
  if (/incorporat|formation|register(ed)? office|companies house|free zone|mainland|cs01|corporation tax|vat registration/.test(e)) {
    s += 25;
  }
  if (/expand(ing)?|enter(ing)? .*market|open(ing)? .*uk|uae|international/.test(e)) {
    s += 15;
  }
  if (/looking for|need(s|ed)?|seeking|rfq|quote/.test(e)) {
    s += 10;
  }
  return Math.min(s, 45);
}

export function qualifyLead(
  input: QualificationInput,
  thresholds: QualificationThresholds = DEFAULT_THRESHOLDS,
): QualificationResult {
  const reasons: string[] = [];

  if (input.suppressed) {
    return {
      eligible: false,
      status: "DISQUALIFIED",
      leadScore: 0,
      confidence: 0,
      reasons: ["Suppressed"],
      disqualifyReason: "suppressed",
      recommendedServiceKey: null,
    };
  }
  if (input.unsubscribed) {
    return {
      eligible: false,
      status: "DISQUALIFIED",
      leadScore: 0,
      confidence: 0,
      reasons: ["Unsubscribed"],
      disqualifyReason: "unsubscribed",
      recommendedServiceKey: null,
    };
  }
  if (input.jurisdictionAllowsOutreach === false) {
    return {
      eligible: false,
      status: "DISQUALIFIED",
      leadScore: 0,
      confidence: input.researchConfidence ?? 0,
      reasons: ["Jurisdiction does not permit this outreach"],
      disqualifyReason: "jurisdiction",
      recommendedServiceKey: null,
    };
  }

  if (
    input.isCompetingFormationProvider &&
    !input.separateServiceNeedEvidence?.trim()
  ) {
    return {
      eligible: false,
      status: "DISQUALIFIED",
      leadScore: 0,
      confidence: input.researchConfidence ?? 40,
      reasons: [
        "Competing formation provider without separate service-need evidence",
      ],
      disqualifyReason: "competitor_without_need",
      recommendedServiceKey: null,
    };
  }

  let score = 0;
  score += scoreAuthority(input.jobTitle);
  score += scoreIntent(input.buyingIntentEvidence);

  if (input.email?.includes("@")) {
    score += 10;
    reasons.push("Email present");
  }
  if (input.emailVerifiedAt) {
    score += 8;
    reasons.push("Email verification timestamp present");
  } else if (input.email) {
    reasons.push("Email not verified — verification may be required");
  }
  if (input.linkedinUrl) score += 5;
  if (input.websiteUrl) score += 5;
  if ((input.researchSourceUrls?.length ?? 0) > 0) {
    score += 8;
    reasons.push("Research sources recorded");
  }
  if (input.contactReason && input.contactReason.trim().length >= 15) {
    score += 5;
  }

  const serviceKey = input.recommendedServiceKey ?? null;
  if (serviceKey) {
    const fact = getServiceFact(serviceKey, input.entity);
    if (!fact) {
      return {
        eligible: false,
        status: "DISQUALIFIED",
        leadScore: score,
        confidence: input.researchConfidence ?? 30,
        reasons: [`Unknown service key: ${serviceKey}`],
        disqualifyReason: "unknown_service",
        recommendedServiceKey: null,
      };
    }
    score += 10;
    reasons.push(`Matched service: ${fact.key}`);
  }

  const confidence = Math.min(
    100,
    Math.max(0, input.researchConfidence ?? Math.round(score * 0.7)),
  );

  const needsVerification =
    Boolean(input.email) && !input.emailVerifiedAt && thresholds.requireEmail;

  if (thresholds.requireEmail && !input.email?.includes("@")) {
    return {
      eligible: false,
      status: "DISQUALIFIED",
      leadScore: score,
      confidence,
      reasons: [...reasons, "No usable email"],
      disqualifyReason: "no_email",
      recommendedServiceKey: serviceKey,
    };
  }

  if (thresholds.requireIntentEvidence && scoreIntent(input.buyingIntentEvidence) < 15) {
    return {
      eligible: false,
      status: "DISQUALIFIED",
      leadScore: score,
      confidence,
      reasons: [...reasons, "Insufficient buying-intent evidence"],
      disqualifyReason: "weak_intent",
      recommendedServiceKey: serviceKey,
    };
  }

  if (
    thresholds.requireResearchSource &&
    (input.researchSourceUrls?.length ?? 0) === 0
  ) {
    return {
      eligible: false,
      status: "VERIFICATION_REQUIRED",
      leadScore: score,
      confidence,
      reasons: [...reasons, "Missing research source URLs"],
      disqualifyReason: "missing_sources",
      recommendedServiceKey: serviceKey,
    };
  }

  if (needsVerification) {
    return {
      eligible: false,
      status: "VERIFICATION_REQUIRED",
      leadScore: score,
      confidence,
      reasons,
      disqualifyReason: "email_unverified",
      recommendedServiceKey: serviceKey,
    };
  }

  if (score < thresholds.minLeadScore || confidence < thresholds.minConfidence) {
    return {
      eligible: false,
      status: "DISQUALIFIED",
      leadScore: score,
      confidence,
      reasons: [
        ...reasons,
        `Below threshold (score ${score}/${thresholds.minLeadScore}, confidence ${confidence}/${thresholds.minConfidence})`,
      ],
      disqualifyReason: "below_threshold",
      recommendedServiceKey: serviceKey,
    };
  }

  return {
    eligible: true,
    status: "QUALIFIED",
    leadScore: score,
    confidence,
    reasons,
    disqualifyReason: null,
    recommendedServiceKey: serviceKey,
  };
}

/**
 * Match a primary service from evidence text — one opportunity only for first email.
 */
export function matchPrimaryService(
  evidence: string,
  entity: SalesEntityId,
): string | null {
  const e = evidence.toLowerCase();
  if (entity === "UAE") {
    if (/free zone|mainland|dubai|abu dhabi|uae compan/.test(e)) {
      return "uae_company_formation";
    }
    return null;
  }
  if (/registered office|ro address|statutory address/.test(e)) {
    return "uk_registered_office";
  }
  if (/confirmation statement|cs01/.test(e)) {
    return "uk_confirmation_statement";
  }
  if (/corporation tax|ct600|accounting|bookkeep/.test(e)) {
    return "uk_accounting_ct";
  }
  if (/incorporat|formation|new ltd|register( a)? compan|companies house/.test(e)) {
    return "uk_company_formation";
  }
  return null;
}
