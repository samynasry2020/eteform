import "@/styles/pages/activities.css";
import type { Metadata } from "next";
import Link from "next/link";
import {
  JsonLdScript,
  breadcrumbJsonLd,
  itemListJsonLd,
} from "@/components/seo/json-ld";
import { getRequestLocale, withLocalePrefix } from "@/lib/i18n";
import { pageSocialMeta, ensureMetaDescription } from "@/lib/seo";
import { listActivityPages } from "@/server/services/activities";
import { RemoteUkFormationProse } from "@/components/site/content-page";
import { PackagePathChooser } from "@/components/site/package-path-chooser";
import { ActivityFinder } from "@/components/site/activity-finder";
import { ActivityHelpForm } from "@/components/site/activity-help-form";
import { buildActivityFinderGroups } from "@/lib/activity-finder";
import { applyCrawl8Meta } from "@/lib/seo-crawl8-2026-11-19";
type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

async function generateMetadataPreCrawl8({
  searchParams,
}: PageProps): Promise<Metadata> {
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  const title = isEn
    ? "UK activity packages — ready-made by business field"
    : "باقات أنشطة تأسيس الشركات — جاهزة حسب مجال عملك";
  // Exact Scope C copy (EN 164 chars). Do not run ensureMetaDescription's 155-char clamp.
  const description = isEn
      ? "40+ activity packages (Amazon, Stripe, tourism…): most prices include the £100 Companies House fee; the £450 packages add it separately. Not the standard /packages."
      : "أكثر من 40 باقة نشاط (أمازون، Stripe، سياحة…): أغلب الأسعار تشمل رسوم Companies House £100، وباقات £450 تضيفها منفصلة. غير الباقات العادية على /packages.";
  return {
    title,
    description,
    keywords: isEn
      ? [
          "UK company formation by activity",
          "UK activity packages",
          "form a UK tourism company",
          "UK Ltd for Amazon sellers",
          "UK company for Stripe",
        ]
      : [
          "باقات أنشطة تأسيس شركة بريطانية",
          "تأسيس شركة سياحة في بريطانيا",
          "تأسيس شركة مركز تدريب",
          "تأسيس شركة حسب النشاط",
          "الفرق بين الباقات العادية وباقات الأنشطة",
        ],
    ...pageSocialMeta({
      title: isEn ? "UK company activities" : "أنشطة تأسيس الشركات في بريطانيا",
      description,
      url: "/activities",
      locale,
      exactDescription: true,
    }),
  };
}

export default async function ActivitiesIndexPage({ searchParams }: PageProps) {
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  const L = (path: string) => withLocalePrefix(path, locale);
  const pages = await listActivityPages(locale);
  const finderGroups = buildActivityFinderGroups(pages, locale);

  return (
    <main className="eteform-activities">
      <JsonLdScript
        data={[
          breadcrumbJsonLd([
            { name: isEn ? "Home" : "الرئيسية", url: L("/") },
            { name: isEn ? "Activities" : "الأنشطة", url: L("/activities") },
          ]),
          itemListJsonLd(
            isEn
              ? "UK company formation by business activity"
              : "تأسيس شركات UK حسب النشاط",
            pages.map((activity) => ({
              name: activity.navLabel || activity.shortLabel || activity.h1,
              url: L(`/activity/${activity.slug}`),
            })),
          ),
        ]}
      />

      <header className="eteform-activities-hero">
        <p className="eteform-activities-kicker">
          {pages.length} {isEn ? "activities" : "نشاطاً"}
        </p>
        <h1 className="eteform-activities-title">
          {isEn
            ? "Activity packages — UK Ltd ready for your field"
            : "باقات الأنشطة — UK Ltd جاهزة لمجال عملك"}
        </h1>
        <p className="eteform-activities-lead">
          {isEn
            ? "Not the same as standard packages on /packages. Each activity is a niche bundle: the final price includes a 10% service discount and, on most packages, the £100 Companies House fee. Where a package page says the £100 fee is separate (for example the £450 packages), it is charged on top. Pick one path only."
            : "ليست مثل الباقات العادية على /packages. كل نشاط باقة مجال جاهزة: السعر النهائي يشمل خصم 10% على الخدمة، ويشمل رسوم Companies House £100 في أغلب الباقات. وحيث تذكر صفحة الباقة أن الرسم £100 منفصل (مثل باقات £450) فيُدفع فوق السعر. اختر مساراً واحداً فقط."}
        </p>
        <div className="eteform-activities-actions">
          <Link href={L("/order?tab=activity")} className="btn btn-gold">
            {isEn ? "Order an activity package" : "اطلب باقة نشاط"}
          </Link>
          <Link
            href={L("/packages")}
            className="btn btn-outline-gold"
          >
            {isEn
              ? "What’s the difference vs standard?"
              : "إيه الفرق عن الباقات العادية؟"}
          </Link>
          <Link
            href={L("/packages")}
            className="btn btn-outline-gold"
          >
            {isEn ? "Compare activities" : "قارن الأنشطة"}
          </Link>
        </div>
      </header>

      <PackagePathChooser locale={locale} active="activity" />

      <div className="eteform-page mx-auto max-w-6xl px-6">
        <RemoteUkFormationProse locale={locale} />
      </div>

      <div className="eteform-activities-body">
        <p className="eteform-activities-chips">
          <span>{isEn ? "High demand:" : "عالي الطلب:"}</span>
          <Link href={L("/activity/stripe-payment-gateways")}>Stripe</Link>
          <Link href={L("/activity/study-abroad-consulting")}>
            {isEn ? "Study abroad" : "الدراسة بالخارج"}
          </Link>
          <Link href={L("/activity/gold-jewelry-trading")}>
            {isEn ? "Gold" : "الذهب"}
          </Link>
          <Link href={L("/activity/tourism-travel")}>
            {isEn ? "Tourism" : "السياحة"}
          </Link>
          <Link href={L("/packages#activities")}>
            {isEn ? "On packages page" : "من صفحة الباقات"}
          </Link>
        </p>

        <h2 className="eteform-activities-section-title">
          {isEn
            ? "Search or browse by category"
            : "ابحث أو تصفّح حسب التصنيف"}
        </h2>
        <ActivityFinder locale={locale} groups={finderGroups} />
        <ActivityHelpForm locale={locale} />

        <p className="eteform-activities-note">
          {isEn ? (
            <>
              Prefer the four standard UK Ltd tiers?{" "}
              <Link href={L("/packages")}>Compare packages</Link>.
            </>
          ) : (
            <>
              تفضل الباقتين العامة؟{" "}
              <Link href={L("/packages")}>قارن الباقات</Link>.
            </>
          )}
        </p>
      </div>
    </main>
  );
}

// Crawl #8 metadata (19 Nov 2026): exact reviewed title/description, applied only while live OLD still matches.
export async function generateMetadata(
  ...args: Parameters<typeof generateMetadataPreCrawl8>
) {
  return applyCrawl8Meta(await generateMetadataPreCrawl8(...args));
}
