import type { SiteLocale } from "@/lib/locale";
import { UZBEKISTAN_COMPANY_FORMATION_PATH } from "@/lib/company-formation-nav";

export { UZBEKISTAN_COMPANY_FORMATION_PATH };

/**
 * Uzbekistan company formation + IT Visa landing content.
 * Facts aligned with official IT Park / outsource.gov.uz IT Visa pages
 * (founders, investors ≥ USD 10,000, IT professionals ≥ USD 30,000 income).
 * No partner claims, no invented prices, no PR/citizenship guarantees.
 */

export type UzbekistanPackageId =
  | "business-setup"
  | "founder-it-visa"
  | "family-relocation";

export type UzbekistanFaq = { q: string; a: string };

export type UzbekistanContent = {
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  kicker: string;
  h1: string;
  lead: string;
  heroPoints: string[];
  disclaimer: string;
  whyHeading: string;
  whyLead: string;
  whyItems: { title: string; body: string }[];
  parkHeading: string;
  parkLead: string;
  parkBenefitsHeading: string;
  parkBenefits: string[];
  visaHeading: string;
  visaLead: string;
  pathwaysHeading: string;
  pathways: { id: string; title: string; body: string; note?: string }[];
  activitiesHeading: string;
  activitiesLead: string;
  activities: string[];
  servicesHeading: string;
  services: string[];
  processHeading: string;
  process: { n: string; title: string; body: string }[];
  docsHeading: string;
  docs: string[];
  bankingHeading: string;
  bankingBody: string;
  familyHeading: string;
  familyBody: string;
  taxHeading: string;
  taxBody: string;
  packagesHeading: string;
  packagesLead: string;
  packages: {
    id: UzbekistanPackageId;
    title: string;
    summary: string;
    includes: string[];
    cta: string;
  }[];
  faqs: UzbekistanFaq[];
  formHeading: string;
  formLead: string;
  quoteHeading: string;
  quoteLead: string;
  ctaWhatsApp: string;
  ctaEligibility: string;
  ctaQuote: string;
  ctaInterest: string;
  sourceNote: string;
  waMessage: string;
};

const CONTENT_AR: UzbekistanContent = {
  seoTitle:
    "تأسيس شركة في أوزبكستان وتأشيرة IT Park | Eteform",
  seoDescription:
    "تأسيس شركة تكنولوجيا في أوزبكستان، مساعدة عضوية IT Park، وتقييم أهلية تأشيرة IT لمدة ثلاث سنوات لرواد الأعمال والمستثمرين من الشرق الأوسط وشمال أفريقيا. استشارة وتسجيل اهتمام — بدون أسعار مخترعة.",
  keywords: [
    "تأسيس شركة في أوزبكستان",
    "فتح شركة في أوزبكستان للأجانب",
    "الإقامة في أوزبكستان",
    "تأشيرة أوزبكستان للمستثمرين",
    "إقامة ثلاث سنوات في أوزبكستان",
    "تأسيس شركة تكنولوجيا في أوزبكستان",
    "الهجرة إلى أوزبكستان عن طريق الاستثمار",
    "تأسيس شركات IT Park أوزبكستان",
    "فيزا التكنولوجيا في أوزبكستان",
    "تأسيس شركة في أوزبكستان للعرب",
  ],
  kicker: "أوزبكستان · IT Park · تأشيرة IT",
  h1: "تأسيس الشركات والإقامة في أوزبكستان",
  lead:
    "نقدّم تقييماً مهنياً لأهليتك، وتنسيقاً لتأسيس شركة تكنولوجيا، ومساندة في طلب عضوية IT Park وتأشيرة IT لمدة تصل إلى ثلاث سنوات — مع تركيز على رواد الأعمال والمتخصصين من المنطقة العربية. التأسيس وحده لا يضمن عضوية IT Park ولا الموافقة على التأشيرة.",
  heroPoints: [
    "تأسيس شركة ومراجعة أهلية النشاط",
    "مساندة طلب عضوية IT Park Uzbekistan",
    "مسارات مؤسس / مستثمر / متخصص IT لتأشيرة حتى ثلاث سنوات",
    "استشارة وتسعير مخصّص — دون دفع إلكتروني حتى اعتماد الخدمة",
  ],
  disclaimer:
    "تأشيرة IT ليست إقامة دائمة ولا جنسية، ولا نضمن الموافقة. الاعتماد على متطلبات IT Park والجهات المختصة وقت التقديم. Eteform ليست جهة حكومية وليست شريكاً معتمداً لـ IT Park حتى صدور تفويض كتابي.",
  whyHeading: "لماذا تأسيس نشاط تقني في أوزبكستان؟",
  whyLead:
    "أوزبكستان تطوّر منظومة تقنية مدعومة حكومياً عبر IT Park، وتستهدف الشركات الناشئة، والبرمجيات، والتعهيد، والخدمات الرقمية الراغبة في التواجد التشغيلي أو التوسّع.",
  whyItems: [
    {
      title: "منظومة IT Park",
      body: "إطار رسمي للشركات التقنية المؤهلة، مع قنوات عضوية ودعم تشغيلي وفق قواعد البرنامج المنشورة.",
    },
    {
      title: "تأشيرة IT حتى ثلاث سنوات",
      body: "للمؤسسين والمستثمرين والمتخصصين المؤهلين لدى شركات مقيمة، مع إمكانية العمل دون تصريح عمل منفصل عند استيفاء الشروط.",
    },
    {
      title: "سوق MENA",
      body: "نخدم العملاء العرب بواجهة عربية/إنجليزية، وتقييم أهلية قبل أي التزام تشغيلي أو سفر.",
    },
    {
      title: "مسار استشاري واضح",
      body: "حتى اكتمال الترتيبات المحلية والتسعير، نقدّم تقييماً، وتسجيل اهتمام، وعرضاً مخصّصاً — دون دفع عبر الموقع.",
    },
  ],
  parkHeading: "لمحة عن IT Park Uzbekistan",
  parkLead:
    "IT Park Uzbekistan منظومة تقنية مدعومة حكومياً تدعم الشركات المقيمة في مجالات البرمجيات، والخدمات الرقمية، والتعهيد، والأنشطة التقنية المؤهلة. الانضمام يخضع لمراجعة الأهلية ولا يُستنتج تلقائياً من تسجيل الشركة.",
  parkBenefitsHeading: "فوائد عضوية IT Park (عند القبول)",
  parkBenefits: [
    "الانتساب إلى منظومة تقنية رسمية للشركات المقيمة",
    "إمكانية التقدم لمسارات تأشيرة IT للمؤسسين والمستثمرين والموظفين المؤهلين",
    "وصول إلى قنوات دعم وبرامج المنظومة وفق قواعد البرنامج",
    "بيئة مناسبة لشركات البرمجيات، SaaS، الذكاء الاصطناعي، والتعهيد التقني",
  ],
  visaHeading: "تأشيرة IT لمدة تصل إلى ثلاث سنوات",
  visaLead:
    "وفق المنشور الرسمي، يمكن للشركة المقيمة التقدم لتأشيرات IT لمؤسسيها ومستثمريها وموظفيها المؤهلين. التأشيرة صالحة حتى ثلاث سنوات وقد تسمح بالعمل في أوزبكستان دون تصريح عمل منفصل عند استيفاء المتطلبات. ليست إقامة دائمة ولا ضماناً للهجرة.",
  pathwaysHeading: "ثلاثة مسارات أهلية رئيسية",
  pathways: [
    {
      id: "founder",
      title: "مؤسسو شركات مقيمة في IT Park",
      body: "فرد يكون مؤسساً لكيان قانوني مُدرَج في السجل الموحد للمقيمين في IT Park بعد التسجيل الرسمي والقبول.",
      note: "فئة المؤسس المنشورة لا تفرض صراحةً نفس حد استثمار USD 10,000 الخاص بفئة المستثمر؛ يبقى تسجيل الشركة وقبول IT Park والنشاط المؤهل ومتطلبات التأشيرة واجبة.",
    },
    {
      id: "investor",
      title: "المستثمرون",
      body: "فرد أو ممثل شركة استثمار أجنبية يقدّم تمويلاً لكيان قانوني يعمل في تقنية المعلومات بموجب اتفاقية بما لا يقل عن ما يعادل 10,000 دولار أمريكي.",
    },
    {
      id: "professional",
      title: "المتخصصون في تقنية المعلومات",
      body: "متخصص بتأهيل/تخصص في تقنية المعلومات، يعمل لدى كيان قانوني مقيم في أوزبكستان في تخصص IT، ويثبت دخلاً من أنشطة IT لا يقل عن ما يعادل 30,000 دولار أمريكي خلال آخر 12 شهراً وقت التقديم.",
    },
  ],
  activitiesHeading: "أنشطة أعمال مستهدفة (للمراجعة)",
  activitiesLead:
    "نستهدف شركات وأنشطة تقنية شائعة في منظومة IT Park. التحقق النهائي من أهلية كل نشاط يتم مقابل المتطلبات الرسمية قبل وصف النشاط بأنه مؤهل.",
  activities: [
    "تطوير البرمجيات",
    "استشارات تقنية المعلومات",
    "أعمال SaaS والمنتجات الرقمية",
    "شركات الذكاء الاصطناعي",
    "الشركات الناشئة التقنية",
    "الخدمات الرقمية",
    "تعهيد تقنية المعلومات (ITO)",
    "تعهيد عمليات الأعمال (BPO) عند الأهلية",
    "مستثمرو التقنية",
    "رواد أعمال مستقلون مؤهلون",
  ],
  servicesHeading: "خدمات Eteform المقترحة",
  services: [
    "مساعدة تأسيس شركة في أوزبكستان",
    "تقييم أهلية النشاط التجاري",
    "تجهيز مستندات تسجيل الشركة",
    "مساعدة طلب عضوية IT Park",
    "دعم إعداد خطة العمل",
    "مساعدة مكتب مسجّل وعنوان عمل (حسب التوفر)",
    "مساعدة طلب فتح حساب بنكي شركات",
    "دعم طلب تأشيرة IT لثلاث سنوات للمؤهلين",
    "مساعدة انتقال العائلة",
    "محاسبة شركات والامتثال الضريبي",
    "دعم نقل الأعمال والتشغيل",
    "إدارة شركات مستمرة",
  ],
  processHeading: "مسار التأسيس والتأشيرة (استرشادي)",
  process: [
    {
      n: "01",
      title: "تقييم الأهلية",
      body: "مراجعة النشاط، عدد المؤسسين، الموظفين المتوقعين، والاهتمام بتأشيرة IT أو انتقال العائلة.",
    },
    {
      n: "02",
      title: "تأسيس الشركة",
      body: "تنسيق التسجيل والمستندات مع مزوّد محلي معتمد بعد اعتماد الترتيبات التشغيلية.",
    },
    {
      n: "03",
      title: "طلب عضوية IT Park",
      body: "إعداد الملف وطلب الانضمام كمقيم — القبول قرار مستقل عن التأسيس.",
    },
    {
      n: "04",
      title: "تأشيرة IT عند الأهلية",
      body: "مساندة التقديم عبر القنوات الرسمية (مثل it-relocation.uz) بعد استيفاء فئة المؤسس أو المستثمر أو المتخصص.",
    },
    {
      n: "05",
      title: "تشغيل ومتابعة",
      body: "حساب بنكي، محاسبة، انتقال عائلي، وإدارة مستمرة حسب العرض المتفق عليه.",
    },
  ],
  docsHeading: "مستندات مطلوبة عادةً",
  docs: [
    "جواز سفر ساري للمؤسسين والمديرين",
    "بيانات النشاط المقترح وخطة عمل عند الحاجة لـ IT Park",
    "إثبات استثمار أو دخل عند مسار المستثمر أو المتخصص",
    "مستندات الشركة القائمة إن وُجدت",
    "بيانات العائلة عند طلب انتقال الأسرة",
    "أي موافقات أو مستندات إضافية تطلبها الجهات المختصة",
  ],
  bankingHeading: "المساعدة في الحساب البنكي للشركات",
  bankingBody:
    "نساعد في تجهيز ملف طلب الحساب البنكي لدى البنوك المحلية وفق المتطلبات السارية. قبول الحساب قرار البنك وحده ولا يُضمَن.",
  familyHeading: "انتقال العائلة",
  familyBody:
    "عند الأهلية، يمكن مناقشة خيارات انتقال أفراد الأسرة مع طلب تأشيرة IT. المدد والمتطلبات لأفراد الأسرة قد تختلف عن حامل التأشيرة الرئيسي وتخضع لقرار الجهات المختصة.",
  taxHeading: "الضرائب والامتثال",
  taxBody:
    "العضوية في IT Park والأنظمة الضريبية ذات الصلة تخضع للقواعد الرسمية وقت التشغيل. نساعد في التنسيق المحاسبي والامتثال بعد الاتفاق على نطاق الخدمة؛ لا نقدم مشورة ضريبية عامة كبديل عن مستشار مرخّص في أوزبكستان.",
  packagesHeading: "باقات قيد الإعداد — طلب عرض فقط",
  packagesLead:
    "البنية جاهزة لثلاث باقات. حتى اعتماد التسعير ومزوّدي الخدمة المحليين، لا يوجد دفع عبر الموقع — فقط طلب عرض، فحص أهلية، أو تسجيل اهتمام.",
  packages: [
    {
      id: "business-setup",
      title: "Uzbekistan Business Setup",
      summary: "للراغبين في تأسيس شركة في أوزبكستان ضمن نطاق مؤهل.",
      includes: [
        "تقييم أهلية النشاط",
        "تنسيق تأسيس الشركة",
        "تجهيز المستندات الأساسية",
      ],
      cta: "اطلب عرض سعر",
    },
    {
      id: "founder-it-visa",
      title: "Uzbekistan Founder & IT Visa",
      summary:
        "لرواد التقنية المؤهلين: تأسيس، عضوية IT Park، ومساندة تأشيرة IT.",
      includes: [
        "تأسيس الشركة",
        "مساعدة طلب IT Park",
        "دعم مسار تأشيرة IT للمؤهلين",
      ],
      cta: "افحص أهليتك",
    },
    {
      id: "family-relocation",
      title: "Uzbekistan Business & Family Relocation",
      summary: "تأسيس وتشغيل مع دعم انتقال المؤسس والعائلة عند الأهلية.",
      includes: [
        "تأسيس وتنسيق تشغيلي",
        "مسار تأشيرة عند الأهلية",
        "دعم انتقال العائلة",
      ],
      cta: "سجّل اهتمامك",
    },
  ],
  faqs: [
    {
      q: "هل تأسيس الشركة يضمن عضوية IT Park أو تأشيرة IT؟",
      a: "لا. التأسيس والتسجيل والقبول في IT Park والموافقة على التأشيرة خطوات منفصلة وتخضع لقرار الجهات المختصة.",
    },
    {
      q: "هل تأشيرة IT إقامة دائمة أو جنسية؟",
      a: "لا. هي تأشيرة مرتبطة بالأهلية التقنية لمدة تصل إلى ثلاث سنوات وفق المنشور الرسمي، وليست إقامة دائمة ولا مساراً للجنسية.",
    },
    {
      q: "ما حد الاستثمار للمستثمر؟",
      a: "المنشور الرسمي يشير إلى تمويل لا يقل عن ما يعادل 10,000 دولار أمريكي لكيان تقني مؤهل بموجب اتفاقية. فئة المؤسس لا تفرض صراحةً نفس الحد، مع بقاء باقي المتطلبات.",
    },
    {
      q: "ما متطلب دخل متخصص IT؟",
      a: "إثبات دخل من أنشطة IT لا يقل عن ما يعادل 30,000 دولار أمريكي خلال آخر 12 شهراً، مع العمل لدى كيان مقيم في تخصص IT.",
    },
    {
      q: "هل يمكن إتمام الإجراءات عن بُعد؟",
      a: "يعتمد على متطلبات التسجيل المحلي وIT Park والتأشيرة وقت التقديم. نوضّح ذلك بعد تقييم ملفك وقبل أي التزام.",
    },
    {
      q: "هل يمكن الدفع الآن عبر الموقع؟",
      a: "لا. حتى اعتماد التسعير والترتيبات التشغيلية نقبل طلبات العرض وفحص الأهلية وتسجيل الاهتمام فقط.",
    },
    {
      q: "هل Eteform شريك معتمد لـ IT Park؟",
      a: "نستكشف الشراكة عبر كياننا في الإمارات. لا نصف أنفسنا كشريك معتمد حتى صدور تفويض كتابي.",
    },
  ],
  formHeading: "تقييم أهلية مجاني — أوزبكستان",
  formLead:
    "أرسل بياناتك لمراجعة أولية. سنردّ عبر البريد أو واتساب خلال ساعات العمل.",
  quoteHeading: "اطلب عرضاً مخصّصاً",
  quoteLead:
    "بعد التقييم نرسل نطاقاً وتقديراً مبدئياً دون التزام بالشراء عبر الموقع.",
  ctaWhatsApp: "واتساب استشارة",
  ctaEligibility: "افحص أهليتك",
  ctaQuote: "اطلب عرض سعر",
  ctaInterest: "سجّل اهتمامك",
  sourceNote:
    "المرجع: صفحات IT Visa وIT Park على outsource.gov.uz وبوابة it-relocation.uz. قد تتغير المتطلبات؛ نتحقق قبل أي تقديم.",
  waMessage:
    "مرحباً Eteform — أريد تقييماً لأهلية تأسيس شركة / تأشيرة IT في أوزبكستان.",
};

const CONTENT_EN: UzbekistanContent = {
  seoTitle: "Uzbekistan Company Formation & IT Visa | Eteform",
  seoDescription:
    "Uzbekistan technology company formation, IT Park membership assistance, and three-year IT Visa eligibility assessment for founders, investors, and IT professionals — MENA-focused consultation and register-of-interest. No invented prices.",
  keywords: [
    "Uzbekistan company formation",
    "Uzbekistan IT Visa",
    "IT Park Uzbekistan company registration",
    "Uzbekistan business setup for foreigners",
    "Uzbekistan founder visa",
    "Uzbekistan technology company formation",
    "Uzbekistan business relocation",
    "Uzbekistan three-year IT Visa",
  ],
  kicker: "Uzbekistan · IT Park · IT Visa",
  h1: "Uzbekistan Business & IT Visa",
  lead:
    "We help international entrepreneurs — especially Arabic-speaking and MENA clients — assess eligibility, coordinate Uzbekistan company formation, and support IT Park membership and IT Visa applications for up to three years. Incorporation alone does not guarantee IT Park admission or visa approval.",
  heroPoints: [
    "Company formation and activity eligibility review",
    "IT Park Uzbekistan membership application support",
    "Founder / investor / IT professional pathways for up to three years",
    "Consultation and custom quotes — no online checkout until delivery is confirmed",
  ],
  disclaimer:
    "An IT Visa is not permanent residency, citizenship, or guaranteed immigration status. Approvals depend on IT Park and competent authorities at the time of filing. Eteform is not a government agency and is not an authorised IT Park partner until written authorisation is obtained.",
  whyHeading: "Why establish a technology business in Uzbekistan?",
  whyLead:
    "Uzbekistan runs a government-backed technology ecosystem through IT Park, aimed at software companies, startups, outsourcing, and eligible digital businesses seeking operational presence or expansion.",
  whyItems: [
    {
      title: "IT Park ecosystem",
      body: "An official framework for qualifying technology residents, with membership channels and programme support under published rules.",
    },
    {
      title: "IT Visa up to three years",
      body: "For eligible founders, investors, and professionals of resident companies — may allow work without a separate work permit when requirements are met.",
    },
    {
      title: "MENA-focused support",
      body: "Arabic and English guidance, with eligibility assessment before operational or travel commitments.",
    },
    {
      title: "Clear advisory path",
      body: "Until local delivery and pricing are confirmed, we offer assessment, registration of interest, and custom quotations — not website checkout.",
    },
  ],
  parkHeading: "Overview of IT Park Uzbekistan",
  parkLead:
    "IT Park Uzbekistan is a government-backed technology ecosystem for resident companies in software, digital services, outsourcing, and other qualifying IT activities. Admission is reviewed separately and is not automatic upon company registration.",
  parkBenefitsHeading: "Benefits of IT Park membership (if admitted)",
  parkBenefits: [
    "Membership of an official resident-company technology ecosystem",
    "Access to IT Visa pathways for eligible founders, investors, and employees",
    "Programme support channels under published IT Park rules",
    "Environment suited to software, SaaS, AI, and IT outsourcing businesses",
  ],
  visaHeading: "Three-year IT Visa overview",
  visaLead:
    "Per official publications, a resident company may apply for IT Visas for its founders, investors, and eligible employees. The visa is valid for up to three years and may allow work in Uzbekistan without a separate work permit when requirements are met. It is not permanent residency and not a guaranteed immigration outcome.",
  pathwaysHeading: "Three principal eligibility pathways",
  pathways: [
    {
      id: "founder",
      title: "Founders of IT Park resident companies",
      body: "An individual who is a founder of a legal entity duly registered and included in the Unified Register of Residents.",
      note: "The published founder category does not expressly impose the same USD 10,000 investment threshold as the investor category. Company registration, IT Park admission, qualifying activities, and visa requirements must still be satisfied.",
    },
    {
      id: "investor",
      title: "Investors",
      body: "An individual or representative of a foreign investment company providing financing of at least the equivalent of USD 10,000 to a legal entity operating in information technology under an agreement.",
    },
    {
      id: "professional",
      title: "IT professionals",
      body: "A specialist with IT qualification/specialisation, employed by a resident legal entity of Uzbekistan in an IT specialty, confirming IT-related income of at least the equivalent of USD 30,000 for the previous 12 months at the time of application.",
    },
  ],
  activitiesHeading: "Target business activities (subject to verification)",
  activitiesLead:
    "We focus on technology activities commonly associated with the IT Park ecosystem. Each activity is verified against official eligibility before we describe it as qualifying for a specific client.",
  activities: [
    "Software development",
    "IT consulting",
    "SaaS and digital products",
    "Artificial intelligence companies",
    "Technology startups",
    "Digital service businesses",
    "IT outsourcing (ITO)",
    "Business process outsourcing (BPO), when eligible",
    "Technology investors",
    "Eligible independent entrepreneurs",
  ],
  servicesHeading: "Proposed Eteform services",
  services: [
    "Uzbekistan company formation assistance",
    "Business activity eligibility assessment",
    "Company registration documentation",
    "IT Park membership application assistance",
    "Business plan preparation support",
    "Registered office and business address assistance (subject to availability)",
    "Corporate bank account application assistance",
    "Three-year IT Visa application support for eligible applicants",
    "Family relocation assistance",
    "Corporate accounting and tax compliance",
    "Business relocation and operational support",
    "Ongoing corporate administration",
  ],
  processHeading: "Company formation and visa process (indicative)",
  process: [
    {
      n: "01",
      title: "Eligibility assessment",
      body: "Review activity, founders, expected headcount, and interest in IT Visa or family relocation.",
    },
    {
      n: "02",
      title: "Company formation",
      body: "Coordinate registration and documents with an approved local provider once operational arrangements are confirmed.",
    },
    {
      n: "03",
      title: "IT Park membership application",
      body: "Prepare the resident application file — admission is independent of incorporation.",
    },
    {
      n: "04",
      title: "IT Visa when eligible",
      body: "Support filing through official channels (e.g. it-relocation.uz) under founder, investor, or professional pathways.",
    },
    {
      n: "05",
      title: "Operations and follow-up",
      body: "Banking, accounting, family relocation, and ongoing administration per the agreed scope.",
    },
  ],
  docsHeading: "Documents typically required",
  docs: [
    "Valid passports for founders and directors",
    "Proposed activity details and a business plan when required for IT Park",
    "Investment or income evidence for investor or professional pathways",
    "Existing company documents, if applicable",
    "Family details when requesting relocation support",
    "Any further approvals requested by competent authorities",
  ],
  bankingHeading: "Corporate banking assistance",
  bankingBody:
    "We help prepare corporate bank account applications under current local bank requirements. Account approval is solely the bank’s decision and is not guaranteed.",
  familyHeading: "Family relocation opportunities",
  familyBody:
    "Where eligible, family relocation options can be discussed alongside an IT Visa application. Family members’ durations and requirements may differ from the primary applicant and remain subject to competent authorities.",
  taxHeading: "Tax and compliance considerations",
  taxBody:
    "IT Park membership and related tax regimes follow official rules in force at the time of operations. We coordinate accounting and compliance after agreeing scope; this is not a substitute for licensed local tax advice in Uzbekistan.",
  packagesHeading: "Packages in preparation — quote only",
  packagesLead:
    "Architecture supports three packages. Until commercial terms and local providers are confirmed, there is no website checkout — only Request a Quote, Check Your Eligibility, or Register Your Interest.",
  packages: [
    {
      id: "business-setup",
      title: "Uzbekistan Business Setup",
      summary:
        "For eligible customers interested in establishing a company in Uzbekistan.",
      includes: [
        "Activity eligibility assessment",
        "Company formation coordination",
        "Core documentation support",
      ],
      cta: "Request a Quote",
    },
    {
      id: "founder-it-visa",
      title: "Uzbekistan Founder & IT Visa",
      summary:
        "For eligible technology entrepreneurs seeking formation, IT Park membership, and IT Visa application assistance.",
      includes: [
        "Company formation",
        "IT Park application assistance",
        "IT Visa pathway support when eligible",
      ],
      cta: "Check Your Eligibility",
    },
    {
      id: "family-relocation",
      title: "Uzbekistan Business & Family Relocation",
      summary:
        "For eligible entrepreneurs seeking company establishment and relocation support for themselves and their families.",
      includes: [
        "Formation and operational coordination",
        "Visa pathway when eligible",
        "Family relocation support",
      ],
      cta: "Register Your Interest",
    },
  ],
  faqs: [
    {
      q: "Does company incorporation guarantee IT Park membership or an IT Visa?",
      a: "No. Incorporation, IT Park admission, and visa approval are separate steps decided by the competent authorities.",
    },
    {
      q: "Is an IT Visa permanent residency or citizenship?",
      a: "No. It is a technology-linked visa for up to three years under published rules — not permanent residency and not a citizenship path.",
    },
    {
      q: "What is the investor financing threshold?",
      a: "Official materials refer to financing of at least the equivalent of USD 10,000 to a qualifying IT legal entity under an agreement. The founder category does not expressly impose the same threshold, but other requirements still apply.",
    },
    {
      q: "What income must an IT professional show?",
      a: "IT-related income of at least the equivalent of USD 30,000 for the previous 12 months, while employed by a resident entity in an IT specialty.",
    },
    {
      q: "Can everything be completed remotely?",
      a: "It depends on registration, IT Park, and visa requirements at the time of filing. We clarify this after assessing your file and before any commitment.",
    },
    {
      q: "Can I pay online now?",
      a: "No. Until pricing and delivery arrangements are approved, we only accept quote requests, eligibility checks, and registrations of interest.",
    },
    {
      q: "Is Eteform an authorised IT Park partner?",
      a: "We are exploring partnership through our UAE entity. We do not describe ourselves as an authorised partner until written authorisation is obtained.",
    },
  ],
  formHeading: "Free Uzbekistan eligibility assessment",
  formLead:
    "Share your details for an initial review. We reply by email or WhatsApp during business hours.",
  quoteHeading: "Request a customised quotation",
  quoteLead:
    "After assessment we send a scoped, non-binding estimate — no website purchase required.",
  ctaWhatsApp: "WhatsApp consultation",
  ctaEligibility: "Check Your Eligibility",
  ctaQuote: "Request a Quote",
  ctaInterest: "Register Your Interest",
  sourceNote:
    "Sources: IT Visa and IT Park pages on outsource.gov.uz and the it-relocation.uz portal. Requirements may change; we re-check before any filing.",
  waMessage:
    "Hello Eteform — I want an eligibility assessment for Uzbekistan company formation / IT Visa.",
};

export function getUzbekistanCompanyFormationContent(
  locale: SiteLocale = "ar",
): UzbekistanContent {
  return locale === "en" ? CONTENT_EN : CONTENT_AR;
}
