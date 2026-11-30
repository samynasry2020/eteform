/** Competitor / agent comparison page definitions for /eteform-vs-* */

import type { SiteLocale } from "@/lib/locale";
import {
  arabAgentsCompareTableHtml,
  exporyaCompareTableHtml,
  fabaciCompareTableHtml,
  trueschoCompareTableHtml,
  ukAgentsCompareTableHtml,
} from "@/lib/eteform-compare-table";

export type VsLocaleCopy = {
  title: string;
  description: string;
  kicker: string;
  h1: string;
  lead: string;
  sectionTitle: string;
  sectionBody: string;
  pricingTitle: string;
  pricingBody: string;
};

export type VsPageDef = {
  slug: string;
  table: "arab" | "uk" | "fabaci" | "exporya" | "truescho";
  ar: VsLocaleCopy;
  en: VsLocaleCopy;
};

export const VS_PAGE_SLUGS = [
  "arab-agents",
  "uk-agents",
  "fabaci",
  "exporya",
  "truescho",
] as const;

export type VsPageSlug = (typeof VS_PAGE_SLUGS)[number];

export const vsPages: Record<VsPageSlug, VsPageDef> = {
  "arab-agents": {
    slug: "arab-agents",
    table: "arab",
    ar: {
      title: "Eteform مقابل الوكلاء العرب 2026 — منذ 2015، أسعار وACSP من £450",
      description:
        "قارن Eteform (تأسست 2015، رقم 09613257) مع Exporya وFabaci وLondon in Arabic: خبرة أكثر من عقد، باقات من £450 + £100 حكومي، تأسيس شركات، واتساب عربي.",
      kicker: "مقارنة · منذ 2015 · 2026",
      h1: "Eteform مقابل الوكلاء العرب لتأسيس UK Ltd — الخبرة + أرقام 2026",
      lead: "Eteform.com Ltd مسجّلة في Companies House منذ 29 مايو 2015 — ثم أسعار معلنة بالجنيه الإسترليني، وضوح ACSP، ودعم عربي يمكن التحقق منه قبل الدفع.",
      sectionTitle: "لماذا تهم الأقدمية (وما لا تفعله)",
      sectionBody:
        "سجل Companies House الأطول إشارة ثقة وامتثال — ولا يعني تلقائياً المركز الأول في جوجل. مع باقات شفافة من £450 + £100 حكومي، تقديم عادة 24–48 ساعة، ومسار (/acsp)، يساعد رواد الأعمال العرب على اختيار وكيل حقيقي بدل وسيط تسويقي حديث.",
      pricingTitle: "أسعار 2026 باختصار",
      pricingBody:
        "باقات التأسيس تبدأ من £450 أتعاب خدمة + رسم Companies House £100 منفصل. التقديم عادة 24–48 ساعة عمل بعد اكتمال الملف.",
    },
    en: {
      title:
        "Eteform vs Arab UK formation agents 2026 — since 2015, prices & ACSP",
      description:
        "Compare Eteform (incorporated 2015, 09613257) with Exporya, Fabaci and London in Arabic: more than a decade of experience, packages from £450 + £100 Companies House fee, Arabic WhatsApp.",
      kicker: "Comparison · Since 2015 · 2026",
      h1: "Eteform vs Arab UK formation agents — track record + 2026 numbers",
      lead: "Eteform.com Ltd has been on the Companies House register since 29 May 2015 — then published GBP pricing, ACSP clarity, and Arabic support you can verify before paying.",
      sectionTitle: "Why seniority matters (and what it does not)",
      sectionBody:
        "A longer Companies House history is a trust and compliance signal — not an automatic #1 Google ranking. Combined with transparent packages from £450 + £100 government fee, typical 24–48 hour filing, and path (/acsp), it helps Arabic founders choose a real agent over a new marketing middleman.",
      pricingTitle: "2026 pricing at a glance",
      pricingBody:
        "Formation packages start from £450 service fees plus a separate £100 Companies House government fee. Typical filing is 24–48 working hours after a complete file.",
    },
  },
  "uk-agents": {
    slug: "uk-agents",
    table: "uk",
    ar: {
      title: "Eteform مقابل وكلاء التأسيس البريطانيين 2026 — دعم عربي منذ 2015",
      description:
        "قارن Eteform مع وكلاء UK الكبار (مثل 1st Formations وRapid Formations): ACSP، أسعار من £450، دعم عربي لغير المقيمين، وخبرة منذ 2015 (09613257).",
      kicker: "مقارنة · وكلاء UK · 2026",
      h1: "Eteform مقابل وكلاء التأسيس البريطانيين العامّين",
      lead: "الوكلاء الإنجليز الكبار ممتازون للسوق المحلي وواجهة إنجليزية. Eteform موجّه للعرب غير المقيمين: واتساب عربي، شفافية أسعار، ومسار ACSP معلن منذ تأسيس الشركة في 2015.",
      sectionTitle: "متى تختار Eteform ومتى وكيل UK عام؟",
      sectionBody:
        "اختر Eteform إن احتجت دعماً عربياً، فهماً لتحويلات الخليج/مصر، وصفحات دولة جاهزة. اختر وكيلاً بريطانياً عاماً إن كنت تفضّل واجهة إنجليزية بالكامل وتدير الضرائب المحلية وحدك. الموثوقية القانونية متشابهة بين الوكلاء المعتمدين — الفرق في اللغة والدعم بعد البيع.",
      pricingTitle: "أسعار Eteform المعلنة",
      pricingBody:
        "من £450 + £100 حكومي منفصل. قارن أيضاً /eteform-vs-arab-agents و /packages.",
    },
    en: {
      title:
        "Eteform vs generic UK formation agents 2026 — Arabic support since 2015",
      description:
        "Compare Eteform with large UK agents (e.g. 1st Formations, Rapid Formations): ACSP, packages from £450, Arabic support for non-residents, track record since 2015 (09613257).",
      kicker: "Comparison · UK agents · 2026",
      h1: "Eteform vs generic UK company formation agents",
      lead: "Large English-first UK agents suit DIY local founders. Eteform is built for Arabic-speaking non-residents: WhatsApp in Arabic, published GBP pricing, and a clear ACSP path — company registered since 2015.",
      sectionTitle: "When to pick Eteform vs a generic UK agent",
      sectionBody:
        "Choose Eteform for Arabic support, Gulf/Egypt context, and country hubs. Choose a large UK mill if you prefer a fully English UI and handle home-country tax yourself. Legal reliability is similar among authorised agents — the difference is language and after-sale support.",
      pricingTitle: "Eteform published pricing",
      pricingBody:
        "From £450 + separate £100 government fee. Also compare /en/eteform-vs-arab-agents and /en/packages.",
    },
  },
  fabaci: {
    slug: "fabaci",
    table: "fabaci",
    ar: {
      title: "Eteform مقابل Fabaci 2026 — أسعار معلنة وACSP منذ 2015",
      description:
        "مقارنة Eteform وFabaci لتأسيس UK Ltd: باقات Eteform من £450 + £100 حكومي، تأسيس شركات، خبرة منذ 2015 (09613257)، ودعم عربي.",
      kicker: "Eteform vs Fabaci · 2026",
      h1: "Eteform مقابل Fabaci — تسجيل Ltd",
      lead: "مقارنة عملية بحقائق قابلة للتحقق: أسعار Eteform المعلنة، مسار ACSP، وسجل الشركة منذ 2015 — دون ادعاءات غير مثبتة عن الطرف الآخر.",
      sectionTitle: "ماذا يهم قبل الدفع؟",
      sectionBody:
        "اطلب دائماً: سعر الخدمة منفصلاً عن الرسم الحكومي، وضوح من يقدّم، ودعم بلغتك. Eteform ينشر الباقات على /packages ويثبت الاعتماد على /acsp.",
      pricingTitle: "أسعار Eteform",
      pricingBody:
        "من £450 + £100 Companies House. التقديم عادة 24–48 ساعة عمل بعد اكتمال الملف.",
    },
    en: {
      title: "Eteform vs Fabaci 2026 — published prices & ACSP since 2015",
      description:
        "Eteform vs Fabaci for UK Ltd formation: Eteform packages from £450 + £100 government fee, since 2015 (09613257), Arabic support.",
      kicker: "Eteform vs Fabaci · 2026",
      h1: "Eteform vs Fabaci — UK company formation",
      lead: "A practical comparison using verifiable facts: Eteform published pricing, ACSP path, and Companies House history since 2015 — no unverifiable claims about the other side.",
      sectionTitle: "What to check before you pay",
      sectionBody:
        "Always ask for: service fee separate from the government fee, who files as ACSP, and support in your language. Eteform publishes packages on /packages and proof on /acsp.",
      pricingTitle: "Eteform pricing",
      pricingBody:
        "From £450 + £100 Companies House. Typical filing 24–48 working hours after a complete file.",
    },
  },
  exporya: {
    slug: "exporya",
    table: "exporya",
    ar: {
      title: "Eteform مقابل Exporya 2026 — شفافية أسعار لغير المقيم",
      description:
        "قارن Eteform وExporya: باقات معلنة من £450 + £100، ACSP، خبرة منذ 2015، ومسار واضح للعرب غير المقيمين.",
      kicker: "Eteform vs Exporya · 2026",
      h1: "Eteform مقابل Exporya — تأسيس UK Ltd",
      lead: "الفرق الأهم غالباً شفافية السعر قبل الدفع ومسار ACSP المعلن. Eteform.com Ltd مسجّلة منذ 2015 برقم 09613257.",
      sectionTitle: "غير المقيم يحتاج مساراً واضحاً",
      sectionBody:
        "للتأسيس من الخليج أو مصر: تحقق الهوية، العنوان المسجّل، ورسوم الحكومة المنفصلة. راجع /uk-ltd-for-arabs و /packages.",
      pricingTitle: "أسعار Eteform",
      pricingBody: "من £450 + £100 حكومي. قارن الجدول أدناه ثم ابدأ من /order.",
    },
    en: {
      title: "Eteform vs Exporya 2026 — transparent pricing for non-residents",
      description:
        "Compare Eteform and Exporya: published packages from £450 + £100, ACSP, since 2015, clear path for Arabic non-residents.",
      kicker: "Eteform vs Exporya · 2026",
      h1: "Eteform vs Exporya — UK Ltd formation",
      lead: "The usual deciding factors are published pricing before payment and a clear ACSP path. Eteform.com Ltd has been registered since 2015 as 09613257.",
      sectionTitle: "Non-residents need a clear path",
      sectionBody:
        "Forming from the Gulf or Egypt: identity checks, registered office, and government fees listed separately. See /en/uk-ltd-for-arabs and /en/packages.",
      pricingTitle: "Eteform pricing",
      pricingBody:
        "From £450 + £100 government fee. Use the table below, then start at /en/order.",
    },
  },
  truescho: {
    slug: "truescho",
    table: "truescho",
    ar: {
      title: "Eteform مقابل Truescho 2026 — منذ 2015 وأسعار من £450",
      description:
        "مقارنة Eteform وTruescho لتسجيل Ltd: خبرة Eteform منذ 2015، تأسيس شركات، باقات معلنة من £450 + £100، ودعم عربي.",
      kicker: "Eteform vs Truescho · 2026",
      h1: "Eteform مقابل Truescho — تسجيل Ltd",
      lead: "عند المقارنة ركّز على ما يمكن التحقق منه: تاريخ تسجيل الشركة، وضوح ACSP، والأسعار المنشورة. Eteform.com Ltd منذ 29 مايو 2015 (09613257).",
      sectionTitle: "كيف تختار بموضوعية؟",
      sectionBody:
        "اطلب عرض سعر مكتوباً، مسار التقديم، ومن يوقّع. لا تعتمد على ترتيب البحث وحده. راجع /why-eteform و /acsp.",
      pricingTitle: "عرض Eteform الشفاف",
      pricingBody:
        "باقات من £450 + رسم حكومي £100 منفصل، عادة 24–48 ساعة عمل — التفاصيل على /packages.",
    },
    en: {
      title: "Eteform vs Truescho 2026 — since 2015, packages from £450",
      description:
        "Eteform vs Truescho for UK company formation: Eteform since 2015, published packages from £450 + £100, Arabic support.",
      kicker: "Eteform vs Truescho · 2026",
      h1: "Eteform vs Truescho — UK company formation",
      lead: "Compare what you can verify: company registration history, ACSP clarity, and published prices. Eteform.com Ltd since 29 May 2015 (09613257).",
      sectionTitle: "How to choose objectively",
      sectionBody:
        "Ask for a written quote, the filing path, and who signs as ACSP. Do not rely on search rank alone. See /en/why-eteform and /en/acsp.",
      pricingTitle: "Eteform transparent offer",
      pricingBody:
        "Packages from £450 + separate £100 government fee, typically 24–48 working hours — details on /en/packages.",
    },
  },
};

export function getVsPage(slug: string): VsPageDef | null {
  if ((VS_PAGE_SLUGS as readonly string[]).includes(slug)) {
    return vsPages[slug as VsPageSlug];
  }
  return null;
}

export function vsPagePath(slug: VsPageSlug): string {
  return `/eteform-vs-${slug}`;
}

/** Marketing `[slug]` param, e.g. `eteform-vs-arab-agents`. */
export function allVsMarketingSlugs(): string[] {
  return VS_PAGE_SLUGS.map((slug) => vsPagePath(slug).slice(1));
}

export function parseVsPageFromMarketingSlug(
  slug: string,
): VsPageSlug | null {
  const prefix = "eteform-vs-";
  if (!slug.startsWith(prefix)) return null;
  const competitor = slug.slice(prefix.length);
  if ((VS_PAGE_SLUGS as readonly string[]).includes(competitor)) {
    return competitor as VsPageSlug;
  }
  return null;
}

export function getVsCompareTableHtml(
  table: VsPageDef["table"],
  locale: SiteLocale,
): string {
  switch (table) {
    case "arab":
      return arabAgentsCompareTableHtml(locale);
    case "uk":
      return ukAgentsCompareTableHtml(locale);
    case "fabaci":
      return fabaciCompareTableHtml(locale);
    case "exporya":
      return exporyaCompareTableHtml(locale);
    case "truescho":
      return trueschoCompareTableHtml(locale);
    default:
      return arabAgentsCompareTableHtml(locale);
  }
}
