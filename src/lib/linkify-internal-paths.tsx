import Link from "next/link";
import { isValidElement, type ReactNode } from "react";
import {
  canonicalizeInternalPath,
  shouldLeaveHrefUnchanged,
} from "@/lib/canonicalize-internal-path";
import type { SiteLocale } from "@/lib/locale";
import { stripLocalePrefix, withLocalePrefix } from "@/lib/locale";

/**
 * First path segments we may auto-link from FAQ/prose.
 * Unknown segments (e.g. /Stripe from "Wise Business و Stripe") stay plain text.
 */
const LINKABLE_TOP = new Set([
  "packages",
  "pricing",
  "activities",
  "acsp",
  "order",
  "faq",
  "contact",
  "guide",
  "about",
  "store",
  "why-eteform",
  "compare-packages",
  "compare-uk-uae-usa",
  "uk-company-formation",
  "uk-company-formation-cost",
  "uk-ltd-for-arabs",
  "uk-banking",
  "uae-banking",
  "us-banking",
  "business-banking",
  "stripe-path",
  "after-formation",
  "annual-compliance",
  "amazon-seller",
  "calculator",
  "company-types",
  "company-check",
  "document-legalisation",
  "certified-translation",
  "uk-trademark-application",
  "download-app",
  "services",
  "service",
  "activity",
  "glossary",
  "egypt",
  "saudi",
  "uae",
  "qatar",
  "kuwait",
  "bahrain",
  "oman",
  "jordan",
  "morocco",
  "lebanon",
  "iraq",
  "tunisia",
  "algeria",
  "india",
  "pakistan",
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
  "libya",
  "yemen",
  "sudan",
  "syria",
  "palestine",
  "privacy",
  "terms",
  "sales-agreement",
  "verify-identity",
  "identity-verification",
  "uk-vs-dubai",
]);

const COUNTRY_PATH_LABELS: Record<string, { ar: string; en: string }> = {
  egypt: { ar: "مصر", en: "Egypt" },
  saudi: { ar: "السعودية", en: "Saudi Arabia" },
  uae: { ar: "الإمارات", en: "the UAE" },
  qatar: { ar: "قطر", en: "Qatar" },
  kuwait: { ar: "الكويت", en: "Kuwait" },
  bahrain: { ar: "البحرين", en: "Bahrain" },
  oman: { ar: "عُمان", en: "Oman" },
  jordan: { ar: "الأردن", en: "Jordan" },
  morocco: { ar: "المغرب", en: "Morocco" },
  lebanon: { ar: "لبنان", en: "Lebanon" },
  iraq: { ar: "العراق", en: "Iraq" },
  tunisia: { ar: "تونس", en: "Tunisia" },
  algeria: { ar: "الجزائر", en: "Algeria" },
  libya: { ar: "ليبيا", en: "Libya" },
  yemen: { ar: "اليمن", en: "Yemen" },
  sudan: { ar: "السودان", en: "Sudan" },
  syria: { ar: "سوريا", en: "Syria" },
  palestine: { ar: "فلسطين", en: "Palestine" },
  turkey: { ar: "تركيا", en: "Turkey" },
  nigeria: { ar: "نيجيريا", en: "Nigeria" },
  philippines: { ar: "الفلبين", en: "Philippines" },
  france: { ar: "فرنسا", en: "France" },
  spain: { ar: "إسبانيا", en: "Spain" },
  italy: { ar: "إيطاليا", en: "Italy" },
  singapore: { ar: "سنغافورة", en: "Singapore" },
  netherlands: { ar: "هولندا", en: "the Netherlands" },
  australia: { ar: "أستراليا", en: "Australia" },
  canada: { ar: "كندا", en: "Canada" },
  brazil: { ar: "البرازيل", en: "Brazil" },
  mexico: { ar: "المكسيك", en: "Mexico" },
  "south-africa": { ar: "جنوب أفريقيا", en: "South Africa" },
  kenya: { ar: "كينيا", en: "Kenya" },
  argentina: { ar: "الأرجنتين", en: "Argentina" },
  chile: { ar: "تشيلي", en: "Chile" },
  colombia: { ar: "كولومبيا", en: "Colombia" },
  peru: { ar: "بيرو", en: "Peru" },
  germany: { ar: "ألمانيا", en: "Germany" },
  malaysia: { ar: "ماليزيا", en: "Malaysia" },
  portugal: { ar: "البرتغال", en: "Portugal" },
};

/** Human-readable labels for legal and key paths (not raw `/path` in UI). */
const PATH_LABELS: Record<string, { ar: string; en: string }> = {
  "/sales-agreement": {
    ar: "اتفاقية البيع",
    en: "Sales agreement",
  },
  "/terms": {
    ar: "الشروط والأحكام",
    en: "Terms and conditions",
  },
  "/privacy": {
    ar: "سياسة الخصوصية",
    en: "Privacy policy",
  },
  "/contact": {
    ar: "تواصل معنا",
    en: "Contact us",
  },
  "/verify-identity": {
    ar: "تحقق الهوية ورمز Personal Code",
    en: "Verify identity & Personal Code",
  },
  "/order": {
    ar: "طلب التأسيس",
    en: "Order formation",
  },
  "/packages": {
    ar: "الباقات",
    en: "Packages",
  },
  "/calculator": {
    ar: "حاسبة التكلفة",
    en: "cost calculator",
  },
  "/services/uk": {
    ar: "خدمات بريطانيا",
    en: "UK services",
  },
  "/services": {
    ar: "خدمات بريطانيا",
    en: "UK services",
  },
  "/uk-ltd-for-arabs": {
    ar: "تأسيس شركة بريطانية من أي بلد",
    en: "UK Ltd from any country",
  },
  "/uk-company-formation": {
    ar: "خطوات التسجيل لدى Companies House", // head-term 25 Nov 2026: steps page never gets the head phrase
    en: "Companies House registration steps", // head-term 25 Nov 2026: EN matches AR
  },
  "/uk-company-formation-cost": {
    ar: "تكلفة التأسيس",
    en: "formation cost",
  },
  "/acsp": {
    ar: "ما معنى ACSP",
    en: "What ACSP means",
  },
  "/faq": {
    ar: "الأسئلة الشائعة",
    en: "FAQ",
  },
  // /compare-packages 301 → /packages; keep label map on the money URL only.
  "/after-formation": {
    ar: "بعد التأسيس",
    en: "After formation",
  },
  "/annual-compliance": {
    ar: "الامتثال السنوي",
    en: "Annual compliance",
  },
  "/uk-banking": {
    ar: "البنوك لغير المقيم",
    en: "UK banking",
  },
  "/uae-banking": {
    ar: "حساب بنكي في الإمارات",
    en: "UAE business banking",
  },
  "/us-banking": {
    ar: "حساب بنكي في أمريكا",
    en: "US business banking",
  },
  "/business-banking": {
    ar: "حساب أعمال بعد التأسيس",
    en: "Business banking after formation",
  },
  "/stripe-path": {
    ar: "مسار Stripe",
    en: "Stripe path",
  },
  "/amazon-seller": {
    ar: "باقة بائع Amazon",
    en: "Amazon seller package",
  },
  "/why-eteform": {
    ar: "لماذا Eteform",
    en: "Why Eteform",
  },
  "/about": {
    ar: "من نحن",
    en: "About us",
  },
  "/guide": {
    ar: "الدليل",
    en: "Guide",
  },
  "/store": {
    ar: "متجر الامتثال",
    en: "Compliance store",
  },
  "/document-legalisation": {
    ar: "توثيق المستندات",
    en: "Document legalisation",
  },
  "/certified-translation": {
    ar: "الترجمة المعتمدة",
    en: "Certified translation",
  },
  "/uk-trademark-application": {
    ar: "تسجيل علامة تجارية بريطانية",
    en: "UK trademark application",
  },
  "/company-check": {
    ar: "فحص اسم الشركة",
    en: "Company name check",
  },
  "/company-types": {
    ar: "أنواع الشركات",
    en: "Company types",
  },
  "/uk-ltd-for-arabs": {
    ar: "دليل غير المقيمين",
    en: "UK Ltd from any country",
  },
  "/guide/what-is-uk-british-company-2026": {
    ar: "ما هي الشركة البريطانية",
    en: "What is a UK company",
  },
  "/guide/uk-ltd-vs-ireland-estonia": {
    ar: "UK مقابل Ireland/Estonia",
    en: "UK vs Ireland/Estonia",
  },
  "/service/registered-office": {
    ar: "العنوان المسجّل",
    en: "Registered office",
  },
  ...Object.fromEntries(
    Object.entries(COUNTRY_PATH_LABELS).map(([slug, labels]) => [
      `/${slug}`,
      labels,
    ]),
  ),
};

/** Legacy / brand path aliases → canonical site paths (avoid redirect hops). */
const PATH_ALIASES: Record<string, string> = {
  pricing: "/packages",
  activities: "/packages",
  services: "/services/uk",
  "international-services": "/services/uk",
  "compare-uk-uae-usa": "/uk-company-formation",
  "uk-vs-us-llc": "/uk-company-formation",
  "uk-visas": "/uk-company-formation",
  "visa-medical": "/uk-company-formation",
  apostille: "/document-legalisation",
  legalisation: "/document-legalisation",
  "consular-legalisation": "/document-legalisation",
  stripe: "/stripe-path",
  revolut: "/uk-banking",
  wise: "/uk-banking",
};

const TRAILING_PUNCT = /[.,;:!?)\]»"'،》】）]+$/u;

const BARE_PATH_RE =
  /(^|[\s(—–-]|و(?=\/))(\/(?:en\/)?[a-z0-9][a-z0-9\-/]*)(?=[\s).,;:!?)\]»"'،》】）—–-]|$)/giu;

/** Skip bare-path linkify for the URL half of `[label](/path)` so markdown stays intact when markdownLinks is off. */
function isMarkdownLinkUrl(
  text: string,
  prefix: string,
  prefixIndex: number,
): boolean {
  return prefix === "(" && prefixIndex > 0 && text[prefixIndex - 1] === "]";
}

function escapeHtmlText(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function resolveInternalPath(
  rawPath: string,
  locale: SiteLocale,
): { href: string; label: string } | null {
  let raw = rawPath.replace(TRAILING_PUNCT, "");
  if (raw.length > 1) raw = raw.replace(/\/+$/, "");

  const withoutEn = raw.replace(/^\/en(?=\/|$)/i, "") || "/";
  const segments = withoutEn.split("/").filter(Boolean);
  const top = (segments[0] || "").toLowerCase();
  const alias = PATH_ALIASES[top];
  const allowed = Boolean(alias) || LINKABLE_TOP.has(top);

  if (!allowed || withoutEn === "/") return null;

  const barePath = alias
    ? alias
    : withoutEn.toLowerCase() === withoutEn
      ? withoutEn
      : `/${segments.map((s) => s.toLowerCase()).join("/")}`;

  // Locale-prefix the provisional path, then fold redirect hops (EN-only
  // guides, glossary aliases, /services → /services/uk, cannibalization…).
  const provisional = withLocalePrefix(barePath, locale);
  const finalHref = canonicalizeInternalPath(provisional);
  const labelPath = stripLocalePrefix(finalHref);

  return {
    href: finalHref,
    label: resolvePathLabel(labelPath, locale),
  };
}

function resolvePathLabel(barePath: string, locale: SiteLocale): string {
  const direct =
    PATH_LABELS[barePath]?.[locale] ??
    PATH_LABELS[barePath.toLowerCase()]?.[locale];
  if (direct) return direct;

  const segments = barePath.split("/").filter(Boolean);
  const top = segments[0]?.toLowerCase() ?? "";

  if (top === "guide" && segments.length > 1) {
    return locale === "ar" ? "مقال الدليل" : "Guide article";
  }
  if (top === "service" && segments.length > 1) {
    return locale === "ar" ? "صفحة الخدمة" : "Service page";
  }
  if (top === "activity" && segments.length > 1) {
    return locale === "ar" ? "باقة النشاط" : "Activity package";
  }
  if (top === "glossary" && segments.length > 1) {
    return locale === "ar" ? "المعجم" : "Glossary";
  }

  const alias = PATH_ALIASES[top];
  if (alias) {
    const aliasLabel = PATH_LABELS[alias]?.[locale];
    if (aliasLabel) return aliasLabel;
  }

  const topLabel = PATH_LABELS[`/${top}`]?.[locale];
  if (topLabel) return topLabel;

  const slug = segments[segments.length - 1] ?? barePath.replace(/^\//, "");
  return slug.replace(/-/g, " ");
}

/**
 * Turn bare site paths in escaped HTML prose into `<a>` tags with readable labels.
 * Used by local guide articles (sectionsToHtml) and WordPress bodies.
 */
export function linkifyBarePathsToHtml(
  text: string,
  locale: SiteLocale,
): string {
  let out = text.replace(
    /https?:\/\/(?:www\.)?eteform\.com(\/[^\s&<]*)/gi,
    (_match, path: string) => {
      const resolved = resolveInternalPath(path, locale);
      if (!resolved) return _match;
      return `<a href="${escapeHtmlText(resolved.href)}" class="link-gold underline underline-offset-2">${escapeHtmlText(resolved.label)}</a>`;
    },
  );

  out = out.replace(
    BARE_PATH_RE,
    (full, prefix: string, rawPath: string, offset: number) => {
      if (isMarkdownLinkUrl(out, prefix, offset)) return full;
      const resolved = resolveInternalPath(rawPath, locale);
      if (!resolved) return full;
      return `${prefix}<a href="${escapeHtmlText(resolved.href)}" class="link-gold underline underline-offset-2">${escapeHtmlText(resolved.label)}</a>`;
    },
  );

  return out;
}

/**
 * Linkify bare paths in HTML while skipping text inside existing anchors and
 * inside <script> (JSON-LD), <style>, and <head> — never rewrite structured data.
 */
export function linkifyBarePathsInHtml(
  html: string,
  locale: SiteLocale,
): string {
  const parts = html.split(/(<[^>]+>)/g);
  let inAnchor = false;
  let skipDepth = 0;
  return parts
    .map((part) => {
      if (part.startsWith("<")) {
        const openSkip = part.match(/^<(script|style|head)\b/i);
        const closeSkip = part.match(/^<\/(script|style|head)\s*>/i);
        if (openSkip && !/\/\s*>$/.test(part)) {
          skipDepth += 1;
        } else if (closeSkip && skipDepth > 0) {
          skipDepth -= 1;
        }
        if (/^<a\b/i.test(part)) {
          inAnchor = true;
          // Rewrite existing hrefs onto final destinations (no redirect hop).
          return part.replace(
            /\bhref=(["'])([^"']*)\1/i,
            (_m, q: string, href: string) => {
              if (shouldLeaveHrefUnchanged(href)) {
                return `href=${q}${href}${q}`;
              }
              const cleaned = href.trim();
              const isSite =
                cleaned.startsWith("/") ||
                /https?:\/\/(?:www\.)?eteform\.com\//i.test(cleaned);
              if (!isSite) return `href=${q}${href}${q}`;
              let path = cleaned;
              const abs = cleaned.match(
                /^https?:\/\/(?:www\.)?eteform\.com(\/[^?\s#]*)/i,
              );
              if (abs) {
                const qf = cleaned.slice(cleaned.indexOf(abs[1]) + abs[1].length);
                path = `${abs[1]}${qf}`;
              }
              const pathOnly = path.split(/[?#]/)[0] || path;
              const qf = path.slice(pathOnly.length);
              // Prefer call-site locale when the href has no /en prefix yet.
              const provisional =
                pathOnly.startsWith("/en/") || pathOnly === "/en"
                  ? pathOnly
                  : withLocalePrefix(pathOnly, locale);
              const finalPath = canonicalizeInternalPath(provisional);
              return `href=${q}${finalPath}${qf}${q}`;
            },
          );
        } else if (/^<\/a\s*>/i.test(part)) {
          inAnchor = false;
        }
        return part;
      }
      if (inAnchor || skipDepth > 0) return part;
      return linkifyBarePathsToHtml(part, locale);
    })
    .join("");
}

/**
 * Turn bare site paths in FAQ/prose (e.g. /packages, /en/acsp) into Links.
 * Shared by PageFaqs and FaqExplorer so /faq has the same inlinking as marketing FAQs.
 *
 * Guards:
 * - Only match after whitespace / start / open paren (never mid-token like Wise Business أو Revolut Business)
 * - Path chars are [a-z0-9/-] only — sentence-ending `.` is never part of href
 * - Strip leftover trailing punctuation from the captured path
 * - Only link known top segments (or mapped aliases)
 * - Do not link the URL segment inside `[label](/path)` (leave for markdownLinks / plain text)
 */
export function linkifyInternalPaths(
  text: string,
  locale: SiteLocale,
): ReactNode[] {
  const nodes: ReactNode[] = [];
  let last = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  BARE_PATH_RE.lastIndex = 0;
  while ((match = BARE_PATH_RE.exec(text)) !== null) {
    const prefix = match[1];
    const rawPath = match[2];
    const matchStart = match.index;
    const fullLen = prefix.length + rawPath.length;

    if (isMarkdownLinkUrl(text, prefix, matchStart)) {
      if (matchStart + fullLen > last) {
        nodes.push(text.slice(last, matchStart + fullLen));
        last = matchStart + fullLen;
      }
      continue;
    }

    if (matchStart + prefix.length > last) {
      nodes.push(text.slice(last, matchStart + prefix.length));
    }

    const resolved = resolveInternalPath(rawPath, locale);
    if (!resolved) {
      nodes.push(rawPath);
    } else {
      nodes.push(
        <Link
          key={`p-${key++}`}
          href={resolved.href}
          className="link-gold underline underline-offset-2"
        >
          {resolved.label}
        </Link>,
      );
    }

    last = matchStart + fullLen;
  }

  if (last < text.length) nodes.push(text.slice(last));
  return nodes.length ? nodes : [text];
}

const MD_LINK_RE =
  /\[([^\]]+)\]\((https?:\/\/[^\s)]+|\/api\/track\/wa\?[^\s)]+|\/(?:en\/)?(?:[a-z0-9][a-z0-9\-/]*)?(?:#[a-z0-9\-]+)?)\)/gi;

/**
 * Render `[label](/path)` plus remaining bare `/path` tokens as Links.
 */
export function linkifyMarkdownAndPaths(
  text: string,
  locale: SiteLocale,
): ReactNode[] {
  const nodes: ReactNode[] = [];
  let last = 0;
  let key = 0;
  MD_LINK_RE.lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = MD_LINK_RE.exec(text)) !== null) {
    if (match.index > last) {
      nodes.push(...linkifyInternalPaths(text.slice(last, match.index), locale));
    }

    const label = match[1];
    const rawPath = match[2];
    if (/^https?:\/\//i.test(rawPath)) {
      nodes.push(
        <a
          key={`md-${key++}`}
          href={rawPath}
          target="_blank"
          rel="noopener noreferrer"
          className="link-gold underline underline-offset-2"
        >
          {label}
        </a>,
      );
    } else if (rawPath.startsWith("/api/track/wa?")) {
      // Tracked WhatsApp CTA inside copy: plain anchor, no locale prefix/prefetch.
      nodes.push(
        <a
          key={`md-${key++}`}
          href={rawPath}
          rel="nofollow"
          className="link-gold underline underline-offset-2"
        >
          {label}
        </a>,
      );
    } else if (rawPath.includes("#")) {
      // In-page anchor link written with its full locale path (e.g. "/en#from-country-title").
      nodes.push(
        <Link
          key={`md-${key++}`}
          href={rawPath}
          className="link-gold underline underline-offset-2"
        >
          {label}
        </Link>,
      );
    } else {
      const resolved = resolveInternalPath(rawPath, locale);
      nodes.push(
        <Link
          key={`md-${key++}`}
          href={resolved?.href ?? withLocalePrefix(rawPath, locale)}
          className="link-gold underline underline-offset-2"
        >
          {label}
        </Link>,
      );
    }

    last = match.index + match[0].length;
  }

  if (last < text.length) {
    nodes.push(...linkifyInternalPaths(text.slice(last), locale));
  }

  return nodes.length ? nodes : [text];
}

/**
 * Plain text exactly as linkifyInternalPaths / linkifyMarkdownAndPaths render
 * it (link labels in place of bare paths). Used so FAQPage JSON-LD matches the
 * visible FAQ text.
 */
export function linkifiedPlainText(
  text: string,
  locale: SiteLocale,
  markdownLinks = false,
): string {
  const nodes = markdownLinks
    ? linkifyMarkdownAndPaths(text, locale)
    : linkifyInternalPaths(text, locale);
  return nodes
    .map((node) => {
      if (typeof node === "string" || typeof node === "number") return String(node);
      if (isValidElement<{ children?: ReactNode }>(node)) {
        const c = node.props.children;
        return typeof c === "string" || typeof c === "number" ? String(c) : "";
      }
      return "";
    })
    .join("");
}
