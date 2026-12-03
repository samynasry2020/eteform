import Link from "next/link";
import type { SiteLocale } from "@/lib/locale";
import { withLocalePrefix } from "@/lib/i18n";
import { getHomeContent } from "@/lib/content";
import { getHomeFinalCopy, HOME_CONTENT_UPDATED } from "@/lib/home-final-copy";
import { linkifyMarkdownAndPaths } from "@/lib/linkify-internal-paths";

export function HomeFaqAccordion({ locale }: { locale: SiteLocale }) {
  const c = getHomeContent(locale);
  const faqs = c.faqs ?? [];
  if (!faqs.length) return null;

  const L = (path: string) => withLocalePrefix(path, locale);
  const isEn = locale === "en";
  const reviewedLabel = isEn
    ? `Last reviewed: ${HOME_CONTENT_UPDATED}`
    : `آخر مراجعة: ${HOME_CONTENT_UPDATED}`;

  return (
    <section
      id="home-faq"
      className="eteform-section eteform-section--muted eteform-home-faq"
      aria-labelledby="home-faq-heading"
    >
      <div className="eteform-section-inner">
        <header className="eteform-home-faq-head">
          <h2 id="home-faq-heading" className="eteform-h2">
            {c.faqTitle}
          </h2>
          {c.faqLead ? (
            <p className="eteform-home-faq-lead">
              {linkifyMarkdownAndPaths(c.faqLead, locale)}
            </p>
          ) : null}
          <p className="eteform-home-faq-reviewed">{reviewedLabel}</p>
        </header>

        <div className="eteform-home-faq-list">
          {faqs.map((faq, index) => (
            <details
              key={faq.question}
              className="eteform-home-faq-item"
              open={index === 0}
            >
              <summary>
                <h3 className="eteform-home-faq-q">{faq.question}</h3>
              </summary>
              <div className="eteform-home-faq-body">
                <p className="eteform-home-faq-a">
                  {linkifyMarkdownAndPaths(faq.answer, locale)}
                </p>
              </div>
            </details>
          ))}
        </div>

        <div className="eteform-home-faq-cta">
          {getHomeFinalCopy(locale).faqButtons.map((b) => (
            <Link key={b.href} href={L(b.href)} className="btn btn-outline-gold">
              {b.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
