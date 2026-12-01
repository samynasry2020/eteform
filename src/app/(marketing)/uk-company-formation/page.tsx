import "@/styles/pages/uk-company-formation.css";
import type { Metadata } from "next";
import { UkCompanyFormationPage } from "@/components/marketing/uk-company-formation-page";
import { getRequestLocale } from "@/lib/i18n";
import { brandMedia } from "@/lib/page-media";
import { pageSocialMeta } from "@/lib/seo";
import {
  UK_COMPANY_FORMATION_PATH,
  getUkCompanyFormationLanding,
} from "@/lib/uk-company-formation-landing";
import { packageTierAnchorId } from "@/lib/company-formation-nav";
import { getPackages } from "@/server/services/catalog";

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const PATH = UK_COMPANY_FORMATION_PATH;

const TIER_ORDER = ["uk-starter", "uk-founder", "uk-business", "uk-premium"] as const;

export async function generateMetadata({
  searchParams,
}: PageProps): Promise<Metadata> {
  const locale = await getRequestLocale(searchParams);
  const c = getUkCompanyFormationLanding(locale);
  return {
    title: { absolute: c.seoTitle },
    description: c.seoDescription,
    keywords: c.keywords,
    ...pageSocialMeta({
      title: c.seoTitle,
      description: c.seoDescription,
      url: PATH,
      locale,
      image: brandMedia.ukFormation.og,
      exactDescription: true,
    }),
  };
}

export default async function UkCompanyFormationRoute({
  searchParams,
}: PageProps) {
  const locale = await getRequestLocale(searchParams);
  const packages = await getPackages(locale);
  const ordered = TIER_ORDER.map((slug) => packages.find((p) => p.slug === slug)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p),
  );

  const packageCards = ordered.map((p) => {
    const anchor = packageTierAnchorId(p.slug);
    return {
      slug: p.slug,
      name: p.name,
      description: p.description || "",
      priceLabel: p.priceLabel,
      href: anchor ? `/packages#${anchor}` : "/packages",
    };
  });

  return <UkCompanyFormationPage locale={locale} packages={packageCards} />;
}
