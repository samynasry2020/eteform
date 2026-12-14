import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { permanentRedirect } from "next/navigation";
import {
  JsonLdScript,
  breadcrumbJsonLd,
  itemListJsonLd,
} from "@/components/seo/json-ld";
import { listGuidePosts } from "@/server/services/wordpress";
import { ContentHero } from "@/components/site/content-page";
import { formatDate } from "@/lib/dates";
import { pageMedia } from "@/lib/page-media";
import { pageSocialMeta, ensureMetaDescription } from "@/lib/seo";
import { guidePublicHref } from "@/lib/canonicalize-internal-path";
import { guideHubDisplayTitle } from "@/lib/guide-hub-display-title";
import { getRequestLocale, withLocalePrefix } from "@/lib/i18n";
import { absoluteUrl } from "@/lib/site";
import {
  GUIDE_HUB_PAGE_SIZE,
  filterGuideHubPosts,
  guideHubAlternates,
  guideHubDisplayExcerpt,
  guideHubPagination,
  guideHubTotalPages,
} from "@/lib/guide-hub-page";
import { applyCrawl8Meta } from "@/lib/seo-crawl8-2026-11-19";
import { crawl10GuideDescription } from "@/lib/seo-crawl10-2026-11-19";

export const revalidate = 3600;

function rawGuidePage(
  searchParams: Record<string, string | string[] | undefined>,
): string | string[] | undefined {
  return searchParams.page;
}

async function generateMetadataPreCrawl8({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}): Promise<Metadata> {
  const params = await searchParams;
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  const [arPosts, enPosts] = await Promise.all([
    listGuidePosts("ar").then(filterGuideHubPosts),
    listGuidePosts("en").then(filterGuideHubPosts),
  ]);
  const state = guideHubPagination(
    rawGuidePage(params),
    (isEn ? enPosts : arPosts).length,
  );
  const pageLabel =
    state.page > 1 ? (isEn ? `page ${state.page}` : `صفحة ${state.page}`) : "";
  // Page 1 is the only indexable hub URL. ?page=N>1 stays crawlable for UX
  // but consolidates ranking signals onto /guide (cuts GSC duplicate/pagination noise).
  const descPagePrefix =
    state.page > 1 ? (isEn ? `Page ${state.page} — ` : `صفحة ${state.page} — `) : "";
  const descriptionPre10 = ensureMetaDescription(
    descPagePrefix +
    (isEn
      ? "Practical articles for UK company owners and founders abroad: tax, bank accounts, annual compliance, identity checks and ideas by business type."
      : "مقالات عملية لأصحاب الشركات البريطانية والمؤسسين خارج بريطانيا: الضرائب، والحسابات البنكية، والامتثال السنوي، والتحقق من الهوية، وأفكار المشاريع."),
    locale,
  );
  // Crawl #10: page N>1 description lists that page's own articles (CW text while CW's snapshot still matches).
  const pagePostsForMeta = (isEn ? enPosts : arPosts).slice(
    (state.page - 1) * GUIDE_HUB_PAGE_SIZE,
    state.page * GUIDE_HUB_PAGE_SIZE,
  );
  const description =
    crawl10GuideDescription(
      isEn ? "en" : "ar",
      state.page,
      pagePostsForMeta.map((p) => guideHubDisplayTitle(p.title, locale)),
      descriptionPre10,
    ) ?? descriptionPre10;
  const baseTitle = isEn
    ? "Tax, banking and compliance articles for UK Ltd owners"
    : "مقالات الضرائب والبنوك والامتثال لأصحاب UK Ltd";
  const title = pageLabel ? `${baseTitle} (${pageLabel})` : baseTitle;
  const socialTitle = isEn
    ? "Tax, banking and compliance articles"
    : "مقالات الضرائب والبنوك والامتثال";
  const hubPath = withLocalePrefix("/guide", locale);
  const alternates =
    state.page > 1
      ? {
          canonical: absoluteUrl(hubPath),
          languages: {
            ar: absoluteUrl("/guide"),
            en: absoluteUrl("/en/guide"),
            "x-default": absoluteUrl("/guide"),
          },
        }
      : guideHubAlternates({
          page: state.page,
          locale,
          arPages: guideHubTotalPages(arPosts.length),
          enPages: guideHubTotalPages(enPosts.length),
        });
  const previous =
    state.page > 1
      ? absoluteUrl(
          state.page === 2
            ? withLocalePrefix("/guide", locale)
            : `${withLocalePrefix("/guide", locale)}?page=${state.page - 1}`,
        )
      : undefined;
  const next =
    state.page < state.totalPages
      ? absoluteUrl(
          `${withLocalePrefix("/guide", locale)}?page=${state.page + 1}`,
        )
      : undefined;
  return {
    title,
    description,
    keywords: isEn
      ? [
          "UK Ltd corporation tax guide",
          "UK business banking after formation",
          "UK company annual compliance",
          "CS01 confirmation statement",
        ]
      : [
          "ضريبة شركات UK Ltd",
          "حساب أعمال بعد التأسيس",
          "امتثال سنوي شركة بريطانية",
          "بيان التأكيد CS01",
        ],
    ...pageSocialMeta({
      title: pageLabel ? `${socialTitle} (${pageLabel})` : socialTitle,
      description,
      url: "/guide",
      locale,
      // Page 1 only: keep self-canonical query when present. Page N>1 uses hub canonical above.
      query: state.page > 1 ? undefined : state.canonicalQuery,
      image: pageMedia.guide.src,
    }),
    alternates,
    ...(state.page > 1
      ? { robots: { index: false, follow: true } }
      : {}),
    pagination: { previous, next },
  };
}

export default async function GuideIndexPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  const L = (path: string) => withLocalePrefix(path, locale);
  const posts = filterGuideHubPosts(await listGuidePosts(locale));
  const state = guideHubPagination(rawGuidePage(params), posts.length);
  if (state.redirectToPage != null) {
    const dest =
      state.redirectToPage > 1
        ? `${L("/guide")}?page=${state.redirectToPage}`
        : L("/guide");
    permanentRedirect(dest);
  }
  const totalPages = state.totalPages;
  const safePage = state.page;
  const start = (safePage - 1) * GUIDE_HUB_PAGE_SIZE;
  const pagePosts = posts.slice(start, start + GUIDE_HUB_PAGE_SIZE);
  const pageHref = (n: number) =>
    n <= 1 ? L("/guide") : `${L("/guide")}?page=${n}`;

  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <JsonLdScript
        data={[
          breadcrumbJsonLd([
            { name: isEn ? "Home" : "الرئيسية", url: L("/") },
            { name: isEn ? "Guide" : "الدليل", url: L("/guide") },
          ]),
          itemListJsonLd(
            isEn
              ? "Tax, banking and compliance articles"
              : "مقالات الضرائب والبنوك والامتثال",
            pagePosts.map((post) => ({
              name: guideHubDisplayTitle(post.title, locale),
              url: guidePublicHref(post.slug, locale),
            })),
          ),
        ]}
      />
      <nav
        className="mb-6 text-sm text-[var(--eteform-muted)]"
        aria-label={isEn ? "Breadcrumb" : "مسار التنقل"}
      >
        <Link href={L("/")} className="hover:text-[var(--eteform-gold)]">
          {isEn ? "Home" : "الرئيسية"}
        </Link>
        <span className="mx-2" aria-hidden>
          /
        </span>
        <span className="text-[var(--eteform-text)]">
          {isEn ? "Guide" : "الدليل"}
        </span>
      </nav>
      <ContentHero
        eyebrow={isEn ? "Guide" : "الدليل"}
        title={
          (isEn
            ? "Tax, banking and compliance articles for UK Ltd owners"
            : "مقالات الضرائب والبنوك والامتثال لأصحاب UK Ltd") +
          (safePage > 1 ? (isEn ? ` (page ${safePage})` : ` (صفحة ${safePage})`) : "")
        }
        lead={
          isEn
            ? "Long-tail articles for people who already have a UK Ltd or are researching tax, banking and compliance — not the page to start formation. To form a company remotely from £450, go to the [homepage](/en). Filing steps: [Companies House registration](/en/uk-company-formation). Fees: [formation cost](/en/uk-company-formation-cost). Tiers: [packages](/en/packages)."
            : "مقالات طويلة الذيل لمن لديه شركة بريطانية أو يبحث في الضرائب والحسابات والامتثال — وليست صفحة بدء التأسيس. لتأسيس شركة عن بُعد من £450 اذهب إلى [الرئيسية](/). خطوات التسجيل: [Companies House](/uk-company-formation). التكلفة: [تكلفة التأسيس](/uk-company-formation-cost). المستويات: [الباقات](/packages)."
        }
        locale={locale}
        markdownLinks
        image={{
          src: pageMedia.guide.src,
          alt: isEn
            ? "Eteform articles and guides for UK company owners"
            : pageMedia.guide.alt,
        }}
      />
      <p className="mt-4 flex flex-wrap gap-3">
        <Link href={L("/")} className="btn btn-gold">
          {isEn
            ? "Form a UK company from £450"
            : "تسجيل شركة Ltd من £450"}
        </Link>
        <Link href={L("/uk-company-formation")} className="btn btn-outline-gold">
          {isEn
            ? "Companies House registration steps"
            : "خطوات التسجيل لدى Companies House"}
        </Link>
      </p>
      <nav
        className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm text-[var(--eteform-muted)]"
        aria-label={isEn ? "Key pages" : "صفحات أساسية"}
      >
        <Link href={L("/")} className="link-gold underline">
          {isEn ? "Homepage — start formation" : "الرئيسية — ابدأ التأسيس"}
        </Link>
        <Link href={L("/uk-company-formation")} className="link-gold underline">
          {isEn ? "Registration steps and timing" : "خطوات التسجيل والمدة"}
        </Link>
        <Link href={L("/packages")} className="link-gold underline">
          {isEn ? "Packages" : "الباقات"}
        </Link>
        <Link href={L("/packages#activities")} className="link-gold underline">
          {isEn ? "Activity packages" : "باقات الأنشطة"}
        </Link>
        <Link href={L("/editorial-team")} className="link-gold underline">
          {isEn ? "Editorial Team" : "فريق التحرير"}
        </Link>
        <Link href={L("/uk-ltd-for-arabs")} className="link-gold underline">
          {isEn ? "Arabic-language support" : "دعم باللغة العربية"}
        </Link>
        <Link href={L("/services/uk")} className="link-gold underline">
          {isEn ? "Add-on services" : "خدمات إضافية"}
        </Link>
        <Link href={L("/egypt")} className="link-gold underline">
          {isEn ? "Egypt" : "مصر"}
        </Link>
        <Link href={L("/saudi")} className="link-gold underline">
          {isEn ? "Saudi" : "السعودية"}
        </Link>
        <Link href={L("/uae")} className="link-gold underline">
          {isEn ? "UAE" : "الإمارات"}
        </Link>
        <Link href={L("/kuwait")} className="link-gold underline">
          {isEn ? "Kuwait" : "الكويت"}
        </Link>
        <Link href={L("/company-types")} className="link-gold underline">
          {isEn ? "Company types" : "أنواع الشركات"}
        </Link>
        <Link href={L("/uk-patent")} className="link-gold underline">
          {isEn ? "UK patent" : "براءة اختراع"}
        </Link>
        <Link href={L("/uk-vs-dubai")} className="link-gold underline">
          {isEn ? "UK vs Dubai" : "بريطانيا مقابل دبي"}
        </Link>
        <Link href={L("/uk-tax-guide")} className="link-gold underline">
          {isEn ? "UK tax guide" : "دليل الضرائب"}
        </Link>
        {isEn ? (
          <Link
            href="/en/guide/uk-ltd-vs-us-llc-for-arab-founders-2026-en"
            className="link-gold underline"
          >
            UK Ltd vs US LLC
          </Link>
        ) : null}
      </nav>
      {/* Head-term 25 Nov 2026 (CANNIBALISATION.md section 3): intro sentence above the article list. */}
      <p className="mt-6 leading-8 text-[var(--eteform-muted)]">
        {isEn ? (
          <>
            Not formed yet? Start with{" "}
            <Link href="/en" className="link-gold underline">
              UK Ltd registration
            </Link>
            .
          </>
        ) : (
          <>
            لم تؤسس شركتك بعد؟ ابدأ من{" "}
            <Link href="/" className="link-gold underline">
              تسجيل شركة Ltd
            </Link>{" "}
            عن بُعد، ثم ارجع لهذه المقالات بعد التأسيس.
          </>
        )}
      </p>
      <p className="mt-2 text-sm text-[var(--eteform-muted)]">
        {isEn
          ? `${posts.length} articles · page ${safePage} of ${totalPages}`
          : `${posts.length} مقالاً · صفحة ${safePage} من ${totalPages}`}
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {pagePosts.length === 0 ? (
          <p className="text-[var(--eteform-muted)]">
            {isEn ? "No articles yet." : "لا توجد مقالات حالياً."}
          </p>
        ) : (
          pagePosts.map((post, index) => (
            <article
              key={`${post.id}-${post.slug}`}
              className="card overflow-hidden p-0"
            >
              {post.image ? (
                <Link
                  href={guidePublicHref(post.slug, locale)}
                  className="relative block aspect-[16/9] overflow-hidden bg-[rgba(8,16,32,0.9)]"
                >
                  <Image
                    src={post.image}
                    alt={post.imageAlt || post.title}
                    fill
                    sizes="(max-width: 768px) 92vw, 360px"
                    className="object-cover"
                    priority={index < 1}
                  />
                </Link>
              ) : null}
              <div className="p-6">
                <div className="text-xs text-[var(--eteform-muted)]">
                  {formatDate(post.date)}
                </div>
                <h2 className="mt-2 text-2xl font-bold">
                  <Link
                    href={guidePublicHref(post.slug, locale)}
                    className="hover:text-[var(--eteform-gold)]"
                  >
                    {guideHubDisplayTitle(post.title, locale)}
                  </Link>
                </h2>
                <p className="mt-3 text-sm leading-7 text-[var(--eteform-muted)] line-clamp-3">
                  {guideHubDisplayExcerpt(post.excerpt)}
                </p>
                <Link
                  href={guidePublicHref(post.slug, locale)}
                  className="mt-4 inline-block text-sm font-semibold text-[var(--eteform-gold)]"
                >
                  {isEn ? "Read article →" : "اقرأ المقال ←"}
                </Link>
              </div>
            </article>
          ))
        )}
      </div>

      {totalPages > 1 ? (
        <nav
          className="mt-10 flex flex-wrap items-center justify-center gap-3 text-sm"
          aria-label={isEn ? "Guide pagination" : "تصفح صفحات الدليل"}
        >
          {safePage > 1 ? (
            <Link
              href={pageHref(safePage - 1)}
              className="link-gold underline"
              rel="prev"
            >
              {isEn ? "← Previous" : "→ السابق"}
            </Link>
          ) : null}
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
            <Link
              key={n}
              href={pageHref(n)}
              className={
                n === safePage
                  ? "font-bold text-[var(--eteform-text)]"
                  : "link-gold underline"
              }
              aria-current={n === safePage ? "page" : undefined}
            >
              {n}
            </Link>
          ))}
          {safePage < totalPages ? (
            <Link
              href={pageHref(safePage + 1)}
              className="link-gold underline"
              rel="next"
            >
              {isEn ? "Next →" : "التالي ←"}
            </Link>
          ) : null}
        </nav>
      ) : null}

      <p className="mt-10 text-sm text-[var(--eteform-muted)]">
        {isEn ? (
          <>
            Looking for quick answers?{" "}
            <Link href={L("/faq")} className="text-[var(--eteform-gold)]">
              FAQ
            </Link>
            {" · "}
            <Link href={L("/packages")} className="text-[var(--eteform-gold)]">
              Packages
            </Link>
            {" · "}
            <Link
              href={isEn ? "/en" : L("/uk-company-formation")}
              className="text-[var(--eteform-gold)]"
            >
              UK Ltd registration
            </Link>
            .
          </>
        ) : (
          <>
            تبحث عن إجابات سريعة؟{" "}
            <Link href={L("/faq")} className="text-[var(--eteform-gold)]">
              الأسئلة الشائعة
            </Link>
            {" · "}
            <Link href={L("/packages")} className="text-[var(--eteform-gold)]">
              الباقات
            </Link>
            {" · "}
            <Link href="/" className="text-[var(--eteform-gold)]">
              تسجيل شركة Ltd
            </Link>
            .
          </>
        )}
      </p>
    </main>
  );
}

// Crawl #8 metadata (19 Nov 2026): exact reviewed title/description, applied only while live OLD still matches.
export async function generateMetadata(
  ...args: Parameters<typeof generateMetadataPreCrawl8>
) {
  return applyCrawl8Meta(await generateMetadataPreCrawl8(...args));
}
