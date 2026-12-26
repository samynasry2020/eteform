/**
 * Homepage marketing copy (AR/EN).
 * Company-name search strings (searchKicker/Label/Hint/Cta/Note) are locked —
 * CompanyNameSearch reads them; do not change without an explicit owner override.
 */
export type HomeFinalPkgCard = {
  description: string;
  price: string;
  priceNotes: string[];
  summary: string;
  ticks: { mark: string; text: string }[];
  underTicks: string | null;
};

export type HomeFinalCopy = {
  badge: string;
  h1: string;
  lead: string;
  heroPriceStrip: string;
  heroButtons: string[];
  heroTrustLine: string;
  searchKicker: string;
  searchLabel: string;
  searchHint: string;
  searchCta: string;
  searchNote: string;
  heroTicks: string[];
  accKicker: string;
  accLine: string;
  accBadges: { id: string; name: string; caption: string }[];
  ukKicker: string;
  ukTitle: string;
  ukLead: string;
  ukNote: string;
  pkgIntroKicker: string;
  pkgIntroText: string;
  pkgClosing: string;
  pkgCards: Record<string, HomeFinalPkgCard>;
  tmRemove: string;
  tmReplace: string;
  diyTitle: string;
  diyLead: string;
  diyLeftTitle: string;
  diyRightTitle: string;
  diyLeft: string[];
  diyRight: string[];
  trustTitle: string;
  trustLead: string;
  trustDoHeading: string;
  trustItems: string[];
  idvHighlight: {
    kicker: string;
    title: string;
    lead: string;
    points: { title: string; body: string }[];
    note: string;
    primaryCta: string;
    primaryHref: string;
    secondaryCta: string;
    secondaryHref: string;
  };
  whyTitle: string;
  whyLead: string;
  why: { title: string; body: string }[];
  stepsTitle: string;
  stepsLead: string;
  steps: { n: string; title: string; body: string }[];
  stepsButtons: { label: string; href: string }[];
  faqTitle: string;
  faqLead: string;
  faqs: { question: string; answer: string }[];
  faqButtons: { label: string; href: string }[];
  finalTitle: string;
  finalLead: string;
  finalNote: string;
  finalPrimary: string;
  finalWhatsapp: string;
  seoTitle: string;
  metaDescription: string;
};

/** ISO date (YYYY-MM-DD) of the last real homepage content change (copy or hero); drives sitemap <lastmod>. */
export const HOME_CONTENT_UPDATED = "2026-12-25";

export const HOME_FINAL_EN: HomeFinalCopy = {
  "badge": "UK company and business services",
  "h1": "UK company and business services for founders abroad",
  "lead": "ETEFORM.COM LTD is a UK company, registered at Companies House since 2015 under number 09613257. It is an approved Authorised Corporate Service Provider.\nThis page is the starting point. Use it to choose formation, identity verification, a London address, trademarks, document legalisation, translation, or support for a company you already have.\nThe filing steps for a new company are on the formation page. Support is in Arabic and English.",
  "heroPriceStrip": "Formation packages from £450\nService fees, plus the £100 Companies House registration fee.",
  "heroTrustLine": "Companies House 09613257 | Approved ACSP | Arabic and English",
  "heroButtons": [
    "Open the formation page",
    "Talk to the team",
    "Compare packages"
  ],
  "searchKicker": "Official UK register",
  "searchLabel": "Check your UK company name before you order",
  "searchHint": "Use Latin letters, for example Nile Trading Ltd. Numbers and punctuation are allowed under Companies House rules.",
  "searchCta": "Check the name",
  "searchNote": "This result is indicative. The final decision comes when the incorporation is filed. So we can follow up, send us your email, your preferred language (Arabic or English) and when you need the company, on WhatsApp or at start@eteform.com.",
  "heroTicks": [
    "Directors do not have to live in the UK",
    "A UK registered office is required",
    "London registered office for the first year on formation packages",
    "Identity verification: £30 Standard or £60 Express per person, charged separately",
    "Online Companies House registration fee: £100",
    "Support in Arabic and English"
  ],
  "accKicker": "Trust and transparency",
  "accLine": "ETEFORM.COM LTD was incorporated in the United Kingdom in 2015 and is registered at Companies House under number 09613257. It provides company formation and business administration services for international founders.",
  "accBadges": [
    {
      "id": "companies-house",
      "name": "Companies House",
      "caption": "official UK company register"
    },
    {
      "id": "hmrc",
      "name": "HM Revenue & Customs",
      "caption": "AML supervision XTML00000224050"
    },
    {
      "id": "uk-aml",
      "name": "Registered ACSP",
      "caption": "Companies House authorised CSP"
    }
  ],
  "ukKicker": "UK COMPANY FORMATION PACKAGES",
  "ukTitle": "UK company formation packages",
  "ukLead": "Pick the package that fits your business. You may need a new UK company, a business address, or extra admin help.\nEach package covers formation, an address, mail handling, and support. Choose the level you need.",
  "ukNote": "Every package adds the £100 Companies House fee. Identity checks are extra. Standard is £30 per person and takes about 3 working days. Express is £60 per person and aims for 30 minutes. Express depends on eligibility, the document, and availability. WorldFirst reviews business-account applications on its own.",
  "pkgIntroKicker": "UK Ltd packages",
  "pkgIntroText": "Card prices are service fees. The Companies House fee is shown separately. Identity verification (£30 per person Standard or £60 per person Express) is charged separately.",
  "pkgClosing": "The base total is the service fee plus the £100 Companies House fee. Optional services and extra identity checks are separate. The first online Confirmation Statement fee is £50 when it is due. See the [packages page](/en/packages) and the year-one costs on [formation cost](/en/uk-company-formation-cost).",
  "pkgCards": {
    "uk-starter": {
      "description": "Start with the essentials you need to form a UK company and receive official documents plus a London registered office for year one.",
      "price": "£450",
      "priceNotes": [
        "Eligible base total: £550 (package + Companies House £100)",
        "ID verification: £30 per person Standard or £60 per person Express (separate)"
      ],
      "summary": "UK Ltd formation, London registered office for year one, a director service address and digital formation documents. Identity verification is charged separately.",
      "ticks": [
        {
          "mark": "✓",
          "text": "UK Ltd formation at Companies House"
        },
        {
          "mark": "✓",
          "text": "Identity verification: £30 per person Standard or £60 per person Express (separate)"
        },
        {
          "mark": "✓",
          "text": "London registered office for the first year"
        },
        {
          "mark": "✓",
          "text": "Director service address"
        },
        {
          "mark": "✓",
          "text": "Government mail handling per service terms"
        },
        {
          "mark": "✓",
          "text": "Certificate of incorporation"
        },
        {
          "mark": "✓",
          "text": "Core company documents digitally"
        }
      ],
      "underTicks": null
    },
    "uk-founder": {
      "description": "Professional formation with more privacy and extra support for non-resident founders — including a director service address and WorldFirst application help.",
      "price": "£650",
      "priceNotes": [
        "Eligible base total: £750 (package + Companies House £100)",
        "ID verification: £30 per person Standard or £60 per person Express (separate)"
      ],
      "summary": "Formation, registered office, director service address, first Confirmation Statement prep and WorldFirst application help.",
      "ticks": [
        {
          "mark": "✓",
          "text": "UK Ltd formation at Companies House"
        },
        {
          "mark": "✓",
          "text": "Identity verification: £30 per person Standard or £60 per person Express (separate)"
        },
        {
          "mark": "✓",
          "text": "London registered office for the first year"
        },
        {
          "mark": "✓",
          "text": "Director service address"
        },
        {
          "mark": "✓",
          "text": "Government mail handling"
        },
        {
          "mark": "✓",
          "text": "First Confirmation Statement prep and filing"
        },
        {
          "mark": "✓",
          "text": "WorldFirst business account application help"
        },
        {
          "mark": "✓",
          "text": "Official formation documents digitally"
        }
      ],
      "underTicks": "Recommended for non-resident founders. WorldFirst decides approval independently."
    },
    "uk-business": {
      "description": "A professional UK presence with a virtual business address and broader formation and administration support.",
      "price": "£850",
      "priceNotes": [
        "Eligible base total: £950 (package + Companies House £100)",
        "ID verification: £30 per person Standard or £60 per person Express (separate)"
      ],
      "summary": "Formation with director privacy address, virtual business address, WorldFirst help, first Confirmation Statement and Corporation Tax registration help.",
      "ticks": [
        {
          "mark": "✓",
          "text": "UK Ltd formation at Companies House"
        },
        {
          "mark": "✓",
          "text": "Identity verification: £30 per person Standard or £60 per person Express (separate)"
        },
        {
          "mark": "✓",
          "text": "London registered office for the first year"
        },
        {
          "mark": "✓",
          "text": "Director service address"
        },
        {
          "mark": "✓",
          "text": "Virtual Business Address"
        },
        {
          "mark": "✓",
          "text": "Business mail services per package terms"
        },
        {
          "mark": "✓",
          "text": "WorldFirst business account application help"
        },
        {
          "mark": "✓",
          "text": "First Confirmation Statement prep"
        },
        {
          "mark": "✓",
          "text": "Corporation Tax registration support"
        }
      ],
      "underTicks": null
    },
    "uk-premium": {
      "description": "An advanced package combining formation, a Plus business address, phone answering and core accounting for eligible micro or dormant companies.",
      "price": "£1,600",
      "priceNotes": [
        "Eligible base total: £1,700 (package + Companies House £100)",
        "ID verification: £30 per person Standard or £60 per person Express (separate)"
      ],
      "summary": "Formation, Plus trading address, Silver phone answering, first-year accounts in scope and CT600 within the defined accounting scope.",
      "ticks": [
        {
          "mark": "✓",
          "text": "UK Ltd formation at Companies House"
        },
        {
          "mark": "✓",
          "text": "Identity verification: £30 per person Standard or £60 per person Express (separate)"
        },
        {
          "mark": "✓",
          "text": "London registered office for the first year"
        },
        {
          "mark": "✓",
          "text": "Director service address"
        },
        {
          "mark": "✓",
          "text": "Virtual Business Address Plus"
        },
        {
          "mark": "✓",
          "text": "WorldFirst business account application help"
        },
        {
          "mark": "✓",
          "text": "Phone answering in your company name (Silver)"
        },
        {
          "mark": "✓",
          "text": "First-year accounts for dormant or eligible Micro companies"
        },
        {
          "mark": "✓",
          "text": "Corporation Tax return CT600 within defined scope"
        }
      ],
      "underTicks": null
    }
  },
  "tmRemove": "A clearer search before UKIPO fees",
  "tmReplace": "A clearer search and a written report before you pay UKIPO fees.",
  "diyTitle": "Form it yourself, or form it with ETEFORM",
  "diyLead": "You can file at Companies House yourself and handle every step. Or you can use ETEFORM for formation, filing, and admin support.",
  "diyLeftTitle": "Direct filing at Companies House",
  "diyRightTitle": "Formation with ETEFORM",
  "diyLeft": [
    "Choose the company name and business activity yourself",
    "Prepare and submit the registration application",
    "Complete identity verification yourself",
    "Provide your own registered office",
    "Follow mail and ongoing obligations yourself"
  ],
  "diyRight": [
    "Help choosing the name and activity",
    "Preparation of the company formation file",
    "London registered office for the first year",
    "Support with identity verification requirements",
    "Follow-up in Arabic and English",
    "Options for trading addresses and mail handling",
    "Optional accounting, tax and company administration services"
  ],
  "trustTitle": "Work with a UK company you can verify",
  "trustLead": "ETEFORM.COM LTD was formed in the UK in 2015. The Companies House number is 09613257. We handle formation and company services, and we support you in Arabic and English.",
  "trustDoHeading": "What you can verify",
  "trustItems": [
    "Companies House — look up ETEFORM.COM LTD on the official register",
    "Company formation services — prepare UK company files and complete registration and identity requirements",
    "Tax and compliance services — help manage accounting, tax and administration needs",
    "Data protection — client documents handled under privacy and compliance requirements"
  ],
  "idvHighlight": {
    "kicker": "COMPANIES HOUSE IDENTITY VERIFICATION",
    "title": "Identity verification for forming and managing your UK company",
    "lead": "Companies House requires an identity check. This applies when you form a company, and when a director or PSC must verify. We explain which documents you need. As a registered ACSP, we can run the check under the current rules.",
    "points": [
      {
        "title": "Chip passport verification",
        "body": "Standard identity verification: £30 per person, chip or non-chip passport, 3 working days. Charged separately from formation packages."
      },
      {
        "title": "Express verification",
        "body": "Express identity verification: £60 per person, target 30 minutes, subject to eligibility, document compatibility and service availability."
      },
      {
        "title": "Companies House Personal Code",
        "body": "Learn how to obtain and use your personal code for UK company procedures. You can also verify directly on GOV.UK."
      }
    ],
    "note": "Director appointment IDV timing differs from the separate PSC verification window. See [identity verification](/en/identity-verification) and the [Personal Code guide](/en/verify-identity).",
    "primaryCta": "Request identity verification",
    "primaryHref": "/en/identity-verification",
    "secondaryCta": "Personal Code guide",
    "secondaryHref": "/en/verify-identity"
  },
  "whyTitle": "Why form a company in the UK?",
  "whyLead": "The UK is a common place to form a company. Filing is online. You do not need British citizenship or UK residency to form a private limited company. Start here. The filing steps are on [Companies House registration](/en/uk-company-formation).",
  "why": [
    {
      "title": "Full foreign ownership",
      "body": "Own your UK company 100% without a British shareholder or local partner."
    },
    {
      "title": "Formation without travel",
      "body": "Complete registration from your country of residence when remote identity and filing requirements can be met."
    },
    {
      "title": "International commercial presence",
      "body": "Contract and invoice through a formally registered UK company as you expand into new markets."
    },
    {
      "title": "Limited liability",
      "body": "Separate your personal legal identity from the company under limited liability rules for shareholders."
    },
    {
      "title": "Official London address",
      "body": "Use a London registered office without renting a separate office solely to meet the registered office requirement."
    },
    {
      "title": "Flexible remote management",
      "body": "Manage many legal and administrative steps electronically from outside the UK."
    },
    {
      "title": "E-commerce opportunities",
      "body": "Build a structure suited to online stores and digital products as you enter new markets."
    },
    {
      "title": "Flexible ownership structure",
      "body": "Start alone or with partners and set share and management arrangements that fit your project."
    }
  ],
  "stepsTitle": "How to form a UK company remotely",
  "stepsLead": "Four clear stages from your idea to a company registered at Companies House. Full process detail: [Companies House registration steps](/en/uk-company-formation).",
  "steps": [
    {
      "n": "1",
      "title": "Choose your company name",
      "body": "Pick a name that reflects your brand and check availability on the Companies House register using the search on this page."
    },
    {
      "n": "2",
      "title": "Choose a formation package",
      "body": "Select the services you need, pick the right package and complete your order online."
    },
    {
      "n": "3",
      "title": "We prepare your company file",
      "body": "We help complete company details, identity and compliance requirements, then prepare the filing for Companies House."
    },
    {
      "n": "4",
      "title": "Receive your UK company",
      "body": "When the filing is accepted, you get the certificate, the company number, and the official documents online. GOV.UK says a complete online filing is usually processed within 24 hours. Timing still depends on your documents and any review."
    }
  ],
  "stepsButtons": [
    {
      "label": "Start your company formation now",
      "href": "/en/order"
    },
    {
      "label": "Companies House registration steps",
      "href": "/en/uk-company-formation"
    }
  ],
  "faqTitle": "Frequently asked questions about UK company formation",
  "faqLead": "Clear answers for entrepreneurs, investors, foreigners and non-residents. Process detail: [Companies House registration](/en/uk-company-formation). Fees: [formation cost](/en/uk-company-formation-cost).",
  "faqs": [
    {
      "question": "Can foreigners form a company in the UK?",
      "answer": "Yes. You can form a UK private limited company without British citizenship or UK residency. Directors and people with significant control must meet the Companies House identity rules. ETEFORM is a registered ACSP. We help overseas founders file online, in Arabic or English."
    },
    {
      "question": "Can non-residents form a UK company?",
      "answer": "Yes. Directors and shareholders can live outside the UK. You can form and run the company from abroad. The company still needs a UK registered office. It must also meet Companies House and HMRC duties."
    },
    {
      "question": "How much does UK company formation with ETEFORM cost?",
      "answer": "Essential service fees start at £450. Companies House registration is £100, so the base total starts at £550. The final cost depends on the package, identity checks, and optional services. Government fees are shown apart from our service fees before you order."
    },
    {
      "question": "How long does UK company registration take?",
      "answer": "Companies House usually processes a complete online application within 24 hours. The full timing depends on the name, the documents, and the identity check. A review can take longer."
    },
    {
      "question": "Can I form a UK company without travelling?",
      "answer": "Yes. You do not need to travel if the identity check and online filing can be done from abroad. After Companies House accepts the filing, the official documents are sent online."
    },
    {
      "question": "Can I own the UK company 100%?",
      "answer": "Yes. A foreign founder can own the company entirely without a British shareholder, subject to disclosure and identity-verification rules for directors and people with significant control."
    },
    {
      "question": "Do I need a British partner?",
      "answer": "No. A British partner is not required to form a private limited company. Non-resident founders can hold 100% ownership when legal and verification requirements are met."
    },
    {
      "question": "Can one person form a UK company?",
      "answer": "Yes. A company may have one director and one shareholder, and the same person can hold both roles."
    },
    {
      "question": "Is there a high minimum share capital?",
      "answer": "No large minimum capital is required for a private limited company. Share numbers and values can match your ownership structure."
    },
    {
      "question": "Do I need a UK address?",
      "answer": "Yes. The company needs a suitable registered office in the jurisdiction of registration. ETEFORM packages include a London registered office for the first year."
    },
    {
      "question": "What is Companies House?",
      "answer": "Companies House is the official UK company register responsible for incorporation and public company records."
    },
    {
      "question": "What is the difference between CRN and UTR?",
      "answer": "CRN is the Companies House registration number. UTR is the tax reference HMRC allocates to the company."
    },
    {
      "question": "Is identity verification mandatory?",
      "answer": "Yes. Directors and persons with significant control must meet Companies House identity verification rules for their roles and deadlines."
    },
    {
      "question": "Can I form a company with a non-electronic passport?",
      "answer": "Some non-chip passports may be accepted through available verification paths, depending on the document and compliance rules."
    },
    {
      "question": "Can I use a UK company for e-commerce or apps?",
      "answer": "Yes, for lawful e-commerce and digital activities, subject to tax, commercial and platform requirements. Platform and payment approvals are separate."
    },
    {
      "question": "Does ETEFORM help with a business account?",
      "answer": "The Complete package includes help preparing a WorldFirst business account application within the package scope. Approval is decided by the provider."
    },
    {
      "question": "Does forming a UK company guarantee Stripe?",
      "answer": "No. Stripe has separate requirements for the company, owners, activity, residency and compliance."
    },
    {
      "question": "Are non-resident owners automatically tax-exempt?",
      "answer": "No. Owner residence outside the UK does not automatically exempt the company from tax. Obligations depend on the company's tax position and activity."
    },
    {
      "question": "Does a UK company give me UK residency?",
      "answer": "No. Company registration does not automatically grant the right to live or work in the UK."
    },
    {
      "question": "Must dormant companies still file?",
      "answer": "Yes. Dormant companies may still need Companies House accounts and a confirmation statement, depending on their legal and tax position."
    },
    {
      "question": "Is ETEFORM a registered UK company?",
      "answer": "Yes. ETEFORM.COM LTD has been registered since 2015 under number 09613257. You can verify it on the Companies House register. See [about ETEFORM](/en/about) and [ACSP](/en/acsp)."
    },
    {
      "question": "Do you support Arabic?",
      "answer": "Yes. ETEFORM supports Arabic and English so clients can understand formation requirements and follow their services."
    },
    {
      "question": "How do I start?",
      "answer": "Check your company name with the search tool on this page, choose a package, then complete the online formation order."
    },
    {
      "question": "How can I verify my identity for Companies House?",
      "answer": "You can verify through Companies House, or through an authorised corporate service provider, if you meet the rules. IDVUK has identity-check information and options for eligible customers abroad. [Companies House Identity Verification through IDVUK](https://idvuk.com/)"
    }
  ],
  "faqButtons": [
    {
      "label": "Start your company formation",
      "href": "/en/order"
    },
    {
      "label": "Contact us on WhatsApp",
      "href": "/en/contact"
    }
  ],
  "finalTitle": "Choose the service, then open its page",
  "finalLead": "If you need a new company, start on the formation page.\nIf the company already exists, choose identity verification, an address, a filing, or another service from this page.\nAsk on WhatsApp if you are not sure which page matches your case.",
  "finalNote": "Companies House 09613257 · Approved ACSP · Arabic and English",
  "finalPrimary": "Start an order",
  "finalWhatsapp": "Ask on WhatsApp",
  "seoTitle": "ETEFORM | UK company and business services for founders abroad",
  "metaDescription": "ETEFORM.COM LTD is an approved ACSP. Choose UK company formation, identity verification, a London address, trademarks, apostille, or translation. Formation packages from £450 plus the £100 Companies House fee."
};

export const HOME_FINAL_AR: HomeFinalCopy = {
  "badge": "خدمات الشركات والأعمال البريطانية",
  "h1": "خدمات الشركات والأعمال البريطانية للمقيمين خارج بريطانيا",
  "lead": "ETEFORM.COM LTD شركة بريطانية مسجّلة لدى Companies House منذ 2015 برقم 09613257، وهي مزود ACSP معتمد.\nهذه الصفحة نقطة البداية. منها تختار التأسيس، أو التحقق من الهوية، أو عنواناً في لندن، أو العلامة التجارية، أو توثيق المستندات، أو الترجمة، أو خدمة لشركة قائمة.\nخطوات تقديم طلب شركة جديدة موجودة في صفحة التأسيس. الدعم بالعربية والإنجليزية.",
  "heroPriceStrip": "باقات تأسيس الشركات تبدأ من £450\nأتعاب الخدمة، بالإضافة إلى £100 رسوم التسجيل الحكومية.",
  "heroTrustLine": "شركة بريطانية مسجّلة منذ 2015 | إجراءات إلكترونية | أسعار واضحة",
  "heroButtons": [
    "ابدأ تأسيس شركتك الآن",
    "تحدث مع مستشار تأسيس الشركات",
    "استكشف باقات التأسيس"
  ],
  "searchKicker": "السجل البريطاني الرسمي",
  "searchLabel": "افحص اسم شركتك البريطانية قبل الطلب",
  "searchHint": "اكتب الاسم بالحروف اللاتينية، مثل Nile Trading Ltd. الأرقام وعلامات الترقيم مسموحة وفق قواعد Companies House.",
  "searchCta": "افحص الاسم",
  "searchNote": "النتيجة إرشادية، والقبول النهائي يكون عند تقديم طلب التأسيس. لنتابع معك، أرسل لنا بريدك الإلكتروني ولغتك المفضلة (العربية أو الإنجليزية) ومتى تحتاج الشركة، على واتساب أو على start@eteform.com.",
  "heroTicks": [
    "تأسيس شركتك بالكامل عن بُعد.",
    "ملكية أجنبية بنسبة 100%.",
    "عنوان مسجّل في لندن للسنة الأولى.",
    "تحقق الهوية: £30 للشخص قياسي أو £60 للشخص مستعجل (منفصل)",
    "شهادة تأسيس ومستندات رسمية.",
    "دعم باللغة العربية والإنجليزية."
  ],
  "accKicker": "الثقة والشفافية",
  "accLine": "تأسست ETEFORM.COM LTD في المملكة المتحدة عام 2015، وهي شركة بريطانية مسجّلة لدى Companies House برقم 09613257، تقدم خدمات تأسيس الشركات وإدارة الأعمال لرواد الأعمال والعملاء الدوليين.",
  "accBadges": [
    {
      "id": "companies-house",
      "name": "Companies House",
      "caption": "السجل الرسمي للشركات البريطانية"
    },
    {
      "id": "hmrc",
      "name": "HMRC",
      "caption": "إشراف AML رقم XTML00000224050"
    },
    {
      "id": "uk-aml",
      "name": "ACSP مسجّل",
      "caption": "مزوّد خدمات مؤسسية معتمد"
    }
  ],
  "ukKicker": "UK COMPANY FORMATION PACKAGES",
  "ukTitle": "باقات تأسيس الشركات البريطانية",
  "ukLead": "اختر الباقة المناسبة لأعمالك، سواء كنت تبحث عن تأسيس شركة بريطانية جديدة، أو تحتاج إلى عنوان تجاري احترافي، أو ترغب في الاستفادة من خدمات متكاملة لإدارة شركتك.\nتجمع باقات ETEFORM بين خدمات التأسيس والعناوين والمراسلات ودعم الأعمال، لتتمكن من اختيار مستوى الخدمة المناسب لاحتياجاتك.",
  "ukNote": "تُضاف رسوم التسجيل الحكومية لدى Companies House البالغة £100 إلى أتعاب كل باقة. تحقق الهوية منفصل عن سعر باقات التأسيس: £30 للشخص قياسي (مدة تقديرية 3 أيام عمل) أو £60 للشخص مستعجل (المدة المستهدفة 30 دقيقة، حسب الأهلية وتوافق المستندات وتوفر الخدمة). تخضع طلبات حسابات الأعمال لدى WorldFirst لمراجعة وموافقة مقدم الخدمة.",
  "pkgIntroKicker": "باقات UK Ltd",
  "pkgIntroText": "السعر على كل بطاقة هو أتعاب الخدمة. رسوم Companies House تظهر منفصلة. تحقق الهوية: £30 للشخص قياسي أو £60 للشخص مستعجل (منفصل).",
  "pkgClosing": "الإجمالي الأساسي المعروض يشمل أتعاب الخدمة ورسوم تسجيل الشركة للحالة الأساسية المؤهلة، ولا يشمل الخدمات الاختيارية أو الرسوم الإضافية. رسوم تقديم أول بيان تأكيد إلكترونياً £50 عند استحقاقها وفق تفاصيل الباقة. قارن على [صفحة الباقات](/packages) وراجع [تكلفة التأسيس](/uk-company-formation-cost).",
  "pkgCards": {
    "uk-starter": {
      "description": "ابدأ مشروعك بالأساسيات التي تحتاج إليها لتأسيس شركة بريطانية والحصول على مستنداتها الرسمية وعنوان مسجّل في لندن للسنة الأولى.",
      "price": "£450",
      "priceNotes": [
        "الإجمالي الأساسي للتأسيس: £550 (الباقة + Companies House £100)",
        "تحقق الهوية: £30 للشخص قياسي أو £60 للشخص مستعجل (منفصل)"
      ],
      "summary": "تأسيس UK Ltd، عنوان مسجّل في لندن للسنة الأولى، عنوان مراسلات للمدير ومستندات رقمية. تحقق الهوية منفصل عن سعر الباقة.",
      "ticks": [
        {
          "mark": "✓",
          "text": "تأسيس شركة UK Ltd لدى Companies House"
        },
        {
          "mark": "✓",
          "text": "تحقق الهوية: £30 للشخص قياسي أو £60 للشخص مستعجل (منفصل)"
        },
        {
          "mark": "✓",
          "text": "عنوان مسجّل في لندن للسنة الأولى"
        },
        {
          "mark": "✓",
          "text": "عنوان مراسلات للمدير"
        },
        {
          "mark": "✓",
          "text": "استلام المراسلات الحكومية وفق شروط الخدمة"
        },
        {
          "mark": "✓",
          "text": "شهادة التأسيس الرسمية"
        },
        {
          "mark": "✓",
          "text": "المستندات الأساسية للشركة إلكترونياً"
        }
      ],
      "underTicks": null
    },
    "uk-founder": {
      "description": "تأسيس احترافي مع خصوصية أكبر ودعم إضافي لرواد الأعمال غير المقيمين، بما يشمل عنوان مراسلات للمدير والمساعدة في طلب حساب أعمال.",
      "price": "£650",
      "priceNotes": [
        "الإجمالي الأساسي للتأسيس: £750 (الباقة + Companies House £100)",
        "تحقق الهوية: £30 للشخص قياسي أو £60 للشخص مستعجل (منفصل)"
      ],
      "summary": "تأسيس، عنوان مسجّل، عنوان مراسلات للمدير، أول Confirmation Statement ومساعدة طلب WorldFirst.",
      "ticks": [
        {
          "mark": "✓",
          "text": "تأسيس شركة UK Ltd لدى Companies House"
        },
        {
          "mark": "✓",
          "text": "تحقق الهوية: £30 للشخص قياسي أو £60 للشخص مستعجل (منفصل)"
        },
        {
          "mark": "✓",
          "text": "عنوان مسجّل في لندن للسنة الأولى"
        },
        {
          "mark": "✓",
          "text": "عنوان مراسلات للمدير"
        },
        {
          "mark": "✓",
          "text": "استلام المراسلات الحكومية"
        },
        {
          "mark": "✓",
          "text": "إعداد وتقديم أول Confirmation Statement"
        },
        {
          "mark": "✓",
          "text": "المساعدة في طلب حساب أعمال لدى WorldFirst"
        },
        {
          "mark": "✓",
          "text": "مستندات التأسيس الرسمية إلكترونياً"
        }
      ],
      "underTicks": "مناسبة لرواد الأعمال غير المقيمين. قرار الموافقة لدى WorldFirst بشكل مستقل."
    },
    "uk-business": {
      "description": "حضور تجاري احترافي يدعم نمو شركتك مع عنوان تجاري افتراضي وخدمات أوسع للتأسيس والإدارة.",
      "price": "£850",
      "priceNotes": [
        "الإجمالي الأساسي للتأسيس: £950 (الباقة + Companies House £100)",
        "تحقق الهوية: £30 للشخص قياسي أو £60 للشخص مستعجل (منفصل)"
      ],
      "summary": "تأسيس مع عنوان خصوصية للمدير وعنوان تجاري ومساعدة WorldFirst وأول Confirmation Statement وتسجيل Corporation Tax.",
      "ticks": [
        {
          "mark": "✓",
          "text": "تأسيس شركة UK Ltd لدى Companies House"
        },
        {
          "mark": "✓",
          "text": "تحقق الهوية: £30 للشخص قياسي أو £60 للشخص مستعجل (منفصل)"
        },
        {
          "mark": "✓",
          "text": "عنوان مسجّل في لندن للسنة الأولى"
        },
        {
          "mark": "✓",
          "text": "عنوان مراسلات للمدير"
        },
        {
          "mark": "✓",
          "text": "عنوان تجاري افتراضي Virtual Business Address"
        },
        {
          "mark": "✓",
          "text": "خدمات المراسلات التجارية وفق شروط الباقة"
        },
        {
          "mark": "✓",
          "text": "المساعدة في طلب حساب أعمال لدى WorldFirst"
        },
        {
          "mark": "✓",
          "text": "إعداد أول Confirmation Statement"
        },
        {
          "mark": "✓",
          "text": "خدمات تسجيل Corporation Tax"
        }
      ],
      "underTicks": null
    },
    "uk-premium": {
      "description": "حل متكامل لتأسيس شركتك وإدارة احتياجاتها مع عنوان تجاري Plus والرد الهاتفي والخدمات المحاسبية الأساسية ضمن النطاق المحدد.",
      "price": "£1,600",
      "priceNotes": [
        "الإجمالي الأساسي للتأسيس: £1,700 (الباقة + Companies House £100)",
        "تحقق الهوية: £30 للشخص قياسي أو £60 للشخص مستعجل (منفصل)"
      ],
      "summary": "تأسيس، عنوان Plus، رد هاتفي Silver، حسابات السنة الأولى ضمن النطاق وCT600 ضمن النطاق المحاسبي المحدد.",
      "ticks": [
        {
          "mark": "✓",
          "text": "تأسيس شركة UK Ltd لدى Companies House"
        },
        {
          "mark": "✓",
          "text": "تحقق الهوية: £30 للشخص قياسي أو £60 للشخص مستعجل (منفصل)"
        },
        {
          "mark": "✓",
          "text": "عنوان مسجّل في لندن للسنة الأولى"
        },
        {
          "mark": "✓",
          "text": "عنوان مراسلات للمدير"
        },
        {
          "mark": "✓",
          "text": "عنوان تجاري Plus"
        },
        {
          "mark": "✓",
          "text": "المساعدة في طلب حساب أعمال لدى WorldFirst"
        },
        {
          "mark": "✓",
          "text": "خدمة الرد الهاتفي باسم شركتك Silver"
        },
        {
          "mark": "✓",
          "text": "الحسابات السنوية الأولى للشركات الخاملة أو المؤهلة لنطاق Micro"
        },
        {
          "mark": "✓",
          "text": "إعداد إقرار ضريبة الشركات CT600 ضمن النطاق المحاسبي المحدد"
        }
      ],
      "underTicks": null
    }
  },
  "tmRemove": "بحث أوضح قبل الدفع لرسوم UKIPO",
  "tmReplace": "بحث أوضح وتقرير مكتوب قبل أن تدفع رسوم UKIPO.",
  "diyTitle": "تأسيس شركتك بنفسك أم مع ETEFORM؟",
  "diyLead": "يمكنك تسجيل شركتك مباشرة لدى Companies House وإدارة متطلبات التأسيس بنفسك، أو الاستفادة من خدمات ETEFORM للحصول على دعم مهني وخدمات إضافية تساعدك على تجهيز شركتك وإدارة احتياجاتها.",
  "diyLeftTitle": "التسجيل المباشر لدى Companies House",
  "diyRightTitle": "تأسيس الشركة مع ETEFORM",
  "diyLeft": [
    "اختيار اسم الشركة والنشاط التجاري",
    "تجهيز طلب التسجيل",
    "استكمال التحقق من الهوية",
    "توفير العنوان المسجّل",
    "متابعة المراسلات والالتزامات"
  ],
  "diyRight": [
    "المساعدة في اختيار الاسم والنشاط",
    "إعداد ملف تأسيس الشركة",
    "عنوان مسجّل في لندن للسنة الأولى",
    "دعم متطلبات التحقق من الهوية",
    "متابعة باللغة العربية والإنجليزية",
    "خيارات العناوين التجارية والمراسلات",
    "إمكانية إضافة خدمات المحاسبة والضرائب وإدارة الشركة"
  ],
  "trustTitle": "تعامل مع شركة بريطانية يمكنك التحقق منها",
  "trustLead": "تأسست ETEFORM.COM LTD في المملكة المتحدة عام 2015، وهي شركة بريطانية مسجّلة لدى Companies House برقم 09613257. نعمل على تقديم تجربة تأسيس واضحة ومنظمة، تجمع بين المعرفة بمتطلبات تسجيل الشركات البريطانية، والخدمات المؤسسية، والدعم باللغة العربية والإنجليزية.",
  "trustDoHeading": "ما يمكنك التحقق منه",
  "trustItems": [
    "Companies House — تحقق من تسجيل ETEFORM.COM LTD عبر السجل الحكومي الرسمي",
    "خدمات تأسيس الشركات — إعداد ملفات التأسيس والمساعدة في متطلبات التسجيل والهوية",
    "الخدمات الضريبية والامتثال — مساعدة الشركات على إدارة احتياجاتها المحاسبية والضريبية والإدارية",
    "حماية البيانات والخصوصية — التعامل مع بيانات العملاء وفق سياسات الخصوصية والامتثال"
  ],
  "idvHighlight": {
    "kicker": "التحقق من الهوية لدى Companies House",
    "title": "التحقق من الهوية لتأسيس وإدارة شركتك البريطانية",
    "lead": "أصبح التحقق من الهوية جزءاً أساسياً من متطلبات تسجيل الشركات البريطانية وإدارتها، ويهدف إلى تعزيز الشفافية وحماية السجل التجاري. تساعدك ETEFORM على فهم متطلبات التحقق واختيار الطريقة المناسبة لوثائقك. بصفتنا مزوّد خدمات مؤسسية مسجّلاً لدى Companies House، نوفر خدمات التحقق من الهوية لعملائنا وفق المتطلبات القانونية المعمول بها.",
    "points": [
      {
        "title": "التحقق بالجواز الإلكتروني",
        "body": "التحقق القياسي من الهوية: £30 للشخص، بجواز بشريحة أو بدونها، خلال 3 أيام عمل. منفصل عن باقات التأسيس."
      },
      {
        "title": "التحقق المستعجل",
        "body": "التحقق المستعجل من الهوية: £60 للشخص، المدة المستهدفة 30 دقيقة حسب الأهلية وتوافق المستندات وتوفر الخدمة."
      },
      {
        "title": "رمز الهوية الشخصي",
        "body": "تعرّف على كيفية الحصول على رمز التحقق الشخصي واستخدامه. يمكنك أيضاً إجراء التحقق مباشرة عبر GOV.UK."
      }
    ],
    "note": "مواعيد تحقق المديرين تختلف عن نافذة تحقق الأشخاص ذوي السيطرة الكبيرة. راجع [خدمة التحقق من الهوية](/identity-verification) و[دليل الرمز الشخصي](/verify-identity).",
    "primaryCta": "اطلب خدمة التحقق من الهوية",
    "primaryHref": "/identity-verification",
    "secondaryCta": "تعرّف على الرمز الشخصي",
    "secondaryHref": "/verify-identity"
  },
  "whyTitle": "لماذا تؤسس شركة في بريطانيا؟",
  "whyLead": "تُعد المملكة المتحدة واحدة من أبرز الوجهات الدولية لتأسيس الشركات، بفضل إطارها القانوني المعروف عالمياً وإمكانية تسجيل الشركات وإدارتها إلكترونياً. لا يشترط أن تكون مواطناً بريطانياً أو مقيماً داخل المملكة المتحدة لتأسيس شركة خاصة محدودة بالأسهم. ابدأ من هذه الصفحة؛ تفاصيل العملية في [التسجيل لدى Companies House](/uk-company-formation).",
  "why": [
    {
      "title": "ملكية أجنبية كاملة",
      "body": "امتلك شركتك البريطانية بنسبة 100% دون الحاجة إلى مساهم بريطاني أو شريك محلي."
    },
    {
      "title": "تأسيس دون سفر",
      "body": "أنجز إجراءات تأسيس شركتك من بلد إقامتك دون الحاجة إلى زيارة بريطانيا عند استيفاء متطلبات التسجيل والتحقق عن بُعد."
    },
    {
      "title": "حضور تجاري دولي",
      "body": "تعامل مع العملاء والموردين من خلال شركة بريطانية مسجّلة رسمياً، وطوّر حضور مشروعك في الأسواق العالمية."
    },
    {
      "title": "مسؤولية محدودة",
      "body": "افصل بين شخصيتك القانونية وشخصية الشركة، مع الاستفادة من مبدأ المسؤولية المحدودة للمساهمين وفق القانون."
    },
    {
      "title": "عنوان رسمي في لندن",
      "body": "احصل على عنوان مسجّل لشركتك في لندن دون الحاجة إلى استئجار مكتب مستقل لمجرد تسجيل الشركة."
    },
    {
      "title": "مرونة في إدارة الأعمال",
      "body": "أدر شركتك من بلد إقامتك، وتابع كثيراً من إجراءاتها القانونية والإدارية إلكترونياً."
    },
    {
      "title": "فرص التجارة الإلكترونية",
      "body": "أسّس كياناً تجارياً مناسباً لتطوير متجرك الإلكتروني ومنتجاتك الرقمية والتوسع إلى أسواق جديدة."
    },
    {
      "title": "مرونة في تأسيس وإدارة الشركة",
      "body": "ابدأ بمفردك أو مع شركائك، وحدّد هيكل الملكية والإدارة بما يتناسب مع طبيعة مشروعك."
    }
  ],
  "stepsTitle": "كيف تؤسس شركة في بريطانيا عن بُعد؟",
  "stepsLead": "أربع مراحل واضحة تساعدك على الانتقال من فكرة مشروعك إلى شركة بريطانية مسجّلة رسمياً. الشرح الكامل في [خطوات التسجيل لدى Companies House](/uk-company-formation).",
  "steps": [
    {
      "n": "1",
      "title": "اختر اسم شركتك",
      "body": "ابدأ باختيار اسم يعكس هويتك التجارية وافحص توفره في سجل Companies House باستخدام أداة البحث في هذه الصفحة."
    },
    {
      "n": "2",
      "title": "اختر باقة التأسيس",
      "body": "حدّد الخدمات التي تحتاج إليها، واختر الباقة المناسبة لمشروعك وأكمل طلبك إلكترونياً."
    },
    {
      "n": "3",
      "title": "نجهّز ملف شركتك",
      "body": "نساعدك على استكمال بيانات الشركة ومتطلبات الهوية والامتثال، ونجهّز طلب التأسيس لتقديمه إلى Companies House."
    },
    {
      "n": "4",
      "title": "استلم شركتك البريطانية",
      "body": "بعد قبول طلب التسجيل، تحصل على شهادة التأسيس ورقم تسجيل الشركة والمستندات الرسمية إلكترونياً. تعالج Companies House الطلبات الإلكترونية عادةً خلال 24 ساعة من تقديم الطلب المكتمل، وقد تختلف المدة وفق جاهزية المستندات ومتطلبات المراجعة."
    }
  ],
  "stepsButtons": [
    {
      "label": "ابدأ تأسيس شركتك الآن",
      "href": "/order"
    },
    {
      "label": "تعرّف على خطوات التسجيل لدى Companies House",
      "href": "/uk-company-formation"
    }
  ],
  "faqTitle": "الأسئلة الشائعة حول تأسيس شركة في بريطانيا",
  "faqLead": "إجابات واضحة عن أهم الأسئلة المتعلقة بتأسيس الشركات البريطانية لرواد الأعمال والمستثمرين والأجانب وغير المقيمين. تفاصيل العملية في [التسجيل لدى Companies House](/uk-company-formation)، والرسوم في [تكلفة التأسيس](/uk-company-formation-cost).",
  "faqs": [
    {
      "question": "هل يمكن للأجانب تأسيس شركة في بريطانيا؟",
      "answer": "نعم، يمكن للأجانب تأسيس شركة بريطانية خاصة محدودة بالأسهم دون اشتراط الجنسية البريطانية أو الإقامة في المملكة المتحدة، بشرط استيفاء متطلبات التسجيل والتحقق من الهوية للمديرين والأشخاص ذوي السيطرة الكبيرة. ETEFORM بصفتها ACSP مسجّلة تساعد المؤسسين من الخارج على التقديم الإلكتروني مع دعم بالعربية والإنجليزية."
    },
    {
      "question": "هل يمكن تأسيس شركة في بريطانيا لغير المقيمين؟",
      "answer": "نعم، لا يُشترط أن يقيم المدير أو المساهم في بريطانيا. ويمكن تأسيس الشركة وإدارتها من الخارج وفق المتطلبات القانونية والضريبية المطبقة، مع الإبقاء على عنوان مسجّل في المملكة المتحدة والالتزام بإقرارات Companies House وHMRC."
    },
    {
      "question": "كم تكلفة تأسيس شركة في بريطانيا مع ETEFORM؟",
      "answer": "تبدأ أتعاب باقة Essential من £450، بالإضافة إلى £100 رسوم التسجيل الحكومية لدى Companies House، ليبدأ الإجمالي الأساسي من £550 للحالة المؤهلة. يختلف الإجمالي حسب الباقة واحتياجات التحقق والخدمات الاختيارية، ونعرض الرسوم الحكومية منفصلة عن أتعاب الخدمة قبل الطلب."
    },
    {
      "question": "كم يستغرق تأسيس شركة بريطانية؟",
      "answer": "تعالج Companies House طلبات التسجيل الإلكتروني عادةً خلال 24 ساعة من تقديم الطلب المكتمل، وقد تختلف المدة الإجمالية بحسب جاهزية الاسم والمستندات وإتمام التحقق من الهوية، وقد تطول عند الحاجة لمراجعات إضافية."
    },
    {
      "question": "هل يمكن تأسيس شركة بريطانية دون السفر؟",
      "answer": "نعم، لا يشترط السفر إلى بريطانيا لتسجيل الشركة، ويمكن استكمال إجراءات التأسيس والتحقق عن بُعد عند استيفاء المتطلبات، ثم استلام مستندات التأسيس الرسمية إلكترونياً بعد قبول الملف."
    },
    {
      "question": "هل يمكنني امتلاك الشركة البريطانية بنسبة 100%؟",
      "answer": "نعم، يمكن للأجنبي امتلاك الشركة البريطانية بالكامل دون الحاجة إلى مساهم بريطاني أو شريك محلي، مع الالتزام بقواعد الإفصاح والتحقق من الهوية عند انطباقها."
    },
    {
      "question": "هل أحتاج إلى شريك بريطاني؟",
      "answer": "لا، لا يشترط وجود شريك بريطاني لتأسيس شركة خاصة محدودة بالأسهم. يمكن للمؤسس غير المقيم امتلاك الشركة بنسبة 100% عند استيفاء المتطلبات القانونية."
    },
    {
      "question": "هل يمكن تأسيس شركة بريطانية بشخص واحد؟",
      "answer": "نعم، يجوز أن يكون للشركة مدير واحد ومساهم واحد، ويمكن أن يكون الشخص نفسه."
    },
    {
      "question": "ما الحد الأدنى لرأس المال لتأسيس شركة بريطانية؟",
      "answer": "لا يشترط رأس مال كبير لتسجيل شركة خاصة محدودة بالأسهم، ويمكن تحديد عدد الأسهم وقيمتها بما يتناسب مع هيكل الملكية."
    },
    {
      "question": "هل أحتاج إلى عنوان داخل بريطانيا؟",
      "answer": "نعم، تحتاج الشركة إلى عنوان مسجّل مناسب داخل الاختصاص البريطاني الذي تُسجّل فيه. وتشمل باقات ETEFORM عنواناً مسجّلاً في لندن للسنة الأولى."
    },
    {
      "question": "ما هو Companies House؟",
      "answer": "Companies House هو السجل الرسمي للشركات في المملكة المتحدة، والمسؤول عن تسجيل الشركات وإدارة البيانات والمستندات القانونية المتعلقة بها."
    },
    {
      "question": "ما الفرق بين CRN وUTR؟",
      "answer": "CRN هو رقم تسجيل الشركة لدى Companies House، بينما UTR هو الرقم الضريبي الذي تخصصه HMRC للشركة."
    },
    {
      "question": "هل التحقق من الهوية إلزامي؟",
      "answer": "نعم، يخضع المديرون والأشخاص ذوو السيطرة الكبيرة لمتطلبات التحقق من الهوية وفق القواعد والمواعيد المطبقة على أدوارهم."
    },
    {
      "question": "هل يمكن تأسيس شركة بجواز سفر غير إلكتروني؟",
      "answer": "قد تتوفر طرق تحقق لبعض الجوازات غير المزودة بشريحة إلكترونية، ويعتمد ذلك على قبول الوثيقة ومتطلبات طريقة التحقق والامتثال."
    },
    {
      "question": "هل يمكن تأسيس شركة بريطانية للتجارة الإلكترونية أو التطبيقات؟",
      "answer": "نعم، يمكن استخدام الشركة البريطانية لأنشطة التجارة الإلكترونية والمنتجات الرقمية القانونية، مع الالتزام بالمتطلبات الضريبية وشروط المنصات. موافقات المنصات والمدفوعات مستقلة."
    },
    {
      "question": "هل تساعد ETEFORM في طلب حساب أعمال؟",
      "answer": "نعم، تشمل باقة Complete المساعدة في تجهيز طلب حساب أعمال لدى WorldFirst وفق نطاق الخدمة. القرار لدى مقدم الخدمة."
    },
    {
      "question": "هل تأسيس شركة بريطانية يضمن حساب Stripe؟",
      "answer": "لا، يخضع فتح حساب Stripe لمتطلبات مستقلة تتعلق بالشركة والمالك والنشاط والإقامة والتحقق والامتثال."
    },
    {
      "question": "هل الشركة البريطانية معفاة من الضرائب لغير المقيمين؟",
      "answer": "لا يؤدي وجود مالك الشركة خارج بريطانيا إلى إعفاء الشركة تلقائياً من الضرائب. وتتحدد الالتزامات وفق وضعها القانوني والضريبي وطبيعة نشاطها."
    },
    {
      "question": "هل تأسيس شركة بريطانية يمنح إقامة في بريطانيا؟",
      "answer": "لا، تسجيل الشركة لا يمنح تلقائياً حق الإقامة أو العمل في المملكة المتحدة."
    },
    {
      "question": "هل يجب تقديم حسابات إذا لم تمارس الشركة نشاطاً؟",
      "answer": "نعم، قد تظل الشركة الخاملة ملزمة بتقديم الحسابات وبيان التأكيد لدى Companies House، بحسب وضعها القانوني والضريبي."
    },
    {
      "question": "هل ETEFORM شركة بريطانية مسجّلة؟",
      "answer": "نعم، ETEFORM.COM LTD شركة بريطانية مسجّلة منذ عام 2015 برقم 09613257، ويمكن التحقق منها عبر سجل Companies House. راجع [من نحن](/about) و[ما هو ACSP](/acsp)."
    },
    {
      "question": "هل تقدمون الدعم باللغة العربية؟",
      "answer": "نعم، تقدم ETEFORM الدعم باللغة العربية والإنجليزية لمساعدة العملاء على فهم متطلبات التأسيس ومتابعة خدماتهم."
    },
    {
      "question": "كيف أبدأ تأسيس شركتي البريطانية؟",
      "answer": "ابدأ بفحص اسم شركتك باستخدام أداة البحث المتاحة على الموقع، ثم اختر الباقة المناسبة وأكمل طلب التأسيس الإلكتروني."
    },
    {
      "question": "كيف يمكنني تأكيد هويتي لدى Companies House؟",
      "answer": "يمكن للأشخاص المؤهلين استخدام مسارات التحقق الرسمية المتاحة لدى Companies House أو الاستفادة من خدمات مقدم خدمات مؤسسية معتمد وفقًا للمتطلبات المعمول بها. توفر IDVUK معلومات وخدمات متخصصة للتحقق من الهوية، بما يشمل خيارات للعملاء الدوليين وفقًا لشروط الأهلية. [التحقق من الهوية لدى Companies House عبر IDVUK](https://idvuk.com/ar)"
    }
  ],
  "faqButtons": [
    {
      "label": "ابدأ تأسيس شركتك",
      "href": "/order"
    },
    {
      "label": "تواصل معنا عبر واتساب",
      "href": "/contact"
    }
  ],
  "finalTitle": "أعمالك العالمية تبدأ بشركة بريطانية",
  "finalLead": "لا تجعل الحدود الجغرافية تحدد طموحات مشروعك.\nمع ETEFORM، يمكنك اتخاذ الخطوة الأولى نحو تأسيس شركتك البريطانية من بلد إقامتك، والاستفادة من مجموعة من خدمات التأسيس والعناوين والاستشارات وإدارة الأعمال.\nسواء كنت صاحب متجر إلكتروني، أو مطور تطبيقات، أو رائد أعمال، أو مستثمراً يبحث عن فرص جديدة، نساعدك على اختيار حل التأسيس الذي يتناسب مع أهدافك.\nاختر اسم شركتك، وحدد الباقة المناسبة، وابدأ رحلتك نحو بناء أعمالك الدولية.",
  "finalNote": "تأسيس عن بُعد · عنوان في لندن · دعم بالعربية والإنجليزية",
  "finalPrimary": "ابدأ تأسيس شركتك البريطانية الآن",
  "finalWhatsapp": "تحدث مع مستشار أعمال",
  "seoTitle": "ETEFORM | خدمات الشركات والأعمال البريطانية للمقيمين خارج بريطانيا",
  "metaDescription": "ETEFORM.COM LTD مزود ACSP معتمد. اختر تأسيس الشركة، أو التحقق من الهوية، أو العنوان في لندن، أو العلامة التجارية، أو الأبوستيل، أو الترجمة. باقات التأسيس من £450 إضافة إلى رسوم Companies House البالغة £100."
};

export function getHomeFinalCopy(locale: string): HomeFinalCopy {
  return locale === "en" ? HOME_FINAL_EN : HOME_FINAL_AR;
}
