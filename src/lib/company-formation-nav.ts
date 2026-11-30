import type { SiteLocale } from "@/lib/locale";

/**
 * Company Formation jurisdiction menu.
 * The public offer is UK Ltd registration only.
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
  published: boolean;
};

/** Legacy paths retained only for redirects and historical admin records. */
export const SAUDI_COMPANY_FORMATION_PATH = "/saudi-company-formation";
export const UAE_COMPANY_FORMATION_PATH = "/uae-company-formation";
export const US_COMPANY_FORMATION_PATH = "/us-company-formation";

const FORMATION_NAV_ITEMS: CompanyFormationNavItem[] = [
  {
    id: "uk",
    href: "/uk-company-formation",
    flagCode: "gb",
    labelAr: "المملكة المتحدة",
    labelEn: "United Kingdom",
    subAr: "تسجيل شركة Ltd",
    subEn: "UK Company Formation",
    published: true,
  },
];

export function getCompanyFormationNav(locale: SiteLocale = "ar") {
  const isEn = locale === "en";
  return FORMATION_NAV_ITEMS.filter((item) => item.published).map((item) => ({
    id: item.id,
    href: item.href,
    flagCode: item.flagCode,
    label: isEn ? item.labelEn : item.labelAr,
    sub: isEn ? item.subEn : item.subAr,
    badge: item.badgeEn
      ? isEn
        ? item.badgeEn
        : item.badgeAr
      : undefined,
  }));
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
    labelAr: "Founder — £650",
    labelEn: "Founder — £650",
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
