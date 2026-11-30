import type { Metadata } from "next";
import Link from "next/link";
import {
  JsonLdScript,
  breadcrumbJsonLd,
  organizationRef,
} from "@/components/seo/json-ld";
import { getRequestLocale, withLocalePrefix } from "@/lib/i18n";
import { pageSocialMeta, ensureMetaDescription } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import { applyDescRewrite } from "@/lib/seo-desc-rewrites-2026-11-10b";
import { applyCrawl8Meta } from "@/lib/seo-crawl8-2026-11-19";

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

async function generateMetadataBase({
  searchParams,
}: PageProps): Promise<Metadata> {
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  const title = isEn
    ? "Eteform Editorial Team — how our guides are written"
    : "فريق التحرير في Eteform — كيف نكتب أدلتنا";
  const description = ensureMetaDescription(
    isEn
      ? "Guides on eteform.com are written and reviewed by the Eteform Editorial Team — practitioners who form UK companies for non-resident founders."
      : "أدلة eteform.com يكتبها ويراجعها فريق التحرير في Eteform — ممارسون يؤسسون شركات بريطانية لغير المقيمين.",
    locale,
  );
  return {
    title,
    description,
    ...pageSocialMeta({
      title,
      description,
      url: "/editorial-team",
      locale,
    }),
  };
}

export default async function EditorialTeamPage({ searchParams }: PageProps) {
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  const L = (path: string) => withLocalePrefix(path, locale);

  const orgLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": absoluteUrl(`${L("/editorial-team")}#webpage`),
    name: "Eteform Editorial Team",
    url: absoluteUrl(L("/editorial-team")),
    publisher: organizationRef(),
    description: isEn
      ? "In-house editorial group that drafts and reviews eteform.com formation guides."
      : "فريق تحرير داخلي يصوغ ويراجع أدلة التأسيس على eteform.com.",
  };

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <JsonLdScript
        data={[
          orgLd,
          breadcrumbJsonLd([
            { name: isEn ? "Home" : "الرئيسية", url: L("/") },
            {
              name: isEn ? "Editorial Team" : "فريق التحرير",
              url: L("/editorial-team"),
            },
          ]),
        ]}
      />
      <nav
        className="mb-8 text-sm text-[var(--eteform-muted)]"
        aria-label={isEn ? "Breadcrumb" : "مسار التنقل"}
      >
        <Link href={L("/")} className="hover:text-[var(--eteform-gold)]">
          {isEn ? "Home" : "الرئيسية"}
        </Link>
        <span className="mx-2" aria-hidden>
          /
        </span>
        <span className="text-[var(--eteform-text)]">
          {isEn ? "Editorial Team" : "فريق التحرير"}
        </span>
      </nav>

      <h1 className="text-4xl font-extrabold leading-snug">
        {isEn ? "Eteform Editorial Team" : "فريق التحرير في Eteform"}
      </h1>
      <p className="mt-4 text-lg leading-8 text-[var(--eteform-muted)]">
        {isEn
          ? "Guides, country notes, and glossary explainers on eteform.com are written and reviewed by the Eteform Editorial Team — an Organization author credited on each article."
          : "الأدلة وملاحظات الدول وشروح القاموس على eteform.com يكتبها ويراجعها فريق التحرير في Eteform — جهة منظمة تُذكر كمؤلف على كل مقال."}
      </p>

      <article className="prose-guide mt-10 space-y-6 text-[var(--eteform-text)] leading-8">
        <section>
          <h2 className="text-2xl font-bold">
            {isEn ? "Who writes the guides" : "من يكتب الأدلة"}
          </h2>
          <p>
            {isEn
              ? "The Editorial Team sits inside Eteform.com Ltd (Companies House 09613257), a registered ACSP that has helped non-resident founders since 2015. Copy is drafted from real filing workflows — name checks, identity verification, IN01, and post-formation reminders — then reviewed before publish."
              : "يعمل فريق التحرير داخل Eteform.com Ltd (رقم Companies House 09613257)، وكيل ACSP مسجّل يساعد مؤسسين غير مقيمين منذ 2015. تُصاغ النصوص من مسارات تقديم حقيقية — فحص الاسم، تحقق الهوية، IN01، وتذكيرات ما بعد التأسيس — ثم تُراجع قبل النشر."}
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-bold">
            {isEn ? "What we review for" : "على ماذا نراجع"}
          </h2>
          <ul className="list-disc ps-6 space-y-2">
            <li>
              {isEn
                ? "Accuracy of Companies House and HMRC process wording (cautious language — usually, not guarantees)."
                : "دقة صياغة إجراءات Companies House وHMRC (لغة حذرة — «عادة» وليس ضمانات)."}
            </li>
            <li>
              {isEn
                ? "Clear links to money pages such as packages and the primary UK Ltd registration hub."
                : "روابط واضحة لصفحات الباقات والمسار الأساسي لتسجيل شركة Ltd."}
            </li>
            <li>
              {isEn
                ? "Country-specific notes that stay unique (documents, verification, apostille, translation)."
                : "ملاحظات خاصة بكل دولة تبقى فريدة (مستندات، تحقق، أبوستيل، ترجمة)."}
            </li>
          </ul>
        </section>
        <section>
          <h2 className="text-2xl font-bold">
            {isEn ? "Related pages" : "صفحات ذات صلة"}
          </h2>
          <p className="flex flex-wrap gap-x-4 gap-y-2">
            <Link href={L("/about")} className="link-gold underline">
              {isEn ? "About Eteform" : "من نحن"}
            </Link>
            <Link href={L("/guide")} className="link-gold underline">
              {isEn ? "Guides hub" : "دليل المقالات"}
            </Link>
            <Link href={isEn ? "/en" : L("/uk-company-formation")} className="link-gold underline">
              {isEn ? "UK Ltd registration" : "تسجيل شركة Ltd"}
            </Link>
            <Link href={L("/verify-identity")} className="link-gold underline">
              {isEn ? "Identity verification" : "تحقق الهوية"}
            </Link>
          </p>
        </section>
      </article>
    </main>
  );
}


async function generateMetadataPreCrawl8(
  ...args: Parameters<typeof generateMetadataBase>
): Promise<Metadata> {
  // rewrite-sheet-2 (2026-11-10): description only, keyed by canonical path.
  return applyDescRewrite(await generateMetadataBase(...args));
}

// Crawl #8 metadata (19 Nov 2026): exact reviewed title/description, applied only while live OLD still matches.
export async function generateMetadata(
  ...args: Parameters<typeof generateMetadataPreCrawl8>
) {
  return applyCrawl8Meta(await generateMetadataPreCrawl8(...args));
}
