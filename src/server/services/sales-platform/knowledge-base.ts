/**
 * Central sales knowledge base — single source for approved commercial claims.
 * Prefer live Package rows when available; fall back to approved static facts.
 * Do not hardcode prices into prompt rules; call getSalesKnowledge() / getServiceFact().
 */

import type { SalesEntityId } from "./identities";

export type ServiceFact = {
  key: string;
  entity: SalesEntityId;
  nameEn: string;
  nameAr: string;
  /** Service fee in major currency units (GBP or AED as labelled). */
  serviceFee: number;
  currency: "GBP" | "AED" | "USD";
  governmentFee: number | null;
  governmentFeeLabel: string | null;
  typicalTimeline: string;
  eligibilityNotes: string[];
  requiredDocuments: string[];
  approvedClaims: string[];
  limitations: string[];
  orderPath: string;
  /** If true, offering this as “formation for a competitor” is banned without separate evidence. */
  competitorSensitive: boolean;
};

export type SalesKnowledgeSnapshot = {
  version: string;
  generatedAt: string;
  services: ServiceFact[];
  approvedDiscounts: { code: string; description: string; maxPercent: number }[];
  bannedPromises: string[];
};

const BANNED_PROMISES = [
  "guaranteed bank account",
  "stripe guaranteed",
  "visa guaranteed",
  "حساب مضمون",
  "stripe مضمون",
  "نضمن الموافقة",
  "نضمن نجاح البنك",
];

/** Approved static catalogue — mirrors live marketing facts (service from £450 + CH £100). */
const STATIC_SERVICES: ServiceFact[] = [
  {
    key: "uk_company_formation",
    entity: "UK",
    nameEn: "UK company formation (Ltd)",
    nameAr: "تأسيس شركة بريطانية",
    serviceFee: 450,
    currency: "GBP",
    governmentFee: 100,
    governmentFeeLabel: "Companies House incorporation fee (separate)",
    typicalTimeline: "24–48 UK business hours after a complete file (not a guarantee)",
    eligibilityNotes: [
      "Non-residents can form a UK Ltd with verified identity",
      "ACSP identity verification required for directors/PSCs where applicable",
    ],
    requiredDocuments: [
      "Full legal name and date of birth",
      "Residential address",
      "Identity document for verification",
      "Proposed company name and SIC codes",
    ],
    approvedClaims: [
      "Eteform.com Ltd is an ACSP registered with Companies House (09613257)",
      "Service fee and Companies House fee are quoted separately",
    ],
    limitations: [
      "Bank, Stripe, and visa outcomes are decided by those institutions — never guaranteed",
      "Registered office and mail handling may be separate renewals",
    ],
    orderPath: "/order",
    competitorSensitive: true,
  },
  {
    key: "uk_registered_office",
    entity: "UK",
    nameEn: "UK registered office address",
    nameAr: "عنوان المكتب المسجل في بريطانيا",
    serviceFee: 52,
    currency: "GBP",
    governmentFee: null,
    governmentFeeLabel: null,
    typicalTimeline: "Activation after order and KYC where required",
    eligibilityNotes: ["Existing or newly formed UK company"],
    requiredDocuments: ["Company number", "Authorised contact details"],
    approvedClaims: ["Registered office renewal from £52/year when quoted"],
    limitations: ["Does not include accounting or tax filing unless ordered separately"],
    orderPath: "/services/uk",
    competitorSensitive: false,
  },
  {
    key: "uk_confirmation_statement",
    entity: "UK",
    nameEn: "Confirmation statement (CS01) filing support",
    nameAr: "دعم تقديم بيان التأكيد CS01",
    serviceFee: 0,
    currency: "GBP",
    governmentFee: null,
    governmentFeeLabel: "Companies House fee applies if filing online/paper per current CH rates",
    typicalTimeline: "Aligned to the company’s confirmation statement due date",
    eligibilityNotes: ["Existing UK company with overdue or upcoming CS01"],
    requiredDocuments: ["Company number", "Current officer/PSC details"],
    approvedClaims: ["Support for confirmation statement preparation and filing"],
    limitations: ["Pricing confirmed per order — do not invent a fixed package price without Package row"],
    orderPath: "/services/uk",
    competitorSensitive: false,
  },
  {
    key: "uk_accounting_ct",
    entity: "UK",
    nameEn: "UK accounting / Corporation Tax support",
    nameAr: "محاسبة وضريبة الشركات في بريطانيا",
    serviceFee: 0,
    currency: "GBP",
    governmentFee: null,
    governmentFeeLabel: null,
    typicalTimeline: "Scoped after review of books and year-end",
    eligibilityNotes: ["Existing UK company with UK tax obligations"],
    requiredDocuments: ["Company number", "Accounting records / prior returns if any"],
    approvedClaims: ["Scoped accounting and CT support for UK companies"],
    limitations: ["Quote only after scoping — no blanket price in cold email"],
    orderPath: "/services/uk",
    competitorSensitive: false,
  },
  {
    key: "uae_company_formation",
    entity: "UAE",
    nameEn: "UAE company formation",
    nameAr: "تأسيس شركة في الإمارات",
    serviceFee: 0,
    currency: "AED",
    governmentFee: null,
    governmentFeeLabel: "Government and free-zone fees vary by jurisdiction",
    typicalTimeline: "Depends on free zone / mainland authority",
    eligibilityNotes: ["Confirm mainland vs free zone before quoting"],
    requiredDocuments: ["Passport copies", "Visa status", "Activity list"],
    approvedClaims: ["ETEFORM UAE assists with UAE company setup on eteform.ae"],
    limitations: [
      "Do not quote UK Ltd prices for UAE formation",
      "Do not cite UK Companies House number on UAE-only offers",
    ],
    orderPath: "/",
    competitorSensitive: true,
  },
];

export function getStaticSalesKnowledge(): SalesKnowledgeSnapshot {
  return {
    version: "sales-kb-2026-11-30",
    generatedAt: new Date().toISOString(),
    services: STATIC_SERVICES,
    approvedDiscounts: [],
    bannedPromises: BANNED_PROMISES,
  };
}

/** Prefer getLiveSalesKnowledge() in server paths; static is safe for unit tests. */
export async function getSalesKnowledge(): Promise<SalesKnowledgeSnapshot> {
  try {
    const { getLiveSalesKnowledge } = await import("./knowledge-base-live");
    return await getLiveSalesKnowledge();
  } catch {
    return getStaticSalesKnowledge();
  }
}

export function getServiceFact(
  key: string,
  entity?: SalesEntityId,
  kb: SalesKnowledgeSnapshot = getStaticSalesKnowledge(),
): ServiceFact | null {
  const hit = kb.services.find(
    (s) => s.key === key && (entity == null || s.entity === entity),
  );
  return hit ?? null;
}

export function listServicesForEntity(
  entity: SalesEntityId,
  kb: SalesKnowledgeSnapshot = getStaticSalesKnowledge(),
): ServiceFact[] {
  return kb.services.filter((s) => s.entity === entity);
}

export function formatPriceClaim(service: ServiceFact): string | null {
  if (!service.serviceFee || service.serviceFee <= 0) return null;
  const fee = `${service.currency === "GBP" ? "£" : service.currency === "AED" ? "AED " : "$"}${service.serviceFee}`;
  if (service.governmentFee != null && service.governmentFee > 0) {
    const gov =
      service.currency === "GBP"
        ? `£${service.governmentFee}`
        : `${service.governmentFee}`;
    return `${fee} service fee + ${gov} ${service.governmentFeeLabel ?? "government fee"}`;
  }
  return `${fee} service fee`;
}

/** True if text mentions a numeric price that is not an approved figure for the service. */
export function findUnapprovedPriceMentions(
  text: string,
  service: ServiceFact | null,
): string[] {
  const failures: string[] = [];
  const money = text.match(/(?:£|AED\s*|USD\s*|\$)\s*(\d{2,5})/gi) ?? [];
  const allowed = new Set<number>();
  if (service?.serviceFee) allowed.add(service.serviceFee);
  if (service?.governmentFee) allowed.add(service.governmentFee);
  // Legacy / wrong figure we actively ban
  if (/\b226\b/.test(text) || /£\s*226/i.test(text)) {
    failures.push("Banned stale price £226 — current UK formation service fee starts at £450");
  }
  for (const m of money) {
    const n = Number(m.replace(/[^\d]/g, ""));
    if (!Number.isFinite(n)) continue;
    if (allowed.size > 0 && !allowed.has(n) && n !== 100 && n !== 450 && n !== 52) {
      failures.push(`Unapproved price mention: ${m.trim()}`);
    }
  }
  return failures;
}

export function containsBannedPromise(
  text: string,
  kb: SalesKnowledgeSnapshot = getStaticSalesKnowledge(),
): string[] {
  const lower = text.toLowerCase();
  return kb.bannedPromises.filter((p) => lower.includes(p.toLowerCase()));
}
