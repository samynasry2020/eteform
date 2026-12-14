import { localizePriceLabel } from "@/lib/localize-price-label";
import {
  isUsaCatalogRow,
  showUsaOnPublicSite,
} from "@/lib/usa-public";
import { prisma } from "@/server/db/prisma";
import { IRAQ_STARTUP_PACKAGE_SLUG } from "@/lib/iraq-startup-promo";

export type CatalogProduct = {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  groupName: string;
  groupSlug: string;
  gid: string;
  slug: string;
  price: number | null;
  priceLabel: string;
  billingcycle: string | null;
  category: string;
  imageUrl: string | null;
  currency: string;
};

function moneyPrefix(currency?: string | null) {
  const c = (currency || "GBP").toUpperCase();
  if (c === "GBP") return "£";
  if (c === "EUR") return "€";
  if (c === "USD") return "$";
  return `${c} `;
}

function money(amount: number | null, currency?: string | null) {
  if (amount === null || Number.isNaN(amount)) return "Contact us";
  if (amount === 0) return "Free";
  return `${moneyPrefix(currency)}${Math.round(amount)}`;
}

/** Slugs must match `storeGroupMeta` / sitemap `/store/{group}` URLs. */
const categoryGroup: Record<
  string,
  { nameAr: string; nameEn: string; slug: string }
> = {
  FORMATION: {
    nameAr: "تأسيس الشركات",
    nameEn: "UK company formation",
    slug: "uk-company-formation",
  },
  ADDRESSES: {
    nameAr: "العناوين",
    nameEn: "Addresses & mail",
    slug: "uk-addresses-mail",
  },
  TAX_PAYROLL: {
    nameAr: "الضرائب والرواتب",
    nameEn: "Tax & payroll",
    slug: "uk-tax-payroll",
  },
  COMPLIANCE: {
    nameAr: "الامتثال",
    nameEn: "Annual compliance",
    slug: "uk-annual-compliance",
  },
  ADDITIONAL: {
    nameAr: "خدمات إضافية",
    nameEn: "Add-on services",
    slug: "uk-additional-services",
  },
  VISA: { nameAr: "التأشيرات", nameEn: "Visas", slug: "visa" },
  DOCUMENTATION: {
    nameAr: "المستندات",
    nameEn: "Documents",
    slug: "documentation",
  },
  // Retired store hub — keep slug for legacy rows; public links go to /store.
  INTL_FORMATION: {
    nameAr: "تأسيس دولي",
    nameEn: "International formation",
    slug: "international-formation",
  },
  RESIDENCY: {
    nameAr: "الإقامة والاستثمار",
    nameEn: "Residency & investment",
    slug: "residency",
  },
  LICENSING: {
    nameAr: "التراخيص",
    nameEn: "Licensing",
    slug: "licensing",
  },
  READY_FILES: {
    nameAr: "ملفات جاهزة",
    nameEn: "Ready files",
    slug: "ready-files",
  },
  SUPPORT_INTL: {
    nameAr: "خدمات داعمة دولية",
    nameEn: "Support services",
    slug: "support-services",
  },
};

export async function getCatalog(locale: "ar" | "en" = "ar") {
  try {
    const services = await prisma.service.findMany({
      where: { isActive: true },
      orderBy: [{ sortOrder: "asc" }, { nameAr: "asc" }],
    });

    const visible = showUsaOnPublicSite()
      ? services
      : services.filter(
          (s) =>
            !isUsaCatalogRow({
              slug: s.slug,
              jurisdiction: s.jurisdiction,
              usaStateCode: s.usaStateCode,
              usaEntityType: s.usaEntityType,
              nameEn: s.nameEn,
              nameAr: s.nameAr,
            }),
        );

    const catalogProducts: CatalogProduct[] = visible.map((s) => {
      const group = categoryGroup[s.category] || {
        nameAr: s.category,
        nameEn: s.category,
        slug: s.category.toLowerCase(),
      };
      return {
        id: s.id,
        name: locale === "en" ? s.nameEn : s.nameAr,
        nameEn: s.nameEn,
        description: locale === "en" ? s.descriptionEn : s.descriptionAr,
        groupName: locale === "en" ? group.nameEn : group.nameAr,
        groupSlug: group.slug,
        gid: s.category,
        slug: s.slug,
        price: s.price,
        priceLabel: localizePriceLabel(
          s.priceLabel || money(s.price, s.currency),
          locale,
        ),
        billingcycle: s.priceLabel?.includes("سنة") ? "annually" : "one-time",
        category: s.category,
        imageUrl: s.imageUrl,
        currency: (s.currency || "GBP").toUpperCase(),
      };
    });

    const groupMap = new Map<string, { id: string; name: string; slug: string }>();
    for (const p of catalogProducts) {
      // Dead store hub URL — do not surface as a store group chip.
      if (p.groupSlug === "international-formation") continue;
      if (!groupMap.has(p.groupSlug)) {
        groupMap.set(p.groupSlug, {
          id: p.gid,
          name: p.groupName,
          slug: p.groupSlug,
        });
      }
    }

    return {
      groups: [...groupMap.values()],
      products: catalogProducts,
      currency: { id: 1, code: "GBP", prefix: "£" },
    };
  } catch (err) {
    console.error("[catalog] getCatalog failed — empty fallback", err);
    return {
      groups: [] as { id: string; name: string; slug: string }[],
      products: [] as CatalogProduct[],
      currency: { id: 1, code: "GBP", prefix: "£" },
    };
  }
}

export async function getProductById(id: string) {
  const catalog = await getCatalog();
  return catalog.products.find((p) => p.id === id || p.slug === id) || null;
}

export async function getProductsByGroupSlug(
  groupSlug: string,
  locale: "ar" | "en" = "ar",
) {
  const catalog = await getCatalog(locale);
  return catalog.products.filter((p) => p.groupSlug === groupSlug);
}

export async function getPackages(
  locale: "ar" | "en" = "ar",
  opts?: { jurisdiction?: "UK" | "USA" | "all" },
) {
  try {
    const jurisdiction = opts?.jurisdiction ?? "UK";
    if (jurisdiction === "USA" && !showUsaOnPublicSite()) {
      return [];
    }
    const packages = await prisma.package.findMany({
      where: {
        isActive: true,
        // Iraq Startup is offer/coupon gated — never list on /packages.
        NOT: { slug: IRAQ_STARTUP_PACKAGE_SLUG },
        ...(jurisdiction === "all"
          ? showUsaOnPublicSite()
            ? {}
            : {
                OR: [{ jurisdiction: null }, { jurisdiction: "UK" }],
              }
          : jurisdiction === "USA"
            ? { jurisdiction: "USA" }
            : {
                OR: [{ jurisdiction: null }, { jurisdiction: "UK" }],
              }),
      },
      include: { items: { include: { service: true } } },
      orderBy: { sortOrder: "asc" },
    });

    return packages.map((p) => ({
      id: p.id,
      slug: p.slug,
      name: locale === "en" ? p.nameEn : p.nameAr,
      description: locale === "en" ? p.descriptionEn : p.descriptionAr,
      price: p.price,
      currency: p.currency || "GBP",
      priceLabel: money(p.price, p.currency || "GBP"),
      isFeatured: p.isFeatured,
      color: p.color,
      jurisdiction: p.jurisdiction,
      services: p.items.map((i) => ({
        id: i.service.id,
        slug: i.service.slug,
        name: locale === "en" ? i.service.nameEn : i.service.nameAr,
        price: i.service.price,
      })),
    }));
  } catch (err) {
    console.error("[catalog] getPackages failed — empty fallback", err);
    return [];
  }
}
