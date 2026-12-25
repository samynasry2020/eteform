import type { SiteLocale } from "@/lib/locale";

/** SERP-safe meta length (~155 visible chars). Truncate on a word boundary. */
export function clampMetaDescription(
  text: string,
  locale: SiteLocale = "ar",
  max = 155,
): string {
  const raw = (text || "").replace(/\s+/g, " ").trim();
  if ([...raw].length <= max) return raw;
  const chars = [...raw];
  const sep = locale === "ar" ? /[\s،۔.؛:]/ : /[\s,.;:،،]/;
  let cut = max - 1;
  while (cut > Math.floor(max * 0.6)) {
    if (sep.test(chars[cut] || "")) break;
    cut -= 1;
  }
  // CJK/Greek/etc. text may have no word separator: cut at the max itself
  // instead of collapsing to 60% of max.
  if (!sep.test(chars[cut] || "")) cut = max - 1;
  return `${chars.slice(0, cut).join("").replace(/[\s،۔.,;:]+$/u, "")}…`;
}

/** SERP-safe <title> length (<=60 chars). Drop the trailing brand first. */
export function clampMetaTitle(text: string, max = 60): string {
  let t = (text || "").replace(/\s+/g, " ").trim();
  if ([...t].length <= max) return t;
  const withoutBrand = t.replace(/\s*[|·•]\s*(?:ETEFORM|Eteform(?:\.com(?:\s*Ltd)?)?)\s*$/i, "").trim();
  if (withoutBrand && [...withoutBrand].length <= max) return withoutBrand;
  const chars = [...(withoutBrand || t)];
  let cut = max - 1;
  while (cut > Math.min(40, Math.floor(max * 0.7))) {
    if (/[\s,.;:|·•،،]/.test(chars[cut] || "")) break;
    cut -= 1;
  }
  if (!/[\s,.;:|·•،،]/.test(chars[cut] || "")) cut = max - 1;
  return chars.slice(0, cut).join("").replace(/[\s,.;:|·•،،]+$/u, "").trim();
}

/** Clamp title/description (and OG/Twitter mirrors) on any Next Metadata object. */
