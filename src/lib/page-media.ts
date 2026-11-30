import type { SiteLocale } from "@/lib/locale";
import { versionedAsset } from "@/lib/asset-version";

/** صور صفحات التسويق — مولَّدة فريدة عالية الدقة (ليست ستوك مكرر) */

export const pageMedia = {
  londonFormation: {
    src: "/generated/pages/london-formation.webp",
    alt: "أفق لندن المالي — تأسيس شركة شركة محدودة في بريطانيا لدى Companies House",
  },
  formationProcess: {
    src: "/generated/uk-formation-desk.webp",
    alt: "مستندات تسجيل Ltd ومكتب عمل احترافي",
  },
  arabicSupport: {
    src: "/generated/arabic-client-support.webp",
    alt: "دعم عربي مباشر لرواد الأعمال أثناء تأسيس شركة UK",
  },
  clientSuccess: {
    src: "/generated/arab-entrepreneur-success.webp",
    alt: "رائدة أعمال عربية تدير شركتها البريطانية بنجاح",
  },
  aboutOffice: {
    src: "/generated/about-consulting-office.webp",
    alt: "بيئة استشارات احترافية لخدمات تأسيس الشركات",
  },
  contactSupport: {
    src: "/generated/contact-support-desk.webp",
    alt: "مكتب دعم العملاء — تواصل مع فريق Eteform",
  },
  packages: {
    src: "/generated/pages/pricing.webp",
    alt: "أربع باقات تأسيس شركات بريطانية بأسعار شفافة من £450",
  },
  faq: {
    src: "/generated/faq-knowledge.webp",
    alt: "دعم معرفة Eteform — فريق عربي يجيب عن أسئلة تأسيس الشركات البريطانية",
  },
  calculator: {
    src: "/generated/pages/calculator.webp",
    alt: "حاسبة تكلفة تسجيل Ltd على مكتب عمل يحمل هوية Eteform",
  },
  guide: {
    src: "/generated/pages/guide.webp",
    alt: "دليل تأسيس الشركات البريطانية بغلاف يحمل شعار Eteform",
  },
  order: {
    src: "/generated/pages/order.webp",
    alt: "إكمال طلب تأسيس شركة UK عبر منصة Eteform المؤمّنة",
  },
  comparePackages: {
    src: "/generated/pages/compare-packages.webp",
    alt: "مقارنة باقات التأسيس الدولية على طاولة استشارات Eteform",
  },
  compareUkUaeUsa: {
    src: "/generated/pages/compare-uk-uae-usa.webp",
    alt: "مقارنة تسجيل Ltd والإمارات وأمريكا مع مجلد Eteform",
  },
  companyTypes: {
    src: "/generated/pages/company-types.webp",
    alt: "مقارنة أنواع الشركات Ltd و LLP مع قرطاسية Eteform",
  },
  legal: {
    src: "/generated/pages/legal.webp",
    alt: "مستندات الخصوصية والشروط على ترويسة Eteform الرسمية",
  },
  cryptoFintech: {
    src: "/generated/pages/crypto-fintech-licenses.webp",
    alt: "استشارات تراخيص العملات الرقمية والفنتك في بيئة Eteform المهنية",
  },
  servicesHub: {
    src: "/generated/services-overview.webp",
    alt: "خدمات تأسيس وإدارة الشركات البريطانية من Eteform",
  },
  acsp: {
    src: "/generated/pages/acsp.webp",
    alt: "التحقق من الهوية عبر ACSP لتأسيس شركة UK عن بُعد",
  },
  internationalCredentials: {
    src: "/generated/eteform-ungm-credentials.webp",
    alt: "اعتمادات Eteform الدولية كمورد معتمد لدى وكالات الأمم المتحدة",
  },
  whyEteform: {
    src: "/generated/pages/why-eteform.webp",
    alt: "لماذا Eteform — شفافية وأسعار ودعم عربي لتسجيل Ltd",
  },
  internationalServices: {
    src: "/generated/pages/international-services.webp",
    alt: "تأسيس شركات في ولايات قضائية متعددة — خدمات دولية من Eteform",
  },
  documentLegalisation: {
    src: "/generated/pages/document-legalisation.webp",
    alt: "تصديق وأبوستيل المستندات الرسمية للشركات البريطانية",
  },
  cyprus: {
    src: "/generated/cyprus-limassol-coast.webp",
    alt: "ليماسول قبرص — خدمات الشركات والتأشيرات",
  },
  visa: {
    src: "/generated/uk-visa-passport.webp",
    alt: "جواز سفر بريطاني ومستندات التأشيرة",
  },
  uae: {
    src: "/generated/uae-dubai-marina.webp",
    alt: "دبي مارينا — تأسيس شركة UK من الإمارات",
  },
  saudi: {
    src: "/generated/saudi-riyadh-skyline.webp",
    alt: "أفق الرياض — تسجيل Ltd من السعودية",
  },
  egypt: {
    src: "/generated/egypt-cairo-nile.webp",
    alt: "القاهرة والنيل — تأسيس شركة UK من مصر",
  },
  qatar: {
    src: "/generated/qatar-doha-skyline.webp",
    alt: "أفق الدوحة — تسجيل Ltd من قطر",
  },
  morocco: {
    src: "/generated/morocco-casablanca-coast.webp",
    alt: "الدار البيضاء — تأسيس شركة UK من المغرب",
  },
} as const;

/** User-uploaded brand creatives (attachments/ → public/generated/brand/) */
export const brandMedia = {
  stripePath: {
    hero: "/generated/brand/stripe-formation-step-hero.webp",
    square: "/generated/brand/stripe-formation-step-square.webp",
    og: "/generated/brand/stripe-formation-step-og.webp",
    video: "/generated/brand/promo-stripe-path.mp4",
    poster: "/generated/brand/promo-stripe-path-poster.webp",
    altAr: "تأسيس شركة UK وفتح Stripe — دليل Eteform للعرب",
    altEn: "UK Ltd formation and Stripe path — Eteform for Arabic founders",
  },
  ukFormation: {
    hero: "/generated/pages/uk-formation/uk-formation-hero-remote-desk-1400.webp",
    square: "/generated/pages/uk-formation/uk-formation-hero-remote-desk.webp",
    og: "/generated/pages/uk-formation/uk-formation-og.webp",
    pathStill:
      "/generated/pages/uk-formation/uk-formation-path-still.webp",
    altAr: "تسجيل Ltd عن بُعد — مكتب عمل هادئ لرائد أعمال عربي",
    altEn: "Remote UK Ltd registration — quiet home office for an Arab founder",
  },
  formationToPayments: {
    hero: "/generated/brand/formation-to-payments-hero.webp",
    og: "/generated/brand/formation-to-payments-og.webp",
    altAr: "من التأسيس في UK إلى الدفع العالمي — Eteform",
    altEn: "From UK formation to global payments — Eteform",
  },
  easiestFormation: {
    hero: "/generated/brand/easiest-uk-formation-hero.webp",
    og: "/generated/brand/easiest-uk-formation-og.webp",
    altAr: "أسهل طريقة لتسجيل Ltd — Eteform",
    altEn: "The easiest way to form a UK company — Eteform",
  },
  companiesHouseTrust: {
    hero: "/generated/brand/companies-house-trust-hero.webp",
    og: "/generated/brand/companies-house-trust-og.webp",
    altAr: "تأسيس قانوني موثوق لدى Companies House — Eteform",
    altEn: "Trusted legal formation at Companies House — Eteform",
  },
  ukGlobalPayments: {
    hero: "/generated/brand/uk-global-payments-hero.webp",
    og: "/generated/brand/uk-global-payments-og.webp",
    altAr: "شركة UK ومدفوعات عالمية — Wise Business و Stripe مع Eteform",
    altEn: "UK company and global payments — Wise Business and Stripe with Eteform",
  },
  stripePortraitPromo: {
    hero: "/generated/brand/stripe-portrait-promo-hero.webp",
    square: "/generated/brand/stripe-portrait-promo-square.webp",
    og: "/generated/brand/stripe-portrait-promo-og.webp",
    altAr: "تسجيل Ltd وفتح Stripe — Eteform للعرب",
    altEn: "UK Ltd registration and Stripe setup — Eteform for Arabic founders",
  },
} as const;

/** Unique photoreal set for /uk-company-formation only — not reused on home, about, or packages. */
export const ukFormationPageMedia = {
  hero: "/generated/pages/uk-formation/uk-formation-hero-remote-desk.webp",
  pathStill: "/generated/pages/uk-formation/uk-formation-path-still.webp",
  whatHappens: "/generated/pages/uk-formation/uk-formation-what-happens.webp",
  included: "/generated/pages/uk-formation/uk-formation-included.webp",
  pricing: "/generated/pages/uk-formation/uk-formation-pricing.webp",
  whoItsFor: "/generated/pages/uk-formation/uk-formation-who-its-for.webp",
  notIncluded: "/generated/pages/uk-formation/uk-formation-not-included.webp",
  documents: "/generated/pages/uk-formation/uk-formation-documents.webp",
  acspIdv: "/generated/pages/uk-formation/uk-formation-acsp-idv.webp",
  altAr: {
    hero: "مكتب عمل عن بُعد لتأسيس شركة UK — رائد أعمال عربي",
    pathStill: "مسار تأسيس شركة UK للعرب — مدخل قانوني بلا أشخاص",
    whatHappens:
      "مستندات تأسيس على مكتب كحلي — إجراء Companies House دون نماذج حكومية",
    included: "أدوات تأسيس عن بُعد — مجلد، ماسح، ومفتاح على طاولة خشبية",
    pricing: "أتعاب الخدمة والرسم الحكومي — مجموعتين منفصلتين على حجر داكن",
    whoItsFor: "رواد أعمال عرب في مساحة عمل — تركيز هادئ دون تصوير ستوك",
    notIncluded:
      "بنك وتأشيرة وإقامة خارج التأسيس — أغراض خارج صينية فارغة",
    documents: "مستندات تحقق الهوية عن بُعد — جواز مغلق ورسالة دون بيانات مقروءة",
    acspIdv: "تحقق هوية ACSP — يد عربية تحمل جوازاً مغلقاً على مكتب عاجي",
  },
  altEn: {
    hero: "Remote UK formation — Arab founder at a quiet home office",
    pathStill: "UK formation path — legal corridor with walnut doors, no people",
    whatHappens:
      "Companies House filing stationery on a navy desk — no official forms shown",
    included:
      "Remote formation toolkit — booklet, key, scanner on a walnut tray",
    pricing:
      "Service fee and government fee — two separate stacks on dark stone",
    whoItsFor:
      "Arab professionals in a cream co-working corner — quiet concentration",
    notIncluded:
      "Banking, visa and residence outside formation — objects outside an empty tray",
    documents:
      "Remote identity documents — closed passport edge and utility letter, no readable data",
    acspIdv:
      "ACSP identity check — Arab woman's hands with closed passport on cream desk",
  },
} as const;

export function brandImage(
  key: keyof typeof brandMedia,
  variant: "hero" | "square" | "og" = "hero",
  locale: SiteLocale = "ar",
): { src: string; alt: string } {
  const item = brandMedia[key];
  const src =
    variant === "og"
      ? item.og
      : variant === "square" && "square" in item && item.square
        ? item.square
        : item.hero;
  return {
    src: versionedAsset(src),
    alt: locale === "en" ? item.altEn : item.altAr,
  };
}

export const processIcons = [
  "/icons/process-step-1.svg",
  "/icons/process-step-2.svg",
  "/icons/process-step-3.svg",
  "/icons/process-step-4.svg",
] as const;

export const categoryIcons = {
  formation: "/icons/icon-formation.svg",
  address: "/icons/icon-address.svg",
  tax: "/icons/icon-tax.svg",
  compliance: "/icons/icon-compliance.svg",
  eco: "/icons/icon-leaf.svg",
} as const;

const countryMedia: Record<string, { src: string; alt: string }> = {
  uae: {
    src: "/generated/countries/uae.webp",
    alt: "دبي مارينا — تأسيس شركة شركة محدودة في بريطانيا من الإمارات مع Eteform (ACSP وStripe)",
  },
  saudi: {
    src: "/generated/countries/saudi.webp",
    alt: "أفق الرياض — تسجيل Ltd من السعودية عن بُعد مع Eteform",
  },
  egypt: {
    src: "/generated/countries/egypt.webp",
    alt: "القاهرة والنيل — تأسيس شركة UK من مصر للفريلانس وShopify وStripe",
  },
  qatar: {
    src: "/generated/countries/qatar.webp",
    alt: "أفق الدوحة — تسجيل Ltd من قطر مع دعم عربي وACSP",
  },
  kuwait: {
    src: "/generated/countries/kuwait.webp",
    alt: "أبراج الكويت — تأسيس شركة UK من الكويت للتجارة الأونلاين وبوابات الدفع",
  },
  bahrain: {
    src: "/generated/countries/bahrain.webp",
    alt: "المنامة — تسجيل Ltd من البحرين عن بُعد مع Eteform",
  },
  oman: {
    src: "/generated/countries/oman.webp",
    alt: "مسقط — تأسيس شركة شركة محدودة في بريطانيا من عُمان مع تحقق ACSP",
  },
  jordan: {
    src: "/generated/countries/jordan.webp",
    alt: "عمّان — تسجيل Ltd من الأردن للمبرمجين والتجارة الإلكترونية",
  },
  morocco: {
    src: "/generated/countries/morocco.webp",
    alt: "الدار البيضاء — تأسيس شركة UK من المغرب للوصول إلى الأسواق الأوروبية",
  },
  lebanon: {
    src: "/generated/countries/lebanon.webp",
    alt: "بيروت — تسجيل Ltd من لبنان مع دعم عربي عن بُعد",
  },
  iraq: {
    src: "/generated/countries/iraq.webp",
    alt: "بغداد ونهر دجلة — تأسيس شركة شركة محدودة في بريطانيا من العراق مع Eteform",
  },
  tunisia: {
    src: "/generated/countries/tunisia.webp",
    alt: "تونس المتوسطية — تسجيل Ltd من تونس عن بُعد",
  },
  algeria: {
    src: "/generated/countries/algeria.webp",
    alt: "الجزائر العاصمة — تأسيس شركة UK من الجزائر مع باقات من £450",
  },
  libya: {
    src: "/generated/countries/libya.webp",
    alt: "طرابلس الساحلية — تسجيل Ltd من ليبيا عن بُعد",
  },
  yemen: {
    src: "/generated/countries/yemen.webp",
    alt: "صنعاء — تأسيس شركة شركة محدودة في بريطانيا من اليمن مع دعم ACSP عربي",
  },
  sudan: {
    src: "/generated/countries/sudan.webp",
    alt: "الخرطوم والنيل — تسجيل Ltd من السودان عن بُعد",
  },
  syria: {
    src: "/generated/countries/syria.webp",
    alt: "دمشق — تأسيس شركة UK من سوريا مع تحقق هوية ACSP",
  },
  palestine: {
    src: "/generated/countries/palestine.webp",
    alt: "رام الله — تسجيل Ltd من فلسطين عن بُعد مع Eteform",
  },
};

export function mediaForCountry(
  slug: string,
  locale: SiteLocale = "ar",
): { src: string; alt: string } {
  const countryNamesEn: Record<string, string> = {
    uae: "the UAE",
    saudi: "Saudi Arabia",
    egypt: "Egypt",
    qatar: "Qatar",
    kuwait: "Kuwait",
    bahrain: "Bahrain",
    oman: "Oman",
    jordan: "Jordan",
    morocco: "Morocco",
    lebanon: "Lebanon",
    iraq: "Iraq",
    tunisia: "Tunisia",
    algeria: "Algeria",
    libya: "Libya",
    yemen: "Yemen",
    sudan: "Sudan",
    syria: "Syria",
    palestine: "Palestine",
  };
  const media =
    countryMedia[slug] || {
      src: pageMedia.londonFormation.src,
      alt: `تأسيس شركة UK من ${slug} — Eteform`,
    };
  if (locale === "en") {
    return {
      src: versionedAsset(media.src),
      alt: `UK Ltd registration from ${countryNamesEn[slug] || slug} — remote ACSP with Eteform packages from £450`,
    };
  }
  return { src: versionedAsset(media.src), alt: media.alt };
}

/** صور صفحات «المزيد» — كل صفحة بصورة فريدة عالية الدقة */
const morePageMedia: Record<string, { src: string; alt: string }> = {
  "uk-visas": {
    src: "/generated/more/uk-visas.webp",
    alt: "مستندات تأشيرة بريطانيا وجواز سفر على مكتب احترافي",
  },
  "visa-medical": {
    src: "/generated/more/visa-medical.webp",
    alt: "فحص طبي للتأشيرة البريطانية — عيادة ومستندات طبية",
  },
  "certified-translation": {
    src: "/generated/more/certified-translation.webp",
    alt: "ترجمة معتمدة عربي وإنجليزي — مستندات رسمية على المكتب",
  },
  cyprus: {
    src: "/generated/more/cyprus.webp",
    alt: "مكتب يطل على ساحل قبرص — مقارنة تأسيس UK وقبرص",
  },
  "cyprus-residency": {
    src: "/generated/more/cyprus-residency.webp",
    alt: "فيلا وإطلالة متوسطية — الإقامة الدائمة في قبرص عبر الاستثمار",
  },
  "cyprus-pink-slip": {
    src: "/generated/more/cyprus-pink-slip.webp",
    alt: "البطاقة الوردية وإقامة مؤقتة في قبرص — مستندات على طاولة مشمسة",
  },
  "uk-vs-dubai": {
    src: "/generated/more/uk-vs-dubai.webp",
    alt: "مقارنة تأسيس شركة شركة في بريطانيا وشركة في دبي — مكتبان ونطاقان قضائيان",
  },
  "uk-vs-us-llc": {
    src: "/generated/more/uk-vs-us-llc.webp",
    alt: "مقارنة US LLC و شركة في بريطانيا — مستندات تأسيس على مكتب احترافي",
  },
  "uk-tax-guide": {
    src: "/generated/more/uk-tax-guide.webp",
    alt: "الدليل الضريبي لشركات UK — مستندات HMRC وحسابات على المكتب",
  },
};

/** صورة فريدة حسب نوع الصفحة / الدولة */
export function mediaForSlug(slug: string): { src: string; alt: string } {
  const media =
    morePageMedia[slug] || countryMedia[slug] || pageMedia.londonFormation;
  return { src: versionedAsset(media.src), alt: media.alt };
}

export function mediaForMorePage(
  slug: string,
  locale: SiteLocale = "ar",
): { src: string; alt: string } {
  const moreAltEn: Record<string, string> = {
    "uk-visas": "UK visa documents and passport on a professional desk",
    "visa-medical": "UK visa medical examination documents",
    "certified-translation": "Certified Arabic and English document translation",
    cyprus: "Cyprus coastline office — UK vs Cyprus company comparison",
    "cyprus-residency": "Cyprus permanent residency through investment",
    "cyprus-pink-slip": "Cyprus pink slip temporary residence documents",
    "uk-vs-dubai": "UK vs Dubai company formation comparison — London office view",
    "uk-vs-us-llc": "US LLC vs شركة في بريطانيا company formation comparison documents",
    "uk-tax-guide": "UK company tax guide — HMRC documents and calculations on desk",
  };
  const media =
    morePageMedia[slug] || {
      src: pageMedia.londonFormation.src,
      alt: `خدمة ${slug} — Eteform`,
    };
  if (locale === "en") {
    return {
      src: versionedAsset(media.src),
      alt: moreAltEn[slug] || `Eteform service: ${slug.replace(/-/g, " ")}`,
    };
  }
  return { src: versionedAsset(media.src), alt: media.alt };
}

const serviceMedia: Record<string, { src: string; alt: string }> = {
  formation: {
    src: "/generated/services/formation.webp",
    alt: "أفق لندن المالي — تأسيس شركة شركة محدودة في بريطانيا لرواد الأعمال العرب",
  },
  same_day: {
    src: "/generated/services/same-day.webp",
    alt: "تسجيل Ltd في نفس اليوم — مكتب عمل عاجل في لندن",
  },
  formation_llp: {
    src: "/generated/services/llp.webp",
    alt: "شراكة مهنية LLP في بريطانيا — اجتماع مؤسسين في مكتب حديث",
  },
  registered_office: {
    src: "/generated/services/registered-office.webp",
    alt: "عنوان مسجّل رسمي في لندن لمراسلات Companies House",
  },
  director_address: {
    src: "/generated/services/director-address.webp",
    alt: "حماية عنوان المدير على السجل العام — خصوصية المديرين",
  },
  virtual_office: {
    src: "/generated/services/virtual-office.webp",
    alt: "مكتب افتراضي في لندن — استقبال ومراسلات أعمال احترافية",
  },
  vat_registration: {
    src: "/generated/services/vat.webp",
    alt: "تسجيل ضريبة القيمة المضافة VAT لدى HMRC لشركات UK",
  },
  paye_setup: {
    src: "/generated/services/paye.webp",
    alt: "إعداد نظام الرواتب PAYE للموظفين في بريطانيا",
  },
  corporation_tax: {
    src: "/generated/services/corporation-tax.webp",
    alt: "ضريبة الشركات Corporation Tax — امتثال HMRC",
  },
  confirmation_statement: {
    src: "/generated/services/confirmation.webp",
    alt: "Confirmation Statement CS01 السنوي لـ Companies House",
  },
  dormant_accounts: {
    src: "/generated/services/dormant.webp",
    alt: "حسابات الشركات الخاملة Dormant Accounts",
  },
  bank_referral: {
    src: "/generated/services/banking.webp",
    alt: "فتح حساب بنكي تجاري لشركة شركة محدودة في بريطانيا لغير المقيمين",
  },
  premium_virtual_office: {
    src: "/generated/services/pvo-special-offer-650.webp",
    alt: "عرض ETEFORM الخاص — عنوان تجاري لندن السنة الأولى £650 بدلاً من £3,600",
  },
  virtual_numbers: {
    src: "/generated/services/virtual-numbers.webp",
    alt: "أرقام هاتف دولية وخدمات كول سنتر — خط صوتي للشركات",
  },
  us_llc_full: {
    src: "/generated/services/us-llc-full.webp",
    alt: "تأسيس LLC أمريكية — باقة متكاملة مع EIN",
  },
  us_corp_full: {
    src: "/generated/services/us-corp-full.webp",
    alt: "تأسيس C-Corp / S-Corp أمريكية — باقة متكاملة",
  },
  uae_full: {
    src: "/generated/services/uae-full.webp",
    alt: "تأسيس شركة الإمارات + إقامة المستثمر",
  },
  saudi_full: {
    src: "/generated/services/saudi-full.webp",
    alt: "تأسيس شركة السعودية + إقامة المستثمر",
  },
  egypt_full: {
    src: "/generated/services/egypt-full.webp",
    alt: "تأسيس شركة في مصر — باقة متكاملة",
  },
  turkey_full: {
    src: "/generated/services/turkey-full.webp",
    alt: "تأسيس شركة تركيا + إقامة المستثمر",
  },
  georgia_llc: {
    src: "/generated/services/georgia-llc.webp",
    alt: "تأسيس شركة في جورجيا — باقة LLC",
  },
  cyprus_full: {
    src: "/generated/services/cyprus-full.webp",
    alt: "تأسيس شركة قبرص + إقامة مستثمر",
  },
  offshore_bvi: {
    src: "/generated/services/offshore-bvi.webp",
    alt: "تأسيس شركة BVI أوفشور",
  },
  offshore_seychelles: {
    src: "/generated/services/offshore-seychelles.webp",
    alt: "تأسيس شركة سيشل أوفشور",
  },
  offshore_belize: {
    src: "/generated/services/offshore-belize.webp",
    alt: "تأسيس شركة بيليز أوفشور",
  },
  offshore_rak: {
    src: "/generated/services/offshore-rak.webp",
    alt: "تأسيس شركة رأس الخيمة RAK ICC",
  },
  crypto_license: {
    src: "/generated/pages/crypto-fintech-licenses.webp",
    alt: "استشارات تراخيص العملات الرقمية والمنصات في بيئة Eteform",
  },
  fintech_license: {
    src: "/generated/pages/crypto-fintech-licenses.webp",
    alt: "تراخيص الفنتك وخدمات الدفع — استشارات Eteform المهنية",
  },
  ready_files_us: {
    src: "/generated/services/ready-files-us.webp",
    alt: "ملفات جاهزة للتأسيس — حزمة مستندات",
  },
  virtual_office_intl: {
    src: "/generated/services/virtual-office-intl.webp",
    alt: "مكتب افتراضي دولي + عنوان مسجل",
  },
  bank_account_intl: {
    src: "/generated/services/bank-account-intl.webp",
    alt: "مساعدة فتح حساب بنكي دولي للشركات",
  },
  trademark_intl: {
    src: "/generated/services/trademark-intl.webp",
    alt: "تسجيل العلامات التجارية دولياً",
  },
  accounting_intl: {
    src: "/generated/services/accounting-intl.webp",
    alt: "خدمات المحاسبة والمراجعة السنوية الدولية",
  },
  tax_compliance_intl: {
    src: "/generated/services/tax-compliance-intl.webp",
    alt: "الامتثال الضريبي وإعداد الإقرارات الدولية",
  },
};

const serviceAltEn: Record<string, string> = {
  formation: "شركة محدودة في بريطانيا company formation documents and certificate",
  same_day: "Same-day UK company incorporation filing at Companies House",
  formation_llp: "شركة محدودة في بريطانيا Liability Partnership (LLP) formation",
  registered_office: "London registered office address for a UK company",
  director_address: "Director service address for Companies House privacy",
  virtual_office: "London virtual office and business mail handling",
  vat_registration: "UK VAT registration with HMRC",
  paye_setup: "PAYE payroll setup for UK employers",
  corporation_tax: "Corporation Tax registration and UTR for UK companies",
  confirmation_statement: "Annual CS01 Confirmation Statement filing",
  dormant_accounts: "Dormant company accounts for inactive شركة في بريطانياs",
  bank_referral: "Business bank account guidance after UK Ltd registration",
  premium_virtual_office:
    "ETEFORM special offer — London commercial address first year £650 instead of £3,600",
  virtual_numbers:
    "International business phone numbers and call-center DID voice lines",
  us_llc_full: "US LLC Full Package — formation, EIN, and bank account",
  us_corp_full: "US C-Corp / S-Corp Full Package formation",
  uae_full: "UAE Company formation with Investor Visa",
  saudi_full: "Saudi Company formation with Investor Visa",
  egypt_full: "Egypt Company formation full package",
  turkey_full: "Turkey Company formation with Investor Residence",
  georgia_llc: "Georgia LLC formation package",
  cyprus_full: "Cyprus Company formation with Investor Residence",
  offshore_bvi: "BVI Offshore Company formation",
  offshore_seychelles: "Seychelles Offshore Company formation",
  offshore_belize: "Belize Offshore Company formation",
  offshore_rak: "RAK ICC Offshore Company formation",
  crypto_license: "Cryptocurrency exchange license",
  fintech_license: "Fintech and payment services license",
  ready_files_us: "Ready Files — pre-filled formation pack",
  virtual_office_intl: "Virtual Office and Registered Address internationally",
  bank_account_intl: "Bank account opening assistance",
  trademark_intl: "Trademark registration services",
  accounting_intl: "Accounting and annual audit services",
  tax_compliance_intl: "Tax compliance and filing services",
};

export function mediaForService(
  slug: string,
  locale: SiteLocale = "ar",
): { src: string; alt: string } {
  const id = slug.replace(/-/g, "_");
  const media =
    serviceMedia[id] ||
    serviceMedia[slug] || {
      src: pageMedia.londonFormation.src,
      alt: `خدمة ${id} — Eteform UK Ltd registration`,
    };
  if (locale === "en") {
    return {
      src: versionedAsset(media.src),
      alt:
        serviceAltEn[id] ||
        serviceAltEn[slug] ||
        `UK company service: ${id.replace(/_/g, " ")} — Eteform`,
    };
  }
  return { src: versionedAsset(media.src), alt: media.alt };
}

/** مسارات بطاقات الخدمات — كل خدمة بصورة فريدة */
export const serviceImages: Record<string, string> = Object.fromEntries(
  Object.entries(serviceMedia).map(([id, m]) => [id, m.src]),
);

const activityMedia: Record<string, { src: string; alt: string }> = {
  "youtube-creators": {
    src: "/generated/activities/youtube-creators.webp",
    alt: "استوديو صناع محتوى ويوتيوبرز — تأسيس شركة UK للمبدعين",
  },
  "amazon-ecommerce": {
    src: "/generated/activities/amazon-ecommerce.webp",
    alt: "تجارة أمازون وإلكترونية — شركة بريطانية للبيع عبر المنصات",
  },
  "shopify-stores": {
    src: "/generated/activities/shopify-stores.webp",
    alt: "متاجر Shopify — تأسيس شركة UK لمتجرك الإلكتروني",
  },
  "freelancers-consultants": {
    src: "/generated/activities/freelancers-consultants.webp",
    alt: "المستقلون والاستشارات — كيان بريطاني للتعاقد الدولي",
  },
  "saas-apps": {
    src: "/generated/activities/saas-apps.webp",
    alt: "برمجيات وتطبيقات SaaS — شركة UK للتقنية",
  },
  "digital-agencies": {
    src: "/generated/activities/digital-agencies.webp",
    alt: "وكالات التسويق الرقمي — تسجيل Ltd للوكالة",
  },
  dropshipping: {
    src: "/generated/activities/dropshipping.webp",
    alt: "الدروبشيبينغ — شركة UK للشحن والبيع عن بُعد",
  },
  "online-courses": {
    src: "/generated/activities/online-courses.webp",
    alt: "الدورات والمنتجات الرقمية — كيان بريطاني للتعليم الإلكتروني",
  },
  "import-export": {
    src: "/generated/activities/import-export.webp",
    alt: "الاستيراد والتصدير — شركة بريطانية للتجارة الدولية",
  },
  "affiliate-marketing": {
    src: "/generated/activities/affiliate-marketing.webp",
    alt: "التسويق بالعمولة — تأسيس شركة UK للأفيليت",
  },
  "holding-investments": {
    src: "/generated/activities/holding-investments.webp",
    alt: "شركات قابضة واستثمار — هيكلة استثمارية بريطانية",
  },
  "design-creative": {
    src: "/generated/activities/design-creative.webp",
    alt: "التصميم والإبداع — شركة UK للاستوديوهات الإبداعية",
  },
  "tourism-travel": {
    src: "/generated/activities/tourism-travel.webp",
    alt: "شركات السياحة والسفر — تأسيس شركة سياحة في بريطانيا",
  },
  "training-centers": {
    src: "/generated/activities/training-centers.webp",
    alt: "مراكز التدريب والتعليم — شركة بريطانية للتدريب",
  },
  "online-education": {
    src: "/generated/activities/online-education.webp",
    alt: "التعليم الأونلاين والمنصات — كيان UK للتعليم الرقمي",
  },
  "online-nutrition": {
    src: "/generated/activities/online-nutrition.webp",
    alt: "التغذية والمتابعة أونلاين — شركة بريطانية لبرامج التغذية",
  },
  "official-gazette-publishing": {
    src: "/generated/activities/official-gazette-publishing.webp",
    alt: "الجريدة والنشر والإعلام — شركة نشر بريطانية",
  },
  "real-estate": {
    src: "/generated/activities/real-estate.webp",
    alt: "العقارات والاستثمار العقاري — شركة UK عقارية",
  },
  "logistics-shipping": {
    src: "/generated/activities/logistics-shipping.webp",
    alt: "الشحن واللوجستيات — شركة بريطانية للشحن",
  },
  "events-management": {
    src: "/generated/activities/events-management.webp",
    alt: "تنظيم الفعاليات والمؤتمرات — شركة UK للفعاليات",
  },
  "beauty-cosmetics": {
    src: "/generated/activities/beauty-cosmetics.webp",
    alt: "التجميل والعطور — شركة بريطانية لمنتجات التجميل",
  },
  "translation-localization": {
    src: "/generated/activities/translation-localization.webp",
    alt: "الترجمة والتعريب — شركة UK لخدمات الترجمة",
  },
  "certified-translation-company": {
    src: "/generated/activities/certified-translation-company.webp",
    alt: "شركة ترجمة معتمدة بريطانية — باقة £880 شاملة العنوان ورسم السجل وتحقق الهوية",
  },
  "recruitment-hr": {
    src: "/generated/activities/recruitment-hr.webp",
    alt: "التوظيف والموارد البشرية — شركة بريطانية للتوظيف",
  },
  "construction-contracting": {
    src: "/generated/activities/construction-contracting.webp",
    alt: "المقاولات والتشييد — شركة UK للمقاولات",
  },
  "food-restaurants": {
    src: "/generated/activities/food-restaurants.webp",
    alt: "الأغذية والمطاعم كلاود كيتشن — شركة بريطانية غذائية",
  },
  "it-outsourcing": {
    src: "/generated/activities/it-outsourcing.webp",
    alt: "البرمجة والأوتسورس — شركة UK لتقنية المعلومات",
  },
  "car-trading": {
    src: "/generated/activities/car-trading.webp",
    alt: "تجارة السيارات — شركة بريطانية لتجارة السيارات",
  },
  "medical-consulting": {
    src: "/generated/activities/medical-consulting.webp",
    alt: "الاستشارات الصحية والطبية — شركة UK طبية استشارية",
  },
  "cosmetics-white-label": {
    src: "/generated/activities/cosmetics-white-label.webp",
    alt: "صناعة تجميل وايت ليبل — شركة بريطانية لتصنيع التجميل",
  },
  "stripe-payment-gateways": {
    src: "/generated/activities/stripe-payment-gateways.webp",
    alt: "Stripe وبوابات الدفع — شركة UK لاستقبال المدفوعات",
  },
  "mobile-app-publishers": {
    src: "/generated/activities/mobile-app-publishers.webp",
    alt: "نشر تطبيقات الموبايل — شركة بريطانية لنشر التطبيقات",
  },
  "study-abroad-consulting": {
    src: "/generated/activities/study-abroad-consulting.webp",
    alt: "استشارات الدراسة بالخارج — شركة UK للاستشارات التعليمية",
  },
  "gold-jewelry-trading": {
    src: "/generated/activities/gold-jewelry-trading.webp",
    alt: "تجارة الذهب والمجوهرات — شركة بريطانية للمعادن الثمينة",
  },
  "supplements-nutrition": {
    src: "/generated/activities/supplements-nutrition.webp",
    alt: "المكملات الغذائية والفيتامينات — شركة UK للمكملات",
  },
  "fashion-clothing-brand": {
    src: "/generated/activities/fashion-clothing-brand.webp",
    alt: "علامات الأزياء والملابس — شركة بريطانية للأزياء",
  },
  "game-studios": {
    src: "/generated/activities/game-studios.webp",
    alt: "استوديوهات الألعاب — شركة UK لتطوير الألعاب",
  },
  "call-center-bpo": {
    src: "/generated/activities/call-center-bpo.webp",
    alt: "كول سنتر وخدمات BPO — شركة بريطانية لخدمات العملاء",
  },
  "solar-energy-trading": {
    src: "/generated/activities/solar-energy-trading.webp",
    alt: "الطاقة الشمسية والمعدات — شركة UK للطاقة المتجددة",
  },
  "agri-export": {
    src: "/generated/activities/agri-export.webp",
    alt: "التصدير الزراعي والغذائي — شركة بريطانية للتصدير",
  },
  "auto-parts-trading": {
    src: "/generated/activities/auto-parts-trading.webp",
    alt: "قطع غيار السيارات — شركة UK لتجارة قطع الغيار",
  },
  "media-production": {
    src: "/generated/activities/media-production.webp",
    alt: "الإنتاج الإعلامي والفيديو — شركة بريطانية للإنتاج",
  },
  "ad-media-buying": {
    src: "/generated/activities/ad-media-buying.webp",
    alt: "شراء الإعلانات الممولة — شركة UK للإعلانات الرقمية",
  },
  "cybersecurity-consulting": {
    src: "/generated/activities/cybersecurity-consulting.webp",
    alt: "الأمن السيبراني — شركة بريطانية لاستشارات الأمن",
  },
  "law-office-expansion": {
    src: "/generated/activities/law-office-expansion.webp",
    alt: "توسّع مكتب محاماة مصري إلى بريطانيا — شركة بريطانية وعنوان في لندن",
  },
  "pharmaceutical-consulting": {
    src: "/generated/activities/pharmaceutical-consulting.webp",
    alt: "استشارات صيدلانية لأدوية التخسيس وبرامج الغذاء — صيادلة مرخّصون",
  },
  "medical-tourism-coordination": {
    src: "/generated/activities/medical-tourism-coordination.webp",
    alt: "تنسيق السياحة العلاجية — شركة بريطانية لترتيب الموعد وترجمة التقارير",
  },
  "accounting-bookkeeping": {
    src: "/generated/activities/accounting-bookkeeping.webp",
    alt: "محاسبة ومسك دفاتر — شركة بريطانية لمكتب يفوتر عملاء عرباً",
  },
  "arabic-coffee-brand": {
    src: "/generated/activities/arabic-coffee-brand.webp",
    alt: "علامة قهوة عربية — شركة بريطانية للبيع في أوروبا",
  },
  "halal-certification-consulting": {
    src: "/generated/activities/halal-certification-consulting.webp",
    alt: "استشارات اعتماد الحلال — تجهيز ملف المصنع لجهة الاعتماد",
  },
  "london-property-management": {
    src: "/generated/activities/london-property-management.webp",
    alt: "إدارة عقارات لندن — لملاك خليجيين عبر شركة بريطانية",
  },
  "quranic-online-education": {
    src: "/generated/activities/quranic-online-education.webp",
    alt: "تعليم قرآني عن بُعد — أكاديمية تجويد بفاتورة بريطانية",
  },
  "fire-pump-white-label": {
    src: "/generated/activities/fire-pump-white-label.webp",
    alt: "طرمبات إطفاء وايت ليبل — شركة بريطانية ومسار FM Approved وUL Listed",
  },
};

export function mediaForActivity(
  slug: string,
  locale: SiteLocale = "ar",
): { src: string; alt: string } {
  const media =
    activityMedia[slug] || {
      src: pageMedia.londonFormation.src,
      alt: `نشاط ${slug} — تأسيس شركة UK مع Eteform`,
    };
  if (locale === "en") {
    return {
      src: versionedAsset(media.src),
      alt: `UK Ltd registration for ${slug.replace(/-/g, " ")} — Eteform`,
    };
  }
  return { src: versionedAsset(media.src), alt: media.alt };
}

export const activityImages: Record<string, string> = Object.fromEntries(
  Object.entries(activityMedia).map(([id, m]) => [id, m.src]),
);

/** Every curated {src, alt} image across all five maps, flattened — used by
 * the SEO Autopilot's geo-images.ts to pick a relevant existing image for
 * generated content instead of paying for AI image generation. */
export function allMedia(): Array<{ src: string; alt: string }> {
  return [
    ...Object.values(pageMedia),
    ...Object.values(brandMedia).flatMap((b) => [
      { src: b.hero, alt: b.altAr },
      ...("og" in b && b.og ? [{ src: b.og, alt: b.altAr }] : []),
    ]),
    ...Object.values(countryMedia),
    ...Object.values(morePageMedia),
    ...Object.values(serviceMedia),
    ...Object.values(activityMedia),
  ];
}
