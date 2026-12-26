import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IndiaArticle } from "@/lib/india-service-render";
import {
  PUBLISHED_COUNTRIES,
  englishCountryPath,
  localCountryPath,
  publishedCountry,
  publishedSourceMeta,
} from "@/lib/published-country-catalog";
import { readPublishedCountrySource } from "@/lib/published-country-source";
import { absoluteUrl } from "@/lib/site";
import { absolutePageSocialMeta } from "@/lib/seo";
import { seoLangTag } from "@/lib/seo-lang-tag";
import { applySeoRewrite } from "@/lib/seo-rewrites-2026-11-10";
import { applyCrawl8Meta } from "@/lib/seo-crawl8-2026-11-19";

export const dynamicParams = false;

export function generateStaticParams() {
  return PUBLISHED_COUNTRIES.map((country) => ({ slug: country.slug }));
}

type Props = { params: Promise<{ slug: string }> };

async function generateMetadataBase({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const country = publishedCountry(slug);
  if (!country) return {};
  const source = readPublishedCountrySource(slug, "en");
  const meta = publishedSourceMeta(source);
  const languages: Record<string, string> = {
    en: absoluteUrl(englishCountryPath(slug)),
    "x-default": absoluteUrl(englishCountryPath(slug)),
  };
  for (const lang of country.langs) {
    if (lang.code === "en") continue;
    // hreflang key may differ from URL path code (e.g. cnr → sr-ME).
    languages[seoLangTag(lang.code)] = absoluteUrl(
      localCountryPath(slug, lang.code),
    );
  }
  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: absoluteUrl(englishCountryPath(slug)),
      languages,
    },
    robots: { index: true, follow: true },
    ...absolutePageSocialMeta({
      title: meta.title,
      description: meta.description,
      url: absoluteUrl(englishCountryPath(slug)),
    }),
  };
}

export default async function PublishedEnglishCountryPage({ params }: Props) {
  const { slug } = await params;
  if (!publishedCountry(slug)) notFound();
  const source = readPublishedCountrySource(slug, "en");
  return (
    <section className="eteform-page">
      <article lang="en" dir="ltr" className="prose-guide">
        <IndiaArticle source={source} mode="full" inlineBold />
      </article>
    </section>
  );
}


async function generateMetadataPreCrawl8(
  ...args: Parameters<typeof generateMetadataBase>
): Promise<Metadata> {
  // SEO rewrite sheet 2026-11-10 (exact wording) keyed by canonical path.
  return applySeoRewrite(await generateMetadataBase(...args));
}

// Crawl #8 metadata (19 Nov 2026): exact reviewed title/description, applied only while live OLD still matches.
export async function generateMetadata(
  ...args: Parameters<typeof generateMetadataPreCrawl8>
) {
  return applyCrawl8Meta(await generateMetadataPreCrawl8(...args));
}
