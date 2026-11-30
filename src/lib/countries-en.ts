import type { ContentSection } from "@/components/site/content-page";

export type CountryPageEn = {
  slug: string;
  name: string;
  title: string;
  lead: string;
  sections: ContentSection[];
};

function enCountry(
  slug: string,
  name: string,
  extras: {
    why: string;
    docs: string;
    banking: string;
    tip: string;
    keywords?: string;
    localTax?: string;
    localCases?: string;
    stripeNote?: string;
    costNote?: string;
    title?: string;
    lead?: string;
  },
): CountryPageEn {
  const sections: ContentSection[] = [
    {
      title: `Why entrepreneurs in ${name} choose a UK Ltd`,
      body: extras.why,
    },
    {
      title: "How formation works with Eteform",
      body: "Since 2024, director identity checks must go through an Authorised Corporate Service Provider (ACSP) with Companies House. We handle the English name check, SIC code, IN01, identity verification and filing. In most cases you receive the Certificate of Incorporation once the company is registered (usually within 24 hours, per GOV.UK), with a Same Day option before 3pm UK time. Pay by Stripe, PayPal or region-friendly methods; documents are delivered digitally to your email and client area.",
    },
    {
      title: `Documents we need from clients in ${name}`,
      body: extras.docs,
    },
    {
      title: "Banking and payment gateways after formation",
      body: extras.banking,
    },
  ];

  if (extras.stripeNote) {
    sections.push({
      title: `Stripe and payment gateways from ${name}`,
      body: extras.stripeNote,
    });
  }
  if (extras.localTax) {
    sections.push({
      title: `Tax and residency — ${name} perspective`,
      body: extras.localTax,
    });
  }
  if (extras.localCases) {
    sections.push({
      title: `Common use cases from ${name}`,
      body: extras.localCases,
    });
  }
  if (extras.costNote) {
    sections.push({
      title: `Formation cost from ${name}`,
      body: extras.costNote,
    });
  }

  sections.push(
    {
      title: `Practical tip for clients in ${name}`,
      body: extras.tip,
    },
    {
      title: "Annual obligations for your UK company",
      body: "Confirmation Statement (CS01), annual accounts for Companies House, and Corporation Tax registration/returns when required. Eteform reminds you of deadlines and can file CS01 and dormant accounts on your behalf.",
      bullets: [
        "No need to travel to the UK to run the company",
        "Arabic & English support via WhatsApp, email and the client area",
        "Formation packages from £450 with transparent GBP pricing",
        "Optional privacy: London registered office + director service address",
      ],
    },
  );

  return {
    slug,
    name,
    title:
      extras.title ?? `UK company from ${name}`,
    lead:
      extras.lead ??
      `You can form a UK Ltd from ${name} remotely with Eteform from £450 plus a £100 Companies House fee, usually registered within 24 hours (per GOV.UK), with full Arabic support. Compare packages or start your order.`,
    sections,
  };
}

/** English country pages for all marketed regions. */
export const countriesEnBySlug: Record<string, CountryPageEn> = {
  uae: enCountry("uae", "the UAE", {
    title: "UK company from Dubai and the UAE",
    lead: "Form a UK company from Dubai or Abu Dhabi remotely with Eteform (ACSP): from £450 + a separate £100 Companies House fee, usually registered within 24 hours (per GOV.UK) — a UK Ltd beside your Free Zone for a WorldFirst application, Stripe and Amazon, not a licence replacement.",
    keywords:
      "UK company from Dubai, UK Ltd from UAE, Abu Dhabi UK formation, Free Zone plus UK Ltd, Stripe Dubai, ACSP UAE",
    why: "Many founders in Dubai, Abu Dhabi and Sharjah already hold a Free Zone licence and need a separate British entity for Amazon UK, Shopify Payments, Stripe and European suppliers. A UK Limited complements — it does not replace — your UAE activity: an international trading vehicle with Companies House credibility and limited liability.",
    docs: "Valid passport, local proof of address (DEWA bill, Ejari or bank statement for residents), and director/shareholder details in English exactly as they will appear on the register. Keep a Free Zone licence copy for later bank/platform checks if you have one. UAE filings are among the fastest; identity checks are remote via ACSP.",
    banking: "After the certificate, Founder includes help preparing and submitting a WorldFirst application. WorldFirst independently decides eligibility, available currencies and approval after KYC and risk review. Details are on /business-banking.",
    tip: "A UK Ltd is not a substitute for your UAE licence; it extends you into British and European markets. Choose the privacy package if you want a London address without publishing your home address on the public register. For a Sharjah company see [Sharjah packages](https://eteform.ae/), for a Dubai trade licence see the [Arabic licence page](https://eteform.ae/ar/dubai-trade-licence/), and for a file started from Egypt or Saudi Arabia see [that Arabic page](https://eteform.ae/ar/uae-from-egypt-saudi/). IFZA packages are on the [Dubai page](https://eteform.ae/ifza/).",
    stripeNote:
      "Stripe and Shopify Payments usually want an entity in a supported country plus a clear website and registered address. From Dubai a common path is: UK Ltd + London address + an eligible business account, then apply to Stripe. WorldFirst and Stripe each decide independently after review. Avoid VPNs during onboarding.",
    localTax:
      "The UAE has federal corporate tax on some activities and VAT, while a UK Ltd may owe Corporation Tax in Britain when applicable. Running both a Free Zone entity and a UK Ltd is common, but accounting and contracts must stay separate: do not mix UK marketplace invoices with the local licence without advice. Personal tax residence in the UAE does not cancel the UK company's Companies House and HMRC duties.",
    localCases:
      "Frequent UAE cases: Amazon UK/EU sellers needing a trusted European entity; Shopify stores selling to the Gulf and Europe that need Stripe; tech consultants invoicing UK clients; marketing agencies needing ad accounts and a payment gateway in a company name. In each case we align SIC, address and activity wording with what you will later tell the bank and platform.",
    costNote:
      "Formation from £450 + a separate £100 Companies House fee. We list prices on the packages page. Privacy add-ons include a London registered office when you need privacy on the public register.",
  }),
  saudi: enCountry("saudi", "Saudi Arabia", {
    title: "UK company from Saudi Arabia",
    lead: "Form a UK company from Saudi Arabia (Riyadh, Jeddah, Dammam) remotely with Eteform (ACSP): from £450 service + identity check (one director with a chip passport included in the package; £30 per additional person, £120 without a chip) + a separate £100 Companies House fee, usually registered within 24 hours (per GOV.UK), with Arabic support for WorldFirst applications, Stripe and ecommerce.",
    keywords:
      "UK Ltd registration from Saudi Arabia, UK Ltd Riyadh, Jeddah UK company, Stripe Saudi, ACSP Saudi Arabia",
    why: "Founders in Riyadh, Jeddah and Dammam form UK Ltd companies for ecommerce, tech consulting and professional services — a globally recognised entity for banks, platforms and international payment gateways.",
    docs: "Saudi passport or valid iqama, proof of address in the Kingdom (utility bill or bank statement), and a proposed Latin-script company name with an SIC code that matches your real activity. Keep a local commercial registration copy for later bank checks if you have one.",
    banking: "After the certificate, Founder includes help preparing and submitting a WorldFirst application. WorldFirst independently decides eligibility and approval. Details are on /business-banking.",
    tip: "Formation is fully remote — owning a UK company does not automatically grant a UK visa, but it does make international trading smoother.",
    stripeNote:
      "From Saudi Arabia many clients want a UK Ltd specifically for Stripe, Paddle or SaaS platforms. After the CRN: open a digital business account in the company name, build a site that reflects the activity, then apply to Stripe with details matching Companies House. Do not use a non-UK residential address as the registered office. See the Stripe path page.",
    localTax:
      "Saudi Arabia has zakat/tax and local VAT; the British company has separate duties (Corporation Tax and CS01). Do not assume a UK company exempts you from local disclosure if you are tax-resident in the Kingdom. Speak to a Saudi accountant before moving large dividends or salaries between entities.",
    localCases:
      "Examples from Riyadh and Jeddah: cross-border ecommerce; app studios needing a developer account and gateway; consultancies invoicing Gulf and European clients; beauty/supplement brands targeting Amazon UK. We help phrase the activity and SIC to match what platforms expect — without marketing hype that banks reject.",
    costNote:
      "From £450 service + identity check (one director with a chip passport included in the package; £30 per additional person, £120 without a chip) + a separate £100 Companies House fee. See the packages page for current GBP pricing.",
  }),
  egypt: enCountry("egypt", "Egypt", {
    title: "UK company from Egypt",
    lead: "Form a UK Ltd from Egypt remotely with Eteform (ACSP) from £450 service + identity check (one director with a chip passport included in the package; £30 per additional person, £120 without a chip) + a separate £100 Companies House fee, usually registered within 24 hours (per GOV.UK). For freelancers, Shopify and Stripe — compare packages or start.",
    keywords:
      "UK Ltd registration from Egypt, UK Ltd Cairo, British company for Egyptians, Stripe Egypt, ACSP Egypt",
    why: "Egyptians in Cairo, Alexandria and the diaspora use UK Limited companies for freelancing, software and trade with Europe — limited liability, international accounts and better access to payment gateways that may not support Egypt directly.",
    docs: "Valid Egyptian passport, proof of address (utility bill or bank statement), and director details. The company name must be in English for Companies House.",
    banking: "After the certificate, Founder includes help preparing and submitting a WorldFirst application. WorldFirst independently decides eligibility and approval. Details are on /business-banking.",
    tip: "Choose the privacy package if you want a London registered address without publishing your home address. Review your Egyptian tax position with a local accountant.",
    stripeNote:
      "Egypt is often outside direct Stripe support; a UK Ltd is a common path for freelancers and Shopify stores. After an eligible business account: prepare a professional site or profile, then apply to Stripe. WorldFirst and Stripe each decide independently.",
    localTax:
      "If you are tax-resident in Egypt you may still need to disclose worldwide income or profits depending on your status. A UK company is a separate legal person, not a magic shield from local duties. UK Corporation Tax and Companies House filings are one track; Egyptian tax is another — keep them separate with an accountant.",
    localCases:
      "Common Egypt cases: developers invoicing Upwork/European clients; dropshipping stores wanting Shopify Payments; creators needing an entity for AdSense/international sponsorships; design agencies contracting in USD/EUR; Amazon UK sellers via the Amazon Seller page.",
    costNote:
      "From £450 service + identity check (one director with a chip passport included in the package; £30 per additional person, £120 without a chip) + a separate £100 Companies House fee. Official figures stay on the packages page. Start your order online.",
  }),
  qatar: enCountry("qatar", "Qatar", {
    keywords: "UK Ltd registration from Doha, Qatar",
    why: "Business owners in Doha often want a British entity for international trade, consulting and property-related structures alongside their local activity — with Arabic support and ACSP compliance.",
    docs: "Qatari passport or residence permit, proof of address, and company details (name, directors, SIC).",
    banking: "GBP↔QAR transfers usually go through digital UK banks or SWIFT after the business account is open.",
    tip: "You can combine a Qatari entity with a UK Ltd when activities and contracts are clearly separated.",
    stripeNote:
      "If you need Stripe or international SaaS billing from Qatar, a UK Ltd plus a London address and a digital business account is a common stack. Match your website and SIC to the real activity before applying.",
    localTax:
      "Qatar generally has no personal income tax for many residents, but the UK company still has Companies House and HMRC duties when applicable. Keep Qatari contracts separate from international contracts via the UK Ltd.",
    localCases:
      "International consulting from Doha; trade with UK suppliers; digital platforms needing a European gateway; structures linked to international investments (with separate legal advice).",
    costNote:
      "Packages from £450 + a separate £100 Companies House fee. In Qatari riyals the equivalent moves with the daily rate — see the packages page for current figures. Privacy (£120) adds a London registered office when you need it on the public register.",
  }),
  kuwait: enCountry("kuwait", "Kuwait", {
    title: "UK company from Kuwait",
    lead: "Form a UK Ltd from Kuwait remotely with Eteform (ACSP), with Arabic support for ecommerce and payment gateways. Compare packages for fees, read the founders hub, or start your order.",
    why: "Traders and consultants in Kuwait form Ltd companies to reach European payment platforms and UK suppliers with limited liability.",
    docs: "Kuwaiti passport or residence permit, proof of address, and director/shareholder details.",
    banking: "After the certificate, Founder includes help preparing and submitting a WorldFirst application. WorldFirst independently decides eligibility and approval. Details are on /business-banking.",
    tip: "Same Day filing is available for urgent orders before 3pm UK time.",
    stripeNote:
      "Payment-gateway applications from Kuwait often fail when the registered address or activity description is weak. We set a UK registered office and clear SIC wording first.",
    localTax:
      "Kuwaiti tax duties are separate from UK Corporation Tax. Keep clear records when moving profits to Kuwaiti accounts and consult a local accountant when needed.",
    localCases:
      "Ecommerce; professional consulting; agencies needing international ad accounts; suppliers dealing with European clients.",
    costNote:
      "From £450 + a separate £100 Companies House fee. In Kuwaiti dinars the equivalent depends on the rate on payment day. Same Day is available before 3pm UK time for an extra fee.",
  }),
  bahrain: enCountry("bahrain", "Bahrain", {
    why: "Bahrain’s financial hub makes a UK Ltd a natural bridge toward London and Europe, with Arabic support and transparent pricing. Many consultants and traders in Manama use a British entity for international contracts alongside local activity.",
    docs: "Bahraini passport or residence permit, proof of address, and formation details.",
    banking: "Digital UK accounts are common; BHD transfers go via SWIFT or licensed intermediaries.",
    tip: "We review the SIC code so it matches what banks and platforms will later see.",
    stripeNote:
      "A common path from Bahrain: UK Ltd + London address + a WorldFirst application, then Stripe or European gateways. Each provider independently decides its application.",
    costNote:
      "From £450 + a separate £100 Companies House fee. In Bahraini dinars the equivalent moves with the daily rate — see the packages page.",
  }),
  oman: enCountry("oman", "Oman", {
    why: "Omani founders use UK Ltd companies for international trade and consulting with limited liability and fully remote support from Muscat and beyond.",
    docs: "Omani passport or residence permit, proof of address, and director details.",
    banking: "After the certificate, Founder includes WorldFirst application support; WorldFirst independently decides approval. Details are on /business-banking.",
    tip: "Annual CS01 compliance can be delegated to us to avoid penalties and strike-off risk.",
    stripeNote:
      "If you need an international gateway, prepare a UK entity, registered office and clear activity description first — approval is decided by the provider when all requirements are fully met.",
    costNote:
      "From £450 + a separate £100 Companies House fee. In Omani rials the equivalent depends on the rate on payment day.",
  }),
  jordan: enCountry("jordan", "Jordan", {
    why: "From Amman to Irbid, UK Ltd companies are popular with developers and ecommerce sellers serving European clients who want a trusted entity and professional invoices.",
    docs: "Jordanian passport, proof of address, and English company details.",
    banking: "After the certificate, Founder includes WorldFirst application support; eligibility and approval remain with WorldFirst. Details are on /business-banking.",
    tip: "The digital package suits a start; add a London registered address when platforms or privacy require it.",
    stripeNote:
      "Jordanian freelancers often form a UK Ltd for Stripe or client invoicing. Prepare a clear activity description and avoid VPNs during onboarding.",
    localCases:
      "Developers; digital agencies; stores selling to Europe; consultants invoicing in EUR/GBP.",
    costNote:
      "From £450 + a separate £100 Companies House fee. In Jordanian dinars the equivalent moves with the daily rate — see the packages page.",
  }),
  morocco: enCountry("morocco", "Morocco", {
    title: "UK company from Morocco",
    why: "Founders in Casablanca and Rabat form Ltd companies to access British and European markets with a trusted Companies House entity — especially for digital services and exports.",
    docs: "Moroccan passport, proof of address, and director details.",
    banking: "Digital accounts first, then transfers to Moroccan banks under local FX rules.",
    tip: "Arabic support makes Companies House and HMRC basics easier to follow.",
    stripeNote:
      "A common path for trade with Europe: UK Ltd, then a WorldFirst application from the Founder package, then a payment gateway. Each provider independently decides its application.",
    costNote:
      "From £450 + a separate £100 Companies House fee. In Moroccan dirhams the equivalent depends on the rate on payment day.",
  }),
  lebanon: enCountry("lebanon", "Lebanon", {
    title: "UK company from Lebanon",
    why: "Many Lebanese founders in Beirut and the diaspora form UK Ltd companies to keep international activity in a stable currency with a clear legal entity for clients and banks — especially amid local volatility.",
    docs: "Valid Lebanese passport, proof of address, and shareholder details.",
    banking: "Digital UK banks are usually the practical option for non-residents.",
    tip: "We recommend the privacy package to protect a personal address on the public register.",
    stripeNote:
      "Gateway and bank reviews can be stricter for some Lebanese profiles — transparency about activity and source of funds matters more than speed. A UK Ltd helps open a path when verification is met; approval is decided by the provider when all requirements are met.",
    costNote:
      "From £450 + a separate £100 Companies House fee. The privacy package is recommended to protect your address on the public register.",
  }),
  iraq: enCountry("iraq", "Iraq", {
    title: "UK company from Iraq",
    keywords: "UK Ltd registration from Iraq, Stripe, PayPal",
    why: "Founders in Baghdad, Erbil and Basra form UK Ltd companies to reach Stripe, PayPal and international platforms — especially where Iraq is not directly supported by many gateways.",
    docs: "Valid Iraqi passport, acceptable proof of address, and director details. Bank reviews may take longer — prepare a clear activity and source-of-funds story.",
    banking: "After the certificate, Founder includes WorldFirst application support; WorldFirst independently decides approval. Stripe is a later, separately decided step.",
    tip: "A British entity is a lawful route to payment rails only with a real activity and local tax compliance — not a workaround.",
    stripeNote:
      "Expect deeper KYC. We prepare the company file so your Stripe application is coherent and complete.",
  }),
  tunisia: enCountry("tunisia", "Tunisia", {
    why: "Tunisian founders form UK Limited companies for digital exports, services and consulting toward Europe and Britain.",
    docs: "Tunisian passport, proof of address, and formation details.",
    banking: "Digital UK accounts then transfers under local FX rules.",
    tip: "Start with a clear-cost package, then add VAT or a London address as you grow.",
    stripeNote:
      "A common path for digital services toward Europe: UK Ltd, then a WorldFirst application from the Founder package, then a payment gateway when needed. Each provider independently decides its application.",
    costNote:
      "From £450 + a separate £100 Companies House fee. In Tunisian dinars the equivalent moves with the daily rate.",
  }),
  algeria: enCountry("algeria", "Algeria", {
    title: "UK company from Algeria",
    why: "Traders and service providers in Algeria use UK Ltd companies to work with international clients under limited liability.",
    docs: "Algerian passport, proof of address, and director details.",
    banking: "We guide you to non-resident-friendly digital banks after you receive the certificate of incorporation.",
    tip: "Formation is fully remote with Arabic support from name choice through CS01.",
    costNote:
      "From £450 + a separate £100 Companies House fee. Respect local FX rules when withdrawing profits.",
  }),
  libya: enCountry("libya", "Libya", {
    keywords: "UK Ltd registration from Libya, Stripe for Libyans",
    why: "Libyan founders form UK Ltd companies to access international payment gateways that are often unavailable locally, with a clear Companies House entity.",
    docs: "Valid Libyan passport, acceptable proof of address, and a transparent activity description. Banking reviews may take longer.",
    banking: "After the certificate, Founder includes WorldFirst application support; WorldFirst independently decides approval. Stripe is a later, separately decided step.",
    tip: "The order is open from Libya for any nationality. We copy the name as the passport prints it.",
    stripeNote:
      "Higher-risk corridors face more declines. We explain limits upfront rather than promising a gateway outcome.",
    costNote:
      "From £450 + a separate £100 Companies House fee.",
  }),
  yemen: enCountry("yemen", "Yemen", {
    keywords: "UK Ltd registration from Yemen",
    why: "Yemen is often outside direct Stripe support; a UK Ltd is a common path for freelancing and digital trade when verification can be completed.",
    docs: "Valid Yemeni passport, proof of address, and director details.",
    banking: "A common path: certificate of incorporation, then a digital account, then a payment gateway — with longer review times possible.",
    tip: "Do not use a VPN to hide location when registering for Stripe or banks.",
    stripeNote:
      "Do not use a VPN. Prepare a real activity and clear documents; approval is decided by the provider when all requirements are fully met.",
    costNote:
      "From £450 + a separate £100 Companies House fee.",
  }),
  sudan: enCountry("sudan", "Sudan", {
    keywords: "UK Ltd registration from Sudan",
    why: "Some Sudanese founders seek a British entity for international contracts; banking restrictions are often the harder step after formation.",
    docs: "Valid passport, proof of address, and readiness for stricter compliance reviews by payment providers.",
    banking: "After the certificate, Founder includes WorldFirst application support; approval is subject to WorldFirst review. Stripe is a later, separately decided step.",
    tip: "The order is open from Sudan for any nationality. We copy the name as the passport prints it.",
    costNote:
      "From £450 + a separate £100 Companies House fee.",
  }),
  syria: enCountry("syria", "Syria", {
    keywords: "UK Ltd registration from Syria",
    why: "A founder in Damascus, Aleppo or the diaspora orders the UK company remotely, of any nationality, on the same Companies House packages.",
    docs: "Acceptable ID and address documents where available; each case is reviewed individually.",
    banking: "We prepare a complete compliant file before you apply so your bank and gateway application is clear and consistent.",
    tip: "The order is open from Syria for any nationality. We copy the name as the passport prints it and attach address evidence in that name.",
    costNote:
      "From £450 + a separate £100 Companies House fee.",
  }),
  palestine: enCountry("palestine", "Palestine", {
    title: "UK company for Palestinian founders",
    keywords: "UK Ltd registration from Palestine",
    why: "Palestinian freelancers and traders use UK Ltd companies to build an international presence and issue formal invoices once verification is complete.",
    docs: "Acceptable travel document/passport, proof of address, and English company details.",
    banking: "Timelines and approvals vary by provider; invoices and contracts help KYC.",
    tip: "The privacy package helps protect a personal address on the public register.",
    costNote:
      "From £450 + a separate £100 Companies House fee. The privacy package helps protect your address on the public register.",
  }),
};
