/**
 * Iraq-only Startup offer: USD $350 all-in UK Ltd package + IAMIRAQI coupon gate.
 * Unlisted landing: /offer/iraq-startup (not in nav / guide hub).
 */

export const IRAQ_STARTUP_PROMO_ID = "iraq-startup-350" as const;
export const IRAQ_STARTUP_PACKAGE_SLUG = "iraq-startup" as const;
export const IRAQ_STARTUP_COUPON_CODE = "IAMIRAQI" as const;
export const IRAQ_STARTUP_PRICE_USD = 350 as const;
export const IRAQ_STARTUP_MAX_USES = 50 as const;
export const IRAQ_STARTUP_COUNTRY = "IQ" as const;

export type IraqStartupLocale = "ar" | "en";

export type IraqStartupCopy = {
  kicker: string;
  title: string;
  lead: string;
  priceLabel: string;
  priceNote: string;
  includesTitle: string;
  includes: string[];
  couponTitle: string;
  couponCode: string;
  couponHint: string;
  geoNote: string;
  cta: string;
  limitLabel: string;
  badge: string;
  rejectTitle: string;
  rejectBody: string;
  whatsappCta: string;
};

const COPY: Record<IraqStartupLocale, IraqStartupCopy> = {
  ar: {
    kicker: "عرض خاص للعراقيين فقط · حتى 50 طلب",
    title: "عرض العراقيين: أسّس شركتك بـ 350 دولار",
    lead:
      "باقة Iraq Startup شاملة: تأسيس UK Ltd، رسوم Companies House، تحقق هوية لمدير واحد، وعنوان مسجّل في لندن للسنة الأولى — بسعر ثابت 350 دولار أمريكي. العرض مقيّد بجغرافيا العراق وكوبون IAMIRAQI.",
    priceLabel: "$350",
    priceNote: "شامل التأسيس + الرسوم الحكومية + IDV لمدير واحد + العنوان البريطاني (سنة أولى)",
    includesTitle: "مشمول في الـ $350",
    includes: [
      "تأسيس شركة UK Limited لدى Companies House",
      "رسم Companies House الحكومي",
      "تحقق هوية (ACSP) لمدير واحد",
      "عنوان مسجّل في لندن للسنة الأولى",
    ],
    couponTitle: "كود الخصم",
    couponCode: IRAQ_STARTUP_COUPON_CODE,
    couponHint: "يُطبَّق تلقائياً من زر الطلب. يعمل فقط مع هذه الباقة ومع زائر من العراق.",
    geoNote:
      "للتفعيل يلزم: عنوان IP من العراق + اختيار الدولة Iraq في الطلب. إن استخدمت VPN سيُرفض الكوبون.",
    cta: "ابدأ الطلب بكوبون IAMIRAQI",
    limitLabel: "حد الاستخدام",
    badge: "Iraq only",
    rejectTitle: "نأسف — هذا الكوبون مخصص للعراقيين فقط",
    rejectBody:
      "كود IAMIRAQI يعمل عند الدخول من العراق واختيار الدولة Iraq. لو عندك VPN أو IP خارج العراق، راسلنا على واتساب للمراجعة اليدوية.",
    whatsappCta: "تواصل واتساب للمراجعة",
  },
  en: {
    kicker: "Iraq-only offer · capped at 50 orders",
    title: "Iraq offer: start your UK company for $350",
    lead:
      "Iraq Startup is an all-in UK Ltd package: Companies House formation, the government filing fee, identity verification for one director, and a London registered office for year one — fixed at USD $350. Locked to Iraq geography and the IAMIRAQI coupon.",
    priceLabel: "$350",
    priceNote:
      "All-in: formation + Companies House fee + IDV for one director + UK registered address (year 1)",
    includesTitle: "Included in $350",
    includes: [
      "UK Limited company formation at Companies House",
      "Companies House government filing fee",
      "ACSP identity verification for one director",
      "London registered office for year one",
    ],
    couponTitle: "Coupon code",
    couponCode: IRAQ_STARTUP_COUPON_CODE,
    couponHint: "Prefills from the order button. Works only with this package and Iraq visitors.",
    geoNote:
      "Requires an Iraq IP and Iraq selected as the country on the order. A VPN outside Iraq will be rejected.",
    cta: "Start order with IAMIRAQI",
    limitLabel: "Usage cap",
    badge: "Iraq only",
    rejectTitle: "Sorry — this coupon is for Iraq clients only",
    rejectBody:
      "IAMIRAQI works when you visit from Iraq and select Iraq as your country. If you use a VPN or a non-Iraq IP, message us on WhatsApp for a manual review.",
    whatsappCta: "WhatsApp for manual review",
  },
};

export function iraqStartupCopy(locale: IraqStartupLocale): IraqStartupCopy {
  return COPY[locale];
}

export function isIraqStartupPackageSlug(slug: string | null | undefined): boolean {
  return (slug || "").trim().toLowerCase() === IRAQ_STARTUP_PACKAGE_SLUG;
}

export function normalizeIraqCountryCode(raw: string | null | undefined): string {
  const c = (raw || "").trim().toUpperCase();
  if (c === "IRQ" || c === "IRAQ") return "IQ";
  return c;
}

export function isIraqCountryCode(raw: string | null | undefined): boolean {
  return normalizeIraqCountryCode(raw) === IRAQ_STARTUP_COUNTRY;
}

export function iraqStartupOrderPath(locale: IraqStartupLocale): string {
  const q = `package=${IRAQ_STARTUP_PACKAGE_SLUG}&promo=${IRAQ_STARTUP_PROMO_ID}&coupon=${IRAQ_STARTUP_COUPON_CODE}`;
  return locale === "en" ? `/en/order?${q}` : `/order?${q}`;
}

export function iraqStartupOfferPath(locale: IraqStartupLocale): string {
  return locale === "en" ? "/en/offer/iraq-startup" : "/offer/iraq-startup";
}

export function iraqStartupWhatsAppHref(locale: IraqStartupLocale): string {
  const text =
    locale === "en"
      ? "Hi — I need a manual review for the Iraq $350 IAMIRAQI offer (VPN / IP issue)."
      : "مرحباً — أحتاج مراجعة يدوية لعرض العراق 350 دولار وكوبون IAMIRAQI (مشكلة VPN أو IP).";
  return `https://wa.me/447418316616?text=${encodeURIComponent(text)}`;
}

/**
 * Cloudflare country for the paid IAMIRAQI gate.
 * Requires CF-Ray + CF-Connecting-IP + CF-IPCountry (same edge markers Cloudflare
 * sets when it proxies a request). Client-forged headers remain possible if the
 * origin is reachable without Cloudflare; keep the origin CF-only at the edge.
 */
export function cloudflareCountryFromHeaders(headers: Headers): string | null {
  const ray = (headers.get("cf-ray") || "").trim();
  const connecting = (headers.get("cf-connecting-ip") || "").trim();
  if (!ray || !connecting) return null;
  const raw = headers.get("cf-ipcountry");
  if (!raw) return null;
  const code = normalizeIraqCountryCode(raw);
  if (!code || code === "XX" || code === "T1" || code === "A1" || code === "A2" || code === "O1") {
    return null;
  }
  if (!/^[A-Z]{2}$/.test(code)) return null;
  return code;
}

export function iraqCouponRejectMessage(locale: "ar" | "en"): string {
  const c = iraqStartupCopy(locale);
  return `${c.rejectTitle}. ${c.rejectBody}`;
}
