import { pilotMetadata } from "@/lib/i18n-ui/metadata";
import type { Metadata } from "next";
import Link from "next/link";
import {
  JsonLdScript,
  faqJsonLd,
  webpageJsonLd,
} from "@/components/seo/json-ld";
import { CompanyNameSearch } from "@/components/marketing/company-name-search";
import { HeroSlideshow } from "@/components/marketing/hero-slideshow";
import { HomeFinalCta } from "@/components/marketing/home-final-cta";
import { AccreditationsStrip } from "@/components/marketing/accreditations-strip";
import { getHomeContent } from "@/lib/content";
import { getRequestLocale, getUiLang, withLocalePrefix } from "@/lib/i18n";
import { getShellCopy } from "@/lib/ui-lang";
import { pageSocialMeta } from "@/lib/seo";
import { getHomeFinalCopy, HOME_CONTENT_UPDATED } from "@/lib/home-final-copy";
import { whatsappHref } from "@/lib/site";
import { organizationRef } from "@/components/seo/json-ld";
import { applyCrawl8Meta } from "@/lib/seo-crawl8-2026-11-19";
import { applyVisEnMeta } from "@/lib/vis-en";
import "@/styles/pages/home-ar-2026.css";
import { HomeAr2026Page } from "@/components/site/home-ar-2026";
import { HomeRedesign } from "@/components/site/home-redesign";
import { homeRedesignMeta } from "@/lib/home-redesign-copy";
import "@/styles/pages/home-redesign.css";
import { homeAr2026 } from "@/lib/home-ar-2026-content";

/**
 * Wrap "£450"-style amounts in an LTR bidi isolate so Arabic (RTL) text shows
 * "£450" instead of the bidi artefact "450£". Text content is unchanged.
 */
function isolateGbp(text: string) {
  const parts = text.split(/(£\d[\d,]*(?:\.\d+)?)/);
  if (parts.length === 1) return text;
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <bdi key={i} dir="ltr">
        {part}
      </bdi>
    ) : (
      part
    ),
  );
}

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const HOME_FAQS_EN = [
  {
    question: "What can ETEFORM help with?",
    answer:
      "ETEFORM forms UK companies and helps with identity verification, a London registered office, trademarks, apostille, certified translation, and later filings for a company that already exists. Each service page lists the documents, the steps, and the price.",
  },
  {
    question: "Do I have to live in the UK to be a director?",
    answer:
      "No. GOV.UK says directors do not have to live in the UK. The company must have a UK registered office address. Source: GOV.UK, directors and their duties, checked 25 December 2026.",
  },
  {
    question: "How much does formation cost with ETEFORM?",
    answer:
      "The Essential package is £450 and the Complete package is £850. Those amounts are service fees. Companies House charges £100 to register a company online. Identity verification is separate: £30 per person for Standard, or £60 per person for Express. The packages page lists what each package includes.",
  },
  {
    question: "How long does online registration take?",
    answer:
      "GOV.UK says a company is usually registered within 24 hours when you use the online service. The full time still depends on the name, the documents, and the identity check. A postal application costs £124 and takes 8 to 10 days.",
  },
  {
    question: "Does registering a company give me the right to live or work in the UK?",
    answer:
      "No. A Companies House registration creates the company. It does not grant a visa, residence, or the right to work in the UK.",
  },
  {
    question: "Is ETEFORM an approved ACSP?",
    answer:
      "Yes. ETEFORM.COM LTD is an approved Authorised Corporate Service Provider. The company number is 09613257. You can look the company up on the Companies House register.",
  },
];

async function generateMetadataPreCrawl8({
  searchParams,
}: PageProps): Promise<Metadata> {
  const locale = await getRequestLocale(searchParams);
  const c = getHomeContent(locale);
  const title = c.seoTitle;
  const description = getHomeFinalCopy(locale).metaDescription;
  return {
    title: { absolute: title },
    description,
    keywords:
      locale === "en"
        ? [
            "Eteform",
            "registered ACSP",
            "Companies House agent",
            "Arabic English support",
            "non-resident founders",
          ]
        : [
            "Eteform",
            "وكيل ACSP مسجّل",
            "Companies House",
            "دعم عربي وإنجليزي",
            "مؤسسون خارج بريطانيا",
          ],
    ...homeSocialMetaWithoutAlternates(title, description, locale),
  };
}

function homeSocialMetaWithoutAlternates(
  title: string,
  description: string,
  locale: "ar" | "en",
): Metadata {
  const { alternates: _alternates, openGraph, ...rest } = pageSocialMeta({
    title,
    description,
    url: "/",
    locale,
  });
  void _alternates;
  if (openGraph && typeof openGraph === "object") {
    const { url: _ogUrl, ...ogRest } = openGraph as Record<string, unknown>;
    void _ogUrl;
    return { ...rest, openGraph: ogRest as Metadata["openGraph"] };
  }
  return rest;
}

const HOME_AR_URL = "https://eteform.com/";
const HOME_EN_URL = "https://eteform.com/en";

function HomeCanonicalLinks({ locale }: { locale: "ar" | "en" }) {
  const url = locale === "en" ? HOME_EN_URL : HOME_AR_URL;
  return (
    <>
      <link rel="canonical" href={url} />
      <meta property="og:url" content={url} />
      <link rel="alternate" hrefLang="ar" href={HOME_AR_URL} />
      <link rel="alternate" hrefLang="en" href={HOME_EN_URL} />
      <link rel="alternate" hrefLang="x-default" href={HOME_AR_URL} />
    </>
  );
}

export default async function HomePage({ searchParams }: PageProps) {
  const locale = await getRequestLocale(searchParams);
  const uiLang = await getUiLang();
  const shell = getShellCopy(uiLang);
  const base = getHomeContent(locale);
  const c = shell
    ? {
        ...base,
        ctaPrimary: shell.ctaOrder,
        ctaSecondary: shell.ctaPackages,
      }
    : base;
  const isEn = locale === "en";
  const L = (path: string) => withLocalePrefix(path, locale);
  const f = getHomeFinalCopy(locale);

  if (locale === "ar" || locale === "en") {
    return (
      <>
        <HomeCanonicalLinks locale={isEn ? "en" : "ar"} />
        <HomeRedesign locale={isEn ? "en" : "ar"} />
      </>
    );
  }

  if (!isEn) {
    return (
      <>
        <HomeCanonicalLinks locale="ar" />
        <JsonLdScript
          data={[
            webpageJsonLd({
              url: "/",
              name: homeAr2026.meta.title,
              description: homeAr2026.meta.description,
              dateModified: HOME_CONTENT_UPDATED,
              locale: "ar",
              speakableCssSelectors: [".hm26-slide-title", ".hm26-title"],
            }),
            {
              ...faqJsonLd(homeAr2026.faq.items.map((item) => ({ question: item.q, answer: item.a }))),
              publisher: organizationRef(),
            },
          ]}
        />
        <HomeAr2026Page />
      </>
    );
  }

  return (
    <main>
      <HomeCanonicalLinks locale="en" />
      <JsonLdScript
        data={[
          webpageJsonLd({
            url: "/en",
            name: f.seoTitle || c.h1,
            description: f.metaDescription,
            dateModified: HOME_CONTENT_UPDATED,
            locale: "en",
            speakableCssSelectors: [".eteform-hero h1"],
          }),
          {
            ...faqJsonLd(HOME_FAQS_EN),
            publisher: organizationRef(),
          },
        ]}
      />

      <section className="eteform-hero eteform-hero--mint relative overflow-hidden">
        <div className="eteform-hero-bg" aria-hidden />
        <HeroSlideshow />
        <div className="eteform-hero-inner relative z-10">
          <div className="eteform-hero-copy fade-up">
            <p className="eteform-hero-overline">
              <Link href={L("/acsp")}>{c.badge}</Link>
            </p>
            <h1 className="font-extrabold tracking-tight">{isolateGbp(c.h1)}</h1>
            <div className="eteform-hero-lead">
              {c.lead
                .split(/\n+/)
                .map((line) => line.trim())
                .filter(Boolean)
                .map((line) => (
                  <p key={line} className="eteform-hero-line">
                    {isolateGbp(line)}
                  </p>
                ))}
            </div>
            <ul className="eteform-hero-price-strip" aria-label="Fees">
              {f.heroPriceStrip
                .split(/\n+/)
                .map((line) => line.trim())
                .filter(Boolean)
                .map((line) => (
                  <li key={line} className="eteform-hero-line">
                    {isolateGbp(line)}
                  </li>
                ))}
            </ul>
            <div className="eteform-hero-ctas">
              <Link href={L("/uk-company-formation")} className="btn btn-gold">
                {f.heroButtons[0]}
              </Link>
              <Link href={L("/packages")} className="btn btn-outline-gold">
                {f.heroButtons[2]}
              </Link>
              <a
                href={whatsappHref(undefined, locale, "/")}
                className="btn btn-outline-gold"
                target="_blank"
                rel="noopener noreferrer"
              >
                {f.heroButtons[1]}
              </a>
            </div>
            <p className="eteform-hero-legal">{f.heroTrustLine}</p>
          </div>

          <div className="eteform-hero-search fade-up-delay">
            <CompanyNameSearch variant="hero" />
            <ul className="eteform-hero-checks">
              {f.heroTicks.map((text) => (
                <li key={text}>
                  <span className="check" aria-hidden>
                    ✓
                  </span>
                  <span>{isolateGbp(text)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <AccreditationsStrip locale={locale} />

      <section className="eteform-section" aria-labelledby="home-services-heading">
        <div className="eteform-section-inner">
          <h2 id="home-services-heading" className="eteform-h2">
            Services for a UK company
          </h2>
          <p className="eteform-lead">
            Open a service to see what it includes, which documents you need, and what it costs.
          </p>
          <div className="eteform-home-feature-grid">
            {[
              {
                href: "/en/uk-company-formation",
                title: "Register a UK company",
                body: "For a new company filed at Companies House, including the requirements, the documents, and the timing.",
              },
              {
                href: "/en/packages",
                title: "Formation packages",
                body: "Essential is £450 and Complete is £850. Both are service fees. The £100 Companies House fee is separate.",
              },
              {
                href: "/en/identity-verification",
                title: "Companies House identity verification",
                body: "Identity check for a director or a person with significant control. Standard is £30 and Express is £60 per person.",
              },
              {
                href: "/en/service/registered-office",
                title: "Registered office address service",
                body: "A UK company needs a registered office. This service provides a London address for that requirement.",
              },
              {
                href: "/en/uk-trademark-application",
                title: "UK trademark registration",
                body: "Prepare and file a UK trademark with UKIPO. Checking a company name is a different search.",
              },
              {
                href: "/en/document-legalisation",
                title: "Apostille and document legalisation",
                body: "Apostille and further legalisation when a UK document will be used outside the UK.",
              },
              {
                href: "/en/certified-translation",
                title: "Certified translation UK",
                body: "Certified translation of an official or company document for UKVI, a university, or an embassy.",
              },
              {
                href: "/en/uk-business-immigration",
                title: "UK business setup and work visas",
                body: "Support for the Expansion Worker and Skilled Worker routes. Forming a company does not grant a visa.",
              },
              {
                href: "/en/services/uk",
                title: "Services for a company you already have",
                body: "Addresses, VAT, PAYE, Corporation Tax, confirmation statements, and other filings for an existing UK company.",
              },
            ].map((item) => (
              <article key={item.href} className="eteform-feature">
                <h3>
                  <Link href={item.href}>{item.title}</Link>
                </h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="eteform-section eteform-section--muted" aria-labelledby="home-who-heading">
        <div className="eteform-section-inner eteform-home-prose">
          <h2 id="home-who-heading" className="eteform-h2">
            Who these services are for
          </h2>
          <p className="eteform-lead eteform-home-prose-lead">
            The services are for founders and owners who live outside the UK, and for people who already have a UK company and need a later filing or address.
          </p>
          <ul className="eteform-body-checks">
            {[
              "A director does not have to live in the UK. GOV.UK states this on the directors page, checked 25 December 2026.",
              "The company still needs a UK registered office address.",
              "You need at least one director and, for a company limited by shares, at least one shareholder. The same person can hold both roles.",
              "Directors must keep company records, file a confirmation statement, and file accounts and tax returns.",
              "A limited company is legally separate from the people who own it. Owners are responsible for business debts only up to the value of their financial investment.",
            ].map((line) => (
              <li key={line}>
                <span className="eteform-body-checks__mark" aria-hidden>
                  ✓
                </span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
          <p className="eteform-lead">
            Source:{" "}
            <a href="https://www.gov.uk/limited-company-formation">GOV.UK limited companies</a>
            {" "}and{" "}
            <a href="https://www.gov.uk/limited-company-formation/directors-and-their-duties">directors and their duties</a>
            , checked 25 December 2026. A longer explanation is on the{" "}
            <Link href="/en/guide/what-is-a-limited-company">limited company guide</Link>.
          </p>
        </div>
      </section>

      <section className="eteform-section" aria-labelledby="home-fees-heading">
        <div className="eteform-section-inner eteform-home-prose">
          <h2 id="home-fees-heading" className="eteform-h2">
            Fees, shown separately
          </h2>
          <p className="eteform-lead eteform-home-prose-lead">
            The package price is the ETEFORM service fee. The Companies House fee is a government fee. Identity verification is charged per person.
          </p>
          <ul className="eteform-body-checks">
            {[
              "Essential package: £450 service fee.",
              "Complete package: £850 service fee.",
              "Companies House online registration: £100. GOV.UK says the company is usually registered within 24 hours.",
              "Postal registration: £124, and GOV.UK says it takes 8 to 10 days.",
              "Identity verification: £30 per person Standard, or £60 per person Express.",
            ].map((line) => (
              <li key={line}>
                <span className="eteform-body-checks__mark" aria-hidden>
                  ✓
                </span>
                <span>{isolateGbp(line)}</span>
              </li>
            ))}
          </ul>
          <div className="eteform-home-steps-actions">
            <Link href="/en/uk-company-formation-cost" className="btn btn-gold">
              See the formation cost breakdown
            </Link>
            <Link href="/en/packages" className="btn btn-outline-gold">
              Compare what each package includes
            </Link>
          </div>
        </div>
      </section>

      <section className="eteform-section eteform-section--muted" aria-labelledby="home-start-heading">
        <div className="eteform-section-inner eteform-home-prose">
          <h2 id="home-start-heading" className="eteform-h2">
            How to start
          </h2>
          <ol className="eteform-body-checks">
            {[
              "Check the proposed company name in the search above. The result is indicative. Companies House decides the name when the filing is made.",
              "If you need a new company, open the formation page and read the requirements before you order.",
              "Choose Essential or Complete on the packages page. Add identity verification for each person who needs the check.",
              "If the company already exists, skip formation and open the service page for the address, the identity check, or the filing you need.",
            ].map((line) => (
              <li key={line}>
                <span>{line}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="eteform-section" aria-labelledby="home-limits-heading">
        <div className="eteform-section-inner eteform-home-prose">
          <h2 id="home-limits-heading" className="eteform-h2">
            What registering a company does not do
          </h2>
          <p className="eteform-lead eteform-home-prose-lead">
            Companies House registration creates the company and gives it a company number. It does not grant a UK visa, residence, or the right to work. A work visa, if you need one, depends on the visa route. The business immigration page explains the routes ETEFORM supports.
          </p>
          <p className="eteform-lead">
            After registration, the company may need to pay Corporation Tax on its profits and register for VAT if it meets the requirements. Those duties are explained on the tax and VAT pages.
          </p>
        </div>
      </section>

      <section className="eteform-section eteform-section--muted" aria-labelledby="home-faq-heading">
        <div className="eteform-section-inner eteform-home-prose">
          <h2 id="home-faq-heading" className="eteform-h2">
            Common questions
          </h2>
          {HOME_FAQS_EN.map((item) => (
            <article key={item.question}>
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </article>
          ))}
        </div>
      </section>

      <HomeFinalCta locale={locale} />
    </main>
  );
}

async function generateMetadataPreUiLang(
  ...args: Parameters<typeof generateMetadataPreCrawl8>
) {
  return applyCrawl8Meta(await generateMetadataPreCrawl8(...args), ["/", "/en"]);
}

async function generateMetadataPreVisEn(
  ...args: Parameters<typeof generateMetadataPreUiLang>
): Promise<Metadata> {
  return pilotMetadata(await generateMetadataPreUiLang(...args), "/");
}

async function generateMetadataPreHomeAr(
  ...args: Parameters<typeof generateMetadataPreVisEn>
): Promise<Metadata> {
  const meta = await generateMetadataPreVisEn(...args);
  const locale = await getRequestLocale(args[0].searchParams);
  return applyVisEnMeta(meta, "/en", locale);
}

export async function generateMetadata(
  ...args: Parameters<typeof generateMetadataPreHomeAr>
): Promise<Metadata> {
  const meta = await generateMetadataPreHomeAr(...args);
  const locale = await getRequestLocale(args[0].searchParams);
  const redesign = locale === "en" ? homeRedesignMeta.en : homeRedesignMeta.ar;
  const title = redesign.title;
  const description = redesign.description;
  const og = meta.openGraph && typeof meta.openGraph === "object" ? meta.openGraph : undefined;
  const tw = meta.twitter && typeof meta.twitter === "object" ? meta.twitter : undefined;
  return {
    ...meta,
    title: { absolute: title },
    description,
    ...(og ? { openGraph: { ...og, title, description } } : {}),
    ...(tw ? { twitter: { ...tw, title, description } } : {}),
  };
}
