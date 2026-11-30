import type { ActivityPage } from "@/lib/activities-types";
import { arabFiveActivitiesEn } from "@/lib/activities-arab-five-en";

/** Partial EN overlay merged onto Arabic ActivityPage by getActivity(slug, "en") */
export type ActivityEnOverlay = Partial<
  Pick<
    ActivityPage,
    | "navLabel"
    | "shortLabel"
    | "h1"
    | "lead"
    | "seoTitle"
    | "seoDescription"
    | "keywords"
    | "audience"
    | "sicHint"
    | "benefits"
    | "whenItFits"
    | "whenItDoesNot"
    | "sections"
    | "faqs"
  >
> & {
  package?: ActivityPage["package"];
  packages?: ActivityPage["packages"];
  packageCompare?: ActivityPage["packageCompare"];
};

export const activityNavGroupsEn: Array<{ title: string; slugs: string[] }> = [
  {
    title: "Content & commerce",
    slugs: [
      "youtube-creators",
      "amazon-ecommerce",
      "shopify-stores",
      "dropshipping",
      "affiliate-marketing",
      "beauty-cosmetics",
      "cosmetics-white-label",
      "supplements-nutrition",
      "fashion-clothing-brand",
      "gold-jewelry-trading",
      "car-trading",
      "auto-parts-trading",
      "fire-pump-white-label",
      "food-restaurants",
      "arabic-coffee-brand",
      "agri-export",
      "halal-certification-consulting",
      "solar-energy-trading",
    ],
  },
  {
    title: "Education, travel & media",
    slugs: [
      "tourism-travel",
      "medical-tourism-coordination",
      "training-centers",
      "online-education",
      "online-courses",
      "online-nutrition",
      "quranic-online-education",
      "study-abroad-consulting",
      "official-gazette-publishing",
      "events-management",
      "media-production",
      "ad-media-buying",
      "game-studios",
    ],
  },
  {
    title: "Tech, services & structure",
    slugs: [
      "stripe-payment-gateways",
      "mobile-app-publishers",
      "saas-apps",
      "it-outsourcing",
      "cybersecurity-consulting",
      "call-center-bpo",
      "freelancers-consultants",
      "digital-agencies",
      "translation-localization",
      "certified-translation-company",
      "recruitment-hr",
      "accounting-bookkeeping",
      "real-estate",
      "london-property-management",
      "logistics-shipping",
      "construction-contracting",
      "medical-consulting",
      "pharmaceutical-consulting",
      "law-office-expansion",
      "import-export",
      "holding-investments",
      "design-creative",
    ],
  },
];

export const activitiesEn: Record<string, ActivityEnOverlay> = {
  ...arabFiveActivitiesEn,
  "youtube-creators": {
    navLabel: "YouTubers & content creators",
    shortLabel: "YouTube & content",
    h1: "Should YouTubers and content creators Form a UK Ltd?",
    lead:
      "Yes. Many creators register a UK Limited company to receive YouTube, AdSense and sponsorship income through a clear entity, keep activity separate from personal accounts, and work more smoothly with platforms and digital banks. Formation is filed with Companies House remotely.",
    seoTitle: "UK Ltd package for YouTubers & Content Creators | Eteform",
    seoDescription:
      "Form a UK Ltd for YouTube and creator income: AdSense, sponsorships, London address and electronic filing with Companies House. Clear package for creators.",
    keywords: [
      "UK company for YouTubers",
      "content creator UK Ltd",
      "YouTube AdSense UK company",
      "influencer company formation UK",
    ],
    audience:
      "YouTubers, content creators, podcasters, and education or entertainment channels earning from ads or sponsorships.",
    sicHint:
      "Usually media production / creative activity codes — we set the final SIC from your channel description.",
    benefits: [
      "Separate channel and sponsorship income from your personal account",
      "Receive payments in the company name via Stripe where the platform allows",
      "A more professional profile for brands and sponsors",
      "Greater privacy with a London registered address instead of your home address on the public register",
      "A clearer accounting path as income grows",
    ],
    whenItFits: [
      "AdSense or sponsorship income is regular and you want it organised",
      "Sponsors ask for invoices from a company, not an individual",
      "You want a business account separate from your personal banking",
    ],
    whenItDoesNot: [
      "The channel has no real income yet — formation is a cost without immediate return",
      "You need a UK visa; a company does not grant residency",
      "The activity breaches platform policies or local law where you live",
    ],
  },

  "amazon-ecommerce": {
    navLabel: "Amazon & e-commerce",
    shortLabel: "Amazon",
    h1: "UK Ltd package for Amazon sellers and online retail",
    lead:
      "Amazon UK/EU sellers and many online retailers use a UK Ltd as the selling, invoicing and payments entity — especially from the UAE, Saudi Arabia and Egypt. We incorporate via ACSP and file with Companies House so you have a CRN and official documents ready for seller and banking files.",
    seoTitle: "UK Company for Amazon Sellers & E-Commerce | Formation Package",
    seoDescription:
      "British company for Amazon and online sellers: London address, banking guidance, VAT readiness when needed, and Companies House filing via ACSP.",
    keywords: [
      "UK company for Amazon sellers",
      "Amazon FBA UK Ltd",
      "e-commerce company formation UK",
      "UK Ltd for online retail",
    ],
    audience:
      "Amazon sellers, online retailers, and brands selling into the UK or European marketplace.",
    sicHint:
      "Non-store retail / online selling — we align the code to FBA or retail models.",
    benefits: [
      "A widely recognised entity for seller accounts and business banking",
      "London registered address for official correspondence",
      "Clearer preparation for a VAT path when the UK market requires it",
      "Separate inventory and sales from your personal name",
      "A base to add SKUs and sales channels later",
    ],
    whenItFits: [
      "You sell or plan to sell on Amazon UK",
      "You need clear invoices or a company entity for suppliers",
      "You want a business account to receive marketplace payouts",
    ],
    whenItDoesNot: [
      "You are still only testing with no real intention to operate",
      "Your products are prohibited or need a licence we have not covered yet",
      "You expect Amazon seller approval solely because you formed a company",
    ],
  },

  "shopify-stores": {
    navLabel: "Shopify stores",
    shortLabel: "Shopify",
    h1: "UK Ltd for Shopify stores — non-resident founders",
    lead:
      "Shopify and DTC brands outside the UK often need a UK Limited company for payments, supplier contracts and a clear storefront entity. We file at Companies House remotely via ACSP, with a London address available for the public register. Stripe and banks decide their own applications.",
    seoTitle: "Shopify company formation for non-residents | UK Ltd from £850",
    seoDescription:
      "UK Ltd package for Shopify stores run by non-residents: Companies House filing via ACSP, London address and guidance for business banking and payments. Government fees separate; Stripe decides approval.",
    keywords: [
      "shopify company formation non resident",
      "Shopify UK company non-resident",
      "DTC brand UK Ltd",
      "Shopify business entity UK",
    ],
    audience:
      "Non-resident Shopify store owners, DTC brands and merchants selling direct to consumers from the Gulf, Egypt and elsewhere.",
  },

  dropshipping: {
    navLabel: "Dropshipping",
    shortLabel: "Dropshipping",
    h1: "UK Ltd package for dropshipping businesses",
    lead:
      "Dropshippers who sell online and rely on suppliers to fulfil orders often register a UK Ltd for invoicing, payment gateways and a clearer trading identity. We file with Companies House via ACSP — approval of banks or ad accounts is never automatic.",
    seoTitle: "UK Company for Dropshipping Businesses | Formation Guide",
    seoDescription:
      "Register a UK Limited company for dropshipping: electronic filing, London address and a clear entity for payments and supplier relationships.",
    keywords: [
      "dropshipping UK company",
      "UK Ltd for dropshippers",
      "online dropshipping company formation",
      "British company dropshipping",
    ],
    audience:
      "Dropshipping merchants and stores that rely on a supplier to ship to the end customer.",
  },

  "affiliate-marketing": {
    navLabel: "Affiliate marketing",
    shortLabel: "Affiliate",
    h1: "UK Ltd package for affiliate marketers",
    lead:
      "Affiliate publishers and comparison sites use a UK Limited company to receive commissions, invoice networks and keep earnings separate from personal accounts. Formation is handled remotely through an ACSP with Companies House.",
    seoTitle: "UK Ltd package for Affiliate Marketing | Publishers",
    seoDescription:
      "Form a UK Ltd for affiliate income: commissions, networks and business banking guidance with Companies House registration via ACSP.",
    keywords: [
      "affiliate marketing UK company",
      "affiliate publisher UK Ltd",
      "commission income company UK",
      "UK company for affiliates",
    ],
    audience:
      "Affiliate marketers, comparison sites and coupon publishers earning network commissions.",
  },

  "beauty-cosmetics": {
    navLabel: "Beauty & cosmetics",
    shortLabel: "Beauty & fragrance",
    h1: "UK Ltd package for beauty and fragrance brands",
    lead:
      "Perfume, skincare and cosmetics brands selling online or wholesale often incorporate a UK Ltd for contracts, imports and payment rails. We register the company at Companies House via ACSP; product safety compliance for your sales market remains a separate obligation.",
    seoTitle: "UK Company for Beauty & Cosmetics Brands | Formation",
    seoDescription:
      "British company for beauty, fragrance and cosmetics brands: electronic filing, London address and a trading entity for online or wholesale sales.",
    keywords: [
      "beauty brand UK company",
      "cosmetics company formation UK",
      "fragrance brand UK Ltd",
      "UK company for cosmetics",
    ],
    audience:
      "Fragrance and skincare brands, beauty distributors and online cosmetics retailers.",
  },

  "cosmetics-white-label": {
    navLabel: "White-label cosmetics",
    shortLabel: "White-label beauty",
    h1: "UK company for white-label cosmetics, hair oils and skincare brands",
    lead:
      "If you launch a fragrance or care brand through white-label manufacturing (ready product under your label), a UK Limited company gives you a contracting entity for factories, import/distribution and online or wholesale sales — with product-safety compliance following your target market. Filing is via ACSP at Companies House.",
    seoTitle:
      "White-Label Cosmetics UK Company | Hair Oils & Skincare Brands",
    seoDescription:
      "Form a UK Ltd for white-label beauty brands: factory contracts, London address, banking guidance and Companies House registration via ACSP.",
    keywords: [
      "white label cosmetics UK company",
      "hair oil brand UK Ltd",
      "skincare company formation UK",
      "cosmetics manufacturing company UK",
      "private label beauty UK",
    ],
    audience:
      "Beauty brand founders, hair-oil and skincare lines, and white-label distributors targeting the Gulf, Europe or online channels.",
    sicHint:
      "Manufacture or wholesale of cosmetics depending on your model (contract manufacture / import / branded retail).",
    benefits: [
      "A clear contracting party for white-label factories and suppliers",
      "Sell the brand via Shopify, Amazon or wholesale under the company",
      "Business account for manufacturing payments and sales receipts",
      "Official London address for international contracts and mail",
      "A base to add lines (hair, skin, fragrance) under the same entity later",
    ],
    whenItFits: [
      "You have (or will contract) white-label manufacture with your formula and label",
      "You target cross-border sales or international payment gateways",
      "You need wholesale or retail invoices in the company name",
    ],
    whenItDoesNot: [
      "Medicinal or pharmaceutical products needing a medicines licence — different path",
      "Misleading therapeutic claims on the label without a regulatory basis",
      "No real product plan — a company alone does not create compliance",
    ],
  },

  "supplements-nutrition": {
    navLabel: "Supplements & nutrition",
    shortLabel: "Supplements",
    h1: "UK Ltd package for supplements and vitamins",
    lead:
      "Supplement and vitamin brands often use a UK Ltd for supplier contracts, cross-border sales and business banking. We incorporate through an ACSP at Companies House; health claims and market-specific product rules remain your compliance responsibility.",
    seoTitle: "UK Company for Supplements & Vitamins Brands | Formation",
    seoDescription:
      "Register a UK Limited company for supplements and nutrition brands: electronic filing, London address and a clear trading entity for distribution.",
    keywords: [
      "supplements UK company",
      "vitamins brand UK Ltd",
      "nutrition company formation UK",
      "dietary supplements British company",
    ],
    audience:
      "Supplement brands, white-label vitamins and cross-border nutrition distributors.",
  },

  "fashion-clothing-brand": {
    navLabel: "Fashion & clothing brands",
    shortLabel: "Fashion & apparel",
    h1: "UK Ltd package for fashion and clothing brands",
    lead:
      "Apparel and fashion labels selling online or wholesale commonly register a UK Limited company for invoicing, payments and supplier contracts. Formation is filed with Companies House remotely.",
    seoTitle: "UK Company for Fashion & Clothing Brands | Formation Package",
    seoDescription:
      "Form a UK Ltd for fashion and apparel brands: Companies House via ACSP, London address and guidance for business banking and international sales.",
    keywords: [
      "fashion brand UK company",
      "clothing brand UK Ltd",
      "apparel company formation UK",
      "UK company for fashion",
    ],
    audience:
      "Clothing labels, modest fashion, streetwear and fashion distributors.",
  },

  "gold-jewelry-trading": {
    navLabel: "Gold & jewellery trading",
    shortLabel: "Gold & jewellery",
    h1: "UK Ltd package for gold and jewellery trading",
    lead:
      "Gold trading faces heightened banking and compliance scrutiny. Some traders separate international contracting through a UK Ltd — with full disclosure of source and destination, because banks often refuse incomplete files. We file with Companies House via ACSP; we prepare a clear banking file aligned with the bank’s requirements.",
    seoTitle: "UK Company for Gold & Jewellery Trading | Formation",
    seoDescription:
      "Form a UK Ltd for gold and jewellery trade: electronic filing, London address and enhanced banking-file guidance. Documents and source of funds matter.",
    keywords: [
      "gold trading UK company",
      "jewellery company formation UK",
      "precious metals UK Ltd",
      "UK company for gold traders",
    ],
    audience:
      "Gold and jewellery traders and documented cross-border deals.",
    sicHint: "Wholesale of precious metals / jewellery.",
    benefits: [
      "A company entity for international deals and contracts",
      "A clearer framework for partnerships between traders",
      "A more organised banking file when documentation is complete",
      "Official London address for correspondence and contracts",
      "Separation of trading activity from personal accounts",
    ],
    whenItFits: [
      "Documented deals with a clear source of funds",
      "Cross-border contracting that needs a recognised company party",
      "You can evidence invoices, counterparties and trade routes",
    ],
    whenItDoesNot: [
      "Activity without invoices or an unexplained source of funds",
      "Expecting a bank account solely because a company was formed",
      "You need a UK visa; incorporation does not grant residency",
    ],
  },

  "car-trading": {
    navLabel: "Car trading",
    shortLabel: "Motor vehicles",
    h1: "UK Ltd package for car trading and vehicle import",
    lead:
      "Vehicle traders and importers often use a UK Ltd for contracts, invoices and international payments. Companies House registration via ACSP creates the legal entity; banks will still require clear documentation and source of funds.",
    seoTitle: "UK Company for Car Trading & Vehicle Import | Formation",
    seoDescription:
      "Register a UK Limited company for car trading and vehicle import/export: electronic filing, London address and banking-file guidance.",
    keywords: [
      "car trading UK company",
      "vehicle import UK Ltd",
      "motor trade company formation UK",
      "UK company for car dealers",
    ],
    audience:
      "Car traders, vehicle importers/exporters and brokers with documented deals.",
  },

  "auto-parts-trading": {
    navLabel: "Auto parts trading",
    shortLabel: "Auto parts",
    h1: "UK Ltd package for automotive parts trading",
    lead:
      "Wholesale and import of vehicle parts commonly runs through a UK Limited company for supplier contracts and business banking. We incorporate via ACSP at Companies House; counterfeit goods and undocumented trade are not supported.",
    seoTitle: "UK Company for Auto Parts Trading | Wholesale & Import",
    seoDescription:
      "Form a UK Ltd for auto parts wholesale and import: Companies House via ACSP, London address and a clear trading entity for distributors.",
    keywords: [
      "auto parts UK company",
      "car parts wholesale UK Ltd",
      "automotive parts company formation",
      "UK company for spare parts",
    ],
    audience:
      "Auto parts traders and wholesale importers/distributors.",
  },

  "food-restaurants": {
    navLabel: "Food & cloud kitchens",
    shortLabel: "Food & restaurants",
    h1: "UK company for food brands, restaurants and cloud kitchens",
    lead:
      "Food brands, exporters and cloud-kitchen concepts often register a UK Ltd for cross-border sales, contracts and payments. Formation is filed with Companies House via ACSP; local food-hygiene licences remain separate where you operate physically.",
    seoTitle: "UK Company for Food Brands & Cloud Kitchens | Formation",
    seoDescription:
      "British company for food brands, restaurants and cloud kitchens: electronic filing, London address and a trading entity for online or export sales.",
    keywords: [
      "food brand UK company",
      "cloud kitchen UK Ltd",
      "restaurant company formation UK",
      "food export company UK",
    ],
    audience:
      "Food brands, food exporters, cloud kitchens and online food product sellers.",
  },

  "agri-export": {
    navLabel: "Agricultural export",
    shortLabel: "Agri export",
    h1: "UK Ltd package for agricultural and food export",
    lead:
      "Exporters of produce, dates, herbs and dry foods often use a UK Ltd as the contracting and invoicing party for international buyers. We register the company at Companies House via ACSP; health certificates and destination rules remain your operational duty.",
    seoTitle: "UK Company for Agricultural & Food Export | Formation",
    seoDescription:
      "Form a UK Ltd for agri and food export: Companies House via ACSP, London address and a clear entity for international trade contracts.",
    keywords: [
      "agricultural export UK company",
      "food export UK Ltd",
      "produce trading company UK",
      "UK company for agri exporters",
    ],
    audience:
      "Exporters of produce, dates, herbs and dry food products.",
  },

  "solar-energy-trading": {
    navLabel: "Solar energy equipment",
    shortLabel: "Solar energy",
    h1: "UK company for solar energy equipment trading",
    lead:
      "Solar equipment importers and distributors often incorporate a UK Limited company for supplier contracts and international payments. Filing is via ACSP with Companies House; product specifications and invoices should be ready for banking reviews.",
    seoTitle: "UK Company for Solar Energy Equipment Trading | Formation",
    seoDescription:
      "Register a UK Ltd for solar panel and renewable equipment trade: electronic filing, London address and business banking guidance.",
    keywords: [
      "solar energy UK company",
      "solar equipment trading UK Ltd",
      "renewable energy company formation UK",
      "UK company for solar distributors",
    ],
    audience:
      "Solar traders and contractors who import and distribute equipment.",
  },

  "tourism-travel": {
    navLabel: "Tourism & travel companies",
    shortLabel: "Tourism & travel",
    h1: "Form a travel company in the UK or locally? Differences and trade-offs",
    lead:
      "Tour operators and travel agents often ask whether to register locally or form a UK Limited company and expand with a local branch later. The answer depends on where your clients and payments sit, and which licences you need for on-the-ground sales. UK formation is filed with Companies House via ACSP and does not replace local tourism licences.",
    seoTitle:
      "UK Travel Company Formation vs Local Agency | Tourism Ltd Guide",
    seoDescription:
      "Compare a UK Ltd travel company with a local tourism licence path: international contracts, payments, London address and electronic filing with Companies House.",
    keywords: [
      "UK travel company formation",
      "tourism company UK Ltd",
      "travel agency British company",
      "UK company for tour operators",
      "form travel company UK",
    ],
    audience:
      "Travel agents, tour operators, Umrah/tourism bookings, booking platforms and firms targeting Gulf or European clients.",
    sicHint:
      "Travel agency / tour operator activities — we set SIC by whether you are a booking intermediary or a tour organiser.",
    benefits: [
      "A UK entity familiar to international clients and foreign payment gateways",
      "Clearer contracting with hotels, platforms and partners outside your home market",
      "Option to separate an international brand from locally licensed operations",
      "Official London address for correspondence and international contracts",
      "Flexibility later to open a branch or subsidiary for local licensing",
    ],
    whenItFits: [
      "A large share of clients or suppliers sits outside your home country",
      "You need to receive international payments in a company name",
      "You want an international brand/contracts with local licensed operations later",
    ],
    whenItDoesNot: [
      "All sales are domestic and you need a local tourism licence immediately for field selling",
      "You assume a UK Ltd alone replaces a local tourism licence — it does not",
      "You have no budget for dual-country compliance if you choose a dual structure",
    ],
  },

  "training-centers": {
    navLabel: "Training & education centres",
    shortLabel: "Training centres",
    h1: "UK Ltd package for training and professional education centres",
    lead:
      "Training centres and professional education providers use a UK Ltd for B2B contracts, course fees and international partnerships. Incorporation is submitted to Companies House remotely.",
    seoTitle: "UK Company for Training Centres & Professional Education",
    seoDescription:
      "Form a UK Ltd for training and vocational education: electronic filing, London address and a clear entity for course fees and corporate clients.",
    keywords: [
      "training centre UK company",
      "professional education UK Ltd",
      "vocational training company formation",
      "UK company for training providers",
    ],
    audience:
      "Training centres, professional education providers and corporate learning programmes.",
  },

  "online-education": {
    navLabel: "Online education platforms",
    shortLabel: "Online education",
    h1: "UK Ltd package for online education platforms",
    lead:
      "E-learning platforms and digital academies often register a UK Limited company for subscriptions, payments and institutional contracts. We file with Companies House via ACSP so you have a CRN and official documents for banking and gateways.",
    seoTitle: "UK Company for Online Education & E-Learning Platforms",
    seoDescription:
      "British company for online education platforms: Companies House via ACSP, London address and guidance for subscriptions and business banking.",
    keywords: [
      "online education UK company",
      "e-learning platform UK Ltd",
      "digital academy company formation",
      "UK company for edtech",
    ],
    audience:
      "E-learning platforms, online schools, education subscriptions and digital academies.",
  },

  "online-nutrition": {
    navLabel: "Online nutrition & coaching",
    shortLabel: "Online nutrition",
    h1: "UK company for online nutrition programmes and client follow-up",
    lead:
      "If you collect nutrition-programme and subscription fees in your personal name, scaling and payouts get harder. A UK Ltd with a CRN gives you an entity to take online payments, serve clients in more countries, and open a business-banking path in the company name — including UK, US and UAE routes via our banking partner once documents are complete. Therapeutic nutrition stays within your qualifications and the rules where you deliver the service.",
    seoTitle: "UK Company for Online Nutrition Coaching | £850 Package",
    seoDescription:
      "£850 package for online nutrition programmes and monthly follow-up: Companies House formation, London address, payment/subscription path, and business-banking guidance (UK/US/UAE). Government fee separate.",
    keywords: [
      "online nutrition UK company",
      "nutrition coaching UK Ltd",
      "diet coaching company formation",
      "UK company for nutrition programmes",
      "online nutrition payments UK Ltd",
    ],
    audience:
      "Nutrition coaches and lifestyle practitioners offering individual programmes, online sessions and monthly follow-up who want international collection under a company name.",
    sicHint:
      "We pick a lifestyle consulting or non-clinical nutrition-related SIC that matches your real programme — not a licensed clinical practice code.",
    benefits: [
      "Take programme and monthly subscription payments online in the company name via a payment gateway",
      "Expand client segments and countries without relying on your personal account for transfers",
      "Business-banking path in the company name — including UK, US and UAE via our banking partner when the file is complete",
      "Invoices and contracts for nutrition programmes under a clear CRN",
      "London registered address instead of your home address on the public register",
      "Activity wording that separates lifestyle nutrition follow-up from unauthorised therapeutic claims",
    ],
    whenItFits: [
      "You sell a nutrition or habit/weight programme with online sessions",
      "You want monthly subscriptions collected online under a company, not your personal name",
      "Clients (or target clients) are in more than one country and need international invoicing",
      "You plan to apply for a business account and payment gateway right after formation",
    ],
    whenItDoesNot: [
      "You deliver therapeutic or clinical nutrition without the required qualification and local permissions",
      "Your main income is selling supplements — see the supplements package",
      "You expect a bank account or gateway approval before documents and provider requirements are met",
    ],
    sections: [
      {
        title: "Why a UK company for nutrition programmes?",
        body:
          "Clients pay a monthly subscription or session package, and gateways and banks review who receives the money. A UK entity with a CRN and London address is a clearer contracting party than a personal account, and opens the door to apply for a payment gateway and business account in the company name — so you can serve clients across regions under one entity while still following practice rules where clients live.",
      },
      {
        title: "Online payments and monthly subscriptions",
        body:
          "After the certificate we guide your payment-gateway and subscription-tool applications in the company name: product setup (programme / session / monthly follow-up), a clear refund policy, and activity wording that matches what you sell. Stripe or any gateway decides once their requirements are met — we prepare the entity and file; we do not replace their decision.",
      },
      {
        title: "Business accounts in the UK, US and UAE",
        body:
          "After formation we place you on the business-banking path in the company name. Through our banking partner, UK, US and UAE business-account routes can proceed once proof of address, passport and company documents are complete. See the business banking page for details. Final approval is the bank’s after reviewing the file — not an automatic promise for every activity.",
      },
      {
        title: "Programmes and follow-up — not a generic course or a clinic",
        body:
          "This package is for individual or semi-individual delivery: habit plans, weight follow-up, video sessions and monthly check-ins. Group course platforms without personal coaching fit online education better. Non-clinical health management consulting has its own package. Therapeutic or clinical nutrition stays on your credentials and local rules — the company does not grant a professional licence.",
      },
    ],
    package: {
      name: "Online nutrition & follow-up — formation & addresses",
      price: "£850",
      priceNote:
        "Eteform service fee (formation + addresses for one year). Companies House fee (£100) is paid separately. Does not include a professional licence or platform build. Bank account and payment-gateway approval follow application once the financial provider’s requirements are met.",
      duration: "The company is usually registered within 24 hours (per GOV.UK) after complete documents and payment",
      bestFor:
        "Nutrition coaches running online programmes and monthly follow-up who need a UK Ltd for payments, subscriptions and international growth",
      includes: [
        "UK Private Limited company formation at Companies House via an ACSP agent",
        "Digital certificate of incorporation + company number (CRN)",
        "London registered office address for one year",
        "Director service address (register privacy) for one year",
        "SIC selection and activity wording for non-clinical nutrition programmes",
        "Business-banking path guidance in the company name — including UK, US and UAE via our banking partner when the file is complete",
        "Help preparing payment-gateway and online subscription applications in the company name",
        "Reminder for the first Confirmation Statement (CS01)",
        "Arabic support until documents are issued",
      ],
      notIncluded: [
        "Companies House government fee (£100)",
        "Professional licence or therapeutic nutrition accreditation in any country",
        "Building a booking or coaching app",
        "Writing meal plans or programme content",
        "Extra address-proof fees the bank may require",
        "Bank or payment-gateway approval (provider decision after a complete file)",
      ],
      documents: [
        "Valid passport for each director and shareholder",
        "Recent proof of address",
        "If available: link to your programme page or subscription form",
      ],
      dataNeeded: [
        "Programme description (habits, weight, sessions, monthly subscription…)",
        "Lifestyle coaching vs therapeutic scope under a defined qualification?",
        "Target client countries and expected collection channels",
        "Proposed English company name (2–3 options)",
        "Director and shareholder details and share split",
      ],
      timeline: [
        {
          title: "Collect details",
          detail: "Name, activity wording and complete documents",
        },
        {
          title: "Identity checks",
          detail: "ACSP path then Companies House filing",
        },
        {
          title: "Usually within 24 hours (GOV.UK)",
          detail: "CRN and certificate of incorporation",
        },
        {
          title: "After formation",
          detail: "Payment gateway and subscriptions, then multi-market business banking path",
        },
      ],
    },
    faqs: [
      {
        id: "on1",
        question: "How is this different from online education?",
        answer:
          "Online education fits platforms or group courses. This package is for individual nutrition programmes with sessions and monthly follow-up — plus a payments and business-banking path in the company name.",
      },
      {
        id: "on2",
        question: "Can I take online payments after formation?",
        answer:
          "We prepare the entity and activity wording and help you apply for a payment gateway in the company name. Approval is the provider’s decision once their requirements and your product (programme/subscription) are clear.",
      },
      {
        id: "on3",
        question: "Can I open accounts in the UK, US and UAE?",
        answer:
          "After formation we place you on the company business-banking path via our banking partner for those markets once required documents are complete. See the business banking page for details. Final approval is the bank’s after reviewing the file.",
      },
      {
        id: "on4",
        question: "Does the company replace a therapeutic nutrition qualification?",
        answer:
          "No. The company is for billing, contracts and payments. Any therapeutic or clinical service still depends on your credentials and the rules where you deliver it.",
      },
      {
        id: "on5",
        question: "I also sell supplements with my programmes — which package?",
        answer:
          "If most income is product sales or white-label supplements, use the supplements package. If the core offer is programmes, sessions and follow-up, start here.",
      },
      {
        id: "on6",
        question: "How long until I can collect in the company name?",
        answer:
          "The company is usually registered within 24 hours (per GOV.UK) after complete documents and payment. Gateway and banking timelines then depend on your file completeness and the provider’s review.",
      },
    ],
  },

  "online-courses": {
    navLabel: "Online courses & digital products",
    shortLabel: "Digital courses",
    h1: "UK company for selling online courses and digital products",
    lead:
      "Course creators and digital product sellers use a UK Ltd to invoice, collect payments and keep income separate from personal accounts. Formation is handled remotely via ACSP with Companies House.",
    seoTitle: "UK Company for Online Courses & Digital Products | Formation",
    seoDescription:
      "Form a UK Ltd for course creators and digital product sellers: electronic filing, London address and a clear entity for recurring course sales.",
    keywords: [
      "online courses UK company",
      "digital products UK Ltd",
      "course creator company formation",
      "UK company for eBooks and courses",
    ],
    audience:
      "Course creators, trainers and sellers of eBooks and digital templates.",
  },

  "study-abroad-consulting": {
    navLabel: "Study abroad consulting",
    shortLabel: "Study abroad",
    h1: "UK company for university admissions and study abroad consulting",
    lead:
      "Admissions offices and scholarship agents often face limits on transfers and contracting with universities and international agents. A UK Ltd is a common contracting and commission-receiving entity — while you still follow education advertising rules in your home market. Filing is via ACSP at Companies House.",
    seoTitle: "UK Company for Study Abroad & University Admissions Agents",
    seoDescription:
      "Form a UK Ltd for study abroad consultants: university contracts, commission receipts, London address and Companies House registration via ACSP.",
    keywords: [
      "study abroad UK company",
      "education agent UK Ltd",
      "university admissions company UK",
      "UK company for student recruitment",
    ],
    audience:
      "Admissions offices, university agents and study-visa consulting (not immigration law practice).",
    sicHint: "Educational consulting / education agency activities.",
    benefits: [
      "Contracts with universities and international agents under a familiar entity",
      "Receive commissions through a business account",
      "Separate the office from personal banking",
      "Official London address for international correspondence",
      "Clearer invoicing for consulting fees and partner payouts",
    ],
    whenItFits: [
      "Regular commissions or consulting fees with overseas partners",
      "You need a company party for university or agency agreements",
      "International transfers work better through a UK business account",
    ],
    whenItDoesNot: [
      "Promising visas — legally sensitive and unsupported",
      "Ignoring any local licence required for education or recruitment offices",
      "You need a UK visa yourself; a company does not grant residency",
    ],
  },

  "official-gazette-publishing": {
    navLabel: "Publishing & media",
    shortLabel: "Gazette & publishing",
    h1: "UK company for gazette, publishing and commercial media",
    lead:
      "Publishers, journals and commercial media projects often incorporate a UK Limited company for contracts, advertising revenue and distribution. We register the company with Companies House remotely.",
    seoTitle: "UK Company for Publishing, Gazette & Media Businesses",
    seoDescription:
      "Form a UK Ltd for publishing and media: electronic filing, London address and a clear entity for advertising, distribution and contracts.",
    keywords: [
      "publishing company UK",
      "media company formation UK",
      "gazette publishing UK Ltd",
      "UK company for publishers",
    ],
    audience:
      "Gazette and journal publishers, commercial media and book or digital publishing projects.",
  },

  "events-management": {
    navLabel: "Events & conferences",
    shortLabel: "Events",
    h1: "UK Ltd package for events and conference management",
    lead:
      "Event organisers and conference producers use a UK Ltd for sponsorship invoices, venue contracts and international client payments. Formation is filed with Companies House through an ACSP.",
    seoTitle: "UK Company for Events & Conference Management | Formation",
    seoDescription:
      "Register a UK Limited company for events and conferences: electronic filing, London address and a trading entity for sponsors and corporate clients.",
    keywords: [
      "events company UK",
      "conference management UK Ltd",
      "event organiser company formation",
      "UK company for exhibitions",
    ],
    audience:
      "Event organisers, conferences, exhibitions and corporate hospitality producers.",
  },

  "media-production": {
    navLabel: "Media & video production",
    shortLabel: "Media production",
    h1: "UK company for media production and video studios",
    lead:
      "Production houses, motion studios and commercial video teams often register a UK Ltd for client contracts and international invoices. We incorporate via ACSP at Companies House with a London address option for the public register.",
    seoTitle: "UK Company for Media & Video Production Studios | Formation",
    seoDescription:
      "Form a UK Ltd for media and video production: Companies House via ACSP, London address and guidance for business banking and B2B contracts.",
    keywords: [
      "media production UK company",
      "video production UK Ltd",
      "film production company formation UK",
      "UK company for production houses",
    ],
    audience:
      "Production companies, motion studios, commercial video and post-production teams.",
  },

  "ad-media-buying": {
    navLabel: "Paid media buying",
    shortLabel: "Media buying",
    h1: "UK company for Meta and Google media buying agencies",
    lead:
      "Media buying agencies managing Meta, Google or TikTok spend often need a UK Limited company for client billing and ad-account structures. Filing is via ACSP with Companies House; platform policy compliance remains your responsibility.",
    seoTitle: "UK Company for Media Buying & Paid Ads Agencies | Formation",
    seoDescription:
      "British company for media buyers and paid ads agencies: electronic filing, London address and a clear entity for client ad spend and invoices.",
    keywords: [
      "media buying UK company",
      "paid ads agency UK Ltd",
      "Meta Google ads company formation",
      "UK company for media buyers",
    ],
    audience:
      "Media buying agencies and managers of Meta, Google and TikTok advertising spend.",
  },

  "game-studios": {
    navLabel: "Game studios",
    shortLabel: "Games",
    h1: "UK Ltd package for game studios and publishers",
    lead:
      "Indie and mobile game studios use a UK Ltd for store payouts, publishing deals and investor or publisher contracts. We register the company at Companies House via ACSP; gambling or unlicensed casino models are not supported.",
    seoTitle: "UK Company for Game Studios & App Game Publishers",
    seoDescription:
      "Form a UK Ltd for game studios: store revenue, publishing contracts, London address and Companies House filing via ACSP.",
    keywords: [
      "game studio UK company",
      "game publisher UK Ltd",
      "indie games company formation UK",
      "UK company for mobile games",
    ],
    audience:
      "Game studios and publishers on Android, iOS or PC.",
  },

  "stripe-payment-gateways": {
    navLabel: "Stripe & payment gateways",
    shortLabel: "Stripe & payments",
    h1: "UK Ltd package to apply for Stripe and PayPal Business from Arab countries",
    lead:
      "In Egypt, Libya, Iraq, Yemen and other markets, Stripe is hard or impossible to open directly. Many merchants and developers form a UK Ltd, then apply as a British entity — understanding that approval is decided by the provider when all requirements are fully met and needs a real website and activity. We incorporate via ACSP and file with Companies House; we do not open Stripe for you.",
    seoTitle: "UK Company for Stripe from Egypt & the Gulf | Formation Guide",
    seoDescription:
      "Why founders use a UK Ltd for Stripe and PayPal Business: local limits, electronic filing, London address and gateway the provider decides approval when all requirements are met.",
    keywords: [
      "Stripe company Egypt",
      "UK Ltd for Stripe",
      "PayPal Business British company",
      "payment gateway UK Ltd package",
      "open Stripe from Gulf",
    ],
    audience:
      "Stores, SaaS founders, developers and agencies in countries where Stripe is not easily available to local individuals or companies.",
    sicHint:
      "Match your real activity (e-commerce / software) — do not list “payments” unless you are a licensed payment institution.",
    benefits: [
      "A UK entity familiar in Stripe and PayPal Business application flows",
      "Registered address and business account as a foundation for the file",
      "Separate international collection from common local banking constraints",
      "Official Companies House documents (CRN and certificate) for KYC packs",
      "Checklist-style guidance to strengthen your website and activity description",
    ],
    whenItFits: [
      "Your country or bank blocks direct Stripe and PayPal onboarding",
      "You have a real website or product ready for review",
      "You can describe customers, pricing and fulfilment clearly",
    ],
    whenItDoesNot: [
      "You expect automatic Stripe approval just because you formed a company",
      "Prohibited activity or a misleading business description",
      "You need a UK visa; a company does not grant residency",
    ],
  },

  "mobile-app-publishers": {
    navLabel: "Mobile app publishers",
    shortLabel: "Mobile apps",
    h1: "UK company for publishing apps on Google Play and the App Store",
    lead:
      "Many developers face friction with developer accounts, tax forms and store payouts on personal accounts. A UK Ltd is used as an organised publisher for collection and contracting. Formation is filed with Companies House remotely.",
    seoTitle: "UK Company for Mobile App Publishers | Google Play & App Store",
    seoDescription:
      "Form a UK Ltd for app publishers: store payouts, developer organisation accounts, London address and Companies House registration via ACSP.",
    keywords: [
      "mobile app publisher UK company",
      "Google Play UK Ltd",
      "App Store developer company UK",
      "UK company for app studios",
    ],
    audience:
      "App developers, small studios and publishers of games or utility apps.",
    sicHint: "Software publishing / IT activities.",
    benefits: [
      "Developer or publisher account in a company name",
      "Clearer store payouts through a business account",
      "B2B contracts for paid apps or SDKs",
      "Official London address for organisation verification where required",
      "Separation of app revenue from personal banking",
    ],
    whenItFits: [
      "An app is published or about to publish and needs an entity for collection",
      "You want organisation accounts on Google or Apple rather than personal only",
      "You invoice clients or partners for app-related work",
    ],
    whenItDoesNot: [
      "An app idea with no product yet",
      "You expect store approval solely from company formation",
      "You need a UK visa; incorporation does not grant residency",
    ],
  },

  "saas-apps": {
    navLabel: "SaaS & software apps",
    shortLabel: "SaaS & apps",
    h1: "UK Ltd package for SaaS and software products",
    lead:
      "SaaS founders and B2B tool builders commonly register a UK Limited company for subscriptions, Stripe onboarding and investor or customer contracts. We file with Companies House via ACSP so you have a recognised British entity from day one.",
    seoTitle: "UK Ltd package for SaaS & Software Products | Ltd",
    seoDescription:
      "Form a UK Ltd for SaaS and apps: electronic filing, London address and a clear company for subscriptions, banking and B2B contracts.",
    keywords: [
      "SaaS UK company",
      "software company formation UK",
      "B2B SaaS UK Ltd",
      "UK company for startups",
    ],
    audience:
      "SaaS founders, mobile apps and B2B tools sold on subscription.",
  },

  "it-outsourcing": {
    navLabel: "IT outsourcing & software houses",
    shortLabel: "IT outsourcing",
    h1: "UK company for software houses and IT outsourcing",
    lead:
      "Software teams and outsourcing firms invoice international clients through a UK Ltd for clearer contracts and payments. Incorporation is submitted to Companies House remotely.",
    seoTitle: "UK Company for IT Outsourcing & Software Development Firms",
    seoDescription:
      "Register a UK Limited company for IT outsourcing and development studios: electronic filing, London address and business banking guidance.",
    keywords: [
      "IT outsourcing UK company",
      "software house UK Ltd",
      "development studio company formation",
      "UK company for tech agencies",
    ],
    audience:
      "Software companies, outsourcing teams and development studios.",
  },

  "cybersecurity-consulting": {
    navLabel: "Cybersecurity consulting",
    shortLabel: "Cybersecurity",
    h1: "UK Ltd package for cybersecurity consulting",
    lead:
      "Legitimate security consultants and compliance advisers use a UK Ltd for client contracts and international invoices. We incorporate via ACSP at Companies House; unauthorised hacking activity is refused entirely.",
    seoTitle: "UK Company for Cybersecurity Consulting | Formation Package",
    seoDescription:
      "Form a UK Ltd for cybersecurity consultants: electronic filing, London address and a professional entity for authorised security engagements.",
    keywords: [
      "cybersecurity UK company",
      "infoSec consulting UK Ltd",
      "security consultancy company formation",
      "UK company for ethical security",
    ],
    audience:
      "Security consultants, authorised red-team providers and security compliance advisers.",
  },

  "call-center-bpo": {
    navLabel: "Call centre & BPO",
    shortLabel: "Call centre & BPO",
    h1: "UK company for call centre and BPO outsourcing services",
    lead:
      "Call centres and BPO providers serving Gulf or European clients often register a UK Limited company for master contracts and international billing. Formation is filed with Companies House via ACSP.",
    seoTitle: "UK Company for Call Centre & BPO Services | Formation",
    seoDescription:
      "British company for call centres and BPO: Companies House via ACSP, London address and a clear entity for outsourcing contracts.",
    keywords: [
      "call centre UK company",
      "BPO company formation UK",
      "outsourcing UK Ltd",
      "UK company for contact centres",
    ],
    audience:
      "Contact centres, technical support, data entry and BPO for Gulf and European clients.",
  },

  "freelancers-consultants": {
    navLabel: "Freelancers & consultants",
    shortLabel: "Freelance & consulting",
    h1: "UK Ltd package for freelancers and consultants",
    lead:
      "Independent consultants and freelancers who invoice companies often prefer a UK Ltd for limited liability, professional invoices and business banking. We register the company with Companies House remotely.",
    seoTitle: "UK Company for Freelancers & Consultants | Formation Guide",
    seoDescription:
      "Form a UK Ltd as a freelancer or consultant: electronic filing, London address and a clear entity for B2B invoices and business accounts.",
    keywords: [
      "freelancer UK company",
      "consultant UK Ltd",
      "freelance company formation UK",
      "UK company for independent consultants",
    ],
    audience:
      "Freelancers, consultants and technical or management experts who invoice companies.",
  },

  "digital-agencies": {
    navLabel: "Digital marketing agencies",
    shortLabel: "Digital agencies",
    h1: "UK company for digital marketing and advertising agencies",
    lead:
      "Marketing, SEO and ads agencies use a UK Limited company for retainer invoices, media spend and international clients. Incorporation is submitted to Companies House through an ACSP.",
    seoTitle: "UK Company for Digital Marketing Agencies | Formation",
    seoDescription:
      "Register a UK Ltd for digital agencies: electronic filing, London address and a professional entity for retainers and ad management.",
    keywords: [
      "digital agency UK company",
      "marketing agency UK Ltd",
      "SEO agency company formation UK",
      "UK company for advertising agencies",
    ],
    audience:
      "Marketing agencies, ads management, SEO and commercial content teams for clients.",
  },

  "translation-localization": {
    navLabel: "Translation & localisation",
    shortLabel: "Translation",
    h1: "UK company for translation and localisation services",
    lead:
      "Translation offices and software localisation teams often incorporate a UK Ltd for corporate contracts and cross-border invoices. We file with Companies House via ACSP.",
    seoTitle: "UK Company for Translation & Localisation Services | Ltd",
    seoDescription:
      "Form a UK Ltd for translation and localisation: Companies House via ACSP, London address and a clear entity for agency and enterprise clients.",
    keywords: [
      "translation company UK",
      "localisation UK Ltd",
      "language services company formation",
      "UK company for translators",
    ],
    audience:
      "Translation offices, software localisation and legal or commercial translation providers.",
  },

  "certified-translation-company": {
    navLabel: "Certified translation company",
    shortLabel: "Certified translation",
    h1: "UK company for a certified translation office",
    lead:
      "Invoice embassies, courts, universities and corporate clients for certified translations under a registered UK Ltd — not your personal name. This £880 final package includes a London registered address for one year, the Companies House fee, and ACSP identity verification for one director.",
    seoTitle: "UK Certified Translation Company Package | £880 All-in | Eteform",
    seoDescription:
      "£880 all-in package for a certified translation office: Companies House formation, London address for one year, ACSP identity check, and the government fee included. Not Eteform’s document-translation service — see /certified-translation for that.",
    keywords: [
      "certified translation company UK",
      "UK Ltd for certified translators",
      "form UK translation agency",
      "certified translation office package",
      "UK company for legal translation",
    ],
    audience:
      "Legal and commercial translation offices, translators who issue statements of accuracy, and agencies serving embassies, universities and international clients.",
    sicHint:
      "We select a translation and interpreting SIC that matches your real services (legal, commercial or document translation).",
    benefits: [
      "UK Ltd invoices with a clear CRN for embassies, institutions and corporate buyers",
      "London registered address for one year instead of your home address on the public register",
      "Final price includes the Companies House fee and identity verification for one director",
      "Activity wording aimed at certified / official translation work",
      "Guidance to open a business account in the company name after the certificate",
      "Arabic support through a complete formation file",
    ],
    whenItFits: [
      "You issue certified translations or statements of accuracy for official bodies",
      "Institutional or embassy clients ask for invoices in a company name",
      "You want one all-in formation total covering address, government fee and ID check",
    ],
    whenItDoesNot: [
      "You only need one document translated by Eteform — use the certified translation service",
      "Your main work is software localisation without official translations — see translation & localisation",
      "You expect a single central UK government “sworn translator” licence; the UK does not issue one for every use case",
    ],
    sections: [
      {
        title: "What a certified translation company means here",
        body:
          "Receiving bodies often want a translation with a signed statement of accuracy from the translator or company. The UK Ltd organises the commercial side: contracts, invoices and a formal address. Issuing the statement stays with the qualified translator and the requesting body’s rules — formation does not replace your credentials or invent a central government licence that does not exist in the UK.",
      },
      {
        title: "What the £880 package includes",
        bullets: [
          "Private Limited formation at Companies House via an ACSP agent",
          "London registered office for one year plus a director service address for one year",
          "Companies House government fee (£100) included in the final price",
          "ACSP identity verification for one director (£30) included in the final price",
          "Digital certificate of incorporation and company number (CRN) after a complete file",
        ],
      },
      {
        title: "Different from Eteform’s document translation service",
        body:
          "The certified translation page sells translation of your own documents per page. This package forms your company as a certified translation office that invoices its clients. If you need a certificate or contract translated for personal use, start on the certified translation service. If you need a trading entity for your office, start here.",
      },
      {
        title: "What we do — and what we do not promise",
        body:
          "We incorporate the company, activate the addresses, and complete identity verification for one director inside the price. Bank or payment-gateway approval is that provider’s decision. We do not issue a sworn-translator accreditation, translate your clients’ projects for you, or guarantee that a receiving body will accept your statement wording.",
      },
    ],
    package: {
      name: "Certified translation company — complete package",
      price: "£880",
      priceNote:
        "Final price £880 includes: company formation, London registered address for one year, director service address for one year, Companies House fee (£100), and ACSP identity verification for one director (£30). Any extra director or PSC may need a separate identity check. Does not include sworn-translator accreditation, apostille, or translating client projects.",
      duration: "The company is usually registered within 24 hours (per GOV.UK) after complete documents and payment",
      bestFor:
        "An office or translator who wants a UK Ltd ready to invoice certified translations under one all-in formation price",
      includes: [
        "UK Private Limited formation at Companies House via an ACSP agent",
        "Digital certificate of incorporation + company number (CRN)",
        "Companies House government fee (£100) included",
        "ACSP identity verification for one director (£30) included",
        "London registered address for one year",
        "Director service address (register privacy) for one year",
        "SIC selection and activity wording for certified translation services",
        "Guidance to open a business account (WorldFirst — subject to eligibility)",
        "Reminder for the first Confirmation Statement (CS01)",
        "Arabic support until documents are issued",
      ],
      notIncluded: [
        "Sworn-translator accreditation or professional-body membership",
        "Apostille or consular legalisation of client documents",
        "Delivering translation projects or reviewing client texts",
        "Identity verification for any director or PSC beyond the first",
        "Bank account opening (the bank decides after reviewing the file)",
        "Address renewal after year one",
      ],
      documents: [
        "Valid passport for each director and shareholder",
        "Recent proof of address (utility bill or bank statement)",
        "If available: sample statement of accuracy or service agreement",
      ],
      dataNeeded: [
        "Description of translation services (legal, medical, commercial, embassies…)",
        "Main language pairs and translation direction",
        "Proposed English company name (2–3 options)",
        "Director and shareholder details and share split",
        "Whether more than one director needs identity verification",
      ],
      timeline: [
        {
          title: "Collect data",
          detail: "Review name, certified-translation activity wording and documents",
        },
        {
          title: "Identity check",
          detail: "ACSP path for one director included in the package, then file incorporation",
        },
        {
          title: "Usually within 24 hours (GOV.UK)",
          detail: "CRN and certificate of incorporation issued",
        },
        {
          title: "After formation",
          detail: "Business account, statement-of-accuracy template, first company invoice",
        },
      ],
    },
    faqs: [
      {
        id: "ctc1",
        question: "Does the UK issue a central licence for certified translation offices?",
        answer:
          "There is no single central government “sworn translator” licence for every use case. Receiving bodies usually want a signed statement of accuracy from the translator or company. We form the trading entity and explain common wording — without claiming a licence that does not exist.",
      },
      {
        id: "ctc2",
        question: "How is this different from the translation & localisation package?",
        answer:
          "Translation & localisation is a general formation path for language offices. This package is aimed at offices that issue certified translations or official statements, with a £880 final price that includes the address, Companies House fee and identity verification for one director.",
      },
      {
        id: "ctc3",
        question: "Does £880 cover everything for formation?",
        answer:
          "Yes for one director: formation, London address for one year, director service address for one year, Companies House fee and identity verification. Extra directors, apostille, client translation work and address renewal after year one sit outside that price.",
      },
      {
        id: "ctc4",
        question: "I only need my company certificate translated — which page?",
        answer:
          "Use the certified translation service for per-page document translation. This page forms your company as a translation office.",
      },
      {
        id: "ctc5",
        question: "How long until I get the certificate?",
        answer:
          "Usually registered within 24 hours (per GOV.UK) after complete documents, payment and a successful identity check.",
      },
    ],
  },

  "recruitment-hr": {
    navLabel: "Recruitment & HR",
    shortLabel: "Recruitment & HR",
    h1: "UK company for recruitment and HR services",
    lead:
      "Recruitment agencies and HR consultancies use a UK Limited company for placement fees and international client contracts. Formation is via ACSP at Companies House; local recruitment licensing rules still apply where required.",
    seoTitle: "UK Company for Recruitment Agencies & HR Consulting",
    seoDescription:
      "British company for recruitment and HR services: electronic filing, London address and a trading entity for placement fees and consulting.",
    keywords: [
      "recruitment agency UK company",
      "HR consulting UK Ltd",
      "headhunting company formation UK",
      "UK company for talent agencies",
    ],
    audience:
      "Recruitment agencies, headhunters and advisory HR services.",
  },

  "real-estate": {
    navLabel: "Real estate & property",
    shortLabel: "Real estate",
    h1: "UK company for real estate and property investment",
    lead:
      "International brokers and small property investors often use a UK Ltd for structuring and cross-border advisory invoices. We incorporate via ACSP with Companies House; buying UK property has separate tax and conveyancing requirements.",
    seoTitle: "UK Company for Real Estate & Property Investment | Formation",
    seoDescription:
      "Form a UK Ltd for real estate brokerage or simple investment structures: electronic filing, London address and clear company documents.",
    keywords: [
      "real estate UK company",
      "property investment UK Ltd",
      "property company formation UK",
      "UK company for estate agents",
    ],
    audience:
      "International property brokers, investors and small portfolio managers.",
  },

  "logistics-shipping": {
    navLabel: "Logistics & shipping",
    shortLabel: "Logistics & shipping",
    h1: "UK company for logistics, shipping and delivery services",
    lead:
      "Freight forwarders and international delivery brokers commonly register a UK Limited company for carrier contracts and client billing. Filing is with Companies House via ACSP; local carrier licences remain separate where required.",
    seoTitle: "UK Company for Logistics & Shipping Brokers | Formation",
    seoDescription:
      "Register a UK Ltd for logistics and shipping: electronic filing, London address and a clear entity for freight contracts and invoices.",
    keywords: [
      "logistics UK company",
      "shipping broker UK Ltd",
      "freight forwarding company formation",
      "UK company for delivery services",
    ],
    audience:
      "Freight brokers, international delivery services and shipment consolidators.",
  },

  "construction-contracting": {
    navLabel: "Construction & contracting",
    shortLabel: "Construction",
    h1: "UK company for construction contracting and engineering services",
    lead:
      "Engineering offices and cross-border contractors use a UK Ltd for consultancy invoices and supply contracts. We register the company at Companies House via ACSP; on-site local contractor classifications are a separate requirement.",
    seoTitle: "UK Company for Construction & Engineering Contracting",
    seoDescription:
      "Form a UK Ltd for construction and engineering services: Companies House via ACSP, London address and a contracting entity for cross-border work.",
    keywords: [
      "construction company UK",
      "engineering contracting UK Ltd",
      "contractor company formation UK",
      "UK company for construction consultants",
    ],
    audience:
      "Engineering offices, contractors and cross-border construction consultants.",
  },

  "medical-consulting": {
    navLabel: "Health & medical consulting",
    shortLabel: "Health consulting",
    h1: "UK company for health consulting (non-licensed clinics)",
    lead:
      "Health management consultants and medical education providers often incorporate a UK Ltd for B2B contracts — not as a substitute for clinical licences. Formation is filed with Companies House via ACSP; regulated clinical practice needs a different path.",
    seoTitle: "UK Company for Health & Medical Consulting | Non-Clinical",
    seoDescription:
      "British company for non-clinical health consulting and medical education: electronic filing, London address and clear activity description for banks.",
    keywords: [
      "health consulting UK company",
      "medical education UK Ltd",
      "healthcare management company formation",
      "UK company for health advisers",
    ],
    audience:
      "Health management consultants, continuing medical education and health information platforms.",
  },

  "import-export": {
    navLabel: "Import & export",
    shortLabel: "Import & export",
    h1: "UK company for import, export and international trade",
    lead:
      "Importers, exporters and wholesale traders use a UK Limited company for contracts, letters of credit counterparts and international payments. We incorporate via ACSP at Companies House; prohibited goods and undocumented brokerage are not supported.",
    seoTitle: "UK Company for Import & Export Trading | Formation Package",
    seoDescription:
      "Form a UK Ltd for import/export and international wholesale: electronic filing, London address and a clear trading entity for documented deals.",
    keywords: [
      "import export UK company",
      "international trade UK Ltd",
      "wholesale trading company formation",
      "UK company for exporters",
    ],
    audience:
      "Import/export traders, brokers and international wholesale businesses.",
  },

  "holding-investments": {
    navLabel: "Holding & investment companies",
    shortLabel: "Holding & investment",
    h1: "UK holding or investment company formation",
    lead:
      "Founders who need an ownership or investment vehicle — not a day-to-day shop — often form a UK Ltd as a holding structure. Filing is with Companies House via ACSP; tax structuring should be reviewed with your own adviser and a company does not grant UK residency.",
    seoTitle: "UK Holding & Investment Company Formation | Ltd Structure",
    seoDescription:
      "Register a UK Limited holding or investment company: electronic filing, London address and a clear ownership entity — not a visa or residency route.",
    keywords: [
      "UK holding company",
      "investment company formation UK",
      "UK Ltd holding structure",
      "British investment company",
    ],
    audience:
      "Anyone needing an ownership or investment entity rather than a daily trading shop.",
  },

  "design-creative": {
    navLabel: "Design & creative studios",
    shortLabel: "Design & creative",
    h1: "UK company for designers and creative studios",
    lead:
      "Graphic, UI/UX and motion studios invoice clients through a UK Ltd for a professional contracting party and business banking. We register the company with Companies House remotely.",
    seoTitle: "UK Company for Designers & Creative Studios | Formation",
    seoDescription:
      "Form a UK Ltd for design and creative studios: electronic filing, London address and a clear entity for client projects and retainers.",
    keywords: [
      "design studio UK company",
      "creative agency UK Ltd",
      "UI UX company formation UK",
      "UK company for designers",
    ],
    audience:
      "Graphic designers, UI/UX, motion designers and small creative studios.",
  },

  "law-office-expansion": {
    navLabel: "Law-office expansion",
    shortLabel: "Law offices",
    h1: "A UK company for Egyptian law offices serving clients abroad",
    lead:
      "An Egyptian in London is rarely looking for someone to appear in an English court. They want a lawyer who can explain a matter in Egypt and take a paid brief: one session, a short package, or a monthly follow-up. A UK company is the contracting party, the invoice, and a London registered office. Advocacy in Egypt stays with lawyers licensed there. Companies House registration is not a licence to practise law.",
    seoTitle: "UK Company for Law-Office Expansion | £1000 Package",
    seoDescription:
      "£1000: UK Ltd and a London address so an Egyptian law office can invoice paid consultations for clients in Britain about matters in Egypt. Not a practising certificate.",
    keywords: [
      "UK company for a law office",
      "paid legal consultation UK invoice",
      "London registered office for lawyers",
      "Egyptian law firm UK company",
    ],
    audience:
      "Owners of law offices in Egypt who want to sell paid advice and file-monitoring to Egyptians in Britain, while licensed lawyers in Egypt keep court representation.",
    sicHint:
      "We use a business-support or management-consultancy code, not a regulated legal-practice code for solicitors in England and Wales.",
    benefits: [
      "Paid online consultations for clients in Britain about matters in Egypt, invoiced by the UK company",
      "Three offers you can price: a single session, a bundle of sessions, or a monthly file review",
      "A London registered office for one year, so the office is a company with an address, not only a phone number",
      "Fees collected in the company name, separate from the personal account of the Egypt office",
      "Referral terms with an accountant, estate agent or translator in Britain, kept apart from case files",
      "A paid community briefing on procedures in Egypt, sold as attendance, not as a UK practising right",
      "A director service address so the home address stays off the public register",
      "A certificate and company number to show a partner or a financial institution, whose own decision still stands",
    ],
    whenItFits: [
      "You already run a licensed office in Egypt and your audience includes Egyptians living in Britain",
      "You will sell an opinion, a consultation or written monitoring about procedures in Egypt",
      "You want a sterling invoice and a contract before you advertise paid sessions",
      "One or more partners in the Egypt office will be shareholders of the UK company",
    ],
    whenItDoesNot: [
      "You want the title of solicitor, or rights of audience in the courts of England and Wales",
      "You want a client meeting room in London; a registered office receives official mail and is not a consulting suite",
      "Your advert would say you are licensed to practise law in Britain",
      "No lawyer licensed in Egypt will take the matter if it moves from advice to a claim",
      "You expect a visa, or a bank account, merely because the company number is issued",
    ],
    sections: [
      {
        title: "Work you can actually sell",
        body: "The company does not deliver clients. It makes the offer payable. These are the jobs an Egyptian office typically contracts with someone living in Britain. The subject is Egypt, not the law of England:",
        bullets: [
          "A paid video session on an estate in Cairo for a client in London, invoiced by the UK company",
          "A monthly watch on a flat sale in Egypt, with a written note every two weeks until registration",
          "A first session on a family dispute, then a separate power of attorney to a lawyer licensed in Egypt if the client proceeds",
          "A written review of an Egyptian supply contract for a trader in Birmingham, scoped as advice, not as advocacy",
          "A paid community session on what to do after a death in Egypt, sold as seats and a defined topic",
          "A referral arrangement with an accountant in Britain who sends Egyptian clients for inheritance consultations, for a fee you both agree",
        ],
      },
      {
        title: "The paid online consultation",
        body: "The product a client in Britain understands is a time, a written scope and a price in sterling. Sell one session, three sessions, or a monthly retainer on a live file. The UK company is the party on the contract and the invoice. The opinion stays inside the lawyer’s existing licence and the client’s matter in Egypt. If the file needs a court or a government office in Egypt, the power of attorney goes to a lawyer licensed there. The UK company is not the advocate.",
      },
      {
        title: "What the client in Britain sees",
        bullets: [
          "A company number and a certificate, not only a personal name",
          "A London registered office on the invoice and on the introduction",
          "A fee paid to a company, in a currency they already use",
          "A scope clause: advice on a matter in Egypt, not representation in a British court",
          "A named route if the question becomes a claim in Egypt",
        ],
      },
      {
        title: "What the London address is for",
        body: "The registered office receives Companies House mail and appears on the public register and on your invoices. The director service address keeps the home address unpublished. Neither is a room where clients sit. Hourly meeting space, if you need it later, is a different service and is not in this package.",
      },
      {
        title: "The professional line we do not cross",
        body: "A Companies House filing is commercial. It does not create a right to practise in England and Wales, it does not replace bar admission in Egypt, and it does not authorise advocacy. Reserved work there includes rights of audience, the conduct of litigation, certain property and probate instruments, notarial acts, and regulated immigration advice. Advertising must not call the office a firm of solicitors. The Egyptian bar rules remain the office’s own review. We check the company name so the file is not presented as a licensed firm; words such as Solicitors are often refused or delayed.",
      },
      {
        title: "The first week after the company number",
        bullets: [
          "Turn on the registered office and the director service address, and put both on the invoice",
          "Publish three prices: one session, a bundle, and a monthly review, with one fixed sentence that the scope is Egypt",
          "Agree Corporation Tax and annual accounts with an accountant; tax in Egypt is a separate path",
          "Do not start reserved work in England and Wales, and do not promise a visa or a bank account",
          "Note the first Confirmation Statement. Filing itself runs through an ACSP; the role is described at /acsp",
        ],
      },
    ],
    package: {
      name: "Law-office expansion — formation and London address",
      price: "£1000",
      priceNote:
        "Eteform’s fee covers formation, a London registered office for one year, and a director service address for one year. The Companies House fee (£100) is paid separately. The package does not include a licence to practise, client advocacy, or a financial account. Any account decision sits with that institution after its own checks. The company is usually registered within 24 hours (per GOV.UK) after a complete file and payment; that describes the process, it is not a promised day.",
      duration: "The company is usually registered within 24 hours (per GOV.UK) after the file and payment are complete",
      bestFor:
        "An Egyptian law office that wants a sterling invoice and a London address for paid advice to clients in Britain",
      includes: [
        "UK private limited company filed at Companies House through an ACSP",
        "Digital certificate of incorporation and company number",
        "London registered office for one year",
        "Director service address for one year",
        "An activity description that matches a commercial presence, not a UK law licence",
        "Name check so the company is not filed as a regulated law firm",
        "Arabic support until the documents are issued",
        "Reminder for the first Confirmation Statement",
      ],
      notIncluded: [
        "A licence to practise law in Britain or in Egypt",
        "Advocacy, client representation, or running a case",
        "A meeting room or a staffed office in London",
        "Membership of a bar or a regulator",
        "A bank account or card payments (the provider decides)",
        "Tax filings; those sit with your accountant",
      ],
      documents: [
        "A valid passport for each director and shareholder",
        "Recent proof of address",
        "A photo if the ACSP identity check asks for one",
      ],
      dataNeeded: [
        "The Egypt office name and a short description of the advice you will sell",
        "Two or three English name options that do not imply a solicitor’s practice",
        "Directors, shareholders and share splits",
        "Country of residence, email and WhatsApp",
        "Confirmation that court work in Egypt stays with a licensed lawyer",
      ],
      timeline: [
        {
          title: "Scope and name",
          detail: "We read the activity wording and the name so the file is not a claim to a British practising right",
        },
        {
          title: "Identity",
          detail: "Remote ACSP checks, then the incorporation filing",
        },
        {
          title: "Usually within 24 hours (GOV.UK)",
          detail: "Company number and certificate once the file is complete",
        },
        {
          title: "First invoices",
          detail: "London address goes on the invoice, and you publish session, bundle and monthly prices",
        },
      ],
    },
    faqs: [
      {
        id: "law1",
        question: "Can I charge a client in Britain for an online consultation about a matter in Egypt?",
        answer:
          "That is the ordinary commercial use: a contract, a scope and an invoice from the UK company, about Egypt. If the matter needs a court or an authority in Egypt, a lawyer licensed there takes the power of attorney. The company does not make you a lawyer licensed in Britain.",
      },
      {
        id: "law2",
        question: "Do I become a solicitor, or can I appear in a British court?",
        answer:
          "No. The package forms a company and provides a registered office. The title of solicitor and rights of audience are a different professional authorisation. They do not come from Companies House.",
      },
      {
        id: "law3",
        question: "Which work stays outside this company?",
        answer:
          "Rights of audience and the conduct of litigation in England and Wales, reserved property and probate instruments, notarial acts, and regulated immigration advice. Also any advert that implies a British practising right. A claim in Egypt is handled by a lawyer licensed in Egypt.",
      },
      {
        id: "law4",
        question: "Is the London address a place where clients visit me?",
        answer:
          "No. It is the registered office for official mail, the public register and invoices, plus a director service address that keeps your home off that register. It is not a meeting room.",
      },
      {
        id: "law5",
        question: "Does a bank account or card checkout open on its own?",
        answer:
          "No. The company number, certificate and address are documents in the file. Acceptance is the institution’s decision after its checks. We do not promise a bank or a payment gateway.",
      },
      {
        id: "law6",
        question: "How do I collect the consultation fee?",
        answer:
          "After formation the invoice carries the company name, number and London address. How the client pays depends on the account or tool an institution later accepts. Opening that account is not part of this package.",
      },
      {
        id: "law7",
        question: "How is this different from my bar admission in Egypt?",
        answer:
          "Admission in Egypt is what authorises practice and representation there. The UK company is how you contract and invoice a client who lives abroad. Neither replaces the other, and the bar rules in Egypt remain for the office to follow.",
      },
      {
        id: "law8",
        question: "Do I have to travel to London to incorporate?",
        answer:
          "No. Identity checks and filing are remote through an ACSP. The London address is the company’s registered office, not your home.",
      },
      {
        id: "law9",
        question: "Can my partners be shareholders?",
        answer:
          "Yes. More than one director and shareholder is normal, with the split you agree. Each person needs a passport and proof of address for the identity check.",
      },
      {
        id: "law10",
        question: "What about tax and VAT?",
        answer:
          "Profits of the UK company can be within Corporation Tax, and annual accounts are required. Tax in Egypt is a separate question. VAT registration does not start automatically on incorporation; it is reviewed if taxable sales grow. This is orientation, not advice in place of an accountant in each country.",
      },
      {
        id: "law11",
        question: "Can the company be called Law or Solicitors?",
        answer:
          "Usually not. Names that imply a regulated practice are often refused or delayed at Companies House. We review the options so the name describes a commercial presence, not a licence.",
      },
      {
        id: "law12",
        question: "May I advertise to clients in Britain?",
        answer:
          "You may describe paid advice on matters in Egypt, provided the advert does not say you are licensed to appear in Britain or that you are a solicitor. The scope clause in the contract is what both sides rely on.",
      },
      {
        id: "law13",
        question: "What does £1000 buy, and how long does it take?",
        answer:
          "The Eteform fee is £1000 for formation, the London registered office for one year, and the director service address for one year. The Companies House fee of £100 is separate. After a complete file and payment, the company is usually registered within 24 hours (per GOV.UK). That is a description of the process, not a promised date. Case fees and professional licences are not included.",
      },
      {
        id: "law14",
        question: "What should I prepare in the first week?",
        answer:
          "An invoice with the number and the London address, three published prices, one sentence that the service is advice on Egypt and not representation in Britain, and a date with an accountant for the annual filings. Do not start reserved work, and do not promise a visa.",
      },
      {
        id: "law15",
        question: "Does the company give me a visa?",
        answer:
          "No. Registration is separate from immigration. Any visa route has its own Home Office rules and is outside this package.",
      },
      {
        id: "law16",
        question: "Who appears on the public register?",
        answer:
          "The director and shareholder names appear. The home address does not, if a director service address is used. The company’s registered office is the London address.",
      },
      {
        id: "law17",
        question: "The client wants a formal power of attorney, not only advice. Where is that completed?",
        answer:
          "The consultation and the monitoring can be contracted through the UK company. The power of attorney and any advocacy in Egypt are completed inside the licensed office under the professional rules there. The right to appear does not move to the UK company.",
      },
      {
        id: "law18",
        question: "How do I order?",
        answer:
          "Start from this page and mention law-office expansion, so the name and the activity description match this commercial scope and not a professional licence.",
      },
    ],
  },

  "pharmaceutical-consulting": {
    navLabel: "Pharmaceutical consulting",
    shortLabel: "Pharmacist consulting",
    h1: "Pharmaceutical consultations on weight-loss medicines and diet plans",
    lead:
      "A licensed pharmacist, in any country, can sell advice rather than a box of medicine. A client whose doctor has already prescribed a weight-loss medicine, or who wants a diet plan alongside that care, pays for the session on an invoice from a UK company with a London registered office. The company does not dispense, import or ship the medicine, and it does not promise weight loss. The pharmacist’s existing licence stays the licence.",
    seoTitle: "UK Company for Pharmacist Weight-Management Consultations | £1150",
    seoDescription:
      "£1150 package for a licensed pharmacist: a UK company to invoice consultations on weight-loss medicines and diet plans. Formation is not a pharmacy licence and not a weight-loss promise.",
    keywords: [
      "pharmacist UK company",
      "weight loss medicine consultation",
      "diet plan consulting company UK",
      "licensed pharmacist invoice UK",
    ],
    audience:
      "Pharmacists already licensed somewhere in the world who want to contract paid consultations on weight-loss medicines and diet programmes, without dispensing or selling the medicine.",
    sicHint:
      "We use a professional or consulting activity code, not a retail-pharmacy code that implies a dispensary. The description must match advice, not supply.",
    benefits: [
      "A paid online consultation on a weight-loss medicine a doctor has prescribed, or on a diet plan that sits beside that care",
      "A sterling invoice in the company name, not in a personal name",
      "A London registered office for one year, visible before the client pays",
      "Three offers: one session, a monthly follow-up, or a diet plan with a fixed length",
      "A clinic arrangement that refers patients for counselling after the doctor writes the prescription, not for you to sell the drug",
      "International consulting fees kept apart from a personal account",
      "A director service address so the home address stays off the public register",
      "A certificate and company number to introduce the service; any financial account remains that institution’s decision",
    ],
    whenItFits: [
      "You are a licensed pharmacist and you want to sell your time, not the medicine",
      "Your clients already have a doctor’s prescription, or they want a written diet plan",
      "The contract will say the prescription is the doctor’s, and that you do not dispense or ship the medicine",
      "You want a sterling invoice before you advertise the sessions",
    ],
    whenItDoesNot: [
      "You want a UK pharmacy premises licence, or the right to dispense prescriptions in Britain",
      "You will advertise a prescription-only medicine to the public in Britain",
      "You will sell, store or ship the injections or tablets through the company",
      "You will promise a number of kilograms or a guaranteed result",
      "You expect a visa, or a bank account, because a company number was issued",
    ],
    sections: [
      {
        title: "Work you can sell after formation",
        body: "The company makes the consultation billable. The medicine stays where a licensed dispenser in the client’s country supplies it. These are examples of advice, not of a sale:",
        bullets: [
          "An online session for a patient in London whose doctor prescribed a weight-loss medicine: how to take it as written, and which signs mean they should go back to that doctor",
          "A monthly check on adherence to the medicine and the diet, with a short note, and no change to the prescription",
          "A written diet plan for two weeks or a month, priced in advance, described as a food plan and not as a cure for obesity",
          "A session with a family member explaining the first weeks, inside what the pharmacist’s own licence allows",
          "An arrangement with a clinic that refers patients for an Arabic-language counselling session after the doctor has written the prescription",
          "A review of other medicines a patient is taking with the weight-loss drug, with a note back to the doctor if there is a clash, not a replacement prescription",
        ],
      },
      {
        title: "What is sold, and what is not shipped",
        body: "The product is the pharmacist’s time: a session, a bundle, or a diet plan with a start and an end. The UK company is the party on the contract and the invoice. If a medicine is involved, a licensed pharmacy in the client’s country dispenses it against the doctor’s prescription. This package does not create a pharmacy, a warehouse or a shipping line.",
      },
      {
        title: "Advertising",
        body: "In Britain, advertising a prescription-only medicine to the public is not allowed. Do not name the medicine in the advert, and do not show the injection as a product for sale. An acceptable advert describes a pharmacist consultation or a diet plan, and leaves the prescription to the doctor. Any promise of weight lost, or of a guaranteed result, stays out of the advert and out of the contract.",
      },
      {
        title: "The professional line",
        body: "A Companies House filing is commercial. It does not make you a pharmacist licensed in Britain, it does not give a right to dispense, and it does not add a prescribing right you do not already hold where you practise. If your licence is counselling only, the contract is written to that scope. Your own regulator remains your review. We check the company name so it does not present a dispensary; words such as Pharmacy are often delayed or refused.",
      },
      {
        title: "The London address",
        body: "The registered office is for official mail, invoices and the public register. The director service address keeps the home address unpublished. Neither is a pharmacy counter or a clinic where a patient collects medicine.",
      },
      {
        title: "The first week after the company number",
        bullets: [
          "Put the number and the London address on the consultation invoice, with one fixed sentence: the prescription is the doctor’s, and the company does not dispense",
          "Price three offers — a session, a monthly follow-up, and a diet plan — without naming a prescription medicine in the advert",
          "Agree Corporation Tax and accounts with an accountant; tax in the country of your licence is separate",
          "Do not buy stock, and do not promise the patient a result",
          "Note the first Confirmation Statement. Filing runs through an ACSP; the role is described at /acsp",
        ],
      },
    ],
    package: {
      name: "Pharmacist consulting — formation and London address",
      price: "£1150",
      priceNote:
        "Eteform’s fee covers formation, a London registered office for one year, and a director service address for one year. The Companies House fee (£100) is paid separately. Dispensing, shipping, a pharmacy licence and any weight-loss result are not included. A financial account, if any, is that institution’s decision. The company is usually registered within 24 hours (per GOV.UK) after a complete file and payment; that describes the process, not a promised day.",
      duration: "The company is usually registered within 24 hours (per GOV.UK) after the file and payment are complete",
      bestFor:
        "A licensed pharmacist who wants a UK company to invoice weight-management consultations and diet plans",
      includes: [
        "UK private limited company filed at Companies House through an ACSP",
        "Digital certificate and company number",
        "London registered office for one year",
        "Director service address for one year",
        "A name and description review so the file is not presented as a dispensing pharmacy",
        "Arabic support until the documents are issued",
        "Reminder for the first Confirmation Statement",
      ],
      notIncluded: [
        "A pharmacist licence or a right to dispense in Britain or in your own country",
        "Buying, storing or shipping weight-loss medicines",
        "Advertising a prescription-only medicine to the public",
        "Any promise of weight lost",
        "A bank account or card payments",
      ],
      documents: [
        "A valid passport for each director and shareholder",
        "Recent proof of address",
        "Evidence that you are a licensed pharmacist where you practise, so we can match the description — we do not issue that licence",
      ],
      dataNeeded: [
        "Country of licence and a short description of the consultation you will sell",
        "English name options that do not imply a dispensary",
        "Directors, shareholders and share splits",
        "Confirmation that the company will not ship medicine",
        "Email and WhatsApp",
      ],
      timeline: [
        {
          title: "Description review",
          detail: "We check that the activity is consultation, not supply, and that the name does not claim a pharmacy",
        },
        {
          title: "Identity",
          detail: "Remote ACSP checks, then the incorporation filing",
        },
        {
          title: "Usually within 24 hours (GOV.UK)",
          detail: "Company number and certificate once the file is complete",
        },
        {
          title: "First invoices",
          detail: "The London address goes on the invoice, with three prices for the session, the follow-up and the diet plan",
        },
      ],
    },
    faqs: [
      {
        id: "ph1",
        question: "Who is this package for?",
        answer:
          "A pharmacist who is already licensed in some country and wants to contract paid consultations. The package does not license someone who is not a pharmacist, and it does not move a licence from one country to another.",
      },
      {
        id: "ph2",
        question: "Can I sell or ship the weight-loss medicine?",
        answer:
          "No. The company is for invoicing the consultation and the diet plan. Dispensing, shipping and storage sit outside the package and follow the pharmacy rules of the country that supplies the medicine, not the fact of incorporation.",
      },
      {
        id: "ph3",
        question: "May I advertise the name of a weight-loss medicine to the public in Britain?",
        answer:
          "No. Advertising a prescription-only medicine to the public is not allowed in Britain. Advertise the consultation or the diet plan. The medicine’s name belongs in the doctor’s prescription and, if your licence allows, in the session after that prescription exists.",
      },
      {
        id: "ph4",
        question: "What exactly do I sell?",
        answer:
          "A consultation, a monthly adherence review, or a diet plan with a stated length. You may explain a medicine the patient’s doctor has prescribed, inside your own licence, without changing that prescription or dispensing the medicine.",
      },
      {
        id: "ph5",
        question: "Does this make me a pharmacist licensed in Britain?",
        answer:
          "No. A Companies House registration does not admit you to the British pharmacy regulator and does not give a right to dispense there.",
      },
      {
        id: "ph6",
        question: "Can I prescribe the weight-loss medicine myself?",
        answer:
          "Only if your current licence, where you practise, already allows prescribing. The company does not add that authority. If your licence is counselling only, the contract is written to that scope.",
      },
      {
        id: "ph7",
        question: "May I promise a weight-loss result?",
        answer:
          "No. No kilograms, no guaranteed duration, no guaranteed result. A diet plan is a food plan and follow-up. The medicine remains the doctor’s and the patient’s decision.",
      },
      {
        id: "ph8",
        question: "Is the London address a pharmacy or a clinic?",
        answer:
          "No. It is a registered office for mail and invoices, plus a director service address that keeps your home off the register. Patients do not collect medicine there.",
      },
      {
        id: "ph9",
        question: "What does £1150 cover, and how long does it take?",
        answer:
          "The Eteform fee is £1150 for formation, the London registered office for one year, and the director service address for one year. The Companies House fee of £100 is separate. After a complete file, the company is usually registered within 24 hours (per GOV.UK). That is a description, not a promised date.",
      },
      {
        id: "ph10",
        question: "Do I travel, and can a colleague be a shareholder?",
        answer:
          "Formation is remote. More than one pharmacist can be a director or shareholder. Each person needs a passport and proof of address.",
      },
      {
        id: "ph11",
        question: "What about tax?",
        answer:
          "Profits of the UK company can fall within Corporation Tax, and annual accounts are required. Tax in the country of your licence is separate. VAT registration does not start automatically. Ask an accountant in each country; this is orientation, not tax advice.",
      },
      {
        id: "ph12",
        question: "Can the company be called Pharmacy?",
        answer:
          "Usually not. A name that implies a dispensary is often refused or delayed. We review the options so the name describes consultation, not supply.",
      },
      {
        id: "ph13",
        question: "Does a bank account open with the company?",
        answer:
          "No. The number, certificate and address are documents in the file. Acceptance is the institution’s decision. We do not promise an account or a card checkout.",
      },
      {
        id: "ph14",
        question: "How do I order?",
        answer:
          "Start from this page and mention pharmaceutical consulting, so the description is matched to advice and not to dispensing.",
      },
    ],
  },

  "medical-tourism-coordination": {
    navLabel: "Clinic-travel coordination",
    shortLabel: "Clinic travel",
    h1: "A UK company for coordinators who book care at a licensed clinic",
    lead:
      "The coordinator books the appointment, translates the report, handles the admin on arrival, and invoices a sterling fee from a UK company with a London registered office. Diagnosis and treatment stay with the licensed clinic in the country of care. The company does not practise medicine, promise an outcome, or issue a visa.",
    seoTitle: "UK Company for Clinic-Travel Coordinators | £1250",
    seoDescription:
      "£1250 package for a coordinator: a UK company to invoice appointment booking and report translation. Formation is not a clinic licence and not a treatment promise.",
    keywords: [
      "clinic travel coordinator UK company",
      "medical travel coordination invoice",
      "licensed clinic appointment booking company",
      "medical report translation UK company",
    ],
    audience:
      "Coordinators in Egypt, the Gulf and Turkey, and offices that help patients travel to a licensed clinic, without practising medicine.",
    sicHint:
      "We use an administrative or service-introduction code, not a hospital or clinic code. The description must match coordination, not treatment.",
    benefits: [
      "A sterling coordination invoice in the company name, not in a personal name",
      "A London registered office for one year, visible before the patient pays",
      "Three published offers: report translation, appointment booking, or admin support on arrival day",
      "A patient contract stating that diagnosis and treatment belong to the licensed clinic",
      "A written clinic fee, shown to the patient, only where that country’s law allows it",
      "Coordination fees kept apart from a personal account",
      "A director service address so the home address stays off the public register",
      "A certificate and company number to introduce the service; any financial account remains that institution’s decision",
    ],
    whenItFits: [
      "You already book appointments or translate reports for patients travelling to a licensed clinic",
      "The contract will say you do not diagnose, treat, or promise an outcome",
      "The fee is printed on the invoice, not a commission the contract hides from the patient",
      "You want a sterling invoice before you advertise the service",
    ],
    whenItDoesNot: [
      "You want a clinic or hospital licence, or Care Quality Commission registration in England",
      "You will diagnose, prescribe, or enter a treatment room in a clinical role",
      "You will promise an outcome, a hospital’s acceptance, or a visa",
      "You sell flights and accommodation together to people in Britain",
      "You pay a doctor for patient referrals, or take a hidden commission",
      "You expect a bank account the moment the company number is issued",
    ],
    sections: [
      {
        title: "What a coordinator can invoice after formation",
        body:
          "The company makes coordination billable. Treatment stays where a licensed clinic provides it. These are admin examples, not medical practice:",
        bullets: [
          "A patient living in London wants dental implants at a licensed clinic in Cairo: translate the report, book the appointment, invoice the coordination fee. The clinical contract stays with the clinic",
          "A Gulf family wants an appointment at a private hospital in London: gather and translate papers, and follow reception. No diagnosis, and no promise the hospital will accept the case",
          "A priced translation of a medical report from Arabic into English before travel, with no treatment opinion",
          "Admin support on arrival day: meet the patient, interpret at reception, and explain registration. Not a clinical role in the treatment room",
          "A clinic pays a disclosed introduction fee, written into the patient’s contract, only where that country’s law allows it. If the law forbids it, it is not taken",
          "A monthly invoice for an office that introduces patients to more than one licensed clinic, covering admin fees, not the procedure",
        ],
      },
      {
        title: "What you sell, and what stays with the clinic",
        body:
          "The product is the coordinator’s time: a translation, an appointment booking, or admin support with a start and an end. The UK company is the party on that invoice. Diagnosis, the treatment plan, surgery and medicine stay with the licensed clinic and with whoever holds a licence to practise there. This package does not create a clinic or a hospital.",
      },
      {
        title: "Fees the contract must show",
        body:
          "The patient sees the coordination price before paying. If a clinic pays an introduction fee, that amount is written in the same contract, and only where the clinic’s country allows it. Do not pay a doctor for referrals, and do not take a commission the contract hides. Advertising describes booking and translation. It does not call the company a hospital, and it does not promise a treatment result.",
      },
      {
        title: "The professional limit",
        body:
          "Companies House registration is a commercial step. It does not give you a clinic licence, Care Quality Commission registration in England, or the status of a doctor. If your home country requires a local medical-travel licence, the UK company does not replace it. Selling flights and accommodation together to people in Britain can require traveller-protection permission, and that sits outside this package. We review the name so it does not imply a hospital; words such as Hospital or Clinic are often refused or delayed.",
      },
      {
        title: "The London address",
        body:
          "The registered office is for official mail, invoices and the public register. The director service address keeps the home address off that register. Neither address is a clinic, a waiting room, or a place where a patient is treated.",
      },
      {
        title: "The first week after the company number",
        bullets: [
          "Put the number and the address on the coordination invoice, with a fixed line: diagnosis and treatment stay with the licensed clinic, and the company does not practise medicine",
          "Price three offers: report translation, appointment booking, and admin support, with no outcome promise and no visa promise",
          "Agree Corporation Tax and accounts with an accountant; tax where you work is a separate path",
          "Do not advertise the company as a hospital, and do not pay for patient referrals",
          "Note the first Confirmation Statement. Filing is through an ACSP agent; the role is explained at /acsp",
        ],
      },
    ],
    package: {
      name: "Clinic-travel coordination — formation and address",
      price: "£1250",
      priceNote:
        "The Eteform fee covers formation, a London registered office for one year, and a director service address for one year. The Companies House fee (£100) is paid separately. The package does not include a clinic licence, treatment, a visa, or an outcome. Any financial account is that institution’s decision after its own checks. The company is usually registered within 24 hours (per GOV.UK) after a complete file. That describes the process; it is not a promised day.",
      duration: "The company is usually registered within 24 hours (per GOV.UK) after documents and payment are complete",
      bestFor:
        "A coordinator who wants a UK company to invoice appointment booking and report translation",
      includes: [
        "Formation of a UK private limited company at Companies House through an ACSP agent",
        "A digital certificate of incorporation and the company number",
        "A London registered office for one year",
        "A director service address for one year",
        "A name and description review so the file is not presented as a hospital or clinic",
        "Arabic support until the documents are issued",
        "A reminder for the first Confirmation Statement (CS01)",
      ],
      notIncluded: [
        "A clinic licence or Care Quality Commission registration in England",
        "Diagnosis, treatment, surgery, or prescribing",
        "A visa, a promise of hospital acceptance, or a promise of a treatment result",
        "A flight-and-hotel package, and traveller-protection permission if it applies",
        "Acceptance of a financial account (the institution decides)",
      ],
      documents: [
        "A valid passport for each director and shareholder",
        "Recent proof of address",
        "A short description of the coordination you will sell, so we can review the wording, not so we can issue a medical licence",
      ],
      dataNeeded: [
        "The clinic’s country and the service: translation, an appointment, or admin support",
        "A proposed English name that does not imply a hospital or clinic",
        "Directors, shareholders and share percentages",
        "Confirmation that the clinical contract stays with the licensed clinic",
        "Email and WhatsApp",
      ],
      timeline: [
        {
          title: "Description review",
          detail: "We check that the activity is coordination, not treatment, and that the name does not claim a hospital",
        },
        {
          title: "Identity checks",
          detail: "The ACSP route, then the formation filing",
        },
        {
          title: "Usually within 24 hours (GOV.UK)",
          detail: "The company number and certificate after a complete file",
        },
        {
          title: "After formation",
          detail: "The address on the invoice, and three prices for translation, booking and admin support",
        },
      ],
    },
    faqs: [
      {
        id: "mt1",
        question: "Who is this package for?",
        answer:
          "For someone who books appointments or translates reports for patients travelling to a licensed clinic. It does not license a doctor, and it does not move a clinic licence from one country to another.",
      },
      {
        id: "mt2",
        question: "Do I become a clinic or a hospital in Britain?",
        answer:
          "No. Companies House registration does not give you a clinic licence, Care Quality Commission registration in England, or a London clinic at the registered office.",
      },
      {
        id: "mt3",
        question: "Can I diagnose, or promise a result?",
        answer:
          "No. No diagnosis, no treatment plan, no guaranteed number of sessions, and no promised result. A medical opinion comes from a licensed doctor at a licensed clinic.",
      },
      {
        id: "mt4",
        question: "What exactly do I sell?",
        answer:
          "A priced report translation, an appointment at a clinic the patient chose or that you identified clearly, or admin support on arrival day. The invoice is for that coordination, not for the procedure.",
      },
      {
        id: "mt5",
        question: "Can I take a fee from the clinic?",
        answer:
          "Only if the clinic’s country allows it, and the amount is written in a contract the patient can read. No hidden commission, and no payment to a doctor for referrals. If local law forbids it, the patient alone pays the fee.",
      },
      {
        id: "mt6",
        question: "Do I get a medical visa, or a guaranteed hospital place?",
        answer:
          "No. A visa is the immigration authority’s decision, and acceptance is the clinic’s decision. The company promises neither.",
      },
      {
        id: "mt7",
        question: "Is the London address a clinic?",
        answer:
          "No. It is a registered office for mail and invoices, plus a director service address that keeps your home off the register. Patients are not examined or treated there.",
      },
      {
        id: "mt8",
        question: "Can I sell flights and a hotel with the appointment?",
        answer:
          "This package is for admin coordination, not for a flight-and-hotel package. Selling both together to people in Britain can require traveller-protection permission, which is outside this price.",
      },
      {
        id: "mt9",
        question: "What does £1250 cover, and how long does it take?",
        answer:
          "The Eteform fee is £1250 for formation, the London registered office for one year, and the director service address for one year. The Companies House fee of £100 is separate. After a complete file, the company is usually registered within 24 hours (per GOV.UK). That is a description, not a promised date.",
      },
      {
        id: "mt10",
        question: "Do I travel, and can a colleague be a shareholder?",
        answer:
          "Formation is remote. More than one coordinator can be a director or shareholder. Each person needs a passport and proof of address.",
      },
      {
        id: "mt11",
        question: "What about tax?",
        answer:
          "Profits of the UK company can fall within Corporation Tax, and annual accounts are required. Tax where you work is separate. VAT registration does not start automatically. Ask an accountant in each country; this is orientation, not tax advice.",
      },
      {
        id: "mt12",
        question: "Can the company be called Hospital or Clinic?",
        answer:
          "Usually not. A name that implies a hospital or clinic is often refused or delayed. We review the options so the name describes coordination, not treatment.",
      },
      {
        id: "mt13",
        question: "Does a bank account open with the company?",
        answer:
          "No. The number, certificate and address are documents in the file. Acceptance is the institution’s decision. We do not promise an account or a card checkout.",
      },
      {
        id: "mt14",
        question: "How do I order?",
        answer:
          "Start from this page and mention clinic-travel coordination, so the description is matched to coordination and not to a clinic licence.",
      },
    ],
  },

  "fire-pump-white-label": {
    navLabel: "White-label fire pumps",
    shortLabel: "Fire pumps",
    h1: "White-label fire pumps — two packages to choose from",
    lead:
      "Two clear paths for your brand, both at £8000. Core is for formation, factory and the technical file. Complete adds London Chamber of Commerce registration plus FMA, FIA and BAFE memberships with the full operating toolkit. FM Approved and UL Listed fees and laboratory work are handled with those bodies, separate from either package price.",
    seoTitle: "White-Label Fire Pumps | £8000 and £8000 Packages",
    seoDescription:
      "Two white-label fire-pump packages: £8000 Core (formation, factory, technical file) and £8000 Complete with London Chamber, FMA, FIA and BAFE. Compare and choose.",
    keywords: [
      "white label fire pump UK company",
      "FM Approved fire pump brand",
      "UL Listed fire pump manufacturing",
      "FIA BAFE London Chamber fire pumps",
      "FMA fire equipment membership",
    ],
    audience:
      "Investors and distributors launching a white-label fire-pump and parts brand who want to choose the package level by operating readiness and professional memberships.",
    sicHint:
      "We use a pump-manufacturing or fire-equipment wholesale code according to your model (contract manufacture / brand distribution).",
    benefits: [
      "Two packages on one page, £8000 each, with a clear comparison of what each includes",
      "A UK company as the party on contracts and invoices with the white-label factory",
      "Specification file, manufacturing contract and FM Approved / UL Listed pathway",
      "On Complete: London Chamber of Commerce plus FMA, FIA and BAFE",
      "Brand identity, pricing and distribution tools on the Complete package",
      "London registered office and director service address for one year",
    ],
    whenItFits: [
      "You want a fire-pump or parts brand on white label",
      "You are ready to work with a factory and put your mark on the product",
      "You want either a strong Core start or a wider professional-membership path",
    ],
    whenItDoesNot: [
      "You only need a company registration with no product or factory",
      "You want to operate as a certification body or a test laboratory",
      "Your path is an owned factory from day one with no white-label model",
    ],
    sections: [
      {
        title: "How to choose between the two packages",
        body:
          "Both packages are £8000, so choose by what you need included. Core puts your company, factory and technical file on the path. Complete keeps all of that and adds London Chamber of Commerce registration plus FMA, FIA and BAFE memberships, with identity, pricing, distribution and follow-up. The table below shows what each package includes.",
      },
      {
        title: "Memberships in the Complete package",
        bullets: [
          "London Chamber of Commerce and Industry (LCCI)",
          "FMA — Fire Equipment Manufacturers' Association",
          "FIA — Fire Industry Association",
          "BAFE — BAFE Fire Safety Register",
        ],
      },
      {
        title: "FM Approved and UL Listed",
        body:
          "The product certification path: FM Approved from FM Approvals and UL Listed from Underwriters Laboratories. The trade shorthand is FM/UL. We prepare the commercial and technical file; fees and testing sit with those bodies on both packages.",
      },
      {
        title: "Shared order of work",
        bullets: [
          "Company formation, addresses and documents",
          "Product specifications, white-label contract and factory session",
          "FM and UL pathway map and sample coordination when ready",
          "On Complete: Chamber, FMA, FIA and BAFE membership files, then sales tools and follow-up",
        ],
      },
    ],
    package: {
      id: "core",
      name: "Core package — white-label fire pumps",
      price: "£8000",
      priceNote:
        "Eteform fee £8000: formation, documents, initial specifications, white-label contract, factory coordination and an FM/UL pathway map. Companies House fee (£100) separate. FM and UL laboratory fees are handled with those bodies.",
      duration: "Formation usually within 24 hours (GOV.UK) · factory to the agreement timetable",
      bestFor: "A strong start for formation, factory and the technical file",
      badge: "Core",
      includes: [
        "UK private limited formation through an ACSP agent",
        "Certificate of incorporation, company number and core documents",
        "London registered office for one year and director service address for one year",
        "Initial specification file for pumps and parts",
        "White-label manufacturing contract ready to sign",
        "Factory arrangement and a technical session",
        "FM Approved and UL Listed pathway map",
        "Name and description review for fire equipment",
        "Arabic support until documents and the factory framework are in place",
        "Reminder for the first Confirmation Statement (CS01)",
      ],
      notIncluded: [
        "Companies House government fee (£100)",
        "FM Approvals and UL Listed laboratory fees",
        "London Chamber, FMA, FIA and BAFE memberships",
        "Full marketing catalogue and quarterly follow-up for one year",
        "Actual sample freight costs",
      ],
      documents: [
        "Valid passport for each director and shareholder",
        "Recent proof of address",
        "Product-line description and proposed brand name",
      ],
      dataNeeded: [
        "Target markets of sale",
        "FM and UL pathway priority",
        "Directors and shareholders",
        "Email and WhatsApp",
      ],
      timeline: [
        { title: "Formation", detail: "Company and addresses after a complete file" },
        { title: "Specifications and contract", detail: "Product file and white-label contract" },
        { title: "Factory", detail: "Technical session and manufacturing framework" },
        { title: "FM and UL path", detail: "Pathway map and next steps" },
      ],
    },
    packages: [
      {
        id: "core",
        name: "Core package",
        price: "£8000",
        priceNote:
          "Formation, factory, technical file and FM/UL pathway. Companies House fee (£100) separate. Product certification fees with those bodies.",
        duration: "Formation usually within 24 hours (GOV.UK)",
        bestFor: "A strong start for formation, factory and the technical file",
        badge: "Core",
        includes: [
          "UK Ltd package + London addresses for one year",
          "Formation and brand documents",
          "Initial specification file + white-label contract",
          "Factory session and coordination",
          "FM Approved and UL Listed pathway map",
          "Arabic support and CS01 reminder",
        ],
        notIncluded: [
          "Chamber, FMA, FIA and BAFE memberships",
          "FM/UL laboratory fees",
          "Quarterly follow-up and full catalogue",
        ],
        documents: [
          "Passport and proof of address",
          "Product description and brand name",
        ],
        dataNeeded: [
          "Target markets",
          "Director details",
        ],
        timeline: [
          { title: "Formation", detail: "Company and addresses" },
          { title: "Factory", detail: "Contract and technical session" },
          { title: "Technical path", detail: "FM and UL map" },
        ],
      },
      {
        id: "plus",
        name: "Complete package",
        price: "£8000",
        priceNote:
          "Everything in Core, plus arranging registration with the London Chamber of Commerce, FMA, FIA and BAFE, with identity, pricing, distribution and follow-up. Companies House fee (£100) separate. Body subscription fees and FM/UL fees follow each body's schedule.",
        duration: "Formation usually within 24 hours (GOV.UK) · memberships on each body's timetable",
        bestFor: "A full operating path with professional memberships in London and the fire sector",
        badge: "Most complete",
        highlight: true,
        includes: [
          "Everything in the Core package",
          "Arranging registration with the London Chamber of Commerce and Industry (LCCI)",
          "Arranging registration with FMA — Fire Equipment Manufacturers' Association",
          "Arranging registration with FIA — Fire Industry Association",
          "Arranging registration with BAFE — BAFE Fire Safety Register",
          "Initial brand identity and introduction text",
          "Indicative pricing and export guide",
          "Buyer and tender checklist",
          "Sample-shipping coordination on the laboratory path",
          "Target-market guidance",
          "Distributor/agent agreement template",
          "Technical marketing catalogue when the display sample is ready",
          "Quarterly follow-up for the first year",
        ],
        notIncluded: [
          "Companies House government fee (£100)",
          "FM Approvals and UL Listed laboratory fees",
          "Annual membership subscription fees to those bodies when billed on their schedule",
          "Actual sample freight costs",
        ],
        documents: [
          "Passport and proof of address",
          "Product description and markets of sale",
          "Proposed brand name",
        ],
        dataNeeded: [
          "Membership and market priorities",
          "FM and UL path",
          "Directors and shareholders",
        ],
        timeline: [
          { title: "Formation and identity", detail: "Company and brand" },
          { title: "Factory and contracts", detail: "White label and technical session" },
          { title: "Memberships", detail: "London Chamber, FMA, FIA and BAFE" },
          { title: "Operations", detail: "Pricing, distribution and follow-up" },
        ],
      },
    ],
    packageCompare: [
      { feature: "UK Ltd package and London addresses", core: "Included", plus: "Included" },
      { feature: "White-label contract and factory coordination", core: "Included", plus: "Included" },
      { feature: "Specification file and FM / UL pathway map", core: "Included", plus: "Included" },
      { feature: "London Chamber of Commerce and Industry (LCCI)", core: "—", plus: "Registration arranged" },
      { feature: "FMA membership", core: "—", plus: "Registration arranged" },
      { feature: "FIA membership", core: "—", plus: "Registration arranged" },
      { feature: "BAFE registration", core: "—", plus: "Registration arranged" },
      { feature: "Brand identity, pricing and distribution tools", core: "—", plus: "Included" },
      { feature: "Sample coordination, catalogue and quarterly follow-up", core: "—", plus: "Included" },
      { feature: "Eteform service fee", core: "£8000", plus: "£8000" },
    ],
    faqs: [
      {
        id: "fp1",
        question: "What is the difference between the two packages?",
        answer:
          "Both packages are £8000, so the difference is what each includes. Core covers formation, factory, the technical file and the FM/UL pathway. Complete covers all of that and adds arranging registration with the London Chamber of Commerce, FMA, FIA and BAFE, plus identity, pricing, distribution and follow-up.",
      },
      {
        id: "fp2",
        question: "Which organisations are in the Complete package?",
        answer:
          "London Chamber of Commerce and Industry (LCCI), FMA (Fire Equipment Manufacturers' Association), FIA (Fire Industry Association), and BAFE (BAFE Fire Safety Register).",
      },
      {
        id: "fp3",
        question: "Are membership fees inside £8000?",
        answer:
          "The package includes arranging registration files and applications. Annual subscription fees to each body are paid on that body's schedule when due.",
      },
      {
        id: "fp4",
        question: "What about FM and UL?",
        answer:
          "Both packages prepare the FM Approved and UL Listed pathway. Fees and laboratory work are handled directly with FM Approvals and UL.",
      },
      {
        id: "fp5",
        question: "What does white label mean?",
        answer:
          "The factory produces to specification and your brand goes on the pump or part. Your company is the party on the contract and the invoice.",
      },
      {
        id: "fp6",
        question: "How do I order a specific package?",
        answer:
          "Use the package buttons on this page for Core or Complete, or name the package in your order.",
      },
      {
        id: "fp7",
        question: "How long does company formation take?",
        answer:
          "After company documents and payment are complete, the company is usually registered within 24 hours (per GOV.UK). Memberships and the factory follow their own timetables.",
      },
      {
        id: "fp8",
        question: "What about the Companies House fee?",
        answer:
          "About £100 is paid separately at filing on both packages.",
      },
      {
        id: "fp9",
        question: "Which should I choose, Core or Complete?",
        answer:
          "Both packages are the same price, so the choice is about what is included. Core covers formation, factory and the technical file. Complete adds the membership path and operating tools. If you are not sure which fits, contact us before you order.",
      },
      {
        id: "fp10",
        question: "Who is this page for?",
        answer:
          "For someone launching a white-label fire-pump and parts brand who wants a clear comparison of two service levels.",
      },
    ],
  },

};
