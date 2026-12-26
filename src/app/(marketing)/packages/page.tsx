import { pilotMetadata } from "@/lib/i18n-ui/metadata";
import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import {
  JsonLdScript,
  breadcrumbJsonLd,
  faqJsonLd,
  productOfferJsonLd,
  professionalServiceJsonLd,
  speakableJsonLd,
} from "@/components/seo/json-ld";
import { BusinessBankingCompact } from "@/components/marketing/business-banking/section";
import { ContentHero, PageFaqs } from "@/components/site/content-page";
import { PackageGrid } from "@/components/site/package-grid";
import { PackagePathChooser } from "@/components/site/package-path-chooser";
import { ActivityFinder } from "@/components/site/activity-finder";
import { ActivityHelpForm } from "@/components/site/activity-help-form";
import { getFaqsForPricing } from "@/lib/faq-data/localize";
import { linkifiedPlainText } from "@/lib/linkify-internal-paths";
import { splitIntoParagraphs } from "@/lib/split-paragraphs";
import { htmlToPlainText } from "@/lib/html-helpers";
import { getRequestLocale, withLocalePrefix } from "@/lib/i18n";
import { packageAudience } from "@/lib/package-compare";
import { buildActivityFinderGroups } from "@/lib/activity-finder";
import { mediaForActivity } from "@/lib/page-media";
import { versionedAsset } from "@/lib/asset-version";
import {
  pageSocialMeta,
  ensureMetaDescription,
  formationKeywords,
} from "@/lib/seo";
import { getPackages } from "@/server/services/catalog";
import { listActivityPages } from "@/server/services/activities";
import "@/styles/pages/activities.css";
import "@/styles/pages/packages.css";
import { applyCrawl8Meta } from "@/lib/seo-crawl8-2026-11-19";

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const HERO_IMG = "/generated/pages/packages-hero.webp";
const TIERS_IMG = "/generated/pages/packages-tiers.webp";

const packageArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700"],
  display: "swap",
  variable: "--font-pkg",
  preload: false,
});

async function generateMetadataPreCrawl8({
  searchParams,
}: PageProps): Promise<Metadata> {
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  const description = ensureMetaDescription(
    isEn
      ? "Compare UK Ltd packages from £450 with Eteform (ACSP). London office included; £100 Companies House shown before you pay. Pick a tier and start online."
      : "قارن باقات Ltd من £450 مع إيتيفورم (ACSP). عنوان لندن مشمول، و£100 Companies House يظهر قبل الدفع — اختر باقتك وابدأ إلكترونياً.", locale, { formation: true });
  return {
    title: isEn
      ? "Compare UK Ltd packages from £450 — clear pricing"
      : "قارن باقات Ltd من £450 — أسعار واضحة قبل الدفع",
    description,
    keywords: formationKeywords(
      locale,
      isEn
        ? [
            "UK Ltd packages",
            "UK Ltd packages from £450",
            "Eteform packages",
            "Companies House fee £100",
            "compare UK Ltd tiers",
          ]
        : [
            "باقات شركة Ltd",
            "باقات تسجيل UK Ltd",
            "أسعار تأسيس UK Ltd من £450",
            "رسوم Companies House £100",
            "مقارنة باقات التأسيس",
          ],
    ),
    ...pageSocialMeta({
      title: isEn
        ? "Compare UK Ltd packages from £450 — clear pricing"
        : "قارن باقات Ltd من £450 — أسعار واضحة قبل الدفع",
      description,
      url: "/packages",
      locale,
      image: HERO_IMG,
    }),
  };
}

export const revalidate = 300;

export default async function PackagesPage({ searchParams }: PageProps) {
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  const L = (path: string) => withLocalePrefix(path, locale);
  const [packages, activityPages, faqs] = await Promise.all([
    getPackages(locale),
    listActivityPages(locale),
    Promise.resolve(getFaqsForPricing(locale)),
  ]);
  // The page shows the first five; the FAQPage uses exactly the same five.
  const visibleFaqs = faqs.slice(0, 5);

  const recommended =
    packages.find((p) => p.isFeatured) ||
    packages.find((p) => p.slug === "uk-business") ||
    packages.find((p) => p.slug === "privacy") ||
    packages[0] ||
    null;

  const finderGroups = buildActivityFinderGroups(activityPages, locale);
  const allActivities = activityPages;

  return (
    <main className={`eteform-page eteform-packages-page ${packageArabic.variable}`}>
      <JsonLdScript
        data={[
          professionalServiceJsonLd(locale),
          breadcrumbJsonLd([
            { name: isEn ? "Home" : "الرئيسية", url: L("/") },
            {
              name: isEn ? "Packages" : "الباقات",
              url: L("/packages"),
            },
          ]),
          ...packages.map((pkg) =>
            productOfferJsonLd({
              name: pkg.name,
              description: htmlToPlainText(pkg.description),
              price: pkg.price ?? "",
              priceCurrency: "GBP",
              image: null,
              url: L(`/order?package=${pkg.slug}`),
            }),
          ),
          ...allActivities.map((a) =>
            productOfferJsonLd({
              name: a.navLabel || a.h1,
              description: htmlToPlainText(a.shortLabel || a.lead),
              price: a.package.price,
              priceCurrency: "GBP",
              image: mediaForActivity(a.slug, locale).src,
              url: L(`/activity/${a.slug}`),
            }),
          ),
          // FAQPage = the visible FAQ (same items, same rendered text).
          faqJsonLd(
            visibleFaqs.map((f) => ({
              question: f.question,
              answer: splitIntoParagraphs(f.answer)
                .map((para) => linkifiedPlainText(para, locale))
                .join(" "),
            })),
          ),
          speakableJsonLd({
            url: L("/packages"),
            cssSelectors: ["h1", ".eteform-page-lead", ".eteform-pkg-summary"],
          }),
        ]}
      />

      <ContentHero
        eyebrow={isEn ? "Eteform" : "Eteform"}
        title={
          isEn
            ? "UK Ltd packages from \u2066£450\u2069"
            : "باقات شركة Ltd من \u2066£450\u2069"
        }
        lead={
          isEn
            ? "Essential is \u2066£450\u2069 and Complete is \u2066£850\u2069. Both include a London registered office. Complete also includes help with a WorldFirst application. Checkout adds [identity verification](/en/identity-verification): \u2066£30\u2069 per person Standard or \u2066£60\u2069 per person Express, plus the \u2066£100\u2069 Companies House fee."
            : "Essential بـ \u2066£450\u2069 وComplete بـ \u2066£850\u2069. كل باقة تشمل عنواناً مسجّلاً في لندن. باقة Complete تضيف مساعدة طلب WorldFirst. عند الدفع يُضاف [تحقق الهوية](/identity-verification): \u2066£30\u2069 للشخص قياسي أو \u2066£60\u2069 للشخص مستعجل، ورسوم Companies House \u2066£100\u2069."
        }
        locale={locale}
        markdownLinks
        image={{
          src: versionedAsset(HERO_IMG),
          alt: isEn
            ? "Eteform UK Ltd packages"
            : "باقات شركة Ltd من Eteform",
        }}
      />

      <div className="eteform-pkg-hero-actions">
        <a className="btn btn-gold" href="#tiers">
          {isEn ? "Compare packages" : "قارن الباقات"}
        </a>
        <Link className="btn btn-outline-gold" href={L("/order")}>
          {isEn ? "Start order" : "ابدأ الطلب"}
        </Link>
      </div>

      <div className="eteform-pkg-summary">
        <div className="eteform-pkg-summary-card">
          <div className="eteform-pkg-summary-item">
            <strong>
              {isEn ? "From " : "من "}
              <bdi dir="ltr">£450</bdi>
            </strong>
            <span>
              {isEn
                ? "Eteform service fee for the Essential package."
                : "أتعاب خدمة Eteform لباقة Essential."}
            </span>
          </div>
          <div className="eteform-pkg-summary-item">
            <strong>{isEn ? "London address" : "عنوان لندن"}</strong>
            <span>
              {isEn
                ? "Registered office included on every package."
                : "عنوان مسجّل مشمول في كل باقة."}
            </span>
          </div>
          <div className="eteform-pkg-summary-item">
            <strong>{isEn ? "ACSP agent" : "وكيل ACSP"}</strong>
            <span>
              {isEn
                ? "Filed by Eteform.com Ltd · 09613257."
                : "يقدّمها Eteform.com Ltd · 09613257."}
            </span>
          </div>
        </div>
      </div>

      {packages.length > 0 ? (
        <section
          id="tiers"
          className="eteform-pkg-section eteform-pkg-section--wide"
          aria-labelledby="pkg-tiers-heading"
        >
          <p className="eteform-pkg-kicker">
            {isEn ? "Formation packages" : "باقات التأسيس"}
          </p>
          <h2 id="pkg-tiers-heading" className="eteform-h2">
            {isEn ? "Package comparison" : "مقارنة الباقات"}
          </h2>
          <p className="eteform-pkg-lead">
            {isEn
              ? "What each package includes, side by side."
              : "ما تشمله كل باقة جنباً إلى جنب."}
          </p>
          <PackageGrid locale={locale} embedded />
          <p className="mt-4 text-sm text-[var(--eteform-muted)]">
            <Link href={L("/uk-company-formation-cost")} className="link-gold underline">
              {isEn ? "Year-one costs" : "تكلفة السنة الأولى"}
            </Link>
            {" · "}
            <Link href={L("/uk-company-formation")} className="link-gold underline">
              {isEn ? "Formation process" : "خطوات التسجيل لدى Companies House"}
            </Link>
            {" · "}
            <Link href={L("/services/uk")} className="link-gold underline">
              {isEn ? "UK services" : "الخدمات البريطانية"}
            </Link>
            {" · "}
            <Link
              href={
                isEn
                  ? "/en/guide/uk-ltd-vs-ireland-estonia"
                  : "/guide/cheapest-company-formation-europe-2026"
              }
              className="link-gold underline"
            >
              {isEn
                ? "Cheapest formation in Europe guide"
                : "دليل أرخص تأسيس شركة في أوروبا"}
            </Link>
          </p>
        </section>
      ) : null}

      <PackagePathChooser locale={locale} />

      {recommended ? (
        <section
          id="recommended"
          className="eteform-pkg-section"
          aria-labelledby="pkg-rec-heading"
        >
          <p className="eteform-pkg-kicker">
            {isEn ? "Package details" : "تفاصيل الباقة"}
          </p>
          <h2 id="pkg-rec-heading" className="eteform-h2">
            {recommended.name}
          </h2>
          <article className="eteform-pkg-rec">
            <div>
              <p className="eteform-pkg-rec-price">{recommended.priceLabel}</p>
              <p className="eteform-pkg-rec-note">
                {isEn
                  ? `+ identity verification (£30 per person Standard or £60 per person Express, charged separately) · + £100 Companies House fee`
                  : `+ تحقق الهوية: £30 للشخص قياسي أو £60 للشخص مستعجل (منفصل عن سعر الباقة) · + £100 رسوم Companies House`}
              </p>
              <p className="mt-3 text-sm leading-7 text-[var(--eteform-muted)]">
                {packageAudience(recommended.slug, locale)}
              </p>
              <div className="eteform-pkg-rec-actions">
                <Link
                  href={L(`/order?package=${recommended.slug}`)}
                  className="btn btn-gold inline-flex"
                >
                  {isEn ? "Order this package" : "اطلب هذه الباقة"}
                </Link>
                <Link
                  href={L("/packages#tiers")}
                  className="btn btn-outline-gold inline-flex text-sm"
                >
                  {isEn ? "All packages" : "كل الباقات"}
                </Link>
              </div>
            </div>
            <div className="eteform-pkg-rec-media">
              <Image
                src={versionedAsset(TIERS_IMG)}
                alt={
                  isEn ? "Eteform package tiers" : "مستويات باقات Eteform"
                }
                width={640}
                height={640}
                sizes="(max-width: 800px) 100vw, 240px"
              />
            </div>
          </article>
        </section>
      ) : null}

      <section
        id="activities"
        className="eteform-pkg-activities"
        aria-labelledby="pkg-act-heading"
      >
        <header className="eteform-pkg-activities-head">
          <p className="eteform-pkg-kicker">
            {isEn ? "Activity packages" : "باقات الأنشطة"}
          </p>
          <h2 id="pkg-act-heading" className="eteform-h2">
            {isEn
              ? "Find the package for your business field"
              : "ابحث عن باقة مجال نشاطك"}
          </h2>
          <p className="eteform-pkg-lead">
            {isEn
              ? `${allActivities.length} ready packages across e-commerce, software, consulting, marketing, education, and trade.`
              : `${allActivities.length} باقة جاهزة عبر التجارة الإلكترونية والبرمجيات والاستشارات والتسويق والتعليم والتجارة.`}
          </p>
        </header>

        <div className="eteform-act-panel">
          <ActivityFinder locale={locale} groups={finderGroups} />
        </div>

        <ActivityHelpForm locale={locale} />

        <p className="eteform-pkg-activities-index">
          <Link href={L("/activities")} className="link-gold underline">
            {isEn ? "Full activity index" : "فهرس الأنشطة الكامل"}
          </Link>
        </p>
      </section>

      <section className="eteform-pkg-section eteform-pkg-section--plain">
        <div className="eteform-pkg-cta-band">
          <h2>
            {isEn ? "Detailed comparison" : "مقارنة تفصيلية"}
          </h2>
          <p>
            {isEn
              ? "Open the comparison table, or continue to order when you have chosen a package."
              : "افتح جدول المقارنة التفصيلي، أو تابع الطلب بعد اختيار الباقة."}
          </p>
          <div className="eteform-pkg-rec-actions">
            <Link href="#pkg-tiers-heading" className="btn btn-outline-gold">
              {isEn ? "Comparison table" : "جدول المقارنة"}
            </Link>
            <Link href={L("/order")} className="btn btn-gold">
              {isEn ? "Start order" : "ابدأ الطلب"}
            </Link>
          </div>
        </div>
      </section>

      <div className="eteform-pkg-section">
        <BusinessBankingCompact locale={locale} />
      </div>

      <PageFaqs
        title={isEn ? "FAQ" : "أسئلة شائعة"}
        items={visibleFaqs}
        locale={locale}
      />
    </main>
  );
}

// Crawl #8 metadata (19 Nov 2026): exact reviewed title/description, applied only while live OLD still matches.
async function generateMetadataPreUiLang(
  ...args: Parameters<typeof generateMetadataPreCrawl8>
) {
  return applyCrawl8Meta(await generateMetadataPreCrawl8(...args));
}

// Site UI languages (cookie, /en pages only): translated title/description/og/twitter
// for visitors with a UI language. Canonical/hreflang unchanged. See src/lib/i18n-ui/metadata.ts.
export async function generateMetadata(
  ...args: Parameters<typeof generateMetadataPreUiLang>
): Promise<Metadata> {
  return pilotMetadata(await generateMetadataPreUiLang(...args), "/packages");
}
