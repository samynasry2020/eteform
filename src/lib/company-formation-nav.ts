import type { SiteLocale } from "@/lib/locale";

/**
 * Company Formation jurisdiction menu — compact top-nav dropdown.
 * Add new jurisdictions here without widening the main bar.
 *
 * Keep this file tiny — it is imported by the client chrome header.
 */
export type CompanyFormationNavItem = {
  id: string;
  href: string;
  flagCode: string;
  labelAr: string;
  labelEn: string;
  subAr: string;
  subEn: string;
  badgeAr?: string;
  badgeEn?: string;
  /** Open in a new tab (e.g. sister site). */
  external?: boolean;
  published: boolean;
};

/** Legacy / sibling paths retained for redirects, admin records, and links. */
export const SAUDI_COMPANY_FORMATION_PATH = "/saudi-company-formation";
export const UAE_COMPANY_FORMATION_PATH = "/uae-company-formation";
export const EGYPT_COMPANY_FORMATION_PATH = "/egypt-company-formation";
export const US_COMPANY_FORMATION_PATH = "/us-company-formation";
export const LITHUANIA_COMPANY_FORMATION_PATH = "/lithuania-company-formation";
export const UZBEKISTAN_COMPANY_FORMATION_PATH = "/uzbekistan-company-formation";

const UAE_FORMATION_URL_AR = "https://eteform.ae/ar/";
const UAE_FORMATION_URL_EN = "https://eteform.ae/";

const FORMATION_NAV_ITEMS: CompanyFormationNavItem[] = [
  {
    id: "uk",
    href: "/uk-company-formation",
    flagCode: "gb",
    labelAr: "المملكة المتحدة",
    labelEn: "United Kingdom",
    subAr: "تأسيس شركة بريطانية Limited",
    subEn: "UK Limited company formation",
    published: true,
  },
  {
    id: "uae",
    href: UAE_FORMATION_URL_AR,
    flagCode: "ae",
    labelAr: "الإمارات",
    labelEn: "United Arab Emirates",
    subAr: "تأسيس شركة في الإمارات",
    subEn: "UAE company formation",
    external: true,
    published: true,
  },
  {
    id: "egypt",
    href: EGYPT_COMPANY_FORMATION_PATH,
    flagCode: "eg",
    labelAr: "مصر",
    labelEn: "Egypt",
    subAr: "تأسيس شركة في مصر",
    subEn: "Egypt company formation",
    published: true,
  },
  {
    id: "lithuania",
    href: LITHUANIA_COMPANY_FORMATION_PATH,
    flagCode: "lt",
    labelAr: "ليتوانيا",
    labelEn: "Lithuania",
    subAr: "تأسيس شركة وإقامة",
    subEn: "Company formation & residence",
    /** Public Lithuania surfaces redirect to UK formation — keep off the live menu. */
    published: false,
  },
  {
    id: "uzbekistan",
    href: UZBEKISTAN_COMPANY_FORMATION_PATH,
    flagCode: "uz",
    labelAr: "أوزبكستان",
    labelEn: "Uzbekistan",
    subAr: "تأسيس الشركات وتأشيرة IT",
    subEn: "Business setup & IT Visa",
    badgeAr: "جديد",
    badgeEn: "New",
    published: true,
  },
];

export function getCompanyFormationNav(locale: SiteLocale = "ar") {
  const isEn = locale === "en";
  return FORMATION_NAV_ITEMS.filter((item) => item.published).map((item) => {
    const href =
      item.id === "uae"
        ? isEn
          ? UAE_FORMATION_URL_EN
          : UAE_FORMATION_URL_AR
        : item.href;
    return {
      id: item.id,
      href,
      flagCode: item.flagCode,
      label: isEn ? item.labelEn : item.labelAr,
      sub: isEn ? item.subEn : item.subAr,
      badge: item.badgeEn
        ? isEn
          ? item.badgeEn
          : item.badgeAr
        : undefined,
      external: Boolean(item.external || item.id === "uae"),
    };
  });
}

/** UK package tier anchors on /packages — stable semantic IDs. */
export const UK_PACKAGE_NAV_TIERS = [
  {
    id: "starter",
    slug: "uk-starter",
    href: "/packages#starter",
    labelAr: "Starter — £450",
    labelEn: "Starter — £450",
  },
  {
    id: "founder",
    slug: "uk-founder",
    href: "/packages#founder",
    labelAr: "Founder — £595",
    labelEn: "Founder — £595",
  },
  {
    id: "business",
    slug: "uk-business",
    href: "/packages#business",
    labelAr: "Business — £850",
    labelEn: "Business — £850",
  },
  {
    id: "premium",
    slug: "uk-premium",
    href: "/packages#premium",
    labelAr: "Premium — £1,600",
    labelEn: "Premium — £1,600",
  },
] as const;

export function getUkPackagesNav(locale: SiteLocale = "ar") {
  const isEn = locale === "en";
  return UK_PACKAGE_NAV_TIERS.map((tier) => ({
    id: tier.id,
    href: tier.href,
    label: isEn ? tier.labelEn : tier.labelAr,
  }));
}

export function packageTierAnchorId(slug: string): string | undefined {
  const hit = UK_PACKAGE_NAV_TIERS.find((t) => t.slug === slug);
  return hit?.id;
}
