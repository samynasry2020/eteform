import type { SiteLocale } from "@/lib/locale";

/**
 * Document titles for guides whose WordPress headline exceeds 70 characters
 * once the site template appends " | Eteform". The visible H1 uses the same
 * field. Keep each value at 59 characters or fewer.
 */
export const GUIDE_TITLE_OVERRIDES: Record<
  string,
  Partial<Record<SiteLocale, string>>
> = {
  "companies-house-changes-acsp-identity-verification-2026": {
    ar: "تحقق الهوية وACSP في Companies House 2026",
  },
  "uk-company-branch-office-egypt-guide-2026": {
    ar: "فرع شركة بريطانية في مصر 2026",
  },
  "memorandum-and-articles-of-association-guide-2026": {
    en: "Articles of association and the UK memorandum",
  },
  "uk-ecommerce-non-resident-guide-2026": {
    en: "UK e-commerce for non-resident founders",
  },
  "uk-company-registers-guide-2026": {
    en: "UK company registers you must keep",
  },
  // Narrow PAS guides away from the AR head term owned by /uk-company-formation
  "benefits-uk-company-formation-arabs-2026": {
    ar: "فوائد UK Ltd لغير المقيم 2026",
  },
  "open-uk-branch-foreign-company-2026": {
    ar: "فرع أجنبي أم UK Ltd جديدة 2026",
  },
  "cheapest-company-formation-europe-2026": {
    ar: "أرخص تأسيس شركة في أوروبا 2026 — مقارنة",
  },
  "form-usa-company-non-residents-vs-uk-2026": {
    ar: "شركة أمريكية لغير المقيم 2026 — ومتى UK Ltd",
  },
  "what-is-uk-british-company-2026": {
    ar: "ما هي UK Ltd وكيف تعمل لغير المقيم 2026",
  },
  "uk-company-types-arabs-2026": {
    ar: "أنواع الشركات في بريطانيا 2026",
  },
  // Banking / compare keepers — stay off /uk-banking and /business-banking head terms
  "open-wise-revolut-business-uk-guide-2026": {
    ar: "حساب Wise وRevolut لشركة بريطانية 2026",
    en: "Wise and Revolut Business for a UK Ltd",
  },
  "wise-vs-revolut-for-uk-business-2026": {
    ar: "مقارنة Wise وRevolut Business لـ UK Ltd",
    en: "Wise vs Revolut Business for UK Ltd 2026",
  },
  "uk-personal-bank-account-for-arabs-2026": {
    ar: "حساب بنكي شخصي في بريطانيا 2026",
  },
  // Long-tail education — narrow away from money-page head terms
  "15-common-mistakes-uk-company-formation-2026": {
    ar: "15 خطأ شائعاً عند فتح UK Ltd وكيف تتجنبها",
  },
  "uk-company-formation-morocco-jordan-guide-2026": {
    ar: "ملاحظات UK Ltd من المغرب والأردن 2026",
  },
  "uk-trademark-registration-guide": {
    ar: "دليل علامة تجارية بريطانية للمؤسسين",
  },
  "uk-trademark-registration-guide-for-arabs-2026": {
    en: "UK trademark filing steps explained for founders",
  },
};

const BRAND_SUFFIX = " | Eteform";

export function guideDocumentTitle(title: string): string {
  return `${title}${BRAND_SUFFIX}`;
}

export function applyGuideTitleOverride<
  T extends { slug: string; title: string; locale?: string | null },
>(post: T, requestedLocale?: SiteLocale): T {
  const locale: SiteLocale =
    requestedLocale ?? (post.locale === "en" ? "en" : "ar");
  const next = GUIDE_TITLE_OVERRIDES[post.slug]?.[locale];
  if (!next || next === post.title) return post;
  return { ...post, title: next };
}
