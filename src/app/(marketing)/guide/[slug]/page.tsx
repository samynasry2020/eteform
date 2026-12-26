import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  JsonLdScript,
  articleJsonLd,
  breadcrumbJsonLd,
  faqJsonLd,
  howToJsonLd,
} from "@/components/seo/json-ld";
import { formatDate } from "@/lib/dates";
import { getRequestLocale, withLocalePrefix } from "@/lib/i18n";
import {
  pageSocialMeta,
  guideArticleAlternates,
  ensureMetaDescription,
} from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { pickRelatedPosts } from "@/lib/guide-related";
import { getGuidePost, listGuidePosts } from "@/server/services/wordpress";
import { getLocalGuidePost } from "@/lib/guide-content";
import {
  isArOnlyGuideSlug,
  isEnOnlyGuideSlug,
} from "@/lib/guide-locale-policy";
import { PageFaqs } from "@/components/site/content-page";
import { guidePublicHref } from "@/lib/canonicalize-internal-path";
import { linkifyBarePathsInHtml } from "@/lib/linkify-internal-paths";
import { scrubEnGuideArabicRelated } from "@/lib/scrub-en-guide-arabic-related";
import { permanentRedirect } from "next/navigation";
import type { SiteLocale } from "@/lib/locale";
import { absoluteUrl } from "@/lib/site";
import { applySeoRewrite } from "@/lib/seo-rewrites-2026-11-10";
import { guideSeoTitle } from "@/lib/title-formulas";
import { contentFinalSeoTitle } from "@/lib/content-rewrites/content-final";
import { applyDescRewrite } from "@/lib/seo-desc-rewrites-2026-11-10b";
import { applyCrawl8Meta } from "@/lib/seo-crawl8-2026-11-19";
import { separateCountryFormationHead } from "@/lib/head-term-sanitize";
import { arabicSupportGuideSeoTitle } from "@/lib/guide-arabic-support-2026-11-19";
import { isHeadTermMergedSlug } from "@/lib/head-term-merge-301-2026-11-25";

const HAS_ARABIC = /[\u0600-\u06FF]/;

/** ISR: serve warm HTML while Ahrefs/Google crawl; data also cached in wordpress.ts */
export const revalidate = 3600;

function guideLocalesForSlug(slug: string): SiteLocale[] {
  if (isArOnlyGuideSlug(slug)) return ["ar"];
  if (isEnOnlyGuideSlug(slug)) return ["en"];
  const locales: SiteLocale[] = [];
  if (getLocalGuidePost(slug, "ar")) locales.push("ar");
  if (getLocalGuidePost(slug, "en")) locales.push("en");
  return locales;
}

function redirectToGuideLocale(slug: string, locale: SiteLocale): never {
  // Absolute URL avoids no-op when middleware already rewrote /en/... → /...
  // Encode each path segment so Location stays ASCII (avoids ERR_INVALID_CHAR).
  const safeSlug = String(slug || "")
    .split("/")
    .filter(Boolean)
    .map((part) => encodeURIComponent(part))
    .join("/");
  permanentRedirect(absoluteUrl(withLocalePrefix(`/guide/${safeSlug}`, locale)));
}

/**
 * WordPress body HTML ships <img> tags with no loading/decoding hints, so
 * every image below the fold blocks like it's the LCP candidate. Add the
 * attributes only where WP (or a caching plugin) hasn't already set them.
 */
function lazyLoadContentImages(html: string): string {
  return html.replace(
    /<img\b([^>]*?)(\/?)>/gi,
    (_match, attrs: string, selfClose: string) => {
      let next = attrs;
      if (!/\bloading\s*=/i.test(attrs)) next += ' loading="lazy"';
      if (!/\bdecoding\s*=/i.test(attrs)) next += ' decoding="async"';
      return `<img${next}${selfClose ? " /" : ""}>`;
    },
  );
}

export async function generateStaticParams() {
  const [ar, en] = await Promise.all([
    listGuidePosts("ar"),
    listGuidePosts("en"),
  ]);
  const slugs = new Set([...ar, ...en].map((p) => p.slug));
  return [...slugs].map((slug) => ({ slug }));
}

async function generateMetadataBase({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getRequestLocale(searchParams);
  const post = await getGuidePost(slug, locale);
  if (!post) {
    const otherLocale: SiteLocale = locale === "en" ? "ar" : "en";
    const other =
      getLocalGuidePost(slug, otherLocale) ||
      (await getGuidePost(slug, otherLocale));
    if (other) {
      redirectToGuideLocale(
        other.slug,
        (other.locale ?? otherLocale) as SiteLocale,
      );
    }
    return {
      title: locale === "en" ? "Guide article" : "مقال الدليل",
      robots: { index: false, follow: true },
    };
  }
  const image = post.image || siteConfig.ogImage;
  const postLocale = (post.locale ?? locale) as SiteLocale;
  const available = guideLocalesForSlug(slug);
  // Remote/DB-only posts: fall back to the post's own locale list
  const locales =
    available.length > 0 ? available : ([postLocale] as SiteLocale[]);
  const bilingual = locales.includes("ar") && locales.includes("en");
  const metaLocale = bilingual ? locale : postLocale;
  const description = ensureMetaDescription(
    post.excerpt || post.title,
    metaLocale,
  );
  // Exact approved <title> for the Arabic-support guide (19 Nov 2026); null for every other slug.
  const exactTitle = arabicSupportGuideSeoTitle(post.slug, metaLocale);
  const cfTitle =
    exactTitle ?? (metaLocale === "en" ? null : contentFinalSeoTitle(post.slug));
  const social = pageSocialMeta({
    title: cfTitle ?? post.title,
    description,
    url: `/guide/${post.slug}`,
    locale: metaLocale,
  });
  return {
    // Spec §2 guide formula: padding/subtitle dropped, brand only if ≤60.
    title: exactTitle ? { absolute: exactTitle } : (cfTitle ?? guideSeoTitle(post.title)),
    description,
    ...social,
    alternates: guideArticleAlternates(
      `/guide/${post.slug}`,
      metaLocale,
      locales,
    ),
    openGraph: {
      ...social.openGraph,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.modified,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: post.imageAlt || post.title,
        },
      ],
    },
    twitter: {
      ...social.twitter,
      images: [image],
    },
  };
}

export default async function GuideArticlePage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { slug } = await params;
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  const L = (path: string) => withLocalePrefix(path, locale);
  const post = await getGuidePost(slug, locale);
  if (!post) {
    // Monolingual article requested under the wrong locale prefix → send
    // crawlers/users to the real locale instead of a soft-404 shell.
    const otherLocale: SiteLocale = locale === "en" ? "ar" : "en";
    const other =
      getLocalGuidePost(slug, otherLocale) ||
      (await getGuidePost(slug, otherLocale));
    if (other) {
      redirectToGuideLocale(
        other.slug,
        (other.locale ?? otherLocale) as SiteLocale,
      );
    }
    notFound();
  }

  const postLocale = (post.locale ?? "ar") as SiteLocale;
  // Soft-duplicate guard: never serve AR HTML under /en/guide/... (or vice versa)
  // when the article only exists in one language.
  const available = guideLocalesForSlug(slug);
  const bilingual = available.includes("ar") && available.includes("en");
  if (!bilingual && postLocale !== locale) {
    redirectToGuideLocale(post.slug, postLocale);
  }
  // Remote post tagged differently than the URL locale
  if (available.length === 0 && postLocale !== locale) {
    redirectToGuideLocale(post.slug, postLocale);
  }

  const allPosts = await listGuidePosts(locale);
  // Head-term merge 25 Nov 2026: merged (301) duplicate guides are never offered as related cards.
  const relatedPosts = pickRelatedPosts(
    post,
    allPosts.filter((p) => !isHeadTermMergedSlug(p.slug)),
    4,
  ).filter((related) => {
    if (locale !== "en") return true;
    if (HAS_ARABIC.test(related.title)) return false;
    if (isArOnlyGuideSlug(related.slug)) return false;
    return true;
  });

  const guideHeading =
    ({
      "how-to-file-cs01-guide-2026": "Confirmation statement filing with Companies House",
      "uk-corporation-tax-guide-2026": "Corporation tax: UK rates and deadlines",
      "uk-paye-and-hiring-guide-2026": "PAYE for employers",
      "how-to-change-uk-company-name-2026": "Change a UK company name",
      "is-company-secretary-mandatory-uk-2026": "Company secretary for a UK Ltd",
      "what-is-a-limited-company": "What is a limited company",
      "file-company-accounts-uk": "File company accounts with Companies House",
      "micro-entity-accounts-uk": "Micro-entity accounts for a UK company",
      "skilled-worker-visa-uk": "Skilled Worker visa for a UK company",
      "skilled-worker-visa-uk-guide-for-employers-2026": "تأشيرة Skilled Worker لشركة بريطانية",
      "uk-sic-codes-selection-guide-2026": "SIC code guide for UK companies",
      "uk-company-dissolution": "Strike off a company with form DS01",
      "how-to-change-uk-company-directors-2026": "Add or remove a UK director: AP01 and TM01",
      "change-registered-office-ad01": "Change a registered office with form AD01",
      "psc-register-uk": "Persons with significant control: UK PSC register",
      "memorandum-and-articles-of-association-guide-2026": "Articles of association and the UK memorandum",
      "what-is-uk-confirmation-statement-cs01-guide-2026": "ما هو Confirmation Statement (CS01)؟",
      "uk-ltd-cs01-confirmation-statement-overseas": "تقديم CS01 لشركة UK Ltd وأنت خارج بريطانيا",
    } as Record<string, string>)[post.slug] ?? post.title;

  const schemas: (
    | ReturnType<typeof articleJsonLd>
    | ReturnType<typeof breadcrumbJsonLd>
    | ReturnType<typeof faqJsonLd>
  )[] = [
    articleJsonLd({
      title: guideHeading,
      description: post.excerpt || post.title,
      url: L(`/guide/${post.slug}`),
      datePublished: post.date,
      dateModified: post.modified,
      image: post.image,
      locale,
    }),
    breadcrumbJsonLd([
      { name: isEn ? "Home" : "الرئيسية", url: L("/") },
      { name: isEn ? "Guide" : "الدليل", url: L("/guide") },
      { name: guideHeading, url: L(`/guide/${post.slug}`) },
    ]),
  ];
  if (post.faqs?.length) schemas.push(faqJsonLd(post.faqs));
  const howTo = post.howToSteps?.length
    ? howToJsonLd({
        name: guideHeading,
        description: post.excerpt || post.title,
        url: L(`/guide/${post.slug}`),
        steps: post.howToSteps,
      })
    : null;
  if (howTo) schemas.push(howTo);

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <JsonLdScript data={schemas} />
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
        <Link href={L("/guide")} className="hover:text-[var(--eteform-gold)]">
          {isEn ? "Guide" : "الدليل"}
        </Link>
        <span className="mx-2" aria-hidden>
          /
        </span>
        <span className="text-[var(--eteform-text)]">{guideHeading}</span>
      </nav>
      <p className="mt-4 text-sm text-[var(--eteform-muted)]">
        {isEn ? "By" : "بقلم"}{" "}
        <Link
          href={L("/editorial-team")}
          className="link-gold underline"
        >
          {isEn ? "Eteform Editorial Team" : "فريق التحرير في Eteform"}
        </Link>
        {" · "}
        {isEn ? "Published" : "نُشر"}: {formatDate(post.date)}
        {post.modified && post.modified !== post.date ? (
          <>
            {" "}
            · {isEn ? "Last updated" : "آخر تحديث"}: {formatDate(post.modified)}
          </>
        ) : null}
      </p>
      <h1 className="mt-2 text-4xl leading-snug font-extrabold">
        {separateCountryFormationHead(guideHeading, isEn ? "en" : "ar")}
      </h1>
      {post.image ? (
        <div className="mt-8 aspect-[16/9] overflow-hidden rounded-xl bg-[rgba(8,16,32,0.9)]">
          <img
            src={post.image}
            alt={post.imageAlt || guideHeading}
            className="h-full w-full object-cover"
            loading="eager"
            decoding="async"
            referrerPolicy="no-referrer"
          />
        </div>
      ) : null}
      <article
        className="prose-guide mt-8"
        dangerouslySetInnerHTML={{
          __html: linkifyBarePathsInHtml(
            lazyLoadContentImages(
              locale === "en"
                ? scrubEnGuideArabicRelated(post.content)
                : post.content,
            ),
            locale,
          ),
        }}
      />

      {post.faqs?.length ? (
        <PageFaqs
          title={isEn ? "Frequently asked questions" : "الأسئلة الشائعة"}
          items={post.faqs.map((faq, i) => ({
            id: `${post.slug}-faq-${i}`,
            question: faq.question,
            answer: faq.answer,
          }))}
          locale={locale}
        />
      ) : null}

      <section className="mt-16 border-t border-[var(--eteform-border)] pt-8">
        <h2 className="text-xl font-bold">
          {isEn ? "Related links" : "روابط ذات صلة"}
        </h2>
        <p className="mt-2 text-sm text-[var(--eteform-muted)]">
          {isEn
            ? "Primary formation hub, packages, activity list, and related guides."
            : "مسار التأسيس الأساسي، الباقات، قائمة الأنشطة، ومقالات ذات صلة."}
        </p>
        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">
          {/* Head-term 25 Nov 2026: AR related block hands the head phrase to the home page. */}
          <Link href={isEn ? "/en" : "/"} className="link-gold underline">
            {isEn ? "UK Ltd registration" : "خطوات تسجيل Ltd"}
          </Link>
          <Link href={L("/packages")} className="link-gold underline">
            {isEn ? "Packages" : "الباقات"}
          </Link>
          <Link href={L("/packages#activities")} className="link-gold underline">
            {isEn ? "Activity packages" : "باقات الأنشطة"}
          </Link>
          <Link href={L("/guide")} className="link-gold underline">
            {isEn ? "All guides" : "كل الأدلة"}
          </Link>
          <Link href={L("/editorial-team")} className="link-gold underline">
            {isEn ? "Editorial Team" : "فريق التحرير"}
          </Link>
          <Link href={L("/verify-identity")} className="link-gold underline">
            {isEn ? "Identity verification" : "تحقق الهوية"}
          </Link>
        </div>
        {relatedPosts.length > 0 ? (
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {relatedPosts.map((related) => (
              <li key={related.slug}>
                <Link
                  href={guidePublicHref(related.slug, locale)}
                  className="block rounded-xl border border-[var(--eteform-border)] p-4 hover:border-[var(--eteform-gold)]"
                >
                  <span className="font-semibold text-[var(--eteform-text)]">
                    {related.title}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
      </section>

      <section className="mt-12 rounded-xl border border-[var(--eteform-border)] bg-[var(--eteform-surface-soft)] px-5 py-5">
        <h2 className="text-lg font-bold text-[var(--eteform-gold-light)]">
          {isEn ? "Ready to form a UK Ltd?" : "جاهز لتأسيس UK Ltd؟"}
        </h2>
        <p className="mt-2 text-sm leading-7 text-[var(--eteform-muted)]">
          {isEn
            ? "Compare packages, follow the primary formation hub, or open your country page."
            : "قارن الباقات، اتبع مسار التأسيس الأساسي، أو افتح صفحة دولتك."}
        </p>
        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">
          {/* Head-term 26 Nov 2026 (SEO re-check): EN head phrase -> /en; AR unchanged. */}
          <Link href={isEn ? "/en" : L("/uk-company-formation")} className="link-gold underline">
            {isEn ? "UK Ltd registration" : "تسجيل شركة Ltd"}
          </Link>
          <Link href={L("/packages")} className="link-gold underline">
            {isEn ? "Packages" : "الباقات"}
          </Link>
          <Link href={L("/egypt")} className="link-gold underline">
            {isEn ? "From Egypt" : "من مصر"}
          </Link>
          <Link href={L("/services/uk")} className="link-gold underline">
            {isEn ? "Add-on services" : "خدمات إضافية"}
          </Link>
          <Link href={L("/uk-ltd-for-arabs")} className="link-gold underline">
            {isEn ? "Arabic-language support" : "دعم باللغة العربية"}
          </Link>
          <Link href={L("/saudi")} className="link-gold underline">
            {isEn ? "From Saudi Arabia" : "من السعودية"}
          </Link>
          <Link href={L("/uae")} className="link-gold underline">
            {isEn ? "From the UAE" : "من الإمارات"}
          </Link>
          <Link href={L("/uk-company-formation")} className="link-gold underline">
            {isEn ? "Start UK company formation" : "ابدأ تأسيس شركتك البريطانية"}
          </Link>
        </div>
      </section>
    </main>
  );
}


async function generateMetadataPreCrawl8(
  ...args: Parameters<typeof generateMetadataBase>
): Promise<Metadata> {
  // SEO rewrite sheet 2026-11-10 (exact wording) keyed by canonical path.
  // + rewrite-sheet-2 descriptions (sheet-1 entries win; no overlap).
  return applySeoRewrite(applyDescRewrite(await generateMetadataBase(...args)));
}

// Crawl #8 metadata (19 Nov 2026): exact reviewed title/description, applied only while live OLD still matches.
export async function generateMetadata(
  ...args: Parameters<typeof generateMetadataPreCrawl8>
) {
  const meta = applyCrawl8Meta(await generateMetadataPreCrawl8(...args));
  const locale = await getRequestLocale(args[0].searchParams);
  const titleRaw =
    typeof meta.title === "string"
      ? meta.title
      : meta.title && typeof meta.title === "object" && "absolute" in meta.title
        ? String(meta.title.absolute || "")
        : "";
  if (!titleRaw) return meta;
  const separated = separateCountryFormationHead(titleRaw, locale);
  if (separated === titleRaw) return meta;
  return {
    ...meta,
    title: separated,
    openGraph: meta.openGraph ? { ...meta.openGraph, title: separated } : meta.openGraph,
    twitter: meta.twitter ? { ...meta.twitter, title: separated } : meta.twitter,
  };
}
