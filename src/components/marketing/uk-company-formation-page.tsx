import Image from "next/image";
import Link from "next/link";
import { BusinessBankingCompact } from "@/components/marketing/business-banking/section";
import {
  JsonLdScript,
  breadcrumbJsonLd,
  faqJsonLd,
  organizationRef,
  serviceJsonLd,
  webpageJsonLd,
} from "@/components/seo/json-ld";
import { UkFormationReviews } from "@/components/marketing/uk-formation-reviews";
import { IdvukReferral } from "@/components/marketing/idvuk-referral";
import { versionedAsset } from "@/lib/asset-version";
import { linkifyMarkdownAndPaths } from "@/lib/linkify-internal-paths";
import type { SiteLocale } from "@/lib/locale";
import { withLocalePrefix } from "@/lib/locale";
import { ukFormationPageMedia } from "@/lib/page-media";
import {
  COMPANIES_HOUSE_FEE_GBP,
  FORMATION_FROM_GBP,
} from "@/lib/pricing";
import { absoluteUrl, whatsappHref } from "@/lib/site";
import {
  UK_COMPANY_FORMATION_PATH,
  UK_FORMATION_LAST_REVIEWED,
  getUkCompanyFormationLanding,
} from "@/lib/uk-company-formation-landing";

export type UkPackageCard = {
  slug: string;
  name: string;
  description: string;
  priceLabel: string;
  href: string;
};

type Props = {
  locale: SiteLocale;
  packages: UkPackageCard[];
};

const FORMATION_VIDEO_ID = "ZtKWVdGbMKY";
const FORMATION_VIDEO_EMBED = `https://www.youtube-nocookie.com/embed/${FORMATION_VIDEO_ID}?rel=0&modestbranding=1`;
const FORMATION_VIDEO_UPLOAD = "2026-12-06T14:07:14+00:00";

export function UkCompanyFormationPage({ locale, packages }: Props) {
  const isEn = locale === "en";
  const L = (path: string) => withLocalePrefix(path, locale);
  const c = getUkCompanyFormationLanding(locale);
  const path = UK_COMPANY_FORMATION_PATH;
  const pageUrl = absoluteUrl(L(path));
  const wa = whatsappHref(c.waMessage, locale, path);
  const heroSrc = versionedAsset(ukFormationPageMedia.hero);
  const docsSrc = versionedAsset(ukFormationPageMedia.documents);
  const alt = isEn ? ukFormationPageMedia.altEn : ukFormationPageMedia.altAr;
  const videoName = isEn
    ? "UK company formation remotely without travel — from £450"
    : "تأسيس شركة في بريطانيا عن بعد دون عناء السفر — من £450";
  const videoDescription = isEn
    ? "How to form a UK Ltd company remotely with Eteform: ACSP filing, identity checks, London registered address, and clear package pricing from £450 plus Companies House fees."
    : "شرح تأسيس شركة في بريطانيا عن بعد مع Eteform: تقديم ACSP، التحقق من الهوية، عنوان مسجل في لندن، وأسعار باقات واضحة من £450 بالإضافة إلى رسوم Companies House.";

  const packageCtas: Record<string, string> = isEn
    ? {
        "uk-starter": "Choose Starter",
        "uk-founder": "Choose Founder",
        "uk-business": "Choose Business",
        "uk-premium": "Explore Premium",
      }
    : {
        "uk-starter": "اختر باقة البداية",
        "uk-founder": "اختر باقة المؤسس",
        "uk-business": "اختر باقة الأعمال",
        "uk-premium": "اكتشف الباقة المميزة",
      };

  return (
    <article className="eteform-page eteform-ukf ukf-commercial">
      <JsonLdScript
        data={[
          webpageJsonLd({
            url: L(path),
            name: c.seoTitle,
            description: c.seoDescription,
            dateModified: UK_FORMATION_LAST_REVIEWED,
            locale,
            speakableCssSelectors: [
              ".ukf-lead-strong",
              ".ukf-faq-q",
              ".ukf-faq-a",
              ".ukf-price-total",
            ],
          }),
          breadcrumbJsonLd([
            { name: isEn ? "Home" : "الرئيسية", url: L("/") },
            {
              name: isEn ? "Company Formation" : "تأسيس الشركات",
              url: L("/uk-company-formation"),
            },
            { name: isEn ? "UK" : "بريطانيا", url: L(path) },
          ]),
          serviceJsonLd({
            name: c.h1,
            description: c.seoDescription,
            url: L(path),
            price: String(FORMATION_FROM_GBP),
            priceCurrency: "GBP",
            category: isEn
              ? "UK company formation for non-residents"
              : "تأسيس شركة في بريطانيا لغير المقيمين",
          }),
          {
            ...faqJsonLd(
              c.faqs.map((f) => ({ question: f.q, answer: f.a })),
              { max: 24, allowAboveDefaultCap: true },
            ),
            "@id": `${pageUrl}#faq`,
            url: pageUrl,
            inLanguage: locale,
            publisher: organizationRef(),
          },
          {
            "@context": "https://schema.org",
            "@type": "VideoObject",
            "@id": `${pageUrl}#formation-video`,
            name: videoName,
            description: videoDescription,
            thumbnailUrl: [
              `https://i.ytimg.com/vi/${FORMATION_VIDEO_ID}/maxresdefault.jpg`,
              `https://i.ytimg.com/vi/${FORMATION_VIDEO_ID}/hqdefault.jpg`,
            ],
            uploadDate: FORMATION_VIDEO_UPLOAD,
            duration: "PT1M20S",
            embedUrl: FORMATION_VIDEO_EMBED,
            contentUrl: `https://www.youtube.com/watch?v=${FORMATION_VIDEO_ID}`,
            inLanguage: isEn ? "en" : "ar",
            publisher: organizationRef(),
          },
        ]}
      />

      <header className="ukf-hero">
        <div className="ukf-container ukf-hero-grid">
          <div className="ukf-hero-copy">
            <nav className="ukf-crumb" aria-label={isEn ? "Breadcrumb" : "مسار التنقل"}>
              <Link href={L("/")}>{isEn ? "Home" : "الرئيسية"}</Link>
              <span aria-hidden>/</span>
              <span>{isEn ? "Company Formation" : "تأسيس الشركات"}</span>
              <span aria-hidden>/</span>
              <span>{isEn ? "UK" : "بريطانيا"}</span>
            </nav>
            <p className="ukf-kicker">{c.kicker}</p>
            <h1 className="ukf-h1">{c.h1}</h1>
            <p className="ukf-lead ukf-lead-strong">{c.subtitle}</p>
            <p className="ukf-lead">{linkifyMarkdownAndPaths(c.lead, locale)}</p>
            <div className="ukf-price-card" aria-label={c.priceEyebrow}>
              <p className="ukf-price-eyebrow">{c.priceEyebrow}</p>
              <p className="ukf-price-total">{c.priceTotal}</p>
              <p className="ukf-price-note">{c.priceNote}</p>
            </div>
            <ul className="ukf-highlights">
              {c.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="ukf-hero-actions">
              <Link href={L("/order")} className="btn btn-gold">
                {c.ctaPrimary}
              </Link>
              <Link href={L("/packages")} className="btn btn-outline-gold">
                {c.ctaPackages}
              </Link>
              <a href={wa} className="btn btn-outline-gold" target="_blank" rel="noopener noreferrer">
                {c.ctaWhatsApp}
              </a>
            </div>
          </div>
          <div className="ukf-hero-media">
            <Image
              src={heroSrc}
              alt={alt.hero}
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
          <div className="ukf-trust ukf-section" style={{ marginTop: 0 }}>
            {c.trustBar.map((item) => (
              <div key={item}>
                <strong>{item}</strong>
              </div>
            ))}
          </div>

          <section className="ukf-section" aria-labelledby="ukf-video">
            <h2 id="ukf-video" className="ukf-section-title">
              {isEn
                ? "Watch: form a UK company remotely"
                : "شاهد: تأسيس شركة في بريطانيا عن بعد"}
            </h2>
            <p className="ukf-section-lead">{videoDescription}</p>
            <div className="ukf-video-frame">
              <iframe
                src={FORMATION_VIDEO_EMBED}
                title={videoName}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
            <p className="ukf-section-lead">
              <a
                href={`https://www.youtube.com/watch?v=${FORMATION_VIDEO_ID}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {isEn ? "Open on YouTube" : "افتح على يوتيوب"}
              </a>
            </p>
          </section>

          <section className="ukf-section" aria-labelledby="ukf-intro">
            <h2 id="ukf-intro" className="ukf-section-title">{c.introHeading}</h2>
            {c.introParas.map((p) => (
              <p key={p.slice(0, 48)} className="ukf-section-lead">{p}</p>
            ))}
            <Link href={L("/order")} className="btn btn-gold ukf-inline-cta">
              {c.introCta}
            </Link>
          </section>

          <section className="ukf-section" aria-labelledby="ukf-benefits">
            <h2 id="ukf-benefits" className="ukf-section-title">{c.benefitsHeading}</h2>
            <div className="ukf-card-grid">
              {c.benefits.map((item) => (
                <div key={item.title} className="ukf-card">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
            <Link href={L("/packages")} className="btn btn-outline-gold ukf-inline-cta">
              {c.benefitsCta}
            </Link>
          </section>

          <section className="ukf-section" aria-labelledby="ukf-legal">
            <h2 id="ukf-legal" className="ukf-section-title">{c.legalHeading}</h2>
            {c.legalParas.map((p) => (
              <p key={p.slice(0, 48)} className="ukf-section-lead">{p}</p>
            ))}
            <dl className="ukf-fact-panel">
              {c.legalFacts.map((f) => (
                <div key={f.label} className="ukf-fact">
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="ukf-section" aria-labelledby="ukf-audiences">
            <h2 id="ukf-audiences" className="ukf-section-title">{c.audiencesHeading}</h2>
            <p className="ukf-section-lead">{c.audiencesLead}</p>
            <div className="ukf-card-grid">
              {c.audiences.map((item) => (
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
            <p className="ukf-section-lead">{c.audiencesNote}</p>
            <Link href={L("/packages")} className="btn btn-outline-gold ukf-inline-cta">
              {c.audiencesCta}
            </Link>
          </section>

          <section className="ukf-section" aria-labelledby="ukf-receive">
            <div className="ukf-two-col">
              <div>
                <h2 id="ukf-receive" className="ukf-section-title">{c.receiveHeading}</h2>
                <p className="ukf-section-lead">{c.receiveLead}</p>
                <div className="ukf-doc-grid">
                  {c.documents.map((doc) => (
                    <article key={doc.title} className="ukf-doc-card">
                      <p className="ukf-doc-sample">{isEn ? "Sample" : "نموذج توضيحي"}</p>
                      <h3>{doc.title}</h3>
                      <p className="ukf-doc-en">{doc.en}</p>
                      <p>{doc.body}</p>
                    </article>
                  ))}
                </div>
                <Link href={L("/order")} className="btn btn-gold ukf-inline-cta">
                  {c.receiveCta}
                </Link>
              </div>
              <div className="ukf-section-img-wrap">
                <Image
                  src={docsSrc}
                  alt={alt.documents}
                  width={1600}
                  height={1000}
                  className="ukf-img"
                  sizes="(max-width: 767px) 100vw, 480px"
                />
              </div>
            </div>
          </section>

          <section className="ukf-section" aria-labelledby="ukf-req">
            <h2 id="ukf-req" className="ukf-section-title">{c.requirementsHeading}</h2>
            <p className="ukf-section-lead">{c.requirementsLead}</p>
            <ul className="ukf-check-list ukf-check-2">
              {c.requirements.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="ukf-section-lead">{c.requirementsNote}</p>
            <Link href={L("/order")} className="btn btn-outline-gold ukf-inline-cta">
              {c.requirementsCta}
            </Link>
          </section>

          <section className="ukf-section" aria-labelledby="ukf-process">
            <h2 id="ukf-process" className="ukf-section-title">{c.processHeading}</h2>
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
            <Link href={L("/order")} className="btn btn-gold ukf-inline-cta">
              {c.processCta}
            </Link>
          </section>

          <section className="ukf-section" aria-labelledby="ukf-docs">
            <h2 id="ukf-docs" className="ukf-section-title">{c.docsHeading}</h2>
            <p className="ukf-section-lead">{c.docsLead}</p>
            <div className="ukf-twin-cards">
              <div className="ukf-card">
                <h3>{isEn ? "Identity documents" : "مستندات الهوية"}</h3>
                <ul className="ukf-check-list">
                  {c.idDocs.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="ukf-card">
                <h3>{isEn ? "Company details" : "بيانات الشركة"}</h3>
                <ul className="ukf-check-list">
                  {c.companyData.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="ukf-section-lead">{c.chVerify}</p>
            <p className="ukf-section-lead">{c.docsNote}</p>
            <a href={wa} className="btn btn-outline-gold ukf-inline-cta" target="_blank" rel="noopener noreferrer">
              {c.docsCta}
            </a>
          </section>

          <section className="ukf-section" aria-labelledby="ukf-idv">
            <h2 id="ukf-idv" className="ukf-section-title">{c.idvHeading}</h2>
            <p className="ukf-kicker">{c.idvSub}</p>
            {c.idvParas.map((p) => (
              <p key={p.slice(0, 48)} className="ukf-section-lead">{p}</p>
            ))}
            <h3 className="ukf-subheading">{c.idvHelpHeading}</h3>
            {c.idvHelpParas.map((p) => (
              <p key={p.slice(0, 48)} className="ukf-section-lead">{p}</p>
            ))}
            <div className="ukf-inline-links">
              <Link href={L("/verify-identity")}>{c.idvCta}</Link>
              <Link href={L("/acsp")}>{isEn ? "What is an ACSP?" : "ما هو ACSP؟"}</Link>
              <Link href={L("/verify-identity")}>
                {isEn ? "Personal code & verification" : "الرمز الشخصي والتحقق"}
              </Link>
            </div>
          </section>

          <section className="ukf-section" aria-labelledby="ukf-timing">
            <h2 id="ukf-timing" className="ukf-section-title">{c.timingHeading}</h2>
            <p className="ukf-section-lead">{c.timingLead}</p>
            <div className="ukf-card-grid ukf-card-grid-3">
              {c.timingCards.map((item) => (
                <div key={item.title} className="ukf-card">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
            <p className="ukf-section-lead">{c.timingNote}</p>
            <div className="ukf-inline-links">
              <Link href={L("/order")}>{c.timingCta}</Link>
              <Link href={L("/service/same-day")}>
                {isEn ? "Same-day filing" : "التسجيل في نفس اليوم"}
              </Link>
            </div>
          </section>

          <section id="ukf-packages" className="ukf-section" aria-labelledby="ukf-pkg">
            <h2 id="ukf-pkg" className="ukf-section-title">{c.packagesHeading}</h2>
            <p className="ukf-section-lead">{c.packagesLead}</p>
            <p className="ukf-section-lead">
              {isEn
                ? `Companies House electronic incorporation fee: £${COMPANIES_HOUSE_FEE_GBP} (added separately).`
                : `رسوم التسجيل الإلكتروني لدى Companies House: £${COMPANIES_HOUSE_FEE_GBP} (تُضاف بشكل منفصل).`}
            </p>
            <div className="ukf-pkg-grid">
              {packages.map((pkg) => (
                <article key={pkg.slug} className="ukf-pkg">
                  <h3>{pkg.name}</h3>
                  <p className="ukf-pkg-price">{pkg.priceLabel}</p>
                  <p>{pkg.description}</p>
                  <Link href={L(pkg.href)} className="btn btn-outline-gold">
                    {packageCtas[pkg.slug] || c.ctaPackages}
                  </Link>
                </article>
              ))}
            </div>
            <Link href={L("/packages")} className="btn btn-gold ukf-inline-cta">
              {c.packagesCompareCta}
            </Link>
          </section>

          <section className="ukf-section" aria-labelledby="ukf-cost">
            <h2 id="ukf-cost" className="ukf-section-title">{c.costHeading}</h2>
            {c.costParas.map((p) => (
              <p key={p.slice(0, 48)} className="ukf-section-lead">{p}</p>
            ))}
            <ul className="ukf-check-list">
              {c.costBreakdown.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="ukf-inline-links">
              <Link href={L("/calculator")}>{c.costCta}</Link>
              <Link href={L("/uk-company-formation-cost")}>{c.costSecondaryCta}</Link>
            </div>
          </section>

          <section className="ukf-section" aria-labelledby="ukf-address">
            <h2 id="ukf-address" className="ukf-section-title">{c.addressHeading}</h2>
            {c.addressParas.map((p) => (
              <p key={p.slice(0, 48)} className="ukf-section-lead">{p}</p>
            ))}
            <div className="ukf-card-grid">
              {c.addressCards.map((item) => (
                <div key={item.title} className="ukf-card">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
            <Link href={L("/service/registered-office")} className="btn btn-outline-gold ukf-inline-cta">
              {c.addressCta}
            </Link>
          </section>

          <section className="ukf-section" aria-labelledby="ukf-banking">
            <h2 id="ukf-banking" className="ukf-section-title">{c.bankingHeading}</h2>
            <p className="ukf-section-lead">{c.bankingLead}</p>
            <div className="ukf-card-grid">
              {c.bankingCards.map((item) => (
                <div key={item.title} className="ukf-card">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
            <p className="ukf-section-lead">{c.bankingNote}</p>
            <Link href={L("/uk-banking")} className="btn btn-outline-gold ukf-inline-cta">
              {c.bankingCta}
            </Link>
          </section>

          <section className="ukf-section" aria-labelledby="ukf-geo">
            <h2 id="ukf-geo" className="ukf-section-title">{c.geoHeading}</h2>
            <p className="ukf-section-lead">{c.geoLead}</p>
            <div className="ukf-guides">
              {c.geoCards.map((item) =>
                item.href ? (
                  <Link key={item.title} href={L(item.href)} className="ukf-guide-link">
                    {item.body}
                  </Link>
                ) : null,
              )}
            </div>
            <Link href={L("/uk-ltd-for-arabs")} className="btn btn-outline-gold ukf-inline-cta">
              {c.geoCta}
            </Link>
          </section>

          <section className="ukf-section" aria-labelledby="ukf-after">
            <h2 id="ukf-after" className="ukf-section-title">{c.afterHeading}</h2>
            <p className="ukf-section-lead">{c.afterLead}</p>
            <div className="ukf-card-grid">
              {c.afterCards.map((item) => (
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
            <Link href={L("/services/uk")} className="btn btn-outline-gold ukf-inline-cta">
              {c.afterCta}
            </Link>
          </section>

          <section className="ukf-section" aria-labelledby="ukf-compliance">
            <h2 id="ukf-compliance" className="ukf-section-title">{c.complianceHeading}</h2>
            <p className="ukf-section-lead">{c.complianceLead}</p>
            <div className="ukf-card-grid">
              {c.complianceItems.map((item) => (
                <div key={item.title} className="ukf-card">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
            <p className="ukf-section-lead">{c.complianceNote}</p>
            <Link href={L("/services/uk")} className="btn btn-outline-gold ukf-inline-cta">
              {c.complianceCta}
            </Link>
          </section>

          <section className="ukf-section" aria-labelledby="ukf-why">
            <h2 id="ukf-why" className="ukf-section-title">{c.whyHeading}</h2>
            <p className="ukf-section-lead">{c.whyLead}</p>
            <div className="ukf-card-grid">
              {c.whyCards.map((item) => (
                <div key={item.title} className="ukf-card">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
            <h3 className="ukf-subheading">{c.credentialsHeading}</h3>
            <ul className="ukf-cred-list">
              {c.credentials.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}:</strong>{" "}
                  {item.href ? (
                    item.href.startsWith("http") ? (
                      <a href={item.href} target="_blank" rel="noopener noreferrer">
                        {item.value}
                      </a>
                    ) : (
                      <Link href={L(item.href)}>{item.value}</Link>
                    )
                  ) : (
                    item.value
                  )}
                </li>
              ))}
            </ul>
            <Link href={L("/order")} className="btn btn-gold ukf-inline-cta">
              {c.whyCta}
            </Link>
          </section>

          <section className="ukf-section" aria-labelledby="ukf-reviews">
            <h2 id="ukf-reviews" className="ukf-section-title">{c.reviewsHeading}</h2>
            <UkFormationReviews locale={locale} />
            <p className="ukf-section-lead">
              <a
                href="https://www.google.com/maps/search/?api=1&query=Eteform.com%20Ltd"
                target="_blank"
                rel="noopener noreferrer"
              >
                {c.reviewsCta}
              </a>
            </p>
          </section>

          <IdvukReferral
            locale={locale}
            variant="directors"
            className="ukf-section"
            headingClassName="ukf-section-title"
          />

          <section className="ukf-section" aria-labelledby="ukf-faq">
            <h2 id="ukf-faq" className="ukf-section-title">{c.faqsHeading}</h2>
            <p className="ukf-faq-reviewed">
              {isEn
                ? `Last reviewed: ${UK_FORMATION_LAST_REVIEWED}`
                : `آخر مراجعة: ${UK_FORMATION_LAST_REVIEWED}`}
            </p>
            <div className="ukf-faq-list">
              {c.faqs.map((faq) => (
                <details key={faq.q} className="ukf-faq-item">
                  <summary>
                    <h3 className="ukf-faq-q">{faq.q}</h3>
                  </summary>
                  <div className="ukf-faq-body">
                    <p className="ukf-faq-a">{faq.a}</p>
                  </div>
                </details>
              ))}
            </div>
          </section>

          <BusinessBankingCompact locale={locale} />

          <section className="ukf-final-cta ukf-section" aria-labelledby="ukf-final">
            <h2 id="ukf-final">{c.finalHeading}</h2>
            {c.finalParas.map((p) => (
              <p key={p.slice(0, 40)} className="ukf-section-lead" style={{ color: "inherit" }}>
                {p}
              </p>
            ))}
            <div className="ukf-final-actions">
              <Link href={L("/order")} className="btn btn-gold">
                {c.finalPrimary}
              </Link>
              <Link href={L("/packages")} className="btn btn-outline-gold">
                {c.finalPackages}
              </Link>
              <a href={wa} className="btn btn-outline-gold" target="_blank" rel="noopener noreferrer">
                {c.finalConsult}
              </a>
            </div>
            <p className="ukf-section-lead" style={{ color: "inherit" }}>
              <a href={`mailto:${c.finalEmail}`}>{c.finalEmail}</a>
            </p>
          </section>

          <section className="ukf-section" aria-labelledby="ukf-sources">
            <h2 id="ukf-sources" className="ukf-section-title">{c.sourcesHeading}</h2>
            <ul className="ukf-source-list">
              {c.sources.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="ukf-legal">{c.legalNotice}</p>
            <p className="ukf-reviewed">
              {c.reviewedLabel}: {UK_FORMATION_LAST_REVIEWED}
            </p>
          </section>
        </div>
      </div>

      <div className="ukf-sticky-cta" role="navigation" aria-label={isEn ? "Quick actions" : "إجراءات سريعة"}>
        <Link href={L("/order")} className="ukf-sticky-cta-btn">
          {c.stickyStart}
        </Link>
        <a href={wa} className="ukf-sticky-cta-wa" target="_blank" rel="noopener noreferrer">
          {c.stickyWa}
        </a>
      </div>
    </article>
  );
}
