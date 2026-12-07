/**
 * Map internal paths that middleware would 301/308 onto their final URL.
 * Used by WP/HTML href rewrite, auto-linker, and marketing Link hrefs so
 * crawlers never see an extra redirect hop on inlinks.
 */
import {
  guideCannibalizationDest,
  resolveDatedGuideDest,
} from "@/lib/guide-cannibalization-redirects";
import {
  isArOnlyGuideSlug,
  isEnOnlyGuideSlug,
} from "@/lib/guide-locale-policy";
import { stripLocalePrefix } from "@/lib/locale";

const EXACT_REDIRECTS: Record<string, string> = {
  "/services": "/services/uk",
  "/international-services": "/services/uk",
  "/crypto-fintech-licenses": "/services/uk",
  "/pricing": "/packages",
  "/pricing-plans": "/packages",
  "/uk-visas": "/uk-company-formation",
  "/visa-medical": "/uk-company-formation",
  "/uk-vs-us-llc": "/uk-company-formation",
  "/compare-uk-uae-usa": "/uk-company-formation",
  "/apostille": "/document-legalisation",
  "/legalisation": "/document-legalisation",
  "/consular-legalisation": "/document-legalisation",
  // Retired origin countries (middleware 301 → /countries).
  "/libya": "/countries",
  "/sudan": "/countries",
  "/syria": "/countries",
  "/yemen": "/countries",
  // Duplicate-intent service pages (SEO #6) → marketing winners.
  "/service/acsp-identity-verification": "/identity-verification",
  "/service/uk-trademark-application": "/uk-trademark-application",
  // Geo banking twins 301 → WorldFirst hub (middleware).
  "/uae-banking": "/business-banking",
  "/us-banking": "/business-banking",
  "/uk-banking": "/business-banking",
  "/store/uk-company-formation": "/packages",
  "/service/formation": "/packages",
  // Phase 1 money-intent duplicates → keepers.
  "/compare-packages": "/packages",
};

const GLOSSARY_ALIASES: Record<string, string> = {
  "limited-company": "uk-ltd",
  "confirmation-statement": "confirmation-statement-cs01",
};

const ORIGIN_GEO = new Set([
  "uae",
  "saudi",
  "egypt",
  "kuwait",
  "qatar",
  "bahrain",
  "oman",
  "jordan",
  "lebanon",
  "iraq",
  "morocco",
  "algeria",
  "tunisia",
  "libya",
  "sudan",
  "yemen",
  "palestine",
  "turkey",
  "nigeria",
  "philippines",
  "france",
  "spain",
  "italy",
  "singapore",
  "netherlands",
  "australia",
  "canada",
  "brazil",
  "mexico",
  "south-africa",
  "kenya",
  "argentina",
  "chile",
  "colombia",
  "peru",
  "germany",
  "malaysia",
  "portugal",
  "syria",
]);

function normalizeBare(pathname: string): string {
  let p = pathname.trim() || "/";
  if (!p.startsWith("/")) p = `/${p}`;
  // `/en/` → `/en` (trailing slash on locale root 301s).
  if (p.length > 1) p = p.replace(/\/+$/, "");
  return p || "/";
}

function withEnPrefix(bare: string, wantEn: boolean): string {
  if (!wantEn) return bare;
  if (bare === "/") return "/en";
  if (bare.startsWith("/en/") || bare === "/en") return bare;
  return `/en${bare}`;
}

/**
 * Resolve a site-relative pathname (optional `/en` prefix) to the final
 * public path after applying the same redirect rules as middleware.
 */
export function canonicalizeInternalPath(pathname: string): string {
  const raw = normalizeBare(pathname.split(/[?#]/)[0] || "/");
  const hadEn = raw === "/en" || raw.startsWith("/en/");
  let bare = normalizeBare(stripLocalePrefix(raw));

  const exact = EXACT_REDIRECTS[bare.toLowerCase()];
  if (exact) bare = exact;

  const glossary = bare.match(/^\/glossary\/([^/]+)$/i);
  if (glossary) {
    const alias = GLOSSARY_ALIASES[glossary[1].toLowerCase()];
    if (alias) bare = `/glossary/${alias}`;
  }

  const services = bare.match(/^\/services\/([^/]+)$/i);
  if (services) {
    const slug = services[1].toLowerCase();
    if (slug === "uk") {
      bare = "/services/uk";
    } else if (ORIGIN_GEO.has(slug)) {
      bare = `/${slug}`;
    } else if (slug.includes("-")) {
      // plural typo /services/{hyphen-slug} → /service/{slug}
      bare = `/service/${slug.replace(/_/g, "-")}`;
    } else {
      bare = "/uk-company-formation";
    }
  }

  const service = bare.match(/^\/service\/([^/]+)$/i);
  if (service && service[1].includes("_")) {
    bare = `/service/${service[1].toLowerCase().replace(/_/g, "-")}`;
  }

  // Guide cannibalization / dated aliases (may leave /guide/... or a money page).
  const guideMatch = bare.match(/^\/guide\/([^/]+)$/i);
  if (guideMatch) {
    let slug = guideMatch[1];
    try {
      slug = decodeURIComponent(slug);
    } catch {
      // keep raw
    }
    const dated = resolveDatedGuideDest(slug);
    bare = dated.startsWith("/") ? dated : `/guide/${dated}`;
    const cannibal = guideCannibalizationDest(bare);
    if (cannibal) bare = cannibal;
  } else {
    const cannibal = guideCannibalizationDest(bare);
    if (cannibal) bare = cannibal;
  }

  // Mono-locale guides: force the final locale prefix (ignores caller's /en).
  const finalGuide = bare.match(/^\/guide\/([^/]+)$/i);
  if (finalGuide) {
    let slug = finalGuide[1];
    try {
      slug = decodeURIComponent(slug);
    } catch {
      // keep
    }
    if (isEnOnlyGuideSlug(slug)) return `/en/guide/${slug}`;
    if (isArOnlyGuideSlug(slug)) return `/guide/${slug}`;
  }

  return withEnPrefix(bare, hadEn);
}

/**
 * Locale-aware /guide/{slug} href for React Link (related posts, hubs).
 * EN-only → /en/guide/...; AR-only → /guide/...; dual-locale follows `locale`.
 * Always run through canonicalize so mono-locale keepers are not re-prefixed.
 */
export function guidePublicHref(
  slug: string,
  locale: "ar" | "en",
): string {
  const raw = String(slug || "").replace(/^\/+/, "");
  if (!raw) return locale === "en" ? "/en/guide" : "/guide";
  const provisional =
    locale === "en" ? `/en/guide/${raw}` : `/guide/${raw}`;
  return canonicalizeInternalPath(provisional);
}

/** True when an href should be left untouched (locale switcher / WA track). */
export function shouldLeaveHrefUnchanged(href: string): boolean {
  const h = (href || "").trim();
  if (!h) return true;
  if (h.startsWith("#") || h.startsWith("mailto:") || h.startsWith("tel:")) {
    return true;
  }
  if (h.includes("/api/track/wa")) return true;
  if (/[?&]language=/i.test(h)) return true;
  return false;
}
