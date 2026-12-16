/**
 * One-hop destinations for URLs Search Console still reports as 404.
 * Keys are lowercase pathnames without a trailing slash.
 * Destinations are live canonical paths (middleware adds the locale prefix
 * only when the destination itself is not already locale-specific).
 */
export const GSC_INDEXING_REDIRECTS: Record<string, string> = {
  "/activity": "/packages",
  "/en/activity": "/en/packages",
  "/offer": "/packages",
  "/en/offer": "/en/packages",
  "/service": "/services/uk",
  "/en/service": "/en/services/uk",
  "/acquisition": "/ready-made-companies",
  "/en/acquisition": "/en/ready-made-companies",
  "/acquisition/india": "/ready-made-companies",
  "/en/acquisition/india": "/en/ready-made-companies",
  "/en/ready-companies": "/en/ready-made-companies",
  "/ready-companies": "/ready-made-companies",

  "/packages/founder": "/packages",
  "/packages/uk-founder": "/packages",
  "/packages/premium": "/packages",
  "/en/packages/founder": "/en/packages",
  "/en/packages/uk-founder": "/en/packages",
  "/en/packages/premium": "/en/packages",
  "/store/uk-founder": "/packages",

  "/glossary/ltd": "/glossary/uk-ltd",
  "/en/glossary/ltd": "/en/glossary/uk-ltd",
  "/guide/psc": "/glossary/psc",

  "/about/careers": "/jobs",
  "/company/careers": "/jobs",
  "/en/about/careers": "/en/jobs",

  "/from/egypt": "/egypt",
  "/from/eg": "/egypt",
  "/from/saudi": "/saudi",
  "/from/ksa": "/saudi",
  "/from/saudi-arabia": "/saudi",
  "/from/india": "/india",
  "/from/china": "/countries",
  "/from/vietnam": "/countries",
  "/from/south-korea": "/countries",
  "/from/thailand": "/countries",
  "/from/egypt/uk-company-formation": "/egypt",
  "/from/saudi-arabia/uk-company-formation": "/saudi",
  "/egypt-uk-company-formation": "/egypt",
  "/service/uk-company-formation-egypt": "/egypt",

  "/uk-company-formation-for-non-residents": "/uk-company-formation",
  "/uk-ltd-formation.php": "/uk-company-formation",
  "/guide/tasis-sharika-britania-online": "/uk-company-formation",
  "/guide/uk-company-formation-requirements": "/uk-company-formation",
  "/guide/uk-company-formation-prices-2026": "/uk-company-formation-cost",

  "/service/phone-answering": "/service/phone-answering-silver",
  "/en/service/phone-answering": "/en/service/phone-answering-silver",
  "/en/service/payroll-registration": "/en/service/paye-setup",
  "/service/uk-business": "/packages",

  "/en/uk-company-dropshipping": "/en/guide/uk-company-dropshipping-guide-2026",
  "/en/guide/uk-vs-dubai": "/en/uk-vs-dubai",

  "/guide/uk-bank-account-from-abroad-2026": "/guide/uk-personal-bank-account-for-arabs-2026",
  "/guide/wise-revolut-business-account-uk": "/guide/open-wise-revolut-business-uk-guide-2026",
  "/en/guide/wise-revolut-business-account-uk": "/en/guide/wise-vs-revolut-for-uk-business-2026",
  "/en/guide/types-of-uk-business-bank-accounts-for-arabs-2026": "/en/business-banking",

  "/guide/uk-expansion-visa-arab-companies": "/guide/uk-expansion-worker-visa-guide-2026-2",
  "/en/guide/uk-expansion-visa-arab-companies-en": "/en/guide/uk-expansion-worker-visa-guide-2026",
  "/guide/uk-expansion-worker-visa-guide-for-arab-companies-2026":
    "/guide/uk-expansion-worker-visa-guide-2026-2",
  "/guide/global-talent-visa-uk-arabs": "/guide/global-talent-visa-uk-guide-for-tech-founders-2026",
  "/en/guide/global-talent-visa-uk-arabs": "/en/guide/uk-global-talent-visa-guide-2026",
  "/en/guide/innovator-founder-visa-uk-2026": "/guide/innovator-founder-visa-uk-guide-2026",

  "/en/guide/london-registered-office-uk-ltd-2026": "/en/guide/london-registered-office-benefits-2026",
  "/guide/london-registered-office-uk-ltd-2026":
    "/guide/london-registered-office-benefits-arab-founders-2026",
  "/en/guide/registered-office-london-address": "/en/service/registered-office",
  "/en/guide/registered-office-london-importance": "/en/service/registered-office",
  "/guide/virtual-office-vs-registered-office-uk": "/service/registered-office",

  "/guide/understanding-memorandum-articles-uk":
    "/guide/understanding-uk-memorandum-and-articles-2026",
  "/en/guide/estonia-e-residency": "/en/guide/uk-ltd-vs-ireland-estonia",
  "/en/guide/ecommerce-payment-gateway-uk": "/guide/best-uk-payment-gateways-guide-2026",
  "/guide/ltd-vs-sole-trader-arabs": "/guide/uk-ltd-vs-sole-trader-for-arab-freelancers-2026",
  "/guide/uk-ltd-for-freelancers-arabs": "/uk-ltd-for-arabs",
  "/guide/can-i-run-multiple-businesses-under-one-limited-company":
    "/en/guide/uk-holding-company-guide-2026",
  "/en/guide/can-i-run-multiple-businesses-under-one-limited-company":
    "/en/guide/uk-holding-company-guide-2026",
  "/en/guide/can-i-run-multiple-businesses-under-one-limited-company-":
    "/en/guide/uk-holding-company-guide-2026",

  "/guide/what-details-do-i-need-to-form-a-limited-company-limited-by-shares-":
    "/uk-company-formation",
  "/en/guide/what-details-do-i-need-to-form-a-limited-company-limited-by-shares-":
    "/en/uk-company-formation",
  "/guide/howto-set-up-a-freelance-marketing-consultant-business-in-the-uk-":
    "/activity/freelancers-consultants",
  "/guide/shares-and-shareholders-5-quick-company-formation-tips-": "/company-types",

  "/guide/uk-company-فرع-egypt": "/en/guide/uk-company-branch-egypt-process-2026",
  "/guide/amazon-fba-vat-uk-guide-en": "/en/guide/uk-vat-guide-for-non-residents-2026",
  "/guide/acsp-non-residents-uk-formation-2026": "/acsp",
  "/en/guide/acsp-non-residents-uk-formation-2026": "/en/acsp",
  "/en/guide/annual-compliance-checklist-uk": "/en/annual-compliance",
  "/en/guide/hiring-uk-employees-guide-2026": "/en/guide/uk-paye-and-hiring-guide-2026",

  "/guide/real-estate-uk-company-property": "/guide/uk-property-investment-company-guide-2026",
  "/en/guide/real-estate-uk-company-property": "/en/guide/uk-property-investment-company-guide-2026",
  "/guide/uk-company-documents-apostille": "/document-legalisation",
  "/en/guide/uk-company-documents-apostille": "/en/document-legalisation",
  "/guide/restaurant-food-business-uk": "/guide/uk-food-business-guide-for-arabs-2026",
  "/en/guide/restaurant-food-business-uk": "/en/guide/uk-food-business-guide-2026",
  "/guide/digital-marketing-agency-uk": "/guide/uk-digital-marketing-agency-guide-2026",
  "/en/guide/digital-marketing-agency-uk": "/en/guide/uk-digital-marketing-agency-2026",
  "/guide/uk-company-ecommerce-digital-pillar":
    "/guide/uk-company-formation-for-ecommerce-shopify-2026",
  "/en/guide/uk-company-ecommerce-digital-pillar": "/en/guide/uk-ecommerce-non-resident-guide-2026",
  "/en/guide/merchant-account-uk-ecommerce": "/en/guide/uk-merchant-accounts-overview-2026",
  "/guide/company-name-guidelines-uk": "/guide/uk-company-name-rules-arabs-2026",
  "/guide/vat-number-late-fees-penalties": "/en/guide/uk-vat-guide-for-non-residents-2026",
  "/en/guide/uk-company-vs-singapore-company-en": "/en/singapore",

  "/sitemaps/services.xml": "/sitemaps/catalog.xml",
  "/sitemaps/activities.xml": "/sitemaps/catalog.xml",
  "/activity/sitemap_index.xml": "/sitemap.xml",
  "/from/sitemap_index.xml": "/sitemap.xml",

  "/details/images/favicon.ico": "/favicon.ico",
  "/images/favicon.ico": "/favicon.ico",
  "/images/favicon-196x196.png": "/favicon.ico",
  "/img/favicon.ico": "/favicon.ico",
  "/favicon.ico.png": "/favicon.ico",
};

const AMAZON_ACTIVITY = "/activity/amazon-ecommerce";

/** Resolve a crawler 404 path to a live URL, or null when it should stay 404. */
export function gscIndexingRedirectDest(pathname: string): string | null {
  let decoded = pathname;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    // keep raw
  }
  const key = (decoded.replace(/\/+$/, "") || "/").toLowerCase();
  const exact = GSC_INDEXING_REDIRECTS[key];
  if (exact) return exact;

  // Broken relative tel: links requested as /{page}/tel:+44...
  if (/(^|\/)tel:\+?\d[\d\s-]*$/.test(key)) {
    return key.startsWith("/en/") || key.startsWith("/en") ? "/en/contact" : "/contact";
  }

  if (key === "/null" || key.endsWith("/null")) {
    return key.startsWith("/en/") ? "/en" : "/";
  }

  // WordPress-style article feeds → the article (or its later redirect).
  const feed = key.match(/^(\/(?:en\/)?guide\/.+)\/feed$/);
  if (feed) return feed[1];

  // Truncated Amazon activity URLs from partial crawls / bad links.
  const activity = key.match(/^\/(en\/)?activity\/(a|am|ama|amaz|amazo|amazon|amazon-.+)$/);
  if (activity) {
    const slug = activity[2];
    if (slug !== "amazon-ecommerce" && AMAZON_ACTIVITY.endsWith(slug) === false) {
      if ("amazon-ecommerce".startsWith(slug) || slug.startsWith("amazon")) {
        return activity[1] ? "/en/activity/amazon-ecommerce" : AMAZON_ACTIVITY;
      }
    }
  }

  return null;
}
