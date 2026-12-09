import Image from "next/image";
import Link from "next/link";
import { BusinessBankingCompact } from "@/components/marketing/business-banking/section";
import { IdvukReferral } from "@/components/marketing/idvuk-referral";
import { CountryProcedurePicker } from "@/components/marketing/country-procedure-picker";
import {
  JsonLdScript,
  breadcrumbJsonLd,
  faqJsonLd,
  organizationRef,
  serviceJsonLd,
} from "@/components/seo/json-ld";
import { WhatsAppClickLink } from "@/components/site/whatsapp-click-link";
import { packageTierAnchorId } from "@/lib/company-formation-nav";
import {
  EGYPT_UK_FORMATION_PATH,
  getEgyptUkFormationContent,
} from "@/lib/egypt-uk-formation";
import type { SiteLocale } from "@/lib/locale";
import { withLocalePrefix } from "@/lib/locale";
import { mediaForCountry } from "@/lib/page-media";
import {
  COMPANIES_HOUSE_FEE_GBP,
  FORMATION_FROM_GBP,
} from "@/lib/pricing";
import { absoluteUrl, whatsappHref } from "@/lib/site";

export type EgyptUkPackageCard = {
  slug: string;
  name: string;
  description: string;
  priceLabel: string;
  href: string;
};

type RelatedCountry = {
  slug: string;
  name: string;
  price: string;
};

type Props = {
  locale: SiteLocale;
  packages: EgyptUkPackageCard[];
  relatedCountries: RelatedCountry[];
};

function Paras({ text }: { text: string }) {
  return (
    <>
      {text.split(/\n\n+/).map((p) => (
        <p key={p.slice(0, 64)} className="ukf-section-lead">
          {p}
        </p>
      ))}
    </>
  );
}

export function EgyptUkFormationPage({
  locale,
  packages,
  relatedCountries,
}: Props) {
  const isEn = locale === "en";
  const L = (path: string) => withLocalePrefix(path, locale);
  const c = getEgyptUkFormationContent(locale);
  const path = EGYPT_UK_FORMATION_PATH;
  const pageUrl = absoluteUrl(L(path));
  const wa = whatsappHref(c.waMessage, locale, path);
  const image = mediaForCountry("egypt", locale);
  const contentPackages = c.packages.map((pkg) => {
    const live = packages.find((p) => p.slug === pkg.slug);
    const anchor = packageTierAnchorId(pkg.slug);
    return {
      ...pkg,
      href: live?.href || (anchor ? `/packages#${anchor}` : "/packages"),
      orderHref: `/order?package=${encodeURIComponent(pkg.slug)}`,
      liveName: live?.name,
      livePrice: live?.priceLabel,
    };
  });

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: c.seoTitle,
      description: c.seoDescription,
      inLanguage: locale,
      dateModified: c.lastReviewed,
      publisher: organizationRef(),
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["h1", ".ukf-lead", ".ukf-section-title"],
      },
    },
    {
      ...breadcrumbJsonLd([
        { name: c.crumbHome, url: L("/") },
        { name: c.crumbFormation, url: L("/uk-ltd-for-arabs") },
        { name: c.crumbCountry, url: L(path) },
      ]),
      "@id": `${pageUrl}#breadcrumb`,
    },
    serviceJsonLd({
      name: isEn
        ? "UK Company Formation from Egypt"
        : "تأسيس شركة بريطانية من مصر",
      description: c.seoDescription,
      url: L(path),
      price: String(FORMATION_FROM_GBP + COMPANIES_HOUSE_FEE_GBP),
      priceCurrency: "GBP",
      category: isEn
        ? "UK company formation from Egypt"
        : "تأسيس شركة بريطانية من مصر",
    }),
    {
      "@context": "https://schema.org",
      "@type": "OfferCatalog",
      name: isEn
        ? "UK company formation packages from Egypt"
        : "باقات تأسيس شركة بريطانية من مصر",
      itemListElement: contentPackages.map((pkg, index) => ({
        "@type": "Offer",
        position: index + 1,
        name: pkg.name,
        description: pkg.blurb,
        url: absoluteUrl(L(pkg.href)),
        priceCurrency: "GBP",
        availability: "https://schema.org/InStock",
      })),
    },
    faqJsonLd(c.faqs.map((f) => ({ question: f.q, answer: f.a }))),
    {
      "@context": "https://schema.org",
      "@type": "VideoObject",
      "@id": `${pageUrl}#formation-video`,
      name: isEn
        ? "UK company formation remotely without travel — from £450"
        : "تأسيس شركة في بريطانيا عن بعد دون عناء السفر — من £450",
      description: isEn
        ? "How Egyptians can form a UK Ltd company remotely with Eteform: ACSP filing, identity checks, London registered address, and clear package pricing."
        : "شرح تأسيس شركة في بريطانيا عن بعد من مصر مع Eteform: تقديم ACSP، التحقق من الهوية، عنوان مسجل في لندن، وأسعار باقات واضحة.",
      thumbnailUrl: [
        "https://i.ytimg.com/vi/ZtKWVdGbMKY/maxresdefault.jpg",
        "https://i.ytimg.com/vi/ZtKWVdGbMKY/hqdefault.jpg",
      ],
      uploadDate: "2026-12-06T14:07:14+00:00",
      duration: "PT1M20S",
      embedUrl:
        "https://www.youtube-nocookie.com/embed/ZtKWVdGbMKY?rel=0&modestbranding=1",
      contentUrl: "https://www.youtube.com/watch?v=ZtKWVdGbMKY",
      inLanguage: isEn ? "en" : "ar",
      publisher: organizationRef(),
    },
  ];

  return (
    <article className="eteform-page eteform-ukf ukf-commercial euk-egypt">
      <JsonLdScript data={schemas} />

      <header className="ukf-hero">
        <div className="ukf-container ukf-hero-grid">
          <div className="ukf-hero-copy">
            <nav
              className="ukf-crumb"
              aria-label={isEn ? "Breadcrumb" : "مسار التنقل"}
            >
              <Link href={L("/")}>{c.crumbHome}</Link>
              <span aria-hidden>/</span>
              <Link href={L("/uk-ltd-for-arabs")}>{c.crumbFormation}</Link>
              <span aria-hidden>/</span>
              <span>{c.crumbCountry}</span>
            </nav>
            <p className="ukf-kicker">{c.kicker}</p>
            <h1 className="ukf-h1">{c.h1}</h1>
            <p className="ukf-lead ukf-lead-strong">{c.subtitle}</p>
            <Paras text={c.lead} />
            <div className="ukf-price-card" aria-label={c.priceEyebrow}>
              <p className="ukf-price-eyebrow">{c.priceEyebrow}</p>
              <p className="ukf-price-note">{c.priceNote}</p>
            </div>
            <ul className="ukf-highlights">
              {c.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="ukf-hero-actions">
              <Link href={L("/uk-company-formation")} className="btn btn-gold">
                {c.ctaPrimary}
              </Link>
              <Link href={L("/packages")} className="btn btn-outline-gold">
                {c.ctaPackages}
              </Link>
              <WhatsAppClickLink
                href={wa}
                className="btn btn-outline-gold"
                source="egypt_uk_hero"
              >
                {c.ctaWhatsApp}
              </WhatsAppClickLink>
            </div>
            <p className="ukf-price-note" style={{ marginTop: "1rem" }}>
              {c.trustLine}
            </p>
            <CountryProcedurePicker
              locale={locale}
              label={c.pickerLabel}
              placeholder={c.pickerPlaceholder}
              emptyLabel={c.pickerEmpty}
              guideHint={c.pickerHint}
              listLabel={c.pickerList}
            />
          </div>
          <div className="ukf-hero-media">
            <Image
              src={image.src}
              alt={image.alt}
              width={1600}
              height={1200}
              className="ukf-img"
              sizes="(max-width: 1023px) 100vw, 420px"
              priority
              fetchPriority="high"
            />
          </div>
        </div>
      </header>

      <div className="ukf-body">
        <div className="ukf-container">
          <section className="ukf-section" aria-labelledby="euk-intro">
            <h2 id="euk-intro" className="ukf-section-title">
              {c.introHeading}
            </h2>
            {c.introParas.map((p) => (
              <p key={p.slice(0, 48)} className="ukf-section-lead">
                {p}
              </p>
            ))}
            <Link href={L("/uk-company-formation")} className="btn btn-gold ukf-inline-cta">
              {c.introCta}
            </Link>
          </section>

          <section className="ukf-section" aria-labelledby="euk-video">
            <h2 id="euk-video" className="ukf-section-title">
              {isEn
                ? "Watch: form a UK company from Egypt remotely"
                : "شاهد: تأسيس شركة في بريطانيا عن بعد من مصر"}
            </h2>
            <p className="ukf-section-lead">
              {isEn
                ? "A short walkthrough of remote UK Ltd formation for founders outside the UK — including pricing from £450 plus Companies House fees."
                : "شرح مختصر لتأسيس شركة بريطانية Ltd عن بعد للمؤسسين من مصر والعالم العربي — مع الأسعار من £450 بالإضافة إلى رسوم Companies House."}
            </p>
            <div className="ukf-video-frame">
              <iframe
                src="https://www.youtube-nocookie.com/embed/ZtKWVdGbMKY?rel=0&modestbranding=1"
                title={
                  isEn
                    ? "UK company formation remotely without travel"
                    : "تأسيس شركة في بريطانيا عن بعد دون عناء السفر"
                }
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
            <p className="ukf-section-lead">
              <a
                href="https://www.youtube.com/watch?v=ZtKWVdGbMKY"
                target="_blank"
                rel="noopener noreferrer"
              >
                {isEn ? "Open on YouTube" : "افتح على يوتيوب"}
              </a>
            </p>
          </section>

          <section className="ukf-section" aria-labelledby="euk-benefits">
            <h2 id="euk-benefits" className="ukf-section-title">
              {c.benefitsHeading}
            </h2>
            <p className="ukf-section-lead">{c.benefitsLead}</p>
            <div className="ukf-card-grid">
              {c.benefits.map((item) => (
                <div key={item.title} className="ukf-card">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
            <Link
              href={L("/packages")}
              className="btn btn-outline-gold ukf-inline-cta"
            >
              {c.benefitsCta}
            </Link>
          </section>

          <section className="ukf-section" aria-labelledby="euk-packages">
            <p className="ukf-kicker">{c.packagesEyebrow}</p>
            <h2 id="euk-packages" className="ukf-section-title">
              {c.packagesHeading}
            </h2>
            <p className="ukf-section-lead">{c.packagesLead}</p>
            <div className="ukf-card-grid">
              {contentPackages.map((pkg) => (
                <article key={pkg.slug} className="ukf-card">
                  <h3>{pkg.name}</h3>
                  <p>{pkg.blurb}</p>
                  <p>
                    <strong>{pkg.fees}</strong>
                  </p>
                  <p>
                    <strong>{pkg.total}</strong>
                  </p>
                  <ul className="ukf-check-list">
                    {pkg.includes.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <Link
                    href={L(pkg.orderHref)}
                    className="btn btn-gold ukf-inline-cta"
                  >
                    {pkg.cta}
                  </Link>
                </article>
              ))}
            </div>
            <h3 className="ukf-section-title" style={{ fontSize: "1.15rem" }}>
              {c.packagesNotesHeading}
            </h3>
            <ul className="ukf-check-list">
              {c.packagesNotes.map((note) => (
                <li key={note.slice(0, 48)}>{note}</li>
              ))}
            </ul>
            <div className="ukf-hero-actions">
              <Link href={L("/packages")} className="btn btn-gold">
                {c.packagesPrimaryCta}
              </Link>
              <Link
                href={L("/uk-company-formation-cost")}
                className="btn btn-outline-gold"
              >
                {c.packagesSecondaryCta}
              </Link>
            </div>
          </section>

          <section className="ukf-section" aria-labelledby="euk-cost">
            <h2 id="euk-cost" className="ukf-section-title">
              {c.costHeading}
            </h2>
            {c.costParas.map((p) => (
              <p key={p.slice(0, 48)} className="ukf-section-lead">
                {p}
              </p>
            ))}
            <div className="ukf-card-grid">
              {c.costCards.map((item) => (
                <div key={item.title} className="ukf-card">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
            <p className="ukf-section-lead">{c.costNote}</p>
            <div className="ukf-hero-actions">
              <Link
                href={L("/uk-company-formation-cost")}
                className="btn btn-gold"
              >
                {c.costCta}
              </Link>
              <WhatsAppClickLink
                href={wa}
                className="btn btn-outline-gold"
                source="egypt_uk_cost"
              >
                {c.costSecondaryCta}
              </WhatsAppClickLink>
            </div>
          </section>

          <section className="ukf-section" aria-labelledby="euk-ecom">
            <p className="ukf-kicker">{c.ecommerceEyebrow}</p>
            <h2 id="euk-ecom" className="ukf-section-title">
              {c.ecommerceHeading}
            </h2>
            <Paras text={c.ecommerceLead} />
            <div className="ukf-card-grid">
              {c.ecommerceCards.map((item) => (
                <div key={item.title} className="ukf-card">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
            <Link href={L("/uk-company-formation")} className="btn btn-gold ukf-inline-cta">
              {c.ecommerceCta}
            </Link>
          </section>

          <section className="ukf-section" aria-labelledby="euk-freelance">
            <h2 id="euk-freelance" className="ukf-section-title">
              {c.freelanceHeading}
            </h2>
            <Paras text={c.freelanceLead} />
            <div className="ukf-card-grid">
              {c.freelanceCards.map((item) => (
                <div key={item.title} className="ukf-card">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
            <Link href={L("/uk-company-formation")} className="btn btn-outline-gold ukf-inline-cta">
              {c.freelanceCta}
            </Link>
          </section>

          <section className="ukf-section" aria-labelledby="euk-tech">
            <h2 id="euk-tech" className="ukf-section-title">
              {c.techHeading}
            </h2>
            <p className="ukf-section-lead">{c.techLead}</p>
            <div className="ukf-card-grid">
              {c.techCards.map((item) => (
                <div key={item.title} className="ukf-card">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
            <Link href={L("/uk-company-formation")} className="btn btn-gold ukf-inline-cta">
              {c.techCta}
            </Link>
          </section>

          <section className="ukf-section" aria-labelledby="euk-stripe">
            <p className="ukf-kicker">{c.stripeEyebrow}</p>
            <h2 id="euk-stripe" className="ukf-section-title">
              {c.stripeHeading}
            </h2>
            <Paras text={c.stripeLead} />
            <div className="ukf-card-grid">
              {c.stripeCards.map((item) => (
                <div key={item.title} className="ukf-card">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
            <p className="ukf-section-lead">{c.stripeClose}</p>
            <p className="ukf-section-lead">
              <strong>{c.stripeNote}</strong>
            </p>
            <div className="ukf-hero-actions">
              <WhatsAppClickLink
                href={wa}
                className="btn btn-gold"
                source="egypt_uk_stripe"
              >
                {c.stripeCta}
              </WhatsAppClickLink>
              <Link href={L("/stripe-path")} className="btn btn-outline-gold">
                {c.stripeSecondaryCta}
              </Link>
            </div>
          </section>

          <section className="ukf-section" aria-labelledby="euk-wf">
            <h2 id="euk-wf" className="ukf-section-title">
              {c.worldfirstHeading}
            </h2>
            <Paras text={c.worldfirstLead} />
            <div className="ukf-card-grid">
              {c.worldfirstCards.map((item) => (
                <div key={item.title} className="ukf-card">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
            <p className="ukf-section-lead">{c.worldfirstNote}</p>
            <Link
              href={L("/order?package=uk-founder")}
              className="btn btn-gold ukf-inline-cta"
            >
              {c.worldfirstCta}
            </Link>
          </section>

          <section className="ukf-section" aria-labelledby="euk-elig">
            <h2 id="euk-elig" className="ukf-section-title">
              {c.eligibilityHeading}
            </h2>
            <Paras text={c.eligibilityLead} />
            <div className="ukf-card-grid">
              {c.eligibilityCards.map((item) => (
                <div key={item.title} className="ukf-card">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
            <Link href={L("/uk-company-formation")} className="btn btn-gold ukf-inline-cta">
              {c.eligibilityCta}
            </Link>
          </section>

          <section className="ukf-section" aria-labelledby="euk-docs">
            <h2 id="euk-docs" className="ukf-section-title">
              {c.docsHeading}
            </h2>
            <p className="ukf-section-lead">{c.docsLead}</p>
            <div className="ukf-card-grid">
              {c.docsItems.map((item) => (
                <div key={item.title} className="ukf-card">
                  <h3>{item.title}</h3>
                  <Paras text={item.body} />
                </div>
              ))}
            </div>
            <div className="ukf-twin-cards">
              {c.docsQas.map((item) => (
                <div key={item.title} className="ukf-card">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
            <WhatsAppClickLink
              href={wa}
              className="btn btn-outline-gold ukf-inline-cta"
              source="egypt_uk_docs"
            >
              {c.docsCta}
            </WhatsAppClickLink>
          </section>

          <section className="ukf-section" aria-labelledby="euk-idv">
            <h2 id="euk-idv" className="ukf-section-title">
              {c.idvHeading}
            </h2>
            <Paras text={c.idvLead} />
            <div className="ukf-card-grid">
              {c.idvCards.map((item) => (
                <div key={item.title} className="ukf-card">
                  <h3>{item.title}</h3>
                  <Paras text={item.body} />
                </div>
              ))}
            </div>
            <div className="ukf-hero-actions">
              <Link href={L("/verify-identity")} className="btn btn-gold">
                {c.idvCta}
              </Link>
              <Link href={L("/verify-identity")} className="btn btn-outline-gold">
                {c.idvSecondaryCta}
              </Link>
            </div>
          </section>

          <IdvukReferral
            locale={locale}
            variant="overseas"
            className="ukf-section"
            headingClassName="ukf-section-title"
          />

          <section className="ukf-section" aria-labelledby="euk-process">
            <h2 id="euk-process" className="ukf-section-title">
              {c.processHeading}
            </h2>
            <p className="ukf-section-lead">{c.processLead}</p>
            <div className="ukf-steps">
              {c.process.map((step) => (
                <div key={step.n} className="ukf-step">
                  <p className="ukf-step-n">{step.n}</p>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              ))}
            </div>
            <div className="ukf-hero-actions">
              <Link href={L("/uk-company-formation")} className="btn btn-gold">
                {c.processCta}
              </Link>
              <Link
                href={L("/uk-company-formation")}
                className="btn btn-outline-gold"
              >
                {c.processSecondaryCta}
              </Link>
            </div>
          </section>

          <section className="ukf-section" aria-labelledby="euk-timing">
            <h2 id="euk-timing" className="ukf-section-title">
              {c.timingHeading}
            </h2>
            <Paras text={c.timingLead} />
            <div className="ukf-card-grid">
              {c.timingCards.map((item) => (
                <div key={item.title} className="ukf-card">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
            <WhatsAppClickLink
              href={wa}
              className="btn btn-outline-gold ukf-inline-cta"
              source="egypt_uk_timing"
            >
              {c.timingCta}
            </WhatsAppClickLink>
          </section>

          <section className="ukf-section" aria-labelledby="euk-receive">
            <h2 id="euk-receive" className="ukf-section-title">
              {c.receiveHeading}
            </h2>
            <p className="ukf-section-lead">{c.receiveLead}</p>
            <div className="ukf-doc-grid">
              {c.documents.map((doc) => (
                <article key={doc.title} className="ukf-doc-card">
                  <h3>{doc.title}</h3>
                  <p className="ukf-doc-en">{doc.en}</p>
                  <p>{doc.body}</p>
                </article>
              ))}
            </div>
            <Link href={L("/uk-company-formation")} className="btn btn-gold ukf-inline-cta">
              {c.receiveCta}
            </Link>
          </section>

          <section className="ukf-section" aria-labelledby="euk-address">
            <h2 id="euk-address" className="ukf-section-title">
              {c.addressHeading}
            </h2>
            <Paras text={c.addressLead} />
            <div className="ukf-card-grid">
              {c.addressCards.map((item) => (
                <div key={item.title} className="ukf-card">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                  {item.href ? (
                    <Link href={L(item.href)} className="ukf-card-link">
                      {isEn ? "Learn more" : "المزيد"}
                    </Link>
                  ) : null}
                </div>
              ))}
            </div>
            <Link
              href={L("/service/registered-office")}
              className="btn btn-outline-gold ukf-inline-cta"
            >
              {c.addressCta}
            </Link>
          </section>

          <section className="ukf-section" aria-labelledby="euk-tax">
            <h2 id="euk-tax" className="ukf-section-title">
              {c.taxHeading}
            </h2>
            <Paras text={c.taxLead} />
            <div className="ukf-card-grid">
              {c.taxCards.map((item) => (
                <div key={item.title} className="ukf-card">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
            <Link
              href={L("/services/uk")}
              className="btn btn-outline-gold ukf-inline-cta"
            >
              {c.taxCta}
            </Link>
          </section>

          <section className="ukf-section" aria-labelledby="euk-after">
            <h2 id="euk-after" className="ukf-section-title">
              {c.afterHeading}
            </h2>
            <p className="ukf-section-lead">{c.afterLead}</p>
            <div className="ukf-card-grid">
              {c.afterCards.map((item) => (
                <div key={item.title} className="ukf-card">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
            <Link
              href={L("/services/uk")}
              className="btn btn-gold ukf-inline-cta"
            >
              {c.afterCta}
            </Link>
          </section>

          <section className="ukf-section" aria-labelledby="euk-legalise">
            <h2 id="euk-legalise" className="ukf-section-title">
              {c.legalisationHeading}
            </h2>
            {c.legalisationParas.map((p) => (
              <p key={p.slice(0, 48)} className="ukf-section-lead">
                {p}
              </p>
            ))}
            <Link
              href={L("/document-legalisation")}
              className="btn btn-outline-gold ukf-inline-cta"
            >
              {c.legalisationCta}
            </Link>
          </section>

          <section className="ukf-section" aria-labelledby="euk-compare">
            <h2 id="euk-compare" className="ukf-section-title">
              {c.compareHeading}
            </h2>
            <p className="ukf-section-lead">{c.compareLead}</p>
            <div className="ukf-card-grid">
              {c.compareCards.map((item) => (
                <div key={item.title} className="ukf-card">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
            <p className="ukf-section-lead">{c.compareClose}</p>
            <div className="ukf-hero-actions">
              <Link href={L("/uk-company-formation")} className="btn btn-gold">
                {c.compareCta}
              </Link>
              <Link
                href={L("/egypt-company-formation")}
                className="btn btn-outline-gold"
              >
                {c.compareSecondaryCta}
              </Link>
            </div>
          </section>

          <section className="ukf-section" aria-labelledby="euk-why">
            <h2 id="euk-why" className="ukf-section-title">
              {c.whyHeading}
            </h2>
            <p className="ukf-section-lead">{c.whyLead}</p>
            <div className="ukf-card-grid">
              {c.whyCards.map((item) => (
                <div key={item.title} className="ukf-card">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
            <div className="ukf-hero-actions">
              <Link href={L("/about")} className="btn btn-outline-gold">
                {c.whyCta}
              </Link>
              <Link href={L("/uk-company-formation")} className="btn btn-gold">
                {c.whySecondaryCta}
              </Link>
            </div>
          </section>

          <section className="ukf-section" aria-labelledby="euk-guides">
            <h2 id="euk-guides" className="ukf-section-title">
              {c.guidesHeading}
            </h2>
            <p className="ukf-section-lead">{c.guidesLead}</p>
            <div className="ukf-card-grid">
              {c.guides.map((item) => (
                <div key={item.title} className="ukf-card">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                  {item.href ? (
                    <Link href={L(item.href)} className="ukf-card-link">
                      {isEn ? "Read" : "اقرأ"}
                    </Link>
                  ) : null}
                </div>
              ))}
            </div>
            <Link href={L("/guide")} className="btn btn-outline-gold ukf-inline-cta">
              {c.guidesCta}
            </Link>
          </section>

          <section className="ukf-section" aria-labelledby="euk-faq">
            <h2 id="euk-faq" className="ukf-section-title">
              {c.faqHeading}
            </h2>
            <div className="ukf-faq-list">
              {c.faqs.map((item) => (
                <details key={item.q} className="ukf-faq">
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
            <Link href={L("/uk-company-formation")} className="btn btn-gold ukf-inline-cta">
              {c.faqCta}
            </Link>
          </section>

          <section className="ukf-section" aria-labelledby="euk-related">
            <h2 id="euk-related" className="ukf-section-title">
              {c.relatedHeading}
            </h2>
            <Paras text={c.relatedLead} />
            <div className="ukf-card-grid">
              {relatedCountries.map((country) => (
                <Link
                  key={country.slug}
                  href={L(`/${country.slug}`)}
                  className="ukf-card"
                >
                  <h3>
                    {isEn
                      ? `UK company from ${country.name}`
                      : `تأسيس شركة بريطانية من ${country.name}`}
                  </h3>
                  <p>{country.price}</p>
                </Link>
              ))}
            </div>
            <Link
              href={L("/countries")}
              className="btn btn-outline-gold ukf-inline-cta"
            >
              {c.relatedCta}
            </Link>
          </section>

          <section className="ukf-section" aria-labelledby="euk-sources">
            <h2 id="euk-sources" className="ukf-section-title">
              {c.sourcesHeading}
            </h2>
            <ul className="ukf-check-list">
              {c.sources.map((source) => (
                <li key={source.href}>
                  <a
                    href={source.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ukf-card-link"
                  >
                    {source.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="ukf-price-note">
              {isEn
                ? `Last reviewed: ${c.lastReviewed}`
                : `آخر مراجعة: ${c.lastReviewed}`}
            </p>
          </section>

          <BusinessBankingCompact locale={locale} />

          <section className="ukf-final" aria-labelledby="euk-final">
            <p className="ukf-kicker">{c.finalEyebrow}</p>
            <h2 id="euk-final" className="ukf-section-title">
              {c.finalHeading}
            </h2>
            {c.finalParas.map((p) => (
              <p key={p.slice(0, 48)} className="ukf-section-lead">
                {p}
              </p>
            ))}
            <p className="ukf-price-total">{c.finalPrice}</p>
            <p className="ukf-price-note">{c.finalPriceNote}</p>
            <div className="ukf-hero-actions">
              <Link href={L("/uk-company-formation")} className="btn btn-gold">
                {c.ctaPrimary}
              </Link>
              <Link href={L("/packages")} className="btn btn-outline-gold">
                {c.ctaPackages}
              </Link>
              <WhatsAppClickLink
                href={wa}
                className="btn btn-outline-gold"
                source="egypt_uk_final"
              >
                {c.ctaWhatsApp}
              </WhatsAppClickLink>
            </div>
            <p className="ukf-price-note">{c.finalSupport}</p>
            <p className="ukf-price-note">WhatsApp: +44 7418 316616</p>
          </section>
        </div>
      </div>
    </article>
  );
}
