import type { Metadata } from "next";
import { resolveIntlServiceOrderPath } from "@/lib/intl-order";
import { stripLocalePrefix } from "@/lib/locale";
import { isUsaContentServiceId } from "@/lib/usa-public";

/**
 * Crawl-budget policy for catalog URLs (metadata only — no layout changes).
 *
 * Activity packages (/activity/*) are primary money pages: always indexable
 * and included in the sitemap.
 *
 * /service/*-intl that only alias USA/Cyprus order wizards stay noindex.
 * Marketing landings (tax/accounting/VO/trademark/bank *-intl) are indexable —
 * soft-noindex 200s were flagged by Ahrefs as "noindex page" noise.
 */

/** @deprecated Kept for callers/docs — every activity slug is indexable now. */
export const INDEX_PRIORITY_ACTIVITY_SLUGS = new Set<string>([
  // Intentionally empty: shouldNoindexActivitySlug always returns false.
]);

/** Thin/duplicate service slugs kept live (200) but out of the index. */
const NOINDEX_SERVICE_SLUGS = new Set(["uae-srtip-essential"]);

/**
 * Service slugs that duplicate a stronger page: stay 200 for visitors, but
 * canonical (and hreflang) point at the target and they leave the sitemap.
 * Paths are locale-neutral; the page adds /en for English.
 */
const SERVICE_CANONICAL_TARGETS: Record<string, string> = {
  "formation-ltd": "/packages",
  formation: "/packages",
  apostille: "/document-legalisation",
  "certified-translation": "/certified-translation",
};

export function serviceCanonicalTarget(slug: string): string | undefined {
  return SERVICE_CANONICAL_TARGETS[slug.trim().toLowerCase()];
}

export function shouldNoindexServiceSlug(slug: string): boolean {
  const s = slug.trim().toLowerCase();
  if (NOINDEX_SERVICE_SLUGS.has(s)) return true;
  // Checkout aliases that jump straight into intl order wizards — not landings.
  if (resolveIntlServiceOrderPath(s)) return true;
  return false;
}

/** All activity package pages are money pages — never noindex. */
export function shouldNoindexActivitySlug(_slug: string): boolean {
  return false;
}

export function catalogPageRobots(
  kind: "activity" | "service",
  slug: string,
): Pick<Metadata, "robots"> | undefined {
  const noindex =
    kind === "service"
      ? shouldNoindexServiceSlug(slug)
      : shouldNoindexActivitySlug(slug);
  if (!noindex) return undefined;
  return { robots: { index: false, follow: true } };
}

/** Paths deliberately noindexed by catalog policy (for SEO crawl regressions). */
export function isIntentionalCatalogNoindex(pathname: string): boolean {
  const path = stripLocalePrefix(pathname.split("?")[0] || "/") || "/";
  const activity = path.match(/^\/activity\/([^/]+)$/);
  if (activity) return shouldNoindexActivitySlug(activity[1]);
  const service = path.match(/^\/service\/([^/]+)$/);
  if (service) return shouldNoindexServiceSlug(service[1]);
  return false;
}

/** Service slugs that 301 to a marketing URL (duplicate intent, SEO #6). */
const REDIRECTED_SERVICE_SLUGS = new Set([
  "acsp-identity-verification",
  "uk-trademark-application",
  "formation",
  "formation-ltd",
]);

export function shouldIncludeServiceInSitemap(slug: string): boolean {
  if (REDIRECTED_SERVICE_SLUGS.has(slug.trim().toLowerCase())) return false;
  // Canonicalised to another URL — a sitemap must list canonical URLs only.
  if (serviceCanonicalTarget(slug)) return false;
  // USA landings (incl. washington-dc-llc-intl) 301 away — keep out of sitemap.
  if (isUsaContentServiceId(slug)) return false;
  return !shouldNoindexServiceSlug(slug);
}

export function shouldIncludeActivityInSitemap(slug: string): boolean {
  return !shouldNoindexActivitySlug(slug);
}
