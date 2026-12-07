/**
 * Guide articles that exist in only one locale.
 * Keep shared by middleware (308) + guide page (hreflang).
 * Do NOT invent EN/AR twins in the sitemap for these slugs.
 *
 * Also used to pin redirect destinations so geo / ?language= cannot create
 * AR↔EN extra hops against the page locale guard.
 */
export const AR_ONLY_GUIDE_SLUGS = new Set([
  "kayf-tasis-sharika-britania-min-misr",
  "kayf-tasis-sharika-britania-min-al-saudia",
  "kayf-tasis-sharika-britania-min-al-imarat",
  "kayf-tasis-sharika-britania-min-qatar",
  "kayf-tasis-sharika-britania-min-al-kuwait",
  "kayf-tasis-sharika-britania-min-al-bahrain",
  "kayf-tasis-sharika-britania-min-oman",
  "15-common-mistakes-uk-company-formation-2026",
  "amazon-fba-uk-vat-guide-2026",
  "authenticate-uk-business-documents-2026",
  "benefits-uk-company-formation-arabs-2026",
  "best-uk-payment-gateways-guide-2026",
  "british-certificate-of-origin-2026",
  "buy-ready-uk-company-arabs-2026",
  "change-director-service-address-uk",
  "cheapest-company-formation-europe-2026",
  "common-uk-vat-mistakes-arab-founders-2026",
  "companies-house-2026",
  "companies-house-changes-acsp-identity-verification-2026",
  "confirmation-statement-cs01-arabic",
  "corporation-tax-uk-guide-for-arab-entrepreneurs-2026",
  "currencyfair-for-uk-companies-2026",
  "dividend-tax-uk-guide-for-arabs-2026",
  "form-uk-company-online-2026",
  "forming-uk-company-from-iraq-guide-2026",
  "forming-uk-company-from-lebanon-guide-2026",
  "forming-uk-company-from-maghreb-guide-2026",
  "from-riyadh-to-london-3-days-ecommerce-success-story-2026",
  "full-uk-sic-codes-list-for-arabs-2026",
  "global-talent-visa-uk-guide-for-tech-founders-2026",
  "hmrc-audit-guide-for-uk-companies-2026",
  "how-to-change-uk-company-name-2026-2",
  "how-to-change-uk-company-secretary-2026",
  "how-to-choose-uk-accountant-for-arab-companies-2026",
  "how-to-link-stripe-to-uk-company-egypt-gulf-2026",
  "innovator-founder-visa-uk-guide-2026",
  "london-registered-office-benefits-arab-founders-2026",
  "non-resident-director-management-guide-2026",
  "open-uk-bank-account-non-resident",
  "open-uk-branch-foreign-company-2026",
  "open-uk-ltd-company-guide-2026",
  "open-wise-revolut-business-uk-guide-2026",
  "selling-on-ebay-uk-as-arab-company-2026",
  "selling-on-etsy-as-arab-company-2026",
  "selling-on-marketplaces-via-uk-company-2026",
  "sharia-compliant-uk-company-guide-2026",
  "skilled-worker-visa-uk-guide-for-employers-2026",
  "start-cleaning-business-uk-2026",
  "stripe-and-paypal-for-uk-companies-2026",
  "stripe-egypt-2026",
  "tasis-sharika-britania-online",
  "types-of-uk-companies-ltd-llp-plc",
  "uae-trademarks-uk-company-2026",
  "uk-capital-allowances-guide-for-arabs-2026",
  "uk-cloud-accounting-services-guide-2026",
  "uk-company-branch-office-egypt-guide-2026",
  "uk-company-charges-registration-guide-2026",
  "uk-company-dropshipping-guide-for-arab-founders-2026",
  "uk-company-for-amazon-seller-guide-2026-2",
  "uk-company-for-palestine-and-jordan-guide-2026",
  "uk-company-for-syria-and-yemen-guide-2026",
  "uk-company-formation-2026-cost-documents-steps",
  "uk-company-formation-arab-world-guide-2026",
  "uk-company-formation-for-ecommerce-shopify-2026",
  "uk-company-formation-for-saas-software-2026",
  "uk-company-formation-morocco-jordan-guide-2026",
  "uk-company-name-rules-arabs-2026",
  "uk-company-re-registration-guide-2026",
  "uk-company-registration-checklist-arabs-2026",
  "uk-company-secretarial-services",
  "uk-company-types-arabs-2026",
  "uk-construction-tax-planning-cis-2026",
  "uk-consultancy-company-formation-guide-2026",
  "uk-digital-marketing-agency-guide-2026",
  "uk-dissolution-vs-liquidation-2026",
  "uk-education-company-guide-2026-2",
  "uk-expansion-worker-visa-guide-2026-2",
  "uk-fintech-company-formation-guide-2026",
  "uk-food-business-guide-for-arabs-2026",
  "uk-government-tenders-guide-for-arabs-2026",
  "uk-healthcare-company-guide-2026-2",
  "uk-holding-company-guide-for-arabs-2026",
  "uk-investment-opportunities-arabs-2026",
  "uk-logistics-company-guide-2026",
  "uk-ltd-100",
  "uk-ltd-allowable-expenses-contractors-2026",
  "uk-ltd-director-pay-yourself-guide-2026",
  "uk-ltd-vs-cyprus-company-for-arabs-2026",
  "uk-ltd-vs-estonia-e-residency-2026",
  "uk-ltd-vs-singapore-company-2026",
  "uk-ltd-vs-sole-trader-for-arab-freelancers-2026",
  "uk-ltd-vs-uae-free-zone-comparison-2026",
  "uk-ltd-vs-us-llc-for-arab-founders-2026",
  "uk-merchant-account-guide-2026",
  "uk-nominee-director-shareholder-privacy-2026",
  "uk-owner-managed-company-guide-2026",
  "uk-paye-and-employment-guide-for-arab-founders-2026",
  "uk-personal-bank-account-for-arabs-2026",
  "uk-professional-indemnity-insurance-guide-2026",
  "uk-real-estate-investment-via-ltd-guide-2026",
  "uk-self-assessment-tax-guide-arabs-2026",
  "uk-shareholders-agreement-guide-for-arabs-2026",
  "uk-startup-pitching-mistakes-arabs-2026",
  "uk-street-food-business-guide-arabs-2026",
  "uk-tax-guide-for-non-resident-arab-directors-2026",
  "uk-tax-planning-strategies-arabs-2026",
  "uk-trademark-registration-guide",
  "uk-travel-agency-formation-guide-for-arabs-2026",
  "uk-vat-reclaim-before-registration-2026",
  "uk-vat-registration-guide-for-arab-companies-2026",
  "uk-virtual-assistant-side-hustle-arabs-2026",
  "uk-women-business-networking-arabs-2026",
  "understanding-uk-memorandum-and-articles-2026",
  "vat-registration-uk-arabic",
  "what-is-uk-british-company-2026",
  "what-is-uk-confirmation-statement-cs01-guide-2026",
  "wise-business-guide-for-uk-companies-2026",
]);

export const EN_ONLY_GUIDE_SLUGS = new Set<string>([
  "15-common-uk-formation-mistakes-2026",
  "certificate-of-good-standing-guide-2026",
  "certified-uk-company-documents-guide-2026",
  "egyptian-vs-uk-travel-agency-comparison-2026",
  "forming-uk-travel-agency-company-complete-guide-2026",
  "from-riyadh-to-london-3-days-success-story",
  "how-to-change-uk-company-directors-2026",
  "how-to-change-uk-company-name-2026",
  "how-to-choose-uk-accountant-guide-2026",
  "how-to-close-uk-company-comprehensive-guide-2026",
  "how-to-file-cs01-guide-2026",
  "how-to-re-register-uk-company-type-2026",
  "how-to-valuate-uk-company-2026",
  "international-wire-transfers-guide-2026",
  "is-company-secretary-mandatory-uk-2026",
  "issuing-new-shares-uk-company-guide-2026",
  "london-registered-office-benefits-2026",
  "memorandum-and-articles-of-association-guide-2026",
  "new-uk-company-laws-kyc-acsp-2026",
  "notarizing-uk-company-documents-2026",
  "open-stripe-paypal-uk-ltd-2026",
  "raising-capital-uk-startup-guide-2026",
  "selling-your-uk-company-guide-2026",
  "top-uk-vat-mistakes-arab-founders-2026",
  "transferring-shares-in-uk-company-2026",
  "uk-audit-requirements-guide-2026",
  "uk-business-expenses-guide-2026",
  "uk-business-visa-guide-2026",
  "uk-company-branch-egypt-process-2026",
  "uk-company-compliance-deadlines-2026",
  "uk-company-dropshipping-guide-2026",
  "uk-company-ecommerce-shopify-guide-2026",
  "uk-company-financial-management-2026",
  "uk-company-for-amazon-seller-guide-2026",
  "uk-company-formation-morocco-jordan-2026",
  "uk-company-name-guidelines-2026",
  "uk-company-post-incorporation-checklist-2026",
  "uk-company-record-keeping-checklist-2026",
  "uk-company-registers-guide-2026",
  "uk-company-tax-for-non-resident-directors-2026",
  "uk-consulting-company-guide-2026",
  "uk-corporation-tax-guide-2026",
  "uk-digital-marketing-agency-2026",
  "uk-dividend-tax-guide-2026",
  "uk-ecommerce-non-resident-guide-2026",
  "uk-education-company-guide-2026",
  "uk-embassy-attestation-guide-2026",
  "uk-expansion-worker-visa-guide-2026",
  "uk-fintech-regulation-guide-2026",
  "uk-food-business-guide-2026",
  "uk-gdpr-compliance-guide-2026",
  "uk-global-talent-visa-guide-2026",
  "uk-healthcare-company-guide-2026",
  "uk-holding-company-guide-2026",
  "uk-intellectual-property-guide-2026",
  "uk-logistics-shipping-guide-2026",
  "uk-ltd-vs-sole-trader-arab-freelancers-2026",
  "uk-ltd-vs-uae-free-zone-2026",
  "uk-ltd-vs-us-llc-for-arab-founders-2026-en",
  "uk-merchant-accounts-overview-2026",
  "uk-paye-and-hiring-guide-2026",
  "uk-property-investment-company-guide-2026",
  "uk-saas-founders-guide-2026",
  "uk-sic-codes-selection-guide-2026",
  "uk-trademark-registration-guide-for-arabs-2026",
  "uk-vat-guide-for-non-residents-2026",
  "uk-vat-registration-threshold-guide-2026",
  "what-is-a-dormant-uk-company-2026",
  "wise-vs-revolut-for-uk-business-2026",
  "xero-vs-quickbooks-for-uk-company-2026",
]);

/**
 * Arabic-only guide whose English URL should land on an existing English
 * page instead of the Arabic article. No translated copy is invented.
 */
export function existingEnRouteForArOnlyGuide(slug: string): string | null {
  if (slug === "form-uk-company-online-2026") return "/uk-company-formation";
  return null;
}

export function isArOnlyGuideSlug(slug: string): boolean {
  return AR_ONLY_GUIDE_SLUGS.has(slug);
}

export function isEnOnlyGuideSlug(slug: string): boolean {
  return EN_ONLY_GUIDE_SLUGS.has(slug);
}

/**
 * When redirecting to a path, force EN/AR if the destination guide is
 * mono-locale. Non-guide destinations keep `wantEn`.
 */
export function wantEnForDestination(destPath: string, wantEn: boolean): boolean {
  const m = destPath.match(/^\/guide\/([^/]+)\/?$/);
  if (!m) return wantEn;
  let slug = m[1];
  try {
    slug = decodeURIComponent(slug);
  } catch {
    // keep raw
  }
  if (isArOnlyGuideSlug(slug)) return false;
  if (isEnOnlyGuideSlug(slug)) return true;
  return wantEn;
}
