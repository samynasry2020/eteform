import type {
  ActivityFaq,
  ActivityPackage,
  ActivityPage,
} from "@/lib/activities-types";

/** Build an English package block while keeping the AR price point. */
export function buildEnActivityPackage(
  base: ActivityPackage,
  shortLabel: string,
): ActivityPackage {
  const isPremium =
    base.price.includes("1890") ||
    base.price.includes("1663") ||
    base.price.includes("1512") ||
    base.price.includes("1361");

  return {
    name: `${shortLabel} — full package`,
    price: base.price,
    priceNote:
      "Service package price for formation + one year of addresses where included. Companies House government fees are paid separately at the rate in force when we file.",
    duration:
      "the company is usually registered within 24 hours (per GOV.UK) after a complete file · addresses for one year where included",
    bestFor: isPremium
      ? `Operators who need a fuller ${shortLabel} setup with stronger banking/compliance guidance`
      : `Founders who want a clean ${shortLabel} start with privacy and a path to a business account`,
    includes: [
      "UK Limited formation at Companies House remotely",
      "Digital Certificate of Incorporation and core documents",
      "London registered office for one year (where included in this package)",
      "Director service address for register privacy for one year (where included)",
      "SIC code guidance matched to this activity",
      "Business account guidance (WorldFirst, subject to eligibility)",
      "Reminder for the first Confirmation Statement deadline",
      "Arabic & English support until the CRN is issued",
      ...(isPremium
        ? [
            "Enhanced post-formation guidance for higher-risk or regulated-looking activities",
          ]
        : []),
    ],
    notIncluded: [
      "Companies House government filing fees",
      "VAT registration (add later if needed)",
      "Ongoing monthly bookkeeping or platform management",
      "Bank or payment-provider decisions sit outside formation",
      "Local licences in your country of operation (arrange with a local adviser)",
    ],
    documents: [
      "Valid passport for each director/shareholder",
      "Recent proof of address (utility bill or bank statement)",
      "Clear photo for identity checks if required under ACSP verification",
    ],
    dataNeeded: [
      "Proposed English company name (ideally 2–3 options)",
      "Full legal name as on the passport for each director and shareholder",
      "Date of birth and nationality",
      "Share percentages between shareholders",
      `Short description of the ${shortLabel} activity and income sources`,
      "Current country of residence, email and WhatsApp",
      "Residential address for internal records (not published if you use a service address)",
    ],
    timeline: [
      {
        title: "Day 0",
        detail: "We collect data and documents, then review the name and SIC",
      },
      {
        title: "Within hours",
        detail: "ACSP identity verification and file completion",
      },
      {
        title: "Usually within 24 hours (GOV.UK)",
        detail: "IN01 filing and issue of the CRN and certificate",
      },
      {
        title: "After formation",
        detail: "Address activation and business-account guidance",
      },
    ],
  };
}

export function buildEnActivityFaqs(
  shortLabel: string,
  navLabel: string,
): ActivityFaq[] {
  return [
    {
      id: "en-a1",
      question: `Can non-residents Form a UK Ltd for ${shortLabel}?`,
      answer:
        "Yes. Non-residents can be directors and shareholders. Identity is verified remotely, and the registered office must be in the UK.",
    },
    {
      id: "en-a2",
      question: "Does forming a UK company give me a UK visa or residency?",
      answer:
        "No. Company registration is separate from immigration. Any visa route has its own Home Office rules.",
    },
    {
      id: "en-a3",
      question: `What is included in the ${navLabel} package price?`,
      answer:
        "The listed package covers our formation service and the address elements described on the page. Companies House government fees are separate. Bank or Stripe approval is decided by the provider when all requirements are fully met.",
    },
  ];
}


const BUNDLED_FEE_PRICE_NOTE_EN: Record<string, string> = {
  "mobile-app-publishers":
    "Complete package price £780 for formation + one year of addresses where included. It includes the £100 Companies House government fee and the identity check; no separate Companies House or identity-check fee is added at checkout.",
  "media-production":
    "Complete package price £780 for formation + one year of addresses where included. It includes the £100 Companies House government fee and the identity check; no separate Companies House or identity-check fee is added at checkout.",
};

const BUNDLED_FEE_FAQ_ANSWER_EN =
  "The listed package covers our formation service and the address elements described on the page. The £780 price includes the £100 Companies House government fee and the identity check, and no separate Companies House or identity-check fee is added at checkout. Bank or Stripe approval is decided by the provider when all requirements are fully met.";

function withBundledFeePriceNote(pkg: ActivityPackage, slug: string): ActivityPackage {
  const note = BUNDLED_FEE_PRICE_NOTE_EN[slug];
  if (!note) return pkg;
  return {
    ...pkg,
    priceNote: note,
    includes: [
      ...pkg.includes,
      "Companies House government fee (£100) — included in the package price",
      "ACSP identity verification — included in the package price",
    ],
    notIncluded: pkg.notIncluded.filter(
      (item) => item !== "Companies House government filing fees",
    ),
  };
}

export function withBundledFeeFaqs(faqs: ActivityFaq[], slug: string): ActivityFaq[] {
  if (!BUNDLED_FEE_PRICE_NOTE_EN[slug]) return faqs;
  return faqs.map((f) =>
    f.question.startsWith("What is included in the ") &&
    f.question.endsWith(" package price?")
      ? { ...f, answer: BUNDLED_FEE_FAQ_ANSWER_EN }
      : f,
  );
}

export function localizeActivityPageEn(
  base: ActivityPage,
  overlay: Partial<ActivityPage>,
): ActivityPage {
  const shortLabel = overlay.shortLabel || base.shortLabel;
  const navLabel = overlay.navLabel || base.navLabel;
  const lead = overlay.lead || base.lead;

  return {
    ...base,
    ...overlay,
    keywords: overlay.keywords || base.keywords,
    benefits: overlay.benefits || [
      "A clear UK Limited entity for clients, platforms and banking applications",
      "Remote Companies House filing with ACSP identity verification",
      "London registered office available with formation packages",
      "Arabic and English support from Eteform through setup",
    ],
    whenItFits: overlay.whenItFits || [
      "You need a UK company for this activity and can describe the business clearly",
      "You want remote formation without travelling to the UK",
      "You are ready to keep annual compliance (CS01 and tax filings) on track",
    ],
    whenItDoesNot: overlay.whenItDoesNot || [
      "You only need a UK visa or residency — a company does not provide that",
      "The activity is not ready to operate or invoice yet",
      "Local licences are required where you trade and you have not planned for them",
    ],
    sections: overlay.sections || [
      { title: "Overview", body: lead },
      {
        title: "What the full package usually covers",
        body: "Formation remotely, core documents, London address options where included, SIC guidance for this activity, and practical next steps for banking — no fake visa claims; the financial institution decides approval when all requirements are met.",
      },
      {
        title: "Next steps",
        bullets: [
          "Compare packages on /en/packages",
          "Start formation via /en/order",
          "Prepare passport and proof of address for ACSP checks",
          "Keep Corporation Tax and CS01 deadlines on your calendar after the CRN",
        ],
      },
    ],
    package: withBundledFeePriceNote(
      overlay.package || buildEnActivityPackage(base.package, shortLabel),
      base.slug,
    ),
    packages: overlay.packages || base.packages,
    packageCompare: overlay.packageCompare || base.packageCompare,
    faqs: withBundledFeeFaqs(
      overlay.faqs || buildEnActivityFaqs(shortLabel, navLabel),
      base.slug,
    ),
  };
}
