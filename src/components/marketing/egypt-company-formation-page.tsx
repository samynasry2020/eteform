import Image from "next/image";
import Link from "next/link";
import {
  JsonLdScript,
  breadcrumbJsonLd,
  faqJsonLd,
  serviceJsonLd,
} from "@/components/seo/json-ld";
import { EgyptInquiryForm } from "@/components/marketing/egypt-inquiry-form";
import { withLocalePrefix } from "@/lib/i18n";
import type { SiteLocale } from "@/lib/locale";
import {
  EGYPT_COMPANY_FORMATION_PATH,
  EGYPT_LAST_REVIEWED,
  getEgyptCompanyFormationContent,
} from "@/lib/egypt-company-formation";
import { whatsappHref } from "@/lib/site";

function SectionCta({
  href,
  label,
  outline = false,
}: {
  href: string;
  label: string;
  outline?: boolean;
}) {
  const external = href.startsWith("http") || href.startsWith("https://wa.");
  const className = outline ? "btn btn-outline-gold" : "btn btn-gold";
  if (external) {
    return (
      <a href={href} className={className} target="_blank" rel="noopener noreferrer">
        {label}
      </a>
    );
  }
  if (href.startsWith("#")) {
    return (
      <a href={href} className={className}>
        {label}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {label}
    </Link>
  );
}

export function EgyptCompanyFormationPage({ locale }: { locale: SiteLocale }) {
  const isEn = locale === "en";
  const L = (path: string) => withLocalePrefix(path, locale);
  const c = getEgyptCompanyFormationContent(locale);
  const path = EGYPT_COMPANY_FORMATION_PATH;
  const wa = whatsappHref(c.waMessage, locale, path);

  return (
    <article className="eg-page">
      <JsonLdScript
        data={[
          breadcrumbJsonLd([
            { name: isEn ? "Home" : "الرئيسية", url: L("/") },
            { name: isEn ? "Egypt" : "مصر", url: L("/egypt") },
            { name: c.h1, url: L(path) },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: c.h1,
            description: c.seoDescription,
            url: `https://eteform.com${L(path)}`,
            dateModified: EGYPT_LAST_REVIEWED,
            inLanguage: isEn ? "en" : "ar",
            isPartOf: {
              "@type": "WebSite",
              name: "ETEFORM",
              url: "https://eteform.com",
            },
            about: [
              { "@type": "Organization", name: "ETEFORM.COM LTD" },
              {
                "@type": "Organization",
                name: isEn
                  ? "General Authority for Investment and Free Zones"
                  : "الهيئة العامة للاستثمار والمناطق الحرة",
              },
            ],
          },
          serviceJsonLd({
            name: isEn ? "Company Formation in Egypt" : "تأسيس الشركات في مصر",
            description: c.seoDescription,
            url: L(path),
            category: isEn
              ? "Egypt company formation (GAFI)"
              : "تأسيس شركة في مصر (هيئة الاستثمار)",
          }),
          faqJsonLd(
            c.faqs.map((f) => ({ question: f.q, answer: f.a })),
            { max: 25, allowAboveDefaultCap: true },
          ),
        ]}
      />

      <header className="eg-hero">
        <div className="eg-hero-media" aria-hidden="true">
          <Image
            src="/generated/egypt-cairo-nile.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="eg-hero-img"
          />
          <div className="eg-hero-scrim" />
        </div>
        <div className="eg-hero-inner">
          <nav className="eg-crumb" aria-label={isEn ? "Breadcrumb" : "مسار التنقل"}>
            <Link href={L("/")}>{isEn ? "Home" : "الرئيسية"}</Link>
            <span aria-hidden>/</span>
            <Link href={L("/egypt")}>{isEn ? "Egypt" : "مصر"}</Link>
            <span aria-hidden>/</span>
            <span>{isEn ? "Company formation" : "تأسيس شركة"}</span>
          </nav>
          <p className="eg-kicker">{c.kicker}</p>
          <h1 className="eg-title">{c.h1}</h1>
          <p className="eg-subtitle">{c.subtitle}</p>
          <p className="eg-lead">{c.lead}</p>
          <div className="eg-hero-panel">
            <p className="eg-hero-panel-title">{c.heroServicesHeading}</p>
            <ul className="eg-points">
              {c.heroServices.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <p className="eg-trust">{c.trustLine}</p>
          <div className="eg-hero-actions">
            <SectionCta href="#consultation" label={c.ctaPrimary} />
            <SectionCta href="#consultation" label={c.ctaSecondary} outline />
            <SectionCta href={wa} label={c.ctaWhatsApp} outline />
          </div>
        </div>
      </header>

      <section className="eg-section" aria-labelledby="eg-intro-heading">
        <div className="eg-section-inner eg-split">
          <div>
            <h2 id="eg-intro-heading">{c.introHeading}</h2>
            {c.introParas.map((para) => (
              <p key={para.slice(0, 40)} className="eg-prose">
                {para}
              </p>
            ))}
            <div className="eg-inline-actions">
              <SectionCta href="#consultation" label={c.introCta} />
            </div>
          </div>
          <div className="eg-aside-media">
            <Image
              src="/generated/services/egypt-full.webp"
              alt={
                isEn
                  ? "Egypt company formation and corporate services"
                  : "تأسيس الشركات في مصر والخدمات المؤسسية"
              }
              width={720}
              height={540}
              className="eg-aside-img"
            />
          </div>
        </div>
      </section>

      <section className="eg-section" aria-labelledby="eg-benefits-heading">
        <div className="eg-section-inner">
          <h2 id="eg-benefits-heading">{c.benefitsHeading}</h2>
          <p className="eg-section-lead">{c.benefitsLead}</p>
          <div className="eg-card-grid">
            {c.benefits.map((item) => (
              <article key={item.title} className="eg-card">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
          <div className="eg-inline-actions">
            <SectionCta href="#company-types" label={c.benefitsCta} outline />
          </div>
        </div>
      </section>

      <section
        id="company-types"
        className="eg-section"
        aria-labelledby="eg-types-heading"
      >
        <div className="eg-section-inner">
          <p className="eg-eyebrow">{c.typesEyebrow}</p>
          <h2 id="eg-types-heading">{c.typesHeading}</h2>
          <p className="eg-section-lead">{c.typesLead}</p>
          <div className="eg-type-grid">
            {c.types.map((type, index) => {
              const typeWa = whatsappHref(
                isEn
                  ? `Hello ETEFORM — I want ${type.nameEnLabel} formation in Egypt via GAFI.`
                  : `مرحباً ETEFORM — أريد ${type.name} عبر هيئة الاستثمار.`,
                locale,
                `${path}#${type.id}`,
              );
              return (
                <details
                  key={type.id}
                  className="eg-type-card"
                  open={index === 0}
                  id={type.id}
                >
                  <summary>
                    <p className="eg-type-name">{type.name}</p>
                    <p className="eg-type-en">{type.nameEnLabel}</p>
                    <p className="eg-type-capital">{type.capital}</p>
                  </summary>
                  <div className="eg-type-body">
                    <p className="eg-type-summary">{type.summary}</p>
                    <ul className="eg-bullet-list">
                      {type.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                    <p className="eg-type-best">
                      <strong>{c.suitableLabel}:</strong> {type.suitable}
                    </p>
                    <dl className="eg-meta">
                      <div className="eg-meta-block">
                        <dt>{c.partnersLabel}</dt>
                        <dd>{type.partners}</dd>
                      </div>
                      <div className="eg-meta-block">
                        <dt>{c.capitalLabel}</dt>
                        <dd>{type.capital}</dd>
                      </div>
                    </dl>
                    <div className="eg-type-actions">
                      <SectionCta href={typeWa} label={type.cta} />
                    </div>
                  </div>
                </details>
              );
            })}
          </div>
          <div className="eg-inline-actions">
            <SectionCta href="#consultation" label={c.typesMainCta} />
          </div>
        </div>
      </section>

      <section className="eg-section" aria-labelledby="eg-choose-heading">
        <div className="eg-section-inner">
          <h2 id="eg-choose-heading">{c.chooseHeading}</h2>
          <p className="eg-section-lead">{c.chooseLead}</p>
          <div className="eg-card-grid">
            {c.chooseCards.map((item) => (
              <article key={item.title} className="eg-card">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
          <div className="eg-inline-actions">
            <SectionCta href="#consultation" label={c.chooseCta} />
          </div>
        </div>
      </section>

      <section id="cost" className="eg-section" aria-labelledby="eg-cost-heading">
        <div className="eg-section-inner">
          <h2 id="eg-cost-heading">{c.costHeading}</h2>
          <p className="eg-section-lead">{c.costLead}</p>
          <div className="eg-card-grid">
            {c.costItems.map((item) => (
              <article key={item.title} className="eg-card">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
          <p className="eg-source">{c.costNote}</p>
          <div className="eg-inline-actions">
            <SectionCta href="#consultation" label={c.costCta} />
          </div>
        </div>
      </section>

      <section className="eg-section" aria-labelledby="eg-services-heading">
        <div className="eg-section-inner">
          <h2 id="eg-services-heading">{c.servicesIncludedHeading}</h2>
          <p className="eg-section-lead">{c.servicesIncludedLead}</p>
          <div className="eg-card-grid">
            {c.servicesIncluded.map((item) => (
              <article key={item.title} className="eg-card">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
          <div className="eg-inline-actions">
            <SectionCta href="#consultation" label={c.servicesIncludedCta} />
          </div>
        </div>
      </section>

      <section className="eg-section" aria-labelledby="eg-foreign-heading">
        <div className="eg-section-inner">
          <h2 id="eg-foreign-heading">{c.foreignersHeading}</h2>
          {c.foreignersParas.map((para) => (
            <p key={para.slice(0, 40)} className="eg-prose">
              {para}
            </p>
          ))}
          <div className="eg-inline-actions">
            <SectionCta href="#consultation" label={c.foreignersCta} />
          </div>
        </div>
      </section>

      <section className="eg-section" aria-labelledby="eg-abroad-heading">
        <div className="eg-section-inner">
          <h2 id="eg-abroad-heading">{c.abroadHeading}</h2>
          {c.abroadParas.map((para) => (
            <p key={para.slice(0, 40)} className="eg-prose">
              {para}
            </p>
          ))}
          <div className="eg-inline-actions">
            <SectionCta href="#consultation" label={c.abroadCta} />
          </div>
        </div>
      </section>

      <section className="eg-section" aria-labelledby="eg-industries-heading">
        <div className="eg-section-inner">
          <h2 id="eg-industries-heading">{c.industriesHeading}</h2>
          <p className="eg-section-lead">{c.industriesLead}</p>
          <div className="eg-card-grid">
            {c.industries.map((item) => (
              <article key={item.title} className="eg-card">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
          <div className="eg-inline-actions">
            <SectionCta href="#consultation" label={c.industriesCta} outline />
          </div>
        </div>
      </section>

      <section className="eg-section" aria-labelledby="eg-req-heading">
        <div className="eg-section-inner">
          <h2 id="eg-req-heading">{c.requirementsHeading}</h2>
          <p className="eg-section-lead">{c.requirementsLead}</p>
          <ul className="eg-bullet-list">
            {c.requirements.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="eg-source">{c.requirementsNote}</p>
          <div className="eg-inline-actions">
            <SectionCta href="#consultation" label={c.requirementsCta} outline />
          </div>
        </div>
      </section>

      <section className="eg-section" aria-labelledby="eg-docs-heading">
        <div className="eg-section-inner">
          <h2 id="eg-docs-heading">{c.documentsHeading}</h2>
          <p className="eg-section-lead">{c.documentsLead}</p>
          <ul className="eg-bullet-list">
            {c.documents.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="eg-source">{c.documentsNote}</p>
          <div className="eg-inline-actions">
            <SectionCta href="#consultation" label={c.documentsCta} />
          </div>
        </div>
      </section>

      <section className="eg-section" aria-labelledby="eg-process-heading">
        <div className="eg-section-inner">
          <h2 id="eg-process-heading">{c.processHeading}</h2>
          <p className="eg-section-lead">{c.processLead}</p>
          <div className="eg-steps eg-steps-5">
            {c.process.map((step) => (
              <div key={step.n} className="eg-step">
                <p className="eg-step-n">{step.n}</p>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            ))}
          </div>
          <div className="eg-inline-actions">
            <SectionCta href="#consultation" label={c.processCta} />
          </div>
        </div>
      </section>

      <section className="eg-section" aria-labelledby="eg-timeline-heading">
        <div className="eg-section-inner">
          <h2 id="eg-timeline-heading">{c.timelineHeading}</h2>
          <p className="eg-section-lead">{c.timelineLead}</p>
          <div className="eg-card-grid">
            {c.timelineCards.map((item) => (
              <article key={item.title} className="eg-card">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
          <p className="eg-source">{c.timelineNote}</p>
          <div className="eg-inline-actions">
            <SectionCta href="#consultation" label={c.timelineCta} outline />
          </div>
        </div>
      </section>

      <section className="eg-section" aria-labelledby="eg-register-heading">
        <div className="eg-section-inner">
          <h2 id="eg-register-heading">{c.registerTaxHeading}</h2>
          {c.registerTaxParas.map((para) => (
            <p key={para.slice(0, 40)} className="eg-prose">
              {para}
            </p>
          ))}
        </div>
      </section>

      <section className="eg-section" aria-labelledby="eg-gafi-heading">
        <div className="eg-section-inner">
          <h2 id="eg-gafi-heading">{c.gafiHeading}</h2>
          {c.gafiParas.map((para) => (
            <p key={para.slice(0, 40)} className="eg-prose">
              {para}
            </p>
          ))}
        </div>
      </section>

      <section className="eg-section" aria-labelledby="eg-online-heading">
        <div className="eg-section-inner">
          <h2 id="eg-online-heading">{c.onlineHeading}</h2>
          {c.onlineParas.map((para) => (
            <p key={para.slice(0, 40)} className="eg-prose">
              {para}
            </p>
          ))}
        </div>
      </section>

      <section className="eg-section" aria-labelledby="eg-bank-heading">
        <div className="eg-section-inner">
          <h2 id="eg-bank-heading">{c.bankHeading}</h2>
          {c.bankParas.map((para) => (
            <p key={para.slice(0, 40)} className="eg-prose">
              {para}
            </p>
          ))}
          <p className="eg-source">{c.bankNote}</p>
        </div>
      </section>

      <section className="eg-section" aria-labelledby="eg-accounting-heading">
        <div className="eg-section-inner">
          <h2 id="eg-accounting-heading">{c.accountingHeading}</h2>
          {c.accountingParas.map((para) => (
            <p key={para.slice(0, 40)} className="eg-prose">
              {para}
            </p>
          ))}
        </div>
      </section>

      <section className="eg-section" aria-labelledby="eg-post-heading">
        <div className="eg-section-inner">
          <h2 id="eg-post-heading">{c.postHeading}</h2>
          <p className="eg-section-lead">{c.postLead}</p>
          <div className="eg-card-grid">
            {c.postItems.map((item) => (
              <article key={item.title} className="eg-card">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="eg-section" aria-labelledby="eg-why-heading">
        <div className="eg-section-inner">
          <h2 id="eg-why-heading">{c.whyHeading}</h2>
          <p className="eg-section-lead">{c.whyLead}</p>
          <div className="eg-card-grid">
            {c.whyItems.map((item) => (
              <article key={item.title} className="eg-card">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
          <div className="eg-inline-actions">
            <SectionCta href="#consultation" label={c.whyCta} />
            <SectionCta href={L(c.whyAboutHref)} label={c.whyAboutLabel} outline />
          </div>
        </div>
      </section>

      <section
        id="consultation"
        className="eg-section eg-form-section"
        aria-labelledby="eg-form-heading"
      >
        <div className="eg-section-inner">
          <h2 id="eg-form-heading">{c.formHeading}</h2>
          <p className="eg-section-lead">{c.formLead}</p>
          <EgyptInquiryForm locale={locale} />
        </div>
      </section>

      <section className="eg-section" aria-labelledby="eg-faq-heading">
        <div className="eg-section-inner">
          <h2 id="eg-faq-heading">{c.faqsHeading}</h2>
          <div className="eg-faq-list">
            {c.faqs.map((faq) => (
              <details key={faq.q} className="eg-faq-item">
                <summary>{faq.q}</summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="eg-section" aria-labelledby="eg-expand-heading">
        <div className="eg-section-inner">
          <h2 id="eg-expand-heading">{c.expansionHeading}</h2>
          <p className="eg-section-lead">{c.expansionLead}</p>
          <div className="eg-card-grid">
            {c.expansionLinks.map((item) => (
              <article key={item.href} className="eg-card">
                <h3>{item.label}</h3>
                <div className="eg-inline-actions">
                  {item.external ? (
                    <a
                      href={item.href}
                      className="btn btn-outline-gold"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link href={L(item.href)} className="btn btn-outline-gold">
                      {item.label}
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="eg-cta" aria-labelledby="eg-final-heading">
        <div className="eg-cta-inner">
          <p className="eg-eyebrow eg-eyebrow-light">{c.finalEyebrow}</p>
          <h2 id="eg-final-heading">{c.finalHeading}</h2>
          {c.finalParas.map((para) => (
            <p key={para.slice(0, 40)}>{para}</p>
          ))}
          <div className="eg-hero-actions eg-cta-actions">
            <SectionCta href="#consultation" label={c.finalPrimary} />
            <SectionCta href="#consultation" label={c.finalSecondary} outline />
            <SectionCta href={wa} label={c.finalWhatsApp} outline />
          </div>
          <p className="eg-trust">{c.finalTrust}</p>
        </div>
      </section>

      <section className="eg-section" aria-labelledby="eg-sources-heading">
        <div className="eg-section-inner">
          <h2 id="eg-sources-heading">{c.sourcesHeading}</h2>
          <ul className="eg-bullet-list">
            {c.sources.map((src) => (
              <li key={src.href}>
                <a href={src.href} target="_blank" rel="noopener noreferrer">
                  {src.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="eg-source">{c.legalNotice}</p>
          <p className="eg-reviewed">
            {c.reviewedLabel}: {EGYPT_LAST_REVIEWED}
          </p>
        </div>
      </section>
    </article>
  );
}
