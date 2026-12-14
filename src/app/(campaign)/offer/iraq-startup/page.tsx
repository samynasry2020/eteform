import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getRequestLocale, withLocalePrefix } from "@/lib/i18n";
import { pageSocialMeta, ensureMetaDescription } from "@/lib/seo";
import {
  IRAQ_STARTUP_COUPON_CODE,
  IRAQ_STARTUP_MAX_USES,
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
      ? "Iraq-only Startup offer: UK Ltd formation, Companies House fee, IDV for one director, and London registered office for year one — USD $350 with coupon IAMIRAQI."
      : "عرض خاص للعراقيين: تأسيس UK Ltd + رسوم Companies House + تحقق هوية لمدير واحد + عنوان لندن لسنة أولى — 350 دولار بكوبون IAMIRAQI.",
    locale,
    { formation: true },
  );
  return {
    title,
    description,
    robots: { index: false, follow: false },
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

  return (
    <main className="iraq-startup-offer" lang={lang} dir={lang === "ar" ? "rtl" : "ltr"}>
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
          <div className="iraq-startup-offer__price-block">
            <p className="iraq-startup-offer__price">{copy.priceLabel}</p>
            <p className="iraq-startup-offer__price-note">{copy.priceNote}</p>
            <p className="iraq-startup-offer__ends">
              {copy.limitLabel}: {IRAQ_STARTUP_MAX_USES} · {copy.badge}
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
            <p style={{ marginTop: "1.25rem" }}>
              <Link href={altHref}>{lang === "en" ? "العربية" : "English"}</Link>
              {" · "}
              <Link href={withLocalePrefix("/", locale)}>
                {lang === "en" ? "Home" : "الرئيسية"}
              </Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
