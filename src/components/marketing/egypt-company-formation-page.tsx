import Link from "next/link";
import {
  JsonLdScript,
  breadcrumbJsonLd,
  faqJsonLd,
  serviceJsonLd,
} from "@/components/seo/json-ld";
import { withLocalePrefix } from "@/lib/i18n";
import type { SiteLocale } from "@/lib/locale";
import {
  EGYPT_COMPANY_FORMATION_PATH,
  EGYPT_COMPANY_TYPES,
  EGYPT_LAST_REVIEWED,
  getEgyptCompanyFormationContent,
} from "@/lib/egypt-company-formation";
import { whatsappHref } from "@/lib/site";

export function EgyptCompanyFormationPage({ locale }: { locale: SiteLocale }) {
  const isEn = locale === "en";
  const L = (path: string) => withLocalePrefix(path, locale);
  const c = getEgyptCompanyFormationContent(locale);
  const path = EGYPT_COMPANY_FORMATION_PATH;
  const wa = whatsappHref(c.waMessage, locale, path);
  const costWa = whatsappHref(
    isEn
      ? "Hello Eteform — please estimate Egypt GAFI company formation cost components for my file."
      : "مرحباً Eteform — أرجو تقدير بنود تكلفة تأسيس شركة في مصر عبر هيئة الاستثمار لملفي.",
    locale,
    `${path}#cost`,
  );

  return (
    <article className="eg-page">
      <JsonLdScript
        data={[
          breadcrumbJsonLd([
            { name: isEn ? "Home" : "الرئيسية", url: L("/") },
            { name: isEn ? "Egypt" : "مصر", url: L("/egypt") },
            { name: c.h1, url: L(path) },
          ]),
          serviceJsonLd({
            name: c.h1,
            description: c.seoDescription,
            url: L(path),
            category: isEn
              ? "Egypt company formation (GAFI)"
              : "تأسيس شركة في مصر (هيئة الاستثمار)",
          }),
          faqJsonLd(
            c.faqs.map((f) => ({ question: f.q, answer: f.a })),
            { max: 12, allowAboveDefaultCap: true },
          ),
        ]}
      />

      <header className="eg-hero">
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
          <ul className="eg-points">
            {c.heroPoints.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="eg-trust">{c.trustLine}</p>
          <div className="eg-hero-actions">
            <a
              href={wa}
              className="btn btn-gold"
              target="_blank"
              rel="noopener noreferrer"
            >
              {c.ctaButton}
            </a>
            <a href="#company-types" className="btn btn-outline-gold">
              {c.ctaSecondary}
            </a>
          </div>
        </div>
      </header>

      <section className="eg-section" aria-labelledby="eg-intro-heading">
        <div className="eg-section-inner">
          <h2 id="eg-intro-heading">{c.introHeading}</h2>
          {c.introParas.map((para) => (
            <p key={para.slice(0, 48)} className="eg-prose">
              {para}
            </p>
          ))}
        </div>
      </section>

      <section className="eg-section" aria-labelledby="eg-audience-heading">
        <div className="eg-section-inner">
          <h2 id="eg-audience-heading">{c.audienceHeading}</h2>
          <p className="eg-section-lead">{c.audienceLead}</p>
          <div className="eg-card-grid">
            {c.audience.map((item) => (
              <article key={item.title} className="eg-card">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="eg-section" aria-labelledby="eg-compare-heading">
        <div className="eg-section-inner">
          <h2 id="eg-compare-heading">{c.compareHeading}</h2>
          <p className="eg-section-lead">{c.compareLead}</p>
          <div className="eg-compare-grid">
            {EGYPT_COMPANY_TYPES.map((type) => {
              const name = isEn ? type.nameEn : type.nameAr;
              return (
                <a
                  key={type.id}
                  href={`#${type.id}`}
                  className="eg-compare-card"
                >
                  <p className="eg-compare-name">{name}</p>
                  <p className="eg-compare-meta">
                    <span>{c.partnersLabel}:</span>{" "}
                    {isEn ? type.partnersEn : type.partnersAr}
                  </p>
                  <p className="eg-compare-meta">
                    <span>{c.capitalLabel}:</span>{" "}
                    {isEn ? type.capitalEn : type.capitalAr}
                  </p>
                  <p className="eg-compare-best">
                    <span>{c.compareBestForLabel}:</span>{" "}
                    {isEn ? type.bestForEn : type.bestForAr}
                  </p>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="cost"
        className="eg-section"
        aria-labelledby="eg-cost-heading"
      >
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
            <a
              href={costWa}
              className="btn btn-gold"
              target="_blank"
              rel="noopener noreferrer"
            >
              {c.costCta}
            </a>
          </div>
        </div>
      </section>

      <section
        id="company-types"
        className="eg-section"
        aria-labelledby="eg-types-heading"
      >
        <div className="eg-section-inner">
          <h2 id="eg-types-heading">{c.typesHeading}</h2>
          <p className="eg-section-lead">{c.typesLead}</p>

          <div className="eg-type-grid">
            {EGYPT_COMPANY_TYPES.map((type, index) => {
              const name = isEn ? type.nameEn : type.nameAr;
              const typeWa = whatsappHref(
                isEn
                  ? `Hello Eteform — I want to form an Egyptian ${type.nameEn} via GAFI.`
                  : `مرحباً Eteform — أريد تأسيس ${type.nameAr} في مصر عبر هيئة الاستثمار.`,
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
                    <p className="eg-type-name">{name}</p>
                    <p className="eg-type-capital">
                      {isEn ? type.capitalEn : type.capitalAr}
                    </p>
                  </summary>
                  <div className="eg-type-body">
                    <p className="eg-type-summary">
                      {isEn ? type.summaryEn : type.summaryAr}
                    </p>
                    <p className="eg-type-best">
                      <strong>{c.bestForLabel}:</strong>{" "}
                      {isEn ? type.bestForEn : type.bestForAr}
                    </p>
                    <dl className="eg-meta">
                      <div className="eg-meta-block">
                        <dt>{c.capitalLabel}</dt>
                        <dd>{isEn ? type.capitalEn : type.capitalAr}</dd>
                      </div>
                      <div className="eg-meta-block">
                        <dt>{c.partnersLabel}</dt>
                        <dd>{isEn ? type.partnersEn : type.partnersAr}</dd>
                      </div>
                      <div className="eg-meta-block">
                        <dt>{c.channelsLabel}</dt>
                        <dd>{isEn ? type.channelsEn : type.channelsAr}</dd>
                      </div>
                    </dl>
                    <div className="eg-list-block">
                      <h3>{c.conditionsLabel}</h3>
                      <ul>
                        {(isEn ? type.conditionsEn : type.conditionsAr).map(
                          (item) => (
                            <li key={item}>{item}</li>
                          ),
                        )}
                      </ul>
                    </div>
                    <div className="eg-list-block">
                      <h3>{c.documentsLabel}</h3>
                      <ul>
                        {(isEn ? type.documentsEn : type.documentsAr).map(
                          (item) => (
                            <li key={item}>{item}</li>
                          ),
                        )}
                      </ul>
                    </div>
                    <div className="eg-type-actions">
                      <a
                        href={typeWa}
                        className="btn btn-gold"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {c.ctaButton}
                      </a>
                    </div>
                  </div>
                </details>
              );
            })}
          </div>

          <p className="eg-source">{c.sourceNote}</p>
        </div>
      </section>

      <section className="eg-section" aria-labelledby="eg-docs-heading">
        <div className="eg-section-inner">
          <h2 id="eg-docs-heading">{c.docsHeading}</h2>
          <p className="eg-section-lead">{c.docsLead}</p>
          <ul className="eg-bullet-list">
            {c.docsShared.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="eg-source">{c.docsNote}</p>
        </div>
      </section>

      <section className="eg-section" aria-labelledby="eg-process-heading">
        <div className="eg-section-inner">
          <h2 id="eg-process-heading">{c.processHeading}</h2>
          <p className="eg-section-lead">{c.processLead}</p>
          <div className="eg-steps">
            {c.process.map((step) => (
              <div key={step.n} className="eg-step">
                <p className="eg-step-n">{step.n}</p>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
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
          <p className="eg-cross">
            {c.ukFromEgyptNote}{" "}
            <Link href={L("/egypt")}>{c.ukFromEgyptLink}</Link>
          </p>
          <p className="eg-reviewed">
            {c.reviewedLabel}: {EGYPT_LAST_REVIEWED}
          </p>
        </div>
      </section>

      <section className="eg-cta" aria-labelledby="eg-cta-heading">
        <div className="eg-cta-inner">
          <h2 id="eg-cta-heading">{c.ctaTitle}</h2>
          <p>{c.ctaBody}</p>
          <a
            href={wa}
            className="btn btn-gold"
            target="_blank"
            rel="noopener noreferrer"
          >
            {c.ctaButton}
          </a>
        </div>
      </section>
    </article>
  );
}
