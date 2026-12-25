import type { Metadata } from "next";
import { clampMetaDescription, clampMetaTitle } from "@/lib/seo-clamp";
import { ogLocale } from "@/lib/i18n";
import {
  sanitizeOwnedFormationHeadDescription,
  sanitizeOwnedFormationHeadTitle,
} from "@/lib/head-term-sanitize";
import type { SiteLocale } from "@/lib/locale";
import { stripLocalePrefix, withLocalePrefix } from "@/lib/locale";
import { resolvePublicSiteUrl } from "@/lib/public-site-url";
import { absoluteUrl, siteConfig } from "@/lib/site";

export function defaultOgImages(alt?: string) {
  return [
    {
      url: siteConfig.ogImage,
      width: 1200,
      height: 630,
      alt: alt || `${siteConfig.name} — ${siteConfig.tagline}`,
    },
  ];
}

/** Normalize path for canonical/hreflang: no trailing slash except root. */
function normalizeCanonPath(path: string): string {
  if (!path || path === "/") return "/";
  const bare = path.replace(/\/+$/, "");
  return bare.startsWith("/") ? bare : `/${bare}`;
}

/** Prefer https for public hosts — never emit http:// or li-test canonicals. */
function siteOrigin(): string {
  return resolvePublicSiteUrl(siteConfig.url);
}

function absCanon(pathWithOptionalQuery: string): string {
  const [pathname, qs] = pathWithOptionalQuery.split("?");
  const base = siteOrigin();
  const cleanPath = normalizeCanonPath(pathname || "/");
  const href = cleanPath === "/" ? base : `${base}${cleanPath}`;
  return qs ? `${href}?${qs}` : href;
}

/**
 * Absolute self-referencing canonical for pages that must NOT be indexed
 * (login, tools, invites). Never emit hreflang here — hreflang + noindex
 * wastes crawl budget and contradicts the noindex signal.
 */
export { catalogPageRobots } from "@/lib/catalog-seo-policy";

export function noindexSelfCanonical(
  path: string,
  locale: SiteLocale = "ar",
): Pick<Metadata, "alternates" | "robots"> {
  const clean = stripLocalePrefix((path || "/").split("?")[0] || "/") || "/";
  const self = absCanon(withLocalePrefix(clean, locale));
  return {
    robots: { index: false, follow: true },
    alternates: { canonical: self },
  };
}

/**
 * Param / deep-link duplicate → consolidate ALL ranking signals onto the
 * preferred clean URL. Do NOT combine with noindex (Google may ignore one
 * of the two conflicting directives). Do NOT emit hreflang on the variant
 * (hreflang must live on the canonical URLs only).
 */
export function consolidateToCanonical(
  preferredPath: string,
  locale: SiteLocale = "ar",
): Pick<Metadata, "alternates"> {
  const preferred = localeAlternates(preferredPath, locale);
  return {
    alternates: { canonical: preferred.canonical },
  };
}

/** Canonical + hreflang for a path (Arabic unprefixed, English `/en/...`).
 * Emits absolute https URLs so Google/Bing never resolve against a wrong host.
 * Query strings on `path` are stripped unless `query` is passed explicitly.
 * Always self-referencing for the active locale. */
export function localeAlternates(
  path: string,
  locale: SiteLocale = "ar",
  query?: string,
): NonNullable<Metadata["alternates"]> {
  const clean = stripLocalePrefix((path || "/").split("?")[0] || "/") || "/";
  const suffix = query ? `?${query}` : "";
  const arPath = normalizeCanonPath(clean) + suffix;
  const enPath = normalizeCanonPath(withLocalePrefix(clean, "en")) + suffix;
  const canonicalPath = locale === "en" ? enPath : arPath;

  return {
    canonical: absCanon(canonicalPath),
    languages: {
      ar: absCanon(arPath),
      en: absCanon(enPath),
      "x-default": absCanon(arPath),
    },
  };
}

/**
 * Canonical + hreflang for content that exists in ONE locale only.
 * Guide posts: canonicalize every request to the post's real locale.
 */
export function singleLocaleAlternates(
  path: string,
  postLocale: SiteLocale,
): NonNullable<Metadata["alternates"]> {
  const clean = stripLocalePrefix((path || "/").split("?")[0] || "/") || "/";
  const canonicalPath = withLocalePrefix(clean, postLocale);
  const abs = absCanon(canonicalPath);
  return {
    canonical: abs,
    languages: {
      [postLocale]: abs,
      "x-default": abs,
    },
  };
}

/**
 * Guide articles: bilingual slugs get full ar/en/x-default;
 * monolingual keep single-locale + x-default.
 */
export function guideArticleAlternates(
  path: string,
  requestLocale: SiteLocale,
  availableLocales: SiteLocale[],
): NonNullable<Metadata["alternates"]> {
  const bilingual =
    availableLocales.includes("ar") && availableLocales.includes("en");
  if (bilingual) return localeAlternates(path, requestLocale);
  const only = availableLocales[0] || requestLocale;
  return singleLocaleAlternates(path, only);
}

/** Shared commercial keyword bank — Google mostly ignores meta keywords, but
 * we still emit them for Bing and keep titles/descriptions aligned with this set. */
export function formationKeywords(locale: SiteLocale = "ar", extra: string[] = []): string[] {
  const core =
    locale === "en"
      ? [
          "UK Ltd for non-residents",
          "Companies House",
          "form a UK Ltd remotely",
          "London registered address",
          "UK Ltd from £450",
        ]
      : [
          "تأسيس UK Ltd لغير المقيم",
          "Companies House",
          "تأسيس شركات UK عن بُعد",
          "عنوان مسجل لندن",
          "باقات تسجيل شركة Ltd من £450",
        ];
  return [...core, ...extra.filter(Boolean)];
}

/** Priority GEO commercial keyword banks (unique intent per country). */
export function countryCommercialKeywordsAr(
  slug: string,
  countryName: string,
): string[] {
  const banks: Record<string, string[]> = {
    egypt: [
      "تأسيس شركة بريطانية من مصر",
      "تأسيس شركة UK من مصر",
      "شركة بريطانية للمصريين",
      "تأسيس Ltd من القاهرة",
      "شركة بريطانية لـ Stripe من مصر",
      "تأسيس شركة في بريطانيا للمصريين",
      "وكيل ACSP مصر",
      "تأسيس شركة بريطانية أونلاين من مصر",
    ],
    saudi: [
      "تأسيس شركة بريطانية من السعودية",
      "تأسيس شركة UK من الرياض",
      "شركة بريطانية من جدة",
      "تأسيس Ltd للسعوديين",
      "شركة بريطانية و Stripe السعودية",
      "تأسيس شركة في بريطانيا من السعودية",
      "وكيل ACSP السعودية",
      "تأسيس شركة بريطانية عن بعد السعودية",
    ],
    uae: [
      "تأسيس شركة في بريطانيا من دبي",
      "تأسيس شركة بريطانية من الإمارات",
      "شركة بريطانية من أبوظبي",
      "UK Ltd من دبي",
      "شركة بريطانية و Free Zone",
      "تأسيس شركة بريطانية Stripe دبي",
      "وكيل ACSP الإمارات",
      "تأسيس Ltd من الإمارات عن بعد",
    ],
  };
  return (
    banks[slug] || [
      `تأسيس شركة بريطانية من ${countryName}`,
      `تأسيس شركة UK من ${countryName}`,
      `تسجيل شركة Ltd من ${countryName}`,
      "تأسيس شركة عن بُعد",
      "شركة بريطانية لـ Stripe",
      countryName,
      "Eteform",
    ]
  );
}

export function countryCommercialKeywordsEn(
  slug: string,
  countryName: string,
): string[] {
  const banks: Record<string, string[]> = {
    egypt: [
      "UK Ltd registration from Egypt",
      "UK Ltd from Cairo",
      "British company for Egyptians",
      "form UK Ltd from Egypt",
      "Stripe company Egypt",
      "ACSP Egypt",
      "remote UK Ltd Egypt",
    ],
    saudi: [
      "UK Ltd registration from Saudi Arabia",
      "UK Ltd from Riyadh",
      "UK company from Jeddah",
      "form UK Ltd Saudi Arabia",
      "Stripe Saudi Arabia",
      "ACSP Saudi Arabia",
      "remote UK Ltd Saudi",
    ],
    uae: [
      "UK Ltd registration from Dubai",
      "UK Ltd from UAE",
      "UK company from Abu Dhabi",
      "Free Zone and UK Ltd",
      "Stripe Dubai UK company",
      "ACSP UAE",
      "remote UK Ltd Dubai",
    ],
  };
  return (
    banks[slug] || [
      `UK Ltd registration from ${countryName}`,
      `form a UK company from ${countryName}`,
      `UK Ltd from ${countryName}`,
      "UK Ltd for non-residents",
      "Stripe company",
      countryName,
      "Eteform",
    ]
  );
}

/**
 * Money-page meta formula: price + duration + Arabic support + CTA.
 * Also rewrites stale formation prices (£50 package → £450 + £100 CH fee).
 */
export function ensureMetaDescription(
  text: string,
  locale: SiteLocale = "ar",
  min = 140,
): string {
  let raw = (text || "").replace(/\s+/g, " ").trim();
  raw = sanitizeFormationPriceCopy(raw, locale);

  if (!raw) {
    raw =
      locale === "en"
        ? "Remote UK Ltd registration with Eteform (ACSP)."
        : "تسجيل Ltd عن بُعد عبر Eteform (وكيل ACSP).";
  }

  const hasPrice = /£\s*450|from\s*£\s*450|من\s*£\s*450|£450|£\s*100|£100/i.test(raw);
  const hasDuration = /24\s*[–\-−]?\s*48|24\s*hours?|48\s*hours?|24–48|ساعة/i.test(
    raw,
  );
  const hasArabic = /عربي|Arabic|arabic-speaking/i.test(raw);
  const hasCta =
    /ابدأ|اطلب|راجع الباقات|قارن|احسب|Order now|Start (formation|order)|Compare packages|View packages|Book|Get started/i.test(
      raw,
    );

  const bits: string[] = [];
  if (locale === "en") {
    if (!hasPrice) bits.push("from £450 + separate £100 Companies House fee");
    if (!hasDuration) bits.push("usually within 24–48 working hours");
    if (!hasArabic) bits.push("Arabic support");
    if (!hasCta) bits.push("Start your order or view packages");
  } else {
    if (!hasPrice) bits.push("من £450 + رسوم Companies House £100");
    if (!hasDuration) bits.push("عادة خلال 24–48 ساعة عمل");
    if (!hasArabic) bits.push("دعم عربي");
    if (!hasCta) bits.push("ابدأ طلبك أو راجع الباقات");
  }

  if (bits.length && [...raw].length < min) {
    const sep = locale === "en" ? ", " : "، ";
    raw = `${raw.replace(/[.\s]+$/u, "")} — ${bits.join(sep)}.`;
  }

  if ([...raw].length < min) {
    const suffix =
      locale === "en"
        ? " Eteform.com Ltd — remote UK Ltd for Arabic-speaking founders, packages from £450 plus a separate £100 Companies House fee."
        : " Eteform.com Ltd — تسجيل Ltd عن بُعد للعرب، باقات من £450 + رسوم Companies House £100.";
    raw = `${raw.replace(/[.\s]+$/u, "")}.${suffix}`;
  }

  return clampMetaDescription(raw.replace(/\s+/g, " ").trim(), locale);
}

export { clampMetaDescription, clampMetaTitle } from "@/lib/seo-clamp";

export function clampSeoMetadata(meta: Metadata): Metadata {
  const out: Metadata = { ...meta };
  if (typeof out.description === "string") {
    out.description = clampMetaDescription(out.description, "ar", 155);
  }
  if (typeof out.title === "string") {
    // Root layout appends " | Eteform" (10 chars) to plain string titles.
    out.title = clampMetaTitle(out.title, 50);
  } else if (out.title && typeof out.title === "object" && "absolute" in out.title && typeof out.title.absolute === "string") {
    out.title = { ...out.title, absolute: clampMetaTitle(out.title.absolute, 60) };
  }
  if (out.openGraph && typeof out.openGraph === "object") {
    const og = { ...out.openGraph };
    if (typeof og.title === "string") og.title = clampMetaTitle(og.title, 60);
    if (typeof og.description === "string") og.description = clampMetaDescription(og.description, "ar", 155);
    out.openGraph = og;
  }
  if (out.twitter && typeof out.twitter === "object") {
    const tw = { ...out.twitter };
    if (typeof tw.title === "string") tw.title = clampMetaTitle(tw.title, 60);
    if (typeof tw.description === "string") tw.description = clampMetaDescription(tw.description, "ar", 155);
    out.twitter = tw;
  }
  return out;
}

/** Rewrite stale formation-package £50 / £226 / USD copy; do not rewrite tax thresholds (£50,000). */
export function sanitizeFormationPriceCopy(text: string, locale: SiteLocale = "ar"): string {
  if (!text) return text;
  let out = text;
  // Accidental USD marketing for UK formation → official GBP figures
  out = out
    .replace(/\$\s*299/g, "£450")
    .replace(/\$\s*135/g, "£100")
    .replace(/299\s*دولار/g, "£450")
    .replace(/135\s*دولار/g, "£100");
  // Pre-2026-09 starter fee still floating in guides/FAQs
  out = out
    .replace(/from\s*£\s*226/gi, "from £450")
    .replace(/From\s*£\s*226/g, "From £450")
    .replace(/من\s*£\s*226/g, "من £450")
    .replace(/£\s*226/g, "£450")
    .replace(/226\s*GBP/gi, "£450")
    .replace(/ست\s*باقات/g, "باقتان")
    .replace(/six\s+packages/gi, "two packages")
    .replace(/شاملة\s*كل\s*الرسوم\s*الحكومية/g, "مع رسوم Companies House منفصلة")
    .replace(/شاملة\s*الرسوم\s*الحكومية/g, "مع رسوم Companies House منفصلة")
    .replace(/£226–£601/g, "£450–£1,600")
    .replace(/226-1060\s*GBP/gi, "£450–£1,600")
    .replace(/226\s*حتى\s*1060/g, "£450 حتى £1,600")
    .replace(/من\s*226\s*جنيه/g, "من £450")
    .replace(/بسعر\s*226/g, "بسعر £450");
  // Stale CH digital incorporation fee (was £50 until Feb 2026; now £100)
  out = out
    .replace(/Companies House[^.]{0,40}~?£\s*50(?!\s*,?\s*000)/gi, (m) =>
      m.replace(/~?£\s*50/i, "£100"),
    )
    .replace(/~?£\s*50(?=\s*(?:\/\s*)?Companies House)/gi, "£100")
    .replace(/حوالي\s*50\s*جنيهاً?\s*إسترلينياً/g, "100 جنيه إسترليني")
    .replace(/حوالي\s*£\s*50(?!\s*,?\s*000)/g, "£100");

  if (locale === "en") {
    out = out
      .replace(/from\s*£\s*50(?!\s*\/\s*year)(?!\s*,?\s*000)/gi, "from £450")
      .replace(/packages?\s+start\s+from\s*£\s*50/gi, "packages start from £450")
      .replace(/£\s*50\s+GBP\s+for\s+the\s+digital\s+package/gi, "£450 for the Essential package")
      .replace(/From\s*£\s*50\s+GBP\.(?!\s*\/)/g, "From £450 plus a separate £100 Companies House fee.")
      .replace(/formation\s+packages?\s+from\s*~\s*£\s*50/gi, "formation packages from £450");
  } else {
    out = out
      .replace(/من\s*£\s*50(?!\s*\/\s*سنة)(?!\s*للعنوان)(?!\s*,?\s*000)/g, "من £450")
      .replace(/باقات\s+التأسيس\s+من\s*£\s*50/g, "باقات التأسيس من £450")
      .replace(/باقات\s+تأسيس\s+من\s*£\s*50/g, "باقات تأسيس من £450")
      .replace(/سعر\s*£\s*50(?!\s*\/\s*سنة)/g, "سعر £450")
      .replace(/£\s*50\s+هي\s+أتعاب/g, "£450 هي أتعاب");
  }
  return out;
}

/**
 * Strip brand suffixes from a document `<title>` before the root layout
 * template appends " | Eteform". Prevents "… | Eteform | Eteform".
 * Keep brand in OG/Twitter titles via pageSocialMeta (not templated).
 */
export function documentTitle(raw: string): string {
  let t = (raw || "").replace(/\s+/g, " ").trim();
  if (!t) return t;
  t = t.replace(/\s*[|·•]\s*Eteform(?:\.com(?:\s*Ltd)?)?\s*$/i, "");
  t = t.replace(/\s*[—–-]\s*Eteform(?:\.com(?:\s*Ltd)?)?\s+/i, " — ");
  t = t.replace(/\s*\bEteform(?:\.com(?:\s*Ltd)?)?\s*$/i, "");
  t = t.replace(/\s*[—–-]\s*$/u, "").replace(/\s+/g, " ").trim();
  return t;
}

export function pageSocialMeta(input: {
  title: string;
  description: string;
  url: string;
  locale?: SiteLocale;
  image?: string;
  /** Meaningful, content-changing query string (no leading "?") to preserve
   * in canonical/hreflang instead of collapsing onto the bare path — see
   * localeAlternates(). */
  query?: string;
  /** openGraph.type — default website; use "article" for guides */
  ogType?: "website" | "article";
  /** Skip money-page meta padding (approved exact-copy descriptions). Still sanitizes bare head terms on non-owner URLs. */
  exactDescription?: boolean;
}): Pick<Metadata, "openGraph" | "twitter" | "alternates"> {
  const locale = input.locale || "ar";
  const safeTitle = sanitizeOwnedFormationHeadTitle(input.title, input.url, locale);
  const padded = input.exactDescription
    ? (input.description || "").replace(/\s+/g, " ").trim()
    : ensureMetaDescription(input.description, locale);
  const description = clampMetaDescription(
    sanitizeOwnedFormationHeadDescription(padded, input.url, locale),
    locale,
    155,
  );
  const localizedPath = withLocalePrefix(input.url, locale);
  const ogPath = input.query
    ? `${localizedPath}?${input.query}`
    : localizedPath;
  const image = input.image || siteConfig.ogImage;
  // OG/Twitter keep a readable brand suffix (not run through title template).
  const socialTitle = clampMetaTitle(
    /Eteform/i.test(safeTitle) ? safeTitle : `${safeTitle} | ${siteConfig.name}`,
    60,
  );
  return {
    alternates: localeAlternates(input.url, locale, input.query),
    openGraph: {
      type: input.ogType || "website",
      title: socialTitle,
      description,
      // Keep og:url aligned with canonical when query is meaningful (e.g. /guide?page=2).
      url: absoluteUrl(ogPath),
      locale: ogLocale(locale),
      siteName: siteConfig.name,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: socialTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [image],
    },
  };
}

/** OG/Twitter for pages that already emit an absolute canonical URL (locale hubs). */
export function absolutePageSocialMeta(input: {
  title: string;
  description: string;
  /** Absolute canonical URL of the page. */
  url: string;
}): Pick<Metadata, "openGraph" | "twitter"> {
  const image = siteConfig.ogImage;
  const socialTitle = clampMetaTitle(
    /Eteform/i.test(input.title) ? input.title : `${input.title} | ${siteConfig.name}`,
    60,
  );
  const description = clampMetaDescription(input.description, "en", 155);
  return {
    openGraph: {
      type: "website",
      title: socialTitle,
      description,
      url: input.url,
      siteName: siteConfig.name,
      images: [{ url: image, width: 1200, height: 630, alt: socialTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [image],
    },
  };
}
