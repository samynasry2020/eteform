import Link from "next/link";
import { HomeNameChecker } from "@/components/marketing/home-name-checker";
import { homeRedesignAr, homeRedesignEn } from "@/lib/home-redesign-copy";
import { faqJsonLd, JsonLdScript, webpageJsonLd } from "@/components/seo/json-ld";

export function HomeRedesign({ locale }: { locale: "ar" | "en" }) {
  const copy = locale === "en" ? homeRedesignEn : homeRedesignAr;
  const L = (href: string) => (locale === "en" && href.startsWith("/") ? `/en${href === "/" ? "" : href}` : href);
  const order = L("/order");

  return (
    <main className="hr-home" dir={locale === "en" ? "ltr" : "rtl"}>
      <JsonLdScript
        data={[
          webpageJsonLd({
            name: copy.h1,
            description: copy.heroLead,
            url: locale === "en" ? "/en" : "/",
            dateModified: "2026-12-26",
            locale,
          }),
          faqJsonLd(copy.faqs.map((item) => ({ question: item.q, answer: item.a }))),
        ]}
      />

      <section className="hr-hero">
        <div className="hr-hero-copy">
          <h1>{copy.h1}</h1>
          <p>{copy.heroLead}</p>
          <p>{copy.heroSupport}</p>
          <p className="hr-price">{copy.priceHighlight}</p>
          <div className="hr-actions">
            <Link className="hr-btn hr-btn-primary" href={order}>
              {copy.primaryCta}
            </Link>
            <Link className="hr-btn" href={L("/packages")}>
              {copy.secondaryCta}
            </Link>
          </div>
        </div>
        <HomeNameChecker locale={locale} />
      </section>

      <section className="hr-trust" aria-label={copy.trust[0]}>
        <ul>
          {copy.trust.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="hr-section" aria-labelledby="packages-heading">
        <h2 id="packages-heading">{copy.packagesTitle}</h2>
        <p>{copy.packagesLead}</p>
        <div className="hr-grid hr-grid-2">
          <article className="hr-card">
            <h3>{copy.essentialName}</h3>
            <p className="hr-amount">{copy.essentialPrice}</p>
            <p>{copy.essentialLead}</p>
            <ul>
              {copy.essentialFeatures.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <Link className="hr-btn hr-btn-primary" href={order}>
              {copy.essentialCta}
            </Link>
          </article>
          <article className="hr-card">
            <h3>{copy.completeName}</h3>
            <p className="hr-amount">{copy.completePrice}</p>
            <p>{copy.completeLead}</p>
            <ul>
              {copy.completeFeatures.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <Link className="hr-btn hr-btn-primary" href={order}>
              {copy.completeCta}
            </Link>
          </article>
        </div>
        <p className="hr-disclaimer">{copy.packagesDisclaimer}</p>
        <Link className="hr-btn" href={L("/packages")}>
          {copy.packagesCompare}
        </Link>
      </section>

      <section className="hr-section" aria-labelledby="activities-heading">
        <h2 id="activities-heading">{copy.activitiesTitle}</h2>
        <p>{copy.activitiesLead}</p>
        <div className="hr-grid hr-grid-3">
          {copy.activities.map((item) => (
            <article className="hr-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <Link href={L(item.href)}>{item.cta}</Link>
            </article>
          ))}
        </div>
        <Link className="hr-btn" href={L("/packages#activities")}>
          {copy.activitiesAll}
        </Link>
      </section>

      <section className="hr-section" aria-labelledby="services-heading">
        <h2 id="services-heading">{copy.servicesTitle}</h2>
        <p>{copy.servicesLead}</p>
        <div className="hr-grid hr-grid-4">
          {copy.services.map((item) => (
            <article className="hr-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <Link href={L(item.href)}>{item.title}</Link>
            </article>
          ))}
        </div>
        <Link className="hr-btn" href={L("/services/uk")}>
          {copy.servicesAll}
        </Link>
      </section>

      <section className="hr-section hr-split" aria-labelledby="nonresident-heading">
        <div>
          <h2 id="nonresident-heading">{copy.nonresidentTitle}</h2>
          {copy.nonresidentBody.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <ul>
            {copy.nonresidentBenefits.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <Link className="hr-btn" href={L("/uk-company-formation")}>
            {copy.nonresidentCta}
          </Link>
        </div>
        <img
          src="/generated/home-ar/home-ar-hero-global.webp"
          alt="رسم يوضح الأعمال الدولية ومعالم لندن دون أشخاص أو مكتب لشركة ETEFORM"
          width={1600}
          height={819}
          loading="lazy"
        />
      </section>

      <section className="hr-section" aria-labelledby="process-heading">
        <h2 id="process-heading">{copy.processTitle}</h2>
        <ol className="hr-steps">
          {copy.steps.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
        <Link className="hr-btn hr-btn-primary" href={order}>
          {copy.processCta}
        </Link>
      </section>

      <section className="hr-section" aria-labelledby="why-heading">
        <h2 id="why-heading">{copy.whyTitle}</h2>
        <div className="hr-grid hr-grid-4">
          {copy.why.map((item) => (
            <article className="hr-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="hr-section" aria-labelledby="company-heading">
        <h2 id="company-heading">{copy.companyTitle}</h2>
        <p>{copy.companyBody}</p>
        <p>
          <strong>{copy.companyNumberLabel}</strong> {copy.companyNumber}
        </p>
        <p>
          <strong>{copy.companyAddressLabel}</strong>{" "}
          <span dir="ltr">{copy.companyAddress}</span>
        </p>
        <p>{copy.companyNote}</p>
        <div className="hr-actions">
          <a
            className="hr-btn"
            href="https://find-and-update.company-information.service.gov.uk/company/09613257"
          >
            {copy.companyRegister}
          </a>
          <Link className="hr-btn" href={L("/about")}>
            {copy.companyAbout}
          </Link>
          <Link href={L("/acsp")}>ACSP</Link>
        </div>
      </section>

      <section className="hr-section" aria-labelledby="tools-heading">
        <h2 id="tools-heading">{copy.toolsTitle}</h2>
        <div className="hr-grid hr-grid-4">
          {copy.tools.map((item) => (
            <article className="hr-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <Link href={item.href.startsWith("#") ? item.href : L(item.href)}>{item.title}</Link>
            </article>
          ))}
        </div>
      </section>

      <section className="hr-section" aria-labelledby="faq-heading">
        <h2 id="faq-heading">{copy.faqTitle}</h2>
        <div className="hr-faq">
          {copy.faqs.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="hr-final" aria-labelledby="final-heading">
        <h2 id="final-heading">{copy.finalTitle}</h2>
        <p>{copy.finalBody}</p>
        <div className="hr-actions">
          <Link className="hr-btn hr-btn-primary" href={order}>
            {copy.finalPrimary}
          </Link>
          <Link className="hr-btn hr-btn-light" href={L("/contact")}>
            {copy.finalSecondary}
          </Link>
        </div>
      </section>
    </main>
  );
}
