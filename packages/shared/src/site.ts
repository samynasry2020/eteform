import type { SiteLocale } from "./locale";
import {
  campaignForPath,
  campaignMessage,
} from "./whatsapp-campaigns";

export const siteConfig = {
  name: "Eteform",
  legalName: "Eteform.com Ltd",
  companyNumber: "09613257",
  vatNumber: "389288918",
  dunsNumber: "220906913",
  incorporatedOn: "2015-05-29",
  tagline: "تاسيس شركة بريطانية | UK Limited Company للعرب من £450",
  taglineEn: "UK company formation | Limited Company for Arab entrepreneurs from £450",
  description:
    "تاسيس شركة بريطانية (UK Ltd) لدى Companies House خلال 24–48 ساعة. أربع باقات خدمة من £450 + £30 تحقق هوية ورسوم حكومية £100 منفصلة، مع دعم عربي.",
  descriptionEn:
    "Form a UK Ltd at Companies House in 24–48 hours. Four service packages from £450 plus £30 identity verification and a separate £100 government fee, with Arabic support.",
  // Production SEO origin — strip li-test / localhost if a parent shell polluted env.
  url: (() => {
    const raw = (
      process.env.PUBLIC_SITE_URL ||
      process.env.NEXT_PUBLIC_SITE_URL ||
      "https://eteform.com"
    )
      .trim()
      .replace(/\/$/, "");
    try {
      const u = new URL(raw.includes("://") ? raw : `https://${raw}`);
      const h = u.hostname.toLowerCase();
      if (
        h === "li-test.eteform.com" ||
        h.endsWith(".li-test.eteform.com") ||
        h === "localhost" ||
        h === "127.0.0.1"
      ) {
        return "https://eteform.com";
      }
      if (u.protocol === "http:") u.protocol = "https:";
      return u.origin;
    } catch {
      return "https://eteform.com";
    }
  })(),
  wpApiUrl:
    process.env.WP_API_URL || "https://eteform.com/guide/wp-json/wp/v2",
  guideBasePath: "/guide",
  locale: "ar",
  dir: "rtl" as const,
  twitter: "@eteform",
  contactEmail: "start@eteform.com",
  whatsappPhone: "447418316616",
  telephone: "+44-7418-316616",
  phoneDisplay: "+44 7418 316616",
  whatsapp:
    "https://wa.me/447418316616?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%D8%8C%20%D8%A3%D8%B1%D9%8A%D8%AF%20%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D9%81%D8%B3%D8%A7%D8%B1%20%D8%B9%D9%86%20%D8%AA%D8%A3%D8%B3%D9%8A%D8%B3%20%D8%B4%D8%B1%D9%83%D8%A9%20%D8%A8%D8%B1%D9%8A%D8%B7%D8%A7%D9%86%D9%8A%D8%A9",
  /** Display 220×38; logo2x for retina + schema.org. */
  logo: "/brand/eteform-logo-220.webp",
  logo2x: "/brand/eteform-logo-440.webp",
  ogImage: "/og-default.jpg",
  address: "167-169 Great Portland Street, 5th Floor, London, England, W1W 5PF",
  /** Sharjah innovation-park office (display + schema). */
  uaeAddress:
    "Block C-C01-198, Sharjah Research, Technology and Innovation Park, Sharjah, United Arab Emirates.",
  /** Sharjah Free Zone agent registration / referral for the UAE office. */
  sharjahFreeZoneAgentNo: "233",
  sameAs: [
    "https://www.facebook.com/Eteform",
    "https://www.linkedin.com/company/eteform",
    "https://www.trustpilot.com/review/eteform.com",
    "https://eteform.com/guide",
    "https://g.co/kgs/eteform",
  ],
} as const;

/** Public office locations — country, address, phone only (no marketing copy). */
export const siteOffices = [
  {
    id: "uk",
    branchAr: "فرع بريطانيا",
    branchEn: "UK Office",
    countryAr: "المملكة المتحدة",
    countryEn: "United Kingdom",
    address: siteConfig.address,
    phoneDigits: siteConfig.whatsappPhone,
    phoneDisplay: siteConfig.phoneDisplay,
    phoneLabelAr: "الهاتف",
    phoneLabelEn: "Phone",
  },
  {
    id: "uae",
    branchAr: "فرع الإمارات",
    branchEn: "UAE Office",
    countryAr: "الإمارات العربية المتحدة — الشارقة",
    countryEn: "United Arab Emirates — Sharjah",
    address: siteConfig.uaeAddress,
    phoneDigits: "971525441689",
    phoneDisplay: "+971 52 544 1689",
    phoneLabelAr: "الهاتف",
    phoneLabelEn: "Phone",
    credentialLabelAr: "رقم تسجيل وكيل المنطقة الحرة — الشارقة",
    credentialLabelEn: "Sharjah Free Zone agent registration",
    credentialValueAr: siteConfig.sharjahFreeZoneAgentNo,
    credentialValueEn: siteConfig.sharjahFreeZoneAgentNo,
  },
] as const;

export function absoluteUrl(path = "/") {
  const base = siteConfig.url.replace(/\/$/, "");
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${base}${p}`;
}

export function whatsappHref(
  message?: string,
  locale: SiteLocale = "ar",
  src?: string,
) {
  const params = new URLSearchParams();
  const campaign = campaignForPath(src || "/");
  const resolvedSrc = src
    ? src.replace(/^\//, "").slice(0, 120)
    : campaign.src;
  const resolvedMsg = message?.trim() || campaignMessage(campaign, locale);
  if (resolvedMsg) params.set("msg", resolvedMsg);
  params.set("locale", locale);
  if (resolvedSrc) params.set("src", resolvedSrc);
  params.set("utm_source", "whatsapp");
  params.set("utm_medium", "site_cta");
  params.set(
    "utm_campaign",
    (resolvedSrc || "site").replace(/[^a-zA-Z0-9_-]+/g, "_").slice(0, 64),
  );
  return `/api/track/wa?${params.toString()}`;
}
