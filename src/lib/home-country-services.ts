import type { SiteLocale } from "@/lib/locale";
import { formatPublicUsd } from "@/lib/format";
import { CONSULTATION_ORDER_PATH } from "@/lib/consultation";
import { SHOW_CONSULTATION_SERVICES } from "@/lib/site-flags";

export type HomeServiceItem = {
  id: string;
  title: string;
  body: string;
  /** Whole-dollar Eteform fee, or null when quote-only */
  priceUsd: number | null;
  priceNote?: string;
  linkLabel?: string;
  href: string;
  popular?: boolean;
};

export type HomeCountrySection = {
  id: string;
  kicker: string;
  title: string;
  lead: string;
  note?: string;
  ctaLabel: string;
  ctaHref: string;
  /** ISO-style flag file under /brand/flags/{code}.svg (licensing uses logo in UI) */
  flagCode: string;
  flagLabelAr: string;
  flagLabelEn: string;
  /** Branded section banner under /generated/home/{id}.webp */
  imageSrc: string;
  imageAltAr: string;
  imageAltEn: string;
  imageCaptionAr: string;
  imageCaptionEn: string;
  services: HomeServiceItem[];
};

/** Canonical public service fees (legacy USD labels for USA/intl; UK uses GBP elsewhere). */
export const PUBLIC_USD_FEES = {
  ukFormationFrom: 450,
  ukSameDay: 100,
  ukRegisteredOfficeYear: 69,
  ukDirectorAddressYear: 49,
  ukVirtualOfficeFrom: 100,
  ukVat: 99,
  ukCorpTaxUtr: 99,
  ukCs01: 55,
  ukBankGuidance: 99,
  usDelawareLlc: 449,
  usWyomingLlc: 399,
  usCaliforniaLlc: 549,
  usEin: 149,
  usBoi: 99,
  usBankGuidance: 99,
} as const;

function priceLabel(usd: number | null, locale: SiteLocale, fallback?: string) {
  if (usd == null) {
    return fallback || (locale === "en" ? "On request" : "حسب الطلب");
  }
  const base = formatPublicUsd(usd);
  return locale === "en" ? `From ${base}` : `من ${base}`;
}

const ar: HomeCountrySection[] = [
  {
    id: "uk",
    kicker: "المملكة المتحدة",
    title: "كم تكلفة تسجيل Ltd؟",
    lead: "تأسيس UK Ltd عن بُعد مع دعم بالعربية والإنجليزية. اختَر باقتك من المستويات الأربعة أدناه — العناوين والضرائب والامتثال الإضافي على صفحة الخدمات البريطانية.",
    note: "نجهّز ملف الحساب البنكي وسترايب بالكامل ونرافقك في التقديم بالمستندات المطلوبة.",
    ctaLabel: "باقات التأسيس في بريطانيا",
    ctaHref: "/packages",
    flagCode: "gb",
    flagLabelAr: "علم المملكة المتحدة",
    flagLabelEn: "United Kingdom flag",
    imageSrc: "/generated/home/uk.webp",
    imageAltAr: "أفق City of London — مركز تسجيل الشركات البريطانية لدى Companies House",
    imageAltEn: "City of London skyline — where UK companies are registered at Companies House",
    imageCaptionAr:
      "تأسيس عن بُعد للمديرين من الخليج ومصر والمغتربين — تحقق هوية ACSP ثم تقديم IN01.",
    imageCaptionEn:
      "Remote formation for Gulf, Egypt and diaspora directors: ACSP identity checks and IN01 filing.",
    services: [],
  },
  {
    id: "licensing",
    kicker: "الترخيص والاستشارات",
    title: "استشارات مكتوبة بأسعار واضحة",
    lead: "اختَر نوع الاستشارة من القائمة: EMI، محافظ، كريبتو، اختيار الدولة، هيكل الشركة البريطانية، علامات، ومسارات بنكية. لكل نوع نموذج خاص وتقرير مكتوب.",
    note: "عمل استشاري فقط — ترخيصاً أو بنكاً أو تأشيرة أو قبول بوابة دفع.",
    ctaLabel: "ابدأ استشارة",
    ctaHref: CONSULTATION_ORDER_PATH,
    flagCode: "gb",
    flagLabelAr: "Eteform",
    flagLabelEn: "Eteform",
    imageSrc: "/generated/home/licensing.webp",
    imageAltAr: "استشارات ترخيص ومشاريع — Eteform",
    imageAltEn: "Licensing and project consultations — Eteform",
    imageCaptionAr: "قائمة أنواع + سعر بالدولار + فورم مخصص لكل استشارة.",
    imageCaptionEn: "Type menu + USD price + a form tailored to each consultation.",
    services: [],
  },
];

const en: HomeCountrySection[] = [
  {
    id: "uk",
    kicker: "United Kingdom",
    title: "How much does it cost to form a UK company?",
    lead: "Remote UK Ltd formation with Arabic and English support. Choose from the four package levels below — addresses, tax and compliance add-ons live on the UK services page.",
    note: "We prepare your banking and Stripe file end-to-end and support you through submission with the required documents.",
    ctaLabel: "UK formation packages",
    ctaHref: "/packages",
    flagCode: "gb",
    flagLabelAr: "علم المملكة المتحدة",
    flagLabelEn: "United Kingdom flag",
    imageSrc: "/generated/home/uk.webp",
    imageAltAr: "أفق City of London — مركز تسجيل الشركات البريطانية لدى Companies House",
    imageAltEn: "City of London skyline — where UK companies are registered at Companies House",
    imageCaptionAr:
      "تأسيس عن بُعد للمديرين من الخليج ومصر والمغتربين — تحقق هوية ACSP ثم تقديم IN01.",
    imageCaptionEn:
      "Remote formation for Gulf, Egypt and diaspora directors: ACSP identity checks and IN01 filing.",
    services: [],
  },
  {
    id: "licensing",
    kicker: "Licensing & consulting",
    title: "Written consultations with clear USD pricing",
    lead: "Pick a consultation type from the menu: EMI, wallets, crypto, jurisdiction choice, UK company structure, trademarks and banking paths. Each type has its own form and a written report.",
    note: "Advisory work only — licence, bank, visa and payment-provider decisions sit with those authorities.",
    ctaLabel: "Start a consultation",
    ctaHref: CONSULTATION_ORDER_PATH,
    flagCode: "gb",
    flagLabelAr: "Eteform",
    flagLabelEn: "Eteform",
    imageSrc: "/generated/home/licensing.webp",
    imageAltAr: "استشارات ترخيص ومشاريع — Eteform",
    imageAltEn: "Licensing and project consultations — Eteform",
    imageCaptionAr: "قائمة أنواع + سعر بالدولار + فورم مخصص لكل استشارة.",
    imageCaptionEn: "Type menu + USD price + a form tailored to each consultation.",
    services: [],
  },
];

export function getHomeCountrySections(locale: SiteLocale): HomeCountrySection[] {
  const sections = locale === "en" ? en : ar;
  return sections.filter((section) => {
    if (!SHOW_CONSULTATION_SERVICES && section.id === "licensing") return false;
    return true;
  });
}

export function formatHomeServicePrice(
  item: HomeServiceItem,
  locale: SiteLocale,
): string {
  if (item.priceUsd == null) {
    return locale === "en" ? "Details" : "التفاصيل";
  }
  const label = formatPublicUsd(item.priceUsd);
  if (item.priceNote && /year|سنوي/i.test(item.priceNote)) {
    return locale === "en" ? `${label}/year` : `${label}/سنة`;
  }
  if (
    item.id === "uk-formation" ||
    item.id === "cy-formation" ||
    item.priceUsd === PUBLIC_USD_FEES.ukFormationFrom
  ) {
    return priceLabel(item.priceUsd, locale);
  }
  return label;
}
