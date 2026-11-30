import type { ActivityPackage, ActivityPage } from "@/lib/activities-types";
import type { SiteLocale } from "@/lib/locale";

/**
 * Render-time wording for single-tier activity packages.
 *
 * quoteFormation() (src/lib/pricing.ts) treats an activity price as final: the
 * £100 Companies House fee and the identity check are already inside it, and no
 * separate Companies House or identity-check line is added at checkout. Several
 * activity pages (and the order wizard's package note) still said the fee is
 * paid separately. This only rewrites that wording. It never touches a price,
 * the DB, or checkout. Text that already says "included" is left untouched, so
 * the function is idempotent and safe to apply on every render path.
 *
 * Two-tier pages (page.packages, e.g. fire-pump-white-label) are skipped on
 * purpose: their second tier has no matching checkout price.
 */

const AR_INCLUDED_SENTENCE =
  "يشمل رسم Companies House الحكومي (£100) وتحقق الهوية، ولا يُضاف عليه رسم Companies House ولا رسم تحقق هوية منفصل عند الدفع.";
const AR_PRICE_INCLUDES_SENTENCE =
  "السعر يشمل رسم Companies House (£100) وتحقق الهوية، ولا يُضاف عليه رسم منفصل عند الدفع.";
const EN_INCLUDED_SENTENCE =
  "The price includes the £100 Companies House fee and the identity check; no separate fee is added at checkout.";

const AR_INCLUDES_ITEMS = [
  "رسم Companies House الحكومي (£100) — مشمول في سعر الباقة",
  "تحقق الهوية عبر ACSP — مشمول في سعر الباقة",
];
const EN_INCLUDES_ITEMS = [
  "Companies House government fee (£100) — included in the package price",
  "ACSP identity verification — included in the package price",
];

const AR_NOT_INCLUDED_CH =
  /^(?:رسم|رسوم) Companies House الحكوم(?:ي|ية)(?: \(£100\))?$/;
const EN_NOT_INCLUDED_CH =
  /^Companies House government (?:filing )?fees?(?: \(£100\))?$/;

const EN_GENERIC_PRICE_NOTE =
  "Service package price for formation + one year of addresses where included. Companies House government fees are paid separately at the rate in force when we file.";
const EN_GENERIC_FAQ_START =
  "The listed package covers our formation service and the address elements described on the page. Companies House government fees are separate. Bank or Stripe approval is decided by the provider when all requirements are fully met.";

function enGenericPriceNote(price: string) {
  return `Complete package price ${price} for formation + one year of addresses where included. It includes the £100 Companies House government fee and the identity check; no separate Companies House or identity-check fee is added at checkout.`;
}
function enGenericFaqAnswer(price: string) {
  return `The listed package covers our formation service and the address elements described on the page. The ${price} price includes the £100 Companies House government fee and the identity check, and no separate Companies House or identity-check fee is added at checkout. Bank or Stripe approval is decided by the provider when all requirements are fully met.`;
}

type Rule = [RegExp | string, string];

function applyRules(text: string, rules: Rule[]): string {
  let out = text;
  for (const [re, rep] of rules) {
    out = out.replace(re, rep);
  }
  return out;
}

/** Specific SEO title/description shapes first, then the generic sentence rules. */
function buildRules(locale: SiteLocale, price: string): Rule[] {
  if (locale === "en") {
    return [
      // SEO title: "… | from £450 + CH fee | Eteform"
      [/\bfrom (£[\d,]+) \+ CH fee\b/g, "$1 CH fee included"],
      // SEO description: "From £450; Companies House fee (£100) is separate."
      [
        /From (£[\d,]+); Companies House fee \(£100\) is separate\.?/g,
        "$1 includes the £100 Companies House fee and the identity check; no separate fee is added at checkout.",
      ],
      [EN_GENERIC_PRICE_NOTE, enGenericPriceNote(price)],
      [EN_GENERIC_FAQ_START, enGenericFaqAnswer(price)],
      [
        /The Companies House fee (?:of £100 |\(£100\) )(?:is (?:paid )?separate(?:ly)?)\./g,
        EN_INCLUDED_SENTENCE,
      ],
      [
        /Companies House fee \(£100\) (?:is paid separately|is separate|separate)\./g,
        EN_INCLUDED_SENTENCE,
      ],
    ];
  }
  return [
    // SEO title: "… | من £450 + رسم السجل | Eteform"
    [/من (£[\d,]+) \+ رسم السجل/g, "$1 شامل رسم السجل"],
    // SEO description: "السعر من £450؛ رسم Companies House (£100) منفصل."
    [
      /السعر من (£[\d,]+)؛ رسم Companies House \(£100\) منفصل\.?/g,
      "السعر $1 شامل رسم Companies House (£100) وتحقق الهوية.",
    ],
    // package note: opener + fee sentence (opener only when the fee sentence is rewritten, see below)
    [
      /رسم Companies House \(£100\) وVAT منفصلان\./g,
      `${AR_INCLUDED_SENTENCE} ضريبة VAT منفصلة.`,
    ],
    [
      /رسم Companies House \(£100\) والجمارك منفصلان\./g,
      `${AR_INCLUDED_SENTENCE} الجمارك منفصلة.`,
    ],
    [
      /رسم Companies House \(£100\) (?:يُدفع منفصلاً(?: للجهة)?|منفصل)\./g,
      AR_INCLUDED_SENTENCE,
    ],
    [/(?:رسم|رسوم) Companies House الحكوم(?:ي|ية) منفصلة\./g, AR_INCLUDED_SENTENCE],
    [/رسم Companies House £100 منفصل\./g, AR_PRICE_INCLUDES_SENTENCE],
  ];
}

/**
 * Samy 19 Nov 2026 12:31 PT: remove the CH fee line from "Not included" on these
 * 8 EN activity pages only (DB notIncludedEn copy). Render-time only; no price,
 * DB or checkout change, and nothing is added to "includes".
 */
const EN_CH_LINE_REMOVAL_SLUGS = new Set([
  "pharmaceutical-consulting",
  "accounting-bookkeeping",
  "arabic-coffee-brand",
  "halal-certification-consulting",
  "law-office-expansion",
  "london-property-management",
  "medical-tourism-coordination",
  "quranic-online-education",
]);
const EN_CH_LINE_REMOVAL_ITEMS = new Set([
  "Companies House statutory fee (£100)",
  "The Companies House government fee (£100)",
]);

/** Two-tier pages: second tier has no matching checkout price, so wording stays as is. */
const TWO_TIER_SLUGS = new Set(["fire-pump-white-label"]);

const AR_NOTE_OPENER = /^سعر الباقة لخدمة Eteform \(/;

export function rewriteBundledFeeText(
  text: string,
  locale: SiteLocale,
  price: string,
): string {
  if (!text) return text;
  let out = applyRules(text, buildRules(locale, price));
  if (locale !== "en" && out !== text && out.includes(AR_INCLUDED_SENTENCE)) {
    out = out.replace(AR_NOTE_OPENER, `سعر الباقة الشاملة ${price} (`);
  }
  return out;
}

function priceOf(pkg: ActivityPackage | undefined): string {
  return (pkg?.price || "").trim();
}

function hasIncludedFeeItem(items: string[], locale: SiteLocale) {
  return items.some((i) =>
    locale === "en"
      ? /Companies House/i.test(i) && /included/i.test(i)
      : /Companies House/.test(i) && /مشمول/.test(i),
  );
}

/** Order-wizard / schema note for one activity (same rules as the page note). */
export function rewriteBundledFeeNote(
  note: string,
  locale: SiteLocale,
  priceLabel: string,
  slug?: string,
): string {
  if (slug && TWO_TIER_SLUGS.has(slug)) return note;
  return rewriteBundledFeeText(note, locale, priceLabel.trim());
}

/** Scope A only (4 £450 activity slugs). Exact strings from FEE-WORDING-FIX.csv, 27 Nov 2026. Longer first. */
const SCOPE_A_FEE_WORDING_SLUGS = new Set([
  "affiliate-marketing",
  "freelancers-consultants",
  "translation-localization",
  "youtube-creators",
]);

const SCOPE_A_FEE_WORDING_REPLACEMENTS: ReadonlyArray<readonly [string, string]> = [
  [`السعر £450 شامل رسم Companies House (£100) وتحقق الهوية`, `السعر £450 ويشمل تحقق الهوية، ويُضاف رسم Companies House الحكومي (£100) منفصلاً عند الدفع`],
  [`The listed package covers our formation service and the address elements described on the page. The £450 price includes the £100 Companies House government fee and the identity check, and no separate Companies House or identity-check fee is added at checkout. Bank or Stripe approval is decided by the provider when all requirements are fully met.`, `The listed package covers our formation service and the address elements described on the page. The £450 price includes the identity check; the £100 Companies House government fee is charged separately, on top of the package price, and no separate identity-check fee is added at checkout. Bank or Stripe approval is decided by the provider when all requirements are fully met.`],
  [`UK company package for Translation founders who need a UK company package with Companies House filing support. £450 includes the £100 Companies House fee and the identity check; no separate fee is added at checkout. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.`, `UK company package for Translation founders who need a UK company package with Companies House filing support. £450 includes the identity check; the £100 Companies House fee is charged separately, on top of the price. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.`],
  [`UK company package for Affiliate founders who need a UK company package with Companies House filing support. £450 includes the £100 Companies House fee and the identity check; no separate fee is added at checkout. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.`, `UK company package for Affiliate founders who need a UK company package with Companies House filing support. £450 includes the identity check; the £100 Companies House fee is charged separately, on top of the price. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.`],
  [`UK company package for freelancers and consultants who need a UK Ltd for international invoicing. £450 includes the £100 Companies House fee and the identity check; no separate fee is added at checkout. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.`, `UK company package for freelancers and consultants who need a UK Ltd for international invoicing. £450 includes the identity check; the £100 Companies House fee is charged separately, on top of the price. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.`],
  [`UK company package for creators who need a UK Ltd to invoice brand deals and channel income. £450 includes the £100 Companies House fee and the identity check; no separate fee is added at checkout. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.`, `UK company package for creators who need a UK Ltd to invoice brand deals and channel income. £450 includes the identity check; the £100 Companies House fee is charged separately, on top of the price. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.`],
  [`The listed package covers our formation service and the address elements described on the page. The £450 price includes the £100 Companies House government fee and the identity check, and no separate Companies House or identity-check fee is added at checkout.`, `The listed package covers our formation service and the address elements described on the page. The £450 price includes the identity check; the £100 Companies House government fee is charged separately, on top of the package price, and no separate identity-check fee is added at checkout.`],
  [`سعر الباقة الشاملة £450 (تأسيس + عناوين لسنة). يشمل رسم Companies House الحكومي (£100) وتحقق الهوية، ولا يُضاف عليه رسم Companies House ولا رسم تحقق هوية منفصل عند الدفع. لا يشمل اعتماد مترجم محلف أو أبوستيل. فتح الحساب البنكي قرار البنك بعد تجهيز الملف.`, `سعر الباقة £450 (تأسيس + عناوين لسنة). يشمل تحقق الهوية، ويُضاف عليه رسم Companies House الحكومي (£100) منفصلاً عند الدفع، ولا يُضاف رسم تحقق هوية منفصل. لا يشمل اعتماد مترجم محلف أو أبوستيل. فتح الحساب البنكي قرار البنك بعد تجهيز الملف.`],
  [`سعر الباقة الشاملة £450 (تأسيس + عناوين لسنة). يشمل رسم Companies House الحكومي (£100) وتحقق الهوية، ولا يُضاف عليه رسم Companies House ولا رسم تحقق هوية منفصل عند الدفع. لا يشمل إدارة AdSense أو القناة. فتح الحساب البنكي قرار البنك بعد تجهيز الملف.`, `سعر الباقة £450 (تأسيس + عناوين لسنة). يشمل تحقق الهوية، ويُضاف عليه رسم Companies House الحكومي (£100) منفصلاً عند الدفع، ولا يُضاف رسم تحقق هوية منفصل. لا يشمل إدارة AdSense أو القناة. فتح الحساب البنكي قرار البنك بعد تجهيز الملف.`],
  [`سعر الباقة الشاملة £450 (تأسيس + عناوين لسنة). يشمل رسم Companies House الحكومي (£100) وتحقق الهوية، ولا يُضاف عليه رسم Companies House ولا رسم تحقق هوية منفصل عند الدفع. لا يشمل قوالب عقود أو محاسبة. فتح الحساب البنكي قرار البنك بعد تجهيز الملف.`, `سعر الباقة £450 (تأسيس + عناوين لسنة). يشمل تحقق الهوية، ويُضاف عليه رسم Companies House الحكومي (£100) منفصلاً عند الدفع، ولا يُضاف رسم تحقق هوية منفصل. لا يشمل قوالب عقود أو محاسبة. فتح الحساب البنكي قرار البنك بعد تجهيز الملف.`],
  [`Complete package price £450 for formation + one year of addresses where included. It includes the £100 Companies House government fee and the identity check; no separate Companies House or identity-check fee is added at checkout.`, `Complete package price £450 for formation + one year of addresses where included. It includes the identity check; the £100 Companies House government fee is charged separately, on top of the package price, and no separate identity-check fee is added at checkout.`],
  [`سعر الباقة الشاملة £450 (تأسيس + عناوين لسنة). يشمل رسم Companies House الحكومي (£100) وتحقق الهوية، ولا يُضاف عليه رسم Companies House ولا رسم تحقق هوية منفصل عند الدفع. قبول الشبكات والبنك قرار الجهة المختصة بعد تجهيز الملف.`, `سعر الباقة £450 (تأسيس + عناوين لسنة). يشمل تحقق الهوية، ويُضاف عليه رسم Companies House الحكومي (£100) منفصلاً عند الدفع، ولا يُضاف رسم تحقق هوية منفصل. قبول الشبكات والبنك قرار الجهة المختصة بعد تجهيز الملف.`],
  [`Translation offices and localisation teams: SIC 74300, project records, and how you certify your own translations. £450 includes the £100 Companies House fee`, `Translation offices and localisation teams: SIC 74300, project records, and how you certify your own translations. £450 + £100 Companies House fee separate.`],
  [`UK company for affiliate publishers, comparison and coupon sites paid by commission, with clear ad labelling. £450 includes the £100 Companies House fee`, `UK company for affiliate publishers, comparison and coupon sites paid by commission, with clear ad labelling. £450 + £100 Companies House fee separate.`],
  [`UK company package for creators who need a UK Ltd to invoice brand deals and channel income. £450 includes the £100 Companies House fee and the identity`, `UK company package for creators who need a UK Ltd to invoice brand deals and channel income. £450 + £100 Companies House fee separate.`],
  [`UK company package for freelancers and consultants who need a UK Ltd for international invoicing. £450 includes the £100 Companies House fee and the`, `UK company package for freelancers and consultants who need a UK Ltd for international invoicing. £450 + £100 Companies House fee separate.`],
  [`Companies House government fee (£100) — included in the package price`, `Companies House government fee (£100) — charged separately, on top of the package price`],
  [`باقة مكتب ترجمة وتعريب في بريطانيا | £450 شامل رسم السجل | Eteform`, `باقة مكتب ترجمة وتعريب في بريطانيا | £450 + £100 رسم السجل | Eteform`],
  [`UK freelancer and consultant package | £450 CH fee included`, `UK freelancer and consultant package | £450 + £100 CH fee`],
  [`Translation agency UK Ltd | £450 CH fee included | Eteform`, `Translation agency UK Ltd | £450 + £100 CH fee | Eteform`],
  [`باقة Ltd للتسويق بالعمولة | £450 شامل رسم السجل`, `باقة Ltd للتسويق بالعمولة | £450 + £100 رسم السجل`],
  [`رسم Companies House الحكومي (£100) — مشمول في سعر الباقة`, `رسم Companies House الحكومي (£100) — منفصل، يُضاف فوق سعر الباقة`],
  [`باقة مكتب ترجمة وتعريب في بريطانيا | £450 شامل رسم السجل`, `باقة مكتب ترجمة وتعريب في بريطانيا | £450 + £100 رسم السجل`],
  [`باقة شركة للفريلانسر والاستشارات | £450 شامل رسم السجل`, `باقة شركة للفريلانسر والاستشارات | £450 + £100 رسم السجل`],
  [`UK YouTuber and creator package | £450 CH fee included`, `UK YouTuber and creator package | £450 + £100 CH fee`],
  [`UK affiliate company | £450 CH fee included | Eteform`, `UK affiliate company | £450 + £100 CH fee | Eteform`],
  [`باقة شركة يوتيوب وصناع محتوى | £450 شامل رسم السجل`, `باقة شركة يوتيوب وصناع محتوى | £450 + £100 رسم السجل`],
];

function applyScopeAFeeWording(text: string): string {
  if (!text) return text;
  let out = text;
  for (const [from, to] of SCOPE_A_FEE_WORDING_REPLACEMENTS) {
    if (out.includes(from)) out = out.split(from).join(to);
  }
  return out;
}

export function applyBundledFeeWording(
  page: ActivityPage,
  locale: SiteLocale,
): ActivityPage {
  if (page.packages?.length || TWO_TIER_SLUGS.has(page.slug)) return page;
  const price = priceOf(page.package);
  if (!price || !/\d/.test(price)) return page;
  const rw = (s: string) => rewriteBundledFeeText(s, locale, price);

  const pkg = page.package;
  const notIncludedRe = locale === "en" ? EN_NOT_INCLUDED_CH : AR_NOT_INCLUDED_CH;
  const notIncluded = pkg.notIncluded.filter((i) => !notIncludedRe.test(i.trim()));
  const removedFeeItem = notIncluded.length !== pkg.notIncluded.length;
  const includes =
    removedFeeItem && !hasIncludedFeeItem(pkg.includes, locale)
      ? [...pkg.includes, ...(locale === "en" ? EN_INCLUDES_ITEMS : AR_INCLUDES_ITEMS)]
      : pkg.includes;

  const nextPkg: ActivityPackage = {
    ...pkg,
    priceNote: rw(pkg.priceNote),
    includes,
    notIncluded:
      locale === "en" && EN_CH_LINE_REMOVAL_SLUGS.has(page.slug)
        ? notIncluded.filter((i) => !EN_CH_LINE_REMOVAL_ITEMS.has(i.trim()))
        : notIncluded,
  };
  const faqs = page.faqs.map((f) => {
    const answer = rw(f.answer);
    const question = rw(f.question);
    return answer === f.answer && question === f.question
      ? f
      : { ...f, question, answer };
  });
  const rewritten: ActivityPage = {
    ...page,
    seoTitle: rw(page.seoTitle),
    seoDescription: rw(page.seoDescription),
    package: nextPkg,
    faqs,
  };
  // Display-only: Scope A exact CSV replacements after the bundled-fee rewrite.
  // Does not write the DB. Checkout for these four slugs is updated in pricing.ts
  // to add the £100 Companies House fee on top of £450 (total £550).
  if (!SCOPE_A_FEE_WORDING_SLUGS.has(rewritten.slug)) return rewritten;
  const sw = applyScopeAFeeWording;
  return {
    ...rewritten,
    seoTitle: sw(rewritten.seoTitle),
    seoDescription: sw(rewritten.seoDescription),
    package: {
      ...rewritten.package,
      priceNote: sw(rewritten.package.priceNote),
      includes: rewritten.package.includes.map(sw),
      notIncluded: rewritten.package.notIncluded.map(sw),
    },
    faqs: rewritten.faqs.map((f) => ({
      ...f,
      question: sw(f.question),
      answer: sw(f.answer),
    })),
  };
}

const SCOPE_A_META_PATHS = new Set([
  "/activity/affiliate-marketing",
  "/activity/freelancers-consultants",
  "/activity/translation-localization",
  "/activity/youtube-creators",
  "/en/activity/affiliate-marketing",
  "/en/activity/freelancers-consultants",
  "/en/activity/translation-localization",
  "/en/activity/youtube-creators",
]);

type ScopeAExactMeta = {
  title?: string;
  og_title?: string;
  meta_description?: string;
  og_description?: string;
};

const SCOPE_A_EXACT_META: Record<string, ScopeAExactMeta> = {
  "/activity/affiliate-marketing": {
    title: `باقة Ltd للتسويق بالعمولة | £450 + £100 رسم السجل`,
    og_title: `باقة Ltd للتسويق بالعمولة | £450 + £100 رسم السجل`,
  },
  "/activity/freelancers-consultants": {
    title: `باقة شركة للفريلانسر والاستشارات | £450 + £100 رسم السجل`,
    og_title: `باقة شركة للفريلانسر والاستشارات | £450 + £100 رسم السجل`,
  },
  "/activity/translation-localization": {
    title: `باقة مكتب ترجمة وتعريب في بريطانيا | £450 + £100 رسم السجل`,
    og_title: `باقة مكتب ترجمة وتعريب في بريطانيا | £450 + £100 رسم السجل | Eteform`,
  },
  "/activity/youtube-creators": {
    title: `باقة شركة يوتيوب وصناع محتوى | £450 + £100 رسم السجل`,
    og_title: `باقة شركة يوتيوب وصناع محتوى | £450 + £100 رسم السجل`,
  },
  "/en/activity/affiliate-marketing": {
    title: `UK affiliate company | £450 + £100 CH fee | Eteform`,
    og_title: `UK affiliate company | £450 + £100 CH fee | Eteform`,
    meta_description: `UK company for affiliate publishers, comparison and coupon sites paid by commission, with clear ad labelling. £450 + £100 Companies House fee separate.`,
    og_description: `UK company for affiliate publishers, comparison and coupon sites paid by commission, with clear ad labelling. £450 + £100 Companies House fee separate.`,
  },
  "/en/activity/freelancers-consultants": {
    title: `UK freelancer and consultant package | £450 + £100 CH fee`,
    og_title: `UK freelancer and consultant package | £450 + £100 CH fee`,
    meta_description: `UK company package for freelancers and consultants who need a UK Ltd for international invoicing. £450 + £100 Companies House fee separate.`,
    og_description: `UK company package for freelancers and consultants who need a UK Ltd for international invoicing. £450 + £100 Companies House fee separate.`,
  },
  "/en/activity/translation-localization": {
    title: `Translation agency UK Ltd | £450 + £100 CH fee | Eteform`,
    og_title: `Translation agency UK Ltd | £450 + £100 CH fee | Eteform`,
    meta_description: `Translation offices and localisation teams: SIC 74300, project records, and how you certify your own translations. £450 + £100 Companies House fee separate.`,
    og_description: `Translation offices and localisation teams: SIC 74300, project records, and how you certify your own translations. £450 + £100 Companies House fee separate.`,
  },
  "/en/activity/youtube-creators": {
    title: `UK YouTuber and creator package | £450 + £100 CH fee`,
    og_title: `UK YouTuber and creator package | £450 + £100 CH fee`,
    meta_description: `UK company package for creators who need a UK Ltd to invoice brand deals and channel income. £450 + £100 Companies House fee separate.`,
    og_description: `UK company package for creators who need a UK Ltd to invoice brand deals and channel income. £450 + £100 Companies House fee separate.`,
  },
};

function scopeAMetaPath(meta: { alternates?: { canonical?: unknown } }, fallbackPaths: string[] = []): string | undefined {
  const raw = meta.alternates?.canonical;
  const s =
    typeof raw === "string"
      ? raw
      : raw instanceof URL
        ? raw.toString()
        : (raw as { url?: string | URL } | null | undefined)?.url?.toString();
  if (s) {
    try {
      const p = new URL(s, "https://eteform.com").pathname.replace(/\/+$/, "");
      return p || "/";
    } catch {
      /* fall through */
    }
  }
  return fallbackPaths[0];
}

/** Final display-only pass so crawl8/crawl10 titles and truncated meta match Scope A exactly. */
export function applyScopeAFeeMeta<T extends {
  title?: unknown;
  description?: unknown;
  alternates?: { canonical?: unknown };
  openGraph?: Record<string, unknown>;
  twitter?: Record<string, unknown>;
}>(meta: T, fallbackPaths: string[] = []): T {
  const path = scopeAMetaPath(meta, fallbackPaths);
  if (!path || !SCOPE_A_META_PATHS.has(path)) return meta;
  const exact = SCOPE_A_EXACT_META[path] || {};
  const out: T = { ...meta };
  const og =
    meta.openGraph && typeof meta.openGraph === "object"
      ? { ...meta.openGraph }
      : undefined;
  const tw =
    meta.twitter && typeof meta.twitter === "object"
      ? { ...meta.twitter }
      : undefined;
  const titleRaw =
    typeof out.title === "string"
      ? out.title
      : out.title && typeof out.title === "object"
        ? String((out.title as { absolute?: string; default?: string }).absolute || (out.title as { default?: string }).default || "")
        : "";
  const nextTitle = exact.title || (titleRaw ? applyScopeAFeeWording(titleRaw) : titleRaw);
  if (nextTitle && nextTitle !== titleRaw) {
    (out as { title?: unknown }).title = { absolute: nextTitle };
  }
  const ogTitleWanted = exact.og_title || nextTitle;
  if (og && ogTitleWanted) og.title = ogTitleWanted;
  if (tw && ogTitleWanted) tw.title = ogTitleWanted;
  const descRaw = typeof out.description === "string" ? out.description : "";
  let nextDesc = descRaw ? applyScopeAFeeWording(descRaw) : descRaw;
  if (exact.meta_description) nextDesc = exact.meta_description;
  if (nextDesc) (out as { description?: unknown }).description = nextDesc;
  const ogDescWanted = exact.og_description || nextDesc;
  if (og && ogDescWanted) og.description = ogDescWanted;
  if (tw && ogDescWanted) tw.description = ogDescWanted;
  if (og) (out as { openGraph?: unknown }).openGraph = og;
  if (tw) (out as { twitter?: unknown }).twitter = tw;
  return out;
}
