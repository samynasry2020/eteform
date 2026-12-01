import { pilotMetadata } from "@/lib/i18n-ui/metadata";
import type { Metadata } from "next";
import Link from "next/link";
import {
  JsonLdScript,
  faqJsonLd,
  serviceJsonLd,
} from "@/components/seo/json-ld";
import { CompanyNameSearch } from "@/components/marketing/company-name-search";
import { HeroSlideshow } from "@/components/marketing/hero-slideshow";
import { HomeCountryServices } from "@/components/marketing/home-country-services";
import { HomeFaqAccordion } from "@/components/marketing/home-faq-accordion";
import { HomeFinalCta } from "@/components/marketing/home-final-cta";
import { HomeStepsSection } from "@/components/marketing/home-steps-section";
import { HomeTrustScope } from "@/components/marketing/home-trust-scope";
import { HomeIdvHighlight } from "@/components/marketing/home-idv-highlight";
import { HomeFromCountry } from "@/components/marketing/home-from-country";
import { AccreditationsStrip } from "@/components/marketing/accreditations-strip";
import { getHomeContent } from "@/lib/content";
import { getHomeCountrySections } from "@/lib/home-country-services";
import { getRequestLocale, getUiLang, withLocalePrefix } from "@/lib/i18n";
import { getShellCopy } from "@/lib/ui-lang";
import { linkifyMarkdownAndPaths } from "@/lib/linkify-internal-paths";
import { pageSocialMeta } from "@/lib/seo";
import { getHomeFinalCopy } from "@/lib/home-final-copy";
import { whatsappHref } from "@/lib/site";
import { organizationRef } from "@/components/seo/json-ld";
import { applyCrawl8Meta } from "@/lib/seo-crawl8-2026-11-19";
import {
  HEAD_TERM_HERO_ANSWER,
  HEAD_TERM_HERO_ANSWER_ENABLED,
  HEAD_TERM_HOME_SECTIONS,
} from "@/lib/head-term-cw-copy-2026-11-25";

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

async function generateMetadataPreCrawl8({
  searchParams,
}: PageProps): Promise<Metadata> {
  const locale = await getRequestLocale(searchParams);
  const c = getHomeContent(locale);
  const title = c.seoTitle;
  // Item I: exact meta description from drafts/formation-ar/meta.final.md.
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

/**
 * SEO #5: Next.js metadata always strips the trailing slash from a root URL
 * (https://eteform.com/ -> https://eteform.com), so the homepage canonical and
 * hreflang links are rendered as <link> tags (React hoists them into <head>)
 * instead of through `alternates`.
 */
function homeSocialMetaWithoutAlternates(
  title: string,
  description: string,
  locale: "ar" | "en",
): Metadata {
  const { alternates: _alternates, ...rest } = pageSocialMeta({
    title,
    description,
    url: "/",
    locale,
  });
  void _alternates;
  return rest;
}

const HOME_AR_URL = "https://eteform.com/";
const HOME_EN_URL = "https://eteform.com/en";

function HomeCanonicalLinks({ locale }: { locale: "ar" | "en" }) {
  return (
    <>
      <link
        rel="canonical"
        href={locale === "en" ? HOME_EN_URL : HOME_AR_URL}
      />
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
  // Keep hero H1/lead on the page locale (AR/EN). UI-lang shell only
  // overlays chrome CTAs — never swap Spanish/French H1 onto Arabic copy.
  const c = shell
    ? {
        ...base,
        ctaPrimary: shell.ctaOrder,
        ctaSecondary: shell.ctaPackages,
      }
    : base;
  const countrySections = getHomeCountrySections(locale);
  const isEn = locale === "en";
  const L = (path: string) => withLocalePrefix(path, locale);
  const f = getHomeFinalCopy(locale);
  const homeUrl = isEn ? "https://eteform.com/en" : "https://eteform.com/";
  // Head-term CW copy (P1-A01/E01, P1-A02/E02).
  const heroAnswer = HEAD_TERM_HERO_ANSWER[isEn ? "en" : "ar"];
  const headTermSections = HEAD_TERM_HOME_SECTIONS[isEn ? "en" : "ar"];

  return (
    <main>
      <HomeCanonicalLinks locale={locale === "en" ? "en" : "ar"} />
      <JsonLdScript
        data={[
          ...countrySections.slice(0, 5).map((section) =>
            serviceJsonLd({
              name: section.title,
              description: section.lead,
              url: L(section.ctaHref),
            }),
          ),
          {
            ...faqJsonLd(
              f.faqs.map((item) => ({
                question: item.question,
                answer: item.answer.replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1"),
              })),
            ),
            "@id": `${isEn ? homeUrl : "https://eteform.com/"}#faq`,
            url: homeUrl,
            inLanguage: locale,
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
            {HEAD_TERM_HERO_ANSWER_ENABLED ? (
              <>
                <p className="eteform-hero-answer">
                  <strong>{heroAnswer.strong}</strong>{" "}
                  {linkifyMarkdownAndPaths(heroAnswer.rest, locale)}
                </p>
                <p className="eteform-hero-answer-link">
                  {linkifyMarkdownAndPaths(heroAnswer.link, locale)}
                </p>
                <p className="eteform-hero-legal">{f.heroTrustLine}</p>
              </>
            ) : null}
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
            <ul className="eteform-hero-price-strip" aria-label={isEn ? "Fees" : "تفاصيل الرسوم"}>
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
              <Link href={L("/order")} className="btn btn-gold">
                {f.heroButtons[0]}
              </Link>
              <Link href={L("/packages")} className="btn btn-outline-gold">
                {f.heroButtons[2] || (isEn ? "Explore formation packages" : "استكشف باقات التأسيس")}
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
            {HEAD_TERM_HERO_ANSWER_ENABLED ? null : (
              <p className="eteform-hero-legal">{f.heroTrustLine}</p>
            )}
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

      <section className="eteform-section" aria-labelledby="home-ltd-heading">
        <div className="eteform-section-inner eteform-home-prose">
          <h2 id="home-ltd-heading" className="eteform-h2">
            {isEn ? "What is a UK Limited company?" : "ما هي الشركة البريطانية Limited؟"}
          </h2>
          <p className="eteform-lead eteform-home-prose-lead">
            {isEn
              ? "A UK private company limited by shares (Ltd) is an independent legal entity registered at Companies House. It can trade, contract, invoice and own assets in its own name. One natural-person director and one shareholder are enough, and UK residency is not required to form the company."
              : "الشركة البريطانية الخاصة المحدودة بالأسهم، المعروفة باسم UK Limited Company أو Ltd، هي كيان قانوني مستقل يُسجّل لدى Companies House. تستطيع ممارسة الأنشطة المسموح بها وإبرام العقود وإصدار الفواتير وامتلاك الأصول باسمها. ويجوز أن يكون للشركة مدير واحد ومساهم واحد، ولا يُشترط أن يقيم المدير أو المساهم داخل المملكة المتحدة."}
          </p>
          <ul className="eteform-body-checks">
            {(isEn
              ? [
                  "Legal form: Private Limited Company",
                  "Register: Companies House",
                  "Foreign ownership: up to 100%",
                  "Minimum: one natural-person director and one shareholder",
                  "UK residency: not required to incorporate",
                  "Registered office: required in the UK jurisdiction of registration",
                ]
              : [
                  "الشكل القانوني: Private Limited Company",
                  "جهة التسجيل: Companies House",
                  "الملكية الأجنبية: تصل إلى 100%",
                  "الحد الأدنى: مدير واحد من الأشخاص الطبيعيين ومساهم واحد",
                  "الإقامة البريطانية: ليست شرطاً للتأسيس",
                  "العنوان المسجّل: مطلوب داخل الاختصاص البريطاني",
                ]
            ).map((line) => (
              <li key={line}>
                <span className="eteform-body-checks__mark" aria-hidden>
                  ✓
                </span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
          <div className="eteform-home-steps-actions">
            <Link href={L("/order")} className="btn btn-gold">
              {isEn ? "Start your Limited company" : "ابدأ تأسيس شركتك Limited"}
            </Link>
          </div>
        </div>
      </section>

      <HomeCountryServices locale={locale} />

      <section className="eteform-section eteform-section--muted" aria-labelledby="home-cost-heading">
        <div className="eteform-section-inner eteform-home-prose">
          <h2 id="home-cost-heading" className="eteform-h2">
            {isEn ? "How much does UK company formation cost?" : "كم تكلفة تأسيس شركة في بريطانيا؟"}
          </h2>
          <p className="eteform-lead eteform-home-prose-lead">
            {isEn
              ? "With ETEFORM, eligible base formation starts at £550 — £450 Starter service fees plus £100 Companies House registration. Totals vary by package, the number of people who need identity checks, document type and optional services."
              : "تبدأ تكلفة تأسيس شركة بريطانية مع ETEFORM من £550 للحالة الأساسية المؤهلة، وتشمل أتعاب باقة البداية البالغة £450 ورسوم تسجيل الشركة لدى Companies House البالغة £100. وتختلف التكلفة الإجمالية حسب الباقة وعدد الأشخاص ومتطلبات التحقق والخدمات الإضافية."}
          </p>
          <div className="eteform-home-steps-actions">
            <Link href={L("/uk-company-formation-cost")} className="btn btn-gold">
              {isEn ? "See formation cost details" : "اطّلع على تفاصيل تكلفة التأسيس"}
            </Link>
            <Link href={L("/packages")} className="btn btn-outline-gold">
              {isEn ? "Compare packages and prices" : "قارن الباقات والأسعار"}
            </Link>
          </div>
        </div>
      </section>

      <HomeFromCountry locale={locale} uiLang={uiLang} />

      <section
        className="eteform-section"
        aria-labelledby="home-trademark-heading"
        data-nosnippet=""
      >
        <div className="eteform-section-inner eteform-home-prose">
          <h2 id="home-trademark-heading" className="eteform-h2">
            {isEn ? "Register a UK trademark" : "سجّل علامتك التجارية في بريطانيا"}
          </h2>
          <p className="eteform-lead eteform-home-prose-lead">
            {isEn
              ? "Protect your brand name or logo with UKIPO filing support. Service fees and office fees stay on separate lines."
              : "احمِ اسم علامتك التجارية أو شعارك من خلال خدمات إعداد وتقديم طلبات التسجيل لدى UKIPO. رسوم الخدمة ورسوم المكتب كل واحدة في بندها."}
          </p>
          <div className="eteform-home-steps-actions">
            <Link href={L("/uk-trademark-application")} className="btn btn-outline-gold">
              {isEn ? "UK trademark registration" : "تسجيل علامة تجارية في بريطانيا"}
            </Link>
          </div>
        </div>
      </section>

      <section className="eteform-section eteform-section--muted">
        <div className="eteform-section-inner">
          <div className="eteform-compare-mint">
            <div>
              <h2 className="eteform-compare-mint-title">
                {(() => {
                  const sep = isEn ? ". " : "، ";
                  const cut = f.diyTitle.indexOf(sep);
                  const first =
                    cut >= 0 ? f.diyTitle.slice(0, cut + sep.length - 1) : f.diyTitle;
                  const second = cut >= 0 ? f.diyTitle.slice(cut + sep.length) : "";
                  return (
                    <>
                      <span className="eteform-compare-mint-title-line">{first}</span>
                      {second ? (
                        <>
                          <br />
                          <mark>{second}</mark>
                        </>
                      ) : null}
                    </>
                  );
                })()}
              </h2>
              <p className="eteform-lead mt-4">{f.diyLead}</p>
            </div>
            <div className="eteform-compare-cards">
              <article className="eteform-compare-card">
                <h3>{f.diyLeftTitle}</h3>
                <ul>
                  {f.diyLeft.map((line) => (
                    <li key={line}>
                      <span className="ico ico-no" aria-hidden>
                        ×
                      </span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </article>
              <article className="eteform-compare-card eteform-compare-card--accent">
                <h3>{f.diyRightTitle}</h3>
                <ul>
                  {f.diyRight.map((line) => (
                    <li key={line}>
                      <span className="ico ico-yes" aria-hidden>
                        ✓
                      </span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </div>
      </section>

      <HomeTrustScope locale={locale} />

      <HomeIdvHighlight locale={locale} />

      <section className="eteform-section eteform-section--muted">
        <div className="eteform-section-inner">
          <header className="eteform-home-prose eteform-home-why-intro">
            <h2 className="eteform-h2">{c.whyTitle}</h2>
            <p className="eteform-lead eteform-home-prose-lead">
              {linkifyMarkdownAndPaths(c.whyLead, locale)}
            </p>
          </header>
          <div className="eteform-home-feature-grid">
            {c.why.map((item) => (
              <article key={item.title} className="eteform-feature">
                <h3>{item.title}</h3>
                <p>{linkifyMarkdownAndPaths(item.body, locale)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {headTermSections.map((s) => (
        <section key={s.id} id={s.id} className={s.className} aria-labelledby={s.headingId}>
          <div className="eteform-section-inner eteform-home-prose">
            <h2 id={s.headingId} className="eteform-h2">
              {s.title}
            </h2>
            <p className="eteform-lead eteform-home-prose-lead">
              {linkifyMarkdownAndPaths(s.lead, locale)}
            </p>
          </div>
        </section>
      ))}

      <HomeStepsSection locale={locale} />

      <section
        id="uk-incorporation-service"
        className="eteform-section"
        aria-labelledby="uk-incorporation-service-heading"
      >
        <div className="eteform-section-inner eteform-home-prose">
          <header>
            <h2 id="uk-incorporation-service-heading" className="eteform-h2">
              {isEn ? (
                "Why form your UK company with ETEFORM?"
              ) : (
                <>
                  لماذا تؤسس شركتك البريطانية مع{" "}
                  <bdi dir="ltr">ETEFORM</bdi>؟
                </>
              )}
            </h2>
          </header>
          <p className="eteform-lead eteform-home-prose-lead">
            {isEn
              ? "ETEFORM brings together company formation, identity verification, addresses and ongoing administration so international founders can choose what they need from one team — with support in Arabic and English."
              : "في ETEFORM نجمع بين خدمات تأسيس الشركات والتحقق من الهوية والعناوين وإدارة الأعمال، لتتمكن من اختيار ما يناسب مشروعك من خلال نقطة تواصل واحدة، مع دعم بالعربية والإنجليزية."}
          </p>
          <div className="eteform-home-steps-actions">
            <Link href={L("/about")} className="btn btn-outline-gold">
              {isEn ? "About ETEFORM" : "تعرّف على ETEFORM"}
            </Link>
            <Link href={L("/packages")} className="btn btn-gold">
              {isEn ? "Compare UK packages" : "قارن باقات UK"}
            </Link>
          </div>
        </div>
      </section>

      <HomeFaqAccordion locale={locale} />

      <HomeFinalCta locale={locale} />
    </main>
  );
}

// Crawl #8 metadata (19 Nov 2026): exact reviewed title/description, applied only while live OLD still matches.
async function generateMetadataPreUiLang(
  ...args: Parameters<typeof generateMetadataPreCrawl8>
) {
  // Home emits its canonical <link> manually, so pass both home paths; the OLD guard picks.
  return applyCrawl8Meta(await generateMetadataPreCrawl8(...args), ["/", "/en"]);
}

// Site UI languages (cookie, /en pages only): translated title/description/og/twitter
// for visitors with a UI language. Canonical/hreflang unchanged. See src/lib/i18n-ui/metadata.ts.
export async function generateMetadata(
  ...args: Parameters<typeof generateMetadataPreUiLang>
): Promise<Metadata> {
  return pilotMetadata(await generateMetadataPreUiLang(...args), "/");
}
