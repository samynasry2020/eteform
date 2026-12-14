import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getRequestLocale, withLocalePrefix } from "@/lib/i18n";
import { pageSocialMeta, ensureMetaDescription } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import {
  JsonLdScript,
  breadcrumbJsonLd,
  faqJsonLd,
  productOfferJsonLd,
  webpageJsonLd,
} from "@/components/seo/json-ld";
import {
  IRAQ_STARTUP_COUPON_CODE,
  IRAQ_STARTUP_MAX_USES,
  IRAQ_STARTUP_PRICE_USD,
  iraqStartupCopy,
  iraqStartupOfferPath,
  iraqStartupOrderPath,
  iraqStartupWhatsAppHref,
  type IraqStartupLocale,
} from "@/lib/iraq-startup-promo";
import "@/styles/pages/iraq-startup-promo.css";

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({
  searchParams,
}: PageProps): Promise<Metadata> {
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  const title = isEn
    ? "Iraq offer: start your UK company for $350 | Eteform"
    : "عرض العراقيين: أسّس شركتك بـ 350 دولار | Eteform";
  const description = ensureMetaDescription(
    isEn
      ? "Iraq-only Eteform Startup offer: UK Ltd formation for USD $350 all-in — Companies House fee, IDV for one director, and London registered office year one. Coupon IAMIRAQI."
      : "عرض إيتيفورم للعراقيين: تأسيس UK Ltd بـ 350 دولار شامل رسوم Companies House وتحقق هوية لمدير واحد وعنوان لندن لسنة أولى. كوبون IAMIRAQI.",
    locale,
    { formation: true },
  );
  return {
    title,
    description,
    keywords: isEn
      ? [
          "Iraq UK company formation",
          "UK Ltd for Iraqis",
          "IAMIRAQI",
          "form UK company Iraq $350",
          "Eteform Iraq Startup",
        ]
      : [
          "تأسيس شركة بريطانية للعراقيين",
          "عرض العراق 350 دولار",
          "IAMIRAQI",
          "تأسيس UK Ltd العراق",
          "إيتيفورم عرض العراقيين",
        ],
    // Indexable for ChatGPT/Bing/Google discovery; still omitted from Guide hub.
    robots: { index: true, follow: true },
    ...pageSocialMeta({
      title,
      description,
      url: "/offer/iraq-startup",
      locale,
    }),
  };
}

export const revalidate = 60;

export default async function IraqStartupOfferPage({ searchParams }: PageProps) {
  const locale = await getRequestLocale(searchParams);
  const lang: IraqStartupLocale = locale === "en" ? "en" : "ar";
  const copy = iraqStartupCopy(lang);
  const orderHref = iraqStartupOrderPath(lang);
  const waHref = iraqStartupWhatsAppHref(lang);
  const altLocale = lang === "en" ? "ar" : "en";
  const altHref = iraqStartupOfferPath(altLocale);
  const pagePath = iraqStartupOfferPath(lang);
  const pageUrl = absoluteUrl(pagePath);

  const schema = [
    webpageJsonLd({
      url: pagePath,
      name: copy.title,
      description: copy.lead,
      dateModified: "2026-12-14",
      locale,
      speakableCssSelectors: ["h1", "[data-chatgpt-answer]", ".iraq-startup-offer__price"],
    }),
    breadcrumbJsonLd([
      { name: lang === "en" ? "Home" : "الرئيسية", url: withLocalePrefix("/", locale) },
      { name: lang === "en" ? "Iraq" : "العراق", url: withLocalePrefix("/iraq", locale) },
      { name: copy.title, url: pagePath },
    ]),
    productOfferJsonLd({
      name: lang === "en" ? "Iraq Startup — UK Ltd for $350" : "Iraq Startup — تأسيس UK Ltd بـ 350 دولار",
      description: copy.chatAnswer,
      url: pagePath,
      price: IRAQ_STARTUP_PRICE_USD,
      priceCurrency: "USD",
    }),
    faqJsonLd(copy.faqs, { max: 8 }),
  ];

  return (
    <main className="iraq-startup-offer" lang={lang} dir={lang === "ar" ? "rtl" : "ltr"}>
      <JsonLdScript data={schema} />
      <header className="iraq-startup-offer__hero">
        <div className="iraq-startup-offer__inner">
          <Image
            src="/brand/eteform-logo-on-dark.svg"
            alt="Eteform"
            width={160}
            height={36}
            priority
          />
          <p className="iraq-startup-offer__kicker">{copy.kicker}</p>
          <h1>{copy.title}</h1>
          <p className="iraq-startup-offer__lead">{copy.lead}</p>
          <p className="iraq-startup-offer__lead" data-chatgpt-answer="true">
            {copy.chatAnswer}
          </p>
          <div className="iraq-startup-offer__price-block">
            <p className="iraq-startup-offer__price">{copy.priceLabel}</p>
            <p className="iraq-startup-offer__price-note">{copy.priceNote}</p>
            <p className="iraq-startup-offer__ends">
              {copy.limitLabel}: {IRAQ_STARTUP_MAX_USES} · {copy.badge} · {IRAQ_STARTUP_COUPON_CODE}
            </p>
          </div>
          <div className="iraq-startup-offer__actions">
            <Link href={orderHref} className="btn btn-gold">
              {copy.cta}
            </Link>
            <Link href={waHref} className="btn btn-outline-gold">
              {copy.whatsappCta}
            </Link>
          </div>
        </div>
      </header>

      <section className="iraq-startup-offer__body">
        <div className="iraq-startup-offer__grid">
          <div className="iraq-startup-offer__section">
            <h2>{copy.includesTitle}</h2>
            <ul>
              {copy.includes.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
          <div className="iraq-startup-offer__section is-fees">
            <h2>{copy.couponTitle}</h2>
            <ul>
              <li>
                <code>{IRAQ_STARTUP_COUPON_CODE}</code> — {copy.couponHint}
              </li>
              <li>{copy.geoNote}</li>
            </ul>
          </div>
        </div>

        <div className="iraq-startup-offer__section" style={{ marginTop: "2rem" }}>
          <h2>{copy.faqTitle}</h2>
          <div>
            {copy.faqs.map((item) => (
              <details key={item.question} style={{ marginBottom: "0.85rem" }}>
                <summary style={{ cursor: "pointer", fontWeight: 700 }}>{item.question}</summary>
                <p style={{ marginTop: "0.5rem", lineHeight: 1.7 }}>{item.answer}</p>
              </details>
            ))}
          </div>
          <p style={{ marginTop: "1.25rem" }}>
            <Link href={withLocalePrefix("/iraq", locale)}>
              {lang === "en" ? "UK formation from Iraq" : "تأسيس شركة بريطانية من العراق"}
            </Link>
            {" · "}
            <Link href={altHref}>{lang === "en" ? "العربية" : "English"}</Link>
            {" · "}
            <Link href={withLocalePrefix("/", locale)}>
              {lang === "en" ? "Home" : "الرئيسية"}
            </Link>
            {" · "}
            <a href={pageUrl}>{pageUrl}</a>
          </p>
        </div>
      </section>
    </main>
  );
}
