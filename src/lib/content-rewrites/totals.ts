/**
 * SEO deep-audit fix package, item 2d (12 Nov 2026, approved by Samy:
 * «المجاميع تتشال من الموقع كله»). Removes the summed "year-one total" from
 * WordPress guide copy; the itemised fees stay. Exact strings only, per
 * totals-occurrences.csv (T-GUIDE). The calculator and the holding-company
 * guide totals are on hold and are not listed here.
 */
const REMOVALS: Array<[string, string]> = [
  [" (إجمالي البداية النموذجي لباقة البداية حوالي £580)", ""],
  [" (إجمالي البداية النموذجي حوالي £580)", ""],
  ["، فيكون إجمالي البداية النموذجي حوالي £580.", "."],
  [" (حوالي £580 إجمالي البداية)", ""],
];

export function removeYearOneTotals(s: string): string {
  if (!s || !s.includes("£580")) return s;
  let out = s;
  for (const [a, b] of REMOVALS) out = out.split(a).join(b);
  return out;
}
