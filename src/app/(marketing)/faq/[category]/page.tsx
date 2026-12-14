import "@/styles/pages/faq.css";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaqExplorer } from "@/components/faq/faq-explorer";
import {
  JsonLdScript,
  breadcrumbJsonLd,
  faqJsonLd,
  speakableJsonLd,
} from "@/components/seo/json-ld";
import { ContentCta, ContentHero } from "@/components/site/content-page";
import { getFaqCategories } from "@/lib/faq-data/localize";
import { getMergedFaqCategories } from "@/lib/faq-data/public-faq";
import { getRequestLocale, withLocalePrefix } from "@/lib/i18n";
import { pageSocialMeta, ensureMetaDescription } from "@/lib/seo";

type PageProps = {
  params: Promise<{ category: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateStaticParams() {
  const categories = getFaqCategories("ar");
  return categories.map((c) => ({ category: c.id }));
}

export async function generateMetadata({
  params,
  searchParams,
}: PageProps): Promise<Metadata> {
  const { category } = await params;
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  const cats = await getMergedFaqCategories(locale);
  const cat = cats.find((c) => c.id === category);
  if (!cat) {
    return {
      title: isEn ? "FAQ category" : "قسم الأسئلة الشائعة",
      robots: { index: false, follow: true },
    };
  }
  const title = isEn ? `${cat.title} — FAQ` : `${cat.title} — الأسئلة الشائعة`;
  const description = ensureMetaDescription(
    isEn
      ? `${cat.items.length} questions and answers on ${cat.title.toLowerCase()} for UK company formation.`
      : `${cat.items.length} سؤالاً وإجابة عن ${cat.title} لتأسيس شركة UK.`,
    locale,
  );
  return {
    title,
    description,
    robots: { index: true, follow: true },
    ...pageSocialMeta({
      title,
      description,
      url: `/faq/${category}`,
      locale,
    }),
  };
}

export default async function FaqCategoryPage({
  params,
  searchParams,
}: PageProps) {
  const { category } = await params;
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  const L = (path: string) => withLocalePrefix(path, locale);

  const cats = await getMergedFaqCategories(locale);
  const cat = cats.find((c) => c.id === category);
  if (!cat || cat.items.length === 0) notFound();

  const items = cat.items.map((item) => ({
    ...item,
    categoryId: cat.id,
    categoryTitle: cat.title,
  }));
  const otherCategories = cats
    .filter((c) => c.id !== category && c.items.length > 0)
    .slice(0, 8);

  return (
    <main className="eteform-page">
      <JsonLdScript
        data={[
          faqJsonLd(
            items.map((i) => ({ question: i.question, answer: i.answer })),
            { max: 15 },
          ),
          breadcrumbJsonLd([
            { name: isEn ? "Home" : "الرئيسية", url: L("/") },
            { name: isEn ? "FAQ" : "الأسئلة الشائعة", url: L("/faq") },
            { name: cat.title, url: L(`/faq/${category}`) },
          ]),
          speakableJsonLd({
            url: L(`/faq/${category}`),
            cssSelectors: [".faq-item-body"],
          }),
        ]}
      />
      <ContentHero
        eyebrow="FAQ"
        title={cat.title}
        lead={
          isEn
            ? `${items.length} questions and answers on ${cat.title.toLowerCase()}.`
            : `${items.length} سؤالاً وإجابة عن ${cat.title}.`
        }
      />

      <div className="eteform-page-body">
        <nav
          className="text-sm text-[var(--eteform-muted)]"
          aria-label={isEn ? "Breadcrumb" : "مسار التنقل"}
        >
          <Link href={L("/")} className="hover:text-[var(--eteform-gold)]">
            {isEn ? "Home" : "الرئيسية"}
          </Link>
          <span className="mx-2" aria-hidden>
            /
          </span>
          <Link href={L("/faq")} className="hover:text-[var(--eteform-gold)]">
            {isEn ? "FAQ" : "الأسئلة الشائعة"}
          </Link>
          <span className="mx-2" aria-hidden>
            /
          </span>
          <span className="text-[var(--eteform-text)]">{cat.title}</span>
        </nav>

        <div className="mt-8">
          <FaqExplorer
            locale={locale}
            hideGroupTitles
            groups={[{ id: cat.id, title: cat.title, items }]}
          />
        </div>

        {otherCategories.length > 0 ? (
          <div className="mt-12">
            <h2 className="text-xl font-bold text-[var(--eteform-text)]">
              {isEn ? "Other FAQ categories" : "أقسام أخرى من الأسئلة الشائعة"}
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {otherCategories.map((c) => (
                <Link
                  key={c.id}
                  href={L(`/faq/${c.id}`)}
                  className="eteform-tag"
                >
                  {c.title}
                </Link>
              ))}
              <Link href={L("/faq")} className="eteform-tag">
                {isEn ? "All categories →" : "كل الأقسام ←"}
              </Link>
            </div>
          </div>
        ) : null}

        <ContentCta
          locale={locale}
          primaryHref={L("/order")}
          primaryLabel={
            isEn ? "Start forming your company" : "ابدأ تأسيس شركتك"
          }
        />
      </div>
    </main>
  );
}
