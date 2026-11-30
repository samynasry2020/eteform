/**
 * Pre-apply policy: skip / dedupe / route decisions for SEO suggestions.
 * Keeps Arab-competitor and FAQ-dedupe rules out of the Cursor prompt path.
 */
import type { SeoSuggestion } from "@prisma/client";
import { faqDatabase } from "@/lib/faq-data";
import { isMoneyPage } from "@/server/seo/config";
import { guideSlugFromUrl } from "@/server/seo/guide-url";

function isWpGuideMetaOrLinks(suggestion: Pick<SeoSuggestion, "targetUrl" | "type">): boolean {
  if (!suggestion.targetUrl) return false;
  if (isMoneyPage(suggestion.targetUrl)) return false;
  if (suggestion.type !== "META_UPDATE" && suggestion.type !== "INTERNAL_LINKS") return false;
  return guideSlugFromUrl(suggestion.targetUrl) !== null;
}

/** Western / non-Arab formation agents — do not generate competitor content around these. */
const NON_ARAB_COMPETITOR_HINTS = [
  "rapidformations",
  "rapid formation",
  "companies madesimple",
  "companies made simple",
  "madesimple",
  "made simple",
  "companieshouse.blog", // generic CH blog clones sometimes mislabeled
  "1st formations",
  "1stformations",
  "quality company formations",
  "the company warehouse",
  "companywizard",
  "company wizard",
];

/** Paths that are deliberately noindex — not "leaks". */
const INTENTIONAL_NOINDEX_PATHS = new Set([
  "/company-check",
  "/en/company-check",
  "/login",
  "/en/login",
  "/register",
  "/en/register",
  "/forgot-password",
  "/en/forgot-password",
  "/reset-password",
  "/en/reset-password",
  "/partners/login",
  "/en/partners/login",
  "/partners/register",
  "/en/partners/register",
  "/partners/forgot-password",
  "/en/partners/forgot-password",
  "/partners/reset-password",
  "/en/partners/reset-password",
  "/order/service",
  "/en/order/service",
]);

export type ApplySkipReason =
  | "non_arab_competitor"
  | "faq_duplicate"
  | "duplicate_suggestion"
  | "intentional_noindex"
  | "already_applied"
  | "sitemap_not_content"
  | "no_draft"
  | "draft_only"
  | "intent_conflict"
  | "unsupported";

export type ApplyRoute = "wordpress" | "cursor-agent" | "skip";

export type ApplyDecision =
  | { route: "skip"; reason: ApplySkipReason; detail: string }
  | { route: "wordpress"; detail?: string }
  | { route: "cursor-agent"; detail?: string };

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function pathnameOf(url: string | null | undefined): string | null {
  if (!url) return null;
  try {
    return new URL(url).pathname.replace(/\/$/, "") || "/";
  } catch {
    return null;
  }
}

function haystack(s: Pick<SeoSuggestion, "title" | "rationale" | "targetUrl">): string {
  return `${s.title}\n${s.rationale}\n${s.targetUrl || ""}`.toLowerCase();
}

export function mentionsNonArabCompetitor(
  s: Pick<SeoSuggestion, "title" | "rationale" | "targetUrl" | "type">,
): boolean {
  const titleUrl = `${s.title}\n${s.targetUrl || ""}`.toLowerCase();
  const titleHit = NON_ARAB_COMPETITOR_HINTS.some((hint) => titleUrl.includes(hint));
  if (titleHit) return true;

  // For competitor analyses (NEW_PAGE), also inspect rationale — those rows are
  // often titled with the competitor URL/brand.
  if (s.type === "NEW_PAGE" || /^تحليل منافس/i.test(s.title)) {
    const h = haystack(s);
    return NON_ARAB_COMPETITOR_HINTS.some((hint) => h.includes(hint));
  }

  // NEW_ARTICLE / TECH_FIX: only skip when the title itself is about a Western agent.
  return false;
}

export function matchesExistingFaq(
  s: Pick<SeoSuggestion, "title" | "rationale">,
): { question: string } | null {
  const title = normalizeText(s.title.replace(/^(إنشاء مقال جديد:|كتابة مقال(?:ة)?(?: عن)?:|NEW_ARTICLE:?)\s*/i, ""));
  if (title.length < 12) return null;

  for (const item of faqDatabase) {
    const q = normalizeText(item.question);
    if (!q) continue;
    if (q === title) return { question: item.question };
    // Strong overlap: title contained in FAQ or vice-versa (≥ 70% of shorter).
    const shorter = title.length <= q.length ? title : q;
    const longer = title.length <= q.length ? q : title;
    if (longer.includes(shorter) && shorter.length / longer.length >= 0.7) {
      return { question: item.question };
    }
  }
  return null;
}

export function isSitemapOnlyCompetitorAnalysis(
  s: Pick<SeoSuggestion, "type" | "title" | "rationale" | "targetUrl">,
): boolean {
  if (s.type !== "NEW_PAGE") return false;
  const h = haystack(s);
  return (
    h.includes("sitemap") ||
    h.includes("sitemap-pages.xml") ||
    h.includes("خريطة موقع") ||
    h.includes("xml")
  );
}

const FORMATION_HEAD_TERMS = ["تسجيل شركة Ltd", "uk company formation"];

/** Homepage meta/rewrites and brand-new pages must not take the formation head term. */
export function conflictsWithOwnedFormationIntent(
  s: Pick<SeoSuggestion, "type" | "title" | "rationale" | "targetUrl">,
): boolean {
  if (
    s.type !== "META_UPDATE" &&
    s.type !== "CONTENT_REWRITE" &&
    s.type !== "NEW_PAGE"
  ) {
    return false;
  }
  const path = pathnameOf(s.targetUrl);
  const bare = (path || "").replace(/^\/en(?=\/|$)/, "") || "/";
  if (bare === "/uk-company-formation") return false;
  const text = `${s.title}\n${s.rationale || ""}`.toLowerCase();
  const usesHeadTerm = FORMATION_HEAD_TERMS.some((term) => text.includes(term));
  if (!usesHeadTerm) return false;
  if (bare === "/") return true;
  if (s.type !== "NEW_PAGE") return false;
  const title = normalizeText(s.title);
  return FORMATION_HEAD_TERMS.some((term) => title === normalizeText(term));
}

function dedupeKey(s: Pick<SeoSuggestion, "type" | "title" | "targetUrl" | "rationale">): string {
  const path = pathnameOf(s.targetUrl) || "";
  const title = normalizeText(s.title).slice(0, 120);
  if (s.type === "TECH_FIX") {
    // Collapse repeated noindex/orphan reports on the same URL.
    const kind = /noindex/i.test(s.title + s.rationale)
      ? "noindex"
      : /يتيم|orphan/i.test(s.title + s.rationale)
        ? "orphan"
        : /h1/i.test(s.title + s.rationale)
          ? "h1"
          : "tech";
    return `TECH_FIX|${kind}|${path}`;
  }
  if (s.type === "NEW_PAGE" && mentionsNonArabCompetitor(s)) {
    return `NEW_PAGE|non_arab|${title.slice(0, 60)}`;
  }
  if (s.type === "NEW_PAGE" && isSitemapOnlyCompetitorAnalysis(s)) {
    return `NEW_PAGE|sitemap|rapidformations`;
  }
  return `${s.type}|${path}|${title}`;
}

/**
 * Decide whether/how to apply a single suggestion.
 * Pass `siblings` (other APPROVED/PENDING/APPLIED rows) for dedupe — keep the
 * newest decided/created row, skip older duplicates.
 */
export function decideApplyRoute(
  suggestion: SeoSuggestion,
  siblings: Array<Pick<SeoSuggestion, "id" | "type" | "title" | "targetUrl" | "rationale" | "status" | "decidedAt" | "createdAt" | "appliedAt">> = [],
): ApplyDecision {
  const existingApply = (suggestion.payload as { apply?: { status?: string } } | null)?.apply;
  if (existingApply?.status === "applied" || suggestion.status === "APPLIED" || suggestion.status === "AUTO_APPLIED") {
    return { route: "skip", reason: "already_applied", detail: "تم تطبيق هذا الاقتراح مسبقاً." };
  }
  if (existingApply?.status === "running" || existingApply?.status === "queued") {
    return { route: "skip", reason: "already_applied", detail: "تطبيق جارٍ بالفعل." };
  }

  if (mentionsNonArabCompetitor(suggestion)) {
    return {
      route: "skip",
      reason: "non_arab_competitor",
      detail:
        "منافس غير عربي (مثل Companies MadeSimple / rapidformations) — سياسة المحتوى: منافسون عرب/خليج فقط. تم التخطي.",
    };
  }

  if (isSitemapOnlyCompetitorAnalysis(suggestion)) {
    return {
      route: "skip",
      reason: "sitemap_not_content",
      detail: "تحليل منافس يشير لخريطة موقع XML وليس صفحة محتوى — لا يُنشأ محتوى منه.",
    };
  }

  const path = pathnameOf(suggestion.targetUrl);
  if (
    suggestion.type === "TECH_FIX" &&
    /noindex/i.test(`${suggestion.title} ${suggestion.rationale}`) &&
    path &&
    INTENTIONAL_NOINDEX_PATHS.has(path)
  ) {
    return {
      route: "skip",
      reason: "intentional_noindex",
      detail: `المسار ${path} noindex عمداً (أداة/مصادقة) — ليس تسريباً.`,
    };
  }

  if (conflictsWithOwnedFormationIntent(suggestion)) {
    return {
      route: "skip",
      reason: "intent_conflict",
      detail:
        "عبارة تأسيس الشركة البريطانية مملوكة لصفحة /uk-company-formation. لا تُنسخ إلى الرئيسية ولا إلى صفحة جديدة بنفس العنوان.",
    };
  }

  if (suggestion.type === "NEW_ARTICLE" || suggestion.type === "NEW_PAGE") {
    const faq = matchesExistingFaq(suggestion);
    if (faq) {
      return {
        route: "skip",
        reason: "faq_duplicate",
        detail: `العنوان مغطى في الأسئلة الشائعة الحالية («${faq.question.slice(0, 80)}») — تجنّب صفحة متعارضة. راجع /faq.`,
      };
    }
  }

  // Dedupe: if another sibling with same key is newer (or already applied), skip this one.
  const key = dedupeKey(suggestion);
  const same = siblings
    .filter((s) => s.id !== suggestion.id && dedupeKey(s) === key)
    .sort((a, b) => {
      const ta = (a.decidedAt || a.createdAt)?.getTime?.() ?? 0;
      const tb = (b.decidedAt || b.createdAt)?.getTime?.() ?? 0;
      return tb - ta;
    });
  if (same.length) {
    const winner = same[0];
    const winnerTime = (winner.decidedAt || winner.createdAt)?.getTime?.() ?? 0;
    const selfTime = (suggestion.decidedAt || suggestion.createdAt)?.getTime?.() ?? 0;
    if (winner.status === "APPLIED" || winner.status === "AUTO_APPLIED" || winnerTime > selfTime) {
      return {
        route: "skip",
        reason: "duplicate_suggestion",
        detail: `تكرار لنفس الإصلاح/الموضوع — الإبقاء على ${winner.id.slice(0, 10)}…`,
      };
    }
  }

  // Routing
  if (isWpGuideMetaOrLinks(suggestion)) {
    return { route: "wordpress", detail: "meta/links على مقال دليل ووردبريس" };
  }

  if (suggestion.type === "NEW_ARTICLE") {
    const payload = (suggestion.payload as { draft?: unknown }) || {};
    if (!payload.draft) {
      return {
        route: "skip",
        reason: "no_draft",
        detail: "مقال جديد بلا مسودة — ولّد المسودة أولاً ثم أعد التطبيق.",
      };
    }
    // Guide content is WordPress-backed (listGuidePosts). Never invent Next.js article pages.
    return { route: "wordpress", detail: "مقال جديد → ووردبريس /guide" };
  }

  if (suggestion.type === "CONTENT_REWRITE" && suggestion.targetUrl && guideSlugFromUrl(suggestion.targetUrl)) {
    const payload = (suggestion.payload as { draft?: unknown }) || {};
    if (!payload.draft) {
      return { route: "skip", reason: "no_draft", detail: "إعادة كتابة بلا مسودة." };
    }
    return { route: "wordpress", detail: "إعادة كتابة مقال دليل ووردبريس" };
  }

  // TECH_FIX / NEW_PAGE / money META / Next.js CONTENT_REWRITE → Cursor local agent
  return { route: "cursor-agent" };
}

export function skipReasonLabel(reason: ApplySkipReason): string {
  switch (reason) {
    case "non_arab_competitor":
      return "تخطّي: منافس غير عربي";
    case "faq_duplicate":
      return "تخطّي: مكرر مع FAQ";
    case "duplicate_suggestion":
      return "تخطّي: صف مكرر";
    case "intentional_noindex":
      return "تخطّي: noindex عمدي";
    case "already_applied":
      return "تخطّي: مُطبَّق";
    case "sitemap_not_content":
      return "تخطّي: sitemap فقط";
    case "no_draft":
      return "تخطّي: بلا مسودة";
    case "intent_conflict":
      return "تخطّي: تعارض مع صفحة التأسيس";
    case "draft_only":
      return "مسودة جاهزة — بانتظار تطبيق ووردبريس";
    default:
      return "تخطّي";
  }
}
