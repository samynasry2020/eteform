import type { ContentSection } from "@/components/site/content-page";
import { parseJsonValue } from "@/lib/json-helpers";
import type { SiteLocale } from "@/lib/locale";
import { localizePriceLabel } from "@/lib/localize-price-label";
import {
  ensureServiceBrandTitle,
  fromServicePublicSlug,
  getServiceDetail,
  serviceSlugs,
  toServicePublicSlug,
  type ServiceDetail,
  type ServiceFaq,
} from "@/lib/services-detail";
import { prisma } from "@/server/db/prisma";

type ContentBlob = {
  h1?: string;
  lead?: string;
  seoTitle?: string;
  seoDescription?: string;
  keywords?: string[];
  sections?: ContentSection[];
  faqs?: ServiceFaq[];
  title?: string;
  category?: string;
  price?: string;
};

function parseContent(raw: string | null | undefined): ContentBlob | null {
  if (!raw?.trim()) return null;
  return parseJsonValue(raw) as ContentBlob | null;
}

export async function resolveServiceDetail(
  slug: string,
  locale: SiteLocale = "ar",
): Promise<ServiceDetail | null> {
  const staticDetail = getServiceDetail(slug, locale);
  const internal = fromServicePublicSlug(slug);
  const publicSlug = toServicePublicSlug(slug);

  try {
    const row = await prisma.service.findFirst({
      where: {
        isActive: true,
        OR: [{ slug }, { slug: internal }, { slug: publicSlug }],
      },
    });
    if (!row) return staticDetail;

    const content = parseContent(
      locale === "en" ? row.contentEn || row.contentAr : row.contentAr,
    );
    const hasMarketing =
      Boolean(content?.h1 || content?.sections?.length) ||
      Boolean(row.metaTitleAr || row.metaTitleEn);

    if (!hasMarketing && staticDetail) {
      return {
        ...staticDetail,
        price: localizePriceLabel(
          row.priceLabel || `£${row.price}` || staticDetail.price,
          locale,
        ),
        popular: row.isFeatured || staticDetail.popular,
        seoTitle:
          locale === "en"
            ? ensureServiceBrandTitle(staticDetail.seoTitle)
            : staticDetail.seoTitle,
      };
    }

    const base = staticDetail || {
      slug: publicSlug,
      title: locale === "en" ? row.nameEn : row.nameAr,
      h1: locale === "en" ? row.nameEn : row.nameAr,
      category: row.category,
      price: row.priceLabel || `£${row.price}`,
      popular: row.isFeatured,
      lead: locale === "en" ? row.descriptionEn : row.descriptionAr,
      seoTitle:
        (locale === "en" ? row.metaTitleEn : row.metaTitleAr) ||
        (locale === "en" ? row.nameEn : row.nameAr),
      seoDescription:
        (locale === "en" ? row.metaDescEn : row.metaDescAr) ||
        (locale === "en" ? row.descriptionEn : row.descriptionAr),
      keywords: [],
      sections: [],
      faqs: [],
    };

    const seoTitleRaw =
      content?.seoTitle ||
      (locale === "en" ? row.metaTitleEn : row.metaTitleAr) ||
      base.seoTitle;

    return {
      ...base,
      slug: publicSlug,
      title: content?.title || base.title,
      h1: content?.h1 || base.h1,
      category: content?.category || base.category,
      price: localizePriceLabel(
        content?.price || row.priceLabel || `£${row.price}` || base.price,
        locale,
      ),
      popular: row.isFeatured,
      lead: content?.lead || base.lead,
      seoTitle:
        locale === "en" ? ensureServiceBrandTitle(seoTitleRaw) : seoTitleRaw,
      seoDescription:
        content?.seoDescription ||
        (locale === "en" ? row.metaDescEn : row.metaDescAr) ||
        base.seoDescription,
      keywords: content?.keywords?.length ? content.keywords : base.keywords,
      sections: content?.sections?.length ? content.sections : base.sections,
      faqs: content?.faqs?.length ? content.faqs : base.faqs,
    };
  } catch (error) {
    console.error("[resolveServiceDetail]", error);
    return staticDetail;
  }
}

export async function allServicePublicSlugs(): Promise<string[]> {
  try {
    const rows = await prisma.service.findMany({
      where: { isActive: true },
      select: { slug: true },
    });
    const fromDb = rows.map((r) => toServicePublicSlug(r.slug));
    return Array.from(new Set([...fromDb, ...serviceSlugs]));
  } catch {
    return [...serviceSlugs];
  }
}

/** Public service slug → last content change (DB updatedAt), for sitemap lastmod. */
export async function servicePublicSlugTimestamps(): Promise<Map<string, Date>> {
  const out = new Map<string, Date>();
  try {
    const rows = await prisma.service.findMany({
      where: { isActive: true },
      select: { slug: true, updatedAt: true },
    });
    for (const row of rows) {
      const pub = toServicePublicSlug(row.slug);
      const prev = out.get(pub);
      if (!prev || row.updatedAt > prev) out.set(pub, row.updatedAt);
    }
  } catch {
    // Sitemap falls back to the static SERVICE_ROUTE_DATE.
  }
  return out;
}
