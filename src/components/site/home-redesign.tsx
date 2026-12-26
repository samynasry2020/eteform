import { HomeNameChecker } from "@/components/marketing/home-name-checker";
import { HomeTrackLink } from "@/components/marketing/home-track-link";
import { homeRedesignAr, homeRedesignEn } from "@/lib/home-redesign-copy";
import { faqJsonLd, JsonLdScript, webpageJsonLd } from "@/components/seo/json-ld";

function TrustIcon({ index }: { index: number }) {
  const paths = [
    "M4 18V8l8-4 8 4v10H4zm4-2h8",
    "M5 12h14M12 5v14",
    "M4 20V9l8-5 8 5v11H4z",
    "M5 7h14v10H5zM8 11h8",
    "M6 12h12M12 6v12",
  ];
  return (
    <svg className="hr-trust-mark" viewBox="0 0 24 24" width="18" height="18" aria-hidden>
      <path d={paths[index] ?? paths[0]} fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function IsolateGbp({ text }: { text: string }) {
  const parts = text.split(/(£\d[\d,]*(?:\.\d+)?)/);
  if (parts.length === 1) return text;
  return parts.map((part, index) =>
    index % 2 === 1 ? (
      <bdi key={`${part}-${index}`} dir="ltr">
        {part}
      </bdi>
    ) : (
      part
    ),
  );
}

export function HomeRedesign({ locale }: { locale: "ar" | "en" }) {
  const copy = locale === "en" ? homeRedesignEn : homeRedesignAr;
  const L = (href: string) =>
    locale === "en" && href.startsWith("/") ? `/en${href === "/" ? "" : href}` : href;
  const order = L("/order");
  const essentialHref = `${order}?package=uk-starter`;
  const completeHref = `${order}?package=uk-business`;

  return (
    <main className="hr-home" dir={locale === "en" ? "ltr" : "rtl"}>
      <JsonLdScript
        data={[
          webpageJsonLd({
            name: copy.h1,
            description: locale === "en" ? homeRedesignEn.heroLead : homeRedesignAr.heroLead,
            url: locale === "en" ? "/en" : "/",
            dateModified: "2026-12-26",
            locale,
          }),
          faqJsonLd(copy.faqs.map((item) => ({ question: item.q, answer: item.a }))),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: locale === "en" ? "UK company formation" : "تأسيس شركة في بريطانيا",
            provider: { "@id": "https://eteform.com/#organization" },
            areaServed: "GB",
            offers: [
              {
                "@type": "Offer",
                name: copy.essentialName,
                price: "450",
                priceCurrency: "GBP",
                url: `https://eteform.com${essentialHref}`,
              },
              {
                "@type": "Offer",
                name: copy.completeName,
                price: "850",
                priceCurrency: "GBP",
                url: `https://eteform.com${completeHref}`,
              },
            ],
          },
        ]}
      />

      <section className="hr-hero">
        <div className="hr-hero-copy">
          <h1>{copy.h1}</h1>
          <p>{copy.heroLead}</p>
          <p>{copy.heroSupport}</p>
          <p className="hr-price">
            <IsolateGbp text={copy.priceHighlight} />
          </p>
          <div className="hr-actions">
            <HomeTrackLink
              className="hr-btn hr-btn-primary"
              href={order}
              event="begin_application"
              eventParams={{ source: "hero" }}
            >
              {copy.primaryCta}
            </HomeTrackLink>
            <HomeTrackLink className="hr-btn" href={L("/packages")} event="formation_package_view" eventParams={{ source: "hero" }}>
              {copy.secondaryCta}
            </HomeTrackLink>
          </div>
        </div>
        <HomeNameChecker locale={locale} />
      </section>

      <nav className="hr-jump" aria-label={copy.jumpLabel}>
        <a href="#packages">{copy.jumpPackages}</a>
        <a href="#name-check">{copy.jumpName}</a>
        <a href="#process">{copy.jumpSteps}</a>
        <a href="#faq">{copy.jumpFaq}</a>
      </nav>

      <section className="hr-trust" aria-label={copy.trust[0]}>
        <ul>
          {copy.trust.map((item, index) => (
            <li key={item}>
              <TrustIcon index={index} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="hr-section" id="packages" aria-labelledby="packages-heading">
        <h2 id="packages-heading">{copy.packagesTitle}</h2>
        <p>{copy.packagesLead}</p>
        <div className="hr-grid hr-grid-2">
          <article className="hr-card hr-card-featured hr-package">
            <h3>{copy.essentialName}</h3>
            <p className="hr-fee-label">{copy.packageFeeLabel}</p>
            <p className="hr-amount" dir="ltr">
              {copy.essentialPrice}
            </p>
            <p>{copy.essentialLead}</p>
            <ul>
              {copy.essentialFeatures.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <HomeTrackLink
              className="hr-btn hr-btn-primary"
              href={essentialHref}
              event="formation_package_select"
              eventParams={{ package_id: "uk-starter" }}
            >
              {copy.essentialCta}
            </HomeTrackLink>
          </article>
          <article className="hr-card hr-package">
            <h3>{copy.completeName}</h3>
            <p className="hr-fee-label">{copy.packageFeeLabel}</p>
            <p className="hr-amount" dir="ltr">
              {copy.completePrice}
            </p>
            <p>{copy.completeLead}</p>
            <ul>
              {copy.completeFeatures.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <HomeTrackLink
              className="hr-btn hr-btn-primary"
              href={completeHref}
              event="formation_package_select"
              eventParams={{ package_id: "uk-business" }}
            >
              {copy.completeCta}
            </HomeTrackLink>
          </article>
        </div>
        <p className="hr-disclaimer">
          <IsolateGbp text={copy.packagesDisclaimer} /> {copy.packageFeeNote}
        </p>
        <HomeTrackLink className="hr-btn" href={L("/packages")} event="formation_package_view" eventParams={{ source: "packages" }}>
          {copy.packagesCompare}
        </HomeTrackLink>
      </section>

      <section className="hr-section" id="activities" aria-labelledby="activities-heading">
        <h2 id="activities-heading">{copy.activitiesTitle}</h2>
        <p>{copy.activitiesLead}</p>
        <div className="hr-grid hr-grid-3">
          {copy.activities.map((item) => (
            <HomeTrackLink
              className="hr-card hr-card-link"
              href={L(item.href)}
              event="formation_package_view"
              eventParams={{ source: "activity" }}
              key={item.title}
            >
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <span className="hr-card-cta">{item.cta}</span>
            </HomeTrackLink>
          ))}
        </div>
        <HomeTrackLink className="hr-btn" href={L("/packages#activities")} event="formation_package_view" eventParams={{ source: "activities_all" }}>
          {copy.activitiesAll}
        </HomeTrackLink>
      </section>

      <section className="hr-section" id="services" aria-labelledby="services-heading">
        <h2 id="services-heading">{copy.servicesTitle}</h2>
        <p>{copy.servicesLead}</p>
        <div className="hr-grid hr-grid-4">
          {copy.services.map((item) => (
            <a className="hr-card hr-card-link" href={L(item.href)} key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <span className="hr-card-cta">{copy.serviceOpen}</span>
            </a>
          ))}
        </div>
        <a className="hr-btn" href={L("/services/uk")}>
          {copy.servicesAll}
        </a>
      </section>

      <section className="hr-section hr-split" aria-labelledby="nonresident-heading">
        <div>
          <h2 id="nonresident-heading">{copy.nonresidentTitle}</h2>
          {copy.nonresidentBody.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <ul className="hr-benefits">
            {copy.nonresidentBenefits.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <a className="hr-btn" href={L("/uk-company-formation")}>
            {copy.nonresidentCta}
          </a>
        </div>
        <img
          src="/generated/home-redesign/london-tower-bridge.webp"
          srcSet="/generated/home-redesign/london-tower-bridge-960.webp 960w, /generated/home-redesign/london-tower-bridge.webp 1600w"
          sizes="(max-width: 900px) 100vw, 480px"
          alt={
            locale === "en"
              ? "Tower Bridge on the River Thames in London, with no people or office interior"
              : "جسر البرج على نهر التايمز في لندن، دون أشخاص أو مكتب"
          }
          width={1600}
          height={900}
          loading="lazy"
          decoding="async"
        />
      </section>

      <section className="hr-section" id="process" aria-labelledby="process-heading">
        <h2 id="process-heading">{copy.processTitle}</h2>
        <ol className="hr-steps">
          {copy.steps.map((step, index) => (
            <li key={step.title}>
              <span className="hr-step-index" aria-hidden>
                {index + 1}
              </span>
              <h3>
                {index === 0 ? <a href="#name-check">{step.title}</a> : step.title}
              </h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
        <HomeTrackLink className="hr-btn hr-btn-primary" href={order} event="begin_application" eventParams={{ source: "process" }}>
          {copy.processCta}
        </HomeTrackLink>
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

      <section className="hr-section hr-company" aria-labelledby="company-heading">
        <div className="hr-company-head">
          <h2 id="company-heading">{copy.companyTitle}</h2>
        </div>
        <div className="hr-company-panel">
          <p className="hr-company-panel-title">{copy.companyPanelTitle}</p>
          <dl className="hr-company-facts">
            <div>
              <dt>{copy.companyNameLabel}</dt>
              <dd dir="ltr">{copy.companyName}</dd>
            </div>
            <div>
              <dt>{copy.companyNumberLabel}</dt>
              <dd className="hr-company-number" dir="ltr">
                {copy.companyNumber}
              </dd>
            </div>
            <div>
              <dt>{copy.companyStatusLabel}</dt>
              <dd>{copy.companyStatus}</dd>
            </div>
            <div>
              <dt>{copy.companySinceLabel}</dt>
              <dd>{copy.companySince}</dd>
            </div>
            <div className="hr-company-fact-wide">
              <dt>{copy.companyAddressLabel}</dt>
              <dd dir="ltr">{copy.companyAddress}</dd>
            </div>
            <div className="hr-company-fact-wide">
              <dt>{copy.companyRoleLabel}</dt>
              <dd>{copy.companyRole}</dd>
            </div>
          </dl>
          <a
            className="hr-btn hr-btn-primary"
            href="https://find-and-update.company-information.service.gov.uk/company/09613257"
            rel="noopener noreferrer"
            target="_blank"
          >
            {copy.companyRegister}
          </a>
          <p className="hr-company-panel-note">{copy.companyRegisterNote}</p>
        </div>
        <div className="hr-company-copy">
          <p>{copy.companyBody}</p>
          <p>{copy.companyNote}</p>
          <div className="hr-company-links">
            <a className="hr-btn" href={L("/about")}>
              {copy.companyAbout}
            </a>
            <a className="hr-btn" href={L("/acsp")}>
              {copy.companyAcsp}
            </a>
            <a className="hr-btn" href={L("/why-eteform")}>
              {copy.companyWhy}
            </a>
          </div>
        </div>
      </section>

      <section className="hr-section" aria-labelledby="tools-heading">
        <h2 id="tools-heading">{copy.toolsTitle}</h2>
        <div className="hr-grid hr-grid-4">
          {copy.tools.map((item) => (
            <a
              className="hr-card hr-card-link"
              href={item.href.startsWith("#") ? item.href : L(item.href)}
              key={item.title}
            >
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <span className="hr-card-cta">{copy.toolOpen}</span>
            </a>
          ))}
        </div>
      </section>

      <section className="hr-section" id="faq" aria-labelledby="faq-heading">
        <h2 id="faq-heading">{copy.faqTitle}</h2>
        <div className="hr-faq">
          {copy.faqs.map((item) => (
            <details key={item.q}>
              <summary>
                <h3>{item.q}</h3>
                <span className="hr-faq-icon" aria-hidden="true" />
              </summary>
              <p>
                <IsolateGbp text={item.a} />
              </p>
            </details>
          ))}
        </div>
      </section>

      <section className="hr-final" aria-labelledby="final-heading">
        <h2 id="final-heading">{copy.finalTitle}</h2>
        <p>{copy.finalBody}</p>
        <div className="hr-actions">
          <HomeTrackLink
            className="hr-btn hr-btn-primary"
            href={order}
            event="begin_application"
            eventParams={{ source: "final" }}
          >
            {copy.finalPrimary}
          </HomeTrackLink>
          <a className="hr-btn hr-btn-light" href={L("/contact")}>
            {copy.finalSecondary}
          </a>
        </div>
      </section>
    </main>
  );
}
