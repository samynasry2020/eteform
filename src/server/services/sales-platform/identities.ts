/**
 * Separate legal identities for ETEFORM UK vs UAE.
 * Never mix company numbers, VAT, prices, or signatures across entities.
 */

export type SalesEntityId = "UK" | "UAE";

export type SalesIdentity = {
  entity: SalesEntityId;
  legalName: string;
  tradingAs: string;
  website: string;
  primaryDomain: string;
  emailFrom: string;
  emailReplyTo: string;
  emailCcOps: string;
  phoneDisplay: string | null;
  companiesHouseNumber: string | null;
  vatNumber: string | null;
  acspNote: string | null;
  uaeTradeLicense: string | null;
  registeredOfficeLine: string;
  signatureLines: string[];
  complianceFooterEn: string;
  complianceFooterAr: string;
  orderBaseUrl: string;
};

const UK: SalesIdentity = {
  entity: "UK",
  legalName: "Eteform.com Ltd",
  tradingAs: "ETEFORM",
  website: "https://eteform.com",
  primaryDomain: "eteform.com",
  emailFrom: "start@eteform.com",
  emailReplyTo: "start@eteform.com",
  emailCcOps: "start@eteform.com",
  phoneDisplay: null,
  companiesHouseNumber: "09613257",
  vatNumber: "GB389288918",
  acspNote: "Authorised Corporate Service Provider (ACSP) registered with Companies House",
  uaeTradeLicense: null,
  registeredOfficeLine:
    "167-169 Great Portland Street, 5th Floor, London, England, W1W 5PF",
  signatureLines: [
    "Best regards,",
    "ETEFORM — Eteform.com Ltd",
    "167-169 Great Portland Street, 5th Floor, London, England, W1W 5PF",
    "Companies House no. 09613257 · VAT GB389288918",
    "https://eteform.com",
  ],
  complianceFooterEn:
    "If this is not relevant, reply STOP and we will not contact you again about this.",
  complianceFooterAr:
    "إذا لم يكن هذا مناسباً، الرجاء الرد بكلمة STOP ولن نتواصل معك مجدداً بهذا الشأن.",
  orderBaseUrl: "https://eteform.com",
};

const UAE: SalesIdentity = {
  entity: "UAE",
  legalName: "ETEFORM UAE",
  tradingAs: "ETEFORM UAE",
  website: "https://eteform.ae",
  primaryDomain: "eteform.ae",
  emailFrom: "start@eteform.com",
  emailReplyTo: "start@eteform.com",
  emailCcOps: "start@eteform.com",
  phoneDisplay: null,
  companiesHouseNumber: null,
  vatNumber: null,
  acspNote: null,
  uaeTradeLicense: null,
  registeredOfficeLine: "United Arab Emirates",
  signatureLines: [
    "Best regards,",
    "ETEFORM UAE",
    "https://eteform.ae",
  ],
  complianceFooterEn:
    "If this is not relevant, reply STOP and we will not contact you again about this.",
  complianceFooterAr:
    "إذا لم يكن هذا مناسباً، الرجاء الرد بكلمة STOP ولن نتواصل معك مجدداً بهذا الشأن.",
  orderBaseUrl: "https://eteform.ae",
};

const BY_ENTITY: Record<SalesEntityId, SalesIdentity> = { UK, UAE };

export function getSalesIdentity(entity: SalesEntityId): SalesIdentity {
  return BY_ENTITY[entity];
}

export function formatSignature(entity: SalesEntityId): string {
  return getSalesIdentity(entity).signatureLines.join("\n");
}

export function formatComplianceFooter(entity: SalesEntityId, locale: "en" | "ar"): string {
  const id = getSalesIdentity(entity);
  return locale === "ar" ? id.complianceFooterAr : id.complianceFooterEn;
}

/** Reject copy that attributes UK legal facts to UAE (or vice versa). */
export function detectIdentityMix(text: string, entity: SalesEntityId): string[] {
  const failures: string[] = [];
  const lower = text.toLowerCase();
  if (entity === "UAE") {
    if (/\b09613257\b/.test(text) || /gb389288918/i.test(text)) {
      failures.push("UAE outreach must not cite UK Companies House / VAT numbers");
    }
    if (/acsp/i.test(text) && !/uae|dubai|emirates/i.test(text)) {
      failures.push("UAE outreach should not lead with UK ACSP as primary credential");
    }
  }
  if (entity === "UK") {
    if (/eteform\.ae/i.test(lower) && !/eteform\.com/i.test(lower)) {
      failures.push("UK outreach should use eteform.com, not eteform.ae alone");
    }
  }
  return failures;
}
