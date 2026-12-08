/**
 * Render-time copy fixes from the 12 Nov 2026 SEO deep-audit package.
 *
 * Copy that lives outside the repo (Activity / CatalogCountry DB rows, the
 * WordPress guide posts) is passed through these rewriters when it is read, so
 * the approved wording ships and rolls back with the code, without a DB write.
 * Each package item adds one line below; remove the line to revert that item.
 */
import { rewriteRegistrationTime } from "./registration-time";
import { removeYearOneTotals } from "./totals";
import { removeVsComparisonLinks } from "./vs-links";
import { rewritePricing202611 } from "./pricing-2026-11";
import { removeWiseRevolut } from "./no-wise-revolut";
import { rewriteCw20261119 } from "./cw-20261119";
import { repointHeadTermMergedGuideLinks } from "./head-term-merge-links";

type Rewriter = (s: string) => string;

const REWRITERS: Rewriter[] = [
  (s) => rewriteRegistrationTime(s), // item 1: 24–48 → GOV.UK "usually registered within 24 hours"
  removeYearOneTotals, // item 2d: year-one totals removed from guide copy
  removeVsComparisonLinks, // item 3: /eteform-vs-* pages removed, drop the pointers
  rewritePricing202611, // pricing 2026-12: Founder £650 unify, CS01 £89 in guide / DB copy
  removeWiseRevolut, // 19 Nov 2026: Wise/Revolut/Payoneer removed (lists + reviewed lines)
  (s) => rewriteCw20261119(s), // 19 Nov 2026: one-founder ID-check breakdown (one director included)
  repointHeadTermMergedGuideLinks, // 25 Nov 2026 head-term merge: links to merged guides -> country page
];

export function applyContentRewrites(s: string): string;
export function applyContentRewrites(s: string | null | undefined): string | null | undefined;
export function applyContentRewrites(s: string | null | undefined) {
  if (!s) return s;
  let out = s;
  for (const fn of REWRITERS) out = fn(out);
  return out;
}

/** Applies the rewriters to every string inside a plain object/array. */
export function deepApplyContentRewrites<T>(value: T, skipKeys: ReadonlySet<string> = DEFAULT_SKIP): T {
  if (typeof value === "string") return applyContentRewrites(value) as unknown as T;
  if (Array.isArray(value)) return value.map((v) => deepApplyContentRewrites(v, skipKeys)) as unknown as T;
  if (value && typeof value === "object" && Object.getPrototypeOf(value) === Object.prototype) {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      out[k] = skipKeys.has(k) ? v : deepApplyContentRewrites(v, skipKeys);
    }
    return out as T;
  }
  return value;
}

const DEFAULT_SKIP: ReadonlySet<string> = new Set([
  "slug", "id", "href", "url", "link", "image", "imageUrl", "imageAlt", "canonical", "locale", "flag",
]);
