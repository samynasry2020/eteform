import { pilotHeadScript } from "@/lib/i18n-ui/head";
import type { Metadata, Viewport } from "next";
import { Cairo, Inter } from "next/font/google";
import { headers } from "next/headers";
import { siteConfig, absoluteUrl } from "@/lib/site";
import { LOCALE_HEADER, THEME_HEADER, type SiteLocale } from "@/lib/locale";
import { UI_LANG_HEADER, siteUiLanguage } from "@/lib/ui-lang";
import { seoLangTag } from "@/lib/seo-lang-tag";
import {
  JsonLdScript,
  organizationJsonLd,
  websiteJsonLd,
} from "@/components/seo/json-ld";
import { DeferredGtm } from "@/components/seo/deferred-gtm";
import { DeferredMetaSdk } from "@/components/seo/deferred-meta-sdk";
import { DeferredClarity } from "@/components/seo/deferred-clarity";
import { GaPageview } from "@/components/seo/ga-pageview";
import { MetaPageview } from "@/components/seo/meta-pageview";
import { HomeHeroPreload } from "@/components/seo/home-hero-preload";
import { DeferredCSS } from "@/components/site/deferred-css";
import "./globals.css";

/** Single viewport tag via Next metadata API (do not also hardcode <meta name="viewport">). */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

// GA4: async gtag/js in <head> (Google snippet) — deferred inject dropped hits in Realtime.
// Live stream: G-TZV3C1VDXR (supersedes G-TYR9VE7CY6 / G-5Q28JB6QBV).
// Second Google tag (Buffaway stream) removed 26 Nov 2026 per owner approval; only G-TZV3C1VDXR loads natively.
const GA4_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || "G-TZV3C1VDXR";
const CLARITY_PROJECT_ID = process.env.NEXT_PUBLIC_CLARITY_ID?.trim() || "";
// Consent Mode region defaults gate EEA/UK; do not hard-disable Ads signals for EG/SA/AE.
// send_page_view:false — GaPageview owns SPA + first hit (gtag event + MP fallback).
// Do not set anonymize_ip (GA4 already anonymizes; the flag was redundant and
// correlated with empty city in our reports). Keep Google signals for richer geo/demo.
const GTAG_COOKIE_OPTS =
  "{send_page_view:false,cookie_domain:'eteform.com',cookie_flags:'SameSite=Lax;Secure',allow_google_signals:true,allow_ad_personalization_signals:true}";
/** Native GA4 always — keep the GA4 tag **paused** inside GTM-WN78CVSG to avoid doubles. */
const GA4_NATIVE_CONFIG = `gtag('config',${JSON.stringify(GA4_MEASUREMENT_ID)},${GTAG_COOKIE_OPTS});`;
const GA4_GTAG_SRC = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA4_MEASUREMENT_ID)}`;
const CLARITY_GUARD_INLINE = CLARITY_PROJECT_ID
  ? `(function(){try{var a=${JSON.stringify(CLARITY_PROJECT_ID)};window.clarity=window.clarity||function(){(window.clarity.q=window.clarity.q||[]).push(arguments)};window.clarity('consentv2',{ad_Storage:'denied',analytics_Storage:'denied'});function b(n){if(!n||n.tagName!=='SCRIPT')return false;var s=n.src||'';if(!/clarity\\.ms\\/tag\\//i.test(s))return false;return n.getAttribute('data-eteform-clarity')!==a}var ac=Node.prototype.appendChild;Node.prototype.appendChild=function(n){if(b(n))return n;return ac.call(this,n)};var ib=Node.prototype.insertBefore;Node.prototype.insertBefore=function(n,r){if(b(n))return n;return ib.call(this,n,r)};var ap=Element.prototype.append;Element.prototype.append=function(){var o=[];for(var i=0;i<arguments.length;i++){if(!b(arguments[i]))o.push(arguments[i])}return ap.apply(this,o)}}catch(e){}})();`
  : "";
/** Consent Mode v2: deny ad_* only in EEA/UK via `region`; grant ads+analytics elsewhere (EG/SA/AE/…). */
const EEA_UK_CONSENT_REGIONS =
  "['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IS','IE','IT','LV','LI','LT','LU','MT','NL','NO','PL','PT','RO','SK','SI','ES','SE','GB']";
const GA4_INLINE = `window.dataLayer=window.dataLayer||[];function gtag(){window.dataLayer.push(arguments);}window.gtag=gtag;gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted',functionality_storage:'granted',security_storage:'granted',region:${EEA_UK_CONSENT_REGIONS}});gtag('consent','default',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted',functionality_storage:'granted',security_storage:'granted'});gtag('js',new Date());${GA4_NATIVE_CONFIG}`;

// Fallback before paint if SSR locale header is missing (e.g. static shell).
const LOCALE_FIX_SCRIPT = `(function(){try{if(/^\\/(lang|from|hi)\\//.test(location.pathname))return;var m=document.cookie.match(/(?:^|; )eteform_ui_lang=([^;]+)/);var ui=m?decodeURIComponent(m[1]):'';if(ui&&ui!=='ar'&&ui!=='en'){document.documentElement.lang=ui;document.documentElement.dir=(ui==='fa'||ui==='ur'||ui==='he')?'rtl':'ltr';return;}var p=location.pathname;if(p==='/hi'||p.indexOf('/hi/')===0){document.documentElement.lang='hi';document.documentElement.dir='ltr';return;}var isEn=p==='/en'||p.indexOf('/en/')===0;if(isEn){document.documentElement.lang='en';document.documentElement.dir='ltr';}}catch(e){}})();`;

const cairo = Cairo({
  variable: "--font-arabic",
  subsets: ["arabic", "latin"],
  weight: ["500", "600", "700", "800"],
  display: "optional",
  preload: true,
});

const inter = Inter({
  variable: "--font-english",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "optional",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    // Every page's plain-string `title` gets " | Eteform" appended
    // automatically via this template — do NOT add siteConfig.name /
    // "Eteform.com Ltd" / a trailing "| Eteform" inside a page's own
    // `title`, or it renders duplicated ("... | Eteform | Eteform").
    // Only `pageSocialMeta()`'s OG/Twitter title is exempt, since that
    // isn't run through this template.
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.legalName }],
  creator: siteConfig.legalName,
  publisher: siteConfig.legalName,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
    : {}),
  // Impact verification is emitted once as a manual <meta> below (needs `value=`).
  // Do NOT also set it in `other` — that duplicates the tag in <head>.
  openGraph: {
    type: "website",
    locale: "ar_SA",
    url: absoluteUrl("/"),
    siteName: siteConfig.name,
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} — ${siteConfig.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: siteConfig.twitter,
    title: siteConfig.name,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
};

const RTL_CONTENT_LANGS = new Set(["ar", "fa", "ur", "he"]);

async function requestLocale(): Promise<SiteLocale> {
  try {
    const h = await headers();
    return h.get(LOCALE_HEADER) === "en" ? "en" : "ar";
  } catch {
    return "ar";
  }
}

async function requestTheme(): Promise<"light" | "dark"> {
  try {
    const h = await headers();
    return h.get(THEME_HEADER) === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Middleware sets x-eteform-locale on every request (including /en rewrites).
  // Reading it here makes <html lang/dir> and root JSON-LD correct for crawlers.
  const locale = await requestLocale();
  const theme = await requestTheme();
  let contentLang = "";
  let uiLang = "";
  try {
    const h = await headers();
    contentLang = h.get("x-eteform-content-lang") ?? "";
    uiLang = h.get(UI_LANG_HEADER) ?? "";
  } catch {
    contentLang = "";
  }
  const ui = siteUiLanguage(uiLang);
  // /lang/{code}/{country} and /hi/india: the page body is in that language.
  const contentHtmlLang = /^[a-z]{2,3}$/.test(contentLang) ? contentLang : "";
  const isHi = contentLang === "hi";
  const isEn = locale === "en";
  let isHome = false;
  let isAdmin = false;
  let isVerify = false;
  try {
    const pathname = (await headers()).get("x-pathname") ?? "";
    const barePath = pathname.replace(/^\/en(?=\/|$)/, "") || "/";
    isHome = pathname === "/" || pathname === "/en";
    isAdmin = barePath === "/admin" || barePath.startsWith("/admin/");
    isVerify = barePath === "/verify" || barePath.startsWith("/verify/");
  } catch {
    // build / static shell
  }

  const htmlLangCode =
    contentHtmlLang || ui?.code || (isHi ? "hi" : isEn ? "en" : "ar");
  return (
    <html
      lang={seoLangTag(htmlLangCode)}
      dir={
        contentHtmlLang
          ? RTL_CONTENT_LANGS.has(contentHtmlLang)
            ? "rtl"
            : "ltr"
          : ui?.dir || (isHi || isEn ? "ltr" : "rtl")
      }
      data-theme={theme}
      suppressHydrationWarning
      className={`${cairo.variable} ${inter.variable} h-full`}
    >
      <head>
        {/* Impact.com ownership — single tag; their UI snippet expects `value`. */}
        <meta
          name="impact-site-verification"
          content="a2ef7e1b-ae73-41ea-9dd2-fee45384910c"
          {...({
            value: "a2ef7e1b-ae73-41ea-9dd2-fee45384910c",
          } as Record<string, string>)}
        />
        {CLARITY_GUARD_INLINE ? (
          <script dangerouslySetInnerHTML={{ __html: CLARITY_GUARD_INLINE }} />
        ) : null}
        {!isAdmin && !isVerify ? (
          <>
            {/* GA4 G-TZV3C1VDXR — Google snippet order: library first, then config */}
            <script
              async
              src={GA4_GTAG_SRC}
              data-eteform-ga={GA4_MEASUREMENT_ID}
            />
            <script dangerouslySetInnerHTML={{ __html: GA4_INLINE }} />
          </>
        ) : null}
        <script dangerouslySetInnerHTML={{ __html: LOCALE_FIX_SCRIPT + pilotHeadScript() }} />
        {isHome ? <HomeHeroPreload /> : null}
        <JsonLdScript
          data={[organizationJsonLd(locale), websiteJsonLd(locale)]}
        />
        <link rel="apple-touch-icon" href="/brand/apple-touch-icon.png" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="Eteform" />
        <meta name="mobile-web-app-capable" content="yes" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      </head>
      <body className="flex min-h-full flex-col antialiased">
        {!isAdmin && !isVerify ? <GaPageview /> : null}
        {!isAdmin && !isVerify ? <MetaPageview /> : null}
        {/* GTM extras (Conversion Linker, etc.) — pause GA4 tag inside GTM; native GA4 above owns pageviews */}
        {!isVerify ? <DeferredGtm /> : null}
        {!isAdmin && !isVerify ? <DeferredMetaSdk /> : null}
        {!isVerify ? <DeferredClarity /> : null}
        <DeferredCSS />
        {children}
      </body>
    </html>
  );
}
