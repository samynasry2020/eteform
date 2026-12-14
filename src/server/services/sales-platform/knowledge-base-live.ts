/**
 * Merge live Package rows into the sales knowledge base.
 * Static facts remain the floor; DB prices override when present and active.
 */

import { prisma } from "@/server/db/prisma";
import {
  getStaticSalesKnowledge,
  type SalesKnowledgeSnapshot,
  type ServiceFact,
} from "./knowledge-base";
import type { SalesEntityId } from "./identities";

/** Map package slug patterns → sales-platform service keys. */
const SLUG_TO_SERVICE: Array<{
  match: RegExp;
  key: string;
  entity: SalesEntityId;
  governmentFee?: number | null;
  governmentFeeLabel?: string | null;
  orderPath?: string;
}> = [
  {
    match: /formation|incorporation|تأسيس|starter|growth|scale|ltd/i,
    key: "uk_company_formation",
    entity: "UK",
    governmentFee: 100,
    governmentFeeLabel: "Companies House incorporation fee (separate)",
    orderPath: "/order",
  },
  {
    match: /registered.?office|مكتب.?مسجل|ro-address/i,
    key: "uk_registered_office",
    entity: "UK",
    governmentFee: null,
    orderPath: "/services/uk",
  },
  {
    match: /confirmation|cs01|بيان.?التأكيد/i,
    key: "uk_confirmation_statement",
    entity: "UK",
    governmentFee: null,
    orderPath: "/services/uk",
  },
  {
    match: /account|corporation.?tax|ct600|محاسبة|ضريبة/i,
    key: "uk_accounting_ct",
    entity: "UK",
    governmentFee: null,
    orderPath: "/services/uk",
  },
  {
    match: /uae|dubai|free.?zone|emirates|إمارات/i,
    key: "uae_company_formation",
    entity: "UAE",
    governmentFee: null,
    orderPath: "/",
  },
];

function currencyOf(raw: string): "GBP" | "AED" | "USD" {
  const c = raw.toUpperCase();
  if (c === "AED") return "AED";
  if (c === "USD") return "USD";
  return "GBP";
}

function mapPackageToFact(pkg: {
  slug: string;
  nameEn: string;
  nameAr: string;
  price: number;
  currency: string;
  jurisdiction: string | null;
}): ServiceFact | null {
  const entity: SalesEntityId =
    pkg.jurisdiction?.toUpperCase() === "UAE" ||
    pkg.jurisdiction?.toUpperCase() === "AE"
      ? "UAE"
      : "UK";
  const hit =
    SLUG_TO_SERVICE.find(
      (r) => r.entity === entity && r.match.test(`${pkg.slug} ${pkg.nameEn} ${pkg.nameAr}`),
    ) ??
    SLUG_TO_SERVICE.find((r) => r.match.test(`${pkg.slug} ${pkg.nameEn}`));
  if (!hit) return null;

  return {
    key: hit.key,
    entity: hit.entity,
    nameEn: pkg.nameEn,
    nameAr: pkg.nameAr,
    serviceFee: Math.round(pkg.price),
    currency: currencyOf(pkg.currency),
    governmentFee: hit.governmentFee ?? null,
    governmentFeeLabel: hit.governmentFeeLabel ?? null,
    typicalTimeline:
      hit.key === "uk_company_formation"
        ? "24–48 UK business hours after a complete file (not a guarantee)"
        : "Scoped after order confirmation",
    eligibilityNotes: ["Live Package row — verify eligibility per order"],
    requiredDocuments: [],
    approvedClaims: [
      `Live catalogue price from package slug ${pkg.slug}`,
    ],
    limitations: [
      "Government fees separate when applicable",
      "Bank/Stripe/visa outcomes never guaranteed",
    ],
    orderPath: hit.orderPath ?? "/packages",
    competitorSensitive: hit.key.includes("formation"),
  };
}

/**
 * Returns knowledge snapshot with live Package prices overriding static
 * entries that share the same service key + entity (lowest active price wins
 * for formation head terms; otherwise first match).
 */
export async function getLiveSalesKnowledge(): Promise<SalesKnowledgeSnapshot> {
  const base = getStaticSalesKnowledge();
  let packages: Array<{
    slug: string;
    nameEn: string;
    nameAr: string;
    price: number;
    currency: string;
    jurisdiction: string | null;
  }> = [];

  try {
    packages = await prisma.package.findMany({
      where: { isActive: true },
      select: {
        slug: true,
        nameEn: true,
        nameAr: true,
        price: true,
        currency: true,
        jurisdiction: true,
      },
      orderBy: [{ sortOrder: "asc" }, { price: "asc" }],
      take: 200,
    });
  } catch (err) {
    console.error("[sales-platform] live package load failed", err);
    return { ...base, version: `${base.version}+static-fallback` };
  }

  const byKey = new Map<string, ServiceFact>();
  for (const s of base.services) {
    byKey.set(`${s.entity}:${s.key}`, s);
  }

  for (const pkg of packages) {
    const fact = mapPackageToFact(pkg);
    if (!fact) continue;
    const id = `${fact.entity}:${fact.key}`;
    const existing = byKey.get(id);
    if (!existing || (fact.serviceFee > 0 && (existing.serviceFee <= 0 || fact.serviceFee < existing.serviceFee))) {
      byKey.set(id, {
        ...existing,
        ...fact,
        eligibilityNotes: [
          ...(existing?.eligibilityNotes ?? []),
          ...fact.eligibilityNotes,
        ],
        approvedClaims: [
          ...(existing?.approvedClaims ?? []).slice(0, 2),
          ...fact.approvedClaims,
        ],
        limitations: existing?.limitations ?? fact.limitations,
        requiredDocuments:
          existing?.requiredDocuments?.length
            ? existing.requiredDocuments
            : fact.requiredDocuments,
        typicalTimeline: existing?.typicalTimeline || fact.typicalTimeline,
      });
    }
  }

  return {
    version: `${base.version}+live-packages`,
    generatedAt: new Date().toISOString(),
    services: Array.from(byKey.values()),
    approvedDiscounts: base.approvedDiscounts,
    bannedPromises: base.bannedPromises,
  };
}
