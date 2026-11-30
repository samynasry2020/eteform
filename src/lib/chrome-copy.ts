import type { SiteLocale } from "@/lib/locale";

/**
 * Services mega = add-ons & compliance only (NOT formation packages).
 * Formation offers live under the Packages menu → /packages.
 */
const servicesMegaAr = [
  {
    title: "حماية العلامة",
    items: [
      {
        href: "/uk-trademark-application",
        label: "تسجيل علامة تجارية بريطانية",
        strong: true,
      },
    ],
  },
  {
    title: "عناوين وبريد",
    items: [
      { href: "/service/registered-office", label: "عنوان مسجل في لندن" },
      { href: "/service/director-address", label: "حماية عنوان المدير" },
      { href: "/service/virtual-office", label: "المكتب الافتراضي" },
      { href: "/service/premium-virtual-office", label: "عنوان تجاري حقيقي" },
    ],
  },
  {
    title: "ضرائب ورواتب",
    items: [
      { href: "/service/vat-registration", label: "تسجيل VAT" },
      { href: "/service/paye-setup", label: "إعداد PAYE" },
      { href: "/service/corporation-tax", label: "ضريبة الشركات" },
    ],
  },
  {
    title: "امتثال سنوي",
    items: [
      { href: "/annual-compliance", label: "باقة الامتثال السنوي" },
      { href: "/service/confirmation-statement", label: "التصريح السنوي CS01" },
      { href: "/service/dormant-accounts", label: "حسابات الشركة الخاملة" },
      { href: "/after-formation", label: "قائمة تحقق بعد التأسيس" },
      { href: "/store/uk-annual-compliance", label: "متجر الامتثال ←", strong: true },
    ],
  },
  {
    title: "تحقق الهوية",
    items: [
      { href: "/identity-verification", label: "تحقق الهوية", strong: true },
      { href: "/verify-identity", label: "دليل Personal Code (مجاني)" },
      { href: "/acsp", label: "من نحن كـ ACSP" },
    ],
  },
];

const servicesMegaEn = [
  {
    title: "Brand protection",
    items: [
      {
        href: "/uk-trademark-application",
        label: "UK trademark application",
        strong: true,
      },
    ],
  },
  {
    title: "Address & mail",
    items: [
      { href: "/service/registered-office", label: "London registered office" },
      { href: "/service/director-address", label: "Director address privacy" },
      { href: "/service/virtual-office", label: "Virtual office" },
      { href: "/service/premium-virtual-office", label: "Real business address" },
    ],
  },
  {
    title: "Tax & payroll",
    items: [
      { href: "/service/vat-registration", label: "VAT registration" },
      { href: "/service/paye-setup", label: "PAYE setup" },
      { href: "/service/corporation-tax", label: "Corporation Tax" },
    ],
  },
  {
    title: "Annual compliance",
    items: [
      { href: "/annual-compliance", label: "Annual compliance hub" },
      { href: "/service/confirmation-statement", label: "Confirmation Statement CS01" },
      { href: "/service/dormant-accounts", label: "Dormant accounts" },
      { href: "/after-formation", label: "After-formation checklist" },
      { href: "/store/uk-annual-compliance", label: "Compliance store →", strong: true },
    ],
  },
  {
    title: "Identity checks",
    items: [
      { href: "/identity-verification", label: "Identity verification", strong: true },
      { href: "/verify-identity", label: "Personal Code guide (free)" },
      { href: "/acsp", label: "About us as an ACSP" },
    ],
  },
];

export function getChromeCopy(locale: SiteLocale) {
  if (locale === "en") {
    return {
      acspStrong: "Companies House 09613257 · British company registered since 2015",
      acspLegal: "Arabic + English support",
      acspAbout: "Identity verification support →",
      home: "Home",
      companyFormation: "UK Formation",
      companyFormationShort: "UK Formation",
      companyFormationHint:
        "Form a UK Limited company remotely with Arabic and English support.",
      uaeFormation: "UAE Formation",
      uaeFormationShort: "UAE",
      egyptFormation: "Egypt Formation",
      egyptFormationShort: "Egypt",
      apostilleNav: "Apostille",
      apostilleNavShort: "Apostille",
      acquisitionNav: "Acquisition",
      acquisitionHint:
        "Buy an existing company — ready-made stock or auction.",
      /** Formation offers — start here if you need a new UK Ltd */
      packages: "UK Packages",
      packagesHub: "Compare all UK packages",
      packagesTiers: "By what you need (4 levels)",
      packagesActivities: "By business field",
      packagesRecommended: "Recommended for non-residents",
      packagesCompare: "Compare All UK Packages →",
      packagesHint:
        "Four UK Ltd service tiers — pick one package and order. Companies House fee is separate.",
      packagesColStart: "Start here",
      packagesColSpecialized: "Specialized paths",
      /** Standalone add-ons — not the formation package catalogue */
      services: "Services",
      servicesHint:
        "Separate services (address, tax, compliance) — for after you have a company, or to buy one service alone.",
      servicesFormFirst: "Need to form a company first? → Start from £450",
      activityPackages: "Activities",
      activityPackagesHint:
        "UK Ltd packages tailored to your business activity.",
      activities: "Activities",
      activitiesPopular: "Popular UK activity packages",
      activitiesAll: "View all UK activities →",
      activitiesUkHeading: "United Kingdom",
      countries: "Countries",
      countriesSearchPlaceholder: "Your country…",
      countriesSearchEmpty: "No matching country",
      guide: "Guides",
      about: "About",
      faq: "FAQ",
      docsServices: "Documents",
      docsServicesHint: "Document legalisation and certified translation.",
      company: "Company",
      companyHint: "Who we are and how to reach us.",
      companyWhy: "Why Eteform",
      contact: "Contact",
      login: "Log in",
      start: "Start your UK company",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      moreLegalisation: "Document legalisation",
      moreTranslation: "Certified translation",
      moreIdentity: "Identity verification",
      moreTrademark: "UK trademark application",
      identityNav: "Identity",
      trademarkNav: "Trademark",
      moreCyprus: "Cyprus residency",
      moreCyprusOverview: "Overview & comparison",
      moreCyprusResidency: "Permanent residency (investment)",
      moreCyprusPink: "Pink Slip (temporary)",
      footerExplore: "Formation",
      footerCountries: "Countries we serve",
      footerAccount: "Account",
      footerLogin: "Client login",
      footerRegister: "Create account",
      footerFaqDb: "FAQ database",
      footerCredentials: "Trust & legal",
      footerCredentialsIntl: "Credentials & trust",
      footerLegal: "Legal",
      footerFormation: "Formation",
      footerAfterFormation: "After formation",
      footerSupportAccount: "Account",
      footerTrustLegal: "Trust & legal",
      servicesMega: servicesMegaEn,
    };
  }

  return {
    acspStrong: "رقم الشركة 09613257 · شركة بريطانية مسجّلة منذ 2015",
    acspLegal: "دعم عربي وإنجليزي",
    acspAbout: "دعم التحقق من الهوية ←",
    home: "الرئيسية",
    companyFormation: "تأسيس بريطانيا",
    companyFormationShort: "تأسيس بريطانيا",
    companyFormationHint:
      "أسّس شركة بريطانية Limited عن بُعد مع دعم عربي وإنجليزي.",
    uaeFormation: "تأسيس الإمارات",
    uaeFormationShort: "الإمارات",
    egyptFormation: "تأسيس مصر",
    egyptFormationShort: "مصر",
    apostilleNav: "الأبوستيل",
    apostilleNavShort: "أبوستيل",
    acquisitionNav: "الاستحواذ",
    acquisitionHint: "اشترِ شركة قائمة — جاهزة أو عبر المزاد.",
    packages: "باقات UK",
    packagesHub: "قارن كل باقات بريطانيا",
    packagesTiers: "حسب احتياجك (4 مستويات)",
    packagesActivities: "حسب مجال نشاطك",
    packagesRecommended: "توصيتنا لغير المقيمين",
    packagesCompare: "قارن كل باقات بريطانيا ←",
    packagesHint:
      "أربع باقات تأسيس بريطانية — اختر باقة واحدة وقدّم طلبك. رسوم Companies House منفصلة.",
    packagesColStart: "ابدأ من هنا",
    packagesColSpecialized: "مسارات متخصصة",
    services: "الخدمات",
    servicesHint:
      "خدمات منفصلة (عنوان، ضريبة، امتثال) — بعد تأسيس شركتك، أو لشراء خدمة واحدة بمفردها.",
    servicesFormFirst: "لم تؤسّس شركتك بعد؟ → ابدأ من £450",
    activityPackages: "الأنشطة",
    activityPackagesHint:
      "باقات UK Ltd مصممة حسب نشاط شركتك.",
    activities: "الأنشطة",
    activitiesPopular: "باقات أنشطة بريطانية شائعة",
    activitiesAll: "كل أنشطة بريطانيا ←",
    activitiesUkHeading: "المملكة المتحدة",
    countries: "الدول",
    countriesSearchPlaceholder: "ابحث عن دولتك…",
    countriesSearchEmpty: "لا توجد دولة مطابقة",
    guide: "الأدلة",
    about: "من نحن",
    faq: "الأسئلة الشائعة",
    docsServices: "التوثيق",
    docsServicesHint: "توثيق المستندات والترجمة المعتمدة.",
    company: "الشركة",
    companyHint: "تعرّف علينا وتواصل معنا.",
    companyWhy: "لماذا Eteform",
    contact: "تواصل",
    login: "دخول",
    start: "ابدأ",
    openMenu: "فتح القائمة",
    closeMenu: "إغلاق القائمة",
    moreLegalisation: "توثيق المستندات",
    moreTranslation: "الترجمة المعتمدة",
    moreIdentity: "تحقق الهوية",
    moreTrademark: "تسجيل علامة تجارية بريطانية",
    identityNav: "الهوية",
    trademarkNav: "علامة تجارية",
    moreCyprus: "الإقامة في قبرص",
    moreCyprusOverview: "نظرة عامة ومقارنة",
    moreCyprusResidency: "إقامة دائمة (استثمار)",
    moreCyprusPink: "البطاقة الوردية (مؤقتة)",
    footerExplore: "التأسيس",
    footerCountries: "الدول التي نخدمها",
    footerAccount: "الحساب",
    footerLogin: "دخول العملاء",
    footerRegister: "إنشاء حساب",
    footerFaqDb: "قاعدة الأسئلة",
    footerCredentials: "ثقة وقانوني",
    footerCredentialsIntl: "بيانات الشركة والثقة",
    footerLegal: "قانوني",
    footerFormation: "التأسيس",
    footerAfterFormation: "بعد التأسيس",
    footerSupportAccount: "الحساب",
    footerTrustLegal: "اعتماد وقانوني",
    servicesMega: servicesMegaAr,
  };
}
