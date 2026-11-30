import "@/styles/pages/glossary.css";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContentCta, PageFaqs } from "@/components/site/content-page";
import {
  JsonLdScript,
  breadcrumbJsonLd,
  definedTermJsonLd,
  faqJsonLd,
  speakableJsonLd,
} from "@/components/seo/json-ld";
import { glossaryTerms, glossaryCategories } from "@/data/glossary";
import { glossaryEn } from "@/data/glossary-en";
import { getRequestLocale, withLocalePrefix } from "@/lib/i18n";
import { pageSocialMeta } from "@/lib/seo";

/** EN UI labels only — does not alter glossary source or JSON-LD name fields. */
function enGlossaryTermLabel(term: string): string {
  return term
    .replaceAll("لغير المقيمين", "for non-residents")
    .replaceAll("غير المقيمين", "non-residents");
}

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export function generateStaticParams() {
  return glossaryTerms.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
  searchParams,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  const term = glossaryTerms.find((t) => t.slug === slug);
  if (!term) return {};
  const en = glossaryEn(slug);
  const title = isEn
    ? en?.h1 || `What is ${term.term}? — UK Ltd registration glossary`
    : `ما هو ${term.term}؟ — قاموس تأسيس الشركات البريطانية`;
  const description = (
    isEn ? en?.directAnswer || term.directAnswer : term.directAnswer
  ).slice(0, 155);
  return {
    title: { absolute: `${title} | Eteform` },
    description,
    robots: { index: false, follow: true },
    keywords: isEn
      ? [term.term, "UK Ltd registration", "glossary", "Eteform"]
      : [term.term, "تسجيل شركة Ltd", "قاموس", "Eteform"],
    ...pageSocialMeta({
      title: `${title} | Eteform`,
      description,
      url: `/glossary/${term.slug}`,
      locale,
    }),
  };
}

export default async function GlossaryTermPage({
  params,
  searchParams,
}: Props) {
  const { slug } = await params;
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  const L = (path: string) => withLocalePrefix(path, locale);

  const term = glossaryTerms.find((t) => t.slug === slug);
  if (!term) notFound();

  const en = glossaryEn(slug);
  const displayH1 = isEn ? en?.h1 || `What is ${term.term}?` : term.h1;
  const displayAnswer = isEn
    ? en?.directAnswer || term.directAnswer
    : term.directAnswer;
  const displayDetails = isEn
    ? [
        en?.directAnswer,
        en?.shortDefinition ? `In short: ${en.shortDefinition}` : null,
        "Eteform helps UK residents and non-residents from any country form and maintain UK Ltd companies. See pricing and start formation when you are ready.",
      ]
        .filter(Boolean)
        .join(" ")
    : term.details;
  const displayExample = isEn
    ? `Example: a founder outside the UK forms a Ltd, receives a CRN and Certificate of Incorporation, then uses those documents for banking or payment onboarding. Always confirm current provider requirements.`
    : term.example;
  const displayFaqs = isEn
    ? [
        {
          question: `What is ${term.term} in UK Ltd registration?`,
          answer: displayAnswer,
        },
        {
          question: "Do I need to be a UK resident?",
          answer:
            "Usually no for forming a UK Ltd. You still need a UK registered office address and identity verification through.",
        },
      ]
    : term.faqs;

  const cat = glossaryCategories.find((c) => c.key === term.category);
  const catLabel = isEn
    ? cat?.labelEn || term.category
    : cat?.label || term.category;

  // Find prev/next within same category
  const sameCategory = glossaryTerms.filter(
    (t) => t.category === term.category,
  );
  const idx = sameCategory.findIndex((t) => t.slug === slug);
  const prev = idx > 0 ? sameCategory[idx - 1] : null;
  const next = idx < sameCategory.length - 1 ? sameCategory[idx + 1] : null;

  // Resolve related terms
  const related = term.relatedSlugs
    .map((s) => glossaryTerms.find((t) => t.slug === s))
    .filter(Boolean)
    .slice(0, 5);

  const relatedLabel = (label: string) =>
    isEn ? enGlossaryTermLabel(label) : label;

  return (
    <main>
      <JsonLdScript
        data={[
          definedTermJsonLd({
            name: term.term,
            description: displayAnswer,
            url: L(`/glossary/${term.slug}`),
            inSetUrl: L("/glossary"),
          }),
          ...(displayFaqs.length
            ? [
                faqJsonLd(
                  displayFaqs.map((f) => ({
                    question: f.question,
                    answer: f.answer,
                  })),
                ),
              ]
            : []),
          breadcrumbJsonLd([
            { name: isEn ? "Home" : "الرئيسية", url: L("/") },
            {
              name: isEn ? "Glossary" : "قاموس المصطلحات",
              url: L("/glossary"),
            },
            { name: term.term, url: L(`/glossary/${term.slug}`) },
          ]),
          speakableJsonLd({
            url: L(`/glossary/${term.slug}`),
            cssSelectors: [".glossary-direct-answer"],
          }),
        ]}
      />

      {/* Hero */}
      <section className="glossary-term-hero">
        <div className="glossary-term-hero-inner">
          <nav
            className="glossary-crumb"
            aria-label={isEn ? "Breadcrumb" : "مسار التنقل"}
          >
            <Link href={L("/")}>{isEn ? "Home" : "الرئيسية"}</Link>
            <span aria-hidden>/</span>
            <Link href={L("/glossary")}>
              {isEn ? "Glossary" : "قاموس المصطلحات"}
            </Link>
            <span aria-hidden>/</span>
            <span>{relatedLabel(term.term)}</span>
          </nav>
          <p className="text-sm font-semibold tracking-wide text-[var(--eteform-gold)]">
            {catLabel}
          </p>
          <h1>{displayH1}</h1>
        </div>
      </section>

      {/* Body */}
      <section className="glossary-term-body">
        {/* Direct answer */}
        <p className="glossary-direct-answer">{displayAnswer}</p>

        {/* التفاصيل */}
        <article className="glossary-section">
          <h2>{isEn ? "Details" : "التفاصيل"}</h2>
          <p>{displayDetails}</p>
        </article>

        {/* مثال عملي */}
        <article className="glossary-section">
          <h2>{isEn ? "Practical example" : "مثال عملي"}</h2>
          <div className="glossary-example">
            <p>{displayExample}</p>
          </div>
        </article>

        {/* الأسئلة الشائعة */}
        <PageFaqs
          title={isEn ? "FAQ" : "الأسئلة الشائعة"}
          items={displayFaqs.map((f, i) => ({
            id: `${term.slug}-faq-${i}`,
            question: f.question,
            answer: f.answer,
          }))}
          locale={locale}
        />

        {/* مصطلحات ذات صلة */}
        {related.length > 0 && (
          <article className="glossary-section">
            <h2>{isEn ? "Related terms" : "مصطلحات ذات صلة"}</h2>
            <div className="glossary-related">
              {related.map((r) => (
                <Link key={r!.slug} href={L(`/glossary/${r!.slug}`)}>
                  {relatedLabel(r!.term)}
                </Link>
              ))}
            </div>
          </article>
        )}

        {/* CTA */}
        <div className="glossary-cta">
          <p>
            {isEn
              ? `Need help with ${relatedLabel(term.term)}?`
              : `هل تحتاج مساعدة في ${term.term}؟`}
          </p>
          <Link href={L(term.ctaHref)} className="btn btn-gold">
            {isEn ? "Start UK Ltd registration" : term.ctaLabel}
          </Link>
        </div>

        {/* Prev / Next navigation */}
        <nav
          className="glossary-nav"
          aria-label={isEn ? "Previous / Next" : "السابق / التالي"}
        >
          {prev ? (
            <Link href={L(`/glossary/${prev.slug}`)}>
              <span className="glossary-nav-label">
                {isEn ? "← Previous" : "← السابق"}
              </span>
              <span className="glossary-nav-title">
                {relatedLabel(prev.term)}
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={L(`/glossary/${next.slug}`)}
              className="glossary-nav-next"
            >
              <span className="glossary-nav-label">
                {isEn ? "Next →" : "التالي →"}
              </span>
              <span className="glossary-nav-title">
                {relatedLabel(next.term)}
              </span>
            </Link>
          ) : (
            <span />
          )}
        </nav>

        <ContentCta
          locale={locale}
          primaryHref={L("/order")}
          primaryLabel={
            isEn ? "Start forming your company" : "ابدأ تأسيس شركتك"
          }
        />
      </section>
    </main>
  );
}
