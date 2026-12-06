import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IndiaArticle } from "@/lib/india-service-render";
import {
  englishCountryPath,
  isPublishedLocalCountryPath,
  localCountryPath,
  publishedCountry,
  publishedLocalParams,
  publishedSourceMeta,
} from "@/lib/published-country-catalog";
import { readPublishedCountrySource } from "@/lib/published-country-source";
import { absoluteUrl } from "@/lib/site";
import { absolutePageSocialMeta } from "@/lib/seo";
import { seoLangTag } from "@/lib/seo-lang-tag";

export const dynamicParams = false;

export function generateStaticParams() {
  return publishedLocalParams();
}

type Props = { params: Promise<{ code: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { code, slug } = await params;
  const path = localCountryPath(slug, code);
  if (!isPublishedLocalCountryPath(path)) return {};
  const country = publishedCountry(slug);
  if (!country) return {};
  const source = readPublishedCountrySource(slug, code);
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
    alternates: { canonical: absoluteUrl(path), languages },
    robots: { index: true, follow: true },
    ...absolutePageSocialMeta({
      title: meta.title,
      description: meta.description,
      url: absoluteUrl(path),
    }),
  };
}

export default async function PublishedLocalCountryPage({ params }: Props) {
  const { code, slug } = await params;
  const path = localCountryPath(slug, code);
  if (!isPublishedLocalCountryPath(path)) notFound();
  const source = readPublishedCountrySource(slug, code);
  const rtl = code === "ar" || code === "ur" || code === "fa";
  return (
    <section className="eteform-page">
      <article
        lang={seoLangTag(code)}
        dir={rtl ? "rtl" : "ltr"}
        className="prose-guide"
      >
        <IndiaArticle source={source} mode="full" />
      </article>
    </section>
  );
}
