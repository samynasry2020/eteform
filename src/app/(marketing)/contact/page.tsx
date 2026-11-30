import { pilotMetadata } from "@/lib/i18n-ui/metadata";
import "@/styles/pages/contact.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  JsonLdScript,
  breadcrumbJsonLd,
  organizationRef,
} from "@/components/seo/json-ld";
import { ContentCta, ProseText } from "@/components/site/content-page";
import { ContactLeadForm } from "@/components/site/contact-lead-form";
import { OfficesSection } from "@/components/site/offices-section";
import { getRequestLocale, withLocalePrefix } from "@/lib/i18n";
import { pageMedia } from "@/lib/page-media";
import { getContactPage } from "@/lib/pages";
import { pageSocialMeta } from "@/lib/seo";
import { absoluteUrl, siteConfig, whatsappHref } from "@/lib/site";

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

async function generateMetadataPreUiLang({
  searchParams,
}: PageProps): Promise<Metadata> {
  const locale = await getRequestLocale(searchParams);
  const copy = getContactPage(locale);
  const isEn = locale === "en";
  const title = isEn
    ? "Contact us | UK Ltd registration support"
    : "تواصل معنا | دعم تأسيس الشركات البريطانية";
  return {
    title,
    description: copy.lead,
    keywords: isEn
      ? [
          "contact Eteform",
          "UK Ltd registration support",
          "WhatsApp company formation",
          "ACSP agent contact",
          "start@eteform.com",
          "registered UK company",
        ]
      : [
          "تواصل مع إيتيفورم",
          "دعم تسجيل شركة Ltd",
          "واتساب تأسيس شركات",
          "تأسيس شركات",
          "start@eteform.com",
          "شركة بريطانية مسجّلة",
        ],
    ...pageSocialMeta({
      title: isEn ? "Contact us" : "تواصل معنا",
      description: copy.lead,
      url: "/contact",
      locale,
    }),
  };
}

function contactPageJsonLd(locale: "ar" | "en") {
  const path = locale === "en" ? "/en/contact" : "/contact";
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `${siteConfig.name} — Contact`,
    url: absoluteUrl(path),
    mainEntity: organizationRef(),
  };
}

export default async function ContactPage({ searchParams }: PageProps) {
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  const copy = getContactPage(locale);
  const supportImage = pageMedia.contactSupport;
  const L = (path: string) => withLocalePrefix(path, locale);

  return (
    <main>
      <JsonLdScript
        data={[
          contactPageJsonLd(locale),
          breadcrumbJsonLd([
            { name: isEn ? "Home" : "الرئيسية", url: L("/") },
            { name: isEn ? "Contact us" : "تواصل معنا", url: L("/contact") },
          ]),
        ]}
      />

      <section className="eteform-contact-hero">
        <div className="eteform-contact-hero-inner">
          <p className="eteform-contact-kicker">Eteform.com Ltd</p>
          <h1 className="eteform-contact-title">{copy.title}</h1>
          <p className="eteform-contact-lead">
            <ProseText locale={locale}>{copy.lead}</ProseText>
          </p>
          <div className="eteform-contact-hero-actions">
            <a href="#contact-form" className="btn btn-gold">
              {isEn ? "Send a message" : "أرسل رسالة"}
            </a>
            <a
              href={whatsappHref(undefined, locale, "/contact")}
              className="btn btn-outline-gold"
              target="_blank"
              rel="noreferrer"
            >
              {copy.whatsappCta}
            </a>
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="btn btn-outline-gold"
            >
              {siteConfig.contactEmail}
            </a>
          </div>
        </div>
      </section>

      <section
        className="eteform-contact-channels"
        aria-labelledby="contact-channels"
      >
        <div className="eteform-contact-section-inner">
          <header className="eteform-contact-section-head">
            <h2 id="contact-channels">{copy.channelsTitle}</h2>
            <p>{copy.channelsLead}</p>
          </header>

          <div className="eteform-contact-channel-grid">
            <a
              className="eteform-contact-channel"
              href={`mailto:${siteConfig.contactEmail}`}
            >
              <span className="eteform-contact-channel-label">
                {copy.emailLabel}
              </span>
              <strong dir="ltr">{siteConfig.contactEmail}</strong>
              <span className="eteform-contact-channel-hint">
                {copy.emailHint}
              </span>
            </a>

            <a
              className="eteform-contact-channel eteform-contact-channel--accent"
              href={whatsappHref(undefined, locale, "/contact")}
              target="_blank"
              rel="noreferrer"
            >
              <span className="eteform-contact-channel-label">
                <Image
                  src="/icons/whatsapp-icon.svg"
                  alt=""
                  width={18}
                  height={18}
                />
                {copy.whatsappLabel}
              </span>
              <strong>{copy.whatsappCta}</strong>
              <span className="eteform-contact-channel-hint">
                {copy.whatsappHint}
              </span>
            </a>

            <a
              className="eteform-contact-channel"
              href={`tel:+${siteConfig.customerServicePhone}`}
            >
              <span className="eteform-contact-channel-label">
                {isEn ? "Customer service" : "خدمة العملاء"}
              </span>
              <strong dir="ltr">
                {siteConfig.customerServicePhoneDisplay}
              </strong>
            </a>

            <Link className="eteform-contact-channel" href={L("/login")}>
              <span className="eteform-contact-channel-label">
                {copy.portalLabel}
              </span>
              <strong>{copy.portalCta}</strong>
              <span className="eteform-contact-channel-hint">
                {copy.portalHint}
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section
        className="eteform-contact-form-section"
        aria-labelledby="contact-form-heading"
        id="contact-form"
      >
        <div className="eteform-contact-section-inner eteform-contact-form-layout">
          <ContactLeadForm
            locale={locale}
            title={copy.formTitle}
            lead={copy.formLead}
          />
          <aside className="eteform-contact-form-aside">
            <h3>
              {isEn ? "Prefer another channel?" : "تفضل قناة أخرى؟"}
            </h3>
            <ul>
              <li>
                <a
                  href={whatsappHref(undefined, locale, "/contact")}
                  target="_blank"
                  rel="noreferrer"
                >
                  {copy.whatsappCta}
                </a>
                <span>{copy.whatsappHint}</span>
              </li>
              <li>
                <a href={`mailto:${siteConfig.contactEmail}`} dir="ltr">
                  {siteConfig.contactEmail}
                </a>
                <span>{copy.emailHint}</span>
              </li>
              <li>
                <Link href={L("/order")}>
                  {isEn ? "Start formation online" : "ابدأ التأسيس أونلاين"}
                </Link>
                <span>
                  {isEn
                    ? "Ready to form? Go straight to the order form."
                    : "جاهز للتأسيس؟ انتقل مباشرة لنموذج الطلب."}
                </span>
              </li>
            </ul>
          </aside>
        </div>
      </section>

      <section className="eteform-contact-offices-wrap">
        <div className="eteform-contact-section-inner">
          <OfficesSection locale={locale} variant="page" />
        </div>
      </section>

      <section className="eteform-contact-facts" aria-label={copy.factsTitle}>
        <div className="eteform-contact-facts-inner">
          {copy.facts.map((item) => (
            <div key={item.label} className="eteform-contact-fact">
              <div className="eteform-contact-fact-value">{item.value}</div>
              <div className="eteform-contact-fact-label">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="eteform-contact-office">
        <div className="eteform-contact-office-inner">
          <figure className="eteform-contact-office-figure">
            <Image
              src={supportImage.src}
              alt={
                isEn
                  ? "Eteform client support — Arabic and English assistance for UK Ltd registration"
                  : supportImage.alt
              }
              width={1600}
              height={1000}
              className="eteform-contact-office-img"
              sizes="(max-width: 900px) 100vw, 720px"
              priority
            />
            <figcaption className="eteform-contact-office-caption">
              <strong>{copy.officeCaption}</strong>
              <span dir="ltr">{siteConfig.address}</span>
            </figcaption>
          </figure>

          <div className="eteform-contact-office-aside">
            <h2>{copy.officeTitle}</h2>
            <p>{copy.officeBody}</p>
            <ul className="eteform-contact-office-facts">
              <li>
                <span>{isEn ? "Legal name" : "الاسم القانوني"}</span>
                <strong dir="ltr">Eteform.com Ltd</strong>
              </li>
              <li>
                <span>{isEn ? "VAT number" : "رقم VAT"}</span>
                <strong dir="ltr">GB{siteConfig.vatNumber}</strong>
              </li>
              <li>
                <span>{isEn ? "D-U-N-S®" : "D-U-N-S®"}</span>
                <strong dir="ltr">{siteConfig.dunsNumber}</strong>
              </li>
              <li>
                <span>{isEn ? "Email" : "البريد"}</span>
                <strong dir="ltr">{siteConfig.contactEmail}</strong>
              </li>
              <li>
                <span>{isEn ? "UK phone" : "هاتف بريطانيا"}</span>
                <a href={`tel:+${siteConfig.whatsappPhone}`} dir="ltr">
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li>
                <span>{isEn ? "Customer service" : "خدمة العملاء"}</span>
                <a
                  href={`tel:+${siteConfig.customerServicePhone}`}
                  dir="ltr"
                >
                  {siteConfig.customerServicePhoneDisplay}
                </a>
              </li>
              <li>
                <span>
                  {isEn ? "UAE office" : "فرع الإمارات"}
                </span>
                <strong dir="ltr">{siteConfig.uaeAddress}</strong>
              </li>
              <li>
                {/* EN: the link text already reads "WhatsApp"; no duplicate label. */}
                {isEn ? null : <span>واتساب</span>}
                <a
                  href={whatsappHref(undefined, locale, "/contact")}
                  dir="ltr"
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="eteform-page eteform-contact-body">
        <div className="eteform-contact-split">
          <article className="eteform-contact-block">
            <h2>{copy.helpTitle}</h2>
            <ul className="eteform-contact-list">
              {copy.helpItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <article className="eteform-contact-block">
            <h2>{copy.beforeTitle}</h2>
            <p>{copy.beforeLead}</p>
            <ul className="eteform-contact-links">
              {copy.beforeLinks.map((link) => (
                <li key={link.href}>
                  <Link href={L(link.href)}>
                    <strong>{link.label}</strong>
                    <span>{link.hint}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </article>
        </div>

        <aside className="eteform-contact-note">
          <h2>{copy.noteTitle}</h2>
          <p>{copy.noteBody}</p>
        </aside>

        <ContentCta
          locale={locale}
          primaryHref={L("/order")}
          primaryLabel={
            isEn ? "Start forming your company" : "ابدأ تأسيس شركتك"
          }
          secondaryHref={L("/faq")}
          secondaryLabel={isEn ? "Browse the FAQ" : "تصفّح الأسئلة الشائعة"}
        />

        <div className="mt-8 aspect-[16/9] w-full overflow-hidden rounded-xl">
          <iframe
            src="https://www.google.com/maps?q=5th%20Floor%2C%20167-169%20Great%20Portland%20Street%2C%20London%2C%20W1W%205PF&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0, minHeight: "300px" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title={
              isEn
                ? "Eteform office location on Google Maps"
                : "موقع مكتب Eteform على خرائط Google"
            }
          />
        </div>
      </section>
    </main>
  );
}

// Site UI languages (cookie, /en pages only): translated title/description/og/twitter
// for visitors with a UI language. Canonical/hreflang unchanged. See src/lib/i18n-ui/metadata.ts.
export async function generateMetadata(
  ...args: Parameters<typeof generateMetadataPreUiLang>
): Promise<Metadata> {
  return pilotMetadata(await generateMetadataPreUiLang(...args), "/contact");
}
