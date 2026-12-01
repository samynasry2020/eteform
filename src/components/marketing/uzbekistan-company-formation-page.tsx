import Image from "next/image";
import Link from "next/link";
import {
  JsonLdScript,
  breadcrumbJsonLd,
  faqJsonLd,
  serviceJsonLd,
} from "@/components/seo/json-ld";
import { UzbekistanInquiryForm } from "@/components/marketing/uzbekistan-inquiry-form";
import {
  UzbekistanPageView,
  UzbekistanTrackLink,
} from "@/components/marketing/uzbekistan-track";
import { withLocalePrefix, type SiteLocale } from "@/lib/locale";
import {
  UZBEKISTAN_COMPANY_FORMATION_PATH,
  UZBEKISTAN_LAST_REVIEWED,
  getUzbekistanCompanyFormationContent,
} from "@/lib/uzbekistan-company-formation";
import { whatsappHref } from "@/lib/site";

export function UzbekistanCompanyFormationPage({
  locale,
}: {
  locale: SiteLocale;
}) {
  const isEn = locale === "en";
  const L = (path: string) => withLocalePrefix(path, locale);
  const c = getUzbekistanCompanyFormationContent(locale);
  const path = UZBEKISTAN_COMPANY_FORMATION_PATH;
  const wa = whatsappHref(c.waMessage, locale, path);

  return (
    <article className="uz-page">
      <UzbekistanPageView locale={locale} />
      <JsonLdScript
        data={[
          breadcrumbJsonLd([
            { name: isEn ? "Home" : "الرئيسية", url: L("/") },
            { name: c.breadcrumbFormation, url: L("/uk-company-formation") },
            { name: c.breadcrumbUz, url: L(path) },
          ]),
          serviceJsonLd({
            name: c.h1,
            description: c.seoDescription,
            url: L(path),
            category: isEn
              ? "Uzbekistan company formation & IT Visa"
              : "تأسيس شركة وتأشيرة IT في أوزبكستان",
          }),
          faqJsonLd(
            c.faqs.map((f) => ({ question: f.q, answer: f.a })),
            { max: 20, allowAboveDefaultCap: true },
          ),
        ]}
      />

      <header className="uz-hero">
        <div className="uz-hero-media" aria-hidden="true">
          <Image
            src="/uzbekistan/tashkent-skyline.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="uz-hero-img"
          />
          <div className="uz-hero-scrim" />
        </div>
        <div className="uz-hero-inner">
          <nav className="uz-crumb" aria-label={isEn ? "Breadcrumb" : "مسار التنقل"}>
            <Link href={L("/")}>{isEn ? "Home" : "الرئيسية"}</Link>
            <span aria-hidden>/</span>
            <Link href={L("/uk-company-formation")}>{c.breadcrumbFormation}</Link>
            <span aria-hidden>/</span>
            <span>{c.breadcrumbUz}</span>
          </nav>
          <p className="uz-kicker">{c.kicker}</p>
          <h1 className="uz-title">{c.h1}</h1>
          <p className="uz-lead uz-lead-strong">{c.subtitle}</p>
          <p className="uz-lead">{c.lead}</p>
          <ul className="uz-highlights">
            {c.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="uz-hero-actions">
            <UzbekistanTrackLink
              href="#uz-eligibility"
              className="btn btn-gold"
              event="uzbekistan_consultation_click"
              locale={locale}
              placement="hero"
            >
              {c.ctaPrimary}
            </UzbekistanTrackLink>
            <UzbekistanTrackLink
              href="#uz-eligibility"
              className="btn btn-outline-gold"
              event="uzbekistan_consultation_click"
              locale={locale}
              placement="hero-secondary"
            >
              {c.ctaSecondary}
            </UzbekistanTrackLink>
          </div>
          <p className="uz-trust-line">{c.trustLine}</p>
        </div>
      </header>

      <section className="uz-section" aria-labelledby="uz-intro-heading">
        <div className="uz-section-inner">
          <h2 id="uz-intro-heading">{c.introHeading}</h2>
          {c.introParas.map((p) => (
            <p key={p.slice(0, 40)} className="uz-section-lead">
              {p}
            </p>
          ))}
          <a href="#uz-benefits" className="btn btn-outline-gold uz-inline-cta">
            {c.introCta}
          </a>
        </div>
      </section>

      <section
        id="uz-benefits"
        className="uz-section uz-section-alt"
        aria-labelledby="uz-benefits-heading"
      >
        <div className="uz-section-inner">
          <h2 id="uz-benefits-heading">{c.benefitsHeading}</h2>
          <p className="uz-section-lead">{c.benefitsLead}</p>
          <div className="uz-why-grid">
            {c.benefits.map((item) => (
              <div key={item.title} className="uz-why-item">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            ))}
          </div>
          <UzbekistanTrackLink
            href="#uz-eligibility"
            className="btn btn-gold uz-inline-cta"
            event="uzbekistan_consultation_click"
            locale={locale}
            placement="benefits"
          >
            {c.benefitsCta}
          </UzbekistanTrackLink>
        </div>
      </section>

      <section className="uz-section" aria-labelledby="uz-park-heading">
        <div className="uz-section-inner">
          <h2 id="uz-park-heading">{c.parkHeading}</h2>
          {c.parkParas.map((p) => (
            <p key={p.slice(0, 40)} className="uz-section-lead">
              {p}
            </p>
          ))}
          <h3 className="uz-subheading">{c.parkBenefitsHeading}</h3>
          <ul className="uz-check-list uz-check-list-2">
            {c.parkBenefits.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="uz-section-lead">{c.parkSupport}</p>
          <a href="#uz-eligibility" className="btn btn-outline-gold uz-inline-cta">
            {c.parkCta}
          </a>
        </div>
      </section>

      <section className="uz-section uz-section-alt" aria-labelledby="uz-visa-heading">
        <div className="uz-section-inner">
          <h2 id="uz-visa-heading">{c.visaHeading}</h2>
          <p className="uz-direct-answer">{c.visaAnswer}</p>
          {c.visaParas.map((p) => (
            <p key={p.slice(0, 40)} className="uz-section-lead">
              {p}
            </p>
          ))}
          <h3 className="uz-subheading">{c.visaPerksHeading}</h3>
          <ul className="uz-check-list uz-check-list-2">
            {c.visaPerks.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="uz-section-lead">{c.visaSupport}</p>
          <a href="#uz-pathways" className="btn btn-outline-gold uz-inline-cta">
            {c.visaCta}
          </a>
        </div>
      </section>

      <section
        id="uz-pathways"
        className="uz-section"
        aria-labelledby="uz-pathways-heading"
      >
        <div className="uz-section-inner">
          <h2 id="uz-pathways-heading">{c.pathwaysHeading}</h2>
          <div className="uz-pathway-grid">
            {c.pathways.map((p) => (
              <article key={p.id} className="uz-pathway" id={p.id}>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
                {p.note ? <p className="uz-pathway-note">{p.note}</p> : null}
                <a href={p.href} className="btn btn-outline-gold">
                  {p.cta}
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="uz-section uz-section-alt" aria-labelledby="uz-act-heading">
        <div className="uz-section-inner">
          <h2 id="uz-act-heading">{c.activitiesHeading}</h2>
          <p className="uz-section-lead">{c.activitiesLead}</p>
          <div className="uz-why-grid">
            {c.activities.map((item) => (
              <div key={item.title} className="uz-why-item">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            ))}
          </div>
          <p className="uz-section-lead">{c.activitiesSupport}</p>
          <a href="#uz-eligibility" className="btn btn-outline-gold uz-inline-cta">
            {c.activitiesCta}
          </a>
        </div>
      </section>

      <section className="uz-section" aria-labelledby="uz-svc-heading">
        <div className="uz-section-inner">
          <h2 id="uz-svc-heading">{c.servicesHeading}</h2>
          <p className="uz-section-lead">{c.servicesLead}</p>
          <div className="uz-why-grid">
            {c.services.map((item) => (
              <div key={item.title} className="uz-why-item">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            ))}
          </div>
          <UzbekistanTrackLink
            href="#uz-eligibility"
            className="btn btn-gold uz-inline-cta"
            event="uzbekistan_quote_request"
            locale={locale}
            placement="services"
          >
            {c.servicesCta}
          </UzbekistanTrackLink>
        </div>
      </section>

      <section className="uz-section uz-section-alt" aria-labelledby="uz-process-heading">
        <div className="uz-section-inner">
          <h2 id="uz-process-heading">{c.processHeading}</h2>
          <p className="uz-section-lead">{c.processLead}</p>
          <div className="uz-steps uz-steps-6">
            {c.process.map((step) => (
              <div key={step.n} className="uz-step">
                <p className="uz-step-n">{step.n}</p>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            ))}
          </div>
          <a href="#uz-eligibility" className="btn btn-gold uz-inline-cta">
            {c.processCta}
          </a>
        </div>
      </section>

      <section className="uz-section" aria-labelledby="uz-docs-heading">
        <div className="uz-section-inner">
          <h2 id="uz-docs-heading">{c.docsHeading}</h2>
          <p className="uz-section-lead">{c.docsLead}</p>
          <ul className="uz-check-list uz-check-list-2">
            {c.docs.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="uz-section-lead">{c.docsNote}</p>
          <a href="#uz-eligibility" className="btn btn-outline-gold uz-inline-cta">
            {c.docsCta}
          </a>
        </div>
      </section>

      <section className="uz-section uz-section-alt" aria-labelledby="uz-tax-heading">
        <div className="uz-section-inner">
          <h2 id="uz-tax-heading">{c.taxHeading}</h2>
          {c.taxParas.map((p) => (
            <p key={p.slice(0, 40)} className="uz-section-lead">
              {p}
            </p>
          ))}
          <a href="#uz-eligibility" className="btn btn-outline-gold uz-inline-cta">
            {c.taxCta}
          </a>
        </div>
      </section>

      <section className="uz-section" aria-labelledby="uz-family-heading">
        <div className="uz-section-inner">
          <h2 id="uz-family-heading">{c.familyHeading}</h2>
          {c.familyParas.map((p) => (
            <p key={p.slice(0, 40)} className="uz-section-lead">
              {p}
            </p>
          ))}
          <div className="uz-why-grid">
            {c.familyCards.map((item) => (
              <div key={item.title} className="uz-why-item">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            ))}
          </div>
          <a href="#uz-eligibility" className="btn btn-outline-gold uz-inline-cta">
            {c.familyCta}
          </a>
        </div>
      </section>

      <section
        id="uz-packages"
        className="uz-section uz-section-alt"
        aria-labelledby="uz-pkg-heading"
      >
        <div className="uz-section-inner">
          <h2 id="uz-pkg-heading">{c.packagesHeading}</h2>
          <p className="uz-section-lead">{c.packagesLead}</p>
          <div className="uz-pkg-grid">
            {c.packages.map((pkg) => (
              <article key={pkg.id} className="uz-pkg" id={`pkg-${pkg.id}`}>
                <h3>{pkg.title}</h3>
                <p className="uz-pkg-en">{pkg.nameEn}</p>
                <p>{pkg.summary}</p>
                <ul>
                  {pkg.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <UzbekistanTrackLink
                  href="#uz-eligibility"
                  className="btn btn-outline-gold"
                  event="uzbekistan_quote_request"
                  locale={locale}
                  placement="packages"
                  packageId={pkg.id}
                >
                  {pkg.cta}
                </UzbekistanTrackLink>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="uz-section" aria-labelledby="uz-cost-heading">
        <div className="uz-section-inner">
          <h2 id="uz-cost-heading">{c.costHeading}</h2>
          {c.costParas.map((p) => (
            <p key={p.slice(0, 40)} className="uz-section-lead">
              {p}
            </p>
          ))}
          <UzbekistanTrackLink
            href="#uz-eligibility"
            className="btn btn-gold uz-inline-cta"
            event="uzbekistan_quote_request"
            locale={locale}
            placement="cost"
          >
            {c.costCta}
          </UzbekistanTrackLink>
        </div>
      </section>

      <section className="uz-section uz-section-alt" aria-labelledby="uz-why-heading">
        <div className="uz-section-inner">
          <h2 id="uz-why-heading">{c.whyHeading}</h2>
          <p className="uz-section-lead">{c.whyLead}</p>
          <div className="uz-why-grid">
            {c.whyItems.map((item) => (
              <div key={item.title} className="uz-why-item">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            ))}
          </div>
          <a href="#uz-eligibility" className="btn btn-outline-gold uz-inline-cta">
            {c.whyCta}
          </a>
        </div>
      </section>

      <section className="uz-section" aria-labelledby="uz-faq-heading">
        <div className="uz-section-inner">
          <h2 id="uz-faq-heading">{c.faqsHeading}</h2>
          <div className="uz-faq-list">
            {c.faqs.map((faq) => (
              <details key={faq.q} className="uz-faq">
                <summary>{faq.q}</summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="uz-section uz-section-cta" aria-labelledby="uz-final-heading">
        <div className="uz-section-inner">
          <h2 id="uz-final-heading">{c.finalHeading}</h2>
          {c.finalParas.map((p) => (
            <p key={p.slice(0, 40)} className="uz-section-lead">
              {p}
            </p>
          ))}
          <div className="uz-hero-actions">
            <UzbekistanTrackLink
              href="#uz-eligibility"
              className="btn btn-gold"
              event="uzbekistan_consultation_click"
              locale={locale}
              placement="final"
            >
              {c.finalPrimary}
            </UzbekistanTrackLink>
            <UzbekistanTrackLink
              href={wa}
              className="btn btn-outline-gold"
              event="uzbekistan_whatsapp_click"
              locale={locale}
              placement="final"
              target="_blank"
              rel="noopener noreferrer"
            >
              {c.finalWhatsApp}
            </UzbekistanTrackLink>
            <UzbekistanTrackLink
              href="#uz-eligibility"
              className="btn btn-outline-gold"
              event="uzbekistan_quote_request"
              locale={locale}
              placement="final"
            >
              {c.finalQuote}
            </UzbekistanTrackLink>
          </div>
          <ul className="uz-check-list">
            {c.finalTrust.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="uz-eligibility"
        className="uz-section uz-section-form"
        aria-labelledby="uz-form-heading"
      >
        <div className="uz-section-inner">
          <h2 id="uz-form-heading">{c.formHeading}</h2>
          <p className="uz-section-lead">{c.formLead}</p>
          <UzbekistanInquiryForm locale={locale} />
          <div className="uz-form-side-cta">
            <UzbekistanTrackLink
              href={wa}
              className="btn btn-gold"
              event="uzbekistan_whatsapp_click"
              locale={locale}
              placement="form"
              target="_blank"
              rel="noopener noreferrer"
            >
              {c.finalWhatsApp}
            </UzbekistanTrackLink>
          </div>
        </div>
      </section>

      <section className="uz-section uz-section-alt" aria-labelledby="uz-sources-heading">
        <div className="uz-section-inner">
          <h2 id="uz-sources-heading">{c.sourcesHeading}</h2>
          <ul className="uz-source-links">
            {c.sources.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="uz-legal">{c.legalNotice}</p>
          <p className="uz-reviewed">
            {c.reviewedLabel}: {UZBEKISTAN_LAST_REVIEWED}
          </p>
          <p className="uz-cross">
            {isEn ? (
              <>
                Also explore{" "}
                <Link href={L("/uk-company-formation")}>UK company formation</Link>
                {" · "}
                <Link href={L("/egypt-company-formation")}>Egypt company formation</Link>
                {" · "}
                <a href="https://eteform.ae/" target="_blank" rel="noopener noreferrer">
                  UAE formation
                </a>
              </>
            ) : (
              <>
                قارن أيضاً{" "}
                <Link href={L("/uk-company-formation")}>تأسيس شركة بريطانية</Link>
                {" · "}
                <Link href={L("/egypt-company-formation")}>تأسيس شركة في مصر</Link>
                {" · "}
                <a href="https://eteform.ae/ar/" target="_blank" rel="noopener noreferrer">
                  تأسيس في الإمارات
                </a>
              </>
            )}
          </p>
        </div>
      </section>

      <div className="uz-sticky-cta" role="navigation" aria-label={isEn ? "Quick actions" : "إجراءات سريعة"}>
        <UzbekistanTrackLink
          href="#uz-eligibility"
          className="uz-sticky-cta-btn"
          event="uzbekistan_consultation_click"
          locale={locale}
          placement="sticky"
        >
          {c.ctaSecondary}
        </UzbekistanTrackLink>
        <UzbekistanTrackLink
          href={wa}
          className="uz-sticky-cta-wa"
          event="uzbekistan_whatsapp_click"
          locale={locale}
          placement="sticky"
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp
        </UzbekistanTrackLink>
      </div>
    </article>
  );
}
