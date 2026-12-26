import "@/styles/pages/faq.css";
import type { Metadata } from "next";
import Link from "next/link";
import { FaqCategoryIndex } from "@/components/faq/faq-category-index";
import {
  JsonLdScript,
  breadcrumbJsonLd,
} from "@/components/seo/json-ld";
import { ContentCta, ContentHero } from "@/components/site/content-page";
import {
  getMergedFaqCategories,
  getMergedFaqCount,
} from "@/lib/faq-data/public-faq";
import { getRequestLocale, withLocalePrefix } from "@/lib/i18n";
import { pageMedia } from "@/lib/page-media";
import { getFaqPage } from "@/lib/pages";
import { pageSocialMeta, ensureMetaDescription } from "@/lib/seo";
import { applyVisEnMeta } from "@/lib/vis-en";

async function generateMetadataPreVisEn({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}): Promise<Metadata> {
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  const description = ensureMetaDescription(
    isEn
      ? "FAQ on forming a UK Limited company: incorporation cost, ACSP checks, tax, banking, Stripe, Shopify, Gulf compliance, and apostille. Answered by Eteform."
      : "أسئلة شائعة عن تأسيس شركة UK Ltd من أي بلد: تكلفة التأسيس، تحقق ACSP، الضرائب، البنوك، Stripe، Shopify، امتثال الخليج، والأبوستيل، يجيب عنها Eteform.",
    locale,
  );
  return {
    title: isEn
      ? "FAQ: UK Ltd registration knowledge base"
      : "الأسئلة الشائعة — قاعدة بيانات تأسيس UK",
    description,
    robots: { index: true, follow: true },
    keywords: isEn
      ? [
          "UK Ltd registration FAQ",
          "UK Ltd questions answers",
          "company formation questions",
          "UK business FAQ",
        ]
      : [
          "أسئلة تسجيل شركة Ltd",
          "أسئلة شائعة UK Ltd",
          "أسئلة تأسيس الشركات",
          "FAQ تأسيس شركة UK",
        ],
    ...pageSocialMeta({
      title: isEn
        ? "FAQ: UK Ltd registration"
        : "الأسئلة الشائعة: تأسيس شركة UK",
      description,
      url: "/faq",
      locale,
      image: pageMedia.faq.src,
    }),
  };
}

export default async function FaqPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  const copy = getFaqPage(locale);
  const faqCategories = await getMergedFaqCategories(locale);
  const faqCount = await getMergedFaqCount(locale);
  const L = (path: string) => withLocalePrefix(path, locale);
  const categorySummaries = faqCategories
    .filter((c) => c.items.length > 0)
    .map((c) => ({
      id: c.id,
      title: c.title,
      count: c.items.length,
      questions: c.items.map((i) => i.question),
    }));

  return (
    <main className="eteform-page">
      <JsonLdScript
        data={[
          // FAQPage schema only where the same Q&A is visibly rendered.
          // This hub lists categories, not full answers — no FAQPage here.
          breadcrumbJsonLd([
            { name: isEn ? "Home" : "الرئيسية", url: L("/") },
            {
              name: isEn ? "FAQ" : "الأسئلة الشائعة",
              url: L("/faq"),
            },
          ]),
        ]}
      />
      <ContentHero
        eyebrow="FAQ"
        title={copy.title}
        lead={
          isEn
            ? `${faqCount} questions and answers on forming and running a UK company.`
            : `${faqCount} سؤالاً وإجابة عن تأسيس وإدارة شركة UK.`
        }
        image={{
          src: pageMedia.faq.src,
          alt: isEn
            ? "Eteform Arabic support desk answering UK Ltd registration questions"
            : pageMedia.faq.alt,
        }}
      />

      <div className="eteform-page-body">
        <div className="mt-0">
          <FaqCategoryIndex
            categories={categorySummaries}
            locale={locale}
            basePath={L("/faq")}
          />
        </div>

        <p className="mt-10 text-sm text-[var(--eteform-muted)]">
          {isEn ? (
            <>
              Didn&apos;t find your answer?{" "}
              <Link href={L("/guide")} className="text-[var(--eteform-gold)]">
                Browse the guide
              </Link>
              ,{" "}
              <Link href={L("/contact")} className="text-[var(--eteform-gold)]">
                contact us
              </Link>{" "}
              or{" "}
              <Link href={L("/order")} className="text-[var(--eteform-gold)]">
                start your order
              </Link>
            </>
          ) : (
            <>
              لم تجد إجابتك؟{" "}
              <Link href={L("/guide")} className="text-[var(--eteform-gold)]">
                تصفّح الدليل
              </Link>
              ،{" "}
              <Link href={L("/contact")} className="text-[var(--eteform-gold)]">
                تواصل معنا
              </Link>{" "}
              أو{" "}
              <Link href={L("/order")} className="text-[var(--eteform-gold)]">
                ابدأ الطلب
              </Link>
            </>
          )}
        </p>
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

// VIS-EN-PUBLISH-001 (11 Dec 2026): reviewed English title/description (EN only; canonical/hreflang unchanged).
export async function generateMetadata(
  ...args: Parameters<typeof generateMetadataPreVisEn>
): Promise<Metadata> {
  const meta = await generateMetadataPreVisEn(...args);
  const locale = await getRequestLocale(args[0].searchParams);
  return applyVisEnMeta(meta, "/en/faq", locale);
}
