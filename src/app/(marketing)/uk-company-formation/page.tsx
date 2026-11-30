import type { Metadata } from "next";
import Link from "next/link";
import { ContentHero, PageFaqs } from "@/components/site/content-page";
import {
  JsonLdScript,
  breadcrumbJsonLd,
  faqJsonLd,
  organizationRef,
  serviceJsonLd,
} from "@/components/seo/json-ld";
import { MdParagraphs, mdPlain } from "@/components/site/md-paragraphs";
import {
  FORMATION_AR,
  FORMATION_EN,
  P1B_INTRO_ENABLED,
  P1B_INTRO_SWAP,
  type FormationBlock,
} from "@/lib/formation-final-content";
import { getRequestLocale, withLocalePrefix } from "@/lib/i18n";
import { linkifyMarkdownAndPaths } from "@/lib/linkify-internal-paths";
import type { SiteLocale } from "@/lib/locale";
import { brandMedia } from "@/lib/page-media";
import { pageSocialMeta } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import { applyCrawl8Meta } from "@/lib/seo-crawl8-2026-11-19";

/*
 * Item I (staging only): /uk-company-formation rebuilt from the Content
 * Writer finals. Revert this commit to restore the previous page.
 */

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const PATH = "/uk-company-formation";

const HEAD_TERM_STEPS_DESCRIPTION = {
  ar: "خطوة بخطوة: اختيار الاسم ورموز SIC والمديرين والتحقق من الهوية والعنوان المسجّل، والمستندات المطلوبة، ومتى تصدر شهادة التأسيس ويصل رقم UTR من HMRC.",
  en: "Step by step: name, SIC codes, directors, identity verification, UK registered office, the documents you need, and when the certificate and UTR arrive.",
} as const;

async function generateMetadataPreCrawl8({
  searchParams,
}: PageProps): Promise<Metadata> {
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  const c = isEn ? FORMATION_EN : FORMATION_AR;
  // meta.final.md titles already carry " | Eteform"; absolute avoids doubling.
  return {
    title: { absolute: c.title },
    description: c.description,
    keywords: isEn
      ? [
          "Companies House registration steps",
          "IN01 filing process",
          "UK Ltd certificate timing",
          "SIC codes for UK company",
          "registered office requirements",
        ]
      : [
          "خطوات التسجيل لدى Companies House",
          "نموذج IN01",
          "مدة تسجيل Ltd",
          "رموز SIC",
          "العنوان المسجّل",
        ],
    ...pageSocialMeta({
      title: c.title,
      description: c.description,
      url: PATH,
      locale,
      image: brandMedia.ukFormation.og,
    }),
  };
}

function hrefFor(href: string, locale: SiteLocale): string {
  return withLocalePrefix(href.replace(/^\/en(?=\/|$)/, "") || "/", locale);
}

function Blocks({
  blocks,
  locale,
}: {
  blocks: FormationBlock[];
  locale: SiteLocale;
}) {
  return (
    <>
      {blocks.map((b, i) => {
        if (b.t === "p") {
          return <MdParagraphs key={i} paragraphs={[b.text]} locale={locale} />;
        }
        if (b.t === "h3") {
          return (
            <h3
              key={i}
              className="pt-2 text-xl font-bold text-[var(--eteform-heading)]"
            >
              {b.text}
            </h3>
          );
        }
        if (b.t === "ul") {
          return (
            <ul key={i} className="list-disc space-y-2 ps-6">
              {b.items.map((item) => (
                <li key={item}>{linkifyMarkdownAndPaths(item, locale)}</li>
              ))}
            </ul>
          );
        }
        return (
          <div key={i} className="flex flex-wrap gap-3 pt-2">
            {b.links.map((l, j) => {
              const cls = j === 0 ? "btn btn-gold" : "btn btn-outline-gold";
              // WhatsApp tracking links (/api/track/wa) and external URLs stay as-is.
              if (/^https?:\/\//.test(l.href) || l.href.startsWith("/api/")) {
                return (
                  <a
                    key={l.href}
                    href={l.href}
                    className={cls}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {l.label}
                  </a>
                );
              }
              return (
                <Link key={l.href} href={hrefFor(l.href, locale)} className={cls}>
                  {l.label}
                </Link>
              );
            })}
          </div>
        );
      })}
    </>
  );
}

export default async function UkCompanyFormationPage({
  searchParams,
}: PageProps) {
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  const L = (path: string) => withLocalePrefix(path, locale);
  const c = isEn ? FORMATION_EN : FORMATION_AR;
  const pageUrl = absoluteUrl(L(PATH));
  const firstP = c.intro.find((b) => b.t === "p");
  const lead = firstP && firstP.t === "p" ? firstP.text : "";
  // CW-COPY-B P1B-A01/E01: swap the intro paragraph only while the switch is on (held: off).
  const introSwap = P1B_INTRO_SWAP[isEn ? "en" : "ar"];
  const restIntro = c.intro
    .filter((b) => b !== firstP)
    .map((b) =>
      P1B_INTRO_ENABLED && b.t === "p" && b.text === introSwap.before
        ? { ...b, text: introSwap.after }
        : b,
    );
  const body = c.sections.slice(0, -1);
  const closing = c.sections.slice(-1);
  const sectionClass =
    "mt-10 max-w-3xl space-y-4 leading-8 text-[var(--eteform-muted)]";

  return (
    <div className="eteform-page eteform-ukf">
      <JsonLdScript
        data={[
          breadcrumbJsonLd([
            { name: isEn ? "Home" : "الرئيسية", url: L("/") },
            {
              name: isEn
                ? "Companies House registration steps"
                : "خطوات التسجيل لدى Companies House",
              url: L(PATH),
            },
          ]),
          serviceJsonLd({
            name: isEn
              ? "Companies House registration steps"
              : "خطوات التسجيل لدى Companies House",
            description: c.description,
            url: L(PATH),
            price: "450",
            priceCurrency: "GBP",
            image: brandMedia.ukFormation.og,
            category: "UK Company Formation",
          }),
          {
            ...faqJsonLd(
              c.faqs.map((f) => ({
                question: f.question,
                answer: f.answer.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"),
              })),
              { max: 14 },
            ),
            "@id": `${pageUrl}#faq`,
            url: pageUrl,
            inLanguage: locale,
            publisher: organizationRef(),
          },
        ]}
      />
      <ContentHero locale={locale} title={c.h1} lead={mdPlain(lead)} />
      <section className="mt-8 max-w-3xl space-y-4 leading-8 text-[var(--eteform-muted)]">
        <Blocks blocks={restIntro} locale={locale} />
      </section>
      {body.map((s) => (
        <section key={s.h2} className={sectionClass}>
          <h2 className="text-2xl font-extrabold text-[var(--eteform-heading)]">
            {s.h2}
          </h2>
          <Blocks blocks={s.blocks} locale={locale} />
        </section>
      ))}
      <PageFaqs title={c.faqTitle} items={c.faqs} locale={locale} />
      {closing.map((s) => (
        <section key={s.h2} className={sectionClass}>
          <h2 className="text-2xl font-extrabold text-[var(--eteform-heading)]">
            {s.h2}
          </h2>
          <Blocks blocks={s.blocks} locale={locale} />
        </section>
      ))}
    </div>
  );
}

// Crawl #8 metadata (19 Nov 2026): exact reviewed title/description, applied only while live OLD still matches.
export async function generateMetadata(
  ...args: Parameters<typeof generateMetadataPreCrawl8>
) {
  const meta = applyCrawl8Meta(await generateMetadataPreCrawl8(...args));
  // Head-term 25 Nov 2026 (STAGING-REVIEW.md 3f): steps-page description = og = twitter. EN pending Translator.
  const locale = await getRequestLocale(args[0].searchParams);
  const d = locale === "en" ? HEAD_TERM_STEPS_DESCRIPTION.en : HEAD_TERM_STEPS_DESCRIPTION.ar;
  return {
    ...meta,
    description: d,
    openGraph: meta.openGraph ? { ...meta.openGraph, description: d } : meta.openGraph,
    twitter: meta.twitter ? { ...meta.twitter, description: d } : meta.twitter,
  };
}
