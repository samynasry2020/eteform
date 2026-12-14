/**
 * Two independent acquisition pipelines with shared suppress/dedupe hooks.
 * Messaging and qualification rules must not be mixed.
 */

export type SalesPipelineId = "DIRECT_CUSTOMER" | "BUSINESS_PARTNER";

export type PipelineDefinition = {
  id: SalesPipelineId;
  label: string;
  objective: string;
  targetProfiles: string[];
  forbiddenObjectives: string[];
  /** Intent ladder keys preferred for this pipeline (highest first). */
  intentPriority: string[];
};

export const PIPELINES: Record<SalesPipelineId, PipelineDefinition> = {
  DIRECT_CUSTOMER: {
    id: "DIRECT_CUSTOMER",
    label: "Direct customer acquisition",
    objective: "Sell approved ETEFORM services to businesses/founders for their own use",
    targetProfiles: [
      "Founders expanding internationally",
      "Existing UK/UAE companies needing admin/compliance services",
      "Entrepreneurs with documented formation or banking intent",
    ],
    forbiddenObjectives: [
      "Recruit as reseller without partner pipeline",
      "Pitch white-label agency deals as primary CTA",
    ],
    intentPriority: [
      "active_formation_or_expansion",
      "compliance_admin_need",
      "banking_payments_setup",
      "new_market_entry_signal",
      "speculative_fit",
    ],
  },
  BUSINESS_PARTNER: {
    id: "BUSINESS_PARTNER",
    label: "Business partner acquisition",
    objective: "Engage consultants, accountants, and agencies for referrals or approved reseller paths",
    targetProfiles: [
      "Accountants and bookkeepers with cross-border clients",
      "Immigration / business setup consultants",
      "Digital agencies serving founders who need entity setup",
    ],
    forbiddenObjectives: [
      "Sell personal Ltd formation as if they are the end client without clarifying partner terms",
      "Offer unapproved wholesale discounts",
    ],
    intentPriority: [
      "serves_founders_needing_entities",
      "public_partnership_interest",
      "cross_border_client_base",
      "speculative_referral_fit",
    ],
  },
};

export function getPipeline(id: SalesPipelineId): PipelineDefinition {
  return PIPELINES[id];
}

export function assertPipelineSeparation(
  pipeline: SalesPipelineId,
  messageObjective: "direct_sale" | "partner_referral" | "reseller",
): string | null {
  if (pipeline === "DIRECT_CUSTOMER" && (messageObjective === "partner_referral" || messageObjective === "reseller")) {
    return "DIRECT_CUSTOMER pipeline cannot use partner/reseller commercial objective";
  }
  if (pipeline === "BUSINESS_PARTNER" && messageObjective === "direct_sale") {
    return "BUSINESS_PARTNER pipeline should not use end-customer direct_sale framing as primary objective";
  }
  return null;
}
