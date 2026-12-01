import type { SiteLocale } from "@/lib/locale";

/** Egyptian company formation (GAFI) — distinct from `/egypt` (UK Ltd from Egypt). */
export const EGYPT_COMPANY_FORMATION_PATH = "/egypt-company-formation";

/** Last editorial review of public Egypt GAFI landing facts (ISO date). */
export const EGYPT_LAST_REVIEWED = "2026-12-01";

export type EgyptCompanyTypeId =
  | "sole"
  | "one-person"
  | "llc"
  | "partnership"
  | "joint-stock";

export type EgyptCompanyType = {
  id: EgyptCompanyTypeId;
  nameAr: string;
  nameEn: string;
  summaryAr: string;
  summaryEn: string;
  capitalAr: string;
  capitalEn: string;
  partnersAr: string;
  partnersEn: string;
  conditionsAr: string[];
  conditionsEn: string[];
  documentsAr: string[];
  documentsEn: string[];
  channelsAr: string;
  channelsEn: string;
  bestForAr: string;
  bestForEn: string;
};

export type EgyptCard = { title: string; body: string };
export type EgyptFaq = { q: string; a: string };
export type EgyptStep = { n: string; title: string; body: string };
export type EgyptCostItem = { title: string; body: string };

/**
 * Requirements summarised from GAFI eServices (portal.gafi.gov.eg).
 * Figures and document lists follow the published GAFI service pages;
 * activity-specific approvals and free-zone extras may still apply.
 */
export const EGYPT_COMPANY_TYPES: EgyptCompanyType[] = [
  {
    id: "sole",
    nameAr: "المنشأة الفردية",
    nameEn: "Sole proprietorship",
    summaryAr:
      "منشأة يملكها فرد واحد يديرها بنفسه، ويحصل على الأرباح ويتحمّل المسؤوليات. تُعامل كتاجر فرد وفق قانون التجارة، وتُؤسَّس عبر الهيئة وفق قانون الاستثمار 72 لسنة 2017. مناسبة لمن يريد فتح نشاط تجاري أو حرفي بسرعة بإجراءات أخف من شركات الأموال.",
    summaryEn:
      "A business owned and run by one person, who takes the profits and bears the liabilities. It is treated as an individual trader under the Commercial Code and is formed through GAFI under Investment Law 72/2017. A fit when you want a lighter setup than capital companies.",
    capitalAr: "يحدَّد رأس المال حسب رغبة صاحب المنشأة (لا حد أدنى عام معلن في متطلبات الخدمة).",
    capitalEn:
      "Capital is set by the owner (no general minimum stated on the GAFI service page).",
    partnersAr: "مالك واحد",
    partnersEn: "One owner",
    bestForAr: "من يعمل بمفرده ويريد بدء نشاط بسيط مع سجل تجاري وبطاقة ضريبية",
    bestForEn: "Solo operators who need a simple trade registration path",
    conditionsAr: [
      "ملكية وإدارة فردية",
      "موافقة الجهة المختصة مسبقاً إذا كان النشاط يتطلب ترخيصاً خاصاً",
      "للمناطق الحرة العامة: موافقة مجلس إدارة المنطقة قبل التأسيس",
    ],
    conditionsEn: [
      "Single owner and manager",
      "Prior approval from the competent authority when the activity needs a special licence",
      "Public free zones: free-zone board approval before formation",
    ],
    documentsAr: [
      "توكيل مميكن من صاحب المنشأة إذا تم التأسيس عبر وكيل (منصوص فيه على تأسيس الشركات)",
      "إثبات شخصية ساري لصاحب المنشأة (رقم قومي للمصري / جواز للأجنبي)",
      "إثبات شخصية ساري للوكيل (وجواز الأجنبي مع إقامة سارية إن وُجد)",
      "نموذج التعريف بالمستثمر لصاحب المنشأة الأجنبي + نسخة على CD عند الحاجة",
      "موافقة الجهة المختصة للأنشطة الخاضعة لموافقة مسبقة",
      "تقرير تقييم الحصة العينية من أهل الخبرة عند تقديم حصة عينية",
    ],
    documentsEn: [
      "Digitised power of attorney if filing through an agent (must authorise company formation)",
      "Valid ID for the owner (national ID for Egyptians / passport for foreigners)",
      "Valid ID for the agent (foreign passports need a valid residence permit)",
      "Investor identification form for a foreign owner, plus CD copy when required",
      "Competent-authority approval for activities that need prior consent",
      "Expert valuation report when contributing an in-kind share",
    ],
    channelsAr: "البوابة الإلكترونية فقط",
    channelsEn: "Electronic portal only",
  },
  {
    id: "one-person",
    nameAr: "شركة الشخص الواحد",
    nameEn: "One-person company",
    summaryAr:
      "شكل قانوني يسمح لشخص طبيعي أو اعتباري بتأسيس شركة بمفرده بمسؤولية محدودة، استثناءً من قاعدة الشريكين في القانون المدني. خيار شائع لمن يريد كياناً مستقلاً دون شركاء، مع إيداع كامل رأس المال قبل التأسيس.",
    summaryEn:
      "A limited-liability form that lets one natural or legal person incorporate alone, as an exception to the two-partner rule in the Civil Code. Popular when you want a separate legal entity without partners and can deposit the full capital before filing.",
    capitalAr: "لا يقل عن 1,000 جنيه مصري، مع شهادة بنكية بإيداع كامل رأس المال",
    capitalEn:
      "At least EGP 1,000, with a bank certificate confirming the full capital deposit",
    partnersAr: "مؤسس واحد (شخص طبيعي أو اعتباري)",
    partnersEn: "One founder (natural or legal person)",
    bestForAr: "مستقلون ومستثمرون أفراد يريدون مسؤولية محدودة دون شريك ثانٍ",
    bestForEn: "Solo founders who want limited liability without a second partner",
    conditionsAr: [
      "مسؤولية محدودة في حدود رأس المال",
      "شهادة عدم التباس الاسم من السجل التجاري (عبر منصة مصر الرقمية)",
      "إيداع كامل رأس المال قبل التأسيس",
      "مستشار قانوني بدرجة محامٍ استئناف على الأقل",
      "موافقة مسبقة للأنشطة الخاضعة لترخيص خاص",
    ],
    conditionsEn: [
      "Liability limited to the capital",
      "Name non-confusion certificate from the commercial registry (via Egypt Digital)",
      "Full capital deposited before incorporation",
      "Legal counsel admitted at least to the Court of Appeal bar",
      "Prior approval for regulated activities",
    ],
    documentsAr: [
      "شهادة عدم التباس الاسم معتمدة من السجل التجاري",
      "شهادة بنكية بإيداع كامل رأس المال (لا يقل عن 1,000 جنيه)",
      "توكيل بتأسيس شركة الشخص الواحد والتوقيع أمام الشهر العقاري",
      "للشخص الاعتباري: توكيل الممثل القانوني + مستخرج سجل تجاري حديث",
      "موافقة رئيس مجلس الوزراء أو الوزير المختص إذا كان المؤسس من أشخاص القانون العام",
      "نماذج التعريف بالمستثمر للمؤسس أو المدير الأجنبي + نسخة على CD",
      "مستخرج/إقرار مراقب الحسابات من سجل المحاسبين موجّه لهيئة الاستثمار",
      "إثبات شخصية للمؤسس والوكيل",
      "كارنيه محامٍ ابتدائي ساري للتصديق على العقد أمام النقابة",
      "تحديد اسم وعنوان المستشار القانوني (محامٍ استئناف فأعلى)",
      "تقرير تقييم الحصة العينية وإقرار المؤسس عند وجود حصة عينية",
    ],
    documentsEn: [
      "Commercial-registry name clearance certificate",
      "Bank certificate for the full capital deposit (minimum EGP 1,000)",
      "Power of attorney to form a one-person company and sign before notarisation",
      "For a legal-person founder: legal representative POA + recent commercial registry extract",
      "Cabinet or competent-minister approval if the founder is a public-law person",
      "Investor ID forms for a foreign founder/manager, plus CD copy",
      "Auditor extract/acceptance from the accountants register addressed to GAFI",
      "ID copies for the founder and agent",
      "Valid Bar Association card (at least first-instance counsel) for contract authentication",
      "Name and address of legal counsel (Appeal-level advocate or higher)",
      "In-kind share valuation report and founder acknowledgement when applicable",
    ],
    channelsAr: "البوابة الإلكترونية ومركز خدمات المستثمرين",
    channelsEn: "Electronic portal and Investor Services Centre",
  },
  {
    id: "llc",
    nameAr: "شركة ذات مسؤولية محدودة",
    nameEn: "Limited liability company (LLC)",
    summaryAr:
      "شركة أموال بعدد شركاء بين اثنين وخمسين؛ مسؤولية كل شريك بقدر حصته. لا اكتتاب عام ولا قيد في البورصة، وانتقال الحصص يخضع لحق الاسترداد وفق العقد والقانون 159 لسنة 1981. الأكثر طلباً لتأسيس الشركات الصغيرة والمتوسطة في مصر.",
    summaryEn:
      "A capital company with 2–50 partners; each partner is liable only up to their share. No public subscription or stock-exchange listing; share transfers follow pre-emption rules under Law 159/1981. The most common path for Egyptian SMEs and multi-founder startups.",
    capitalAr:
      "لا يظهر حد أدنى عام في متطلبات خدمة الهيئة؛ قد يفرض النشاط المنظَّم حداً أدنى منفصلاً لرأس المال المدفوع",
    capitalEn:
      "No general minimum is listed on the GAFI service page; a regulated activity may still impose its own paid-up capital floor",
    partnersAr: "من 2 إلى 50 شريكاً",
    partnersEn: "2 to 50 partners",
    bestForAr: "شركاء يريدون مسؤولية محدودة وإدارة مرنة دون اكتتاب عام",
    bestForEn: "Partners who want limited liability and flexible governance without a public offer",
    conditionsAr: [
      "لا اكتتاب عام ولا إصدار أسهم/سندات قابلة للتداول",
      "شهادة عدم التباس الاسم التجاري",
      "مستشار قانوني بدرجة محامٍ استئناف على الأقل",
      "مراقب حسابات مؤهل لمراجعة شركات الأموال",
      "موافقة مسبقة للأنشطة الخاضعة لترخيص خاص",
    ],
    conditionsEn: [
      "No public offering and no tradable shares/bonds",
      "Trade-name non-confusion certificate",
      "Legal counsel at Appeal-bar level or higher",
      "Auditor qualified to review capital companies",
      "Prior approval for regulated activities",
    ],
    documentsAr: [
      "شهادة عدم التباس الاسم التجاري",
      "توكيلات مميكنة من جميع الشركاء عند التأسيس عبر وكيل (مع عبارة التعاقد مع النفس والغير إن كان الوكيل شريكاً)",
      "إثبات شخصية للشركاء (رقم قومي / جواز)",
      "مستخرج/إقرار مراقب الحسابات موجّه لهيئة الاستثمار",
      "كارنيه محامٍ ابتدائي ساري للتصديق على العقد",
      "نماذج التعريف بالمستثمر للشركاء الأجانب + نسخة على CD",
      "تحديد اسم وعنوان المستشار القانوني (محامٍ استئناف فأعلى)",
      "إثبات شخصية للوكيل مع إقامة سارية للأجنبي",
      "موافقة الجهة المختصة عند الحاجة",
      "تقرير تقييم الحصة العينية من أهل الخبرة عند الاقتضاء",
    ],
    documentsEn: [
      "Trade-name clearance certificate",
      "Digitised POAs from all partners when filing via an agent (self-and-third-party clause if the agent is a partner)",
      "Partner IDs (national ID / passport)",
      "Auditor extract/acceptance addressed to GAFI",
      "Valid Bar card (at least first-instance) for contract authentication",
      "Investor ID forms for foreign partners, plus CD copy",
      "Name and address of Appeal-level legal counsel",
      "Agent ID (foreign agents need valid residence)",
      "Competent-authority approval when required",
      "Expert in-kind valuation when applicable",
    ],
    channelsAr: "البوابة الإلكترونية فقط",
    channelsEn: "Electronic portal only",
  },
  {
    id: "partnership",
    nameAr: "شركات الأشخاص (تضامن — توصية بسيطة)",
    nameEn: "Partnerships (general / limited)",
    summaryAr:
      "شركات تقوم على الاعتبار الشخصي (تضامن أو توصية بسيطة). لا يجوز أن يقل عدد الشركاء عن اثنين، وتُؤسَّس عبر الهيئة وفق قانون الاستثمار 72 لسنة 2017. مناسبة للشراكات العائلية أو المهنية التي تعتمد على الثقة بين الشركاء.",
    summaryEn:
      "Person-based companies (general partnership or simple limited partnership). At least two partners; formed through GAFI under Investment Law 72/2017. Suited to family or professional partnerships built on personal trust.",
    capitalAr: "لا يقل عن 300,000 جنيه مصري",
    capitalEn: "At least EGP 300,000",
    partnersAr: "شريكان فأكثر",
    partnersEn: "Two or more partners",
    bestForAr: "شركاء يعتمدون على الاعتبار الشخصي مع حد أدنى لرأس المال 300 ألف جنيه",
    bestForEn: "Partners who accept personal consideration with a EGP 300,000 capital floor",
    conditionsAr: [
      "حد أدنى لرأس المال 300 ألف جنيه",
      "الاعتبار الشخصي أساس التعامل مع الشركة",
      "موافقة مسبقة للأنشطة الخاضعة لترخيص خاص",
      "للمناطق الحرة العامة: موافقة مجلس إدارة المنطقة قبل التأسيس",
    ],
    conditionsEn: [
      "Minimum capital EGP 300,000",
      "Personal consideration is central to the company",
      "Prior approval for regulated activities",
      "Public free zones: free-zone board approval before formation",
    ],
    documentsAr: [
      "توكيلات مميكنة من جميع الشركاء عند التأسيس عبر وكيل",
      "إثبات شخصية للشركاء (رقم قومي / جواز)",
      "كارنيه محامٍ ابتدائي ساري للتصديق على العقد",
      "نماذج التعريف بالمستثمر للشركاء الأجانب + نسخة على CD",
      "إثبات شخصية للوكيل مع إقامة سارية للأجنبي",
      "موافقة الجهة المختصة عند الحاجة",
      "تقرير تقييم الحصة العينية عند الاقتضاء",
      "حالات خاصة (وفاة صاحب منشأة فردية / قُصَّر): مستندات إضافية وفق إعلان الهيئة",
    ],
    documentsEn: [
      "Digitised POAs from all partners when filing via an agent",
      "Partner IDs (national ID / passport)",
      "Valid Bar card (at least first-instance) for contract authentication",
      "Investor ID forms for foreign partners, plus CD copy",
      "Agent ID (foreign agents need valid residence)",
      "Competent-authority approval when required",
      "Expert in-kind valuation when applicable",
      "Special cases (deceased sole trader / minors): extra papers as GAFI lists",
    ],
    channelsAr: "البوابة الإلكترونية فقط",
    channelsEn: "Electronic portal only",
  },
  {
    id: "joint-stock",
    nameAr: "شركة مساهمة / توصية بالأسهم",
    nameEn: "Joint-stock / partnership limited by shares",
    summaryAr:
      "رأس المال مقسّم إلى أسهم متساوية؛ مسؤولية المساهم في حدود ما اكتتب فيه. يجوز الاكتتاب العام والقيد في البورصة وفق الضوابط، والتأسيس عبر الهيئة وفق قانون الاستثمار أو القانون 159 لسنة 1981. لمشروعات أكبر تحتاج هيكل مساهمين أو توسعاً رأسمالياً.",
    summaryEn:
      "Capital is divided into equal shares; shareholder liability is limited to subscribed shares. Public offering and exchange listing are possible under the rules. Formation runs through GAFI under the Investment Law or Law 159/1981. Built for larger projects that need a shareholder structure or capital expansion.",
    capitalAr:
      "رأس مال مصدر لا يقل عن 250,000 جنيه؛ يُسدَّد 10% عند التأسيس، ثم يُستكمل إلى 25% خلال 3 أشهر وإلى 100% خلال 5 سنوات (مع مراعاة حدود الأنشطة المنظَّمة)",
    capitalEn:
      "Issued capital at least EGP 250,000; pay 10% at formation, reach 25% within 3 months and 100% within 5 years (regulated activities may set higher floors)",
    partnersAr: "لا يقل عن ثلاثة مؤسسين في الشركة المساهمة",
    partnersEn: "At least three founders for a joint-stock company",
    bestForAr: "مشروعات صناعية أو استثمارية تحتاج رأس مال مصدر وأسهماً قابلة للتنظيم",
    bestForEn: "Industrial or investment projects that need issued capital and a share structure",
    conditionsAr: [
      "ثلاثة مؤسسين فأكثر في المساهمة كمبدأ عام",
      "شهادة بنكية بنسبة السداد المطلوبة من رأس المال المصدر",
      "تكويد المساهمين لدى مصر للمقاصة والإيداع والقيد المركزي",
      "مستشار قانوني بدرجة محامٍ استئناف على الأقل",
      "تقييم الحصة العينية بلجنة الهيئة عند الاقتضاء",
    ],
    conditionsEn: [
      "At least three founders for a joint-stock company as a general rule",
      "Bank certificate for the required paid-in portion of issued capital",
      "Shareholder coding with Misr for Central Clearing, Depository and Registry",
      "Legal counsel at Appeal-bar level or higher",
      "GAFI committee valuation for in-kind shares when required",
    ],
    documentsAr: [
      "شهادة عدم التباس الاسم من السجل التجاري",
      "شهادة بنكية بإيداع 10% على الأقل من رأس المال المصدر (مع استكمال النسب لاحقاً)",
      "شهادة من مصر للمقاصة تفيد إنهاء تكويد المساهمين",
      "توكيلات من جميع المؤسسين عند التأسيس عبر وكيل",
      "إثبات شخصية للمؤسسين والوكيل",
      "مستخرج/إقرار مراقب الحسابات موجّه لهيئة الاستثمار",
      "كارنيه محامٍ ابتدائي ساري للتصديق على العقد",
      "نماذج التعريف بالمستثمر للمساهمين الأجانب + نسخة على CD",
      "تحديد المستشار القانوني (محامٍ استئناف فأعلى)",
      "موافقة الجهة المختصة عند الحاجة",
      "تقرير لجنة الهيئة لتقييم الحصة العينية في المساهمة/التوصية بالأسهم",
    ],
    documentsEn: [
      "Commercial-registry name clearance certificate",
      "Bank certificate for at least 10% of issued capital (with later top-ups as required)",
      "MCDR certificate confirming shareholder coding",
      "POAs from all founders when filing via an agent",
      "IDs for founders and the agent",
      "Auditor extract/acceptance addressed to GAFI",
      "Valid Bar card (at least first-instance) for contract authentication",
      "Investor ID forms for foreign shareholders, plus CD copy",
      "Appeal-level legal counsel details",
      "Competent-authority approval when required",
      "GAFI committee in-kind valuation for joint-stock / partnership-limited-by-shares",
    ],
    channelsAr: "البوابة الإلكترونية ومركز خدمات المستثمرين",
    channelsEn: "Electronic portal and Investor Services Centre",
  },
];

export type EgyptFormationContent = {
  path: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  kicker: string;
  h1: string;
  subtitle: string;
  lead: string;
  heroPoints: string[];
  ctaButton: string;
  ctaSecondary: string;
  trustLine: string;
  introHeading: string;
  introParas: string[];
  audienceHeading: string;
  audienceLead: string;
  audience: EgyptCard[];
  compareHeading: string;
  compareLead: string;
  compareBestForLabel: string;
  costHeading: string;
  costLead: string;
  costItems: EgyptCostItem[];
  costNote: string;
  costCta: string;
  typesHeading: string;
  typesLead: string;
  capitalLabel: string;
  partnersLabel: string;
  conditionsLabel: string;
  documentsLabel: string;
  channelsLabel: string;
  bestForLabel: string;
  sourceNote: string;
  docsHeading: string;
  docsLead: string;
  docsShared: string[];
  docsNote: string;
  processHeading: string;
  processLead: string;
  process: EgyptStep[];
  whyHeading: string;
  whyLead: string;
  whyItems: EgyptCard[];
  faqsHeading: string;
  faqs: EgyptFaq[];
  ctaTitle: string;
  ctaBody: string;
  ukFromEgyptNote: string;
  ukFromEgyptLink: string;
  reviewedLabel: string;
  waMessage: string;
};

const CONTENT_AR: EgyptFormationContent = {
  path: EGYPT_COMPANY_FORMATION_PATH,
  seoTitle: "تأسيس شركة في مصر | هيئة الاستثمار وأنواع الشركات | Eteform",
  seoDescription:
    "تأسيس شركة في مصر عبر هيئة الاستثمار: قارن المنشأة الفردية وشركة الشخص الواحد وذات المسؤولية المحدودة والمساهمة، اعرف رأس المال والمستندات والخطوات، ثم ابدأ عبر واتساب.",
  keywords: [
    "تأسيس شركة في مصر",
    "انشاء شركة في مصر",
    "إنشاء شركة في مصر",
    "فتح شركة في مصر",
    "تسجيل شركة في مصر",
    "تكلفة تأسيس شركة في مصر",
    "اجراءات تأسيس شركة في مصر",
    "خطوات تأسيس شركة في مصر",
    "مكتب تأسيس شركات في مصر",
    "تأسيس شركة ذات مسؤولية محدودة",
    "تأسيس شركة الشخص الواحد",
    "تأسيس منشأة فردية",
    "تأسيس شركة مساهمة",
    "هيئة الاستثمار",
    "الهيئة العامة للاستثمار والمناطق الحرة",
    "سجل تجاري",
    "شهادة عدم التباس",
    "قانون الاستثمار 72 لسنة 2017",
  ],
  kicker: "مصر · هيئة الاستثمار · تأسيس الشركات",
  h1: "تأسيس شركة في مصر عبر هيئة الاستثمار",
  subtitle:
    "سجّل شركتك أو منشأتك وفق متطلبات الهيئة العامة للاستثمار والمناطق الحرة — من اختيار الشكل القانوني حتى تجهيز الملف وتقديمه.",
  lead:
    "سواء كنت تريد فتح شركة في مصر، إنشاء شركة ذات مسؤولية محدودة، تأسيس شركة الشخص الواحد، أو تسجيل منشأة فردية، نساعدك على تحديد الشكل الأنسب لنشاطك وعدد الشركاء ورأس المال، ثم نجهّز المستندات وننسّق إجراءات التأسيس عبر بوابة هيئة الاستثمار — ابدأ بمحادثة واتساب قبل سداد أي رسوم حكومية.",
  heroPoints: [
    "تأسيس وتسجيل الشركات عبر هيئة الاستثمار في مسار واحد واضح",
    "مقارنة سريعة: فردية · شخص واحد · ذات مسؤولية محدودة · أشخاص · مساهمة",
    "رأس المال، شهادة عدم التباس، التوكيلات، وقائمة المستندات حسب نوعك",
    "تأكيد الملف عبر واتساب قبل دفع رسوم التأسيس الحكومية",
  ],
  ctaButton: "تواصل واتساب للبدء",
  ctaSecondary: "قارن أنواع الشركات",
  trustLine:
    "تنسيق تأسيس محلي في مصر | دعم عربي | مراجعة المتطلبات قبل التقديم | Eteform.com Ltd",
  introHeading: "لماذا صفحة تأسيس شركة في مصر؟",
  introParas: [
    "كثير من رواد الأعمال يبحثون عن «تأسيس شركة في مصر» أو «فتح سجل تجاري» ثم يتوقفون عند اختلاف الأشكال القانونية: منشأة فردية، شركة الشخص الواحد، شركة ذات مسؤولية محدودة، شركات أشخاص، أو شركة مساهمة. كل شكل له حد أدنى لرأس المال أو شروط شركاء ومستندات مختلفة على بوابة هيئة الاستثمار.",
    "هذه الصفحة تجمع الأنواع الرئيسية لخدمات تأسيس الشركات لدى الهيئة العامة للاستثمار والمناطق الحرة (GAFI)، مع شروط رأس المال والشركاء والمستندات كما تُنشر على خدمات الهيئة — ثم مسار عمل واضح مع Eteform حتى جاهزية ملف التقديم.",
    "إذا كان هدفك شركة بريطانية Limited وأنت مقيم في مصر، فالمسار مختلف؛ نضع رابطاً واضحاً في نهاية الصفحة دون خلط النيّتين.",
  ],
  audienceHeading: "لمن نساعد في تأسيس الشركات في مصر؟",
  audienceLead:
    "نخدم ملفات تأسيس محلية عبر الهيئة — مصريين وأجانب وشركاء يريدون تسجيل كيان قانوني واضح قبل الإطلاق.",
  audience: [
    {
      title: "رواد أعمال ومشروعات ناشئة",
      body: "من يريد إنشاء شركة في مصر للتجارة الإلكترونية أو الخدمات أو الوكالة، ويحتاج شكلاً قانونياً مناسباً قبل التعاقد مع العملاء والبنوك.",
    },
    {
      title: "شركاء ومساهمون",
      body: "من يخطط لشركة ذات مسؤولية محدودة أو مساهمة ويحتاج ضبط عدد الشركاء وحصص رأس المال والتوكيلات قبل التقديم.",
    },
    {
      title: "مستثمرون أجانب",
      body: "من يريد تسجيل شركة في مصر مع نماذج تعريف المستثمر وإثباتات الجواز والإقامة عند الحاجة، ضمن قواعد الاستثمار السارية.",
    },
    {
      title: "أصحاب منشآت فردية يريدون التحويل أو البدء",
      body: "من يبدأ بمنشأة فردية أو يدرس الانتقال لاحقاً إلى شركة شخص واحد أو ذات مسؤولية محدودة حسب نمو النشاط.",
    },
  ],
  compareHeading: "أي شكل قانوني يناسبك؟",
  compareLead:
    "اختر بسرعة حسب عدد المؤسسين وحدود رأس المال — ثم افتح التفاصيل الكاملة والمستندات أسفل الصفحة.",
  compareBestForLabel: "الأنسب لـ",
  costHeading: "تكلفة تأسيس شركة في مصر — ماذا تدفع فعلياً؟",
  costLead:
    "لا توجد فاتورة واحدة ثابتة لكل الملفات. تكلفة تأسيس شركة في مصر تتكوّن عادة من بنود منفصلة؛ نراجع ملفك ونوضّح ما هو رسوم حكومية وما هو أتعاب خدمة قبل أي سداد.",
  costItems: [
    {
      title: "رأس المال المطلوب إيداعه",
      body: "يختلف حسب الشكل: لا حد أدنى عام معلن للمنشأة الفردية وذات المسؤولية المحدودة في خدمة الهيئة؛ 1,000 جنيه على الأقل لشركة الشخص الواحد مع إيداع كامل؛ 300,000 جنيه لشركات الأشخاص؛ و250,000 جنيه رأس مال مصدر للمساهمة مع نسب سداد مرحلية.",
    },
    {
      title: "رسوم وإجراءات حكومية",
      body: "تشمل عادة ما يرتبط بالتقديم لدى هيئة الاستثمار، وشهادة عدم التباس الاسم من السجل التجاري، وتوثيق العقد، وأي رسوم نقابية أو نشر مرتبطة بنوع الشركة — وتتغير حسب التحديثات الرسمية.",
    },
    {
      title: "تراخيص النشاط والموافقات المسبقة",
      body: "بعض الأنشطة تحتاج موافقة جهة مختصة قبل التأسيس (أو بعده). هذه بند مستقل عن رسوم التأسيس الأساسي وقد يزيد زمن الملف وتكلفته.",
    },
    {
      title: "خدمة تجهيز الملف والتنسيق",
      body: "أتعاب التنسيق وإعداد القائمة والمستندات والتقديم عبر الوكيل تُحدَّد حسب نوع الشركة وجنسيات الشركاء ومدى اكتمال الأوراق. نؤكّدها عبر واتساب قبل البدء.",
    },
  ],
  costNote:
    "لا نعرض أرقاماً تقريبية من السوق كأنها رسوم رسمية. أي عرض تكلفة يُبنى على نوع شركتك ونشاطك بعد مراجعة متطلبات هيئة الاستثمار الحالية.",
  costCta: "اطلب تقدير تكلفة لملفك",
  typesHeading: "أنواع الشركات عبر هيئة الاستثمار",
  typesLead:
    "ملخّص من بوابة خدمات تأسيس الشركات. المناطق الحرة، الحصص العينية، أو التحويل بين الأشكال قد تضيف مستندات أو موافقات.",
  capitalLabel: "رأس المال",
  partnersLabel: "الشركاء / المؤسسون",
  conditionsLabel: "أبرز الشروط",
  documentsLabel: "المستندات المطلوبة",
  channelsLabel: "قناة التقديم",
  bestForLabel: "الأنسب لـ",
  sourceNote:
    "المرجع الرسمي: خدمات تأسيس الشركات على بوابة هيئة الاستثمار (portal.gafi.gov.eg). المتطلبات قد تتحدّث؛ نراجعها قبل التقديم.",
  docsHeading: "المستندات الشائعة قبل فتح الملف",
  docsLead:
    "قائمة مبدئية تظهر في معظم ملفات تأسيس الشركات في مصر. القائمة النهائية تعتمد على نوع الشركة وجنسيات الشركاء والنشاط.",
  docsShared: [
    "إثبات شخصية ساري (رقم قومي للمصري / جواز للأجنبي)",
    "توكيل مميكن منصوص فيه على تأسيس الشركات عند العمل عبر وكيل",
    "شهادة عدم التباس الاسم التجاري من السجل التجاري عند اشتراطها للشكل القانوني",
    "شهادة بنكية بإيداع رأس المال عندما يشترط الشكل ذلك",
    "نماذج التعريف بالمستثمر للشركاء أو المديرين الأجانب",
    "موافقة الجهة المختصة إذا كان النشاط خاضعاً لترخيص مسبق",
    "مستخرج مراقب الحسابات موجّه لهيئة الاستثمار عند اشتراط شركات الأموال",
  ],
  docsNote:
    "بعد اختيار نوع الشركة نرسل لك قائمة مخصّصة خطوة بخطوة — بدون مستندات زائدة لملفك.",
  processHeading: "خطوات تأسيس شركة في مصر معنا",
  processLead:
    "مسار عملي من أول رسالة واتساب حتى جاهزية مستندات التأسيس — مع إبقاء الرسوم الحكومية تحت سيطرتك.",
  process: [
    {
      n: "01",
      title: "إحاطة النشاط والشركاء",
      body: "تخبرنا بالنشاط، عدد الشركاء، الجنسيات، والشكل القانوني المفضّل (أو نرشّح الأنسب). نؤكد إن كان الملف يناسب هيئة الاستثمار أم يحتاج موافقة مسبقة.",
    },
    {
      n: "02",
      title: "قائمة المستندات والتكلفة",
      body: "تصلك قائمة واضحة: إثباتات الشخصية، التوكيلات، عدم الالتباس، إيداع رأس المال، وأي موافقة نشاط — مع توضيح بنود التكلفة المتوقعة قبل السداد.",
    },
    {
      n: "03",
      title: "تجهيز الملف والتقديم",
      body: "ننسّق صياغة العقد والمستندات وقناة التقديم (البوابة الإلكترونية و/أو مركز خدمات المستثمرين حسب النوع)، ونتابع حتى صدور مستندات التأسيس.",
    },
  ],
  whyHeading: "لماذا تنسّق تأسيس شركتك مع Eteform؟",
  whyLead:
    "نركز على وضوح الشكل القانوني والمستندات قبل الدفع، لا على وعود عامة أو أرقام تكلفة غير مرتبطة بملفك.",
  whyItems: [
    {
      title: "فصل واضح عن مسار الشركة البريطانية",
      body: "هذه الصفحة لتأسيس كيان مصري عبر هيئة الاستثمار. مسار UK Ltd للمقيمين في مصر له صفحة مستقلة حتى لا تختلط النوايا أو المستندات.",
    },
    {
      title: "مراجعة متطلبات الهيئة قبل التقديم",
      body: "نطابق ملفك مع خدمة التأسيس المنشورة لنوعك، وننبّهك إن تغيّر شرط رأس المال أو المستند قبل أن تدفع رسوماً حكومية.",
    },
    {
      title: "قائمة مستندات حسب نوع الشركة فقط",
      body: "لا نطلب أوراقاً لكل الأشكال دفعة واحدة. كل نوع — فردية، شخص واحد، ذات مسؤولية محدودة، أشخاص، مساهمة — له قائمة منفصلة.",
    },
    {
      title: "تواصل عربي مباشر عبر واتساب",
      body: "أسئلة رأس المال والشركاء والموافقات تُحسم بمحادثة واحدة قبل تجهيز التوكيلات والعقود.",
    },
  ],
  faqsHeading: "أسئلة شائعة عن تأسيس شركة في مصر",
  faqs: [
    {
      q: "ما الفرق بين المنشأة الفردية وشركة الشخص الواحد؟",
      a: "المنشأة الفردية تاجر فرد يتحمّل الالتزامات في ذمته؛ شركة الشخص الواحد كيان بمسؤولية محدودة في حدود رأس المال مع إيداع كامل لا يقل عن 1,000 جنيه وفق متطلبات خدمة الهيئة. نساعدك تختار حسب حماية الذمة وطبيعة النشاط.",
    },
    {
      q: "كم تكلفة تأسيس شركة في مصر؟",
      a: "التكلفة ليست رقماً واحداً: تشمل رأس المال المطلوب إيداعه (إن وُجد)، رسوم وإجراءات حكومية، تراخيص النشاط إن لزم، وأتعاب تجهيز الملف. نراجع نوع شركتك ونشاطك ثم نوضح البنود عبر واتساب قبل السداد.",
    },
    {
      q: "ما أقل عدد شركاء لشركة ذات مسؤولية محدودة؟",
      a: "من 2 إلى 50 شريكاً. إذا كنت بمفردك فالخيارات الشائعة هي المنشأة الفردية أو شركة الشخص الواحد حسب هدفك من المسؤولية المحدودة.",
    },
    {
      q: "هل يمكن للأجنبي تأسيس شركة في مصر؟",
      a: "نعم ضمن قواعد الاستثمار والنشاط. عادةً يلزم إثبات شخصية/جواز، نماذج تعريف المستثمر، وقد تُطلب إقامة سارية للوكيل الأجنبي. نراجع جنسيات الشركاء والنشاط قبل التقديم.",
    },
    {
      q: "ما شهادة عدم التباس الاسم؟",
      a: "شهادة من السجل التجاري تؤكد أن الاسم التجاري غير ملتبس مع أسماء قائمة. مطلوبة في عدة أشكال مثل شركة الشخص الواحد وذات المسؤولية المحدودة والمساهمة وفق خدمة الهيئة.",
    },
    {
      q: "أين يُقدَّم ملف التأسيس؟",
      a: "عبر بوابة هيئة الاستثمار الإلكترونية، وبعض الأنواع تتيح أيضاً مركز خدمات المستثمرين. نحدد القناة حسب نوع شركتك في قائمة المستندات.",
    },
    {
      q: "هل تأسيس شركة في مصر يضمن فتح حساب بنكي؟",
      a: "لا. التأسيس إجراء قانوني لدى الهيئة؛ قرار الحساب البنكي للبنك بعد استيفاء متطلباته. نوضح ذلك بوضوح دون وعود موافقة.",
    },
    {
      q: "أريد شركة بريطانية وأنا في مصر — هل هذه الصفحة؟",
      a: "لا. هذه الصفحة لتأسيس كيان مصري. لتسجيل UK Limited من مصر استخدم صفحة «تسجيل شركة Ltd من مصر».",
    },
  ],
  ctaTitle: "جاهز لتأسيس شركتك في مصر؟",
  ctaBody:
    "راسلنا على واتساب بنوع الشركة أو وصف نشاطك وعدد الشركاء. نرد بخطوات البدء، قائمة المستندات، وتقدير بنود التكلفة لملفك.",
  ukFromEgyptNote: "تبحث عن شركة بريطانية Limited وأنت في مصر؟",
  ukFromEgyptLink: "تسجيل شركة Ltd من مصر",
  reviewedLabel: "آخر مراجعة للمحتوى",
  waMessage:
    "مرحباً Eteform — أريد تأسيس شركة في مصر عبر هيئة الاستثمار. أرجو توجيهي لنوع الشركة المناسب والمستندات وتقدير التكلفة.",
};

const CONTENT_EN: EgyptFormationContent = {
  path: EGYPT_COMPANY_FORMATION_PATH,
  seoTitle: "Egypt company formation | GAFI types, capital & documents | Eteform",
  seoDescription:
    "Form a company in Egypt through GAFI. Compare sole trader, one-person company, LLC, partnerships and joint-stock rules, documents and next steps — then start on WhatsApp.",
  keywords: [
    "Egypt company formation",
    "register company in Egypt",
    "company registration Egypt",
    "GAFI company formation",
    "Egyptian LLC",
    "one person company Egypt",
    "sole proprietorship Egypt",
    "joint stock company Egypt",
    "Egypt commercial register",
    "Investment Law 72 Egypt",
  ],
  kicker: "Egypt · GAFI · Company formation",
  h1: "Egypt company formation through GAFI",
  subtitle:
    "Incorporate under the General Authority for Investment and Free Zones — from legal form to a filing-ready file.",
  lead:
    "Whether you need a sole proprietorship, a one-person company, an Egyptian LLC, a partnership or a joint-stock company, we map the GAFI capital and document rules to your partners and activity, then coordinate preparation and filing — start on WhatsApp before you pay government fees.",
  heroPoints: [
    "Main GAFI company types on one commercial landing page",
    "Capital floors, partners, name clearance and document lists",
    "WhatsApp briefing before government fee payment",
    "Clear split from UK Ltd-from-Egypt guidance",
  ],
  ctaButton: "WhatsApp us to start",
  ctaSecondary: "Compare company types",
  trustLine:
    "Egypt local formation coordination | Arabic & English support | GAFI checklist review | Eteform.com Ltd",
  introHeading: "What this page covers",
  introParas: [
    "Egypt company registration is not one product. Sole traders, one-person companies, LLCs, partnerships and joint-stock companies each carry different capital, partner and document rules on the GAFI eServices portal.",
    "This page summarises those main formation services, then gives you a clear Eteform path from briefing to a filing-ready pack.",
    "If you want a UK Limited company while based in Egypt, that is a separate intent — linked at the bottom of this page.",
  ],
  audienceHeading: "Who we help incorporate in Egypt",
  audienceLead:
    "Local Egyptian entities via GAFI — Egyptian and foreign founders who need a clean legal form before launch.",
  audience: [
    {
      title: "Founders and SMEs",
      body: "Operators who need an Egyptian entity for trading, services or agency work before banking and contracts.",
    },
    {
      title: "Multi-partner teams",
      body: "Groups planning an LLC or joint-stock company and needing partner counts, capital shares and POAs aligned before filing.",
    },
    {
      title: "Foreign investors",
      body: "Founders who need investor ID forms, passport evidence and residence-aware agent paperwork under investment rules.",
    },
    {
      title: "Sole operators scaling later",
      body: "People starting as a sole proprietorship or one-person company who may later move to a multi-partner form.",
    },
  ],
  compareHeading: "Which legal form fits?",
  compareLead:
    "Scan by founder count and capital floor — then open the full document lists below.",
  compareBestForLabel: "Best for",
  costHeading: "Egypt company formation cost — what you actually pay",
  costLead:
    "There is no single fixed invoice. Cost usually splits into capital deposits, government procedure fees, activity licences and preparation fees. We itemise your case on WhatsApp before payment.",
  costItems: [
    {
      title: "Capital to deposit",
      body: "Depends on form: no general GAFI minimum listed for sole traders and LLCs; at least EGP 1,000 fully deposited for a one-person company; EGP 300,000 for partnerships; issued capital from EGP 250,000 for joint-stock with staged paid-in percentages.",
    },
    {
      title: "Government procedure fees",
      body: "Typically tied to GAFI filing, commercial-registry name clearance, notarisation and related official charges — they change with official updates.",
    },
    {
      title: "Activity licences / prior approvals",
      body: "Regulated activities may need competent-authority consent before or after formation. That is separate from base incorporation fees.",
    },
    {
      title: "File preparation and coordination",
      body: "Service fees depend on company type, partner nationalities and document readiness. Confirmed on WhatsApp before work starts.",
    },
  ],
  costNote:
    "We do not present market rumours as official fees. Any quote is built from your company type and activity against current GAFI requirements.",
  costCta: "Request a cost estimate for your file",
  typesHeading: "GAFI company types",
  typesLead:
    "Summarised from GAFI company-formation services. Free zones, in-kind shares or conversions may add papers.",
  capitalLabel: "Capital",
  partnersLabel: "Partners / founders",
  conditionsLabel: "Key conditions",
  documentsLabel: "Required documents",
  channelsLabel: "Filing channel",
  bestForLabel: "Best for",
  sourceNote:
    "Official reference: GAFI eServices company formation pages. Requirements can change; we re-check before filing.",
  docsHeading: "Documents most files need first",
  docsLead:
    "A starter checklist common across Egyptian formations. Your final list depends on type, nationality and activity.",
  docsShared: [
    "Valid ID (national ID for Egyptians / passport for foreigners)",
    "Digitised POA that expressly authorises company formation when using an agent",
    "Commercial-registry name clearance when required for the legal form",
    "Bank certificate for capital deposit when the form requires it",
    "Investor identification forms for foreign partners or managers",
    "Competent-authority approval for regulated activities",
    "Auditor extract addressed to GAFI when required for capital companies",
  ],
  docsNote:
    "After you pick a type, we send a tailored checklist — not a dump of every form on the portal.",
  processHeading: "How Egypt company formation works with us",
  processLead:
    "From the first WhatsApp note to filing-ready papers — with government fees kept under your control.",
  process: [
    {
      n: "01",
      title: "Activity and partners briefing",
      body: "Share activity, partner count, nationalities and preferred form (or ask us to recommend). We confirm whether prior approvals apply.",
    },
    {
      n: "02",
      title: "Document list and cost items",
      body: "You get a clear list — IDs, POAs, name clearance, capital deposit, activity approvals — plus expected cost components before payment.",
    },
    {
      n: "03",
      title: "Prepare and file",
      body: "We coordinate contracts, supporting papers and the correct GAFI channel (portal and/or Investor Services Centre), then follow through to incorporation documents.",
    },
  ],
  whyHeading: "Why coordinate Egypt formation with Eteform?",
  whyLead:
    "We prioritise the right legal form and documents before payment — not generic promises.",
  whyItems: [
    {
      title: "Separate from UK Ltd-from-Egypt",
      body: "This page is for Egyptian entities via GAFI. UK Limited for Egypt-based founders has its own page so intents and documents stay clean.",
    },
    {
      title: "GAFI requirement check before filing",
      body: "We match your file to the published service for your type and flag capital or document changes before you pay government fees.",
    },
    {
      title: "Type-specific document lists",
      body: "Sole trader, one-person, LLC, partnership and joint-stock each get their own checklist — not one generic pile.",
    },
    {
      title: "Direct WhatsApp in Arabic or English",
      body: "Capital, partners and approvals are settled in one conversation before POAs and contracts are prepared.",
    },
  ],
  faqsHeading: "Egypt company formation FAQs",
  faqs: [
    {
      q: "Sole proprietorship vs one-person company?",
      a: "A sole proprietorship is an individual trader with personal liability. A one-person company is a limited-liability entity with a full capital deposit of at least EGP 1,000 under the GAFI service rules. We help you choose based on liability and activity.",
    },
    {
      q: "How much does Egypt company formation cost?",
      a: "Cost is not one number: capital deposit (if required), government procedure fees, activity licences and preparation fees. We itemise your type and activity on WhatsApp before payment.",
    },
    {
      q: "Minimum partners for an Egyptian LLC?",
      a: "2 to 50 partners. Solo founders usually look at a sole proprietorship or one-person company instead.",
    },
    {
      q: "Can a foreigner form a company in Egypt?",
      a: "Yes within investment and activity rules. Expect passport evidence, investor ID forms, and possibly valid residence for a foreign agent. We review nationalities and activity before filing.",
    },
    {
      q: "What is name non-confusion clearance?",
      a: "A commercial-registry certificate confirming the trade name is not confusingly similar to existing names. Required for several forms such as one-person companies, LLCs and joint-stock companies.",
    },
    {
      q: "Where is the file submitted?",
      a: "Through the GAFI electronic portal; some types also allow the Investor Services Centre. We specify the channel in your checklist.",
    },
    {
      q: "Does incorporation guarantee a bank account?",
      a: "No. Formation is a GAFI legal process; bank onboarding is the bank’s decision after its own checks. We state that without approval promises.",
    },
    {
      q: "I want a UK Limited company from Egypt — is this the page?",
      a: "No. Use the UK Ltd registration from Egypt page linked below.",
    },
  ],
  ctaTitle: "Ready to form your company in Egypt?",
  ctaBody:
    "WhatsApp us with your preferred company type or a short activity note and partner count. We reply with next steps, the document list and cost components for your file.",
  ukFromEgyptNote: "Looking for a UK Limited company while based in Egypt?",
  ukFromEgyptLink: "UK Ltd registration from Egypt",
  reviewedLabel: "Content last reviewed",
  waMessage:
    "Hello Eteform — I want to form a company in Egypt (GAFI). Please advise on the right company type, documents and cost components.",
};

export function getEgyptCompanyFormationContent(
  locale: SiteLocale,
): EgyptFormationContent {
  return locale === "en" ? CONTENT_EN : CONTENT_AR;
}
