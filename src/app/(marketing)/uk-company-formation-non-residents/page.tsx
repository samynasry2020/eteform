import type { Metadata } from "next";
import Link from "next/link";
import {
  ContentHero,
  PageFaqs,
} from "@/components/site/content-page";
import {
  JsonLdScript,
  breadcrumbJsonLd,
  faqJsonLd,
  organizationRef,
} from "@/components/seo/json-ld";
import { MdParagraphs, mdPlain } from "@/components/site/md-paragraphs";
import { getRequestLocale, withLocalePrefix } from "@/lib/i18n";
import {
  HUB_AR,
  HUB_EN,
  type HubBlock,
} from "@/lib/non-resident-hub-content";
import { linkifyMarkdownAndPaths } from "@/lib/linkify-internal-paths";
import type { SiteLocale } from "@/lib/locale";
import { absoluteUrl } from "@/lib/site";
import { pageSocialMeta } from "@/lib/seo";
import {
  sanitizeOwnedFormationHeadDescription,
  sanitizeOwnedFormationHeadTitle,
} from "@/lib/head-term-sanitize";

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const PATH = "/uk-company-formation-non-residents";

export async function generateMetadata({
  searchParams,
}: PageProps): Promise<Metadata> {
  const locale = await getRequestLocale(searchParams);
  const c = locale === "en" ? HUB_EN : HUB_AR;
  const title = sanitizeOwnedFormationHeadTitle(c.title, PATH, locale);
  const description = sanitizeOwnedFormationHeadDescription(
    c.description,
    PATH,
    locale,
  );
  return {
    title: { absolute: title },
    description,
    ...pageSocialMeta({
      title,
      description,
      url: PATH,
      locale,
      exactDescription: true,
    }),
  };
}

function Blocks({
  blocks,
  locale,
}: {
  blocks: HubBlock[];
  locale: SiteLocale;
}) {
  return (
    <>
      {blocks.map((b, i) => {
        if (b.t === "p") {
          return <MdParagraphs key={i} paragraphs={[b.text]} locale={locale} />;
        }
        if (b.t === "strong") {
          return (
            <p key={i}>
              <strong className="text-[var(--eteform-heading)]">{b.text}</strong>
            </p>
          );
        }
        if (b.t === "ul" || b.t === "ol") {
          const lis = b.items.map((item) => (
            <li key={item}>{linkifyMarkdownAndPaths(item, locale)}</li>
          ));
          return b.t === "ul" ? (
            <ul key={i} className="list-disc space-y-2 ps-6">
              {lis}
            </ul>
          ) : (
            <ol key={i} className="list-decimal space-y-2 ps-6">
              {lis}
            </ol>
          );
        }
        if (b.t !== "cta") return null;
        return (
          <div key={i} className="flex flex-wrap gap-3 pt-2">
            {b.links.map((l, j) =>
              /^https?:\/\//.test(l.href) ? (
                <a
                  key={l.href}
                  href={l.href}
                  className={j === 0 ? "btn btn-gold" : "btn btn-outline-gold"}
                  target="_blank"
                  rel="noreferrer"
                >
                  {l.label}
                </a>
              ) : (
                <Link
                  key={l.href}
                  href={withLocalePrefix(l.href.replace(/^\/en(?=\/|$)/, "") || "/", locale)}
                  className={j === 0 ? "btn btn-gold" : "btn btn-outline-gold"}
                >
                  {l.label}
                </Link>
              ),
            )}
          </div>
        );
      })}
    </>
  );
}

export default async function NonResidentHubPage({ searchParams }: PageProps) {
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  const L = (path: string) => withLocalePrefix(path, locale);
  const c = isEn ? HUB_EN : HUB_AR;
  const pageUrl = absoluteUrl(L(PATH));
  const firstP = c.intro.find((b) => b.t === "p");
  const lead = firstP && firstP.t === "p" ? firstP.text : "";
  const restIntro = c.intro.filter((b) => b !== firstP);

  return (
    <div className="eteform-page">
      <JsonLdScript
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${pageUrl}#webpage`,
            url: pageUrl,
            name: c.h1,
            description: c.description,
            inLanguage: locale,
            isPartOf: { "@id": "https://eteform.com/#website" },
            publisher: organizationRef(),
          },
          breadcrumbJsonLd([
            { name: c.breadcrumb.home, url: L("/") },
            { name: c.breadcrumb.formation, url: L("/uk-company-formation") },
            { name: c.breadcrumb.self, url: L(PATH) },
          ]),
          { ...faqJsonLd(c.faqs, { max: 15 }), inLanguage: locale },
        ]}
      />
      <ContentHero locale={locale} title={c.h1} lead={mdPlain(lead)} />
      <section className="mt-8 max-w-3xl space-y-4 leading-8 text-[var(--eteform-muted)]">
        <Blocks blocks={restIntro} locale={locale} />
      </section>
      {c.sections.map((s) => (
        <section
          key={s.h2}
          className="mt-10 max-w-3xl space-y-4 leading-8 text-[var(--eteform-muted)]"
        >
          <h2 className="text-2xl font-extrabold text-[var(--eteform-heading)]">
            {s.h2}
          </h2>
          <Blocks blocks={s.blocks} locale={locale} />
        </section>
      )).slice(0, -1)}
      <PageFaqs title={c.faqTitle} items={c.faqs} locale={locale} />
      {c.sections.slice(-1).map((s) => (
        <section
          key={s.h2}
          className="mt-10 max-w-3xl space-y-4 leading-8 text-[var(--eteform-muted)]"
        >
          <h2 className="text-2xl font-extrabold text-[var(--eteform-heading)]">
            {s.h2}
          </h2>
          <Blocks blocks={s.blocks} locale={locale} />
        </section>
      ))}
    </div>
  );
}
