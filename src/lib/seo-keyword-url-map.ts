/**
 * Primary keyword → owner URL map (Arabic + English).
 * One commercial intent = one indexable owner. Supporting pages link, they do not compete.
 *
 * Demand/difficulty are NOT invented here — GSC evidence is attached where observed.
 */

export type KeywordCluster = {
  id: string;
  locale: "ar" | "en";
  primaryQuery: string;
  ownerPath: string;
  intent: "commercial" | "commercial-geo" | "informational" | "trust";
  /** Observed in GSC (impressions/clicks) when known; otherwise null = no fabricated volume. */
  gscEvidence: {
    window: string;
    impressions: number | null;
    clicks: number | null;
    note?: string;
  } | null;
  doNotTargetOn: string[];
  supportingPaths: string[];
};

export const KEYWORD_URL_MAP: KeywordCluster[] = [
  {
    id: "ar-formation-head",
    locale: "ar",
    primaryQuery: "تأسيس شركة في بريطانيا",
    ownerPath: "/",
    intent: "commercial",
    gscEvidence: {
      window: "2026-10-18..2026-11-14",
      impressions: 67,
      clicks: 0,
      note: "GSC variants (تاسيس شركه بريطانيه / تأسيس شركة بريطانية) ~67 impr. Owner is homepage; /guide was wrongly chosen — keep /uk-company-formation on process steps only.",
    },
    doNotTargetOn: [
      "/uk-company-formation",
      "/packages",
      "/uk-ltd-for-arabs",
      "/egypt",
      "/saudi",
      "/guide",
    ],
    supportingPaths: [
      "/uk-company-formation",
      "/uk-company-formation-cost",
      "/acsp",
      "/packages",
    ],
  },
  {
    id: "ar-formation-britaniyya",
    locale: "ar",
    primaryQuery: "تأسيس شركة بريطانية",
    ownerPath: "/",
    intent: "commercial",
    gscEvidence: {
      window: "2026-10-18..2026-11-14",
      impressions: 67,
      clicks: 0,
      note: "Same commercial head cluster as تأسيس شركة في بريطانيا — homepage owns both spellings.",
    },
    doNotTargetOn: [
      "/uk-company-formation",
      "/packages",
      "/uk-ltd-for-arabs",
      "/egypt",
      "/saudi",
      "/guide",
    ],
    supportingPaths: ["/uk-company-formation", "/packages", "/uk-company-formation-cost"],
  },
  {
    id: "ar-packages",
    locale: "ar",
    primaryQuery: "باقات تأسيس شركة بريطانية",
    ownerPath: "/packages",
    intent: "commercial",
    gscEvidence: {
      window: "2025-06-14..2026-10-13",
      impressions: 0,
      clicks: 0,
      note: "AR /packages not in top money-page GSC rows; EN /en/packages had 14 impr / 0 clicks.",
    },
    doNotTargetOn: ["/", "/uk-company-formation", "/egypt", "/saudi"],
    supportingPaths: ["/packages", "/uk-company-formation-cost"],
  },
  {
    id: "ar-egypt",
    locale: "ar",
    primaryQuery: "تأسيس شركة بريطانية من مصر",
    ownerPath: "/egypt",
    intent: "commercial-geo",
    gscEvidence: {
      window: "2026-10-18..2026-11-14",
      impressions: 9,
      clicks: 0,
      note: "/egypt page impressions 9 / pos ~26. SERP for geo query also surfaces Eteform guide + /egypt alongside aplusn.net, legalin.law, ukcompanyexperts.",
    },
    doNotTargetOn: ["/", "/uk-ltd-for-arabs", "/packages", "/uk-company-formation", "/guide"],
    supportingPaths: ["/packages", "/uk-company-formation", "/stripe-path"],
  },
  {
    id: "ar-saudi",
    locale: "ar",
    primaryQuery: "تأسيس شركة بريطانية من السعودية",
    ownerPath: "/saudi",
    intent: "commercial-geo",
    gscEvidence: {
      window: "2025-06-14..2026-10-13",
      impressions: null,
      clicks: null,
      note: "/saudi not in top-250 page rows for the 16m window; coverage = Indexed.",
    },
    doNotTargetOn: ["/", "/uk-ltd-for-arabs", "/packages", "/uk-company-formation"],
    supportingPaths: ["/packages", "/uk-company-formation", "/stripe-path"],
  },
  {
    id: "ar-uae",
    locale: "ar",
    primaryQuery: "تأسيس شركة بريطانية من الإمارات",
    ownerPath: "/uae",
    intent: "commercial-geo",
    gscEvidence: null,
    doNotTargetOn: ["/", "/uk-ltd-for-arabs", "/packages"],
    supportingPaths: ["/packages", "/uk-company-formation"],
  },
  {
    id: "ar-cost",
    locale: "ar",
    primaryQuery: "تكلفة تأسيس شركة في بريطانيا",
    ownerPath: "/uk-company-formation-cost",
    intent: "commercial",
    gscEvidence: null,
    doNotTargetOn: ["/", "/packages", "/uk-company-formation"],
    supportingPaths: ["/packages"],
  },
  {
    id: "ar-nonresident-hub",
    locale: "ar",
    primaryQuery: "تأسيس شركة في بريطانيا للعرب غير المقيمين",
    ownerPath: "/uk-ltd-for-arabs",
    intent: "informational",
    gscEvidence: null,
    doNotTargetOn: ["/egypt", "/saudi", "/packages", "/uk-company-formation"],
    supportingPaths: ["/egypt", "/saudi", "/uae", "/packages"],
  },
  {
    id: "ar-open-company",
    locale: "ar",
    primaryQuery: "فتح شركة في بريطانيا",
    ownerPath: "/",
    intent: "commercial",
    gscEvidence: {
      window: "2025-06-14..2026-10-13",
      impressions: 0,
      clicks: 0,
      note: "Not present in top-250 queries.",
    },
    doNotTargetOn: ["/uk-company-formation", "/packages"],
    supportingPaths: ["/uk-company-formation", "/packages", "/uk-ltd-for-arabs"],
  },
  {
    id: "ar-formation-process",
    locale: "ar",
    primaryQuery: "خطوات تسجيل شركة لدى Companies House",
    ownerPath: "/uk-company-formation",
    intent: "informational",
    gscEvidence: null,
    doNotTargetOn: ["/", "/packages", "/egypt", "/saudi"],
    supportingPaths: ["/", "/packages", "/uk-company-formation-cost"],
  },
  {
    id: "en-formation-head",
    locale: "en",
    primaryQuery: "UK company formation",
    ownerPath: "/en",
    intent: "commercial",
    gscEvidence: {
      window: "2025-06-14..2026-10-13",
      impressions: null,
      clicks: null,
      note: "Homepage owns EN commercial head; /en/uk-company-formation keeps process steps.",
    },
    doNotTargetOn: ["/en/uk-company-formation", "/en/packages", "/en/uk-ltd-for-arabs"],
    supportingPaths: [
      "/en/uk-company-formation",
      "/en/packages",
      "/en/uk-company-formation-cost",
    ],
  },
  {
    id: "en-packages",
    locale: "en",
    primaryQuery: "UK company formation packages",
    ownerPath: "/en/packages",
    intent: "commercial",
    gscEvidence: {
      window: "2025-06-14..2026-10-13",
      impressions: 14,
      clicks: 0,
      note: "Page-level GSC for /en/packages.",
    },
    doNotTargetOn: ["/en", "/en/uk-company-formation"],
    supportingPaths: ["/en/uk-company-formation-cost", "/en/packages"],
  },
  {
    id: "en-egypt",
    locale: "en",
    primaryQuery: "UK company formation from Egypt",
    ownerPath: "/en/egypt",
    intent: "commercial-geo",
    gscEvidence: {
      window: "2025-06-14..2026-10-13",
      impressions: 6,
      clicks: 0,
      note: "Page-level GSC for /en/egypt.",
    },
    doNotTargetOn: ["/en", "/en/uk-ltd-for-arabs"],
    supportingPaths: ["/en/packages", "/en/uk-company-formation"],
  },
  {
    id: "en-nonresident",
    locale: "en",
    primaryQuery: "UK company formation for non-residents",
    ownerPath: "/en/uk-ltd-for-arabs",
    intent: "informational",
    gscEvidence: null,
    doNotTargetOn: ["/en/uk-company-formation", "/en/egypt"],
    supportingPaths: ["/en/packages", "/en/acsp"],
  },
  {
    id: "en-registered-office",
    locale: "en",
    primaryQuery: "UK company formation with registered office",
    ownerPath: "/en/packages",
    intent: "commercial",
    gscEvidence: null,
    doNotTargetOn: ["/en", "/en/service/registered-office"],
    supportingPaths: ["/en/service/registered-office", "/en/uk-company-formation"],
  },
  {
    id: "en-same-day",
    locale: "en",
    primaryQuery: "same day incorporation companies house",
    ownerPath: "/en/service/same-day",
    intent: "commercial",
    gscEvidence: {
      window: "2026-08-16..2026-11-14",
      impressions: 22,
      clicks: 0,
      note: "GSC non-brand; previously diluted via guide redirects to /uk-company-formation.",
    },
    doNotTargetOn: ["/en", "/en/uk-company-formation", "/en/packages"],
    supportingPaths: ["/en/uk-company-formation", "/en/packages"],
  },
  {
    id: "ar-personal-code",
    locale: "ar",
    primaryQuery: "رمز شخصي Companies House",
    ownerPath: "/verify-identity",
    intent: "informational",
    gscEvidence: null,
    doNotTargetOn: ["/identity-verification", "/acsp", "/"],
    supportingPaths: ["/identity-verification", "/acsp"],
  },
  {
    id: "en-shopify-nonresident",
    locale: "en",
    primaryQuery: "shopify company formation non resident",
    ownerPath: "/en/activity/shopify-stores",
    intent: "commercial",
    gscEvidence: {
      window: "2026-08-16..2026-11-14",
      impressions: 3,
      clicks: 0,
      note: "Seen from SA/AE country filters; A Plus has no dedicated Shopify article.",
    },
    doNotTargetOn: ["/en", "/en/stripe-path", "/en/uk-company-formation"],
    supportingPaths: ["/en/stripe-path", "/en/packages"],
  },
  {
    id: "ar-stripe-worldfirst",
    locale: "ar",
    primaryQuery: "Stripe عبر WorldFirst",
    ownerPath: "/stripe-path",
    intent: "commercial",
    gscEvidence: null,
    doNotTargetOn: ["/", "/business-banking", "/uk-banking"],
    supportingPaths: ["/business-banking", "/egypt", "/packages"],
  },
];

export function ownerForQuery(query: string): KeywordCluster | undefined {
  const q = query.trim().toLowerCase();
  return KEYWORD_URL_MAP.find((c) => c.primaryQuery.toLowerCase() === q);
}

export function assertUniqueOwners(clusters: KeywordCluster[] = KEYWORD_URL_MAP) {
  const byIntentLocale = new Map<string, string>();
  for (const c of clusters) {
    if (c.intent === "informational" || c.intent === "trust") continue;
    const key = `${c.locale}:${c.primaryQuery}`;
    const prev = byIntentLocale.get(key);
    if (prev && prev !== c.ownerPath) {
      throw new Error(`Duplicate owner for ${key}: ${prev} vs ${c.ownerPath}`);
    }
    byIntentLocale.set(key, c.ownerPath);
  }
  return true;
}
