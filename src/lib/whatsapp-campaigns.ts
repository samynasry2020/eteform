import type { SiteLocale } from "@/lib/locale";

export type WaCampaign = {
  src: string;
  messageAr: string;
  messageEn: string;
};

/** Intent-aware WhatsApp openers for key landings (lead-gen machine). */
export const WA_CAMPAIGNS: Record<string, WaCampaign> = {
  "uk-trademark-application": {
    src: "uk-trademark-application",
    messageAr:
      "مرحباً، جيت من صفحة تسجيل العلامة البريطانية — عايز أقدّم علامة لدى UKIPO.",
    messageEn:
      "Hello — I came from the UK trademark page. I want to file a mark with UKIPO.",
  },

  "stripe-path": {
    src: "stripe-path",
    messageAr:
      "مرحباً، جئت من صفحة مسار Stripe — أريد تسجيل شركة Ltd ثم حسابات Citi Bank، وStripe بعد ذلك.",
    messageEn:
      "Hello — I came from the Stripe path page. I want to form a UK Ltd, then open the Citi Bank accounts, and Stripe afterwards.",
  },
  "amazon-seller": {
    src: "amazon-seller",
    messageAr:
      "مرحباً، جيت من باقة بائع Amazon — محتاج شركة بريطانية + عنوان مناسب + إرشاد VAT.",
    messageEn:
      "Hello — I came from the Amazon Seller pack. I need a UK Ltd, a suitable address, and VAT guidance.",
  },
  "uk-banking": {
    src: "uk-banking",
    messageAr:
      "مرحباً، جئت من صفحة الحساب البنكي — أريد ثلاثة حسابات Citi Bank بعد الشهادة (بريطانيا وأمريكا والإمارات).",
    messageEn:
      "Hello — I came from the banking page. I want three Citi Bank accounts after the certificate (UK, US and UAE).",
  },
  "after-formation": {
    src: "after-formation",
    messageAr:
      "مرحباً، عندي شركة UK أو هأسس قريب — محتاج قائمة الخطوات بعد التأسيس.",
    messageEn:
      "Hello — I have a UK company (or will form soon). I need the after-formation checklist.",
  },
  "annual-compliance": {
    src: "annual-compliance",
    messageAr:
      "مرحباً، محتاج امتثال سنوي (CS01 / حسابات) لشركتي البريطانية.",
    messageEn:
      "Hello — I need annual compliance (CS01 / accounts) for my UK company.",
  },
  pricing: {
    src: "pricing",
    messageAr:
      "مرحباً، جيت من صفحة الباقات — عايز أعرف أنسب باقة لتأسيس UK Ltd لحالتي.",
    messageEn:
      "Hello — I came from pricing. Which UK Ltd package fits my case?",
  },
  "uk-ltd-for-arabs": {
    src: "uk-ltd-for-arabs",
    messageAr:
      "مرحباً، عايز تأسيس UK Ltd بدعم عربي — الباقات والمدة والعنوان.",
    messageEn:
      "Hello — I want UK Ltd formation with Arabic support: packages, timeline, and address.",
  },
  "uk-company-formation": {
    src: "uk-company-formation",
    messageAr:
      "مرحباً، جيت من صفحة تسجيل شركة Ltd — عايز أسجّل UK Ltd: الباقات والمدة والمستندات.",
    messageEn:
      "Hello — I came from the UK Ltd registration page. I want to form a UK Ltd: packages, timeline, and documents.",
  },
  "uk-company-formation-cost": {
    src: "uk-company-formation-cost",
    messageAr:
      "مرحباً، جيت من صفحة التكلفة — عايز أعرف الإجمالي المتوقع للتأسيس لغير المقيم.",
    messageEn:
      "Hello — I came from the cost page. What is the expected total for non-resident formation?",
  },
  order: {
    src: "order",
    messageAr:
      "مرحباً، كنت بهيّأ طلب تأسيس — محتاج مساعدة قبل الدفع.",
    messageEn:
      "Hello — I was preparing a formation order and need help before paying.",
  },
  default: {
    src: "site",
    messageAr:
      "مرحباً، أريد استشارة عن تسجيل شركة Ltd (UK Ltd) — الباقات والمدة وعنوان لندن.",
    messageEn:
      "Hello, I want to ask about forming a UK Limited company — packages, timeline, and London address options.",
  },
};

/** Map a pathname (with or without /en) to a campaign. */
export function campaignForPath(pathname: string | null | undefined): WaCampaign {
  const raw = (pathname || "/").split("?")[0] || "/";
  const path = raw.replace(/^\/en(?=\/|$)/, "") || "/";
  const segment = path.replace(/^\//, "").split("/")[0] || "default";

  if (path === "/" || path === "") return { ...WA_CAMPAIGNS.default, src: "home" };
  if (WA_CAMPAIGNS[segment]) return WA_CAMPAIGNS[segment];
  if (path.startsWith("/service/")) {
    return {
      src: path.slice(1).replace(/\//g, "-"),
      messageAr: `مرحباً، جيت من صفحة الخدمة ${path} — محتاج تفاصيل وأسعار.`,
      messageEn: `Hello — I came from ${path}. I need details and pricing.`,
    };
  }
  if (path.startsWith("/activity/")) {
    return {
      src: path.slice(1).replace(/\//g, "-"),
      messageAr: `مرحباً، جيت من صفحة النشاط ${path} — عايز تأسيس يناسب النشاط ده.`,
      messageEn: `Hello — I came from ${path}. I want formation for this activity.`,
    };
  }
  if (path.startsWith("/services/")) {
    return {
      src: path.slice(1).replace(/\//g, "-"),
      messageAr: `مرحباً، جيت من ${path} — عايز أعرف الخطوات والأسعار.`,
      messageEn: `Hello — I came from ${path}. I want steps and pricing.`,
    };
  }
  return {
    ...WA_CAMPAIGNS.default,
    src: segment.slice(0, 80) || "site",
  };
}

export function campaignMessage(campaign: WaCampaign, locale: SiteLocale): string {
  return locale === "en" ? campaign.messageEn : campaign.messageAr;
}

/** Internal coach line for the AI first turn from CTA sourceDetail. */
export function landingCoachHint(sourceDetail: string | null | undefined): string | null {
  const src = (sourceDetail || "").trim().toLowerCase();
  if (!src || src === "cloud_inbound" || src === "site" || src === "home") return null;

  const hints: Record<string, string> = {
    "stripe-path":
      "العميل جاء من صفحة مسار Stripe — المسار: تأسيس ثم حسابات Citi Bank من باقة المؤسس ثم Stripe. قرار Stripe للمنصة. اسأل عن الدولة والنشاط.",
    "amazon-seller":
      "العميل جاي من باقة بائع Amazon — ركّز على الشركة + عنوان UK + إرشاد VAT/فواتير، واسأل يبيع فين.",
    "uk-banking":
      "العميل جاء من صفحة الحساب البنكي — العرض ثلاثة حسابات Citi Bank (بريطانيا وأمريكا والإمارات) من باقة المؤسس، ونفتحها عبر شريكنا البنكي في Citi Bank عند اكتمال المستندات الثلاثة. باقة البداية بدون حساب. لا تذكر Wise أو Revolut كمسار.",
    "after-formation":
      "العميل مهتم بما بعد التأسيس — قائمة عملية (بنك، ضرائب، امتثال) واسأل هل الشركة اتأسست ولا لسه.",
    "annual-compliance":
      "العميل مهتم بامتثال سنوي (CS01/حسابات) — اسأل عن تاريخ التأسيس وحالة الشركة (نشطة/dormant).",
    pricing:
      "العميل جاي من الباقات — ساعده يختار باقة مناسبة لحالته، ومتخترعش أسعار خارج الكتالوج.",
    "uk-ltd-for-arabs":
      "العميل جاي من صفحة التأسيس للعرب — ركّز على المدة، العنوان، والدعم بالعربي.",
    "uk-company-formation":
      "العميل جاي من الصفحة التجارية لتسجيل شركة Ltd — ركّز على التقديم، المدة، والمستندات، ثم الباقة.",
    "uk-company-formation-cost":
      "العميل جاي من صفحة التكلفة — كن صريح في الرسوم (الباقة + Companies House) واسأل عن احتياجه للعنوان.",
    order:
      "العميل كان في مسار الطلب — ساعده يكمل قبل الدفع، واسأل وين توقف.",
    contact:
      "ليد من نموذج التواصل — رحّب باسمه لو معروف، واسأل عن أهم استفسار عنده.",
  };

  if (hints[src]) return hints[src];
  if (src.startsWith("service-") || src.startsWith("service/")) {
    return `العميل جاي من صفحة خدمة (${src}) — اربط الرد بالخدمة دي واسأل عن حاجته المحددة.`;
  }
  if (src.startsWith("activity-") || src.startsWith("activity/")) {
    return `العميل جاي من صفحة نشاط (${src}) — اقترح تأسيس يناسب النشاط ده.`;
  }
  return `العميل جاي من مصدر موقع: ${src} — خصّص أول رد حسب الصفحة دي.`;
}
