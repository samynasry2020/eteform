import type { Metadata } from "next";
import { priceAfterFromLabel } from "@/lib/price-label";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ContentCta,
  PageFaqs,
  ProseText,
  RemoteUkFormationProse,
} from "@/components/site/content-page";
import {
  JsonLdScript,
  articleJsonLd,
  breadcrumbJsonLd,
  faqJsonLd,
  organizationRef,
  serviceJsonLd,
  speakableJsonLd,
} from "@/components/seo/json-ld";
import { getPriorityCountryCopy } from "@/lib/country-priority-copy";
import { IdvukReferral } from "@/components/marketing/idvuk-referral";

/** Bump when country GEO body blocks change (Organization author). */
const COUNTRY_GEO_DATE_MODIFIED = "2026-11-06";
import { indiaEnSource, indiaView } from "@/lib/india-service-pair";
import { IndiaArticle } from "@/lib/india-service-render";
import { Crawl8LeadAddition } from "@/lib/crawl8-lead-additions";
import { indiaAlternates } from "@/lib/published-country-locales";
import { countries, getCountry, type LocalizedCountry } from "@/lib/countries";
import {
  getFaqsForCountry,
  getFaqsForExtraPage,
} from "@/lib/faq-data/localize";
import { getRequestLocale, withLocalePrefix } from "@/lib/i18n";
import {
  allOriginCountrySlugs,
  resolveOriginCountry,
} from "@/lib/catalog-countries-resolve";
import { mediaForCountry, mediaForMorePage } from "@/lib/page-media";
import {
  getExtraPage,
  getExtraPages,
  type ExtraPageDetail,
  type ExtraPageSlug,
} from "@/lib/pages";
import { canonicalizeInternalPath } from "@/lib/canonicalize-internal-path";
import { shouldIncludeExtraPageInSitemap } from "@/lib/sitemap-seo-policy";
import {
  pageSocialMeta,
  ensureMetaDescription,
  formationKeywords,
  countryCommercialKeywordsAr,
  countryCommercialKeywordsEn,
} from "@/lib/seo";
import {
  sanitizeOwnedFormationHeadDescription,
  sanitizeOwnedFormationHeadTitle,
  separateCountryFormationHead,
} from "@/lib/head-term-sanitize";
import { FORMATION_FROM_GBP } from "@/lib/pricing";
import { absoluteUrl, siteConfig, whatsappHref } from "@/lib/site";
import { BusinessBankingCompact } from "@/components/marketing/business-banking/section";
import { CountryHashDetails } from "@/components/marketing/country-hash-details";
import { CountryProcedurePicker } from "@/components/marketing/country-procedure-picker";
import { EgyptUkFormationPage } from "@/components/marketing/egypt-uk-formation-page";
import { CountryRepOffice } from "@/components/partners/country-rep-office";
import { WhatsAppClickLink } from "@/components/site/whatsapp-click-link";
import { splitIntoParagraphs } from "@/lib/split-paragraphs";
import {
  COUNTRY_HUB_ENTRIES,
  COUNTRY_PAGE_ANCHORS,
  classifyCountrySection,
  countryAnchorLabel,
  countryGeoAnswer,
  isBlockedPublicCountry,
} from "@/lib/country-hub";
import "@/styles/pages/service-detail.css";
import "@/styles/pages/uk-company-formation.css";
import { applyDescRewrite } from "@/lib/seo-desc-rewrites-2026-11-10b";
import { applyCrawl8Meta } from "@/lib/seo-crawl8-2026-11-19";
import { crawl10H1 } from "@/lib/seo-crawl10-2026-11-19";
import {
  HEAD_TERM_FOLD_BEFORE_TITLES,
  headTermCountryFolds,
} from "@/lib/head-term-cw-copy-2026-11-25";
import { getEgyptUkFormationContent } from "@/lib/egypt-uk-formation";
import { packageTierAnchorId } from "@/lib/company-formation-nav";
import { getPackages } from "@/server/services/catalog";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const extraSlugs = Object.keys(getExtraPages("ar")) as ExtraPageSlug[];

/** Unknown slugs must 404 — do not soft-serve `صفحة | Eteform` with HTTP 200. */
export const dynamicParams = false;

export async function generateStaticParams() {
  const countrySlugs = (await allOriginCountrySlugs()).filter(
    (slug) => !isBlockedPublicCountry(slug),
  );
  return [
    ...countrySlugs.map((slug) => ({ slug })),
    ...extraSlugs.map((slug) => ({ slug })),
  ];
}

function ogImages(title: string, imageSrc?: string) {
  return [
    {
      url: imageSrc || siteConfig.ogImage,
      width: 1200,
      height: 630,
      alt: title,
    },
  ];
}

async function generateMetadataBase({
  params,
  searchParams,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  const country = await resolveOriginCountry(slug, locale);
  if (country?.slug === "india" && isEn) {
    const view = indiaView(indiaEnSource);
    country.h1 = view.h1;
    country.title = view.title;
    country.lead = view.lead;
    country.metaDescription = view.meta;
  }
  if (country?.slug === "egypt") {
    const egyptCopy = getEgyptUkFormationContent(locale);
    const media = mediaForCountry("egypt", locale);
    const egyptTitle = sanitizeOwnedFormationHeadTitle(
      egyptCopy.seoTitle,
      "/egypt",
      locale,
    );
    const egyptDescription = sanitizeOwnedFormationHeadDescription(
      egyptCopy.seoDescription,
      "/egypt",
      locale,
    );
    const social = pageSocialMeta({
      title: egyptTitle,
      description: egyptDescription,
      url: "/egypt",
      locale,
      exactDescription: true,
      image: media.src,
    });
    return {
      title: { absolute: egyptTitle },
      description: egyptDescription,
      keywords: egyptCopy.keywords,
      ...social,
      openGraph: {
        ...social.openGraph,
        images: ogImages(egyptTitle, media.src),
      },
      twitter: {
        ...social.twitter,
        images: [media.src],
      },
    };
  }
  if (country) {
    const media = mediaForCountry(country.slug, locale);
    const rawDescription = country.metaDescription || country.lead;
    const pricedDescription = /£\s*450|£450/i.test(rawDescription)
      ? rawDescription
      : `${country.price}. ${rawDescription}`;
    // Exact-copy pages (item G, /uae) ship the approved meta description verbatim.
    const exactCopy = Boolean(getPriorityCountryCopy(country.slug)?.introAr);
    const path = `/${country.slug}`;
    const description = sanitizeOwnedFormationHeadDescription(
      exactCopy
        ? rawDescription
        : ensureMetaDescription(pricedDescription, locale),
      path,
      locale,
    );
    // Use `title` (≠ H1) so Ahrefs/GSC don't flag duplicate title/H1.
    // Non-absolute → root layout appends "| Eteform".
    const docTitle = separateCountryFormationHead(
      sanitizeOwnedFormationHeadTitle(country.title, path, locale),
      locale,
    );
    const social = pageSocialMeta({
      title: docTitle,
      description,
      url: path,
      locale,
      exactDescription: exactCopy,
    });
    return {
      title: docTitle,
      description,
      keywords: formationKeywords(
        locale,
        isEn
          ? countryCommercialKeywordsEn(country.slug, country.name)
          : countryCommercialKeywordsAr(country.slug, country.name),
      ),
      ...social,
      ...(country.slug === "india"
        ? { alternates: indiaAlternates(isEn ? "en" : "ar") }
        : {}),
      openGraph: {
        ...social.openGraph,
        images: ogImages(country.h1, media.src),
      },
      twitter: {
        ...social.twitter,
        images: [media.src],
      },
    };
  }
  const extra = getExtraPage(slug, locale) as ExtraPageDetail | undefined;
  if (extra) {
    const media = mediaForMorePage(slug, locale);
    const path = `/${slug}`;
    const description = sanitizeOwnedFormationHeadDescription(
      ensureMetaDescription(extra.lead, locale),
      path,
      locale,
    );
    const docTitle = sanitizeOwnedFormationHeadTitle(
      slug === "cyprus-residency"
        ? isEn
          ? "Cyprus permanent residency by investment — vs UK Ltd"
          : "الإقامة الدائمة في قبرص عبر الاستثمار — ومقارنتها بـ UK Ltd"
        : extra.title,
      path,
      locale,
    );
    const social = pageSocialMeta({
      title: docTitle,
      description,
      url: path,
      locale,
    });
    return {
      title: docTitle,
      description: description,
      keywords: formationKeywords(
        locale,
        isEn
          ? [extra.h1, slug, "Eteform"]
          : [extra.h1, "تأسيس شركة بريطانية", slug, "Eteform"],
      ),
      ...social,
      openGraph: {
        ...social.openGraph,
        images: ogImages(extra.h1, media.src),
      },
      twitter: {
        ...social.twitter,
        images: [media.src],
      },
    };
  }
  return notFound();
}

function ExtraServicePage({
  slug,
  extra,
  isEn,
  faqs,
}: {
  slug: string;
  extra: ExtraPageDetail;
  isEn: boolean;
  faqs: { id: string; question: string; answer: string }[];
}) {
  const locale = isEn ? "en" : "ar";
  const L = (path: string) => withLocalePrefix(path, locale);
  const image = mediaForMorePage(slug, locale);
  const [intro, ...restSections] = extra.sections;
  const allPages = getExtraPages(isEn ? "en" : "ar") as Record<
    string,
    ExtraPageDetail
  >;
  const related = Object.entries(allPages)
    .filter(([s]) => s !== slug && shouldIncludeExtraPageInSitemap(s))
    .filter(([, p]) => p.category === extra.category)
    .concat(
      Object.entries(allPages).filter(
        ([s, p]) =>
          s !== slug &&
          shouldIncludeExtraPageInSitemap(s) &&
          p.category !== extra.category,
      ),
    )
    .slice(0, 6);

  const schemas = [
    breadcrumbJsonLd([
      { name: isEn ? "Home" : "الرئيسية", url: L("/") },
      { name: extra.category, url: L(`/${slug}`) },
      { name: extra.title, url: L(`/${slug}`) },
    ]),
    serviceJsonLd({
      name: extra.h1,
      description: extra.lead,
      url: L(`/${slug}`),
    }),
  ];
  if (faqs.length > 0) {
    schemas.push(
      faqJsonLd(faqs.map((f) => ({ question: f.question, answer: f.answer }))),
    );
  }

  return (
    <main>
      <JsonLdScript data={schemas} />

      <section className="eteform-svc-hero">
        <div className="eteform-svc-hero-inner">
          <nav
            className="eteform-svc-crumb"
            aria-label={isEn ? "Breadcrumb" : "مسار التنقل"}
          >
            <Link href={L("/")}>{isEn ? "Home" : "الرئيسية"}</Link>
            <span aria-hidden>/</span>
            <span>{extra.category}</span>
            <span aria-hidden>/</span>
            <span>{extra.title}</span>
          </nav>
          <p className="eteform-svc-kicker">{extra.category}</p>
          <h1 className="eteform-svc-title">{extra.h1}</h1>
          <p className="eteform-svc-lead">
            <ProseText locale={locale}>{extra.lead}</ProseText>
          </p>
          <div className="eteform-svc-hero-meta">
            <p className="eteform-svc-price">
              <span>{isEn ? "From" : "يبدأ من"}</span>
              <strong>{extra.price}</strong>
            </p>
          </div>
          <div className="eteform-svc-hero-actions">
            <a
              href={whatsappHref(undefined, locale)}
              className="btn btn-gold"
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>
            <Link href={L("/contact")} className="btn btn-outline-gold">
              {isEn ? "Contact us" : "تواصل معنا"}
            </Link>
            <Link href={L("/uk-company-formation")} className="btn btn-outline-gold">
              {isEn ? "Form a UK company" : "أسّس شركة UK"}
            </Link>
          </div>
        </div>
      </section>

      <section className="eteform-svc-media">
        <div className="eteform-svc-media-inner">
          <figure className="eteform-svc-figure">
            <Image
              src={image.src}
              alt={image.alt}
              width={1920}
              height={1080}
              className="eteform-svc-img"
              sizes="(max-width: 960px) 100vw, 1100px"
              priority
            />
            <figcaption className="eteform-svc-caption">
              <strong>{extra.title}</strong>
              <span>{image.alt}</span>
            </figcaption>
          </figure>

          <aside className="eteform-svc-aside">
            <h2>{isEn ? "Service summary" : "ملخص الخدمة"}</h2>
            {splitIntoParagraphs(intro?.body || extra.lead).map((para, i) => (
              <p key={i}>
                <ProseText locale={locale}>{para}</ProseText>
              </p>
            ))}
            {intro?.bullets?.length ? (
              <ul className="eteform-svc-aside-list">
                {intro.bullets.slice(0, 4).map((item) => (
                  <li key={item}>
                    <ProseText locale={locale}>{item}</ProseText>
                  </li>
                ))}
              </ul>
            ) : null}
            <div className="eteform-svc-aside-price">
              <span>{isEn ? "Pricing" : "التكلفة"}</span>
              <strong>{extra.price}</strong>
            </div>
            <a
              href={whatsappHref(undefined, locale)}
              className="btn btn-gold eteform-svc-aside-cta"
              target="_blank"
              rel="noreferrer"
            >
              {isEn ? "Request a quote" : "اطلب عرض سعر"}
            </a>
          </aside>
        </div>
      </section>

      <section className="eteform-page eteform-svc-body">
        {(intro ? restSections : extra.sections).map((section) => (
          <article key={section.title} className="eteform-svc-block">
            <h2>{section.title}</h2>
            {section.body
              ? splitIntoParagraphs(section.body).map((para, i) => (
                  <p key={i}>
                    <ProseText locale={locale}>{para}</ProseText>
                  </p>
                ))
              : null}
            {section.bullets?.length ? (
              <ul className="eteform-svc-list">
                {section.bullets.map((item) => (
                  <li key={item}>
                    <ProseText locale={locale}>{item}</ProseText>
                  </li>
                ))}
              </ul>
            ) : null}
          </article>
        ))}

        <PageFaqs
          title={isEn ? "Frequently asked questions" : "أسئلة شائعة"}
          items={faqs}
          locale={locale}
        />
        <ContentCta
          locale={locale}
          primaryHref={L("/contact")}
          primaryLabel={isEn ? "Contact us" : "تواصل معنا"}
        />

        <div className="eteform-svc-related">
          <h2>{isEn ? "Related services" : "خدمات ذات صلة"}</h2>
          <div className="eteform-svc-related-grid">
            {related.map(([relSlug, page]) => {
              const relImg = mediaForMorePage(relSlug, locale);
              return (
                <Link
                  key={relSlug}
                  href={canonicalizeInternalPath(L(`/${relSlug}`), locale)}
                  className="eteform-svc-related-card"
                >
                  <Image
                    src={relImg.src}
                    alt={relImg.alt}
                    width={640}
                    height={360}
                    className="eteform-svc-related-img"
                    sizes="(max-width: 700px) 100vw, 380px"
                  />
                  <div className="eteform-svc-related-body">
                    <span>{page.category}</span>
                    <strong>{page.title}</strong>
                    <em>{page.price}</em>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}

const COUNTRY_LIST_REDIRECTED_SLUGS = new Set([
  "libya",
  "sudan",
  "syria",
  "yemen",
]);

/** Head-term 25 Nov 2026: AR country pages listed in INTERNAL-LINKS.csv (rows 3-16). */
const HEAD_TERM_COUNTRY_INTRO_SLUGS = new Set([
  // egypt uses the dedicated commercial landing (no head-term intro paragraph).
  "saudi", "uae", "oman", "kuwait", "qatar", "bahrain",
  "jordan", "morocco", "algeria", "tunisia", "iraq", "lebanon", "palestine",
]);

/** EN twins (rows 56-69): country names as listed in STAGING-REVIEW.md 3b. */
const HEAD_TERM_COUNTRY_INTRO_EN: Record<string, string> = {
  saudi: "Saudi Arabia", uae: "the UAE", oman: "Oman", kuwait: "Kuwait",
  qatar: "Qatar", bahrain: "Bahrain", jordan: "Jordan", morocco: "Morocco", algeria: "Algeria",
  tunisia: "Tunisia", iraq: "Iraq", lebanon: "Lebanon", palestine: "Palestine",
};

function CountryServicePage({
  country,
  isEn,
  faqs,
}: {
  country: LocalizedCountry;
  isEn: boolean;
  faqs: { id: string; question: string; answer: string }[];
}) {
  if (country.slug === "india" && isEn) {
    const view = indiaView(indiaEnSource);
    country.h1 = view.h1;
    country.title = view.title;
    country.lead = view.lead;
    country.metaDescription = view.meta;
    country.sections = [];
    faqs.splice(0, faqs.length);
  }
  const locale = isEn ? "en" : "ar";
  const L = (path: string) => withLocalePrefix(path, locale);
  const image = mediaForCountry(country.slug, locale);
  const exactCopySource = getPriorityCountryCopy(country.slug);
  const exactIntro = isEn ? exactCopySource?.introEn : exactCopySource?.introAr;
  const exactClosing = isEn
    ? exactCopySource?.closingEn
    : exactCopySource?.closingAr;
  const exactFaqTitle = isEn
    ? exactCopySource?.faqTitleEn
    : exactCopySource?.faqTitleAr;
  // Exact-copy pages (/egypt, /saudi): page CTA prefill from wa-links.json.
  const exactWaPrefill = isEn
    ? exactCopySource?.waPrefillEn
    : exactCopySource?.waPrefillAr;
  const processSection =
    country.sections.find((s) => s.bullets && s.bullets.length > 0) ||
    country.sections[1];
  const relatedServices = [
    {
      // 27 Nov 2026 country-titles follow-up: AR head-term anchors -> /; EN stays on /en.
      href: L("/"),
      label: isEn ? "UK company formation" : "تأسيس شركة بريطانية",
    },
    {
      href: L("/packages"),
      label: isEn
        ? "UK Ltd packages & pricing"
        : "باقات تأسيس شركة بريطانية",
    },
    {
      href: L("/uk-ltd-for-arabs"),
      label: isEn ? "UK Ltd from any country" : "UK Ltd من أي بلد",
    },
    {
      href: L("/verify-identity"),
      label: isEn ? "Identity verification" : "تحقق الهوية (ACSP)",
    },
    {
      href: L("/acsp"),
      label: isEn ? "What is ACSP?" : "ما هو ACSP؟",
    },
    // SEO #9: the guide is Arabic-only; /en/guide/... 301s to
    // /en/uk-company-formation, which this list already links.
    // SEO package 2026-11-12 item 5a: the guide itself 301s to
    // /uk-company-formation, so link the owner page directly (anchor kept).
    ...(isEn
      ? []
      : [
          {
            href: L("/"),
            label: "تأسيس شركة بريطانية أونلاين 2026",
          },
        ]),
    {
      href: L("/stripe-path"),
      label: isEn ? "Stripe path" : "مسار Stripe",
    },
    {
      href: L("/business-banking"),
      label: isEn ? "UK banking guidance" : "إرشاد بنوك UK",
    },
    {
      href: L("/service/registered-office"),
      label: isEn ? "London registered office" : "عنوان مسجّل لندن",
    },
    {
      href: L("/uk-company-formation-cost"),
      label: isEn ? "Full cost breakdown" : "جدول التكلفة الكامل",
    },
    {
      href: L("/uk-company-formation"),
      label: isEn ? "Start UK company formation" : "ابدأ تأسيس شركتك البريطانية",
    },
  ].filter(
    (item) =>
      !["tunisia", "algeria", "pakistan", "lebanon", "iraq", "turkey", "palestine", "nigeria", "philippines", "france", "india", "spain", "italy", "singapore", "netherlands", "australia", "canada", "brazil", "mexico", "south-africa", "kenya", "argentina", "chile", "colombia", "peru", "germany", "malaysia", "portugal"].includes(country.slug) ||
        !item.href.endsWith("/business-banking"),
  );

  /** Prefer nearby markets for internal linking (GEO crawl paths). */
  const relatedPriority: Record<string, string[]> = {
    egypt: ["saudi", "uae", "jordan", "kuwait", "morocco", "lebanon"],
    saudi: ["uae", "egypt", "kuwait", "qatar", "bahrain", "oman"],
    uae: ["saudi", "egypt", "qatar", "kuwait", "bahrain", "oman"],
    kuwait: ["saudi", "uae", "qatar", "bahrain", "egypt", "oman"],
    qatar: ["uae", "saudi", "kuwait", "bahrain", "egypt", "oman"],
    bahrain: ["kuwait", "saudi", "uae", "qatar", "oman", "egypt"],
    oman: ["uae", "saudi", "bahrain", "qatar", "kuwait", "egypt"],
    jordan: ["egypt", "saudi", "lebanon", "palestine", "iraq", "uae"],
    lebanon: ["jordan", "egypt", "syria", "saudi", "uae", "kuwait"],
    morocco: ["tunisia", "algeria", "egypt", "saudi", "uae", "jordan"],
    tunisia: ["algeria", "morocco", "libya", "egypt", "saudi", "uae"],
    algeria: ["morocco", "tunisia", "egypt", "saudi", "uae", "jordan"],
    iraq: ["jordan", "saudi", "kuwait", "uae", "egypt", "lebanon"],
    libya: ["tunisia", "egypt", "algeria", "saudi", "uae", "jordan"],
    sudan: ["egypt", "saudi", "uae", "jordan", "kuwait", "qatar"],
    syria: ["lebanon", "jordan", "egypt", "saudi", "uae", "kuwait"],
    yemen: ["saudi", "uae", "egypt", "oman", "kuwait", "bahrain"],
    palestine: ["jordan", "egypt", "lebanon", "saudi", "uae", "kuwait"],
  };
  const preferred = relatedPriority[country.slug] || [];
  const related = [
    ...preferred
      // SEO follow-up: don't link country slugs that 301 to /countries.
      .filter(
        (slug) =>
          !isBlockedPublicCountry(slug) &&
          !COUNTRY_LIST_REDIRECTED_SLUGS.has(slug),
      )
      .map((s) => getCountry(s, locale))
      .filter((c): c is NonNullable<typeof c> => Boolean(c)),
    ...countries
      .filter(
        (c) =>
          c.slug !== country.slug &&
          !preferred.includes(c.slug) &&
          !isBlockedPublicCountry(c.slug) &&
          !COUNTRY_LIST_REDIRECTED_SLUGS.has(c.slug),
      )
      .map((c) => getCountry(c.slug, locale)!)
      .filter(Boolean),
  ].slice(0, 6);

  /** Corridor pages that should pass internal equity to the Egypt money URL. */
  const egyptEquityNeighbors = new Set([
    "jordan",
    "sudan",
    "libya",
    "morocco",
    "palestine",
    "lebanon",
  ]);
  const egyptDeepLink = {
    href: L("/egypt"),
    label: isEn
      ? "UK Ltd formation from Egypt"
      : "تأسيس شركة بريطانية من مصر",
  };
  const deepGuides =
    country.slug === "egypt"
      ? [
          {
            href: L("/egypt"),
            label: isEn
              ? "UK Ltd formation for Egyptians 2026"
              : "تأسيس UK Ltd للمصريين 2026",
          },
          {
            href: L("/guide/uk-corporation-tax-non-resident-guide"),
            label: isEn
              ? "UK corporation tax for non-residents"
              : "ضريبة الشركات البريطانية لغير المقيمين",
          },
          {
            href: isEn ? L("/uk-company-formation") : L("/"),
            label: isEn
              ? "Complete UK formation guide"
              : "الدليل الشامل لتأسيس شركة في بريطانيا",
          },
        ]
      : [
          ...(egyptEquityNeighbors.has(country.slug) ? [egyptDeepLink] : []),
          {
            href: isEn ? L("/uk-company-formation") : L("/"),
            label: isEn
              ? "Complete UK formation guide"
              : "الدليل الشامل لتأسيس شركة في بريطانيا",
          },
          {
            href: L("/guide/uk-corporation-tax-non-resident-guide"),
            label: isEn
              ? "UK corporation tax for non-residents"
              : "ضريبة الشركات البريطانية لغير المقيمين",
          },
          {
            href: L("/uk-company-formation-cost"),
            label: isEn
              ? "UK company formation cost 2026"
              : "تكلفة تأسيس شركة في بريطانيا 2026",
          },
        ].slice(0, 3);

  const geo = countryGeoAnswer(country.name, country.price, isEn);
  const pageAnchors = COUNTRY_PAGE_ANCHORS.filter((id) => {
    if (id === "faqs") return faqs.length > 0;
    return country.sections.some(
      (section) => classifyCountrySection(section.title).anchor === id,
    );
  });

  const schemas = [
    breadcrumbJsonLd([
      { name: isEn ? "Home" : "الرئيسية", url: L("/") },
      {
        name: isEn ? "UK Ltd from any country" : "UK Ltd من أي بلد",
        url: L("/uk-ltd-for-arabs"),
      },
      { name: country.name, url: L(`/${country.slug}`) },
    ]),
    serviceJsonLd({
      name: country.h1,
      description: country.lead,
      url: L(`/${country.slug}`),
      price: String(FORMATION_FROM_GBP),
      priceCurrency: "GBP",
      category: isEn
        ? `UK company formation from ${country.name}`
        : `تأسيس شركة بريطانية من ${country.name}`,
    }),
    articleJsonLd({
      title: country.h1,
      description: country.lead,
      url: L(`/${country.slug}`),
      datePublished: "2024-06-01",
      dateModified: COUNTRY_GEO_DATE_MODIFIED,
      locale,
      image: image.src,
    }),
    speakableJsonLd({
      url: L(`/${country.slug}`),
      cssSelectors: [
        "h1",
        ".eteform-svc-lead",
        ".eteform-geo-answer h2",
        ".eteform-geo-answer p",
      ],
    }),
  ];
  if (exactIntro) {
    // Item G: WebPage + BreadcrumbList + FAQPage (+ the existing Service
    // offer), every node pointing at the single #organization.
    const pageUrl = absoluteUrl(L(`/${country.slug}`));
    const graphCrumbs = breadcrumbJsonLd([
      { name: isEn ? "Home" : "الرئيسية", url: L("/") },
      {
        name: isEn ? "UK Ltd from any country" : "UK Ltd من أي بلد",
        url: L("/uk-ltd-for-arabs"),
      },
      { name: country.name, url: L(`/${country.slug}`) },
    ]);
    schemas.splice(
      0,
      schemas.length,
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: country.title,
        description: country.metaDescription || country.lead,
        inLanguage: locale,
        publisher: organizationRef(),
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      },
      { ...graphCrumbs, "@id": `${pageUrl}#breadcrumb` },
      serviceJsonLd({
        name: country.h1,
        description: country.metaDescription || country.lead,
        url: L(`/${country.slug}`),
        price: String(FORMATION_FROM_GBP),
        priceCurrency: "GBP",
        category: isEn
          ? `UK company formation from ${country.name}`
          : `تأسيس شركة بريطانية من ${country.name}`,
      }),
    );
    if (faqs.length > 0) {
      schemas.push({
        ...faqJsonLd(
          faqs.map((f) => ({
            question: f.question,
            answer: f.answer.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"),
          })),
          { max: 15 },
        ),
        "@id": `${pageUrl}#faq`,
        url: pageUrl,
        inLanguage: locale,
        isPartOf: { "@id": `${pageUrl}#webpage` },
        publisher: organizationRef(),
      });
    }
  } else if (faqs.length > 0) {
    schemas.push(
      faqJsonLd(faqs.map((f) => ({ question: f.question, answer: f.answer }))),
    );
  }

  return (
    <main>
      <JsonLdScript data={schemas} />

      <section className="eteform-svc-hero">
        <div className="eteform-svc-hero-inner">
          <nav
            className="eteform-svc-crumb"
            aria-label={isEn ? "Breadcrumb" : "مسار التنقل"}
          >
            <Link href={L("/")}>{isEn ? "Home" : "الرئيسية"}</Link>
            <span aria-hidden>/</span>
            <Link href={L("/uk-ltd-for-arabs")}>
              {isEn ? "UK Ltd from any country" : "UK Ltd من أي بلد"}
            </Link>
            <span aria-hidden>/</span>
            <span>{country.name}</span>
          </nav>
          <p className="eteform-svc-kicker">{country.category}</p>
          <h1 className="eteform-svc-title">{separateCountryFormationHead(crawl10H1(isEn ? `/en/${country.slug}` : `/${country.slug}`, sanitizeOwnedFormationHeadTitle(country.h1, `/${country.slug}`, locale)), locale)}</h1>
          {country.slug === "india" ? (
            <p className="mt-2 text-sm">
              {isEn ? (
                <a href="/hi/india">This service in Hindi</a>
              ) : (
                <a href="/hi/india">هذه الخدمة بالهندية</a>
              )}
            </p>
          ) : null}
          <CountryProcedurePicker
            locale={locale}
            label={isEn ? "Country procedures" : "إجراءات الدولة"}
            placeholder={
              isEn
                ? "Country, nationality, or ISO code"
                : "الدولة أو الجنسية أو رمز ISO"
            }
            emptyLabel={isEn ? "No matching country." : "لا توجد دولة مطابقة."}
            guideHint={
              isEn ? "General guide and WhatsApp" : "الدليل العام وواتساب"
            }
            listLabel={isEn ? "Country results" : "نتائج الدول"}
          />
          <details className="mt-3 max-w-xl text-sm">
            <summary className="cursor-pointer text-[var(--eteform-heading)]">
              {isEn ? "Country pages" : "صفحات الدول"}
            </summary>
            <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
              {COUNTRY_HUB_ENTRIES.filter(
                (entry) =>
                  entry.kind === "page" &&
                  // SEO #9: these slugs 301 to /countries; don't link them.
                  !COUNTRY_LIST_REDIRECTED_SLUGS.has(entry.slug),
              ).map(
                (entry) => (
                  <li key={entry.slug}>
                    <Link
                      href={
                        // /from/* pages are English-only at the bare path;
                        // /en/from/* 301s there (SEO #3).
                        entry.href.startsWith("/from/")
                          ? entry.href
                          : L(entry.href)
                      }
                      className="link-gold"
                    >
                      {isEn ? entry.nameEn : entry.nameAr}
                    </Link>
                  </li>
                ),
              )}
              <li>
                <Link href={L("/countries")} className="link-gold">
                  {isEn ? "All countries" : "كل الدول"}
                </Link>
              </li>
            </ul>
          </details>
          <p className="eteform-svc-lead">
            <ProseText locale={locale} markdownLinks>
              {country.lead}
            </ProseText>
          </p>
          <Crawl8LeadAddition path={isEn ? `/en/${country.slug}` : `/${country.slug}`} />
          {!isEn && HEAD_TERM_COUNTRY_INTRO_SLUGS.has(country.slug) ? (
            // Head-term 25 Nov 2026 (CANNIBALISATION.md section 4): head phrase -> home, country page keeps its country.
            <p className="eteform-svc-lead eteform-head-term-intro">
              <Link href="/" className="link-gold underline">
                تأسيس شركة في بريطانيا
              </Link>{" "}
              متاح لأي جنسية دون سفر؛ وهذه الصفحة تشرح ما يخص {country.name}.
            </p>
          ) : null}
          {isEn && HEAD_TERM_COUNTRY_INTRO_EN[country.slug] ? (
            // Head-term 25 Nov 2026 (INTERNAL-LINKS rows 56-69, STAGING-REVIEW 3b). Pending Translator.
            <p className="eteform-svc-lead eteform-head-term-intro">
              <Link href="/en" className="link-gold underline">
                UK company formation
              </Link>{" "}
              {`is available to any nationality, with no travel; this page explains what applies in ${HEAD_TERM_COUNTRY_INTRO_EN[country.slug]}.`}
            </p>
          ) : null}
          {exactIntro ? (
            <div className="eteform-exact-intro mt-4 space-y-3">
              {exactIntro.map((para, i) => (
                <p key={i}>
                  <ProseText locale={locale} markdownLinks>
                    {para}
                  </ProseText>
                </p>
              ))}
            </div>
          ) : (
          <div className="eteform-geo-answer mt-4 rounded-xl border border-[var(--eteform-border)] bg-[var(--eteform-surface-soft)] px-4 py-3 text-sm leading-7 text-[var(--eteform-muted)]">
            <h2 className="text-base font-semibold text-[var(--eteform-heading)]">
              {geo.heading}
            </h2>
            <p className="mt-1">{geo.body}</p>
            <p className="mt-2">
              <Link href={L("/packages")} className="link-gold underline">
                {isEn ? "UK packages" : "باقات UK"}
              </Link>
              {" · "}
              <a
                href="https://wa.me/447418316616"
                className="link-gold underline"
              >
                WhatsApp +44 7418 316616
              </a>
              {" · "}
              <Link href={L("/acsp")} className="link-gold underline">
                {isEn ? "What is ACSP?" : "ما هو ACSP؟"}
              </Link>
            </p>
          </div>
          )}
          <div className="eteform-svc-hero-meta">
            <p className="eteform-svc-price">
              <span>{isEn ? "Packages from" : "الباقات من"}</span>
              <strong>{priceAfterFromLabel(country.price)}</strong>
            </p>
          </div>
          <div className="eteform-svc-hero-actions">
            {country.slug === "egypt" || country.slug === "saudi" ? (
              <>
                <Link href={L("/uk-company-formation")} className="btn btn-gold">
                  {isEn
                    ? "Start your UK company formation"
                    : "ابدأ تأسيس شركتك البريطانية"}
                </Link>
                <WhatsAppClickLink
                  href={whatsappHref(
                    exactWaPrefill ??
                    (isEn
                      ? `Hi, I want the right UK Ltd package from ${country.name}.\n1) Business activity:\n2) Target formation timing:\n3) Does the published total (from £450 + ID check (identity verification: £30 per person Standard or £60 per person Express, charged separately) + £100 Companies House) work for me?`
                      : `مرحبا، أريد معرفة الباقة المناسبة لتأسيس شركة بريطانية من ${country.name}.\n1) نوع النشاط:\n2) موعد التأسيس المتوقع:\n3) هل يناسبني السعر الإجمالي المعلن (من £450 + تحقق الهوية: £30 للشخص قياسي أو £60 للشخص مستعجل (منفصل عن سعر الباقة) + £100 Companies House)؟`),
                    locale,
                    `/${country.slug}`,
                  )}
                  className="btn btn-outline-gold"
                  source="country_hero"
                >
                  {isEn
                    ? "Find the right package free"
                    : "اعرف الباقة المناسبة لنشاطك مجانًا"}
                </WhatsAppClickLink>
              </>
            ) : (
              <>
                <Link href={L("/uk-company-formation")} className="btn btn-gold">
                  {isEn ? "Start formation" : "ابدأ التأسيس"}
                </Link>
                <WhatsAppClickLink
                  href={whatsappHref(undefined, locale, `/${country.slug}`)}
                  className="btn btn-outline-gold"
                  source="country_hero"
                >
                  WhatsApp
                </WhatsAppClickLink>
                <Link href={L("/packages")} className="btn btn-outline-gold">
                  {isEn ? "View packages" : "عرض الباقات"}
                </Link>
                <Link
                  href={L("/uk-ltd-for-arabs")}
                  className="btn btn-outline-gold"
                >
                  {isEn ? "Founders hub" : "دليل المؤسسين"}
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      <CountryRepOffice
        countrySlug={country.slug}
        countryName={country.name}
        isEn={isEn}
      />

      <section className="eteform-svc-media">
        <div className="eteform-svc-media-inner">
          <figure className="eteform-svc-figure">
            <Image
              src={image.src}
              alt={image.alt}
              width={1920}
              height={1080}
              className="eteform-svc-img"
              sizes="(max-width: 960px) 100vw, 1100px"
              priority
            />
            <figcaption className="eteform-svc-caption">
              <strong>
                {isEn
                  ? `UK company formation from ${country.name}`
                  : `تأسيس شركة بريطانية من ${country.name}`}
              </strong>
              <span>{image.alt}</span>
            </figcaption>
          </figure>

          <aside className="eteform-svc-aside">
            <h2>
              {isEn
                ? `UK Ltd formation summary — ${country.name}`
                : `ملخص تأسيس UK Ltd من ${country.name}`}
            </h2>
            <p>
              {isEn
                ? `Remote ACSP formation for founders in ${country.name}. ${country.price}.`
                : `تأسيس عن بُعد عبر ACSP لمؤسسي ${country.name}. ${country.price}.`}
            </p>
            {processSection?.bullets?.length ? (
              <ul className="eteform-svc-aside-list">
                {processSection.bullets.slice(0, 4).map((item) => (
                  <li key={item}>
                    <ProseText locale={locale}>{item}</ProseText>
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="eteform-svc-aside-list">
                <li>
                  {isEn
                    ? "Remote formation with ACSP verification"
                    : "تأسيس عن بُعد مع تحقق ACSP"}
                </li>
                <li>
                  {isEn
                    ? "Usually registered within 24 hours (GOV.UK)"
                    : "عادةً تُسجّل خلال 24 ساعة حسب GOV.UK"}
                </li>
                <li>
                  {isEn
                    ? "London registered office available"
                    : "عنوان مسجّل في لندن متاح"}
                </li>
                <li>
                  {isEn ? "Arabic & English support" : "دعم عربي وإنجليزي"}
                </li>
              </ul>
            )}
            <div className="eteform-svc-aside-price">
              <span>{isEn ? "From" : "يبدأ من"}</span>
              <strong>{country.price}</strong>
            </div>
            <Link
              href={L("/uk-company-formation")}
              className="btn btn-gold eteform-svc-aside-cta"
            >
              {isEn ? "Start formation" : "ابدأ التأسيس"}
            </Link>
          </aside>
        </div>
      </section>

      <section className="eteform-page eteform-svc-body">
        <CountryHashDetails />
        {pageAnchors.length > 0 ? (
          <nav
            aria-label={isEn ? "On this page" : "في هذه الصفحة"}
            className="sticky top-0 z-20 mb-6 border-b border-[var(--eteform-border)] bg-[var(--eteform-surface)] py-2"
          >
            <ul className="flex gap-3 overflow-x-auto text-sm">
              {pageAnchors.map((id) => (
                <li key={id}>
                  <a href={`#${id}`} className="link-gold whitespace-nowrap">
                    {countryAnchorLabel(id, isEn)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
        <RemoteUkFormationProse
          locale={locale}
          contextTitle={
            isEn
              ? `Forming a UK Ltd from ${country.name} — practical overview`
              : `تأسيس UK Ltd من ${country.name} — نظرة عملية`
          }
        />
        {country.slug === "india" && isEn ? (
          <IndiaArticle source={indiaEnSource} mode="after-lead" />
        ) : null}
        {(() => {
          const usedAnchors = new Set<string>();
          const leadNorm = country.lead.trim();
          return country.sections.flatMap((section, index) => {
            const bodyText = section.body?.trim() ?? "";
            if (bodyText === leadNorm && !section.bullets?.length) return [];
            const classified = classifyCountrySection(section.title);
            const anchor =
              classified.anchor && !usedAnchors.has(classified.anchor)
                ? classified.anchor
                : undefined;
            if (anchor) usedAnchors.add(anchor);
            const inner = (
              <>
                {(section.paragraphs ??
                  (section.body ? splitIntoParagraphs(section.body) : [])
                ).map((para, i) => (
                  <p key={i}>
                    <ProseText locale={locale} markdownLinks>
                      {para}
                    </ProseText>
                  </p>
                ))}
                {section.bullets?.length ? (
                  <ul className="eteform-svc-list">
                    {section.bullets.map((item) => (
                      <li key={item}>
                        <ProseText locale={locale} markdownLinks>
                          {item}
                        </ProseText>
                      </li>
                    ))}
                  </ul>
                ) : null}
                {section.paragraphsAfter?.map((para, i) => (
                  <p key={`after-${i}`}>
                    <ProseText locale={locale} markdownLinks>
                      {para}
                    </ProseText>
                  </p>
                ))}
              </>
            );
            const heading = <h2>{section.title}</h2>;
            // Head-term CW copy (P1-C01..C08): unique guide sections folded in
            // after #example, before "Pages to read next".
            const folds = HEAD_TERM_FOLD_BEFORE_TITLES.has(section.title)
              ? headTermCountryFolds(country.slug, locale).map((fold) => (
                  <article key={fold.id} id={fold.id} className="eteform-svc-block">
                    <h2>{fold.title}</h2>
                    {fold.paragraphs.map((para, i) => (
                      <p key={i}>
                        <ProseText locale={locale} markdownLinks>
                          {para}
                        </ProseText>
                      </p>
                    ))}
                  </article>
                ))
              : [];
            if (classified.open) {
              return [
                ...folds,
                <article
                  key={`${section.title}-${index}`}
                  id={anchor}
                  className="eteform-svc-block"
                >
                  {heading}
                  {inner}
                </article>,
              ];
            }
            return [
              ...folds,
              <details
                key={`${section.title}-${index}`}
                id={anchor}
                className="eteform-svc-block"
              >
                <summary className="cursor-pointer">{heading}</summary>
                {inner}
              </details>,
            ];
          });
        })()}

        <nav
          className="eteform-svc-block"
          aria-label={isEn ? "Related services" : "خدمات ذات صلة"}
        >
          <h2>
            {isEn
              ? `Related UK services for founders in ${country.name}`
              : `خدمات UK ذات صلة لمؤسسي ${country.name}`}
          </h2>
          <ul className="eteform-svc-list">
            {relatedServices.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link-gold">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav
          className="eteform-svc-block"
          aria-label={isEn ? "Helpful guides" : "أدلة مفيدة"}
        >
          <h2>{isEn ? "Guides that help you decide" : "أدلة تساعدك تقرّر قبل التأسيس"}</h2>
          <p className="mb-3 text-[var(--eteform-muted)]">
            {isEn
              ? `Clear guides on formation, tax, and cost — written for founders in ${country.name} and outside the UK.`
              : `أدلة واضحة عن التأسيس والضريبة والتكلفة — لمؤسسي ${country.name} وخارج بريطانيا.`}
          </p>
          <ul className="eteform-svc-list">
            {deepGuides.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link-gold">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {country.slug === "saudi" || country.slug === "uae" ? (
          <IdvukReferral
            locale={locale}
            variant="overseas"
            className="eteform-svc-block"
          />
        ) : null}

        <PageFaqs
          id="faqs"
          collapsible
          title={
            exactFaqTitle ??
            (isEn
              ? `FAQs for UK formation from ${country.name}`
              : `أسئلة شائعة لتأسيس UK من ${country.name}`)
          }
          items={faqs}
          locale={locale}
        />
        {exactClosing ? (
          <article className="eteform-svc-block" id="start">
            <h2>{exactClosing.title}</h2>
            {(exactClosing.paragraphs ?? []).map((para, i) => (
              <p key={i}>
                <ProseText locale={locale} markdownLinks>
                  {para}
                </ProseText>
              </p>
            ))}
          </article>
        ) : null}
        <p className="mt-4 text-sm text-[var(--eteform-muted)]">
          <Link href={L("/faq")} className="link-gold underline">
            {isEn ? "Browse all FAQs" : "كل الأسئلة الشائعة"}
          </Link>
          {" · "}
          <Link href={L("/faq/banking")} className="link-gold underline">
            {isEn ? "Banking FAQs" : "أسئلة البنوك"}
          </Link>
        </p>

        <BusinessBankingCompact locale={locale} />

        <ContentCta
          locale={locale}
          primaryHref="/uk-company-formation"
          primaryLabel={
            isEn
              ? "Start your UK company formation"
              : "ابدأ تأسيس شركتك البريطانية"
          }
          secondaryHref="/packages"
          secondaryLabel={
            isEn ? "Compare packages" : "قارن الباقات"
          }
          whatsappSrc={`/${country.slug}`}
          whatsappLabel={
            country.slug === "egypt" || country.slug === "saudi"
              ? isEn
                ? "Find the right package free"
                : "اعرف الباقة المناسبة لنشاطك مجانًا"
              : undefined
          }
          whatsappMessage={
            exactWaPrefill ??
            (country.slug === "egypt" || country.slug === "saudi"
              ? isEn
                ? `Hi, I want the right UK Ltd package from ${country.name}.\n1) Business activity:\n2) Target formation timing:\n3) Does the published total (from £450 + ID check (identity verification: £30 per person Standard or £60 per person Express, charged separately) + £100 Companies House) work for me?`
                : `مرحبا، أريد معرفة الباقة المناسبة لتأسيس شركة بريطانية من ${country.name}.\n1) نوع النشاط:\n2) موعد التأسيس المتوقع:\n3) هل يناسبني السعر الإجمالي المعلن (من £450 + تحقق الهوية: £30 للشخص قياسي أو £60 للشخص مستعجل (منفصل عن سعر الباقة) + £100 Companies House)؟`
              : undefined)
          }
        />

        <div className="mt-8">
          <h2 className="text-lg font-bold text-[var(--eteform-gold-light)]">
            {isEn
              ? "Key UK formation terms"
              : "مصطلحات أساسية لتأسيس شركة UK"}
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {[
              { slug: "acsp", label: "acsp" },
              { slug: "companies-house", label: "companies house" },
              { slug: "uk-ltd", label: "limited company" },
              {
                slug: "confirmation-statement-cs01",
                label: "confirmation statement",
              },
            ].map((term) => (
              <Link
                key={term.slug}
                href={L(`/glossary/${term.slug}`)}
                className="rounded-full border border-[var(--eteform-border)] px-3 py-1 text-xs text-[var(--eteform-muted)] hover:border-[var(--eteform-gold)] hover:text-[var(--eteform-gold)]"
              >
                {term.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="eteform-svc-related">
          <h2>
            {isEn
              ? "Form a UK Ltd from other countries"
              : "تأسيس UK Ltd من دول أخرى"}
          </h2>
          <div className="eteform-svc-related-grid">
            {related.map((c) => {
              const relImg = mediaForCountry(c.slug, locale);
              return (
                <Link
                  key={c.slug}
                  href={L(`/${c.slug}`)}
                  className="eteform-svc-related-card"
                >
                  <Image
                    src={relImg.src}
                    alt={relImg.alt}
                    width={640}
                    height={360}
                    className="eteform-svc-related-img"
                    sizes="(max-width: 700px) 100vw, 380px"
                  />
                  <div className="eteform-svc-related-body">
                    <span>{c.category}</span>
                    <strong>{c.name}</strong>
                    <em>{c.price}</em>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}

export default async function MarketingSlugPage({
  params,
  searchParams,
}: Props) {
  const { slug } = await params;
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  const country = await resolveOriginCountry(slug, locale);
  if (country?.slug === "egypt") {
    const packages = await getPackages(locale);
    const tierOrder = [
      "uk-starter",
      "uk-business",
    ] as const;
    const packageCards = tierOrder
      .map((pkgSlug) => packages.find((p) => p.slug === pkgSlug))
      .filter((p): p is NonNullable<typeof p> => Boolean(p))
      .map((p) => {
        const anchor = packageTierAnchorId(p.slug);
        return {
          slug: p.slug,
          name: p.name,
          description: p.description || "",
          priceLabel: p.priceLabel,
          href: anchor ? `/packages#${anchor}` : "/packages",
        };
      });
    const relatedSlugs = [
      "saudi",
      "uae",
      "kuwait",
      "qatar",
      "jordan",
      "iraq",
      "morocco",
      "lebanon",
    ];
    const relatedCountries = relatedSlugs
      .map((relatedSlug) => getCountry(relatedSlug, locale))
      .filter((c): c is NonNullable<typeof c> => Boolean(c))
      .map((c) => ({
        slug: c.slug,
        name: c.name,
        price: c.price,
      }));
    return (
      <EgyptUkFormationPage
        locale={locale}
        packages={packageCards}
        relatedCountries={relatedCountries}
      />
    );
  }
  if (country) {
    const faqs = getFaqsForCountry(country.slug, locale);
    return (
      <CountryServicePage
        country={country}
        isEn={isEn}
        faqs={faqs.map((f) => ({
          id: f.id,
          question: f.question,
          answer: f.answer,
        }))}
      />
    );
  }

  const extra = getExtraPage(slug, locale) as ExtraPageDetail | undefined;
  if (extra) {
    const faqs = getFaqsForExtraPage(slug, locale);
    return (
      <ExtraServicePage
        slug={slug}
        extra={extra}
        isEn={isEn}
        faqs={faqs.map((f) => ({
          id: f.id,
          question: f.question,
          answer: f.answer,
        }))}
      />
    );
  }

  notFound();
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
  const meta = applyCrawl8Meta(await generateMetadataPreCrawl8(...args));
  const { slug } = await args[0].params;
  const locale = await getRequestLocale(args[0].searchParams);
  const country = await resolveOriginCountry(slug, locale);
  if (!country) return meta;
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
