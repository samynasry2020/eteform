import "@/styles/pages/activities.css";
import type { Metadata } from "next";
import { Crawl8LeadAddition } from "@/lib/crawl8-lead-additions";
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
  breadcrumbJsonLd,
  faqJsonLd,
  serviceJsonLd,
} from "@/components/seo/json-ld";
import {
  getActivityPage,
  listActivityPages,
  listActivitySlugs,
} from "@/server/services/activities";
import { mediaForActivity } from "@/lib/page-media";
import { relatedActivitySlugsFromFinder } from "@/lib/activity-finder";
import { getRequestLocale, withLocalePrefix } from "@/lib/i18n";
import { catalogPageRobots, pageSocialMeta, ensureMetaDescription } from "@/lib/seo";
import {
  sanitizeOwnedFormationHeadDescription,
  sanitizeOwnedFormationHeadTitle,
} from "@/lib/head-term-sanitize";
import { whatsappHref } from "@/lib/site";
import { MetaCatalogViewContent } from "@/components/seo/meta-catalog-view-content";
import { parseCatalogUsdValue } from "@/lib/meta-catalog";
import { applyScopeAFeeMeta } from "@/lib/activity-bundled-fees";
import { activitySeoTitle } from "@/lib/title-formulas";
import { applyCrawl8Meta } from "@/lib/seo-crawl8-2026-11-19";
import { crawl10H1, applyCrawl10ActivityBody } from "@/lib/seo-crawl10-2026-11-19";

// Fire-pump copy rewrite (GM approved 19 Nov 2026): exact <title> and meta description for this activity only
// (no 155-char clamp, so the sentence is no longer cut). Every other activity keeps the shared formula.
const FIRE_PUMP_SLUG = "fire-pump-white-label";
const FIRE_PUMP_EXACT_META: Record<"ar" | "en", { title: string; description: string }> = {
  en: {
    title: "Fire pumps UK Ltd package | £8000 | Eteform",
    description: "UK Ltd package for fire-pump white-label founders with Companies House filing support. £8000 each; Companies House fee (£100) separate.",
  },
  ar: {
    title: "باقة طرمبات إطفاء وايت ليبل بشركة بريطانية | £8000",
    description: "باقة Ltd لطرمبات الإطفاء وايت ليبل مع تسجيل كيان UK — الشهادات الفنية حسب الباقة المختارة. سعر كل باقة £8000؛ رسم Companies House (£100) منفصل",
  },
};

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateStaticParams() {
  const slugs = await listActivitySlugs();
  return slugs.map((slug) => ({ slug }));
}

async function generateMetadataPreCrawl8({
  params,
  searchParams,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getRequestLocale(searchParams);
  const activity = await getActivityPage(slug, locale);
  if (!activity) return {};
  const image = mediaForActivity(slug, locale);
  const exactMeta =
    slug === FIRE_PUMP_SLUG ? FIRE_PUMP_EXACT_META[locale === "en" ? "en" : "ar"] : undefined;
  const path = `/activity/${activity.slug}`;
  const description = sanitizeOwnedFormationHeadDescription(
    exactMeta
      ? exactMeta.description
      : ensureMetaDescription(activity.seoDescription, locale),
    path,
    locale,
  );
  const safeSeoTitle = sanitizeOwnedFormationHeadTitle(
    exactMeta?.title || activity.seoTitle,
    path,
    locale,
  );
  const social = pageSocialMeta({
    title: safeSeoTitle,
    description,
    url: path,
    locale,
    ...(exactMeta ? { exactDescription: true } : {}),
  });
  return {
    // Spec §2 activity formula: "{package} | {price}", brand only if ≤60.
    title: exactMeta
      ? { absolute: safeSeoTitle }
      : activitySeoTitle(safeSeoTitle),
    description,
    keywords: activity.keywords,
    ...catalogPageRobots("activity", slug),
    ...social,
    openGraph: {
      ...social.openGraph,
      images: [{ url: image.src, width: 1200, height: 630, alt: activity.h1 }],
    },
    twitter: {
      ...social.twitter,
      images: [image.src],
    },
  };
}

export default async function ActivityDetailPage({
  params,
  searchParams,
}: Props) {
  const { slug } = await params;
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  const L = (path: string) => withLocalePrefix(path, locale);
  const activityRaw = await getActivityPage(slug, locale);
  if (!activityRaw) notFound();
  // Crawl #10: display-only exact-old-guarded body rows (DB Activity row untouched).
  const activity = applyCrawl10ActivityBody(isEn ? `/en/activity/${slug}` : `/activity/${slug}`, activityRaw);

  const pkg = activity.package;
  const tiers = activity.packages?.length ? activity.packages : null;
  const compareRows = activity.packageCompare || [];
  const image = mediaForActivity(slug, locale);
  const all = await listActivityPages(locale);
  const preferredRelated = relatedActivitySlugsFromFinder(slug, 6);
  const related =
    preferredRelated.length > 0
      ? preferredRelated
          .map((s) => all.find((a) => a.slug === s))
          .filter((a): a is NonNullable<typeof a> => Boolean(a))
          .slice(0, 6)
      : all.filter((a) => a.slug !== activity.slug).slice(0, 6);
  const orderHref = (tier?: string) =>
    tier
      ? `${L("/order")}?activity=${activity.slug}&tier=${tier}`
      : `${L("/order")}?activity=${activity.slug}`;
  const heroPrice = tiers ? tiers[0]?.price ?? pkg.price : pkg.price;
  // Fire-pump copy rewrite: EN label reads "£8000 per package" (price first); AR "سعر كل باقة £8000".
  const firePumpTiers = Boolean(tiers) && activity.slug === FIRE_PUMP_SLUG;
  const firePumpEnLabel = firePumpTiers && isEn;

  const schemas = [
    serviceJsonLd({
      name: activity.h1,
      description: activity.seoDescription,
      url: L(`/activity/${activity.slug}`),
      price: pkg.price,
    }),
    breadcrumbJsonLd([
      { name: isEn ? "Home" : "الرئيسية", url: L("/") },
      { name: isEn ? "Packages" : "الباقات", url: L("/packages") },
      {
        name: activity.navLabel,
        url: L(`/activity/${activity.slug}`),
      },
    ]),
  ];
  if (activity.faqs.length > 0) {
    schemas.push(
      faqJsonLd(
        activity.faqs.map((f) => ({
          question: f.question,
          answer: f.answer,
        })),
        // Crawl #10: JSON-LD mirrors every visible FAQ on activity pages (was capped at 12).
        { max: activity.faqs.length, allowAboveDefaultCap: true },
      ),
    );
  }

  return (
    <main>
      <MetaCatalogViewContent
        slug={activity.slug}
        value={parseCatalogUsdValue(pkg.price)}
        currency="GBP"
      />
      <JsonLdScript data={schemas} />

      <section className="eteform-act-hero">
        <div className="eteform-act-hero-inner">
          <nav
            className="eteform-act-crumb"
            aria-label={isEn ? "Breadcrumb" : "مسار التنقل"}
          >
            <Link href={L("/")}>{isEn ? "Home" : "الرئيسية"}</Link>
            <span aria-hidden>/</span>
            <Link href={L("/packages#activities")}>
              {isEn ? "Packages" : "الباقات"}
            </Link>
            <span aria-hidden>/</span>
            <span>{activity.navLabel}</span>
          </nav>
          <p className="eteform-act-kicker">{activity.shortLabel}</p>
          <h1 className="eteform-act-title">{crawl10H1(isEn ? `/en/activity/${activity.slug}` : `/activity/${activity.slug}`, sanitizeOwnedFormationHeadTitle(activity.h1, `/activity/${activity.slug}`, locale))}</h1>
          <p className="eteform-act-lead">
            <ProseText locale={locale}>{activity.lead}</ProseText>
          </p>
          <Crawl8LeadAddition path={isEn ? `/en/activity/${activity.slug}` : `/activity/${activity.slug}`} />
          <div className="eteform-act-hero-meta">
            <p className="eteform-act-price">
              {firePumpEnLabel ? (
                <strong>{heroPrice}</strong>
              ) : (
                <span>
                  {tiers
                    ? firePumpTiers
                      ? "سعر كل باقة"
                      : isEn
                        ? "Packages from"
                        : "الباقات من"
                    : isEn
                      ? "Full package"
                      : "الباقة الشاملة"}
                </span>
              )}
              {firePumpEnLabel ? <span>per package</span> : <strong>{heroPrice}</strong>}
            </p>
            <p className="eteform-act-duration">
              <span>{isEn ? "Duration" : "المدة"}</span>
              <strong>{pkg.duration}</strong>
            </p>
          </div>
          <div className="eteform-act-hero-actions">
            {tiers ? (
              <>
                {tiers.map((tier) => (
                  <Link
                    key={tier.id || tier.price}
                    href={orderHref(tier.id)}
                    className={
                      tier.highlight ? "btn btn-gold" : "btn btn-outline-gold"
                    }
                  >
                    {isEn
                      ? `Order ${tier.name} (${tier.price})`
                      : `اطلب ${tier.name} (${tier.price})`}
                  </Link>
                ))}
              </>
            ) : (
              <Link href={orderHref()} className="btn btn-gold">
                {isEn
                  ? `Order ${activity.shortLabel} package`
                  : `اطلب باقة ${activity.shortLabel}`}
              </Link>
            )}
            <a
              href={whatsappHref(undefined, locale)}
              className="btn btn-outline-gold"
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>
            <Link href={L("/packages")} className="btn btn-outline-gold">
              {isEn ? "Compare packages" : "مقارنة الباقات"}
            </Link>
          </div>
        </div>
      </section>

      <section className="eteform-act-media">
        <div className="eteform-act-media-inner">
          <figure className="eteform-act-figure">
            <Image
              src={image.src}
              alt={image.alt}
              width={1920}
              height={1080}
              className="eteform-act-img"
              sizes="(max-width: 960px) 100vw, 1100px"
              priority
            />
            <figcaption className="eteform-act-caption">
              <strong>{activity.navLabel}</strong>
              <span>{image.alt}</span>
            </figcaption>
          </figure>

          <aside className="eteform-act-aside">
            <h2>{isEn ? "Activity summary" : "ملخص النشاط"}</h2>
            <p>
              <span className="eteform-act-aside-label">
                {isEn ? "For whom?" : "لمن؟"}
              </span>
              {activity.audience}
            </p>
            <p>
              <span className="eteform-act-aside-label">
                {isEn ? "SIC guidance:" : "إرشاد SIC:"}
              </span>
              {activity.sicHint}
            </p>
            <ul className="eteform-act-aside-list">
              {activity.benefits.slice(0, 4).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="eteform-act-aside-price">
              {firePumpEnLabel ? (
                <strong>{tiers ? tiers[0]?.price || pkg.price : pkg.price}</strong>
              ) : (
                <span>
                  {tiers
                    ? firePumpTiers
                      ? "سعر كل باقة"
                      : isEn
                        ? "Packages from"
                        : "الباقات من"
                    : pkg.name}
                </span>
              )}
              {firePumpEnLabel ? (
                <span>per package</span>
              ) : (
                <strong>{tiers ? tiers[0]?.price || pkg.price : pkg.price}</strong>
              )}
            </div>
            <Link
              href={orderHref(tiers?.[0]?.id)}
              className="btn btn-gold eteform-act-aside-cta"
            >
              {isEn ? "Start order" : "ابدأ الطلب"}
            </Link>
          </aside>
        </div>
      </section>

      <section className="eteform-page eteform-act-body">
        <RemoteUkFormationProse
          locale={locale}
          contextTitle={
            isEn
              ? `UK Ltd formation for ${activity.shortLabel} — what to expect`
              : `تأسيس شركة بريطانية لنشاط ${activity.shortLabel} — ماذا تتوقع؟`
          }
        />

        <article className="eteform-act-block">
          <h2>
            {isEn
              ? "Why form a UK company for this activity?"
              : "ماذا تستفيد من شركة بريطانية لهذا النشاط؟"}
          </h2>
          <ul className="eteform-act-list">
            {activity.benefits.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>

        <div className="eteform-act-split">
          <article className="eteform-act-block eteform-act-block--fit">
            <h2>{isEn ? "A good fit if…" : "يناسبك إذا…"}</h2>
            <ul className="eteform-act-list">
              {activity.whenItFits.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
          <article className="eteform-act-block eteform-act-block--nofit">
            <h2>{isEn ? "May not suit you if…" : "قد لا يناسبك إذا…"}</h2>
            <ul className="eteform-act-list eteform-act-list--dash">
              {activity.whenItDoesNot.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>

        {activity.sections.map((section) => (
          <article key={section.title} className="eteform-act-block">
            <h2>{section.title}</h2>
            {section.body ? (
              <p>
                <ProseText locale={locale}>{section.body}</ProseText>
              </p>
            ) : null}
            {section.paragraphs?.map((para) => (
              <p key={para}>
                <ProseText locale={locale}>{para}</ProseText>
              </p>
            ))}
            {section.bullets?.length ? (
              <ul className="eteform-act-list">
                {section.bullets.map((item) => (
                  <li key={item}>
                    <ProseText locale={locale}>{item}</ProseText>
                  </li>
                ))}
              </ul>
            ) : null}
          </article>
        ))}

        <section className="eteform-activity-package">
          {tiers ? (
            <>
              <div className="eteform-act-pkg-head">
                <div>
                  <p className="eteform-act-pkg-eyebrow">
                    {isEn
                      ? "Choose the package for this activity"
                      : "اختر الباقة المناسبة لهذا النشاط"}
                  </p>
                  <h2>
                    {isEn
                      ? "Core and Complete — side by side"
                      : "باقة الأساس والمتكاملة — جنباً إلى جنب"}
                  </h2>
                  <p>
                    {isEn
                      ? "Same white-label fire-pump path. Complete adds London Chamber, FMA, FIA and BAFE registration plus the full operating toolkit."
                      : "نفس مسار طرمبات الإطفاء وايت ليبل. المتكاملة تضيف غرفة تجارة لندن وFMA وFIA وBAFE مع أدوات التشغيل الكاملة."}
                  </p>
                </div>
              </div>

              <div className="eteform-act-tier-grid">
                {tiers.map((tier) => (
                  <article
                    key={tier.id || tier.price}
                    className={
                      tier.highlight
                        ? "eteform-act-tier eteform-act-tier--plus"
                        : "eteform-act-tier"
                    }
                  >
                    {tier.badge ? (
                      <p className="eteform-act-tier-badge">{tier.badge}</p>
                    ) : null}
                    <h3>{tier.name}</h3>
                    <p className="eteform-act-tier-price" dir="ltr">
                      {tier.price}
                    </p>
                    <p className="eteform-act-tier-best">{tier.bestFor}</p>
                    <p className="eteform-act-tier-note">
                      <ProseText locale={locale}>{tier.priceNote}</ProseText>
                    </p>
                    <ul className="eteform-act-list">
                      {tier.includes.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    {tier.notIncluded.length ? (
                      <>
                        <h4>{isEn ? "Outside this package" : "خارج هذه الباقة"}</h4>
                        <ul className="eteform-act-list eteform-act-list--dash">
                          {tier.notIncluded.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </>
                    ) : null}
                    <Link
                      href={orderHref(tier.id)}
                      className={
                        tier.highlight
                          ? "btn btn-gold eteform-act-tier-cta"
                          : "btn btn-outline-gold eteform-act-tier-cta"
                      }
                    >
                      {isEn
                        ? `Order ${tier.price}`
                        : `اطلب ${tier.price}`}
                    </Link>
                  </article>
                ))}
              </div>

              {compareRows.length ? (
                <div className="eteform-act-compare">
                  <h3>
                    {isEn ? "Quick comparison" : "مقارنة سريعة"}
                  </h3>
                  <div className="eteform-act-compare-wrap">
                    <table className="eteform-act-compare-table">
                      <thead>
                        <tr>
                          <th scope="col">
                            {isEn ? "Feature" : "البند"}
                          </th>
                          <th scope="col">
                            {tiers[0]?.name || (isEn ? "Core" : "الأساس")}
                          </th>
                          <th scope="col">
                            {tiers[1]?.name || (isEn ? "Complete" : "المتكاملة")}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {compareRows.map((row) => (
                          <tr key={row.feature}>
                            <th scope="row">{row.feature}</th>
                            <td>{row.core}</td>
                            <td>{row.plus}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : null}
            </>
          ) : (
            <>
              <div className="eteform-act-pkg-head">
                <div>
                  <p className="eteform-act-pkg-eyebrow">
                    {isEn
                      ? "Full package for this activity"
                      : "الباقة الشاملة لهذا النشاط"}
                  </p>
                  <h2>{pkg.name}</h2>
                  <p>{pkg.bestFor}</p>
                </div>
                <div className="eteform-act-pkg-price" dir="ltr">
                  {pkg.price}
                </div>
              </div>
              <p className="eteform-act-pkg-note">
                <ProseText locale={locale}>{pkg.priceNote}</ProseText>
              </p>
              <p className="eteform-act-pkg-duration">
                <strong>{isEn ? "Duration: " : "المدة: "}</strong>
                {pkg.duration}
              </p>

              <div className="eteform-act-pkg-grid">
                <div>
                  <h3>{isEn ? "Included in detail" : "شامل بالتفصيل"}</h3>
                  <ul className="eteform-act-list">
                    {pkg.includes.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3>{isEn ? "Not included" : "غير مشمول"}</h3>
                  <ul className="eteform-act-list eteform-act-list--dash">
                    {pkg.notIncluded.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="eteform-act-pkg-grid">
                <div>
                  <h3>{isEn ? "Documents required" : "المستندات المطلوبة"}</h3>
                  <ul className="eteform-act-list eteform-act-list--dot">
                    {pkg.documents.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3>
                    {isEn ? "Data we need from you" : "البيانات التي نحتاجها منك"}
                  </h3>
                  <ul className="eteform-act-list eteform-act-list--dot">
                    {pkg.dataNeeded.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="eteform-act-pkg-timeline">
                <h3>{isEn ? "Timeline" : "الجدول الزمني"}</h3>
                <ol className="eteform-act-timeline">
                  {pkg.timeline.map((step, i) => (
                    <li key={step.title} className="eteform-step">
                      <span className="eteform-step-num">{i + 1}</span>
                      <h4>{step.title}</h4>
                      <p>{step.detail}</p>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="eteform-act-pkg-actions">
                <Link href={orderHref()} className="btn btn-gold">
                  {isEn
                    ? `Order ${activity.shortLabel} package`
                    : `اطلب باقة ${activity.shortLabel}`}
                </Link>
                <Link href={L("/packages")} className="btn btn-outline-gold">
                  {isEn ? "Compare general packages" : "مقارنة الباقات العامة"}
                </Link>
              </div>
            </>
          )}
        </section>

        <PageFaqs
          title={
            isEn
              ? `FAQ — ${activity.navLabel}`
              : `أسئلة شائعة — ${activity.navLabel}`
          }
          items={activity.faqs}
          locale={locale}
        />
        <ContentCta
          locale={locale}
          primaryHref={`/order?activity=${activity.slug}${tiers?.[1]?.id ? `&tier=${tiers[1].id}` : ""}`}
          primaryLabel={
            isEn
              ? "Start formation for this activity"
              : "ابدأ التأسيس لهذا النشاط"
          }
        />

        <div className="eteform-act-related">
          <h2>{isEn ? "Other activities" : "أنشطة أخرى"}</h2>
          <div className="eteform-act-related-grid">
            {related.map((a) => {
              const relImg = mediaForActivity(a.slug, locale);
              return (
                <Link
                  key={a.slug}
                  href={L(`/activity/${a.slug}`)}
                  className="eteform-act-related-card"
                >
                  <Image
                    src={relImg.src}
                    alt={relImg.alt}
                    width={640}
                    height={360}
                    className="eteform-act-related-img"
                    sizes="(max-width: 700px) 100vw, 380px"
                  />
                  <div className="eteform-act-related-body">
                    <span>{a.shortLabel}</span>
                    <strong>{a.navLabel}</strong>
                    <em>{a.package.price}</em>
                  </div>
                </Link>
              );
            })}
          </div>
          <Link href={L("/packages#activities")} className="eteform-act-related-all">
            {isEn ? "All activities →" : "كل الأنشطة ←"}
          </Link>
        </div>
      </section>
    </main>
  );
}

// Crawl #8 metadata (19 Nov 2026): exact reviewed title/description, applied only while live OLD still matches.
export async function generateMetadata(
  ...args: Parameters<typeof generateMetadataPreCrawl8>
) {
  return applyScopeAFeeMeta(applyCrawl8Meta(await generateMetadataPreCrawl8(...args)));
}
