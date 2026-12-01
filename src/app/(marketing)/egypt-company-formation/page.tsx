import "@/styles/pages/egypt-company-formation.css";
import type { Metadata } from "next";
import { EgyptCompanyFormationPage } from "@/components/marketing/egypt-company-formation-page";
import { getRequestLocale } from "@/lib/i18n";
import {
  EGYPT_COMPANY_FORMATION_PATH,
  getEgyptCompanyFormationContent,
} from "@/lib/egypt-company-formation";
import { ensureMetaDescription, pageSocialMeta } from "@/lib/seo";

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({
  searchParams,
}: PageProps): Promise<Metadata> {
  const locale = await getRequestLocale(searchParams);
  const c = getEgyptCompanyFormationContent(locale);
  const description = ensureMetaDescription(c.seoDescription, locale);
  return {
    title: { absolute: c.seoTitle },
    description,
    keywords: c.keywords,
    ...pageSocialMeta({
      title: c.seoTitle,
      description,
      url: EGYPT_COMPANY_FORMATION_PATH,
      locale,
    }),
  };
}

export default async function EgyptCompanyFormationRoute({
  searchParams,
}: PageProps) {
  const locale = await getRequestLocale(searchParams);
  return <EgyptCompanyFormationPage locale={locale} />;
}
