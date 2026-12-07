export type SiteLocale = "ar" | "en";

export const LOCALE_COOKIE = "eteform_locale";
/**
 * Explicit user choice (navbar language switch or `?language=`).
 * When absent, middleware may auto-pick locale from IP country.
 */
export const LOCALE_PREF_COOKIE = "eteform_locale_pref";
export const LOCALE_QUERY = "language";
export const LOCALE_HEADER = "x-eteform-locale";
/** Set by middleware for root layout `data-theme` (marketing + admin + dashboard light). */
export const THEME_HEADER = "x-eteform-theme";

export function parseLocale(
  value: string | null | undefined,
): SiteLocale {
  if (!value) return "ar";
  const v = value.toLowerCase();
  if (v === "en" || v === "english" || v === "en-gb") return "en";
  return "ar";
}

/**
 * Known `?language=` / `?lang=` aliases that should 301 to a clean locale URL.
 * Returns null for unknown values so middleware does not invent redirects.
 */
export function normalizeLanguageQuery(
  value: string | null | undefined,
): SiteLocale | null {
  if (!value) return null;
  const v = value.trim().toLowerCase();
  if (v === "en" || v === "english" || v === "en-gb" || v === "en-us") return "en";
  if (v === "ar" || v === "arabic" || v === "ar-sa" || v === "ar-eg") return "ar";
  return null;
}

/**
 * Language for password-setup / password-reset customer emails (and their links).
 * Arabic only when the account has an explicit Arabic preference; otherwise the
 * locale the request came from (self-service reset); otherwise English.
 * Unlike parseLocale(), empty or unknown values do not default to Arabic.
 */
export function resolveEmailLocale(
  storedLocale?: string | null,
  requestLocale?: string | null,
): SiteLocale {
  const explicit = (value: string | null | undefined): SiteLocale | null => {
    if (!value) return null;
    const v = value.trim().toLowerCase();
    if (v === "en" || v === "english" || v === "en-gb" || v === "en-us") return "en";
    if (v === "ar" || v === "arabic" || v === "ar-sa" || v === "ar-eg") return "ar";
    return null;
  };
  return explicit(storedLocale) ?? explicit(requestLocale) ?? "en";
}

/** Remove leading `/en` prefix from a pathname. */
export function stripLocalePrefix(pathname: string): string {
  if (pathname === "/en") return "/";
  if (pathname.startsWith("/en/")) {
    const rest = pathname.slice(3);
    return rest.startsWith("/") ? rest : `/${rest}`;
  }
  return pathname || "/";
}

/** Detect locale from a public pathname. */
export function localeFromPathname(pathname: string): SiteLocale {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "ar";
}

/** Prefix path for English; Arabic stays unprefixed. */
export function withLocalePrefix(
  path: string,
  locale: SiteLocale,
): string {
  // Keep hash out of the pathname — `/en/#section` parses as `/en/` and 301s.
  const hashIndex = path.indexOf("#");
  const hash = hashIndex >= 0 ? path.slice(hashIndex) : "";
  const withoutHash = hashIndex >= 0 ? path.slice(0, hashIndex) : path;
  const [rawPath, rawQuery = ""] = withoutHash.split("?");
  let pathname = stripLocalePrefix(rawPath || "/");
  if (!pathname.startsWith("/")) pathname = `/${pathname}`;
  if (pathname.length > 1) pathname = pathname.replace(/\/+$/, "");

  let localized: string;
  if (locale === "en") {
    localized = pathname === "/" ? "/en" : `/en${pathname}`;
  } else {
    localized = pathname;
  }

  // Drop legacy language query if present
  if (rawQuery) {
    const params = new URLSearchParams(rawQuery);
    params.delete(LOCALE_QUERY);
    const q = params.toString();
    return q ? `${localized}?${q}${hash}` : `${localized}${hash}`;
  }
  return `${localized}${hash}`;
}

/**
 * Build same-path locale URL using `/en` prefix (Arabic unprefixed).
 * Keeps non-language query params.
 */
export function localeHref(
  pathname: string,
  search: string,
  target: SiteLocale,
): string {
  const base = stripLocalePrefix(pathname || "/");
  const raw = search.startsWith("?") ? search.slice(1) : search;
  const params = new URLSearchParams(raw);
  params.delete(LOCALE_QUERY);
  const q = params.toString();
  const path = withLocalePrefix(base, target);
  return q ? `${path}?${q}` : path;
}

/** WHMCS language param for API / cart proxy (headless backend) */
export function whmcsLanguageParam(locale: SiteLocale): string {
  return locale === "en" ? "english" : "arabic";
}

/** WordPress REST `lang` when Polylang/WPML is enabled */
export function wpLangParam(locale: SiteLocale): string | undefined {
  return locale === "en" ? "en" : undefined;
}

export const localeMeta = {
  ar: { label: "العربية", dir: "rtl" as const, lang: "ar", og: "ar_SA" },
  en: { label: "English", dir: "ltr" as const, lang: "en", og: "en_GB" },
} as const;

/** Crawlers / previews — skip locale Set-Cookie so CDN can cache HTML. */
const CRAWLER_UA_RE =
  /bot|crawler|spider|slurp|bingpreview|facebookexternalhit|embedly|quora link preview|redditbot|ia_archiver|linkedinbot|twitterbot|whatsapp|telegram|applebot|semrush|ahrefs|dotbot|petalbot|bytespider|gptbot|claudebot|google-inspectiontool|storebot|duckduckbot|yandex|baiduspider/i;

export function isLikelyCrawlerUa(userAgent: string | null | undefined): boolean {
  const ua = (userAgent || "").trim();
  if (ua.length < 12) return true;
  return CRAWLER_UA_RE.test(ua);
}
