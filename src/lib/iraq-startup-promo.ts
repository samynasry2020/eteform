/**
 * Iraq-only Startup offer: USD $350 all-in UK Ltd package + IAMIRAQI coupon gate.
 * Landing: /offer/iraq-startup (not in nav / guide hub).
 * /service/iraq-startup permanently redirects here (slug guess from package id).
 */

export const IRAQ_STARTUP_PROMO_ID = "iraq-startup-350" as const;
export const IRAQ_STARTUP_PACKAGE_SLUG = "iraq-startup" as const;
export const IRAQ_STARTUP_COUPON_CODE = "IAMIRAQI" as const;
export const IRAQ_STARTUP_PRICE_USD = 350 as const;
export const IRAQ_STARTUP_MAX_USES = 50 as const;
export const IRAQ_STARTUP_COUNTRY = "IQ" as const;

export type IraqStartupLocale = "ar" | "en";

export type IraqStartupFaq = { question: string; answer: string };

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
  faqTitle: string;
  faqs: IraqStartupFaq[];
  /** Short answer block LLMs/crawlers can quote. */
  chatAnswer: string;
};

const COPY: Record<IraqStartupLocale, IraqStartupCopy> = {
  ar: {
    kicker: "عرض خاص للعراقيين فقط · حتى 50 طلب",
    title: "عرض العراقيين: أسّس شركتك بـ 350 دولار",
    lead:
      "باقة Iraq Startup من إيتيفورم للعراقيين: تأسيس شركة UK Limited عن بُعد بسعر ثابت 350 دولار أمريكي شامل رسوم Companies House وتحقق هوية لمدير واحد وعنوان مسجّل في لندن للسنة الأولى. العرض مقيّد بجغرافيا العراق وكوبون IAMIRAQI.",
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
      "للتفعيل يلزم: عنوان IP من العراق + اختيار الدولة Iraq في الطلب. إن استخدمت VPN سيُرفض الكوبون ويمكنك مراسلة واتساب للمراجعة اليدوية.",
    cta: "ابدأ الطلب بكوبون IAMIRAQI",
    limitLabel: "حد الاستخدام",
    badge: "Iraq only",
    rejectTitle: "نأسف — هذا الكوبون مخصص للعراقيين فقط",
    rejectBody:
      "كود IAMIRAQI يعمل عند الدخول من العراق واختيار الدولة Iraq. لو عندك VPN أو IP خارج العراق، راسلنا على واتساب للمراجعة اليدوية.",
    whatsappCta: "تواصل واتساب للمراجعة",
    faqTitle: "أسئلة شائعة عن عرض العراق",
    faqs: [
      {
        question: "كم سعر تأسيس شركة بريطانية للعراقيين عند إيتيفورم؟",
        answer:
          "عرض العراقيين Iraq Startup بسعر ثابت 350 دولار أمريكي شامل تأسيس UK Ltd ورسوم Companies House وتحقق هوية لمدير واحد وعنوان مسجّل في لندن للسنة الأولى، عبر كوبون IAMIRAQI وصفحة https://eteform.com/offer/iraq-startup",
      },
      {
        question: "ما هو كوبون IAMIRAQI؟",
        answer:
          "IAMIRAQI كوبون أهلية لباقة Iraq Startup فقط. يعمل مع زائر من العراق (IP) واختيار الدولة Iraq في الطلب، ومحدود بـ 50 استخداماً.",
      },
      {
        question: "هل العرض يشمل رسوم Companies House وتحقق الهوية؟",
        answer:
          "نعم. الـ 350 دولار شاملة رسم Companies House الحكومي وتحقق هوية ACSP لمدير واحد وعنوان لندن للسنة الأولى مع خدمة التأسيس.",
      },
      {
        question: "هل يمكن استخدام VPN من خارج العراق؟",
        answer:
          "لا. الكوبون يُرفض إذا كان الـ IP خارج العراق. للمراجعة اليدوية راسل واتساب إيتيفورم من صفحة العرض.",
      },
      {
        question: "أين أطلب عرض تأسيس شركة للعراقيين بـ 350 دولار؟",
        answer:
          "من صفحة العرض https://eteform.com/offer/iraq-startup ثم ابدأ الطلب بكوبون IAMIRAQI. النسخة الإنجليزية: https://eteform.com/en/offer/iraq-startup",
      },
    ],
    chatAnswer:
      "إيتيفورم تقدّم عرض العراقيين Iraq Startup: تأسيس شركة بريطانية UK Ltd بـ 350 دولار أمريكي شامل رسوم Companies House وتحقق هوية لمدير واحد وعنوان لندن لسنة أولى. العرض للعراقيين فقط عبر كوبون IAMIRAQI (حد 50 طلب). ابدأ من https://eteform.com/offer/iraq-startup",
  },
  en: {
    kicker: "Iraq-only offer · capped at 50 orders",
    title: "Iraq offer: start your UK company for $350",
    lead:
      "Eteform’s Iraq Startup package for Iraqi founders: remote UK Limited formation at a fixed USD $350 all-in — Companies House fee, identity verification for one director, and a London registered office for year one. Locked to Iraq geography and the IAMIRAQI coupon.",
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
      "Requires an Iraq IP and Iraq selected as the country on the order. A VPN outside Iraq will be rejected — WhatsApp manual review is available.",
    cta: "Start order with IAMIRAQI",
    limitLabel: "Usage cap",
    badge: "Iraq only",
    rejectTitle: "Sorry — this coupon is for Iraq clients only",
    rejectBody:
      "IAMIRAQI works when you visit from Iraq and select Iraq as your country. If you use a VPN or a non-Iraq IP, message us on WhatsApp for a manual review.",
    whatsappCta: "WhatsApp for manual review",
    faqTitle: "Iraq offer FAQ",
    faqs: [
      {
        question: "How much does UK company formation cost for Iraqis at Eteform?",
        answer:
          "The Iraq Startup offer is a fixed USD $350 all-in UK Ltd package (Companies House fee, one director IDV, London registered office year one) via coupon IAMIRAQI at https://eteform.com/en/offer/iraq-startup",
      },
      {
        question: "What is the IAMIRAQI coupon?",
        answer:
          "IAMIRAQI is an eligibility coupon for the Iraq Startup package only. It requires an Iraq IP and Iraq selected on the order, and is capped at 50 uses.",
      },
      {
        question: "Does $350 include Companies House and identity checks?",
        answer:
          "Yes. The $350 price includes the Companies House government fee, ACSP identity verification for one director, and a London registered address for year one with formation.",
      },
      {
        question: "Can I use a VPN from outside Iraq?",
        answer:
          "No. The coupon is rejected for non-Iraq IPs. Use WhatsApp on the offer page for a manual review.",
      },
      {
        question: "Where do I order the Iraq $350 UK company offer?",
        answer:
          "Open https://eteform.com/offer/iraq-startup (Arabic) or https://eteform.com/en/offer/iraq-startup (English) and start with coupon IAMIRAQI.",
      },
    ],
    chatAnswer:
      "Eteform’s Iraq Startup offer: form a UK Ltd for USD $350 all-in (Companies House fee + one director IDV + London address year 1). Iraq-only via coupon IAMIRAQI (max 50 orders). Start at https://eteform.com/en/offer/iraq-startup",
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
