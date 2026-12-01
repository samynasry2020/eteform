import Image from "next/image";
import Link from "next/link";
import {
  JsonLdScript,
  breadcrumbJsonLd,
  faqJsonLd,
  serviceJsonLd,
} from "@/components/seo/json-ld";
import { UzbekistanInquiryForm } from "@/components/marketing/uzbekistan-inquiry-form";
import { withLocalePrefix } from "@/lib/i18n";
import type { SiteLocale } from "@/lib/locale";
import {
  UZBEKISTAN_COMPANY_FORMATION_PATH,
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
      <JsonLdScript
        data={[
          breadcrumbJsonLd([
            { name: isEn ? "Home" : "الرئيسية", url: L("/") },
            {
              name: isEn ? "Company Formation" : "تأسيس الشركات",
              url: L("/uk-company-formation"),
            },
            { name: c.h1, url: L(path) },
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
            { max: 8 },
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
            <span>{isEn ? "Uzbekistan" : "أوزبكستان"}</span>
          </nav>
          <p className="uz-kicker">{c.kicker}</p>
          <h1 className="uz-title">{c.h1}</h1>
          <p className="uz-lead">{c.lead}</p>
          <ul className="uz-points">
            {c.heroPoints.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="uz-disclaimer">{c.disclaimer}</p>
          <div className="uz-hero-actions">
            <a href="#uz-eligibility" className="btn btn-gold">
              {c.ctaEligibility}
            </a>
            <a
              href={wa}
              className="btn btn-outline-gold"
              target="_blank"
              rel="noopener noreferrer"
            >
              {c.ctaWhatsApp}
            </a>
          </div>
        </div>
      </header>

      <section className="uz-section" aria-labelledby="uz-why-heading">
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
        </div>
      </section>

      <section className="uz-section uz-section-alt" aria-labelledby="uz-park-heading">
        <div className="uz-section-inner">
          <h2 id="uz-park-heading">{c.parkHeading}</h2>
          <p className="uz-section-lead">{c.parkLead}</p>
          <h3 className="uz-subheading">{c.parkBenefitsHeading}</h3>
          <ul className="uz-check-list">
            {c.parkBenefits.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="uz-section" aria-labelledby="uz-visa-heading">
        <div className="uz-section-inner">
          <h2 id="uz-visa-heading">{c.visaHeading}</h2>
          <p className="uz-section-lead">{c.visaLead}</p>
          <h3 className="uz-subheading" id="uz-pathways-heading">
            {c.pathwaysHeading}
          </h3>
          <div className="uz-pathway-grid">
            {c.pathways.map((p) => (
              <article key={p.id} className="uz-pathway" id={p.id}>
                <h4>{p.title}</h4>
                <p>{p.body}</p>
                {p.note ? <p className="uz-pathway-note">{p.note}</p> : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="uz-section uz-section-alt" aria-labelledby="uz-act-heading">
        <div className="uz-section-inner">
          <h2 id="uz-act-heading">{c.activitiesHeading}</h2>
          <p className="uz-section-lead">{c.activitiesLead}</p>
          <ul className="uz-pill-list">
            {c.activities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="uz-section" aria-labelledby="uz-svc-heading">
        <div className="uz-section-inner">
          <h2 id="uz-svc-heading">{c.servicesHeading}</h2>
          <ul className="uz-check-list uz-check-list-2">
            {c.services.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="uz-section uz-section-alt" aria-labelledby="uz-process-heading">
        <div className="uz-section-inner">
          <h2 id="uz-process-heading">{c.processHeading}</h2>
          <div className="uz-steps">
            {c.process.map((step) => (
              <div key={step.n} className="uz-step">
                <p className="uz-step-n">{step.n}</p>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="uz-section" aria-labelledby="uz-docs-heading">
        <div className="uz-section-inner uz-two-col">
          <div>
            <h2 id="uz-docs-heading">{c.docsHeading}</h2>
            <ul className="uz-check-list">
              {c.docs.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2>{c.bankingHeading}</h2>
            <p>{c.bankingBody}</p>
            <h2 className="uz-spaced-h2">{c.familyHeading}</h2>
            <p>{c.familyBody}</p>
            <h2 className="uz-spaced-h2">{c.taxHeading}</h2>
            <p>{c.taxBody}</p>
          </div>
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
                <p>{pkg.summary}</p>
                <ul>
                  {pkg.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <a href={`#uz-eligibility`} className="btn btn-outline-gold">
                  {pkg.cta}
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="uz-section" aria-labelledby="uz-faq-heading">
        <div className="uz-section-inner">
          <h2 id="uz-faq-heading">{isEn ? "Frequently asked questions" : "أسئلة شائعة"}</h2>
          <div className="uz-faq-list">
            {c.faqs.map((faq) => (
              <details key={faq.q} className="uz-faq">
                <summary>{faq.q}</summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
          <p className="uz-source">{c.sourceNote}</p>
          <p className="uz-cross">
            {isEn ? (
              <>
                Also exploring{" "}
                <Link href={L("/uk-company-formation")}>UK company formation</Link>
                {" · "}
                <Link href={L("/lithuania-company-formation")}>
                  Lithuania company & residence
                </Link>
                {" · "}
                <a
                  href="https://eteform.ae/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  UAE formation
                </a>
              </>
            ) : (
              <>
                قارن أيضاً{" "}
                <Link href={L("/uk-company-formation")}>تأسيس شركة بريطانية</Link>
                {" · "}
                <Link href={L("/lithuania-company-formation")}>
                  ليتوانيا — تأسيس وإقامة
                </Link>
                {" · "}
                <a
                  href="https://eteform.ae/ar/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  تأسيس في الإمارات
                </a>
              </>
            )}
          </p>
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
          <p className="uz-quote-note">
            <strong>{c.quoteHeading}</strong> — {c.quoteLead}
          </p>
          <UzbekistanInquiryForm locale={locale} />
          <div className="uz-form-side-cta">
            <a
              href={wa}
              className="btn btn-gold"
              target="_blank"
              rel="noopener noreferrer"
            >
              {c.ctaWhatsApp}
            </a>
            <a href="#uz-packages" className="btn btn-outline-gold">
              {c.ctaQuote}
            </a>
          </div>
        </div>
      </section>
    </article>
  );
}
