import { pilotMetadata } from "@/lib/i18n-ui/metadata";
import { uiTranslateWhole } from "@/lib/i18n-ui/server";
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

async function generateMetadataPreUiLang({
  searchParams,
}: PageProps): Promise<Metadata> {
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  const title = isEn
    ? "UK Ltd operating add-ons | London address, VAT and PAYE"
    : "خدمات تشغيل لشركة UK Ltd | عنوان لندن وVAT وPAYE";
  const description = isEn
    ? "Operating add-ons for an existing UK Ltd: London registered address, VAT and PAYE. Annual CS01 timing lives on the compliance page; formation itself starts on the UK Ltd registration page."
    : "خدمات تشغيل لشركة UK Ltd قائمة: عنوان مسجّل لندن، VAT وPAYE. مواعيد CS01 في صفحة الامتثال السنوي؛ التأسيس نفسه يبدأ من صفحة تسجيل شركة Ltd.";
  return {
    title: { absolute: title },
    description,
    keywords: isEn
      ? [
          "UK Ltd add-on services",
          "London registered address",
          "VAT registration UK Ltd",
          "PAYE UK company",
          "CS01 confirmation statement",
        ]
      : [
          "خدمات شركة بريطانية",
          "عنوان مسجل لندن",
          "تسجيل VAT شركة UK",
          "PAYE شركة بريطانية",
          "CS01 التصريح السنوي",
        ],
    ...pageSocialMeta({
      title,
      description,
      url: "/services/uk",
      locale,
    }),
  };
}


const SERVICES_UK_LEAD_EN_PLAIN =
  "These are operating and compliance services for an existing or soon-to-be UK Ltd. To form the company itself, start on the UK Ltd registration page — packages from £450 plus identity verification (one director with a chip passport included in the package; £30 per additional person, £120 without a chip) and a separate £100 Companies House fee.";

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
          }),
        )}
      />
      <ContentHero
        eyebrow={shell?.services || (isEn ? "Add-on services" : "خدمات إضافية")}
        title={
          shell?.servicesTitle ||
          (isEn
            ? "London address, VAT and PAYE add-ons"
            : "عنوان لندن وVAT وPAYE كخدمات تشغيل")
        }
        lead={
          // UI languages: never let the short SHELL.servicesLead replace this
          // intro (it would drop the identity-fee condition). With an active
          // UI-language dictionary the whole sentence is translated as one
          // block (shared_ui.0709c98fc8); otherwise it stays EN.
          (shell && isEn ? uiTranslateWhole(SERVICES_UK_LEAD_EN_PLAIN) : null) ||
          (shell && !isEn ? shell.servicesLead : null) ||
          (isEn
            ? "These are operating and compliance services for an existing or soon-to-be UK Ltd. To form the company itself, start on the UK Ltd registration page — [packages](/packages) from £450 plus identity verification (one director with a chip passport included in the package; £30 per additional person, £120 without a chip) and a separate £100 Companies House fee."
            : "هذه خدمات تشغيل وامتثال لشركة UK Ltd قائمة أو قيد التأسيس. لتسجيل الشركة نفسها ابدأ من صفحة تسجيل شركة Ltd — [الباقات](/packages) من £450 مع تحقق الهوية (تحقق مدير واحد بجواز ذي شريحة مشمول في الباقة؛ £30 لكل شخص إضافي، و£120 للجواز بلا شريحة) ورسم Companies House £100 منفصل.")
        }
        locale={locale}
        markdownLinks
      />

      <div className="eteform-page-body">
        <p className="mt-4 max-w-3xl leading-8 text-[var(--eteform-muted)]">
          {isEn ? (
            <>
              Ready to incorporate? Go to{" "}
              <Link href="/en" className="link-gold underline">
                UK Ltd registration
              </Link>{" "}
              for the commercial filing path, then return here for address, tax and
              annual filings.
            </>
          ) : (
            <>
              جاهز للتسجيل؟ ابدأ من{" "}
              <Link href="/" className="link-gold underline">
                فتح شركة في بريطانيا
              </Link>{" "}
              لمسار التقديم التجاري، ثم عد إلى هنا للعنوان والضرائب والامتثال السنوي.
            </>
          )}
        </p>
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
          <Link href={isEn ? "/en" : L("/uk-company-formation")} className="btn btn-gold">
            {isEn ? "UK Ltd registration" : "تسجيل شركة Ltd"}
          </Link>
          <Link href={L("/order")} className="btn btn-outline-gold">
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

// Site UI languages (cookie, /en pages only): translated title/description/og/twitter
// for visitors with a UI language. Canonical/hreflang unchanged. See src/lib/i18n-ui/metadata.ts.
export async function generateMetadata(
  ...args: Parameters<typeof generateMetadataPreUiLang>
): Promise<Metadata> {
  return pilotMetadata(await generateMetadataPreUiLang(...args), "/services/uk");
}
