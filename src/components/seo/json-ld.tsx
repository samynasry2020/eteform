import { siteConfig, absoluteUrl } from "@/lib/site";
import type { SiteLocale } from "@/lib/locale";
import { inLanguage } from "@/lib/i18n";
import {
  COMPANIES_HOUSE_FEE_GBP,
} from "@/lib/pricing";

type JsonLd = Record<string, unknown>;

/** Countries Eteform actually serves — kept in one place so schema blocks that
 * reference coverage (contact areaServed, shipping destination) stay in sync. */
const SERVED_COUNTRIES = [
  "GB",
  "AE",
  "SA",
  "EG",
  "QA",
  "KW",
  "BH",
  "OM",
  "JO",
  "MA",
  "LB",
  "IQ",
  "TN",
  "DZ",
];

/** Companies House registered office. Not a claimed walk-in trading counter. */
const POSTAL_ADDRESS = {
  "@type": "PostalAddress",
  description: "Registered office",
  streetAddress: "5th Floor, 167-169 Great Portland Street",
  addressLocality: "London",
  addressRegion: "Greater London",
  postalCode: "W1W 5PF",
  addressCountry: "GB",
} as const;

/** Single sitewide entity id (SEO #8). Every other node references it. */
export const ORGANIZATION_ID = "https://eteform.com/#organization";
const WEBSITE_ID = "https://eteform.com/#website";
/** HMRC anti-money laundering supervision number (value confirmed by Samy, 9 Nov 2026). */
const ACSP_REGISTRATION_NUMBER = "XTML00000224050";

/** Reference to the one Organization node (use instead of inline Organization objects). */
export function organizationRef(): JsonLd {
  return { "@id": ORGANIZATION_ID };
}

/**
 * The one Organization node (dev-spec organization-schema.json, 9 Nov 2026).
 * Rendered once sitewide from the root layout. Do not add a second
 * Organization with a marketing name; Service nodes reference this by @id.
 */
export function organizationJsonLd(locale: SiteLocale = "ar"): JsonLd {
  void locale;
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: siteConfig.legalName,
    legalName: siteConfig.legalName,
    url: "https://eteform.com/",
    logo: absoluteUrl(siteConfig.logo),
    image: absoluteUrl(siteConfig.ogImage),
    foundingDate: siteConfig.incorporatedOn,
    vatID: `GB${siteConfig.vatNumber}`,
    email: siteConfig.contactEmail,
    telephone: siteConfig.telephone,
    description:
      "Eteform.com Ltd is a UK limited company and a registered ACSP, supervised by HMRC for anti-money laundering (XTML00000224050). It forms UK Limited companies remotely, with support in Arabic and English. Arabic is the default at root paths; English is under /en.",
    address: POSTAL_ADDRESS,
    identifier: [
      {
        "@type": "PropertyValue",
        name: "Companies House",
        propertyID: "CompanyNumber",
        value: siteConfig.companyNumber,
      },
      {
        "@type": "PropertyValue",
        name: "VAT",
        propertyID: "VATNumber",
        value: `GB${siteConfig.vatNumber}`,
      },
      {
        "@type": "PropertyValue",
        name: "D-U-N-S",
        propertyID: "DUNS",
        value: siteConfig.dunsNumber,
      },
      {
        "@type": "PropertyValue",
        propertyID: "HMRC anti-money laundering supervision number",
        value: ACSP_REGISTRATION_NUMBER,
      },
    ],
    sameAs: [...siteConfig.sameAs],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: siteConfig.contactEmail,
        telephone: siteConfig.telephone,
        availableLanguage: ["ar", "en"],
      },
    ],
    knowsAbout: [
      "UK company formation",
      "Authorised Corporate Service Provider (ACSP)",
      "Companies House identity verification",
    ],
  };
}

/**
 * WebSite only — no SearchAction unless a real on-site search exists.
 * One sitewide node (dev-spec), published by the Organization.
 */
export function websiteJsonLd(locale: SiteLocale = "ar"): JsonLd {
  void locale;
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: siteConfig.name,
    url: "https://eteform.com/",
    inLanguage: ["ar", "en"],
    description:
      "Arabic-default website for Eteform.com Ltd. English pages live under /en.",
    publisher: organizationRef(),
  };
}

/**
 * Kept for callers that still ask for the business node. It is an
 * Organization with the registered office, not a LocalBusiness, and it
 * does not claim opening hours or map coordinates.
 */
export function localBusinessJsonLd(locale: SiteLocale = "ar"): JsonLd {
  // Sitewide business node must stay brand/legal — not the formation head term.
  return organizationJsonLd(locale);
}

export function serviceJsonLd(input: {
  name: string;
  description: string;
  url: string;
  price?: string;
  /** ISO 4217 — inferred from £/$ in price when omitted; defaults to GBP. */
  priceCurrency?: string;
  image?: string;
  category?: string;
}): JsonLd {
  const data: JsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    url: absoluteUrl(input.url),
    provider: organizationRef(),
    areaServed: [...SERVED_COUNTRIES],
    serviceType: input.category || "UK Company Formation",
  };

  if (input.image) {
    data.image = input.image.startsWith("http")
      ? input.image
      : absoluteUrl(input.image);
  }

  if (input.price) {
    // first amount only ("£1,100 / £1,800" -> "1100"), never the digits of two prices glued together
    const priceValue = (input.price.match(/\d[\d,]*(?:\.\d+)?/)?.[0] ?? "").replace(/,/g, "") || undefined;
    const inferred = input.price.includes("£")
      ? "GBP"
      : input.price.includes("$")
        ? "USD"
        : "GBP";
    data.offers = {
      "@type": "Offer",
      priceCurrency: (input.priceCurrency || inferred).toUpperCase(),
      price: priceValue,
      description: input.price,
      url: absoluteUrl(input.url),
      availability: "https://schema.org/InStock",
      priceValidUntil: new Date(
        Date.now() + 365 * 24 * 60 * 60 * 1000,
      )
        .toISOString()
        .slice(0, 10),
    };
  }

  return data;
}

export function articleJsonLd(input: {
  title: string;
  description: string;
  url: string;
  datePublished?: string;
  dateModified?: string;
  image?: string;
  locale?: SiteLocale;
}): JsonLd {
  const pageUrl = absoluteUrl(input.url);
  const locale = input.locale || "ar";
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${pageUrl}#article`,
    headline: input.title,
    description: input.description,
    url: pageUrl,
    datePublished: input.datePublished,
    dateModified: input.dateModified || input.datePublished,
    inLanguage: inLanguage(locale),
    ...(input.image
      ? { image: [input.image.startsWith("http") ? input.image : absoluteUrl(input.image)] }
      : {}),
    // Single Organization entity (SEO #8): author/publisher reference it by @id.
    author: organizationRef(),
    publisher: organizationRef(),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": pageUrl,
    },
  };
}

export function faqJsonLd(
  items: Array<{ question: string; answer: string }>,
  options?: { max?: number; allowAboveDefaultCap?: boolean },
): JsonLd {
  const max = options?.max ?? 12;
  // Crawl #10 (19 Nov 2026): activity pages opt in to mirror ALL visible FAQs (e.g. 14 / 18).
  const cap = options?.allowAboveDefaultCap ? Math.max(15, max) : 15;
  const selected = items.slice(0, Math.max(1, Math.min(max, cap)));
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    // SEO package 2026-11-12 item 6: no raw markdown `**` in JSON-LD.
    mainEntity: selected.map((item) => ({
      "@type": "Question",
      name: item.question.split("**").join(""),
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer.split("**").join(""),
      },
    })),
  };
}

export function breadcrumbJsonLd(
  items: Array<{ name: string; url: string }>,
): JsonLd {
  // Prefer ListItem.item as { @id, name } so Google Rich Results
  // does not report "Unnamed item" for URL-only crumb targets.
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items
      .filter((item) => item.url && item.name)
      .map((item, index) => {
        const href = absoluteUrl(item.url);
        const name = item.name.trim();
        return {
          "@type": "ListItem",
          position: index + 1,
          name,
          item: {
            "@type": "WebPage",
            "@id": href,
            name,
            url: href,
          },
        };
      }),
  };
}

export function itemListJsonLd(
  name: string,
  items: Array<{ name: string; url: string }>,
): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: absoluteUrl(item.url),
    })),
  };
}

export function professionalServiceJsonLd(locale: SiteLocale = "ar"): JsonLd {
  const isEn = locale === "en";
  // Service (not a second Organization) with the offer catalog; provider is
  // the single Organization node (SEO #8).
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": absoluteUrl(
      isEn ? "/en/uk-company-formation#service" : "/uk-company-formation#service",
    ),
    name: isEn
      ? "Eteform UK Ltd remote filing service"
      : "خدمة تقديم ملفات UK Ltd عن بُعد — Eteform",
    serviceType: "UK Limited company filing",
    description: isEn ? siteConfig.descriptionEn : siteConfig.description,
    url: absoluteUrl(isEn ? "/en/uk-company-formation" : "/uk-company-formation"),
    provider: organizationRef(),
    areaServed: [...SERVED_COUNTRIES],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: isEn ? "Company formation packages" : "باقات تأسيس الشركات",
      itemListElement: [
        {
          "@type": "Offer",
          name: isEn ? "Starter" : "البداية",
          price: "450",
          priceCurrency: "GBP",
          seller: organizationRef(),
          description: isEn
            ? `Service fee; + identity verification (one director with a chip passport included in the package; £30 per additional person, £120 without a chip) and £${COMPANIES_HOUSE_FEE_GBP} Companies House fee separate; London registered office included`
            : `أتعاب خدمة؛ + £30 تحقق هوية لكل شخص إضافي (تحقق مدير واحد بجواز ذي شريحة مشمول؛ £120 للجواز بلا شريحة) و£${COMPANIES_HOUSE_FEE_GBP} رسوم Companies House منفصلة؛ عنوان لندن المسجّل مشمول`,
          url: absoluteUrl(locale === "en" ? "/en/packages" : "/packages"),
        },
        {
          "@type": "Offer",
          name: isEn ? "Founder" : "المؤسس",
          price: "650",
          priceCurrency: "GBP",
          seller: organizationRef(),
          description: isEn
            ? "Formation + London registered office + director-address privacy"
            : "تأسيس + عنوان مسجّل بلندن + خصوصية عنوان المدير",
          url: absoluteUrl(locale === "en" ? "/en/packages" : "/packages"),
        },
        {
          "@type": "Offer",
          name: isEn ? "Business" : "الأعمال",
          price: "850",
          priceCurrency: "GBP",
          seller: organizationRef(),
          description: isEn
            ? "Formation + addresses + full trading address with mail sorting"
            : "تأسيس + عناوين + عنوان تجاري كامل مع فرز البريد",
          url: absoluteUrl(locale === "en" ? "/en/packages" : "/packages"),
        },
        {
          "@type": "Offer",
          name: isEn ? "Premium" : "بريميوم",
          price: "1600",
          priceCurrency: "GBP",
          seller: organizationRef(),
          description: isEn
            ? "Full UK presence: trading address Plus + phone answering"
            : "حضور بريطاني كامل: عنوان تجاري Plus + رد هاتفي",
          url: absoluteUrl(locale === "en" ? "/en/packages" : "/packages"),
        },
      ],
    },
  };
}

/**
 * HowTo schema is intentionally disabled site-wide (SEO policy 2026).
 * Keep the helper so call sites compile; always return null.
 */
export function howToJsonLd(input: {
  name: string;
  description: string;
  url: string;
  steps: Array<string | { name: string; text: string }>;
}): JsonLd | null {
  void input;
  return null;
}

/** Reviews without invented star ratings — use only when quotes are real. */
export function reviewJsonLd(
  reviews: Array<{ quote: string; author: string }>,
): JsonLd[] {
  return reviews.map((review) => ({
    "@context": "https://schema.org",
    "@type": "Review",
    reviewBody: review.quote,
    author: {
      "@type": "Person",
      name: review.author,
    },
    itemReviewed: organizationRef(),
  }));
}

function toAbsoluteImage(image?: string | null): string {
  const trimmed = image?.trim();
  if (trimmed) {
    return trimmed.startsWith("http") ? trimmed : absoluteUrl(trimmed);
  }
  return absoluteUrl(siteConfig.ogImage);
}

export function productOfferJsonLd(input: {
  name: string;
  description: string;
  url: string;
  price: string | number | null | undefined;
  /** ISO 4217 — UK formation defaults to GBP; pass USD for USA/intl catalog rows. */
  priceCurrency?: string;
  /** Per-product image; falls back to the brand OG image when absent. */
  image?: string | null;
}): JsonLd {
  const numeric = (String(input.price ?? "").match(/\d[\d,]*(?:\.\d+)?/)?.[0] ?? "").replace(/,/g, "");
  const currency = (input.priceCurrency || "GBP").toUpperCase();
  // Use Service (not Product): Product rich results require review/aggregateRating
  // and GSC Enhancement reports FAIL without them — that surfaces as notifications.
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    image: toAbsoluteImage(input.image),
    url: absoluteUrl(input.url),
    provider: organizationRef(),
    brand: {
      "@type": "Brand",
      name: siteConfig.name,
    },
    offers: {
      "@type": "Offer",
      url: absoluteUrl(input.url),
      priceCurrency: currency,
      price: numeric || undefined,
      availability: "https://schema.org/InStock",
      seller: organizationRef(),
    },
  };
}

export function definedTermSetJsonLd(input: {
  name: string;
  description: string;
  url: string;
  terms: Array<{ name: string; url: string }>;
}): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    name: input.name,
    description: input.description,
    url: absoluteUrl(input.url),
    hasDefinedTerm: input.terms.map((term) => ({
      "@type": "DefinedTerm",
      name: term.name,
      url: absoluteUrl(term.url),
    })),
  };
}

export function definedTermJsonLd(input: {
  name: string;
  description: string;
  url: string;
  inSetUrl: string;
}): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "DefinedTerm",
    name: input.name,
    description: input.description,
    url: absoluteUrl(input.url),
    inDefinedTermSet: absoluteUrl(input.inSetUrl),
  };
}

/** Speakable — tells AI assistants/voice surfaces which parts of the page
 * are direct-answer-shaped and safe to read/quote verbatim. Not consumed by
 * classic Search rich results, so it's additive alongside the page's other
 * JSON-LD blocks rather than merged into them. */
export function speakableJsonLd(input: { url: string; cssSelectors: string[] }): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    url: absoluteUrl(input.url),
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: input.cssSelectors,
    },
  };
}

/** WebPage node with freshness + optional speakable selectors for GEO/AI citation. */
export function webpageJsonLd(input: {
  url: string;
  name: string;
  description: string;
  dateModified: string;
  datePublished?: string;
  locale?: SiteLocale;
  speakableCssSelectors?: string[];
}): JsonLd {
  const pageUrl = absoluteUrl(input.url);
  const locale = input.locale || "ar";
  const data: JsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: input.name,
    description: input.description,
    dateModified: input.dateModified,
    datePublished: input.datePublished || input.dateModified,
    inLanguage: inLanguage(locale),
    isPartOf: { "@id": WEBSITE_ID },
    about: organizationRef(),
    publisher: organizationRef(),
  };
  if (input.speakableCssSelectors?.length) {
    data.speakable = {
      "@type": "SpeakableSpecification",
      cssSelector: input.speakableCssSelectors,
    };
  }
  return data;
}

export function JsonLdScript({ data }: { data: JsonLd | JsonLd[] }) {
  // Escape "<" so a stray "</script>" (or "<!--") inside dynamic content
  // (FAQ answers, guide titles, activity descriptions) can't break out of
  // the script tag.
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
