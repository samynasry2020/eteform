/**
 * Pricing 2026-12: unify Founder package at £650 (checkout / Package /
 * pricing.ts). Render-time fixes for copy that lives outside the repo
 * (WordPress guides, Activity / CatalogCountry rows). Narrow, exact patterns
 * only — Founder is changed only where "Founder"/"المؤسس" sits right next to
 * £595, so other £595 figures (if any) stay untouched. The £650 London-address
 * offer and £650 activity packages are never rewritten.
 */
const FOUNDER_RX: Array<[RegExp, string]> = [
  // "باقة المؤسس (£595)", "المؤسس £595", "«باقة المؤسس»</a> (£595"
  [/((?:Founder|المؤسس)(?:[»"”)]|<\/a>|\s|\(|:|،|—|-){0,6})£595(?![0-9,.])/g, "$1£650"],
  // "£595 Founder" / "£595 (Founder)"
  [/£595((?:\s|\(){1,3}(?:Founder|المؤسس))/g, "£650$1"],
];
const EXACT: Array<[string, string]> = [
  // CS01 service fee (canvas: CS01 £89 + £50 Companies House)
  ["أما £189 سنوياً فهو سعر خدمة Eteform لتقديم التصريح", "أما £89 سنوياً فهو سعر خدمة Eteform لتقديم التصريح"],
];

export function rewritePricing202611(s: string): string {
  if (!s) return s;
  let out = s;
  if (out.includes("£595")) for (const [rx, rep] of FOUNDER_RX) out = out.replace(rx, rep);
  for (const [a, b] of EXACT) if (out.includes(a)) out = out.split(a).join(b);
  return out;
}
