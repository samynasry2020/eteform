/**
 * Near-duplicate /guide/* URLs → one canonical keeper (intent ownership).
 * Consumed by middleware (301) and sitemap / guide listing (exclude sources).
 *
 * Keepers:
 * - Formation process → /uk-company-formation
 * - Cost → /uk-company-formation-cost
 * - Packages → /packages
 * - Pan-Arab non-resident → /uk-ltd-for-arabs
 * - UAE GEO → /uae
 * - Banking overview → /business-banking (legacy /uk-banking 301s here)
 * - Wise/Revolut how-to → /guide/open-wise-revolut-business-uk-guide-2026
 * - Stripe path → /stripe-path
 * - ACSP explainer → /acsp
 * - UAE Free Zone vs UK Ltd → /uk-vs-dubai
 * - Trademark (AR/EN guides) → /uk-trademark-application
 * - VAT AR → /guide/uk-vat-registration-guide-for-arab-companies-2026
 */

/** Bare path (no locale prefix, no trailing slash) → destination bare path. */
export const GUIDE_CANNIBALIZATION_REDIRECTS: Readonly<Record<string, string>> =
  {
    // Existing legacy map (kept here so one source of truth)
    "/guide/uk-company-vs-cyprus-company": "/uk-company-formation",
    "/guide/uk-company-syria-yemen-en": "/uk-ltd-for-arabs",
    "/guide/uk-company-syria-yemen": "/uk-ltd-for-arabs",
    "/guide/uk-company-iraq-kurdistan": "/iraq",
    "/guide/uk-company-vs-estonia-e-residency-en":
      "/guide/uk-ltd-vs-estonia-e-residency-2026",
    "/guide/stripe-paypal-vat-invoicing-uk-en": "/stripe-path",
    "/guide/uk-limited-vs-llp-partnership-en": "/company-types",

    // Phase 1 money-page cannibalisation (2026-12-07)
    "/guide/types-of-uk-companies-ltd-llp-plc": "/company-types",
    "/guide/uk-company-types-arabs-2026": "/company-types",
    "/guide/buy-ready-uk-company-arabs-2026": "/ready-made-companies",
    "/guide/benefits-uk-company-formation-arabs-2026": "/uk-ltd-for-arabs",
    "/guide/uk-holding-company-guide-for-arabs-2026": "/uk-ltd-for-arabs",
    "/guide/uk-company-registration-checklist-arabs-2026": "/uk-company-formation",
    "/guide/15-common-mistakes-uk-company-formation-2026": "/uk-company-formation",
    // Formation head-term clones → money page
    "/guide/start-uk-limited-company-arabs-2026": "/uk-company-formation",
    "/guide/limited-company": "/uk-company-formation",
    "/guide/uk-company-formation-guide": "/uk-company-formation",
    "/guide/uk-company-formation-guide-2026": "/uk-company-formation",
    "/guide/uk-company-formation-arabs-complete-guide-2026":
      "/uk-company-formation",
    "/guide/form-uk-company-online-2026": "/uk-company-formation",
    "/guide/london-gold-eteform": "/packages",
    "/guide/why-uk-company-is-top-choice-for-gulf-entrepreneurs-2026":
      "/uk-ltd-for-arabs",
    "/guide/why-uk-company-formation-gulf-entrepreneurs-2026":
      "/uk-ltd-for-arabs",
    "/guide/uk-company-from-uae": "/uae",
    "/guide/uk-company-from-uae-saudi-2026": "/uae",

    // Cost / packages clones
    "/guide/uk-ltd-formation-cost": "/uk-company-formation-cost",
    "/guide/uk-company-cost-2026": "/uk-company-formation-cost",
    "/guide/uk-company-real-costs": "/uk-company-formation-cost",
    "/guide/uk-company-formation-prices-and-packages-2026": "/packages",
    "/guide/uk-company-formation-prices-and-packages-2026-2": "/packages",

    // Banking clones → money overview or Wise/Revolut how-to keeper
    "/guide/uk-bank-non-resident": "/business-banking",
    "/guide/uk-company-bank-account-setup-2026":
      "/guide/open-wise-revolut-business-uk-guide-2026",
    "/guide/opening-bank-accounts-uk-2026":
      "/guide/open-wise-revolut-business-uk-guide-2026",
    "/guide/open-uk-business-bank-account-from-abroad-2026":
      "/guide/open-wise-revolut-business-uk-guide-2026",
    "/guide/opening-uk-business-bank-account-from-abroad-2026":
      "/guide/open-wise-revolut-business-uk-guide-2026",
    "/guide/uk-business-banking-guide-2026":
      "/guide/open-wise-revolut-business-uk-guide-2026",
    "/guide/open-uk-bank-account-non-resident":
      "/guide/open-wise-revolut-business-uk-guide-2026",
    "/guide/wise-revolut-banking-non-residents":
      "/guide/open-wise-revolut-business-uk-guide-2026",

    // Formation / cost step-by-step clones still indexed as guides
    "/guide/open-uk-ltd-company-guide-2026": "/uk-company-formation",
    "/guide/uk-ltd-100": "/uk-company-formation-cost",
    "/guide/uk-company-formation-2026-cost-documents-steps":
      "/uk-company-formation-cost",

    // Stripe clones → Stripe money page
    "/guide/stripe-uk-ltd-non-residents": "/stripe-path",
    "/guide/how-to-link-stripe-to-uk-company-egypt-gulf-2026": "/stripe-path",
    "/guide/stripe-egypt-2026": "/stripe-path",
    "/guide/open-stripe-paypal-uk-ltd-2026": "/stripe-path",
    "/guide/how-to-use-stripe-with-uk-company-2026": "/stripe-path",

    // ACSP explainer clone → ACSP money page (Personal Code stays on /verify-identity)
    "/guide/acsp-identity-verification-eccta": "/acsp",
    "/guide/companies-house-changes-acsp-identity-verification-2026": "/acsp",
    "/guide/uk-ltd-vs-uae-free-zone-comparison-2026": "/uk-vs-dubai",
    "/guide/uk-ltd-vs-uae-free-zone-2026": "/uk-vs-dubai",

    // Trademark guides → money page
    "/guide/uk-trademark-registration-guide": "/uk-trademark-application",
    "/guide/uk-trademark-registration-guide-arabs": "/uk-trademark-application",
    "/guide/uk-trademark-registration-guide-2026": "/uk-trademark-application",
    "/guide/uk-trademark-registration-guide-for-arabs-2026":
      "/uk-trademark-application",
    "/guide/uk-trademark-registration-guide-for-arabs-2026-2":
      "/uk-trademark-application",
    "/guide/uk-trademark-registration-guide-for-arabs-2026-3":
      "/uk-trademark-application",

    // VAT AR clones (one hop to final keeper)
    "/guide/vat-eteform":
      "/guide/uk-vat-registration-guide-for-arab-companies-2026",
    "/guide/uk-vat-registration-guide-2026":
      "/guide/uk-vat-registration-guide-for-arab-companies-2026",

    // Bare retired / dated-folder aliases (no YYYY/MM/DD) → same keepers
    "/guide/open-stripe-paypal-uk-company": "/stripe-path",
    "/guide/uk-company-etsy-seller-guide":
      "/guide/selling-on-etsy-as-arab-company-2026",
    "/guide/uk-company-vs-estonia-e-residency":
      "/guide/uk-ltd-vs-estonia-e-residency-2026",
    "/guide/acsp-kyc-companies-house-changes":
      "/acsp",
    "/guide/uk-company-vs-singapore-company":
      "/guide/uk-ltd-vs-singapore-company-2026",
    "/guide/uk-company-vs-us-llc": "/guide/uk-ltd-vs-us-llc-for-arab-founders-2026",
    "/guide/vat-refund-process-uk": "/guide/uk-vat-reclaim-before-registration-2026",
    "/guide/uk-company-dropshipping": "/guide/uk-company-dropshipping-guide-2026",
    "/guide/corporation-tax-payment-plan-2026": "/guide/uk-corporation-tax-guide-2026",
    "/guide/logistics-shipping-company-uk":
      "/guide/uk-logistics-shipping-guide-2026",
    "/guide/professional-indemnity-insurance-uk":
      "/guide/uk-professional-indemnity-insurance-guide-2026",
    "/guide/uk-limited-vs-llp-partnership": "/company-types",
    "/guide/uk-sic-codes-guide-2026":
      "/guide/uk-sic-codes-selection-guide-2026",
    "/guide/skilled-worker-visa-uk-hire":
      "/guide/uk-paye-and-employment-guide-for-arab-founders-2026",
    "/guide/paye-first-uk-employee-uae":
      "/guide/uk-paye-and-employment-guide-for-arab-founders-2026",
    "/guide/transferwise-borderless-account-uk":
      "/guide/open-wise-revolut-business-uk-guide-2026",
    "/guide/cs01-accounts-deadlines-penalties": "/guide/how-to-file-cs01-guide-2026",
    "/guide/ebay-uk-selling-guide-arabs":
      "/guide/uk-company-for-amazon-seller-guide-2026",
    // Head-term merge 25 Nov 2026: the Maghreb guide 301s to /algeria, so point straight there.
    "/guide/uk-company-lybia-algeria-tunisia": "/algeria",
    "/guide/uk-company-palestine-jordan":
      "/guide/uk-company-formation-morocco-jordan-2026",
    "/guide/when-to-register-vat-uk":
      "/guide/uk-vat-registration-threshold-guide-2026",
    "/guide/uk-holding-company-guide-for-arab-investors-2026": "/uk-ltd-for-arabs",
    "/guide/uk-travel-company-branch-egypt-vs-local": "/egypt",
    "/guide/ecommerce-riyadh-3-days-case-study":
      "/guide/from-riyadh-to-london-3-days-success-story",
    "/guide/dissolve-strike-off-company-uk":
      "/guide/uk-dissolution-vs-liquidation-2026",
    "/guide/annual-uk-company-compliance-deadlines-2026":
      "/guide/uk-company-compliance-deadlines-2026",
    "/guide/same-day-incorporation-guide": "/service/same-day",
    "/guide/sic-codes-complete-guide-uk":
      "/guide/uk-sic-codes-selection-guide-2026",
    "/guide/uk-company-amazon-seller-account":
      "/guide/uk-company-for-amazon-seller-guide-2026",
    "/guide/uk-holding-company-arabs": "/uk-ltd-for-arabs",
    "/guide/vat-registration-mistakes-arabs":
      "/guide/uk-vat-registration-guide-for-arab-companies-2026",
    "/guide/uk-company-branch-egypt": "/guide/uk-company-branch-egypt-process-2026",
    "/guide/uk-company-ecommerce-shopify": "/activity/shopify-stores",
    "/guide/uk-company-from-uae-saudi": "/uae",
    "/guide/uk-same-day-incorporation-guide-2026": "/service/same-day",
    "/guide/uk-company-choosing-accountant":
      "/guide/how-to-choose-uk-accountant-guide-2026",
    "/guide/uk-company-non-resident-tax": "/uk-ltd-for-arabs",
    "/guide/amazon-fba-vat-uk-guide":
      "/guide/uk-company-for-amazon-seller-guide-2026-2",
    "/guide/currencyfair-uk-business-account":
      "/guide/currencyfair-for-uk-companies-2026",
    "/guide/dividend-tax-uk-2026":
      "/guide/uk-ltd-director-pay-yourself-guide-2026",
    "/guide/hmrc-compliance-check-arabs":
      "/guide/hmrc-audit-guide-for-uk-companies-2026",
    "/guide/how-to-change-uk-company-name-guide-2026":
      "/guide/how-to-change-uk-company-name-2026",

    // Arabic opaque WP slugs (percent-encoded post_name, decoded pathname)
    "/guide/تأسيس-شركة-في-بريطانيا-أونلاين-الدليل": "/uk-company-formation",
    "/guide/تكاليف-تأسيس-شركة-في-بريطانيا-2026-دليل-شا":
      "/uk-company-formation-cost",
    "/guide/أسرع-خدمة-تأسيس-شركة-بريطانية-للأجانب": "/uk-company-formation",
    "/guide/دليلك-الشامل-لتأسيس-شركة-ذات-مسؤولية-م": "/uk-company-formation",
    "/guide/تأسيس-شركة-uk-limited-هو-خطوة-مهمة-لأي-عربي-يرغب":
      "/uk-company-formation",
    "/guide/أي-شركة-تقدم-تأسيس-شركة-بريطانية-عنوان": "/uk-company-formation",
    "/guide/ا-فضل-وكيل-تا-سيس-شركات-بريطانية-مع-دعم": "/uk-company-formation",
    "/guide/حساب-بنكي-دولي-وايز-مقابل-البنوك-البري":
      "/guide/open-wise-revolut-business-uk-guide-2026",

    // USA / offshore public offer retired — fold into UK keepers
    "/guide/form-usa-company-non-residents-vs-uk-2026": "/uk-ltd-for-arabs",
    "/guide/uk-vs-usa-company-formation-arabs-2026":
      "/guide/uk-ltd-vs-us-llc-for-arab-founders-2026",
    "/guide/us-trademark-registration-guide-2026":
      "/uk-trademark-application",
    "/guide/offshore-company-formation-uk-alternative-arabs-2026":
      "/uk-company-formation",
    "/guide/offshore-company-formation-guide-2026": "/uk-company-formation",

    // Auto-generated WP slug → readable keeper
    "/guide/guide-mt6nep8i": "/ready-made-companies",

    // Stale £226 formation-price slug (pre-2026-09 ladder)
    "/guide/eteform-226-1060-gbp":
      "/guide/uk-cloud-accounting-services-guide-2026",

    // Duplicate / thin keepers (quality sweep 2026-09-18)
    "/guide/guide-mt9rorpd": "/guide/british-certificate-of-origin-2026",
    "/guide/director-s-loan-account":
      "/guide/uk-ltd-director-pay-yourself-guide-2026",
    "/guide/types-of-uk-companies": "/company-types",
    "/guide/is-company-secretary-mandatory-uk-2026-2":
      "/guide/is-company-secretary-mandatory-uk-2026",
    "/guide/uk-holding-company-guide-2026-2": "/uk-ltd-for-arabs",
    "/guide/how-to-dissolve-uk-company-guide-2026":
      "/guide/uk-dissolution-vs-liquidation-2026",
    "/guide/how-to-close-uk-company-comprehensive-guide-2026":
      "/guide/uk-dissolution-vs-liquidation-2026",
    "/guide/vat-registration-uk-arabic":
      "/guide/uk-vat-registration-guide-for-arab-companies-2026",
    "/guide/15-common-uk-formation-mistakes-2026": "/uk-company-formation",
    "/guide/uk-company-ecommerce-shopify-guide-2026":
      "/guide/uk-company-formation-for-ecommerce-shopify-2026",
    "/guide/uk-company-formation-from-egypt-guide-2026": "/egypt",
    // Missing WP/local body — GEO intent lives on /egypt (Ahrefs 404).
    "/guide/uk-ltd-formation-from-egypt-2026": "/egypt",
    "/guide/uk-company-formation-from-saudi-arabia-guide-2026": "/saudi",
    "/guide/egyptian-vs-uk-travel-agency-comparison-2026-2":
      "/en/guide/egyptian-vs-uk-travel-agency-comparison-2026",

    // Content merges (same intent → one keeper) 2026-09-18
    "/guide/eteform-2026":
      "/guide/uk-nominee-director-shareholder-privacy-2026",
    "/guide/change-uk-company-secretary-2026":
      "/guide/how-to-change-uk-company-secretary-2026",
    "/guide/كيف-تغير-أمين-السر-company-secretary-لشركتك-البريطان":
      "/guide/how-to-change-uk-company-secretary-2026",
    "/guide/uk-vat-registration-non-resident-company":
      "/guide/uk-vat-registration-guide-for-arab-companies-2026",
    "/guide/uk-ltd-vs-uk-llp-for-arabs-2026": "/company-types",
    "/guide/confirmation-statement-cs01-arabic":
      "/guide/what-is-uk-confirmation-statement-cs01-guide-2026",
    "/guide/international-2026": "/guide/uk-company-name-rules-arabs-2026",
    "/guide/uk-company-name-selection-guide-2026":
      "/guide/uk-company-name-rules-arabs-2026",
    "/guide/كيفية-تسجيل-اسم-شركة-في-بريطانيا-القوا":
      "/guide/uk-company-name-rules-arabs-2026",
    "/guide/uk-company-for-ecommerce-digital-services-2026":
      "/guide/uk-company-formation-for-ecommerce-shopify-2026",
    "/guide/uk-company-for-ecommerce-guide-2026":
      "/guide/uk-ecommerce-non-resident-guide-2026",
    "/guide/2026-eteform": "/guide/authenticate-uk-business-documents-2026",
    "/guide/uk-apostille-services-guide-2026":
      "/guide/authenticate-uk-business-documents-2026",
    "/guide/new-uk-company-laws-kyc-acsp-2026":
      "/acsp",
    "/guide/acsp-2026": "/acsp",

    // Old percent-encoded WP post_names (literal path segment)
    "/guide/%d9%83%d9%8a%d9%81-%d8%aa%d8%ba%d9%8a%d8%b1-%d8%a3%d9%85%d9%8a%d9%86-%d8%a7%d9%84%d8%b3%d8%b1-company-secretary-%d9%84%d8%b4%d8%b1%d9%83%d8%aa%d9%83-%d8%a7%d9%84%d8%a8%d8%b1%d9%8a%d8%b7%d8%a7%d9%86":
      "/guide/how-to-change-uk-company-secretary-2026",
    "/guide/%d9%83%d9%8a%d9%81%d9%8a%d8%a9-%d8%aa%d8%b3%d8%ac%d9%8a%d9%84-%d8%a7%d8%b3%d9%85-%d8%b4%d8%b1%d9%83%d8%a9-%d9%81%d9%8a-%d8%a8%d8%b1%d9%8a%d8%b7%d8%a7%d9%86%d9%8a%d8%a7-%d8%a7%d9%84%d9%82%d9%88%d8%a7":
      "/guide/uk-company-name-rules-arabs-2026",

    // Second merge pass
    "/guide/20-wenlock-road":
      "/guide/london-registered-office-benefits-arab-founders-2026",
    "/guide/virtual-vs-registered-office-uk-2026":
      "/guide/london-registered-office-benefits-arab-founders-2026",
    "/guide/psc-والـ-confirmation-statement-دليل-الامتثال-السنوي-للشركا":
      "/guide/what-is-uk-confirmation-statement-cs01-guide-2026",
    "/guide/psc-%d9%88%d8%a7%d9%84%d9%80-confirmation-statement-%d8%af%d9%84%d9%8a%d9%84-%d8%a7%d9%84%d8%a7%d9%85%d8%aa%d8%ab%d8%a7%d9%84-%d8%a7%d9%84%d8%b3%d9%86%d9%88%d9%8a-%d9%84%d9%84%d8%b4%d8%b1%d9%83%d8%a7":
      "/guide/what-is-uk-confirmation-statement-cs01-guide-2026",
    "/guide/uk-confirmation-statement-and-accounts-deadlines-2026":
      "/guide/what-is-uk-confirmation-statement-cs01-guide-2026",
    "/guide/uk-company-dissolution-guide-2026":
      "/guide/uk-dissolution-vs-liquidation-2026",
    "/guide/الفرق-بين-الحل-dissolution-والتصفية-liquidation-للشركات-ا":
      "/guide/uk-dissolution-vs-liquidation-2026",
    "/guide/%d8%a7%d9%84%d9%81%d8%b1%d9%82-%d8%a8%d9%8a%d9%86-%d8%a7%d9%84%d8%ad%d9%84-dissolution-%d9%88%d8%a7%d9%84%d8%aa%d8%b5%d9%81%d9%8a%d8%a9-liquidation-%d9%84%d9%84%d8%b4%d8%b1%d9%83%d8%a7%d8%aa-%d8%a7":
      "/guide/uk-dissolution-vs-liquidation-2026",
    "/guide/dividend-tax-uk-guide-for-arabs-2026":
      "/guide/uk-ltd-director-pay-yourself-guide-2026",
    "/guide/uk-holding-vs-operating-company-2026":
      "/guide/uk-holding-company-guide-2026",
    "/guide/international-trademark-registration-guide-2026":
      "/uk-trademark-application",
    "/guide/uk-psc-register-guide-2026": "/guide/how-to-file-cs01-guide-2026",

    // Third merge pass — same-language clones
    "/guide/uk-sic-codes-selection-guide-2026-2":
      "/guide/full-uk-sic-codes-list-for-arabs-2026",
    "/guide/uk-sic-codes-selection-guide-2026-3":
      "/guide/uk-sic-codes-selection-guide-2026",
    "/guide/uk-sic-codes-list-2026":
      "/guide/uk-sic-codes-selection-guide-2026",
    "/guide/how-to-update-uk-sic-code-2026":
      "/guide/uk-sic-codes-selection-guide-2026",
    "/guide/dropshipping-from-uk-guide-2026":
      "/guide/uk-company-dropshipping-guide-for-arab-founders-2026",
    "/guide/uk-company-for-dropshipping-guide-2026":
      "/guide/uk-company-dropshipping-guide-2026",
    "/guide/how-to-reclaim-uk-vat-2026":
      "/guide/uk-vat-reclaim-before-registration-2026",
    "/guide/uk-vat-services-small-large-businesses-2026":
      "/guide/uk-vat-registration-guide-for-arab-companies-2026",
    "/guide/uk-company-penalties-cs01-annual-accounts-2026":
      "/guide/what-is-uk-confirmation-statement-cs01-guide-2026",
    "/guide/uk-company-late-filing-penalties-2026":
      "/guide/uk-company-compliance-deadlines-2026",
    "/guide/wise-business-guide-for-uk-companies-2026":
      "/guide/open-wise-revolut-business-uk-guide-2026",
    "/guide/wise-vs-revolut-vs-tide-2026":
      "/guide/open-wise-revolut-business-uk-guide-2026",
    "/guide/wise-revolut-business-uk-opening-2026":
      "/guide/wise-vs-revolut-for-uk-business-2026",
    "/guide/income-tax-vs-corporation-tax-uk-2026":
      "/guide/corporation-tax-uk-guide-for-arab-entrepreneurs-2026",
    "/guide/hiring-employees-in-uk-guide-2026-2":
      "/guide/uk-paye-and-employment-guide-for-arab-founders-2026",
    "/guide/uk-ltd-vs-us-llc-tax-comparison-2026":
      "/guide/uk-ltd-vs-us-llc-for-arab-founders-2026",
    "/guide/paypal-for-uk-companies-guide-2026": "/stripe-path",

    // Fourth merge pass — same-language clones
    "/guide/uk-property-investment-via-ltd-guide-2026":
      "/guide/uk-real-estate-investment-via-ltd-guide-2026",
    "/guide/uk-saas-software-company-guide-2026":
      "/guide/uk-saas-founders-guide-2026",
    "/guide/uk-nominee-service-guide-2026":
      "/guide/uk-nominee-director-shareholder-privacy-2026",
    "/guide/uk-ltd-vs-dubai-license-2026": "/uk-vs-dubai",
    // British spelling of the retired slug was never published (404, 9 Nov 2026).
    // Closest live page in both locales: /uk-vs-dubai and /en/uk-vs-dubai.
    "/guide/uk-ltd-vs-dubai-licence-2026": "/uk-vs-dubai",
    "/guide/how-to-update-uk-registered-office-2026":
      "/guide/london-registered-office-benefits-2026",
    "/guide/uk-directors-loan-account-tax-guide-2026":
      "/guide/uk-ltd-director-pay-yourself-guide-2026",
    "/guide/uk-vat-and-hmrc-penalties-guide-2026":
      "/guide/uk-vat-registration-guide-for-arab-companies-2026",

    // Fifth merge pass — same-language clones
    "/guide/hiring-employees-in-uk-guide-2026":
      "/guide/uk-paye-and-hiring-guide-2026",
    "/guide/uk-real-estate-spv-guide-2026":
      "/guide/uk-property-investment-company-guide-2026",
    "/guide/uk-freelance-consultant-guide-2026":
      "/guide/uk-consulting-company-guide-2026",
    "/guide/uk-service-company-guide-for-arabs-2026":
      "/guide/uk-consultancy-company-formation-guide-2026",
    "/guide/amazon-fba-uk-vat-guide-2026":
      "/guide/uk-company-for-amazon-seller-guide-2026-2",
    "/guide/shopify-vat-oss-guide-for-uk-companies-2026":
      "/guide/uk-company-formation-for-ecommerce-shopify-2026",
    "/guide/uk-limited-company-arabs": "/uk-ltd-for-arabs",
    "/guide/%d8%a3%d8%ae%d8%b7%d8%a7%d8%a1-%d8%aa%d8%b3%d8%ac%d9%8a%d9%84-%d8%a7%d9%84%d8%b4%d8%b1%d9%83%d8%a7%d8%aa-%d8%a7%d9%84%d8%b4%d8%a7%d8%a6%d8%b9%d8%a9-%d9%81%d9%8a-%d8%a8%d8%b1%d9%8a%d8%b7%d8%a7%d9%86":
      "/uk-company-formation",
    "/guide/أخطاء-تسجيل-الشركات-الشائعة-في-بريطان":
      "/uk-company-formation",
    "/guide/%d9%84%d9%85%d8%a7%d8%b0%d8%a7-%d8%aa%d8%b9%d8%af-%d8%a7%d9%84%d8%ae%d8%a8%d8%b1%d8%a9-%d8%ad%d8%a7%d8%b3%d9%85%d8%a9-%d9%81%d9%8a-%d8%aa%d8%a3%d8%b3%d9%8a%d8%b3-%d8%a7%d9%84%d8%b4%d8%b1%d9%83%d8%a7":
      "/uk-company-formation",
    "/guide/لماذا-تعد-الخبرة-حاسمة-في-تأسيس-الشركا":
      "/uk-company-formation",
    "/guide/what-details-do-i-need-to-form-a-limited-company-limited-by-shares-%d8%a7%d9%84%d8%a3%d8%ae%d8%b7%d8%a7%d8%a1-%d8%a7%d9%84%d8%b4%d8%a7%d8%a6":
      "/uk-company-formation",
    "/guide/what-details-do-i-need-to-form-a-limited-company-limited-by-shares-الأخطاء-الشائ":
      "/uk-company-formation",
    "/guide/%d8%af%d9%84%d9%8a%d9%84%d9%83-%d8%a7%d9%84%d9%83%d8%a7%d9%85%d9%84-%d9%84%d8%b9%d9%86%d9%88%d8%a7%d9%86-%d8%a7%d9%84%d8%b4%d8%b1%d9%83%d8%a9-%d8%a7%d9%84%d8%a3%d8%ae%d8%b7%d8%a7%d8%a1-%d8%a7%d9%84":
      "/guide/london-registered-office-benefits-arab-founders-2026",
    "/guide/دليلك-الكامل-لعنوان-الشركة-الأخطاء-ال":
      "/guide/london-registered-office-benefits-arab-founders-2026",
    "/guide/%d8%aa%d8%ad%d8%af%d9%8a%d8%ab%d8%a7%d8%aa-%d8%aa%d8%b3%d8%ac%d9%8a%d9%84-%d8%b4%d8%b1%d9%83%d8%a9-%d9%84%d9%86%d8%af%d9%86-2025-%d9%83%d9%84-%d9%85%d8%a7-%d9%8a%d8%ad%d8%aa%d8%a7%d8%ac%d9%87-%d8%b1":
      "/acsp",
    "/guide/تحديثات-تسجيل-شركة-لندن-2025-كل-ما-يحتاجه-ر":
      "/acsp",
    "/guide/%d8%a7%d9%84%d8%b4%d8%b1%d9%83%d8%a9-%d8%a7%d9%84%d9%85%d8%ad%d8%af%d9%88%d8%af%d8%a9-%d9%81%d9%8a-%d8%a8%d8%b1%d9%8a%d8%b7%d8%a7%d9%86%d9%8a%d8%a7-limited-company-10-%d9%85%d8%b2%d8%a7%d9%8a%d8%a7":
      "/company-types",
    "/guide/الشركة-المحدودة-في-بريطانيا-limited-company-10-مزايا":
      "/company-types",
    "/guide/%d9%87%d9%84-%d8%a7-%d8%ad%d8%aa%d8%a7%d8%ac-%d8%a7-%d9%84%d9%89-%d8%b4%d8%b1%d9%83%d8%a9-%d9%85%d8%ad%d8%af%d9%88%d8%af%d8%a9-limited-company-%d9%84%d8%b9%d9%85%d9%84%d9%8a-%d8%a7%d9%84%d8%aa%d8%ac":
      "/guide/uk-ltd-vs-sole-trader-for-arab-freelancers-2026",
    "/guide/هل-ا-حتاج-ا-لى-شركة-محدودة-limited-company-لعملي-التج":
      "/guide/uk-ltd-vs-sole-trader-for-arab-freelancers-2026",

    // Sixth merge pass — same-language clones
    "/guide/multi-currency-accounts-for-uk-companies-2026":
      "/guide/open-wise-revolut-business-uk-guide-2026",
    "/guide/is-uk-ltd-worth-it-for-arab-freelancers-2026":
      "/guide/uk-ltd-vs-sole-trader-for-arab-freelancers-2026",
    "/guide/%d8%a7%d9%84%d8%b6%d8%b1%d8%a7%d8%a6%d8%a8-%d9%81%d9%8a-%d8%a8%d8%b1%d9%8a%d8%b7%d8%a7%d9%86%d9%8a%d8%a7-%d9%84%d9%84%d8%b4%d8%b1%d9%83%d8%a7%d8%aa-%d8%af%d9%84%d9%8a%d9%84-%d8%a7%d9%84%d8%aa%d8%ae":
      "/guide/uk-tax-planning-strategies-arabs-2026",
    "/guide/الضرائب-في-بريطانيا-للشركات-دليل-التخ":
      "/guide/uk-tax-planning-strategies-arabs-2026",
    "/guide/howto-set-up-a-freelance-marketing-consultant-business-in-the-uk-%d8%a7%d9%84%d8%a3%d8%ae%d8%b7%d8%a7%d8%a1-%d8%a7%d9%84%d8%b4%d8%a7%d8%a6%d8%b9%d8%a9":
      "/guide/uk-digital-marketing-agency-guide-2026",
    "/guide/howto-set-up-a-freelance-marketing-consultant-business-in-the-uk-الأخطاء-الشائعة":
      "/guide/uk-digital-marketing-agency-guide-2026",
    "/guide/shares-and-shareholders-5-quick-company-formation-tips-%d8%a7%d9%84%d8%a3%d8%ae%d8%b7%d8%a7%d8%a1-%d8%a7%d9%84%d8%b4%d8%a7%d8%a6%d8%b9%d8%a9-%d9%88%d9%83%d9%8a%d9%81-%d8%aa%d8%aa%d8%ac%d9%86":
      "/guide/uk-shareholders-agreement-guide-for-arabs-2026",
    "/guide/shares-and-shareholders-5-quick-company-formation-tips-الأخطاء-الشائعة-وكيف-تتجن":
      "/guide/uk-shareholders-agreement-guide-for-arabs-2026",
    "/guide/can-i-run-multiple-businesses-under-one-limited-company-%d8%af%d9%84%d9%8a%d9%84-%d8%b4%d8%a7%d9%85%d9%84-%d9%84%d9%84%d8%b9%d8%b1%d8%a8-%d9%85%d8%b9-etefo":
      "/uk-ltd-for-arabs",
    "/guide/can-i-run-multiple-businesses-under-one-limited-company-دليل-شامل-للعرب-مع-etefo":
      "/uk-ltd-for-arabs",
    "/guide/%d8%af%d8%b1%d8%a7%d8%b3%d8%a9-%d8%ad%d8%a7%d9%84%d8%a9-%d8%b9%d9%85%d9%84%d9%8a%d8%a9-%d9%83%d9%8a%d9%81-%d9%86%d8%ac%d8%ad-%d8%b1%d8%a7%d8%a6%d8%af-%d8%a3%d8%b9%d9%85%d8%a7%d9%84-%d8%b9%d8%b1%d8%a8":
      "/guide/from-riyadh-to-london-3-days-ecommerce-success-story-2026",
    "/guide/دراسة-حالة-عملية-كيف-نجح-رائد-أعمال-عرب":
      "/guide/from-riyadh-to-london-3-days-ecommerce-success-story-2026",

    // Seventh merge pass — visa/compliance + rename encoded keepers
    "/guide/is-startup-visa-uk-still-available-2026":
      "/guide/innovator-founder-visa-uk-guide-2026",
    "/guide/uk-annual-compliance-guide-arab-directors-2026":
      "/guide/what-is-uk-confirmation-statement-cs01-guide-2026",
    "/guide/%d8%a7%d9%84%d8%a3%d8%ae%d8%b7%d8%a7%d8%a1-%d8%a7%d9%84%d8%b4%d8%a7%d8%a6%d8%b9%d8%a9-%d9%81%d9%8a-pitching-your-business-the-perfect-pitch-checklist-%d9%88%d9%83%d9%8a%d9%81-%d8%aa%d8%aa%d8%ac%d9%86":
      "/guide/uk-startup-pitching-mistakes-arabs-2026",
    "/guide/الأخطاء-الشائعة-في-pitching-your-business-the-perfect-pitch-checklist-وكيف-تتجن":
      "/guide/uk-startup-pitching-mistakes-arabs-2026",
    "/guide/%d9%81%d8%b1%d8%b5-%d8%a7%d9%84%d8%a7%d8%b3%d8%aa%d8%ab%d9%85%d8%a7%d8%b1-%d9%81%d9%8a-%d8%a8%d8%b1%d9%8a%d8%b7%d8%a7%d9%86%d9%8a%d8%a7-2026-%d9%82%d8%b7%d8%a7%d8%b9%d8%a7%d8%aa-%d9%88%d8%a7%d8%b9":
      "/guide/uk-investment-opportunities-arabs-2026",
    "/guide/فرص-الاستثمار-في-بريطانيا-2026-قطاعات-واع":
      "/guide/uk-investment-opportunities-arabs-2026",

    // Ninth pass — money-page cannibals + EN freelancer clone
    "/guide/how-to-register-uk-company-step-by-step-2026":
      "/uk-company-formation",
    "/guide/uk-company-formation-arab-world-guide-2026": "/uk-ltd-for-arabs",
    "/guide/uk-same-day-company-incorporation-guide-2026": "/service/same-day",
    "/guide/real-cost-of-uk-company-formation-for-arabs-2026":
      "/uk-company-formation-cost",
    "/guide/is-uk-ltd-worth-it-for-freelancers-2026":
      "/guide/uk-ltd-vs-sole-trader-arab-freelancers-2026",

    // Tenth pass — AR Stripe overlap + keep dated alias one-hop
    "/guide/stripe-and-paypal-for-uk-companies-2026": "/stripe-path",

    // Eleventh pass — renamed Arabic slugs still requested (access log 404s)
    "/guide/uk-company-بيع-دون-مخزون":
      "/guide/uk-company-dropshipping-guide-for-arab-founders-2026",
    "/guide/uk-قابضة-company-arabs":
      "/uk-ltd-for-arabs",
    "/guide/uk-علامة-تجارية-registration-arabs":
      "/uk-trademark-application",
    "/guide/confirmation-statement-annual-حسابات":
      "/guide/what-is-uk-confirmation-statement-cs01-guide-2026",
    "/guide/uk-company-vs-us-llc-tax-comparison":
      "/guide/uk-ltd-vs-us-llc-for-arab-founders-2026",
  };

/** Dated WP folder slug (no -en suffix) → absolute bare path or guide slug. */
export const DATED_GUIDE_ALIASES: Readonly<Record<string, string>> = {
  "open-stripe-paypal-uk-company": "/stripe-path",
  "uk-company-etsy-seller-guide": "selling-on-etsy-as-arab-company-2026",
  "uk-company-vs-estonia-e-residency": "uk-ltd-vs-estonia-e-residency-2026",
  "acsp-kyc-companies-house-changes":
    "/acsp",
  "uk-company-vs-singapore-company": "uk-ltd-vs-singapore-company-2026",
  "uk-company-vs-us-llc": "uk-ltd-vs-us-llc-for-arab-founders-2026",
  "vat-refund-process-uk": "uk-vat-reclaim-before-registration-2026",
  "uk-company-dropshipping": "uk-company-dropshipping-guide-2026",
  "corporation-tax-payment-plan-2026": "uk-corporation-tax-guide-2026",
  "logistics-shipping-company-uk": "uk-logistics-shipping-guide-2026",
  "professional-indemnity-insurance-uk":
    "uk-professional-indemnity-insurance-guide-2026",
  "uk-limited-vs-llp-partnership": "types-of-uk-companies-ltd-llp-plc",
  "uk-sic-codes-guide-2026": "uk-sic-codes-selection-guide-2026",
  "skilled-worker-visa-uk-hire":
    "uk-paye-and-employment-guide-for-arab-founders-2026",
  // Soft-404 dated cost URLs still in GSC → money page (one hop)
  "uk-company-cost-2026": "/uk-company-formation-cost",
  "uk-company-real-costs": "/uk-company-formation-cost",
  "uk-company-formation-guide-2026": "/uk-company-formation",
  "uk-company-formation-guide": "/uk-company-formation",
  "uk-company-formation-prices-and-packages-2026": "/packages",
  // Soft-404 dated slugs → live keepers
  "paye-first-uk-employee-uae":
    "uk-paye-and-employment-guide-for-arab-founders-2026",
  "transferwise-borderless-account-uk":
    "open-wise-revolut-business-uk-guide-2026",
  "cs01-accounts-deadlines-penalties": "how-to-file-cs01-guide-2026",
  "ebay-uk-selling-guide-arabs": "uk-company-for-amazon-seller-guide-2026",
  "uk-company-lybia-algeria-tunisia": "/algeria", // head-term merge 25 Nov 2026
  "uk-company-palestine-jordan": "uk-company-formation-morocco-jordan-2026",
  "when-to-register-vat-uk": "uk-vat-registration-threshold-guide-2026",
  "uk-holding-company-guide-for-arab-investors-2026": "/uk-ltd-for-arabs",
  "uk-travel-company-branch-egypt-vs-local": "/egypt",
  "ecommerce-riyadh-3-days-case-study":
    "from-riyadh-to-london-3-days-success-story",
  "dissolve-strike-off-company-uk": "uk-dissolution-vs-liquidation-2026",
  "annual-uk-company-compliance-deadlines-2026":
    "uk-company-compliance-deadlines-2026",
  "same-day-incorporation-guide": "/service/same-day",
  "sic-codes-complete-guide-uk": "uk-sic-codes-selection-guide-2026",
  "uk-company-amazon-seller-account":
    "uk-company-for-amazon-seller-guide-2026",
  "uk-holding-company-arabs": "/uk-ltd-for-arabs",
  "vat-registration-mistakes-arabs":
    "uk-vat-registration-guide-for-arab-companies-2026",
  "uk-company-branch-egypt": "uk-company-branch-egypt-process-2026",
  "uk-company-ecommerce-shopify": "/activity/shopify-stores",
  "uk-company-from-uae-saudi": "/uae",
  "uk-same-day-incorporation-guide-2026": "/service/same-day",
  "uk-company-choosing-accountant": "how-to-choose-uk-accountant-guide-2026",
  "uk-company-non-resident-tax": "/uk-ltd-for-arabs",
  "amazon-fba-vat-uk-guide": "uk-company-for-amazon-seller-guide-2026-2",
  "currencyfair-uk-business-account": "currencyfair-for-uk-companies-2026",
  "dividend-tax-uk-2026": "uk-ltd-director-pay-yourself-guide-2026",
  "hmrc-compliance-check-arabs": "hmrc-audit-guide-for-uk-companies-2026",
  "how-to-change-uk-company-name-guide-2026":
    "how-to-change-uk-company-name-2026",
};

export function normalizeGuideBarePath(pathname: string): string {
  return pathname.replace(/\/+$/, "") || "/";
}

export function guideCannibalizationDest(
  barePath: string,
): string | undefined {
  const normalized = normalizeGuideBarePath(barePath);
  const direct = GUIDE_CANNIBALIZATION_REDIRECTS[normalized];
  if (direct) return direct;
  try {
    const decoded = normalizeGuideBarePath(decodeURIComponent(normalized));
    if (decoded !== normalized) {
      return GUIDE_CANNIBALIZATION_REDIRECTS[decoded];
    }
  } catch {
    // ignore malformed percent-encoding
  }
  return undefined;
}

export function isCannibalizedGuideSlug(slug: string): boolean {
  const raw = String(slug || "");
  if (!raw) return false;
  if (guideCannibalizationDest(`/guide/${raw}`)) return true;
  try {
    const decoded = decodeURIComponent(raw);
    if (decoded !== raw && guideCannibalizationDest(`/guide/${decoded}`)) {
      return true;
    }
  } catch {
    // ignore
  }
  return false;
}

/** Resolve dated-folder slug to a locale-ready bare path. */
export function resolveDatedGuideDest(rawSlug: string): string {
  const raw = rawSlug.replace(/-en$/i, "");
  const mapped = DATED_GUIDE_ALIASES[raw] || raw;
  if (mapped.startsWith("/")) return mapped;
  // If the resolved guide slug itself is cannibalized, jump to its keeper.
  const viaCannibal = guideCannibalizationDest(`/guide/${mapped}`);
  if (viaCannibal) return viaCannibal;
  return `/guide/${mapped}`;
}
