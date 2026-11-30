import type { SiteLocale } from "@/lib/locale";
import { resolvePublicSiteUrl } from "@/lib/public-site-url";
import {
  campaignForPath,
  campaignMessage,
} from "@/lib/whatsapp-campaigns";

export const siteConfig = {
  name: "Eteform",
  legalName: "Eteform.com Ltd",
  /** Companies House company number — public on CH register; shown on trust pages. */
  companyNumber: "09613257",
  /** UK VAT registration (HMRC) — public trust / invoices / schema vatID. */
  vatNumber: "389288918",
  /** Dun & Bradstreet D-U-N-S® — public trust / Apple & B2B verification. */
  dunsNumber: "220906913",
  incorporatedOn: "2015-05-29",
  tagline: "تأسيس شركة في بريطانيا | UK Limited Company",
  taglineEn: "UK company formation | Limited Company for Arab entrepreneurs",
  description:
    "Eteform.com Ltd شركة بريطانية ووكيل ACSP مسجّل، تقدم خدمات تأسيس الشركات البريطانية عن بُعد.",
  descriptionEn:
    "Eteform.com Ltd is a British company and registered ACSP providing remote UK company formation services.",
  /** Never bake li-test / localhost into production sitemaps & canonicals. */
  url: resolvePublicSiteUrl(),
  wpApiUrl:
    process.env.WP_API_URL || "https://eteform.com/guide/wp-json/wp/v2",
  guideBasePath: "/guide",
  locale: "ar",
  dir: "rtl" as const,
  twitter: "@eteform",
  contactEmail: "start@eteform.com",
  /** E.164 digits only (no +). UK WhatsApp / phone */
  whatsappPhone: "447418316616",
  /** Schema / tel: href format */
  telephone: "+44-7418-316616",
  /** Human-readable display */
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
    "https://www.linkedin.com/company/eteform/",
    "https://www.trustpilot.com/review/eteform.com",
  ],
} as const;

/** Public office locations — country, address, optional phone / credentials. */
export type SiteOffice = {
  id: string;
  branchAr: string;
  branchEn: string;
  countryAr: string;
  countryEn: string;
  address: string;
  phoneDigits?: string;
  phoneDisplay?: string;
  phoneLabelAr?: string;
  phoneLabelEn?: string;
  /** Optional trust credential (e.g. Sharjah Free Zone agent no.). */
  credentialLabelAr?: string;
  credentialLabelEn?: string;
  credentialValueAr?: string;
  credentialValueEn?: string;
};

export const siteOffices: readonly SiteOffice[] = [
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
    /** UAE office phone (E.164 digits, no +) */
    phoneDigits: "971525441689",
    phoneDisplay: "+971 52 544 1689",
    phoneLabelAr: "الهاتف",
    phoneLabelEn: "Phone",
    credentialLabelAr: "رقم تسجيل وكيل المنطقة الحرة — الشارقة",
    credentialLabelEn: "Sharjah Free Zone agent registration",
    credentialValueAr: siteConfig.sharjahFreeZoneAgentNo,
    credentialValueEn: siteConfig.sharjahFreeZoneAgentNo,
  },
];

export function absoluteUrl(path = "/") {
  const base = siteConfig.url.replace(/\/$/, "");
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${base}${p}`;
}

/** Append WhatsApp campaign UTMs so return visits are not GA4 Unassigned. */
export function withWhatsAppUtm(
  urlOrPath: string,
  campaign = "wa_outbound",
): string {
  try {
    const absolute = urlOrPath.startsWith("http")
      ? urlOrPath
      : absoluteUrl(urlOrPath);
    const u = new URL(absolute);
    if (
      u.hostname !== "eteform.com" &&
      !u.hostname.endsWith(".eteform.com")
    ) {
      return absolute;
    }
    if (!u.searchParams.get("utm_source")) {
      u.searchParams.set("utm_source", "whatsapp");
    }
    if (!u.searchParams.get("utm_medium")) {
      u.searchParams.set("utm_medium", "chat");
    }
    if (!u.searchParams.get("utm_campaign")) {
      u.searchParams.set(
        "utm_campaign",
        campaign.replace(/[^a-zA-Z0-9_-]+/g, "_").slice(0, 64),
      );
    }
    return u.toString();
  } catch {
    return urlOrPath;
  }
}

/** Stamp eteform.com links inside outbound WhatsApp message bodies. */
export function stampWhatsAppUtmsInText(
  text: string,
  campaign = "wa_outbound",
): string {
  return text.replace(
    /https?:\/\/(?:www\.)?eteform\.com[^\s)\]>'"]*/gi,
    (match) => withWhatsAppUtm(match.replace(/[)،.]+$/, ""), campaign),
  );
}

/**
 * WhatsApp deep link with optional prefilled message.
 * Routes through /api/track/wa (records click + attribution token) then 302 to wa.me.
 */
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
  const resolvedMsg =
    message?.trim() || campaignMessage(campaign, locale);
  if (resolvedMsg) params.set("msg", resolvedMsg);
  params.set("locale", locale);
  if (resolvedSrc) params.set("src", resolvedSrc);
  // Persist campaign dimensions for click rows + any GA hops that see this URL.
  params.set("utm_source", "whatsapp");
  params.set("utm_medium", "site_cta");
  params.set(
    "utm_campaign",
    (resolvedSrc || "site").replace(/[^a-zA-Z0-9_-]+/g, "_").slice(0, 64),
  );
  return `/api/track/wa?${params.toString()}`;
}
