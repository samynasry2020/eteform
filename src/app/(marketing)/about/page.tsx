import { pilotMetadata } from "@/lib/i18n-ui/metadata";
import "@/styles/pages/about.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContentCta, PageFaqs, ProseText } from "@/components/site/content-page";
import { InternationalCredentials } from "@/components/site/international-credentials";
import {
  JsonLdScript,
  breadcrumbJsonLd,
  faqJsonLd,
  professionalServiceJsonLd,
} from "@/components/seo/json-ld";
import { getFaqsForAbout } from "@/lib/faq-data/localize";
import { getRequestLocale, withLocalePrefix } from "@/lib/i18n";
import { getAboutPage } from "@/lib/pages";
import { pageSocialMeta } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import {
  ACSP_PUBLIC_LIST_URL,
  COMPANIES_HOUSE_COMPANY_URL,
} from "@/lib/accreditations";

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

async function generateMetadataPreUiLang({
  searchParams,
}: PageProps): Promise<Metadata> {
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  const title = isEn
    ? "About us | UK Ltd registration agent"
    : "من نحن | وكيل تأسيس شركات بريطانية";
  const description = isEn
    ? "Eteform.com Ltd is a registered ACSP (09613257, since 2015). We form UK limited companies remotely from London, with Arabic support. Start your UK Ltd order."
    : "Eteform.com Ltd وكيل ACSP مسجّل منذ 2015 برقم 09613257. نؤسس شركات بريطانية عن بُعد من لندن، بدعم عربي. ابدأ طلب التأسيس أو راسل الفريق.";
  return {
    title,
    description,
    keywords: isEn
      ? [
          "Eteform",
          "Eteform.com Ltd",
          "ACSP",
          "Companies House",
          "UK Ltd registration",
          "UK formation agent",
          "Eteform London office",
        ]
      : [
          "Eteform",
          "Eteform.com Ltd",
          "ACSP",
          "Companies House",
          "تسجيل شركة Ltd",
          "وكيل تأسيس شركات بريطانية",
          "مكتب Eteform في لندن",
        ],
    ...pageSocialMeta({
      title: isEn ? "About us" : "من نحن",
      description,
      url: "/about",
      locale,
    }),
  };
}

const highlightsAr = [
  { value: "15+", label: "سنوات خبرة" },
  { value: "2015", label: "انطلاق الخدمة" },
  { value: "+1,000", label: "شركة تأسست عبر إيتيفورم" },
  { value: "UK", label: "مقر مسجّل في المملكة المتحدة" },
];

const highlightsEn = [
  { value: "ACSP", label: "Registered ACSP with Companies House" },
  { value: "2015", label: "Serving founders in the UK and abroad" },
  { value: "+1,000", label: "Companies formed via Eteform" },
  { value: "UK", label: "Registered office in the United Kingdom" },
];

export default async function AboutPage({ searchParams }: PageProps) {
  const locale = await getRequestLocale(searchParams);
  const about = getAboutPage(locale);
  const isEn = locale === "en";
  const L = (path: string) => withLocalePrefix(path, locale);
  const faqs = getFaqsForAbout(locale);
  const [story, legal, offer, audience, commitment] = about.sections;
  const highlights = isEn ? highlightsEn : highlightsAr;

  return (
    <main>
      <JsonLdScript
        data={[
          professionalServiceJsonLd(locale),
          breadcrumbJsonLd([
            { name: isEn ? "Home" : "الرئيسية", url: L("/") },
            { name: isEn ? "About us" : "من نحن", url: L("/about") },
          ]),
          faqJsonLd(
            faqs.map((f) => ({ question: f.question, answer: f.answer })),
          ),
        ]}
      />

      <section className="eteform-about-hero">
        <div className="eteform-about-hero-inner">
          <p className="eteform-about-kicker">Eteform.com Ltd</p>
          <h1 className="eteform-about-title">{about.title}</h1>
          <p className="eteform-about-lead">
            <ProseText locale={locale}>{about.lead}</ProseText>
          </p>
          <div className="eteform-about-hero-actions">
            <Link href={L("/order")} className="btn btn-gold">
              {isEn ? "Start your UK Ltd order" : "ابدأ طلب التأسيس"}
            </Link>
            <Link href={L("/contact")} className="btn btn-outline-gold">
              {isEn ? "Contact the team" : "راسل الفريق"}
            </Link>
          </div>
        </div>
      </section>

      <section className="eteform-about-hq">
        <div className="eteform-about-hq-inner">
          <figure className="eteform-about-hq-figure">
            <Image
              src="/generated/eteform-hq-exterior.webp"
              alt={
                isEn
                  ? "Eteform.com Ltd registered office context — London W1, United Kingdom"
                  : "سياق المقر المسجّل لـ Eteform.com Ltd — لندن W1، المملكة المتحدة"
              }
              width={1600}
              height={900}
              className="eteform-about-hq-img"
              sizes="(max-width: 900px) 100vw, 960px"
              priority
            />
            <figcaption className="eteform-about-hq-caption">
              <strong>
                {isEn ? "Eteform.com Ltd office" : "مقر Eteform.com Ltd"}
              </strong>
              <span dir="ltr">{siteConfig.address}</span>
            </figcaption>
          </figure>

          <div className="eteform-about-hq-aside">
            <h2>{isEn ? "Our London office" : "مكتبنا في لندن"}</h2>
            <p>
              {isEn ? (
                <>
                  We work from{" "}
                  <strong>
                    5th Floor, 167-169 Great Portland Street, London, W1W 5PF
                  </strong>
                  . From here the team handles UK Ltd registration, client
                  support, and official correspondence as a{" "}
                  <strong>registered ACSP</strong>, supervised by HMRC for anti-money laundering (XTML00000224050).
                  D-U-N-S® Number:{" "}
                  <strong dir="ltr">{siteConfig.dunsNumber}</strong>. VAT:{" "}
                  <strong dir="ltr">GB{siteConfig.vatNumber}</strong>.
                </>
              ) : (
                <>
                  نعمل من{" "}
                  <strong>
                    5th Floor, 167-169 Great Portland Street, London, W1W 5PF
                  </strong>
                  . من هنا يتابع الفريق تأسيس الشركات البريطانية ودعم العملاء
                  والمراسلات الرسمية بصفتنا{" "}
                  <strong>مزوّد خدمات مؤسسية مسجّلاً (ACSP)</strong>، ونخضع لإشراف HMRC في مكافحة غسل الأموال (رقم التسجيل XTML00000224050).
                  رقم D-U-N-S®:{" "}
                  <strong dir="ltr">{siteConfig.dunsNumber}</strong>. رقم VAT:{" "}
                  <strong dir="ltr">GB{siteConfig.vatNumber}</strong>.
                </>
              )}
            </p>
            <ul className="eteform-about-hq-facts">
              <li>
                <span>{isEn ? "Legal name" : "الاسم القانوني"}</span>
                <strong dir="ltr">Eteform.com Ltd</strong>
              </li>
              <li>
                <span>
                  {isEn
                    ? "Companies House number"
                    : "رقم الشركة Companies House"}
                </span>
                <strong dir="ltr">
                  <a
                    href={COMPANIES_HOUSE_COMPANY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--eteform-gold)]"
                  >
                    {siteConfig.companyNumber}
                  </a>
                </strong>
              </li>
              <li>
                <span>{isEn ? "D-U-N-S® Number" : "رقم D-U-N-S®"}</span>
                <strong dir="ltr">{siteConfig.dunsNumber}</strong>
              </li>
              <li>
                <span>{isEn ? "VAT number" : "رقم VAT"}</span>
                <strong dir="ltr">GB{siteConfig.vatNumber}</strong>
              </li>
              <li>
                <span>{isEn ? "Authorisation" : "الاعتماد"}</span>
                <strong>
                  <a
                    href={ACSP_PUBLIC_LIST_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--eteform-gold)]"
                  >
                    {isEn
                      ? "ACSP — official GOV.UK list"
                      : "ACSP — القائمة الرسمية على GOV.UK"}
                  </a>
                </strong>
              </li>
              <li>
                <span>{isEn ? "Contact" : "التواصل"}</span>
                <strong dir="ltr">{siteConfig.contactEmail}</strong>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="eteform-about-stats">
        <div className="eteform-about-stats-inner">
          {highlights.map((item) => (
            <div key={item.label} className="eteform-about-stat">
              <div className="eteform-about-stat-value">{item.value}</div>
              <div className="eteform-about-stat-label">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      <InternationalCredentials locale={locale} />

      <section className="eteform-page eteform-about-body">
        {story ? (
          <article className="eteform-about-block">
            <h2>{story.title}</h2>
            <p>
              <ProseText locale={locale}>{story.body}</ProseText>
            </p>
          </article>
        ) : null}

        {legal ? (
          <article className="eteform-about-block eteform-about-block--accent">
            <h2>{legal.title}</h2>
            <p>
              <ProseText locale={locale}>{legal.body}</ProseText>
            </p>
          </article>
        ) : null}

        {offer?.bullets?.length ? (
          <article className="eteform-about-block">
            <h2>{offer.title}</h2>
            <ul className="eteform-about-list">
              {offer.bullets.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ) : null}

        <div className="eteform-about-split">
          {audience ? (
            <article className="eteform-about-block">
              <h2>{audience.title}</h2>
              <p>
                <ProseText locale={locale}>{audience.body}</ProseText>
              </p>
            </article>
          ) : null}
          {commitment ? (
            <article className="eteform-about-block">
              <h2>{commitment.title}</h2>
              <p>
                <ProseText locale={locale}>{commitment.body}</ProseText>
              </p>
            </article>
          ) : null}
        </div>

        <PageFaqs
          title={
            isEn
              ? "Questions about Eteform and registration"
              : "أسئلة عن إيتيفورم والتسجيل"
          }
          items={faqs}
          locale={locale}
        />
        <ContentCta
          locale={locale}
          primaryHref={L("/order")}
          primaryLabel={
            isEn ? "Start your UK Ltd order" : "ابدأ طلب التأسيس"
          }
        />
      </section>
    </main>
  );
}

// Site UI languages (cookie, /en pages only): translated title/description/og/twitter
// for visitors with a UI language. Canonical/hreflang unchanged. See src/lib/i18n-ui/metadata.ts.
export async function generateMetadata(
  ...args: Parameters<typeof generateMetadataPreUiLang>
): Promise<Metadata> {
  return pilotMetadata(await generateMetadataPreUiLang(...args), "/about");
}
