import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLdScript, serviceJsonLd } from "@/components/seo/json-ld";
import { ContentHero, ProseText } from "@/components/site/content-page";
import { getServicesContent } from "@/lib/content";
import { getRequestLocale, getUiLang, withLocalePrefix } from "@/lib/i18n";
import { getShellCopy } from "@/lib/ui-lang";
import { mediaForService } from "@/lib/page-media";
import { pageSocialMeta } from "@/lib/seo";
import { toServicePublicSlug } from "@/lib/services-detail";

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({
  searchParams,
}: PageProps): Promise<Metadata> {
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  const title = isEn
    ? "UK Ltd registration services | UK Ltd, VAT & London address"
    : "خدمات تأسيس الشركات في بريطانيا | UK Ltd وVAT وعنوان لندن";
  const description = isEn
    ? "UK Ltd registration services: Ltd, LLP, London registered address, VAT, PAYE, Corporation Tax, and Confirmation Statement. Packages from £450; Companies House fee £100 separate."
    : "خدمات تسجيل شركة Ltd: Ltd، LLP، عنوان مسجل لندن، VAT، PAYE، Corporation Tax، وConfirmation Statement. الباقات من £450؛ رسوم Companies House £100 منفصلة.";
  return {
    title,
    description,
    keywords: isEn
      ? [
          "UK Ltd registration services",
          "form a company in the UK",
          "London registered address",
          "VAT Registration",
          "Confirmation Statement",
          "UK Company Formation",
        ]
      : [
          "خدمات تأسيس شركات UK",
          "تسجيل شركة Ltd",
          "عنوان مسجل لندن",
          "VAT Registration",
          "Confirmation Statement",
          "UK Company Formation",
        ],
    ...pageSocialMeta({
      title: isEn
        ? "UK Ltd registration services | Eteform"
        : "خدمات تأسيس الشركات في بريطانيا | Eteform",
      description: isEn
        ? "From formation to annual compliance — clear GBP pricing and support in Arabic and English."
        : "من التأسيس إلى الامتثال السنوي — أسعار واضحة بالجنيه الإسترليني ودعم بالعربي والإنجليزي.",
      url: "/services/uk",
      locale,
    }),
  };
}

export default async function ServicesPage({ searchParams }: PageProps) {
  const locale = await getRequestLocale(searchParams);
  const shell = getShellCopy(await getUiLang());
  const servicesContent = getServicesContent(locale);
  const isEn = locale === "en";
  const L = (path: string) => withLocalePrefix(path, locale);

  return (
    <main className="eteform-page">
      <JsonLdScript
        data={servicesContent.map((s) =>
          serviceJsonLd({
            name: s.title,
            description: s.body.replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1"),
            url: L(`/service/${toServicePublicSlug(s.id)}`),
            price: s.price,
            priceCurrency: "GBP",
          }),
        )}
      />
      <ContentHero
        eyebrow={shell?.services || (isEn ? "Services" : "الخدمات")}
        title={
          shell?.servicesTitle ||
          (isEn
            ? "UK Ltd registration and compliance services"
            : "خدمات تأسيس وامتثال الشركات البريطانية")
        }
        lead={
          shell?.servicesLead ||
          (isEn
            ? "Ltd formation, London address, VAT, PAYE, and annual filings — priced in sterling, with support in Arabic and English."
            : "تأسيس Ltd، عنوان لندن، VAT، PAYE، والتصاريح السنوية — بأسعار بالجنيه، ودعم بالعربي والإنجليزي.")
        }
      />

      <div className="eteform-page-body">
        <div className="mt-4 grid gap-5 md:grid-cols-2">
          {servicesContent.map((service) => {
            const img = mediaForService(service.id, locale);
            return (
              <section
                key={service.id}
                id={service.id}
                className="eteform-service-tile eteform-service-tile--media"
              >
                <Link
                  href={L(`/service/${toServicePublicSlug(service.id)}`)}
                  className="eteform-service-tile-media"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={960}
                    height={540}
                    className="eteform-service-tile-img"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </Link>
                <div className="eteform-service-tile-content">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold text-[var(--eteform-muted)]">
                      {service.category}
                    </span>
                    {service.popular ? (
                      <span className="badge badge-popular">
                        {isEn ? "Most popular" : "الأكثر طلباً"}
                      </span>
                    ) : null}
                  </div>
                  <h2 className="mt-3 text-xl font-bold md:text-2xl">
                    {service.title}
                  </h2>
                  <p className="mt-3 leading-7 text-[var(--eteform-muted)]">
                    <ProseText
                      locale={locale}
                      markdownLinks={service.id === "formation"}
                    >
                      {service.body}
                    </ProseText>
                  </p>
                  <div className="mt-5 flex items-center justify-between gap-3">
                    <span className="font-bold text-[var(--eteform-text)]">
                      {service.price}
                    </span>
                    <Link
                      href={L(`/service/${toServicePublicSlug(service.id)}`)}
                      className="btn btn-gold px-3 py-2 text-sm"
                    >
                      {isEn ? "Details & order" : "التفاصيل والطلب"}
                    </Link>
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link href={L("/order")} className="btn btn-gold">
            {isEn ? "Start your order" : "ابدأ طلبك"}
          </Link>
          <Link href={L("/packages")} className="btn btn-outline-gold">
            {isEn ? "View packages" : "اطّلع على الباقات"}
          </Link>
          <Link href={L("/contact")} className="btn btn-outline-gold">
            {isEn ? "Contact us" : "تواصل معنا"}
          </Link>
        </div>
      </div>
    </main>
  );
}
