import "@/styles/pages/uzbekistan-company-formation.css";
import type { Metadata } from "next";
import { UzbekistanCompanyFormationPage } from "@/components/marketing/uzbekistan-company-formation-page";
import { getRequestLocale } from "@/lib/i18n";
import {
  UZBEKISTAN_COMPANY_FORMATION_PATH,
  getUzbekistanCompanyFormationContent,
} from "@/lib/uzbekistan-company-formation";
import { ensureMetaDescription, pageSocialMeta } from "@/lib/seo";

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({
  searchParams,
}: PageProps): Promise<Metadata> {
  const locale = await getRequestLocale(searchParams);
  const c = getUzbekistanCompanyFormationContent(locale);
  const description = ensureMetaDescription(c.seoDescription, locale);
  return {
    title: { absolute: c.seoTitle },
    description,
    keywords: c.keywords,
    ...pageSocialMeta({
      title: c.seoTitle,
      description,
      url: UZBEKISTAN_COMPANY_FORMATION_PATH,
      locale,
      image: "/uzbekistan/tashkent-skyline.webp",
    }),
  };
}

export default async function UzbekistanCompanyFormationRoute({
  searchParams,
}: PageProps) {
  const locale = await getRequestLocale(searchParams);
  return <UzbekistanCompanyFormationPage locale={locale} />;
}
