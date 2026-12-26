const EXCLUDED_EXTRA_PAGE_SLUGS = new Set([
  "uk-vs-us-llc",
  "compare-uk-uae-usa",
  "uk-visas",
  "visa-medical",
  // Middleware 301 → /business-banking (WorldFirst hub is the sole owner).
  "uae-banking",
  "us-banking",
]);

/** Redirecting or retired extra pages must never be emitted as sitemap URLs. */
export function shouldIncludeExtraPageInSitemap(slug: string): boolean {
  return !EXCLUDED_EXTRA_PAGE_SLUGS.has(slug.trim().toLowerCase());
}

/**
 * Glossary stays reachable but soft-deindexed (noindex + out of sitemaps).
 * FAQ hub + categories are indexed again (GSC 2026-12: FAQ was Excluded by
 * noindex while still ranking for help queries — restore index + sitemap).
 */
export function shouldIncludeGlossaryInSitemap(): boolean {
  return false;
}

export function shouldIncludeFaqInSitemap(): boolean {
  return true;
}

/**
 * Country slugs that 301 to /countries (see middleware). Sitemaps must not
 * list redirecting URLs, so these and their /en twins are omitted.
 */
const REDIRECTING_COUNTRY_SLUGS = new Set(["libya", "sudan", "syria", "yemen"]);

export function shouldIncludeCountryInSitemap(slug: string): boolean {
  return !REDIRECTING_COUNTRY_SLUGS.has(slug.trim().toLowerCase());
}

/** Store group pages soft-deindexed (noindex,follow) and omitted from sitemaps. */
const NOINDEX_STORE_GROUPS = new Set(["uk-company-formation"]);

export function shouldIncludeStoreGroupInSitemap(slug: string): boolean {
  return !NOINDEX_STORE_GROUPS.has(slug.trim().toLowerCase());
}

/**
 * Thin discovery templates (/from/*, /lang/*) stay live for humans and IP
 * landings, but are omitted from sitemaps so crawl budget prefers money pages.
 */
export function shouldIncludePublishedFromLangInSitemap(): boolean {
  return false;
}

/**
 * Activity package URLs stay reachable via /activities and internal links;
 * omitting the bulk /activity/* list from sitemaps cuts low-demand discovery.
 */
export function shouldIncludeActivityTemplatesInSitemap(): boolean {
  return false;
}
