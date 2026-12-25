/**
 * Countries whose English page and country-language page are unique drafts,
 * not a renamed copy of another country. English-only entries are official-English countries.
 */
import { clampMetaDescription, clampMetaTitle } from "@/lib/seo-clamp";

export type PublishedCountry = {
  slug: string;
  iso: string;
  nameEn: string;
  nameAr: string;
  /** Language shown when this ISO is the visitor country and they have not chosen yet. */
  ipLang: string | null;
  langs: { code: string; label: string }[];
};

export const PUBLISHED_COUNTRIES: PublishedCountry[] = [
  { slug: "albania", iso: "AL", nameEn: "Albania", nameAr: "ألبانيا", ipLang: "sq", langs: [{ code: "en", label: "English" }, { code: "sq", label: "Shqip" }] },
  { slug: "finland", iso: "FI", nameEn: "Finland", nameAr: "فنلندا", ipLang: "fi", langs: [{ code: "en", label: "English" }, { code: "fi", label: "Suomi" }] },
  { slug: "cameroon", iso: "CM", nameEn: "Cameroon", nameAr: "الكاميرون", ipLang: "fr", langs: [{ code: "en", label: "English" }, { code: "fr", label: "Français" }] },
  { slug: "senegal", iso: "SN", nameEn: "Senegal", nameAr: "السنغال", ipLang: "fr", langs: [{ code: "en", label: "English" }, { code: "fr", label: "Français" }] },
  { slug: "luxembourg", iso: "LU", nameEn: "Luxembourg", nameAr: "لوكسمبورغ", ipLang: "fr", langs: [{ code: "en", label: "English" }, { code: "fr", label: "Français" }] },
  { slug: "cyprus", iso: "CY", nameEn: "Cyprus", nameAr: "قبرص", ipLang: "el", langs: [{ code: "en", label: "English" }, { code: "el", label: "Ελληνικά" }] },
  { slug: "botswana", iso: "BW", nameEn: "Botswana", nameAr: "بوتسوانا", ipLang: null, langs: [{ code: "en", label: "English" }] },
  { slug: "tanzania", iso: "TZ", nameEn: "Tanzania", nameAr: "تنزانيا", ipLang: "sw", langs: [{ code: "en", label: "English" }, { code: "sw", label: "Kiswahili" }] },
  { slug: "moldova", iso: "MD", nameEn: "Moldova", nameAr: "مولدوفا", ipLang: "ro", langs: [{ code: "en", label: "English" }, { code: "ro", label: "Română" }] },
  { slug: "mauritius", iso: "MU", nameEn: "Mauritius", nameAr: "موريشيوس", ipLang: null, langs: [{ code: "en", label: "English" }] },
  { slug: "rwanda", iso: "RW", nameEn: "Rwanda", nameAr: "رواندا", ipLang: "rw", langs: [{ code: "en", label: "English" }, { code: "fr", label: "Français" }, { code: "rw", label: "Kinyarwanda" }] },
  { slug: "malta", iso: "MT", nameEn: "Malta", nameAr: "مالطا", ipLang: "mt", langs: [{ code: "en", label: "English" }, { code: "mt", label: "Malti" }] },
  { slug: "estonia", iso: "EE", nameEn: "Estonia", nameAr: "إستونيا", ipLang: "et", langs: [{ code: "en", label: "English" }, { code: "et", label: "Eesti" }] },
  { slug: "latvia", iso: "LV", nameEn: "Latvia", nameAr: "لاتفيا", ipLang: "lv", langs: [{ code: "en", label: "English" }, { code: "lv", label: "Latviešu" }] },
  { slug: "lithuania", iso: "LT", nameEn: "Lithuania", nameAr: "ليتوانيا", ipLang: "lt", langs: [{ code: "en", label: "English" }, { code: "lt", label: "Lietuvių" }] },
  { slug: "namibia", iso: "NA", nameEn: "Namibia", nameAr: "ناميبيا", ipLang: null, langs: [{ code: "en", label: "English" }] },
  { slug: "uganda", iso: "UG", nameEn: "Uganda", nameAr: "أوغندا", ipLang: "sw", langs: [{ code: "en", label: "English" }, { code: "sw", label: "Kiswahili" }] },
  { slug: "zambia", iso: "ZM", nameEn: "Zambia", nameAr: "زامبيا", ipLang: null, langs: [{ code: "en", label: "English" }] },
  { slug: "zimbabwe", iso: "ZW", nameEn: "Zimbabwe", nameAr: "زيمبابوي", ipLang: null, langs: [{ code: "en", label: "English" }] },
  { slug: "slovakia", iso: "SK", nameEn: "Slovakia", nameAr: "سلوفاكيا", ipLang: "sk", langs: [{ code: "en", label: "English" }, { code: "sk", label: "Slovenčina" }] },
  { slug: "slovenia", iso: "SI", nameEn: "Slovenia", nameAr: "سلوفينيا", ipLang: "sl", langs: [{ code: "en", label: "English" }, { code: "sl", label: "Slovenščina" }] },
  { slug: "serbia", iso: "RS", nameEn: "Serbia", nameAr: "صربيا", ipLang: "sr", langs: [{ code: "en", label: "English" }, { code: "sr", label: "Srpski" }] },
  { slug: "andorra", iso: "AD", nameEn: "Andorra", nameAr: "أندورا", ipLang: "ca", langs: [{ code: "en", label: "English" }, { code: "ca", label: "Català" }] },
  { slug: "fiji", iso: "FJ", nameEn: "Fiji", nameAr: "فيجي", ipLang: null, langs: [{ code: "en", label: "English" }] },
  { slug: "brunei", iso: "BN", nameEn: "Brunei", nameAr: "بروناي", ipLang: "ms", langs: [{ code: "en", label: "English" }, { code: "ms", label: "Bahasa Melayu" }] },
  { slug: "kazakhstan", iso: "KZ", nameEn: "Kazakhstan", nameAr: "كازاخستان", ipLang: "ru", langs: [{ code: "en", label: "English" }, { code: "ru", label: "Русский" }] },
  { slug: "croatia", iso: "HR", nameEn: "Croatia", nameAr: "كرواتيا", ipLang: "hr", langs: [{ code: "en", label: "English" }, { code: "hr", label: "Hrvatski" }] },
  { slug: "gambia", iso: "GM", nameEn: "Gambia", nameAr: "غامبيا", ipLang: null, langs: [{ code: "en", label: "English" }] },
  { slug: "greece", iso: "GR", nameEn: "Greece", nameAr: "اليونان", ipLang: "el", langs: [{ code: "en", label: "English" }, { code: "el", label: "Ελληνικά" }] },
  { slug: "guatemala", iso: "GT", nameEn: "Guatemala", nameAr: "غواتيمالا", ipLang: "es", langs: [{ code: "en", label: "English" }, { code: "es", label: "Español" }] },
  { slug: "guyana", iso: "GY", nameEn: "Guyana", nameAr: "غيانا", ipLang: null, langs: [{ code: "en", label: "English" }] },
  { slug: "honduras", iso: "HN", nameEn: "Honduras", nameAr: "هندوراس", ipLang: "es", langs: [{ code: "en", label: "English" }, { code: "es", label: "Español" }] },
  { slug: "hungary", iso: "HU", nameEn: "Hungary", nameAr: "المجر", ipLang: "hu", langs: [{ code: "en", label: "English" }, { code: "hu", label: "Magyar" }] },
  { slug: "iceland", iso: "IS", nameEn: "Iceland", nameAr: "آيسلندا", ipLang: null, langs: [{ code: "en", label: "English" }] },
  { slug: "indonesia", iso: "ID", nameEn: "Indonesia", nameAr: "إندونيسيا", ipLang: "id", langs: [{ code: "en", label: "English" }, { code: "id", label: "Bahasa Indonesia" }] },
  { slug: "jamaica", iso: "JM", nameEn: "Jamaica", nameAr: "جامايكا", ipLang: null, langs: [{ code: "en", label: "English" }] },
  { slug: "japan", iso: "JP", nameEn: "Japan", nameAr: "اليابان", ipLang: "ja", langs: [{ code: "en", label: "English" }, { code: "ja", label: "日本語" }] },
  { slug: "liechtenstein", iso: "LI", nameEn: "Liechtenstein", nameAr: "ليختنشتاين", ipLang: "de", langs: [{ code: "en", label: "English" }, { code: "de", label: "Deutsch" }] },
  { slug: "madagascar", iso: "MG", nameEn: "Madagascar", nameAr: "مدغشقر", ipLang: "fr", langs: [{ code: "en", label: "English" }, { code: "fr", label: "Français" }] },
  { slug: "malawi", iso: "MW", nameEn: "Malawi", nameAr: "مالاوي", ipLang: null, langs: [{ code: "en", label: "English" }] },
  { slug: "maldives", iso: "MV", nameEn: "Maldives", nameAr: "جزر المالديف", ipLang: null, langs: [{ code: "en", label: "English" }] },
  { slug: "mali", iso: "ML", nameEn: "Mali", nameAr: "مالي", ipLang: "fr", langs: [{ code: "en", label: "English" }, { code: "fr", label: "Français" }] },
  { slug: "monaco", iso: "MC", nameEn: "Monaco", nameAr: "موناكو", ipLang: "fr", langs: [{ code: "en", label: "English" }, { code: "fr", label: "Français" }] },
  { slug: "montenegro", iso: "ME", nameEn: "Montenegro", nameAr: "الجبل الأسود", ipLang: "cnr", langs: [{ code: "en", label: "English" }, { code: "cnr", label: "Crnogorski" }] },
];

const BY_SLUG = new Map(PUBLISHED_COUNTRIES.map((country) => [country.slug, country]));
const BY_ISO = new Map(PUBLISHED_COUNTRIES.map((country) => [country.iso, country]));

export function publishedCountry(slug: string): PublishedCountry | undefined {
  return BY_SLUG.get(slug);
}

export function englishCountryPath(slug: string): string {
  return `/from/${slug}`;
}

export function localCountryPath(slug: string, lang: string): string {
  return `/lang/${lang}/${slug}`;
}

export function isPublishedLocalCountryPath(pathname: string): boolean {
  const path = (pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname).toLowerCase();
  const match = path.match(/^\/lang\/([a-z]{2,3})\/([a-z0-9-]+)$/);
  if (!match) return false;
  const country = BY_SLUG.get(match[2]);
  if (!country) return false;
  return country.langs.some((lang) => lang.code === match[1] && lang.code !== "en");
}

/** First visit to the site root, before an explicit language choice. */
export function ipLandingPath(countryCode: string | null | undefined): string | null {
  if (!countryCode) return null;
  const country = BY_ISO.get(countryCode.trim().toUpperCase());
  if (!country?.ipLang) return null;
  return localCountryPath(country.slug, country.ipLang);
}

export function publishedLocalParams(): { code: string; slug: string }[] {
  const params: { code: string; slug: string }[] = [];
  for (const country of PUBLISHED_COUNTRIES) {
    for (const lang of country.langs) {
      if (lang.code === "en") continue;
      params.push({ code: lang.code, slug: country.slug });
    }
  }
  return params;
}

export function publishedSourceMeta(source: string): { title: string; description: string; h1: string } {
  const title = clampMetaTitle(source.match(/^Title:\s*(.+)$/m)?.[1]?.trim() || "");
  const rawDescription = source.match(/^Meta:\s*(.+)$/m)?.[1]?.trim() || title;
  const description = clampMetaDescription(rawDescription, "en", 155);
  const h1 = source.match(/^H1:\s*(.+)$/m)?.[1]?.trim() || title;
  return { title, description, h1 };
}

export type LanguageMenuGroup = {
  code: string;
  label: string;
  links: { href: string; label: string }[];
};

export function languageMenuGroups(): LanguageMenuGroup[] {
  const groups = new Map<string, LanguageMenuGroup>();
  for (const country of PUBLISHED_COUNTRIES) {
    for (const lang of country.langs) {
      if (lang.code === "en") continue;
      const group = groups.get(lang.code) ?? { code: lang.code, label: lang.label, links: [] };
      group.links.push({
        href: localCountryPath(country.slug, lang.code),
        label: country.nameEn,
      });
      groups.set(lang.code, group);
    }
  }
  return [...groups.values()].sort((a, b) => a.label.localeCompare(b.label, "en"));
}
