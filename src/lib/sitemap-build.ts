import type { MetadataRoute } from "next";
import { glossaryTerms } from "@/data/glossary";
import {
  shouldIncludeActivityInSitemap,
  shouldIncludeServiceInSitemap,
} from "@/lib/catalog-seo-policy";
import { allOriginCountrySlugs } from "@/lib/catalog-countries-resolve";
import { isBlockedPublicCountry } from "@/lib/country-hub";
import { getFaqCategories } from "@/lib/faq-data/localize";
import { withLocalePrefix } from "@/lib/locale";
import { getExtraPages } from "@/lib/pages";
import { priorityCountryCopy } from "@/lib/country-priority-copy";
import { HOME_CONTENT_UPDATED } from "@/lib/home-final-copy";
import { HUB_CONTENT_UPDATED } from "@/lib/non-resident-hub-content";
import {
  allServicePublicSlugs,
  servicePublicSlugTimestamps,
} from "@/lib/resolve-service-detail";
import { absoluteUrl } from "@/lib/site";
import { indiaAlternates } from "@/lib/published-country-locales";
import {
  PUBLISHED_COUNTRIES,
  englishCountryPath,
  localCountryPath,
} from "@/lib/published-country-catalog";
import {
  listActivitySlugs,
  listActivityTimestamps,
} from "@/server/services/activities";
import { getCatalog } from "@/server/services/catalog";
import { listGuidePosts } from "@/server/services/wordpress";
import { isCannibalizedGuideSlug } from "@/lib/guide-cannibalization-redirects";
import { isHeadTermMergedSlug } from "@/lib/head-term-merge-301-2026-11-25";
import {
  shouldIncludeActivityTemplatesInSitemap,
  shouldIncludeCountryInSitemap,
  shouldIncludeExtraPageInSitemap,
  shouldIncludeFaqInSitemap,
  shouldIncludeGlossaryInSitemap,
  shouldIncludePublishedFromLangInSitemap,
  shouldIncludeStoreGroupInSitemap,
} from "@/lib/sitemap-seo-policy";

export const SITEMAP_SEGMENTS = [
  "pages",
  "catalog",
  "activities",
  "guides",
] as const;

export type SitemapSegment = (typeof SITEMAP_SEGMENTS)[number];

export function isSitemapSegment(value: string): value is SitemapSegment {
  return (SITEMAP_SEGMENTS as readonly string[]).includes(value);
}

async function servicesCountryPaths() {
  return ["/services/uk"];
}

/** Stable lastmod dates (content/git), never `new Date()` at request time. */
const STATIC_PAGE_DATES: Record<string, string> = {
  "/": "2026-10-14",
  "/packages": "2026-10-15",
  "/uk-trademark-application": "2026-09-14",
  "/uk-patent": "2026-11-02",
  "/contact": "2026-07-15",
  "/guide": "2026-11-12",
  "/store": "2026-07-14",
  "/about": "2026-08-03",
  "/editorial-team": "2026-11-05",
  "/partners": "2026-09-07",
  "/jobs": "2026-09-30",
  "/acsp": "2026-08-01",
  "/international-credentials": "2026-08-03",
  "/why-eteform": "2026-07-12",
  "/faq": "2026-08-01",
  "/order": "2026-07-11",
  "/calculator": "2026-07-15",
  "/privacy": "2026-07-11",
  "/terms": "2026-07-11",
  "/sales-agreement": "2026-08-24",
  "/glossary": "2026-07-15",
  "/document-legalisation": "2026-07-17",
  "/compare-packages": "2026-08-01",
  "/uk-company-formation": "2026-11-12",
  "/uk-company-formation-cost": "2026-10-15",
  "/uk-ltd-for-arabs": "2026-11-12",
  "/company-types": "2026-08-24",
  "/stripe-path": "2026-10-14",
  "/verify-identity": "2026-08-03",
  "/after-formation": "2026-08-24",
  "/annual-compliance": "2026-07-27",
  "/amazon-seller": "2026-07-27",
  "/uk-banking": "2026-09-18",
  "/business-banking": "2026-12-04",
  "/download-app": "2026-07-28",
  "/certified-translation": "2026-07-18",
  "/services/uk": "2026-08-24",
  /** Agent discovery files (AR-only routes — no /en mirrors). */
  "/llms.txt": "2026-11-14",
  "/llms-full.txt": "2026-11-14",
  "/.well-known/llms.txt": "2026-11-14",
};

/** Priority GEO markets refreshed with commercial Arabic targeting (2026-10-14). */
const EXTRA_AND_COUNTRY_PAGE_DATE = "2026-10-14";
const SERVICE_ROUTE_DATE = "2026-07-12";
const STORE_GROUP_ROUTE_DATE = "2026-07-14";
const GLOSSARY_TERM_DATE = "2026-07-15";

/**
 * Per-page content dates declared next to the copy itself (content files own
 * a `contentUpdated` / `*_CONTENT_UPDATED` field that is bumped with each
 * real copy change). Preferred over STATIC_PAGE_DATES so lastmod moves when
 * the content file changes, without relying on file mtimes or git history
 * (live is deployed from a tarball + patch, so neither is trustworthy).
 */
function contentDateFor(path: string): string | undefined {
  if (path === "/" || path === "") return HOME_CONTENT_UPDATED;
  if (path === "/uk-ltd-for-arabs") return HUB_CONTENT_UPDATED;
  const slug = path.replace(/^\//, "");
  const copy = (priorityCountryCopy as Record<string, { contentUpdated?: string }>)[slug];
  return copy?.contentUpdated;
}

function defaultLastModified(path: string): Date {
  const registry = STATIC_PAGE_DATES[path] || EXTRA_AND_COUNTRY_PAGE_DATE;
  const content = contentDateFor(path);
  // Never move lastmod backwards: take the later of the two dates.
  return new Date(content && content > registry ? content : registry);
}

function priorityFor(path: string, originSlugs?: Set<string>): number {
  if (path === "" || path === "/") return 1;
  if (path === "/faq") return 0.95;
  if (path === "/packages" || path === "/order") return 0.9;
  if (
    path === "/about" ||
    path === "/contact" ||
    path === "/guide" ||
    path === "/acsp" ||
    path === "/international-credentials" ||
    path === "/why-eteform" ||
    path === "/calculator"
  )
    return 0.85;
  if (originSlugs?.has(path.replace(/^\//, ""))) return 0.85;
  if (path === "/uk-company-formation") return 0.96;
  if (path === "/services/uk") return 0.85;
  if (
    path === "/uk-company-formation-cost" ||
    path === "/uk-ltd-for-arabs" ||
    path === "/company-types" ||
    path === "/stripe-path" ||
    path === "/after-formation" ||
    path === "/annual-compliance" ||
    path === "/amazon-seller" ||
    path === "/uk-banking" ||
    path === "/business-banking"
  )
    return 0.92;
  if (path.startsWith("/services/")) return 0.85;
  if (path.startsWith("/activity/")) return 0.95;
  if (path.startsWith("/service/")) return 0.8;
  if (path === "/uk-visas") return 0.8;
  if (path === "/document-legalisation" || path === "/compare-packages")
    return 0.9;
  if (path === "/privacy" || path === "/terms" || path === "/sales-agreement")
    return 0.3;
  if (path === "/glossary") return 0.85;
  if (path.startsWith("/glossary/")) return 0.8;
  if (path.startsWith("/faq/")) return 0.75;
  if (path.startsWith("/guide/")) return 0.65;
  return 0.7;
}

function changeFrequencyFor(
  path: string,
): MetadataRoute.Sitemap[number]["changeFrequency"] {
  if (path === "/privacy" || path === "/terms" || path === "/sales-agreement")
    return "yearly";
  if (path === "/packages" || path === "/faq" || path === "/") return "weekly";
  if (path.startsWith("/guide")) return "weekly";
  if (path.startsWith("/faq/")) return "monthly";
  if (path.startsWith("/activity/")) return "weekly";
  return "monthly";
}

function indiaSitemapEntries(originSlugs?: Set<string>): MetadataRoute.Sitemap {
  const alt = indiaAlternates("ar");
  const meta = {
    lastModified: defaultLastModified("/india"),
    changeFrequency: changeFrequencyFor("/india"),
    priority: priorityFor("/india", originSlugs),
    alternates: { languages: alt.languages },
  };
  return [
    { url: alt.languages.ar, ...meta },
    { url: alt.languages.en, ...meta },
    { url: alt.languages.hi, ...meta },
  ];
}

function dualLocaleEntries(
  path: string,
  lastModified: Date = defaultLastModified(path),
  originSlugs?: Set<string>,
): MetadataRoute.Sitemap {
  const clean = path || "/";
  const arUrl = absoluteUrl(clean === "/" ? "/" : clean);
  const enUrl = absoluteUrl(withLocalePrefix(clean, "en"));
  const meta = {
    lastModified,
    changeFrequency: changeFrequencyFor(clean),
    priority: priorityFor(clean, originSlugs),
    alternates: {
      languages: {
        ar: arUrl,
        en: enUrl,
        "x-default": arUrl,
      },
    },
  };
  return [
    { url: arUrl, ...meta },
    { url: enUrl, ...meta },
  ];
}

function sortByPriority(entries: MetadataRoute.Sitemap): MetadataRoute.Sitemap {
  return [...entries].sort((a, b) => {
    const pa = a.priority ?? 0.5;
    const pb = b.priority ?? 0.5;
    if (pb !== pa) return pb - pa;
    return a.url.localeCompare(b.url);
  });
}

async function buildPagesSegment(): Promise<MetadataRoute.Sitemap> {
  const [countrySlugs, svcCountryPaths] = await Promise.all([
    allOriginCountrySlugs(),
    servicesCountryPaths(),
  ]);
  const originSlugSet = new Set(countrySlugs);
  const extraSlugs = Object.keys(getExtraPages("ar"))
    .filter(shouldIncludeExtraPageInSitemap)
    .filter(shouldIncludeCountryInSitemap);

  const corePaths = [
    "/",
    "/packages",
    "/contact",
    "/guide",
    "/store",
    "/about",
    "/partners",
    "/jobs",
    "/acsp",
    "/activities",
    "/identity-verification",
    "/uk-trademark-application",
    "/jobs/sales-marketing-commission",
    "/international-credentials",
    "/why-eteform",
    "/order",
    "/calculator",
    "/privacy",
    "/terms",
    "/sales-agreement",
    "/document-legalisation",
    "/compare-packages",
    "/uk-company-formation",
    "/uk-company-formation-cost",
    "/uk-ltd-for-arabs",
    "/company-types",
    "/stripe-path",
    "/verify-identity",
    "/after-formation",
    "/annual-compliance",
    "/amazon-seller",
    "/uk-banking",
    "/business-banking",
    "/download-app",
    "/certified-translation",
    "/uk-patent",
    "/uk-business-immigration",
    ...svcCountryPaths,
    ...countrySlugs
      .filter((slug) => !isBlockedPublicCountry(slug))
      .filter(shouldIncludeCountryInSitemap)
      .map((s) => `/${s}`),
    "/editorial-team",
    "/countries",
  ];
  const coreSet = new Set(corePaths);
  const extraPaths = extraSlugs
    .map((s) => `/${s}`)
    .filter((path) => !coreSet.has(path));

  const publishedEntries: MetadataRoute.Sitemap =
    shouldIncludePublishedFromLangInSitemap()
      ? PUBLISHED_COUNTRIES.flatMap((country) => {
          const paths = [
            englishCountryPath(country.slug),
            ...country.langs
              .filter((lang) => lang.code !== "en")
              .map((lang) => localCountryPath(country.slug, lang.code)),
          ];
          return paths.map((path) => ({
            url: absoluteUrl(path),
            lastModified: defaultLastModified(path),
            changeFrequency: "monthly" as const,
            priority: 0.7,
          }));
        })
      : [];

  return sortByPriority([
    ...corePaths.flatMap((path) =>
      path === "/india"
        ? indiaSitemapEntries(originSlugSet)
        : dualLocaleEntries(path, defaultLastModified(path), originSlugSet),
    ),
    ...extraPaths.flatMap((path) =>
      dualLocaleEntries(path, defaultLastModified(path), originSlugSet),
    ),
    ...publishedEntries,
  ]);
}

async function buildCatalogSegment(): Promise<MetadataRoute.Sitemap> {
  const catalog = await getCatalog();
  const faqCategorySlugs = getFaqCategories("ar").map((c) => c.id);
  const storeGroups = catalog.groups
    .map((g) => g.slug)
    .filter((slug) => catalog.products.some((p) => p.groupSlug === slug))
    .filter(shouldIncludeStoreGroupInSitemap);

  const [publicServiceSlugs, serviceDates] = await Promise.all([
    allServicePublicSlugs(),
    servicePublicSlugTimestamps(),
  ]);
  return sortByPriority([
    ...publicServiceSlugs
      .filter(shouldIncludeServiceInSitemap)
      .flatMap((s) =>
      dualLocaleEntries(
        `/service/${s}`,
        serviceDates.get(s) ?? new Date(SERVICE_ROUTE_DATE),
      ),
    ),
    ...storeGroups.flatMap((s) =>
      dualLocaleEntries(`/store/${s}`, new Date(STORE_GROUP_ROUTE_DATE)),
    ),
    ...(shouldIncludeGlossaryInSitemap()
      ? glossaryTerms.flatMap((t) =>
          dualLocaleEntries(
            `/glossary/${t.slug}`,
            new Date(GLOSSARY_TERM_DATE),
          ),
        )
      : []),
    ...(shouldIncludeFaqInSitemap()
      ? faqCategorySlugs.flatMap((s) =>
          dualLocaleEntries(`/faq/${s}`, new Date(STATIC_PAGE_DATES["/faq"])),
        )
      : []),
  ]);
}

async function buildActivitiesSegment(): Promise<MetadataRoute.Sitemap> {
  if (!shouldIncludeActivityTemplatesInSitemap()) {
    return [];
  }
  const [activitySlugs, activityDates] = await Promise.all([
    listActivitySlugs(),
    listActivityTimestamps(),
  ]);
  return sortByPriority([
    ...activitySlugs
      .filter(shouldIncludeActivityInSitemap)
      .flatMap((slug) =>
        dualLocaleEntries(`/activity/${slug}`, activityDates.get(slug)),
      ),
  ]);
}

async function buildGuidesSegment(): Promise<MetadataRoute.Sitemap> {
  try {
    const [arPosts, enPosts] = await Promise.all([
      listGuidePosts("ar"),
      listGuidePosts("en"),
    ]);
    const arSlugs = new Set(arPosts.map((p) => p.slug));
    const enSlugs = new Set(enPosts.map((p) => p.slug));
    const allSlugs = new Set([...arSlugs, ...enSlugs]);
    const bySlugAr = new Map(arPosts.map((p) => [p.slug, p]));
    const bySlugEn = new Map(enPosts.map((p) => [p.slug, p]));
    const guideRoutes: MetadataRoute.Sitemap = [];

    for (const slug of allSlugs) {
      if (isCannibalizedGuideSlug(slug)) continue;
      if (isHeadTermMergedSlug(slug)) continue; // head-term merge 25 Nov 2026 (301 sources)
      const ar = bySlugAr.get(slug);
      const en = bySlugEn.get(slug);
      const modified = new Date(
        ar?.modified || en?.modified || STATIC_PAGE_DATES["/guide"],
      );
      const arUrl = absoluteUrl(`/guide/${slug}`);
      const enUrl = absoluteUrl(withLocalePrefix(`/guide/${slug}`, "en"));

      if (ar && en) {
        const languages = { ar: arUrl, en: enUrl, "x-default": arUrl };
        guideRoutes.push(
          {
            url: arUrl,
            lastModified: modified,
            changeFrequency: "weekly",
            priority: 0.65,
            alternates: { languages },
          },
          {
            url: enUrl,
            lastModified: modified,
            changeFrequency: "weekly",
            priority: 0.65,
            alternates: { languages },
          },
        );
      } else if (ar) {
        guideRoutes.push({
          url: arUrl,
          lastModified: modified,
          changeFrequency: "weekly",
          priority: 0.65,
          alternates: {
            languages: { ar: arUrl, "x-default": arUrl },
          },
        });
      } else if (en) {
        guideRoutes.push({
          url: enUrl,
          lastModified: modified,
          changeFrequency: "weekly",
          priority: 0.65,
          alternates: {
            languages: { en: enUrl, "x-default": enUrl },
          },
        });
      }
    }

    return sortByPriority(guideRoutes);
  } catch (error) {
    console.error(
      "[sitemap] guides segment failed; publishing an empty guides list",
      error instanceof Error ? error.message : error,
    );
    return [];
  }
}

export async function buildSitemapSegment(
  segment: SitemapSegment,
): Promise<MetadataRoute.Sitemap> {
  switch (segment) {
    case "pages":
      return buildPagesSegment();
    case "catalog":
      return buildCatalogSegment();
    case "activities":
      return buildActivitiesSegment();
    case "guides":
      return buildGuidesSegment();
  }
}

/** Flat union of all public indexable URLs (SEO crawler / audits). */
export async function buildAllSitemapEntries(): Promise<MetadataRoute.Sitemap> {
  const parts = await Promise.all(
    SITEMAP_SEGMENTS.map((segment) => buildSitemapSegment(segment)),
  );
  return sortByPriority(parts.flat());
}

export function sitemapSegmentLastmod(entries: MetadataRoute.Sitemap): Date {
  let latest = 0;
  for (const e of entries) {
    if (!e.lastModified) continue;
    const t = new Date(e.lastModified).getTime();
    if (t > latest) latest = t;
  }
  return latest ? new Date(latest) : new Date(STATIC_PAGE_DATES["/"]);
}
