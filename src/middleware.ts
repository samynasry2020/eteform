import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import {
  LOCALE_COOKIE,
  LOCALE_PREF_COOKIE,
  LOCALE_HEADER,
  THEME_HEADER,
  LOCALE_QUERY,
  localeFromPathname,
  normalizeLanguageQuery,
  parseLocale,
  stripLocalePrefix,
  withLocalePrefix,
  type SiteLocale,
} from "@/lib/locale";
import {
  countryCodeFromHeaders,
  GEO_COUNTRY_ROUTING_ENABLED,
  localeFromCountryCode,
} from "@/lib/geo-locale";
import { existingEnRouteForArOnlyGuide, isArOnlyGuideSlug, isEnOnlyGuideSlug, wantEnForDestination } from "@/lib/guide-locale-policy";
import {
  guideCannibalizationDest,
  resolveDatedGuideDest,
} from "@/lib/guide-cannibalization-redirects";
import { GUIDE_POST_ID_SLUGS } from "@/lib/guide-post-id-slugs";
import { headTermMergeDest } from "@/lib/head-term-merge-301-2026-11-25";
import { FAQ_CATEGORY_ID_SET } from "@/lib/faq-category-ids";
import {
  isFormationPackageSlug,
  resolvePackageCheckoutPath,
} from "@/lib/order-package-routing";
import {
  AGENT_DISCOVERY_LINK_HEADER,
  CONTENT_SIGNAL_HEADER,
  buildAgentMarkdown,
  prefersMarkdownAccept,
} from "@/lib/agent-markdown";
import { htmlCacheHeaders } from "@/lib/public-cache-policy";
import { isPublishedContentLangPath } from "@/lib/published-country-locales";
import {
  UI_LANG_COOKIE,
  UI_LANG_HEADER,
  getShellCopy,
  isSiteUiLang,
  uiLangFromCountry,
} from "@/lib/ui-lang";
import { resolveRequestPublicOrigin } from "@/lib/public-site-url";

/** Inline for Edge — avoid broken named import of isLikelyCrawlerUa from locale. */
const CRAWLER_UA_RE =
  /bot|crawler|spider|slurp|bingpreview|facebookexternalhit|embedly|quora link preview|redditbot|ia_archiver|linkedinbot|twitterbot|whatsapp|telegram|applebot|semrush|ahrefs|dotbot|petalbot|bytespider|gptbot|claudebot|google-inspectiontool|storebot|duckduckbot|yandex|baiduspider|ai-seo|auditor|lighthouse|pagespeed|gtmetrix|pingdom|screaming frog/i;

function isLikelyCrawlerUa(userAgent: string | null | undefined): boolean {
  const ua = (userAgent || "").trim();
  if (ua.length < 12) return true;
  return CRAWLER_UA_RE.test(ua);
}
function isPrivateAppPath(pathname: string): boolean {
  const bare = stripLocalePrefix(pathname);
  return (
    bare.startsWith("/api") ||
    bare.startsWith("/internal") ||
    bare.startsWith("/dashboard") ||
    bare.startsWith("/clientarea") ||
    bare.startsWith("/partner-desk") ||
    bare.startsWith("/hr-desk") ||
    bare.startsWith("/staff-desk") ||
    bare.startsWith("/careers/") ||
    bare.startsWith("/cchub") ||
    bare.startsWith("/admin") ||
    bare.startsWith("/login") ||
    bare.startsWith("/register") ||
    bare.startsWith("/partners/login") ||
    bare.startsWith("/partners/register") ||
    bare.startsWith("/partners/forgot-password") ||
    bare.startsWith("/forgot-password") ||
    bare.startsWith("/reset-password") ||
    bare.startsWith("/invite") ||
    bare.startsWith("/verify-email") ||
    bare === "/verify" ||
    bare.startsWith("/verify/") ||
    bare.startsWith("/sign") ||
    bare.startsWith("/pay") ||
    bare === "/order" ||
    bare.startsWith("/order/") ||
    bare === "/wa" ||
    bare.startsWith("/wa/")
  );
}

/**
 * Top-ranked Accept-Language mapped to the site locales. Returns null when the
 * header is missing or the visitor's first language is neither ar nor en.
 */
function preferredAcceptLanguageLocale(
  header: string | null | undefined,
): SiteLocale | null {
  if (!header) return null;
  let best: { tag: string; q: number; i: number } | null = null;
  header.split(",").forEach((part, i) => {
    const [rawTag, ...params] = part.trim().split(";");
    const tag = (rawTag || "").trim().toLowerCase();
    if (!tag || tag === "*") return;
    let q = 1;
    for (const p of params) {
      const m = p.trim().match(/^q=([0-9.]+)$/i);
      if (m) q = Number(m[1]);
    }
    if (!Number.isFinite(q) || q <= 0) return;
    if (!best || q > best.q) best = { tag, q, i };
  });
  if (!best) return null;
  const primary = (best as { tag: string }).tag.split("-")[0];
  if (primary === "ar") return "ar";
  if (primary === "en") return "en";
  return null;
}

function localeCookieOptions() {
  return {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax" as const,
  };
}

/**
 * Locale header always; Set-Cookie only when the visitor needs a new preference.
 * A Set-Cookie response is private. Shared HTML caching is not decided here.
 */
function applyLocaleCookie(
  request: NextRequest,
  response: NextResponse,
  locale: "ar" | "en",
  opts?: { rememberChoice?: boolean },
) {
  response.headers.set(LOCALE_HEADER, locale);
  // Next sometimes attaches Refresh on redirects — Google flags that as a soft redirect.
  response.headers.delete("Refresh");

  // Agent Readiness: discovery Link + Content-Signal on non-redirect responses.
  const status = response.status;
  if (!(status >= 300 && status < 400)) {
    const existingLink = response.headers.get("Link");
    if (!existingLink || !existingLink.includes('rel="api-catalog"')) {
      response.headers.append("Link", AGENT_DISCOVERY_LINK_HEADER);
    }
    if (!response.headers.get("Content-Signal")) {
      response.headers.set("Content-Signal", CONTENT_SIGNAL_HEADER);
    }
  }

  const existing = request.cookies.get(LOCALE_COOKIE)?.value;
  const bot = isLikelyCrawlerUa(request.headers.get("user-agent"));
  // Never overwrite the visitor's explicit choice with a cookie they did not pick.
  const prefChoice = request.cookies.get(LOCALE_PREF_COOKIE)?.value;
  const conflictsWithChoice =
    !opts?.rememberChoice &&
    (prefChoice === "en" || prefChoice === "ar") &&
    prefChoice !== locale;
  const shouldSetCookie = !bot && existing !== locale && !conflictsWithChoice;

  if (shouldSetCookie) {
    response.cookies.set(LOCALE_COOKIE, locale, localeCookieOptions());
  }

  // Navbar / ?language= — persist so geo IP does not override the user's pick.
  if (opts?.rememberChoice && !bot) {
    const pref = request.cookies.get(LOCALE_PREF_COOKIE)?.value;
    if (pref !== locale) {
      response.cookies.set(LOCALE_PREF_COOKIE, locale, localeCookieOptions());
    }
  }

  // Never attach a public CDN TTL here. The edge key is the URL only, and
  // Next overwrites Vary on the rendered document.
  const isRscRequest =
    request.headers.get("rsc") === "1" ||
    (request.headers.get("accept") || "").includes("text/x-component");

  const prefRaw = request.cookies.get(LOCALE_PREF_COOKIE)?.value;
  const hasLocalePref = prefRaw === "en" || prefRaw === "ar";
  const willSetPref =
    Boolean(opts?.rememberChoice) && !bot && prefRaw !== locale;
  const setsCookie = shouldSetCookie || willSetPref;
  // Kept so the cache helper can see a cookieless crawler. It still must
  // not emit a shared TTL: the edge key does not include country or RSC.
  const allowPublicCdn = (bot || hasLocalePref) && !setsCookie;

  const cacheHeaders = htmlCacheHeaders({
    method: request.method,
    status: response.status,
    pathname: request.nextUrl.pathname,
    isRsc: isRscRequest,
    isPrivate: isPrivateAppPath(request.nextUrl.pathname),
    setsCookie,
    allowPublicCdn,
  });
  response.headers.set("Cache-Control", cacheHeaders.cacheControl);
  response.headers.set("CDN-Cache-Control", cacheHeaders.cdnCacheControl);
  response.headers.set(
    "Cloudflare-CDN-Cache-Control",
    cacheHeaders.cdnCacheControl,
  );
  // Ops signal: middleware policy before any later Cache-Control rewrite.
  response.headers.set(
    "x-eteform-cache-policy",
    cacheHeaders.cdnCacheControl.includes("s-maxage") ? "public-html" : "no-store",
  );

  // HTTP Link canonical reinforces HTML <link rel=canonical> for crawlers
  // (helps clear stale "Google chose different canonical" after locale fixes).
  // Never emit Link canonical on redirects, and never on /guide/* — those pages
  // may 308 to the other locale after rewrite; a middleware canonical pointing at
  // the wrong-locale URL is exactly Ahrefs "canonical points to redirect".
  const bareForCanon = stripLocalePrefix(request.nextUrl.pathname) || "/";
  const isGuideHtml =
    bareForCanon === "/guide" || bareForCanon.startsWith("/guide/");
  if (response.status >= 300 && response.status < 400) {
    const prev = response.headers.get("Link");
    if (prev && /rel=["']?canonical["']?/i.test(prev)) {
      const cleaned = prev
        .split(",")
        .map((p) => p.trim())
        .filter((p) => !/rel=["']?canonical["']?/i.test(p))
        .join(", ");
      if (cleaned) response.headers.set("Link", cleaned);
      else response.headers.delete("Link");
    }
  } else if (
    request.method === "GET" &&
    response.status === 200 &&
    !isPrivateAppPath(request.nextUrl.pathname) &&
    !isGuideHtml
  ) {
    const canonicalPath = withLocalePrefix(bareForCanon, locale);
    const link = `<${publicSiteOrigin(request)}${canonicalPath}>; rel="canonical"`;
    const prev = response.headers.get("Link");
    if (!prev || !/rel=["']?canonical["']?/i.test(prev)) {
      response.headers.set("Link", prev ? `${prev}, ${link}` : link);
    }
  }

  return response;
}

/** Public https origin for crawler-safe absolute Location headers. */
function publicSiteOrigin(request: NextRequest): string {
  return resolveRequestPublicOrigin({
    envUrl: process.env.NEXT_PUBLIC_SITE_URL,
    forwardedHost: request.headers.get("x-forwarded-host"),
    host: request.headers.get("host"),
  });
}

/**
 * Absolute 3xx without Refresh header — avoids GSC "Redirect error" / soft-redirect
 * when Apache proxies to 127.0.0.1 and Next emits relative Location + Refresh.
 * Prefer 301 for permanent SEO moves: Next's middleware runtime re-injects a
 * `Refresh` header on 308 responses even when built manually.
 */
const GUIDE_SOFT_QUERY_KEYS = [
  "s",
  "p",
  "page_id",
  "post_type",
  "preview",
  "attachment_id",
  "paged",
  "cat",
  "tag",
  "category_name",
  "name",
  "pagename",
  "feed",
  "year",
  "monthnum",
  "day",
  "m",
  "author",
  "tb",
  "replytocom",
  "rest_route",
  "calendar",
  "cpage",
  "orderby",
  "order",
  "post_format",
  "taxonomy",
  "term",
  "w",
  "pb",
  "unapproved",
  "moderation-hash",
  "customize_changeset_uuid",
  "wp_customize",
  "elementor-preview",
  "doing_wp_cron",
  "iframe",
  "share",
] as const;

/** One hop off WP query leftovers (?p= / ?paged= / ?s=) on / and /guide. */
function redirectSoftGuideQuery(
  request: NextRequest,
  pathname: string,
): NextResponse | null {
  const qs = request.nextUrl.searchParams;
  const bare = stripLocalePrefix(pathname).replace(/\/+$/, "") || "/";
  const onGuide = bare === "/guide";
  const onHome = bare === "/";
  const homeWp = onHome && GUIDE_SOFT_QUERY_KEYS.some((key) => qs.has(key));
  const guideWp = onGuide && GUIDE_SOFT_QUERY_KEYS.some((key) => qs.has(key));
  if (!homeWp && !guideWp) return null;

  const lang = qs.get(LOCALE_QUERY);
  const toEnBase =
    localeFromPathname(pathname) === "en" ||
    Boolean(lang && parseLocale(lang) === "en");
  const pid = (qs.get("p") || "").trim();
  const slug = pid ? GUIDE_POST_ID_SLUGS[pid] : undefined;
  let dest = onGuide ? "/guide" : "/";
  let toEn = toEnBase;
  if (slug) {
    dest = `/guide/${slug}`;
    toEn = wantEnForDestination(dest, toEnBase);
  }
  return applyLocaleCookie(
    request,
    seoRedirect(request, withLocalePrefix(dest, toEn ? "en" : "ar"), {
      status: 301,
    }),
    toEn ? "en" : "ar",
  );
}

/**
 * SEO package 2026-11-12 item 5 (links-redirects.csv 5c, 5d, 5e-FIX, 5f):
 * exact legacy URLs that must reach their final target in ONE 301 hop.
 * Keys are decoded, lower-case, without a trailing slash. Held back on
 * purpose: the skilled-worker-visa-en row (waiting on Samy) and the three
 * "KEEP" rows (no EN twin).
 */
const SEO_PACKAGE_ONE_HOP: Record<string, string> = {
  // D-14 (owner, 11 Dec 2026): International Credentials page deleted; 301 to the About page (company details).
  "/international-credentials": "/about",
  "/en/international-credentials": "/en/about",
  // 5c — /guide/<slug>/ used to bounce via /guide/<slug> to the EN guide.
  "/guide/how-to-change-uk-company-directors-2026": "/en/guide/how-to-change-uk-company-directors-2026",
  "/guide/how-to-change-uk-company-name-2026": "/en/guide/how-to-change-uk-company-name-2026",
  "/guide/is-company-secretary-mandatory-uk-2026": "/en/guide/is-company-secretary-mandatory-uk-2026",
  "/guide/issuing-new-shares-uk-company-guide-2026": "/en/guide/issuing-new-shares-uk-company-guide-2026",
  "/guide/memorandum-and-articles-of-association-guide-2026": "/en/guide/memorandum-and-articles-of-association-guide-2026",
  "/guide/open-stripe-paypal-uk-ltd-2026": "/en/guide/open-stripe-paypal-uk-ltd-2026",
  "/guide/selling-your-uk-company-guide-2026": "/en/guide/selling-your-uk-company-guide-2026",
  "/guide/uk-company-registers-guide-2026": "/en/guide/uk-company-registers-guide-2026",
  "/guide/uk-company-tax-for-non-resident-directors-2026": "/en/guide/uk-company-tax-for-non-resident-directors-2026",
  "/guide/uk-education-company-guide-2026": "/en/guide/uk-education-company-guide-2026",
  "/guide/uk-fintech-regulation-guide-2026": "/en/guide/uk-fintech-regulation-guide-2026",
  "/guide/uk-holding-company-guide-2026": "/en/guide/uk-holding-company-guide-2026",
  "/guide/uk-property-investment-company-guide-2026": "/en/guide/uk-property-investment-company-guide-2026",
  "/guide/uk-sic-codes-selection-guide-2026": "/en/guide/uk-sic-codes-selection-guide-2026",
  "/guide/wise-vs-revolut-for-uk-business-2026": "/en/guide/wise-vs-revolut-for-uk-business-2026",
  "/guide/xero-vs-quickbooks-for-uk-company-2026": "/en/guide/xero-vs-quickbooks-for-uk-company-2026",
  // 5d — URLs with impressions that 404 today.
  "/guide/2026/06/24/uk-company-saas-software-arabs-en": "/en/guide/uk-saas-founders-guide-2026",
  "/en/guide/uk-company-saas-software-arabs": "/en/guide/uk-saas-founders-guide-2026",
  "/guide/change-company-name-uk": "/guide/how-to-change-uk-company-name-2026-2",
  "/guide/uk-company-formation-2026-cost-documents-steps": "/uk-company-formation-cost",
  // 5e — English legacy sources that landed on Arabic pages.
  "/guide/2026/06/24/uk-company-vs-singapore-company-en": "/en/singapore",
  "/guide/2026/06/24/uk-company-vs-us-llc-en": "/en/guide/uk-ltd-vs-us-llc-for-arab-founders-2026-en",
  "/amazon-seller-uk.html": "/amazon-seller",
  "/en/guide/can-i-run-multiple-businesses-under-one-limited-company-دليل-شامل-للعرب-مع-etefo": "/en/guide/uk-holding-company-guide-2026",
  "/en/guide/dropshipping-from-uk-guide-2026": "/en/guide/uk-company-dropshipping-guide-2026",
  "/en/guide/forming-uk-company-from-iraq-guide-2026": "/en/iraq",
  // Head-term merge 25 Nov 2026 (MERGE-301 #20): EN legacy Maghreb URL -> EN country twin.
  "/en/guide/forming-uk-company-from-maghreb-guide-2026": "/en/algeria",
  "/en/guide/how-to-dissolve-uk-company-guide-2026": "/en/guide/uk-company-dissolution",
  "/en/guide/new-uk-company-laws-kyc-acsp-2026": "/en/acsp",
  "/en/guide/opening-uk-business-bank-account-from-abroad-2026": "/en/business-banking",
  "/en/guide/uk-company-for-amazon-seller-guide-2026-2": "/en/guide/uk-company-for-amazon-seller-guide-2026",
  "/guide/2026/06/20/paye-first-uk-employee-uae-en": "/en/guide/uk-paye-and-hiring-guide-2026",
  "/guide/2026/06/24/uk-company-etsy-seller-guide-en": "/en/guide/uk-ecommerce-non-resident-guide-2026",
  "/guide/2026/06/24/uk-company-vs-estonia-e-residency-en": "/en/guide/uk-ltd-vs-ireland-estonia",
  "/guide/uk-company-vs-estonia-e-residency-en": "/en/guide/uk-ltd-vs-ireland-estonia",
  "/guide/2026/06/24/uk-limited-vs-llp-partnership-en": "/en/company-types",
  "/guide/2026/06/24/vat-refund-process-uk-en": "/en/guide/uk-vat-guide-for-non-residents-2026",
  // 5f — self-canonical owners / Phase 1 money keepers.
  "/service/formation-ltd": "/packages",
  "/en/service/formation-ltd": "/en/packages",
  "/service/formation": "/packages",
  "/en/service/formation": "/en/packages",
  "/service/apostille": "/document-legalisation",
  "/en/service/apostille": "/en/document-legalisation",
};

/** 5c trailing-slash keys only apply to the slash form (the bare form is a live route). */
const SEO_PACKAGE_SLASH_ONLY = new Set(
  Object.keys(SEO_PACKAGE_ONE_HOP).filter(
    (k) => k.startsWith("/guide/") && SEO_PACKAGE_ONE_HOP[k] === `/en${k}`,
  ),
);

function seoPackageOneHopRedirect(request: NextRequest, pathname: string): NextResponse | null {
  let decoded = pathname;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    // keep raw
  }
  const hasSlash = decoded.length > 1 && decoded.endsWith("/");
  const key = decoded.toLowerCase().replace(/\/+$/, "") || "/";
  let dest: string | undefined;
  if (key === "/service.php") {
    const qs = request.nextUrl.searchParams;
    if (qs.get("slug") === "annual_accounts" && (qs.get("language") || "").toLowerCase() === "english") {
      dest = "/en/annual-compliance";
    }
  } else if (SEO_PACKAGE_ONE_HOP[key]) {
    if (SEO_PACKAGE_SLASH_ONLY.has(key) && !hasSlash) return null;
    dest = SEO_PACKAGE_ONE_HOP[key];
  }
  if (!dest) return null;
  const toEn = dest === "/en" || dest.startsWith("/en/");
  return applyLocaleCookie(request, seoRedirect(request, dest, { status: 301 }), toEn ? "en" : "ar");
}

/** Keep redirect/rewrite targets on-origin: reject protocol-relative `//host`. */
function safeSitePath(pathname: string): string {
  let path = pathname.startsWith("/") ? pathname : `/${pathname}`;
  // Collapse accidental protocol-relative forms (`//evil` / `/\\evil`).
  while (path.startsWith("//") || path.startsWith("/\\")) {
    path = `/${path.replace(/^[/\\]+/, "")}`;
  }
  // Never allow scheme-relative or absolute URLs through Location builders.
  if (/^[a-z][a-z0-9+.-]*:/i.test(path) || path.includes("://")) {
    return "/";
  }
  return path || "/";
}

function seoRedirect(
  request: NextRequest,
  pathname: string,
  init?: { status?: 301 | 302 | 307 | 308; search?: string },
): NextResponse {
  // Map 308→301 so Next does not attach Refresh (verified live on this stack).
  let status = init?.status ?? 301;
  if (status === 308) status = 301;
  if (status === 307) status = 302;
  const path = safeSitePath(pathname);
  const search = init?.search ?? "";
  const target = new URL(`${path}${search}`, publicSiteOrigin(request));
  // HTTP Location must be ASCII; never leak CR/LF into the header.
  const location = target.toString().replace(/[\r\n\u0000-\u001f\u007f-\u009f]/g, "");
  const res = new NextResponse(null, {
    status,
    headers: {
      Location: location,
      "Cache-Control": "private, no-store",
      // Geo/locale 302s must never be edge-cached — a US HIT poisons Googlebot AR.
      "CDN-Cache-Control": "no-store",
      "Cloudflare-CDN-Cache-Control": "no-store",
    },
  });
  res.headers.delete("Refresh");
  return res;
}

function applyAutoUiLang(request: NextRequest, response: NextResponse) {
  if (isLikelyCrawlerUa(request.headers.get("user-agent"))) return response;
  if (request.cookies.get(UI_LANG_COOKIE)?.value) return response;
  if (request.cookies.get(LOCALE_PREF_COOKIE)?.value) return response;
  const code = uiLangFromCountry(countryCodeFromHeaders(request.headers));
  if (!code) return response;
  response.cookies.set(UI_LANG_COOKIE, code, localeCookieOptions());
  // Cookie personalizes the shell — never share this response at the edge.
  // applyLocaleCookie may have already advertised a public TTL; revoke it.
  response.headers.set("Cache-Control", "private, no-store");
  response.headers.set("CDN-Cache-Control", "no-store");
  response.headers.set("Cloudflare-CDN-Cache-Control", "no-store");
  response.headers.set("x-eteform-cache-policy", "no-store");
  return response;
}

function withLocaleRequestHeaders(
  request: NextRequest,
  locale: "ar" | "en",
  theme: "light" | "dark" = "light",
) {
  const requestHeaders = new Headers(request.headers);
  // Never trust a client-sent UI language header (it would bypass the cookie
  // and could be cached at the edge for cookieless crawlers); recomputed below.
  requestHeaders.delete(UI_LANG_HEADER);
  requestHeaders.set(LOCALE_HEADER, locale);
  requestHeaders.set(THEME_HEADER, theme);
  requestHeaders.set("x-pathname", request.nextUrl.pathname);
  let uiLang = request.cookies.get(UI_LANG_COOKIE)?.value?.toLowerCase();
  if (
    !uiLang &&
    !request.cookies.get(LOCALE_PREF_COOKIE)?.value &&
    !isLikelyCrawlerUa(request.headers.get("user-agent"))
  ) {
    uiLang = uiLangFromCountry(countryCodeFromHeaders(request.headers)) ?? "";
  }
  if (uiLang && getShellCopy(uiLang)) {
    requestHeaders.set(UI_LANG_HEADER, uiLang);
  }

  const existing = requestHeaders.get("cookie") || "";
  const parts = existing
    .split(";")
    .map((s) => s.trim())
    .filter((s) => s && !s.startsWith(`${LOCALE_COOKIE}=`));
  parts.push(`${LOCALE_COOKIE}=${locale}`);
  requestHeaders.set("cookie", parts.join("; "));

  return requestHeaders;
}

function localRewriteUrl(request: NextRequest, pathname: string) {
  // Never copy request.nextUrl.port — a forged Host/:port can SSRF other
  // loopback services. Only the process listen port is trusted.
  const port =
    process.env.PORT ||
    (process.env.NODE_ENV === "production" ? "3010" : "3000");
  // Pin to loopback path only — never allow `//host` to become an absolute URL.
  const destPath = safeSitePath(pathname) + (request.nextUrl.search || "");
  const url = new URL(destPath, `http://127.0.0.1:${port}`);
  url.protocol = "http:";
  url.hostname = "127.0.0.1";
  url.port = String(port);
  return url;
}

const STAFF = new Set(["SUPER_ADMIN", "ADMIN", "SUPPORT"]);

/** Top-level path segments that exist as real routes (or redirects). */
const KNOWN_TOP_SEGMENTS = new Set([
  "pricing",
  "contact",
  "guide",
  "store",
  "about",
  "editorial-team",
  "acsp",
  "international-credentials",
  "why-eteform",
  "faq",
  "order",
  "calculator",
  "privacy",
  "terms",
  "sales-agreement",
  "document-legalisation",
  "compare-packages",
  "compare-uk-packages",
  "compare-activity-packages",
  "compare-packages-vs-activities",
  "compare-uk-uae-usa",
  "uk-company-formation",
  "uk-company-formation-cost",
  "uk-company-formation-non-residents",
  "uk-ltd-for-arabs",
  "stripe-path",
  "after-formation",
  "annual-compliance",
  "amazon-seller",
  "lithuania-company-residence",
  "lithuania-company-formation",
  "lithuania",
  "lithuania-full-package",
  "lithuania-residence",
  // Multi-jurisdiction formation landings (keep GEO /saudi /uae separate)
  "saudi-company-formation",
  "uae-company-formation",
  "egypt-company-formation",
  "uzbekistan-company-formation",
  "us-company-formation",
  "uk-banking",
  "uae-banking",
  "us-banking",
  "business-banking",
  "download-app",
  "mobile-recaptcha",
  "activities",
  "activity",
  "service",
  "services",
  "international-services",
  "glossary",
  "company-types",
  "company-check",
  "crypto-fintech-licenses",
  "certified-translation",
  "identity-verification",
  "uk-trademark-application",
  "uk-patent",
  "uk-business-immigration",
  "apostille",
  "legalisation",
  "consular-legalisation",
  "login",
  "register",
  "forgot-password",
  "reset-password",
  "verify-email",
  "verify-email-change",
  "verify-identity",
  "wa",
  "sms-gateway",
  "dashboard",
  "admin",
  "clientarea",
  "invite",
  "api",
  "brand",
  "generated",
  "hero",
  "icons",
  "assets",
  "seo",
  "styles",
  "packages",
  "partners",
  "partner-desk",
  "hr-desk",
  "staff-desk",
  "careers",
  "jobs",
  "cchub",
  // USA formation product (EntityMachine) — separate from UK
  "usa",
  // Country landing pages
  "uae",
  "saudi",
  "egypt",
  "qatar",
  "kuwait",
  "bahrain",
  "oman",
  "jordan",
  "countries",
  "morocco",
  "lebanon",
  "iraq",
  "tunisia",
  "algeria",
  "india",
  "pakistan",
  "turkey",
  "libya",
  "yemen",
  "sudan",
  "syria",
  "palestine",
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
  // Extra marketing pages
  "uk-visas",
  "visa-medical",
  "cyprus",
  "cyprus-residency",
  "cyprus-pink-slip",
  "from",
  "uk-vs-dubai",
  "uk-vs-us-llc",
  "uk-tax-guide",
  // Ready-made UK company catalogue (direct buy, not auction)
  "ready-made-companies",
  "acquisition",
]);

const KNOWN_FILE_PATHS = new Set([
  "/llms.txt",
  "/llms-full.txt",
  "/robots.txt",
  "/ads.txt",
  "/sitemap.xml",
  "/sitemaps/pages.xml",
  "/sitemaps/catalog.xml",
  "/sitemaps/activities.xml",
  "/sitemaps/guides.xml",
  "/manifest.webmanifest",
  "/favicon.ico",
  "/favicon.svg",
  "/og-default.jpg",
  "/og-default.png",
  "/eteform-indexnow-2026.txt",
  "/app/eteform.apk",
  "/app/version.json",
]);

function hardNotFound(): NextResponse {
  return new NextResponse(
    `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"/><meta name="robots" content="noindex,nofollow"/><title>404 — الصفحة غير موجودة | Eteform</title></head><body style="font-family:system-ui;text-align:center;padding:4rem 1rem"><p>404</p><h1>الصفحة غير موجودة</h1><p>Page not found</p><p><a href="/">الرئيسية / Home</a></p></body></html>`,
    {
      status: 404,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "private, no-store",
        "X-Robots-Tag": "noindex, nofollow",
      },
    },
  );
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Machine endpoints — no locale/SEO rewriting (Grok Bot onboard, etc.).
  if (
    pathname === "/internal" ||
    pathname.startsWith("/internal/") ||
    pathname === "/en/internal" ||
    pathname.startsWith("/en/internal/")
  ) {
    if (pathname.startsWith("/en/internal")) {
      const dest = pathname.replace(/^\/en/, "") || "/internal";
      return NextResponse.redirect(new URL(dest, request.url), 308);
    }
    return NextResponse.next();
  }

  // Head-term merge 25 Nov 2026 (MERGE-301.csv): duplicate country guides -> country page,
  // same language, one hop. Held Gulf rows are off (see HEAD_TERM_GULF_301_ENABLED).
  {
    const mergeDest = headTermMergeDest(pathname, request.nextUrl.searchParams);
    if (mergeDest) {
      const toEn = mergeDest === "/en" || mergeDest.startsWith("/en/");
      return applyLocaleCookie(request, seoRedirect(request, mergeDest, { status: 301 }), toEn ? "en" : "ar");
    }
  }

  // SEO package 2026-11-12 item 5: one-hop legacy redirects (before anything else).
  {
    const oneHop = seoPackageOneHopRedirect(request, pathname);
    if (oneHop) return oneHop;
  }

  // Markdown for Agents — Accept: text/markdown (Cloudflare Agent Readiness).
  // Skip static-ish / private paths; keep HTML default for browsers.
  if (
    request.method === "GET" &&
    prefersMarkdownAccept(request.headers.get("accept")) &&
    !pathname.includes(".") &&
    !isPrivateAppPath(pathname)
  ) {
    const localeHint = localeFromPathname(pathname);
    const agentMd = buildAgentMarkdown(pathname, localeHint);
    // No real markdown body for this URL → fall through to the HTML response.
    if (agentMd) {
    const { body, tokens } = agentMd;
    return new NextResponse(body, {
      status: 200,
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        Vary: "Accept, Accept-Language",
        "Cache-Control": "private, no-store",
        "CDN-Cache-Control": "no-store",
        "Cloudflare-CDN-Cache-Control": "no-store",
        "x-markdown-tokens": String(tokens),
        "Content-Signal": CONTENT_SIGNAL_HEADER,
        Link: AGENT_DISCOVERY_LINK_HEADER,
        "X-Content-Type-Options": "nosniff",
      },
    });
    }
  }

  // Origin WAF-style probe blocking (CF custom rules need Zone WAF Edit token).
  // Do NOT blanket-404 all *.php — WHMCS/legacy landings still get GSC impressions
  // and must 301 (bahrain.php, service.php, cart.php, …). Only block scanner paths.
  {
    const path = pathname.toLowerCase();
    const blocked =
      path === "/.env" ||
      path === "/.env.local" ||
      path === "/.git/config" ||
      path.includes("/phpmyadmin") ||
      path.includes("/pma/") ||
      path.includes("/wp-login.php") ||
      path.includes("/xmlrpc.php") ||
      path === "/actuator/env" ||
      path === "/server-status" ||
      path.endsWith("/wp-config.php") ||
      path.endsWith("/wp-cron.php") ||
      (path.includes("/vendor/") && path.endsWith(".php")) ||
      path.includes("/.git/");
    if (blocked) {
      return new NextResponse("Not Found", {
        status: 404,
        headers: { "Cache-Control": "private, no-store" },
      });
    }
  }

  // Published country languages are explicit URLs. Unknown paths under those
  // prefixes stay unpublished. The site chrome stays Arabic or English.
  {
    const contentLang = pathname.split("/").filter(Boolean)[0] || "";
    if (contentLang === "hi" || contentLang === "lang") {
      if (!isPublishedContentLangPath(pathname)) {
        return new NextResponse("Not Found", {
          status: 404,
          headers: {
            "Cache-Control": "private, no-store",
            "X-Robots-Tag": "noindex, nofollow",
          },
        });
      }
      const parts = pathname.split("/").filter(Boolean);
      const requestHeaders = new Headers(request.headers);
      requestHeaders.set(LOCALE_HEADER, "en");
      // /hi/india → "hi"; /lang/{code}/{country} → "{code}". Drives <html lang/dir>.
      requestHeaders.set(
        "x-eteform-content-lang",
        contentLang === "hi" ? "hi" : (parts[1] || "").toLowerCase(),
      );
      requestHeaders.set("x-pathname", pathname);
      return NextResponse.next({ request: { headers: requestHeaders } });
    }
  }

  // /en/lang/{code}/{country} and /en/hi/india duplicate the bare /lang and
  // /hi pages (which canonicalise to themselves) → one 301 hop to the twin.
  {
    const enContentLang = pathname.match(/^\/en(\/(?:lang|hi)\/.+?)\/?$/i);
    if (enContentLang && isPublishedContentLangPath(enContentLang[1].toLowerCase())) {
      return seoRedirect(request, enContentLang[1].toLowerCase(), {
        status: 301,
        search: request.nextUrl.search || "",
      });
    }
  }

  // /from/{country} is the English page of a published origin country
  // (html lang=en dir=ltr). /en/from/{country} is a duplicate → one 301 hop.
  {
    const enFrom = pathname.match(/^\/en\/from\/([a-z0-9-]+)\/?$/i);
    if (enFrom) {
      return seoRedirect(request, `/from/${enFrom[1].toLowerCase()}`, {
        status: 301,
        search: request.nextUrl.search || "",
      });
    }
    if (/^\/from\/[a-z0-9-]+\/?$/i.test(pathname)) {
      const requestHeaders = new Headers(request.headers);
      requestHeaders.set(LOCALE_HEADER, "en");
      requestHeaders.set("x-pathname", pathname);
      return NextResponse.next({ request: { headers: requestHeaders } });
    }
  }

  // /en/en/... and /EN/... are duplicates; /ar/... is not a locale.
  {
    let path = pathname;
    let wantEn = false;
    let changed = false;
    while (true) {
      const en = path.match(/^\/en(?=\/|$)/i);
      if (!en) break;
      if (en[0] !== "/en" || wantEn) changed = true;
      wantEn = true;
      path = path.slice(en[0].length) || "/";
      if (!path.startsWith("/")) path = `/${path}`;
    }
    while (true) {
      const ar = path.match(/^\/(?:ar|arabic)(?=\/|$)/i);
      if (!ar) break;
      changed = true;
      path = path.slice(ar[0].length) || "/";
      if (!path.startsWith("/")) path = `/${path}`;
    }
    path = path.replace(/\/+$/, "") || "/";
    if (changed) {
      const dest = wantEn ? (path === "/" ? "/en" : `/en${path}`) : path;
      if (dest !== pathname) {
        return applyLocaleCookie(
          request,
          seoRedirect(request, dest, {
            status: 301,
            search: request.nextUrl.search,
          }),
          wantEn ? "en" : "ar",
        );
      }
    }
  }

  const langParam =
    request.nextUrl.searchParams.get(LOCALE_QUERY) ||
    request.nextUrl.searchParams.get("lang");

  // Auth/private HTML: strip SEO locale switches and legacy WHMCS `rp=` so
  // GSC does not keep /login?language=english or /login?rp=/login variants.
  // Order keeps its own locale handling below (isOrderPath exception).
  {
    const bareAuth = stripLocalePrefix(pathname);
    const isAuthHtml =
      bareAuth === "/login" ||
      bareAuth.startsWith("/login/") ||
      bareAuth === "/register" ||
      bareAuth.startsWith("/register/") ||
      bareAuth === "/forgot-password" ||
      bareAuth.startsWith("/forgot-password/") ||
      bareAuth === "/reset-password" ||
      bareAuth.startsWith("/reset-password/");
    if (isAuthHtml) {
      const params = new URLSearchParams(request.nextUrl.searchParams);
      let dirty = false;
      for (const key of [LOCALE_QUERY, "lang", "rp"]) {
        if (params.has(key)) {
          params.delete(key);
          dirty = true;
        }
      }
      if (dirty) {
        const search = params.toString() ? `?${params.toString()}` : "";
        return seoRedirect(request, pathname, { status: 301, search });
      }
    }
  }

  // Prose auto-link typos: /pricing. /order. /verify-identity. → strip trailing dots.
  // Must run before file-extension / known-segment 404 logic.
  if (pathname.length > 1 && /\.+$/.test(pathname)) {
    const noDots = pathname.replace(/\.+$/, "") || "/";
    if (noDots !== pathname && !/\.[a-z0-9]{1,8}$/i.test(noDots)) {
      return seoRedirect(request, noDots, {
        status: 301,
        search: request.nextUrl.search,
      });
    }
  }

  // Markdown/prose leftovers Ahrefs reported as 404s:
  // /packages) /acsp) /eteform-vs-arab-agents)، → strip trailing ) ] ، etc.
  {
    let decoded = pathname;
    try {
      decoded = decodeURIComponent(pathname);
    } catch {
      /* keep raw */
    }
    const cleaned = decoded.replace(/[)\]،,;:!?\u060C\u061B]+$/u, "");
    if (
      cleaned.length > 1 &&
      cleaned !== decoded &&
      !/\.[a-z0-9]{1,8}$/i.test(cleaned)
    ) {
      const dest =
        cleaned
          .split("/")
          .map((seg) => (seg ? encodeURIComponent(seg) : ""))
          .join("/") || "/";
      return seoRedirect(request, dest, {
        status: 301,
        search: request.nextUrl.search,
      });
    }
  }

  // Brand path typos from prose auto-linkers (Wise/Stripe → /Stripe) — before 404.
  {
    const bareEarly = stripLocalePrefix(pathname).toLowerCase();
    const brandAliases: Record<string, string> = {
      "/stripe": "/stripe-path",
      "/revolut": "/business-banking",
      "/wise": "/business-banking",
    };
    const brandDest = brandAliases[bareEarly];
    if (brandDest) {
      return seoRedirect(
        request,
        withLocalePrefix(
          brandDest,
          localeFromPathname(pathname) === "en" ? "en" : "ar",
        ),
        { status: 301, search: request.nextUrl.search },
      );
    }
  }

  {
    const softQuery = redirectSoftGuideQuery(request, pathname);
    if (softQuery) return softQuery;
  }

  // Retired WP feeds and sitemaps → live hub / sitemap index (one hop, even with slash).
  {
    const bareFeed = stripLocalePrefix(pathname).replace(/\/+$/, "") || "/";
    const toEn = localeFromPathname(pathname) === "en";
    if (
      bareFeed === "/feed" ||
      bareFeed === "/comments/feed" ||
      bareFeed === "/feed/rss" ||
      /^\/(blog|news|articles|wp|wordpress|rss)\/feed$/i.test(bareFeed)
    ) {
      return applyLocaleCookie(
        request,
        seoRedirect(request, withLocalePrefix("/guide", toEn ? "en" : "ar"), {
          status: 301,
        }),
        toEn ? "en" : "ar",
      );
    }
    if (
      bareFeed === "/wp-sitemap.xml" ||
      bareFeed === "/sitemap_index.xml" ||
      /^\/wp-sitemap-.+\.xml$/i.test(bareFeed)
    ) {
      return seoRedirect(request, "/sitemap.xml", { status: 301 });
    }
    // Legacy Yoast/WP guide sitemaps (GSC referring URLs) → live guides child.
    if (
      /^\/guide\/(post|page|category|author|news|articles?)-?sitemap(\d+)?\.xml$/i.test(
        bareFeed,
      ) ||
      bareFeed === "/guide/sitemap_index.xml" ||
      bareFeed === "/guide/sitemap.xml"
    ) {
      return seoRedirect(request, "/sitemaps/guides.xml", { status: 301 });
    }
    // Retired empty services child — stop serving a 200 empty urlset to crawlers.
    if (bareFeed === "/sitemaps/services.xml") {
      return new NextResponse(null, {
        status: 410,
        headers: {
          "Cache-Control": "public, max-age=3600",
          "CDN-Cache-Control": "public, max-age=3600",
        },
      });
    }
  }

  // Old content hubs and root WP shells (one hop; no slash-then-404 chain).
  {
    const rawBare = stripLocalePrefix(pathname).replace(/\/+$/, "") || "/";
    const bareOld = rawBare.toLowerCase();
    const toEn = localeFromPathname(pathname) === "en";
    if (
      bareOld === "/home" ||
      bareOld === "/index" ||
      bareOld === "/index.htm" ||
      bareOld === "/default" ||
      bareOld === "/ar" ||
      bareOld === "/arabic" ||
      bareOld === "/www"
    ) {
      return applyLocaleCookie(
        request,
        seoRedirect(request, withLocalePrefix("/", toEn ? "en" : "ar"), {
          status: 301,
        }),
        toEn ? "en" : "ar",
      );
    }
    if (
      bareOld === "/blog" ||
      bareOld === "/news" ||
      bareOld === "/articles" ||
      bareOld === "/guides" ||
      bareOld === "/knowledgebase" ||
      bareOld === "/knowledge-base" ||
      bareOld === "/kb" ||
      bareOld === "/rss" ||
      bareOld === "/wp" ||
      bareOld === "/wordpress" ||
      bareOld === "/trackback" ||
      bareOld === "/embed" ||
      bareOld === "/amp" ||
      /^\/(category|tag|author)(\/|$)/i.test(bareOld) ||
      /^\/page\/\d+$/i.test(bareOld)
    ) {
      return applyLocaleCookie(
        request,
        seoRedirect(request, withLocalePrefix("/guide", toEn ? "en" : "ar"), {
          status: 301,
        }),
        toEn ? "en" : "ar",
      );
    }
    const aliasDest: Record<string, string> = {
      "/support": "/contact",
      "/help": "/contact",
      "/company-formation": "/uk-company-formation",
      "/formation": "/uk-company-formation",
      "/uk": "/uk-company-formation",
      "/united-kingdom": "/uk-company-formation",
      "/prices": "/packages",
      "/price": "/packages",
      "/fees": "/packages",
      "/cost": "/uk-company-formation-cost",
      "/checkout": "/order",
      "/team": "/about",
      "/our-team": "/about",
      "/uk-company-privacy-protection": "/service/director-address",
      "/signup": "/register",
      "/sign-up": "/register",
      "/get-started": "/uk-company-formation",
      "/start": "/uk-company-formation",
      "/quote": "/contact",
      "/quotation": "/contact",
      "/shop": "/store",
      "/account": "/login",
      "/faqs": "/faq",
      "/privacy-policy": "/privacy",
      "/store/privacy": "/privacy",
      "/terms-of-service": "/terms",
      "/tos": "/terms",
      "/cookies": "/privacy",
      "/cookie-policy": "/privacy",
      "/bank": "/business-banking",
      "/banking": "/business-banking",
      "/banks": "/business-banking",
      // WorldFirst money-page owner is /business-banking; geo twins were near-duplicates.
      "/uae-banking": "/business-banking",
      "/us-banking": "/business-banking",
      // Phase 1: one money page per intent (packages / banking).
      "/compare-packages": "/packages",
      "/service/formation": "/packages",
      "/store/uk-company-formation": "/packages",
      "/uk-banking": "/business-banking",
      "/vat": "/service/vat-registration",
      "/tax": "/annual-compliance",
      "/hmrc": "/annual-compliance",
      "/identity": "/verify-identity",
      "/verify": "/verify-identity",
      "/kyc": "/verify-identity",
      "/company": "/uk-company-formation",
      "/companies": "/uk-company-formation",
      "/ltd": "/uk-company-formation",
      "/limited": "/uk-company-formation",
      "/incorporation": "/uk-company-formation",
      "/incorporate": "/uk-company-formation",
      "/open-company": "/uk-company-formation",
      "/saudi-arabia": "/saudi",
      "/ksa": "/saudi",
      "/dubai": "/uae",
      "/uae-company": "/uae",
      "/egypt-company": "/egypt",
      "/acquisition/egypt": "/egypt-company-formation",
      "/amazon": "/amazon-seller",
      "/shopify": "/activity/shopify-stores",
      "/annual-return": "/service/confirmation-statement",
      "/confirmation-statement": "/service/confirmation-statement",
      "/cs01": "/service/confirmation-statement",
      "/dormant": "/service/dormant-accounts",
      "/secretary": "/guide/is-company-secretary-mandatory-uk-2026",
      "/registered-office": "/service/registered-office",
      "/virtual-office": "/service/virtual-office",
      "/why-us": "/why-eteform",
      "/why": "/why-eteform",
      "/reviews": "/why-eteform",
      "/testimonials": "/why-eteform",
      "/psc": "/glossary/psc",
      "/sic": "/glossary/sic-code",
      "/sic-codes": "/glossary/sic-code",
      "/invoice": "/dashboard/orders",
      "/invoices": "/dashboard/orders",
      "/billing": "/dashboard/orders",
      "/whmcs": "/dashboard",
      "/limited-company": "/uk-company-formation",
      "/private-limited": "/uk-company-formation",
      "/ltd-company": "/uk-company-formation",
      "/uk-ltd": "/uk-company-formation",
      "/uk-limited": "/uk-company-formation",
      "/uk-ltd-formation": "/uk-company-formation",
      "/company-registration": "/uk-company-formation",
      "/register-company": "/uk-company-formation",
      "/same-day": "/service/same-day",
      "/same-day-incorporation": "/service/same-day",
      "/non-resident": "/uk-ltd-for-arabs",
      "/nonresident": "/uk-ltd-for-arabs",
      "/for-arabs": "/uk-ltd-for-arabs",
      "/costs": "/uk-company-formation-cost",
      "/plans": "/packages",
      "/pricing-plans": "/packages",
      "/vat-registration": "/service/vat-registration",
      "/paye": "/service/paye-setup",
      "/corporation-tax": "/service/corporation-tax",
      "/utr": "/service/corporation-tax",
      "/annual-accounts": "/annual-compliance",
      "/accounts": "/annual-compliance",
      "/director-address": "/service/director-address",
      "/service-address": "/service/director-address",
      "/trademark": "/uk-trademark-application",
      "/trade-mark": "/uk-trademark-application",
      "/dissolution": "/guide/uk-dissolution-vs-liquidation-2026",
      "/strike-off": "/guide/uk-dissolution-vs-liquidation-2026",
      "/close-company": "/guide/uk-dissolution-vs-liquidation-2026",
      "/contact-us": "/contact",
      "/about-us": "/about",
      "/who-we-are": "/about",
      "/saudiarabia": "/saudi",
      "/saudi_arabia": "/saudi",
      "/united-arab-emirates": "/uae",
      "/amazon-fba": "/amazon-seller",
      "/youtube": "/activity/youtube-creators",
      "/download": "/download-app",
      "/mobile": "/download-app",
      "/android": "/download-app",
      "/uk-company": "/uk-company-formation",
      "/uk-companies": "/uk-company-formation",
      "/british-company": "/uk-company-formation",
      "/register-uk-company": "/uk-company-formation",
      "/open-uk-company": "/uk-company-formation",
      "/form-uk-company": "/uk-company-formation",
      "/company-formation-uk": "/uk-company-formation",
      "/uk-formation": "/uk-company-formation",
      "/package": "/packages",
      "/package-prices": "/packages",
      "/starter": "/packages",
      "/founder": "/packages",
      "/premium": "/packages",
      "/business-package": "/packages",
      "/formation-cost": "/uk-company-formation-cost",
      "/uk-cost": "/uk-company-formation-cost",
      "/vat-register": "/service/vat-registration",
      "/vat-reg": "/service/vat-registration",
      "/hmrc-utr": "/service/corporation-tax",
      "/ct600": "/service/corporation-tax",
      "/cs01-filing": "/service/confirmation-statement",
      "/dormant-company": "/service/dormant-accounts",
      "/dormant-accounts": "/service/dormant-accounts",
      "/director-service-address": "/service/director-address",
      "/london-office": "/service/registered-office",
      "/virtual-address": "/service/virtual-office",
      "/mail-forwarding": "/service/virtual-office",
      "/bank-account": "/business-banking",
      "/business-bank": "/business-banking",
      "/open-bank-account": "/business-banking",
      "/wise-business": "/business-banking",
      "/stripe-account": "/stripe-path",
      "/trademark-registration": "/uk-trademark-application",
      "/uk-trademark": "/uk-trademark-application",
      "/company-name": "/guide/how-to-change-uk-company-name-2026",
      "/change-company-name": "/guide/how-to-change-uk-company-name-2026",
      "/close-uk-company": "/guide/uk-dissolution-vs-liquidation-2026",
      "/strikeoff": "/guide/uk-dissolution-vs-liquidation-2026",
      "/dissolve": "/guide/uk-dissolution-vs-liquidation-2026",
      "/help-center": "/contact",
      "/support-center": "/contact",
      "/customer-service": "/contact",
      "/privacy_policy": "/privacy",
      "/terms-conditions": "/terms",
      "/terms-and-conditions": "/terms",
      "/refund": "/sales-agreement",
      "/refund-policy": "/sales-agreement",
      "/sa": "/saudi",
      "/dubai-llc": "/uae",
      "/freelancers": "/activity/freelancers-consultants",
      "/saas": "/activity/saas-apps",
      "/ecommerce": "/activities",
      "/e-commerce": "/activities",
      "/uk-ltd-cost": "/uk-company-formation-cost",
      "/formation-prices": "/packages",
      "/price-list": "/packages",
      "/our-prices": "/packages",
      "/get-quote": "/contact",
      "/free-consultation": "/contact",
      "/acsp-agent": "/acsp",
      "/companies-house": "/uk-company-formation",
      "/companieshouse": "/uk-company-formation",
      "/in01": "/uk-company-formation",
      "/personal-code": "/verify-identity",
      "/identity-check": "/verify-identity",
      "/director-privacy": "/service/director-address",
      "/privacy-package": "/service/director-address",
      "/nominee-director": "/guide/uk-nominee-director-shareholder-privacy-2026",
      "/amazon-seller-uk": "/amazon-seller",
      "/amazon-uk": "/amazon-seller",
      "/shopify-uk": "/activity/shopify-stores",
      "/vat-uk": "/service/vat-registration",
      "/vat-number": "/service/vat-registration",
      "/paye-registration": "/service/paye-setup",
      "/corporationtax": "/service/corporation-tax",
      "/confirmation-statement-uk": "/service/confirmation-statement",
      "/annual-return-uk": "/service/confirmation-statement",
      "/registered-office-uk": "/service/registered-office",
      "/virtual-office-uk": "/service/virtual-office",
      "/london-address": "/service/registered-office",
      "/uk-bank": "/business-banking",
      "/uk-bank-account": "/business-banking",
      "/business-account": "/business-banking",
      "/close-company-uk": "/guide/uk-dissolution-vs-liquidation-2026",
      "/ds01": "/guide/uk-dissolution-vs-liquidation-2026",
      "/strike-off-uk": "/guide/uk-dissolution-vs-liquidation-2026",
      "/llp": "/service/formation-llp",
      "/uk-llp": "/service/formation-llp",
      "/same-day-uk": "/service/same-day",
      "/default.aspx": "/",
      "/form-a-company": "/uk-company-formation",
      "/set-up-company": "/uk-company-formation",
      "/setup": "/uk-company-formation",
      "/tiers": "/packages",
      "/arabs": "/uk-ltd-for-arabs",
      "/gulf": "/uk-ltd-for-arabs",
      "/gcc": "/uk-ltd-for-arabs",
      "/paypal": "/stripe-path",
      "/payoneer": "/business-banking",
      "/mercury": "/business-banking",
      "/etsy": "/guide/selling-on-etsy-as-arab-company-2026",
      "/ebay": "/amazon-seller",
      "/director": "/service/director-address",
      "/shareholder": "/glossary/shareholders-agreement",
      "/address": "/service/registered-office",
      "/brand-name": "/uk-trademark-application",
      "/liquidate": "/guide/uk-dissolution-vs-liquidation-2026",
      "/affiliate": "/partners",
      "/affiliates": "/partners",
      "/reseller": "/partners",
      // SEO package 2026-11-12 item 3: comparison pages removed (0 GSC impressions).
      "/eteform-vs-arab-agents": "/uk-company-formation",
      "/eteform-vs-exporya": "/uk-company-formation",
      "/eteform-vs-fabaci": "/uk-company-formation",
      "/eteform-vs-truescho": "/uk-company-formation",
      "/eteform-vs-uk-agents": "/uk-company-formation",
    };
    if (bareOld === "/english") {
      return applyLocaleCookie(
        request,
        seoRedirect(request, "/en", { status: 301 }),
        "en",
      );
    }
    if (aliasDest[bareOld]) {
      const dest = aliasDest[bareOld];
      const skipLocale = dest === "/order";
      const destEn = wantEnForDestination(dest, toEn);
      return applyLocaleCookie(
        request,
        seoRedirect(
          request,
          skipLocale ? dest : withLocalePrefix(dest, destEn ? "en" : "ar"),
          { status: 301 },
        ),
        destEn ? "en" : "ar",
      );
    }
    const geoFrom = bareOld.match(
      /^\/from-(uae|saudi|egypt|kuwait|qatar|bahrain|oman|jordan|lebanon|morocco|algeria|tunisia|iraq|libya|palestine|sudan|syria|yemen)$/,
    );
    const geoCo = bareOld.match(
      /^\/(uae|saudi|egypt|kuwait|qatar|bahrain|oman|jordan|lebanon|morocco|algeria|tunisia|iraq|libya|palestine|sudan|syria|yemen)-(?:company|llc)$/,
    );
    const activityAlias: Record<string, string> = {
      "/activity/amazon": "/activity/amazon-ecommerce",
      "/activity/freelancers": "/activity/freelancers-consultants",
      "/activity/stripe": "/stripe-path",
      "/uae/dubai": "/uae",
    };
    const geoDest = geoFrom
      ? `/${geoFrom[1]}`
      : geoCo
        ? `/${geoCo[1]}`
        : activityAlias[bareOld];
    if (geoDest) {
      const destEn = wantEnForDestination(geoDest, toEn);
      return applyLocaleCookie(
        request,
        seoRedirect(request, withLocalePrefix(geoDest, destEn ? "en" : "ar"), {
          status: 301,
        }),
        destEn ? "en" : "ar",
      );
    }
    if (
      bareOld === "/apple-touch-icon.png" ||
      bareOld === "/apple-touch-icon-precomposed.png"
    ) {
      return seoRedirect(request, "/favicon.ico", { status: 301 });
    }
    if (
      bareOld === "/sitemap" ||
      bareOld === "/sitemap.html" ||
      bareOld === "/sitemap-index.xml"
    ) {
      return seoRedirect(request, "/sitemap.xml", { status: 301 });
    }
    if (bareOld === "/robots") {
      return seoRedirect(request, "/robots.txt", { status: 301 });
    }
    if (bareOld === "/favicon") {
      return seoRedirect(request, "/favicon.ico", { status: 301 });
    }
    if (bareOld === "/site.webmanifest" || bareOld === "/manifest.json") {
      return seoRedirect(request, "/manifest.webmanifest", { status: 301 });
    }
    if (bareOld === "/browserconfig.xml") {
      return seoRedirect(request, "/favicon.ico", { status: 301 });
    }
    if (rawBare !== bareOld) {
      const segment = bareOld.split("/").filter(Boolean)[0] || "";
      const single = bareOld === `/${segment}`;
      if (single && segment === "usa") {
        return applyLocaleCookie(
          request,
          seoRedirect(
            request,
            withLocalePrefix("/uk-company-formation", toEn ? "en" : "ar"),
            { status: 301 },
          ),
          toEn ? "en" : "ar",
        );
      }
      if (single && KNOWN_TOP_SEGMENTS.has(segment)) {
        const dest = `/${segment}`;
        const destEn = wantEnForDestination(dest, toEn);
        return applyLocaleCookie(
          request,
          seoRedirect(request, withLocalePrefix(dest, destEn ? "en" : "ar"), {
            status: 301,
          }),
          destEn ? "en" : "ar",
        );
      }
    }
    if (/^\/(wp-json|wp-admin|wp-content|wp-includes)(\/|$)/i.test(bareOld)) {
      return hardNotFound();
    }
  }

  // Dated WordPress-style guide URLs (with or without trailing slash) → one-hop
  // canonical. Must run BEFORE generic trailing-slash strip so we do not leave
  // GSC on a second hop still carrying ?language=.
  {
    const bareEarly = stripLocalePrefix(pathname);
    const datedGuide = bareEarly.match(
      /^\/guide\/\d{4}\/\d{1,2}\/\d{1,2}\/([^/]+)(?:\/feed)?\/?$/,
    );
    if (datedGuide) {
      const dest = resolveDatedGuideDest(datedGuide[1]);
      const lang = request.nextUrl.searchParams.get(LOCALE_QUERY);
      const prefRaw = request.cookies.get(LOCALE_PREF_COOKIE)?.value;
      const pref: SiteLocale | null =
        prefRaw === "en" || prefRaw === "ar" ? prefRaw : null;
      // Do not use IP→EN here — geo EN 302s get edge-cached and poison AR crawls.
      let toEn =
        Boolean(lang && parseLocale(lang) === "en") || pref === "en";
      if (pref === "ar") toEn = false;
      toEn = wantEnForDestination(dest, toEn);
      return applyLocaleCookie(
        request,
        seoRedirect(
          request,
          withLocalePrefix(dest, toEn ? "en" : "ar"),
          { status: 301 },
        ),
        toEn ? "en" : "ar",
      );
    }
  }

  // Near-duplicate / retired guide slugs → intent keepers (one hop).
  {
    const bareEarly = stripLocalePrefix(pathname).replace(/\/+$/, "") || "/";
    const collapsed = bareEarly.replace(/^(?:\/guide)+(?=\/|$)/i, (match) =>
      match.toLowerCase().split("/").filter(Boolean).length > 1 ? "/guide" : match,
    );
    const guideBare = collapsed;
    const collapsedChanged = collapsed !== bareEarly;
    const dest =
      guideCannibalizationDest(guideBare) ||
      (collapsedChanged ? guideBare : undefined);
    if (dest) {
      const lang = request.nextUrl.searchParams.get(LOCALE_QUERY);
      let toEn =
        Boolean(lang && parseLocale(lang) === "en") ||
        localeFromPathname(pathname) === "en";
      toEn = wantEnForDestination(dest, toEn);
      return applyLocaleCookie(
        request,
        seoRedirect(request, withLocalePrefix(dest, toEn ? "en" : "ar"), {
          status: 301,
        }),
        toEn ? "en" : "ar",
      );
    }
  }

  // WHMCS client area → dashboard in one hop (including the trailing slash).
  {
    const bareCa = stripLocalePrefix(pathname).replace(/\/+$/, "") || "/";
    if (bareCa === "/clientarea" || bareCa.startsWith("/clientarea/")) {
      const dest =
        (bareCa.replace(/^\/clientarea/, "/dashboard") || "/dashboard").replace(
          /\/+$/,
          "",
        ) || "/dashboard";
      const toEn = localeFromPathname(pathname) === "en";
      return applyLocaleCookie(
        request,
        seoRedirect(request, withLocalePrefix(dest, toEn ? "en" : "ar"), {
          status: 301,
        }),
        toEn ? "en" : "ar",
      );
    }
  }

  // Trailing slash → slashless (matches absolute canonicals). Keep `/` and
  // `/en` (locale root) as-is; `/en/` folds to `/en`.
  if (pathname.length > 1 && pathname.endsWith("/")) {
    const bareSlash = stripLocalePrefix(pathname).replace(/\/+$/, "") || "/";
    const qs = request.nextUrl.searchParams;
    // Soft WP hub queries: resolve ?p= to slug or strip junk in one hop.
    if (bareSlash === "/guide") {
      const softQs = GUIDE_SOFT_QUERY_KEYS.some((key) => qs.has(key));
      if (softQs) {
        const lang = qs.get(LOCALE_QUERY);
        const toEnBase =
          localeFromPathname(pathname) === "en" ||
          Boolean(lang && parseLocale(lang) === "en");
        const pid = (qs.get("p") || "").trim();
        const slug = pid ? GUIDE_POST_ID_SLUGS[pid] : undefined;
        let dest = "/guide";
        let toEn = toEnBase;
        if (slug) {
          dest = `/guide/${slug}`;
          toEn = wantEnForDestination(dest, toEnBase);
        }
        return applyLocaleCookie(
          request,
          seoRedirect(request, withLocalePrefix(dest, toEn ? "en" : "ar"), {
            status: 301,
          }),
          toEn ? "en" : "ar",
        );
      }
    }
    const slashless = pathname.replace(/\/+$/, "") || "/";
    const params = new URLSearchParams(request.nextUrl.searchParams);
    const hadLang = params.has(LOCALE_QUERY) || params.has("lang");
    const lang = params.get(LOCALE_QUERY) || params.get("lang");
    params.delete(LOCALE_QUERY);
    params.delete("lang");
    const search = params.toString() ? `?${params.toString()}` : "";
    if (hadLang && !isPrivateAppPath(slashless)) {
      const base = stripLocalePrefix(slashless).replace(/\/+$/, "") || "/";
      const toEn = parseLocale(lang) === "en";
      return applyLocaleCookie(
        request,
        seoRedirect(request, withLocalePrefix(base, toEn ? "en" : "ar"), {
          status: 301,
          search,
        }),
        toEn ? "en" : "ar",
        { rememberChoice: true },
      );
    }
    return seoRedirect(request, slashless, {
      status: 301,
      search: request.nextUrl.search,
    });
  }

  const bare = stripLocalePrefix(pathname);

  // Soft WP taxonomy / author / feed / archives / junk → guide hub (one hop).
  // `/guide/page/N` and `/guide/uk-guide(/page/N)` are handled in softTax below
  // (page N≠1 becomes `?page=N` on the hub).
  {
    const norm = bare.replace(/\/+$/, "") || "/";
    const softTax =
      /^\/guide\/(category|tag|author|type|attachment|embed|trackback|amp)(\/|$)/i.test(
        norm,
      ) ||
      /^\/guide\/feed(\/|$)/i.test(norm) ||
      /^\/guide\/comments\/feed(\/|$)/i.test(norm) ||
      /^\/guide\/date(\/|$)/i.test(norm) ||
      /^\/guide\/index\.php(\/|$)/i.test(norm) ||
      // Empty dated archives (no post slug): /guide/2026, /guide/2026/06, /guide/2026/06/20
      /^\/guide\/\d{4}(\/\d{1,2}(\/\d{1,2})?)?$/i.test(norm) ||
      // Legacy WP category hubs / pagination (404s in GSC referring URLs)
      /^\/guide\/uk-guide(\/page\/\d+)?$/i.test(norm) ||
      /^\/guide\/page\/\d+$/i.test(norm);

    // WP query soft-URLs on the hub: ?s= / ?p= / ?page_id= / ?post_type=
    const qs = request.nextUrl.searchParams;
    const softHubQuery =
      norm === "/guide" &&
      GUIDE_SOFT_QUERY_KEYS.some((key) => qs.has(key));

    if (softTax || softHubQuery) {
      const lang = request.nextUrl.searchParams.get(LOCALE_QUERY);
      const toEnBase =
        localeFromPathname(pathname) === "en" ||
        Boolean(lang && parseLocale(lang) === "en");

      // ?p={id} → published guide slug when known (one hop); else hub.
      const pid = (qs.get("p") || "").trim();
      const slug = pid ? GUIDE_POST_ID_SLUGS[pid] : undefined;
      let dest = "/guide";
      let search = "";
      let toEn = toEnBase;
      if (slug) {
        dest = `/guide/${slug}`;
        toEn = wantEnForDestination(dest, toEnBase);
      } else {
        // /guide/page/3 or /guide/uk-guide/page/3 → hub pagination query
        const pageMatch = norm.match(/\/page\/(\d+)$/i);
        if (pageMatch && pageMatch[1] !== "1") {
          search = `?page=${pageMatch[1]}`;
        }
      }

      return applyLocaleCookie(
        request,
        seoRedirect(request, withLocalePrefix(dest, toEn ? "en" : "ar"), {
          status: 301,
          search,
        }),
        toEn ? "en" : "ar",
      );
    }
  }

  // Retired store hub (no products / 404) → store index.
  {
    const normalized = bare.replace(/\/+$/, "") || "/";
    if (normalized === "/store/international-formation") {
      const lang = request.nextUrl.searchParams.get(LOCALE_QUERY);
      const toEn =
        localeFromPathname(pathname) === "en" ||
        Boolean(lang && parseLocale(lang) === "en");
      return applyLocaleCookie(
        request,
        seoRedirect(request, withLocalePrefix("/store", toEn ? "en" : "ar"), {
          status: 301,
        }),
        toEn ? "en" : "ar",
      );
    }
  }

  // Retired Cyprus & Lithuania public surfaces (services removed from site).
  {
    const retiredCyLt = new Set([
      "/cyprus",
      "/cyprus-residency",
      "/cyprus-pink-slip",
      "/services/cyprus",
      "/order/cyprus",
      "/lithuania-company-formation",
      "/lithuania-company-residence",
      "/lithuania-company-residence/apply",
      "/order/lithuania",
      "/lithuania",
      "/lithuania-full-package",
      "/lithuania-residence",
      "/guide/uk-ltd-vs-cyprus",
    ]);
    const normalized = bare.replace(/\/+$/, "") || "/";
    if (retiredCyLt.has(normalized)) {
      // One hop: honor path / ?language= / pref / geo so EN visitors are not
      // bounced again by the geo block on /uk-company-formation.
      const lang = request.nextUrl.searchParams.get(LOCALE_QUERY);
      const prefRaw = request.cookies.get(LOCALE_PREF_COOKIE)?.value;
      const pref: SiteLocale | null =
        prefRaw === "en" || prefRaw === "ar" ? prefRaw : null;
      const loc: SiteLocale =
        localeFromPathname(pathname) === "en" ||
        Boolean(lang && parseLocale(lang) === "en")
          ? "en"
          : pref === "en"
            ? "en"
            : "ar";
      return applyLocaleCookie(
        request,
        seoRedirect(request, withLocalePrefix("/uk-company-formation", loc), {
          status: 301,
        }),
        loc,
      );
    }
  }

  // Unknown FAQ category → hard 404 (Next notFound() can soft-200 under rewrite).
  {
    const faqMatch = bare.match(/^\/faq\/([^/]+)\/?$/);
    if (faqMatch && !FAQ_CATEGORY_ID_SET.has(faqMatch[1])) {
      return hardNotFound();
    }
  }

  // Crawler discovery files: never set locale cookies / RSC vary headers noise.
  // Bing Webmaster robots "update" often fails when Set-Cookie is present.
  // /en/llms.txt must rewrite to /llms.txt (same curated body, AR+EN identity lines).
  if (
    bare === "/robots.txt" ||
    bare === "/ads.txt" ||
    bare === "/sitemap.xml" ||
    bare.startsWith("/sitemaps/") ||
    bare === "/llms.txt" ||
    bare === "/llms-full.txt" ||
    bare === "/.well-known/llms.txt" ||
    bare === "/.well-known/api-catalog" ||
    bare === "/eteform-indexnow-2026.txt" ||
    bare === "/manifest.webmanifest" ||
    bare === "/favicon.ico" ||
    bare === "/favicon.svg"
  ) {
    if (
      (bare === "/llms.txt" || bare === "/llms-full.txt") &&
      pathname.startsWith("/en/")
    ) {
      return NextResponse.rewrite(localRewriteUrl(request, bare));
    }
    return NextResponse.next();
  }

  // Legacy /store?product= deep-links → real destination (hreflang-safe).
  // Kept in middleware so /store HTML can stay cacheable (no searchParams).
  if (bare === "/store") {
    const product = (request.nextUrl.searchParams.get("product") || "").trim();
    if (product) {
      const loc = localeFromPathname(pathname) === "en" ? "en" : "ar";
      let dest = resolvePackageCheckoutPath(product);
      if (!dest && isFormationPackageSlug(product)) {
        dest = `/order?package=${encodeURIComponent(product)}`;
      }
      if (!dest) dest = "/store";
      const [pathOnly, qs = ""] = dest.split("?");
      return applyLocaleCookie(
        request,
        seoRedirect(request, withLocalePrefix(pathOnly || "/store", loc), {
          status: 301,
          search: qs ? `?${qs}` : "",
        }),
        loc,
      );
    }
  }

  // Hard HTTP 404 for junk/unknown paths (avoids Next soft-404 status 200).
  // Skip extension check for legacy .php/.html we still redirect below.
  // Retired hubs must redirect BEFORE the unknown-slug hard 404.
  if (bare === "/offshore" || bare === "/offshore-companies") {
    const loc = localeFromPathname(pathname) === "en" ? "en" : "ar";
    return seoRedirect(
      request,
      withLocalePrefix("/uk-company-formation", loc),
      { status: 301 },
    );
  }
  // Legacy /programs still appears in GSC (16m) as a soft 404 — fold into packages.
  // Must run before KNOWN_TOP_SEGMENTS hard 404 (programs is not a live page).
  if (bare === "/programs" || bare === "/programme" || bare === "/programmes") {
    const loc = localeFromPathname(pathname) === "en" ? "en" : "ar";
    return seoRedirect(
      request,
      withLocalePrefix("/packages", loc),
      { status: 301 },
    );
  }
  const isLegacyFile =
    /\.(php|html)$/i.test(bare) ||
    bare === "/clientarea.php" ||
    bare.startsWith("/clientarea.php");
  if (
    KNOWN_FILE_PATHS.has(bare) ||
    bare.startsWith("/.well-known/") ||
    bare.startsWith("/app/")
  ) {
    // fall through — real routes / static (including Android APK downloads)
  } else if (
    !isLegacyFile &&
    // Admin/dashboard/API dynamic segments may contain emails (foo@bar.com)
    // or other dotted values — never treat those as static file probes.
    !bare.startsWith("/admin/") &&
    !bare.startsWith("/dashboard/") &&
    !bare.startsWith("/api/") &&
    !bare.startsWith("/internal/") &&
    !bare.includes("@") &&
    /\.[a-z0-9]{1,8}$/i.test(bare)
  ) {
    // File-like path that is not a known public file
    return hardNotFound();
  } else if (!isLegacyFile) {
    const segment = bare.split("/").filter(Boolean)[0] || "";
    // Unknown single-segment marketing slug → hard 404 (same as dynamicParams=false intent)
    if (
      segment &&
      bare === `/${segment}` &&
      !KNOWN_TOP_SEGMENTS.has(segment)
    ) {
      return hardNotFound();
    }
  }

  // service.php / service.html / activity.* — one-hop 308 (hyphenate slug; no chain)
  const phpKindMatch = bare.match(/^\/(service|activity)\.(php|html)$/i);
  if (phpKindMatch) {
    const kind = phpKindMatch[1].toLowerCase();
    const slug = request.nextUrl.searchParams.get("slug");
    const lang = request.nextUrl.searchParams.get(LOCALE_QUERY);
    const toEn = Boolean(lang && parseLocale(lang) === "en");
    const dest = slug
      ? `/${kind}/${slug.replace(/_/g, "-")}`
      : kind === "service"
        ? "/services/uk"
        : "/packages";
    return applyLocaleCookie(
      request,
      seoRedirect(request, withLocalePrefix(dest, toEn ? "en" : "ar"), {
        status: 308,
      }),
      toEn ? "en" : "ar",
    );
  }

  // Strip leftover ?slug= on canonical /service|/activity paths.
  if (
    (bare.startsWith("/service/") || bare.startsWith("/activity/")) &&
    request.nextUrl.searchParams.has("slug")
  ) {
    const params = new URLSearchParams(request.nextUrl.searchParams);
    params.delete("slug");
    const q = params.toString();
    return seoRedirect(request, pathname, {
      status: 308,
      search: q ? `?${q}` : "",
    });
  }

  // Legacy .html landing pages still indexed → strip extension (one hop + locale)
  if (bare === "/cyprus.html") {
    const lang = request.nextUrl.searchParams.get(LOCALE_QUERY);
    const toEn = Boolean(lang && parseLocale(lang) === "en");
    return applyLocaleCookie(
      request,
      seoRedirect(
        request,
        withLocalePrefix("/uk-company-formation", toEn ? "en" : "ar"),
        { status: 301 },
      ),
      toEn ? "en" : "ar",
    );
  }
  if (bare.endsWith(".html")) {
    if (bare === "/readme.html") return hardNotFound();
    const htmlAlias: Record<string, string> = {
      "/index.html": "/",
      "/default.html": "/",
      "/home.html": "/",
      "/blog.html": "/guide",
      "/amazon-seller-uk.html": "/guide/uk-company-for-amazon-seller-guide-2026",
      // Final banking keeper (not the thin open-uk-bank slug that itself 301s).
      "/uk-bank-account-arabs.html":
        "/guide/open-wise-revolut-business-uk-guide-2026",
      "/cyprus-pink-slip.html": "/uk-company-formation",
      "/cyprus-residency.html": "/uk-company-formation",
      "/cyprus.html": "/uk-company-formation",
      "/uk-company-formation.html": "/uk-company-formation",
      // Final destinations only — avoid /services.html → /services → /services/uk chains.
      "/services.html": "/services/uk",
      "/pricing.html": "/packages",
      "/packages.html": "/packages",
      // Soft country landings still seen with trailing junk in GSC crawls
      "/palestine.html": "/palestine",
      "/sudan.html": "/countries",
      "/syria.html": "/countries",
      "/yemen.html": "/countries",
      "/tunisia.html": "/tunisia",
      "/libya.html": "/countries",
      "/iraq.html": "/iraq",
      "/algeria.html": "/algeria",
    };
    const dest = htmlAlias[bare] || bare.replace(/\.html$/i, "") || "/";
    const lang = request.nextUrl.searchParams.get(LOCALE_QUERY);
    const prefRaw = request.cookies.get(LOCALE_PREF_COOKIE)?.value;
    const pref: SiteLocale | null =
      prefRaw === "en" || prefRaw === "ar" ? prefRaw : null;
    let toEn =
      localeFromPathname(pathname) === "en" ||
      Boolean(lang && parseLocale(lang) === "en") ||
      pref === "en";
    if (pref === "ar") toEn = false;
    toEn = wantEnForDestination(dest, toEn);
    return applyLocaleCookie(
      request,
      seoRedirect(request, withLocalePrefix(dest, toEn ? "en" : "ar"), {
        status: 301,
      }),
      toEn ? "en" : "ar",
    );
  }

  // Legacy WHMCS .php pages with query parameters
  // clientarea.php?action=services → /dashboard/orders, etc.
  if (bare === "/clientarea.php" || bare.startsWith("/clientarea.php?")) {
    const action = request.nextUrl.searchParams.get("action");
    const actionMap: Record<string, string> = {
      services: "/dashboard/orders",
      invoices: "/dashboard/orders",
      details: "/dashboard/profile",
      emails: "/dashboard/notifications",
      contacts: "/dashboard/team",
      credits: "/dashboard/wallet",
      masscancel: "/dashboard/subscriptions",
      addfunds: "/dashboard/wallet",
    };
    const dest = actionMap[action || ""] || "/dashboard";
    return seoRedirect(
      request,
      withLocalePrefix(
        dest,
        localeFromPathname(pathname) === "en" ? "en" : "ar",
      ),
      { status: 308 },
    );
  }

  // UK-only product focus: fold legacy hubs into /services/uk (jurisdiction subpaths stay live).
  {
    // One hop to the final locale — include ?language=english so we never
    // bounce /pricing?language=english → /packages?language=english → /en/packages.
    const localeHint =
      localeFromPathname(pathname) === "en" ||
      (langParam && parseLocale(langParam) === "en")
        ? "en"
        : "ar";

    // Legacy visa service pages — public visa offers retired; keep redirects.
    if (bare === "/uk-visas" || bare === "/visa-medical") {
      return seoRedirect(
        request,
        withLocalePrefix("/uk-company-formation", localeHint),
        { status: 308 },
      );
    }

    // Legacy legalisation aliases → dedicated checkout page
    if (
      bare === "/apostille" ||
      bare === "/legalisation" ||
      bare === "/consular-legalisation"
    ) {
      return seoRedirect(
        request,
        withLocalePrefix("/document-legalisation", localeHint),
        { status: 308 },
      );
    }

    if (
      bare === "/lithuania" ||
      bare === "/lithuania-full-package" ||
      bare === "/lithuania-residence"
    ) {
      return seoRedirect(
        request,
        withLocalePrefix("/uk-company-formation", localeHint),
        { status: 308 },
      );
    }

    const retiredFormationPath = bare.toLowerCase();
    // Non-UK formation services are retired from the public site — UK Ltd only.
    if (
      retiredFormationPath === "/usa" ||
      retiredFormationPath.startsWith("/usa/") ||
      retiredFormationPath === "/order/usa" ||
      retiredFormationPath === "/services/usa" ||
      retiredFormationPath === "/compare-uk-uae-usa" ||
      retiredFormationPath === "/uk-vs-us-llc" ||
      retiredFormationPath === "/saudi-company-formation" ||
      retiredFormationPath.startsWith("/saudi-company-formation/") ||
      retiredFormationPath === "/uae-company-formation" ||
      retiredFormationPath.startsWith("/uae-company-formation/") ||
      retiredFormationPath === "/order/uae" ||
      retiredFormationPath === "/us-company-formation" ||
      retiredFormationPath.startsWith("/us-company-formation/")
    ) {
      return seoRedirect(
        request,
        withLocalePrefix("/uk-company-formation", localeHint),
        { status: 301 },
      );
    }

    if (
      bare === "/international-services" ||
      bare === "/services" ||
      bare === "/crypto-fintech-licenses"
    ) {
      return seoRedirect(
        request,
        withLocalePrefix("/services/uk", localeHint),
        { status: 301 },
      );
    }

    // Libya, Syria, Yemen and Sudan are not offered as public formation pages.
    if (
      bare === "/libya" ||
      bare === "/syria" ||
      bare === "/yemen" ||
      bare === "/sudan"
    ) {
      return seoRedirect(
        request,
        withLocalePrefix("/countries", localeHint),
        { status: 301 },
      );
    }

    // Non-UK jurisdiction hubs retired (UK-only public offer). Origin-market
    // slugs fold into /{country} GEO pages; everything else → UK formation.
    {
      const svcMatch = bare.match(/^\/services\/([^/]+)\/?$/);
      const svcSlug = svcMatch?.[1];
      if (svcSlug && svcSlug !== "uk") {
        const originGeo = new Set([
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
        ]);
        const dest = originGeo.has(svcSlug)
          ? `/${svcSlug}`
          : "/uk-company-formation";
        return seoRedirect(
          request,
          withLocalePrefix(dest, localeHint),
          { status: 301 },
        );
      }
    }

    // Retired offshore hub handled earlier (before unknown-slug hard 404).

    // Non-resident process clone → formation owner (orientation stays on /uk-ltd-for-arabs)
    if (bare === "/uk-company-formation-non-residents") {
      return seoRedirect(
        request,
        withLocalePrefix("/uk-company-formation", localeHint),
        { status: 301 },
      );
    }

    // Unified packages hub (pricing → packages; /activities is a live index)
    if (bare === "/pricing") {
      return seoRedirect(
        request,
        withLocalePrefix("/packages", localeHint),
        { status: 301 },
      );
    }
    if (
      bare === "/compare-uk-packages" ||
      bare === "/compare-activity-packages" ||
      bare === "/compare-packages-vs-activities" ||
      bare === "/compare-packages"
    ) {
      return seoRedirect(
        request,
        withLocalePrefix("/packages", localeHint),
        { status: 301 },
      );
    }
  }

  // /service/foo_bar → /service/foo-bar (Ahrefs: underscores in URL)
  {
    const serviceAliases: Record<string, string> = {
      vat: "/service/vat-registration",
      dissolution: "/guide/uk-dissolution-vs-liquidation-2026",
      "company-secretary": "/guide/is-company-secretary-mandatory-uk-2026",
      "utr-hmrc": "/service/corporation-tax",
      "self-assessment": "/annual-compliance",
      "pre-submission-review": "/uk-company-formation",
      "parcel-forwarding": "/service/virtual-office",
      "identity-verification": "/identity-verification",
      // Duplicate-intent pairs (SEO #6): the marketing URL is the single winner.
      "acsp-identity-verification": "/identity-verification",
      "express-identity-verification": "/identity-verification",
      // Non-biometric service retired 11 Dec 2026 (D-2026-12-11-05): 301, row kept inactive, never deleted.
      "non-biometric-passport-verification": "/identity-verification",
      "uk-trademark-application": "/uk-trademark-application",
      // Phase 1: IN01 filing SKU → packages money page.
      formation: "/packages",
      "formation-ltd": "/packages",
      "formation-guarantee": "/uk-company-formation",
      "formation-dormant": "/service/dormant-accounts",
      "change-name": "/guide/how-to-change-uk-company-name-2026",
      "change-details": "/service/confirmation-statement",
      "uk-starter": "/packages",
      "uk-founder": "/packages",
      // D-2026-12-11-07: Premium retired (row kept inactive, never deleted) → packages page.
      "uk-premium": "/packages",
      "mail-forwarding": "/service/virtual-office",
      "call-answering": "/service/virtual-numbers",
      "annual-accounts": "/annual-compliance",
      "bank-account": "/service/bank-referral",
      bank: "/service/bank-referral",
      stripe: "/stripe-path",
      wise: "/business-banking",
      "director-service-address": "/service/director-address",
      nominee: "/guide/uk-nominee-director-shareholder-privacy-2026",
    };
    const svcMatch = bare.match(/^\/service\/([^/]+)\/?$/);
    if (svcMatch) {
      const slug = svcMatch[1].toLowerCase();
      const normalized = slug.replace(/-/g, "_").toLowerCase();
      const usaServiceIds = new Set([
        "ein_filing_intl",
        "boi_fincen_filing_intl",
        "delaware_llc_intl",
        "wyoming_llc_intl",
        "california_llc_intl",
        "washington_dc_llc_intl",
        "us_bank_account_intl",
      ]);
      if (
        usaServiceIds.has(normalized) ||
        normalized.startsWith("usa_") ||
        slug.toLowerCase().startsWith("usa-")
      ) {
        return seoRedirect(
          request,
          withLocalePrefix(
            "/uk-company-formation",
            localeFromPathname(pathname) === "en" ? "en" : "ar",
          ),
          { status: 301 },
        );
      }
      const alias = serviceAliases[slug];
      if (alias) {
        const toEn = wantEnForDestination(
          alias,
          localeFromPathname(pathname) === "en",
        );
        return applyLocaleCookie(
          request,
          seoRedirect(request, withLocalePrefix(alias, toEn ? "en" : "ar"), {
            status: 301,
          }),
          toEn ? "en" : "ar",
        );
      }
      if (slug.includes("_")) {
        return seoRedirect(
          request,
          withLocalePrefix(
            `/service/${slug.replace(/_/g, "-")}`,
            localeFromPathname(pathname) === "en" ? "en" : "ar",
          ),
          { status: 308 },
        );
      }
    }
  }

  // /services/{service-slug} → /service/{slug} (plural typo; hyphenated catalog slugs only)
  {
    const svcPlural = bare.match(/^\/services\/([^/]+)\/?$/);
    if (svcPlural && svcPlural[1].includes("-")) {
      const slug = svcPlural[1].replace(/_/g, "-");
      return seoRedirect(
        request,
        withLocalePrefix(
          `/service/${slug}`,
          localeFromPathname(pathname) === "en" ? "en" : "ar",
        ),
        { status: 308 },
      );
    }
  }

  // Glossary aliases → canonical term slugs
  {
    const glossaryAliases: Record<string, string> = {
      "confirmation-statement": "confirmation-statement-cs01",
      "limited-company": "uk-ltd",
    };
    const gMatch = bare.match(/^\/glossary\/([^/]+)\/?$/);
    if (gMatch && glossaryAliases[gMatch[1]]) {
      return seoRedirect(
        request,
        withLocalePrefix(
          `/glossary/${glossaryAliases[gMatch[1]]}`,
          localeFromPathname(pathname) === "en" ? "en" : "ar",
        ),
        { status: 308 },
      );
    }
  }

  // /order/service is only valid with a ?number= company reference. Redirect the
  // bare page at the edge (real 308) — the page's render-time redirect() would
  // otherwise emit a <meta refresh>, which crawlers flag as a soft redirect.
  if (bare === "/order/service" && !request.nextUrl.searchParams.get("number")) {
    return seoRedirect(
      request,
      withLocalePrefix(
        "/company-check",
        localeFromPathname(pathname) === "en" ? "en" : "ar",
      ),
      { status: 308 },
    );
  }

  // cart.php?a=add → /order
  if (bare === "/cart.php") {
    return seoRedirect(
      request,
      withLocalePrefix(
        "/order",
        localeFromPathname(pathname) === "en" ? "en" : "ar",
      ),
      { status: 308 },
    );
  }

  // Remaining legacy *.php landings still in GSC → one-hop to slashless path
  // (kept in middleware, NOT next.config — config redirects run first and emit Refresh).
  if (/\.php$/i.test(bare)) {
    const phpAliases: Record<string, string> = {
      "/index.php": "/",
      "/guide/index.php": "/guide",
      "/packages.php": "/packages",
      "/services.php": "/services/uk",
      "/pricing.php": "/packages",
      "/activities.php": "/activities",
      "/submitticket.php": "/dashboard",
      "/viewticket.php": "/dashboard",
      "/viewinvoice.php": "/dashboard/orders",
      "/dologin.php": "/login",
      "/knowledgebase.php": "/guide",
      "/announcements.php": "/guide",
      "/downloads.php": "/",
      "/serverstatus.php": "/",
      "/affiliates.php": "/",
      "/lookup.php": "/",
      "/admin.php": "/admin",
      "/about.php": "/about",
      "/contact.php": "/contact",
      "/contact-us.php": "/contact",
      "/home.php": "/",
      "/faq.php": "/faq",
      "/store/privacy.php": "/privacy",
      "/privacy.php": "/privacy",
      "/bahrain.php": "/bahrain",
      "/egypt.php": "/egypt",
      "/uae.php": "/uae",
      "/saudi.php": "/saudi",
      "/kuwait.php": "/kuwait",
      "/qatar.php": "/qatar",
      "/oman.php": "/oman",
      "/jordan.php": "/jordan",
      "/lebanon.php": "/lebanon",
      "/morocco.php": "/morocco",
      "/algeria.php": "/algeria",
      "/tunisia.php": "/tunisia",
      "/iraq.php": "/iraq",
      "/libya.php": "/countries",
      "/palestine.php": "/palestine",
      "/sudan.php": "/countries",
      "/syria.php": "/countries",
      "/yemen.php": "/countries",
      // Retired Cyprus/Lithuania — one hop to formation (never via soft landing).
      "/cyprus.php": "/uk-company-formation",
      "/cyprus-pink-slip.php": "/uk-company-formation",
      "/cyprus-residency.php": "/uk-company-formation",
      "/lithuania.php": "/uk-company-formation",
      "/uk-visas.php": "/uk-company-formation",
      "/visa-medical.php": "/uk-company-formation",
      "/certified-translation.php": "/certified-translation",
      "/cart.php": "/order",
    };
    const dest = phpAliases[bare.toLowerCase()] || bare.replace(/\.php$/i, "") || "/";
    const seg = dest.replace(/^\//, "").split("/")[0] || "";
    // Unknown scanner *.php → hard 404 (do not invent soft landings).
    if (
      dest === "/" ||
      dest.startsWith("/dashboard") ||
      dest.startsWith("/admin") ||
      dest.startsWith("/login") ||
      dest.startsWith("/order") ||
      KNOWN_TOP_SEGMENTS.has(seg)
    ) {
      const lang = request.nextUrl.searchParams.get(LOCALE_QUERY);
      const toEn = Boolean(lang && parseLocale(lang) === "en");
      const skipLocalePrefix =
        dest.startsWith("/dashboard") ||
        dest.startsWith("/admin") ||
        dest.startsWith("/login") ||
        dest.startsWith("/order");
      return applyLocaleCookie(
        request,
        seoRedirect(
          request,
          skipLocalePrefix
            ? dest
            : withLocalePrefix(dest, toEn ? "en" : "ar"),
          { status: 301 },
        ),
        toEn ? "en" : "ar",
      );
    }
    return hardNotFound();
  }

  // `?lang=` / `?language=` are SEO locale switches for public HTML only.
  // APIs (and other private app paths) use `lang` for response copy — never
  // 301 them, and never drop `q` / other query params (broke CH name-check).
  // Aliases: language=arabic|english → clean /path or /en/path (crawl-budget).
  const barePath = stripLocalePrefix(pathname);
  const isOrderPath = barePath === "/order" || barePath.startsWith("/order/");
  if (langParam && (!isPrivateAppPath(pathname) || isOrderPath)) {
    const params = new URLSearchParams(request.nextUrl.searchParams);
    params.delete(LOCALE_QUERY);
    params.delete("lang");
    const search = params.toString() ? `?${params.toString()}` : "";
    const requested = langParam.toLowerCase();
    if (isSiteUiLang(requested) && getShellCopy(requested)) {
      const base = stripLocalePrefix(pathname);
      const response = applyLocaleCookie(
        request,
        seoRedirect(request, withLocalePrefix(base, "en"), {
          status: 302,
          search,
        }),
        "en",
        { rememberChoice: true },
      );
      response.cookies.set(UI_LANG_COOKIE, requested, localeCookieOptions());
      return response;
    }
    const localeAlias = normalizeLanguageQuery(langParam);
    if (localeAlias) {
      const base = stripLocalePrefix(pathname);
      const response = applyLocaleCookie(
        request,
        seoRedirect(request, withLocalePrefix(base, localeAlias), {
          status: 301,
          search,
        }),
        localeAlias,
        { rememberChoice: true },
      );
      response.cookies.set(UI_LANG_COOKIE, localeAlias, localeCookieOptions());
      return response;
    }
  }

  const pathLocale = localeFromPathname(pathname);

  // Locale policy (Samy, 9 Nov 2026): the first language is chosen by IP
  // country, a manual choice always overrides it, English is the fallback.
  // - A URL is already explicit about its locale (bare = Arabic, /en = English),
  //   so it serves 200 in that locale whenever the visitor has any locale cookie
  //   (eteform_locale / eteform_locale_pref) or an Accept-Language for it.
  // - Never redirect bots, never redirect when Accept-Language prefers Arabic,
  //   never redirect when a locale cookie is already set (returning visitor or
  //   explicit choice).
  // - The IP-country suggestion only applies on a cookieless first visit, and it
  //   never writes the explicit-choice cookie (eteform_locale_pref).
  // Include HEAD so probes / `curl -I` match browser GET behaviour.
  // Skip when `x-eteform-locale` is already set — EN routes rewrite to the bare
  // path and middleware re-enters. Skip `/guide/*` (page-level locale guard).
  {
    const bareForGeo = stripLocalePrefix(pathname) || "/";
    const isGuidePath = /^\/guide(\/|$)/.test(bareForGeo);
    const ua = request.headers.get("user-agent");
    const isGetLike = request.method === "GET" || request.method === "HEAD";
    const noLocaleHeader = !request.headers.get(LOCALE_HEADER);
    const prefRaw = request.cookies.get(LOCALE_PREF_COOKIE)?.value;
    const pref: SiteLocale | null =
      prefRaw === "en" || prefRaw === "ar" ? prefRaw : null;
    const cookieRaw = request.cookies.get(LOCALE_COOKIE)?.value;
    const cookieLocale: SiteLocale | null =
      cookieRaw === "en" || cookieRaw === "ar" ? cookieRaw : null;
    const acceptLocale = preferredAcceptLanguageLocale(
      request.headers.get("accept-language"),
    );

    // /order is the Arabic order page. English visitors go to /en/order and
    // their English cookie is never overwritten with eteform_locale=ar.
    if (
      isGetLike &&
      noLocaleHeader &&
      pathLocale === "ar" &&
      bareForGeo === "/order" &&
      !isLikelyCrawlerUa(ua)
    ) {
      const wanted: SiteLocale | null = pref ?? cookieLocale ?? acceptLocale;
      if (wanted === "en") {
        return seoRedirect(request, "/en/order", {
          status: 302,
          search: request.nextUrl.search || "",
        });
      }
    }

    if (
      isGetLike &&
      noLocaleHeader &&
      !isPrivateAppPath(pathname) &&
      !isGuidePath &&
      !isLikelyCrawlerUa(ua) &&
      !pref &&
      !cookieLocale &&
      acceptLocale !== "ar" &&
      acceptLocale !== pathLocale
    ) {
      const countryCode = countryCodeFromHeaders(request.headers);
      const geoLocale = GEO_COUNTRY_ROUTING_ENABLED
        ? localeFromCountryCode(countryCode)
        : null;
      if (geoLocale && geoLocale !== pathLocale) {
        const search = request.nextUrl.search || "";
        return applyAutoUiLang(
          request,
          applyLocaleCookie(
            request,
            seoRedirect(request, withLocalePrefix(bareForGeo, geoLocale), {
              status: 302,
              search,
            }),
            geoLocale,
          ),
        );
      }
    }
  }

  const locale =
    pathLocale === "en" || request.headers.get(LOCALE_HEADER) === "en"
      ? "en"
      : "ar";

  // Auth gates (admin / dashboard) — run on bare paths after EN rewrite target
  const authPath = stripLocalePrefix(pathname);
  if (
    authPath.startsWith("/admin") &&
    authPath !== "/admin/login" &&
    !authPath.startsWith("/admin/login")
  ) {
    // TEMP: ADMIN_AUTH_BYPASS=true skips staff cookie check (server guards also bypass).
    if (process.env.ADMIN_AUTH_BYPASS !== "true") {
      const token = await getToken({
        req: request,
        secret: process.env.AUTH_SECRET,
        secureCookie: true,
      });
      const role = String(token?.role || "");
      if (!token || !STAFF.has(role)) {
        return seoRedirect(request, "/admin/login", { status: 302 });
      }
    }
  }

  if (authPath.startsWith("/dashboard")) {
    const token = await getToken({
      req: request,
      secret: process.env.AUTH_SECRET,
      secureCookie: true,
    });
    if (!token) {
      return seoRedirect(
        request,
        withLocalePrefix("/login", locale),
        {
          status: 302,
          search: `?callbackUrl=${encodeURIComponent(authPath)}`,
        },
      );
    }
    if (String(token.role || "") === "PARTNER") {
      return seoRedirect(request, "/partner-desk", { status: 302 });
    }
  }

  if (authPath.startsWith("/partner-desk")) {
    const token = await getToken({
      req: request,
      secret: process.env.AUTH_SECRET,
      secureCookie: true,
    });
    if (!token) {
      return seoRedirect(
        request,
        withLocalePrefix("/partners/login", locale),
        {
          status: 302,
          search: `?callbackUrl=${encodeURIComponent(authPath)}`,
        },
      );
    }
    if (String(token.role || "") !== "PARTNER") {
      return seoRedirect(
        request,
        withLocalePrefix("/partners/login", locale),
        {
          status: 302,
          search: "?error=client",
        },
      );
    }
  }

  // Careers HR / staff desks use dedicated cookies (not NextAuth).
  if (
    authPath.startsWith("/hr-desk") &&
    !authPath.startsWith("/hr-desk/login")
  ) {
    if (!request.cookies.get("eteform_hr_session")?.value) {
      return seoRedirect(request, "/hr-desk/login", { status: 302 });
    }
  }
  if (
    authPath.startsWith("/staff-desk") &&
    !authPath.startsWith("/staff-desk/login")
  ) {
    if (!request.cookies.get("eteform_staff_session")?.value) {
      return seoRedirect(request, "/staff-desk/login", { status: 302 });
    }
  }

  // Public site, client dashboard, and admin all use the light brand palette.
  const uiTheme = "light";
  const requestHeaders = withLocaleRequestHeaders(request, locale, uiTheme);

  if (pathLocale === "en") {
    const barePath = stripLocalePrefix(pathname);
    const guideMatch = barePath.match(/^\/guide\/([^/]+)\/?$/);
    if (guideMatch && isArOnlyGuideSlug(decodeURIComponent(guideMatch[1]))) {
      const arSlug = decodeURIComponent(guideMatch[1]);
      const enRoute = existingEnRouteForArOnlyGuide(arSlug);
      if (enRoute) {
        return applyLocaleCookie(
          request,
          seoRedirect(request, withLocalePrefix(enRoute, "en"), {
            status: 301,
          }),
          "en",
        );
      }
      return applyLocaleCookie(
        request,
        seoRedirect(request, `/guide/${encodeURIComponent(arSlug)}`, {
          status: 308,
        }),
        "ar",
      );
    }
    const rewriteUrl = localRewriteUrl(request, barePath);
    const response = NextResponse.rewrite(rewriteUrl, {
      request: { headers: requestHeaders },
    });
    return applyAutoUiLang(request, applyLocaleCookie(request, response, "en"));
  }

  // EN-only guide under bare (AR) path → 308 to /en/guide/...
  // Skip when LOCALE_HEADER is set: EN routes rewrite to the bare path and
  // middleware re-enters; without this, EN-only would 308-loop back to `/en`.
  {
    const guideMatch = bare.match(/^\/guide\/([^/]+)\/?$/);
    if (
      guideMatch &&
      isEnOnlyGuideSlug(guideMatch[1]) &&
      !request.headers.get(LOCALE_HEADER)
    ) {
      return applyLocaleCookie(
        request,
        seoRedirect(request, `/en/guide/${guideMatch[1]}`, { status: 308 }),
        "en",
      );
    }
  }

  if (locale === "en") {
    const response = NextResponse.next({
      request: { headers: requestHeaders },
    });
    return applyAutoUiLang(request, applyLocaleCookie(request, response, "en"));
  }

  const response = NextResponse.next({
    request: { headers: requestHeaders },
  });
  return applyAutoUiLang(request, applyLocaleCookie(request, response, "ar"));
}

export const config = {
  matcher: [
    /*
     * Run on all paths except Next internals and common static asset
     * extensions. Include .txt/.html so we can hard-404 junk crawler URLs
     * (ai.txt, humans.txt, etc.) instead of soft-404 via [slug].
     * Media extensions must stay excluded — the spokesperson ad's webm/mp4/vtt
     * live in /public and would otherwise be hard-404'd as junk URLs.
     */
    "/((?!_next/static|_next/image|.*\\.(?:ico|png|jpg|jpeg|gif|webp|svg|woff2?|ttf|eot|css|js|map|avif|webm|mp4|vtt|apk)$).*)",
  ],
};
