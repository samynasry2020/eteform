import Image from "next/image";
import { Fragment, type ReactNode } from "react";
import Link from "next/link";
import type { SiteLocale } from "@/lib/locale";
import { withLocalePrefix } from "@/lib/locale";
import { normalizePaymentBrandProse } from "@/lib/brand-prose";
import {
  linkifyInternalPaths,
  linkifyMarkdownAndPaths,
} from "@/lib/linkify-internal-paths";
import { whatsappHref } from "@/lib/site";
import { splitIntoParagraphs } from "@/lib/split-paragraphs";
import { versionedAsset } from "@/lib/asset-version";

export { linkifyInternalPaths };

function linkifyPlain(
  text: string,
  locale: SiteLocale,
  markdownLinks: boolean,
) {
  return markdownLinks
    ? linkifyMarkdownAndPaths(text, locale)
    : linkifyInternalPaths(text, locale);
}

/**
 * SEO package 2026-11-12 item 6: `**bold**` in stored copy renders as
 * <strong> instead of showing raw asterisks; stray `**` are dropped.
 */
function linkifyProse(
  text: string,
  locale: SiteLocale,
  markdownLinks: boolean,
) {
  if (!text.includes("**")) return linkifyPlain(text, locale, markdownLinks);
  const parts = text.split(/\*\*([^*\n]+?)\*\*/);
  return parts.map((part, i) => {
    const clean = part.split("**").join("");
    if (!clean) return null;
    return i % 2 === 1 ? (
      <strong key={`b-${i}`}>{linkifyPlain(clean, locale, markdownLinks)}</strong>
    ) : (
      <span key={`t-${i}`}>{linkifyPlain(clean, locale, markdownLinks)}</span>
    );
  });
}

/** FAQ answers with `[label](https://…)`: inline external link (class link-inline, new tab); rest as prose. */
function linkifyExtInline(text: string, locale: SiteLocale) {
  const parts = text.split(/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/);
  const out: ReactNode[] = [];
  for (let i = 0; i < parts.length; i += 3) {
    if (parts[i]) out.push(<Fragment key={`x-${i}`}>{linkifyProse(parts[i], locale, false)}</Fragment>);
    if (i + 2 < parts.length) {
      out.push(
        <a key={`e-${i}`} className="link-inline" href={parts[i + 2]} rel="noopener noreferrer" target="_blank">
          {parts[i + 1]}
        </a>,
      );
    }
  }
  return out;
}

/** Inline prose with internal `/path` tokens turned into named links. */
export function ProseText({
  children,
  locale = "ar",
  /** Opt-in: also render `[label](/path)` (default keeps bare-path linkify only). */
  markdownLinks = false,
}: {
  children: string;
  locale?: SiteLocale;
  markdownLinks?: boolean;
}) {
  return (
    <>
      {linkifyProse(
        normalizePaymentBrandProse(children),
        locale,
        markdownLinks,
      )}
    </>
  );
}

export type ContentSection = {
  title: string;
  body?: string;
  bullets?: string[];
  /** Exact paragraphs (rendered as-is instead of re-splitting `body`). */
  paragraphs?: string[];
  /** Exact paragraphs rendered after `bullets`. */
  paragraphsAfter?: string[];
  image?: { src: string; alt: string };
  /** Optional anchor id on the rendered block (service pages). */
  id?: string;
  /** Optional H3 subsections rendered after body/bullets (service pages). */
  subsections?: Array<{ title: string; body: string }>;
};

const HERO_MEDIA_SIZES = "(max-width: 900px) 100vw, 520px";

export function ContentHero({
  eyebrow,
  title,
  lead,
  image,
  locale = "ar",
  markdownLinks = false,
}: {
  eyebrow?: string;
  title: string;
  lead: string;
  /** Optional responsive side image — pages without imagery stay text-only. */
  image?: { src: string; alt: string };
  locale?: SiteLocale;
  /** Opt-in: also render `[label](/path)` in the lead. */
  markdownLinks?: boolean;
}) {
  return (
    <header className="eteform-page-hero">
      <div
        className={
          image
            ? "eteform-page-hero-inner eteform-page-hero--with-media"
            : "eteform-page-hero-inner"
        }
      >
        <div className="eteform-page-hero-copy">
          {eyebrow ? <p className="eteform-page-kicker">{eyebrow}</p> : null}
          <h1 className="eteform-page-title mt-3">{title}</h1>
          <div className="eteform-page-lead mt-4 space-y-3">
            {lead.split(/\n\n+/).map((para, i) => (
              <p key={i} className="leading-8">
                {linkifyProse(para, locale, markdownLinks)}
              </p>
            ))}
          </div>
        </div>
        {image ? (
          <div className="eteform-page-hero-media">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes={HERO_MEDIA_SIZES}
              quality={82}
              className="object-cover"
              priority
              fetchPriority="high"
            />
          </div>
        ) : null}
      </div>
    </header>
  );
}

export function ContentSections({
  sections,
  locale = "ar",
}: {
  sections: ContentSection[];
  locale?: SiteLocale;
}) {
  return (
    <div className="mt-12 space-y-10">
      {sections.map((section) => (
        <section key={section.title} className="eteform-prose-block">
          <h2 className="text-xl font-bold text-[var(--eteform-heading)] md:text-2xl">
            {section.title}
          </h2>
          {section.image ? (
            <figure className="eteform-home-section-visual mt-4 max-w-3xl">
              <Image
                src={versionedAsset(section.image.src)}
                alt={section.image.alt}
                width={1600}
                height={1000}
                className="eteform-home-section-visual-img"
                sizes="(max-width: 960px) 100vw, 720px"
              />
            </figure>
          ) : null}
          {section.body
            ? splitIntoParagraphs(section.body).map((para, i) => (
                <p
                  key={i}
                  className="mt-3 max-w-3xl leading-8 text-[var(--eteform-muted)]"
                >
                  {linkifyInternalPaths(para, locale)}
                </p>
              ))
            : null}
          {section.bullets?.length ? (
            <ul className="mt-4 max-w-3xl space-y-2 text-[var(--eteform-muted)]">
              {section.bullets.map((item) => (
                <li key={item} className="flex gap-2 leading-7">
                  <span className="shrink-0 text-[var(--eteform-gold)]">✓</span>
                  <span>{linkifyInternalPaths(item, locale)}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}
    </div>
  );
}

export function ContentCta({
  primaryHref = "/order",
  primaryLabel,
  secondaryHref = "/contact",
  secondaryLabel,
  locale = "ar",
  /** Put free WhatsApp consultation as the gold primary CTA (lead-gen pages). */
  whatsappPrimary = false,
  /** Path/src for WhatsApp attribution (e.g. /stripe-path). */
  whatsappSrc,
  /** Prefill WhatsApp body (qualified-lead prompts, etc.). */
  whatsappMessage,
  whatsappLabel,
}: {
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  locale?: SiteLocale;
  whatsappPrimary?: boolean;
  whatsappSrc?: string;
  whatsappMessage?: string;
  whatsappLabel?: string;
}) {
  const isEn = locale === "en";
  const waLabel =
    whatsappLabel ||
    (isEn ? "Free WhatsApp consultation" : "استشارة مجانية واتساب");
  const resolvedPrimary =
    primaryLabel || (isEn ? "Start formation" : "ابدأ التأسيس");
  const resolvedSecondary =
    secondaryLabel ||
    (secondaryHref === "/packages" || secondaryHref.startsWith("/packages")
      ? isEn
        ? "See packages"
        : "عرض الباقات"
      : isEn
        ? "Contact us"
        : "تواصل معنا");
  const waHref = whatsappHref(whatsappMessage, locale, whatsappSrc);
  return (
    <div className="mt-12 flex flex-wrap gap-3 border-t border-[var(--eteform-border)] pt-10">
      {whatsappPrimary ? (
        <a
          href={waHref}
          className="btn btn-gold"
          target="_blank"
          rel="noreferrer"
        >
          {waLabel}
        </a>
      ) : (
        <Link
          href={withLocalePrefix(primaryHref, locale)}
          className="btn btn-gold"
        >
          {resolvedPrimary}
        </Link>
      )}
      <Link
        href={withLocalePrefix(
          whatsappPrimary ? primaryHref : secondaryHref,
          locale,
        )}
        className="btn btn-outline-gold"
      >
        {whatsappPrimary ? resolvedPrimary : resolvedSecondary}
      </Link>
      {!whatsappPrimary ? (
        <a
          href={waHref}
          className="btn btn-outline-gold"
          target="_blank"
          rel="noreferrer"
        >
          {whatsappLabel || (isEn ? "WhatsApp" : "واتساب")}
        </a>
      ) : (
        <Link
          href={withLocalePrefix(secondaryHref, locale)}
          className="btn btn-outline-gold"
        >
          {resolvedSecondary}
        </Link>
      )}
    </div>
  );
}

export function PageFaqs({
  title,
  items,
  locale = "ar",
  markdownLinks = false,
  collapsible = false,
  id,
}: {
  title: string;
  items?: Array<{ id: string; question: string; answer: string; md?: boolean | "ext-inline" }> | null;
  locale?: SiteLocale;
  /** Opt-in: also render `[label](/path)` in answers (per item via `md: true`). */
  markdownLinks?: boolean;
  /** Country pages keep answers in the HTML and collapse the block. */
  collapsible?: boolean;
  id?: string;
}) {
  if (!items?.length) return null;
  const isEn = locale === "en";
  const heading = (
    <h2 className="text-2xl font-extrabold text-[var(--eteform-heading)]">
      {title}
    </h2>
  );
  const body = (
    <>
      <div className={`eteform-faq-list ${collapsible ? "mt-4" : "mt-6"}`}>
        {items.map((faq) => (
          <article key={faq.id} className="eteform-faq-item">
            <h3 className="eteform-faq-q">{faq.question}</h3>
            {(faq.md === "ext-inline" ? [faq.answer] : splitIntoParagraphs(faq.answer)).map((para, i) => (
              <p key={i} className="eteform-faq-a">
                {faq.md === "ext-inline"
                  ? linkifyExtInline(para, locale)
                  : linkifyProse(para, locale, markdownLinks || faq.md === true)}
              </p>
            ))}
          </article>
        ))}
      </div>
      <p className="mt-6 text-sm text-[var(--eteform-muted)]">
        {isEn ? (
          <>
            More in{" "}
            <Link
              href={withLocalePrefix("/faq", locale)}
              className="link-inline"
            >
              FAQ
            </Link>
            .
          </>
        ) : (
          <>
            المزيد في{" "}
            <Link
              href={withLocalePrefix("/faq", locale)}
              className="link-inline"
            >
              الأسئلة الشائعة
            </Link>
            .
          </>
        )}
      </p>
    </>
  );
  if (collapsible) {
    return (
      <details id={id} className="mt-16">
        <summary className="cursor-pointer">{heading}</summary>
        {body}
      </details>
    );
  }
  return (
    <section id={id} className="mt-16">
      {heading}
      {body}
    </section>
  );
}

/**
 * Short related links under service, activity, and country pages.
 * The formation process itself stays on /uk-company-formation.
 */
export function RemoteUkFormationProse({
  locale = "ar",
  contextTitle,
}: {
  locale?: SiteLocale;
  /** Optional H2 override for page-specific framing */
  contextTitle?: string;
}) {
  const isEn = locale === "en";

  return (
    <section className="mt-12 max-w-3xl">
      {contextTitle ? (
        <h2 className="text-xl font-bold text-[var(--eteform-heading)] md:text-2xl">
          {contextTitle}
        </h2>
      ) : null}
      <p className="mt-4 text-sm leading-7 text-[var(--eteform-muted)]">
        {isEn ? (
          <>
            See also the{" "}
            <Link href={withLocalePrefix("/", locale)} className="link-inline">
              homepage — start formation
            </Link>
            ,{" "}
            <Link
              href={withLocalePrefix("/uk-company-formation", locale)}
              className="link-inline"
            >
              Companies House registration steps
            </Link>
            ,{" "}
            <Link
              href={withLocalePrefix("/uk-company-formation-cost", locale)}
              className="link-inline"
            >
              2026 cost breakdown
            </Link>
            ,{" "}
            <Link
              href={withLocalePrefix("/packages", locale)}
              className="link-inline"
            >
              packages
            </Link>
            , and{" "}
            <Link
              href={withLocalePrefix("/egypt", locale)}
              className="link-inline"
            >
              From Egypt
            </Link>
            .
          </>
        ) : (
          <>
            راجع أيضاً{" "}
            <Link href={withLocalePrefix("/", locale)} className="link-inline">
              الرئيسية — ابدأ التأسيس
            </Link>
            ،{" "}
            <Link
              href={withLocalePrefix("/uk-company-formation", locale)}
              className="link-inline"
            >
              خطوات التسجيل لدى Companies House
            </Link>
            ،{" "}
            <Link
              href={withLocalePrefix("/uk-company-formation-cost", locale)}
              className="link-inline"
            >
              تفصيل التكلفة 2026
            </Link>
            ،{" "}
            <Link
              href={withLocalePrefix("/packages", locale)}
              className="link-inline"
            >
              الباقات
            </Link>
            ، و
            <Link
              href={withLocalePrefix("/egypt", locale)}
              className="link-inline"
            >
              من مصر
            </Link>
            .
          </>
        )}
      </p>
    </section>
  );
}
