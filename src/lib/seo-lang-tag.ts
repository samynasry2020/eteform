/**
 * Map internal content / UI language codes to HTML lang + hreflang BCP47 tags
 * that site auditors accept. Keep URL path segments unchanged (e.g. /lang/cnr/…).
 *
 * Ahrefs flags bare `cnr` (ISO 639-3 Montenegrin) as invalid for html lang /
 * hreflang. `sr-ME` is the regional tag auditors recognize for Montenegro.
 */
export function seoLangTag(code: string): string {
  const c = String(code || "")
    .trim()
    .toLowerCase();
  if (c === "cnr") return "sr-ME";
  return c;
}
