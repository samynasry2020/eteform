import type { SiteLocale } from "@/lib/locale";

export const UK_COMPANY_FORMATION_PATH = "/uk-company-formation";
export const UK_FORMATION_LAST_REVIEWED = "2026-12-02";

export type UkCard = { title: string; body: string; href?: string };
export type UkFaq = { q: string; a: string };
export type UkStep = { n: string; title: string; body: string };
export type UkDoc = { title: string; en: string; body: string };

export type UkLandingContent = {
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  kicker: string;
  h1: string;
  subtitle: string;
  lead: string;
  priceEyebrow: string;
  priceTotal: string;
  priceNote: string;
  highlights: string[];
  ctaPrimary: string;
  ctaPackages: string;
  ctaWhatsApp: string;
  trustBar: string[];
  introHeading: string;
  introParas: string[];
  introCta: string;
  benefitsHeading: string;
  benefits: UkCard[];
  benefitsCta: string;
  legalHeading: string;
  legalParas: string[];
  legalFacts: { label: string; value: string }[];
  audiencesHeading: string;
  audiencesLead: string;
  audiences: UkCard[];
  audiencesNote: string;
  audiencesCta: string;
  receiveHeading: string;
  receiveLead: string;
  documents: UkDoc[];
  receiveCta: string;
  requirementsHeading: string;
  requirementsLead: string;
  requirements: string[];
  requirementsNote: string;
  requirementsCta: string;
  processHeading: string;
  processLead: string;
  process: UkStep[];
  processCta: string;
  docsHeading: string;
  docsLead: string;
  idDocs: string[];
  companyData: string[];
  chVerify: string;
  docsNote: string;
  docsCta: string;
  idvHeading: string;
  idvSub: string;
  idvParas: string[];
  idvHelpHeading: string;
  idvHelpParas: string[];
  idvCta: string;
  timingHeading: string;
  timingLead: string;
  timingCards: UkCard[];
  timingNote: string;
  timingCta: string;
  packagesHeading: string;
  packagesLead: string;
  packagesCompareCta: string;
  costHeading: string;
  costParas: string[];
  costBreakdown: string[];
  costCta: string;
  costSecondaryCta: string;
  addressHeading: string;
  addressParas: string[];
  addressCards: UkCard[];
  addressCta: string;
  bankingHeading: string;
  bankingLead: string;
  bankingCards: UkCard[];
  bankingNote: string;
  bankingCta: string;
  geoHeading: string;
  geoLead: string;
  geoCards: UkCard[];
  geoCta: string;
  afterHeading: string;
  afterLead: string;
  afterCards: UkCard[];
  afterCta: string;
  complianceHeading: string;
  complianceLead: string;
  complianceItems: UkCard[];
  complianceNote: string;
  complianceCta: string;
  whyHeading: string;
  whyLead: string;
  whyCards: UkCard[];
  credentialsHeading: string;
  credentials: { label: string; value: string; href?: string }[];
  whyCta: string;
  reviewsHeading: string;
  reviewsCta: string;
  faqsHeading: string;
  faqs: UkFaq[];
  finalHeading: string;
  finalParas: string[];
  finalPrimary: string;
  finalPackages: string;
  finalConsult: string;
  finalEmail: string;
  sourcesHeading: string;
  sources: { label: string; href: string }[];
  legalNotice: string;
  reviewedLabel: string;
  waMessage: string;
  stickyStart: string;
  stickyWa: string;
};

const CONTENT_AR: UkLandingContent = {
  seoTitle: "تأسيس شركة في بريطانيا أونلاين لغير المقيمين | ETEFORM",
  seoDescription: "تأسيس شركة في بريطانيا أونلاين لغير المقيمين، وتسجيل شركة في بريطانيا من £450 + £100 رسوم Companies House. عنوان لندن ومستندات رسمية ودعم بالعربية، عن بُعد دون سفر.",
  keywords: [
    "تأسيس شركة في بريطانيا",
    "تأسيس شركة في بريطانيا لغير المقيمين",
    "تأسيس شركة بريطانية",
    "فتح شركة في بريطانيا",
    "تسجيل شركة في بريطانيا",
    "تأسيس شركة في لندن",
    "تكلفة تأسيس شركة في بريطانيا",
  ],
  kicker: "تأسيس الشركات البريطانية | UK Limited Company",
  h1: "تأسيس شركة في بريطانيا",
  subtitle: "أسّس شركتك البريطانية من أي مكان في العالم، وابدأ أعمالك الدولية من خلال شركة Limited مسجّلة رسمياً لدى Companies House، دون الحاجة إلى السفر أو الإقامة في المملكة المتحدة.",
  lead: "تساعدك ETEFORM على تأسيس شركتك في بريطانيا، بداية من اختيار اسم الشركة والنشاط التجاري، وحتى استلام شهادة التأسيس والمستندات الرسمية، مع عنوان مسجّل في لندن ودعم احترافي باللغة العربية والإنجليزية.",
  priceEyebrow: "باقات التأسيس تبدأ من £450",
  priceTotal: "£550",
  priceNote: "إجمالي التأسيس يبدأ من £550 — يشمل أتعاب باقة Essential ورسوم التسجيل الحكومية £100 وتحقق الهوية منفصل (£30 للشخص قياسي أو £60 للشخص مستعجل). تخضع الحالات الأخرى للرسوم الموضحة قبل الدفع.",
  highlights: [
    "تأسيس الشركة عن بُعد بالكامل للحالات المؤهلة",
    "ملكية أجنبية تصل إلى 100%",
    "عنوان مسجّل في لندن للسنة الأولى",
    "شهادة تأسيس رسمية ومستندات رقمية",
    "دعم باللغة العربية والإنجليزية",
    "تسجيل إلكتروني عادةً خلال 24 ساعة بعد تقديم الطلب المكتمل",
  ],
  ctaPrimary: "ابدأ تأسيس شركتك الآن",
  ctaPackages: "قارن باقات التأسيس",
  ctaWhatsApp: "تواصل معنا عبر واتساب",
  trustBar: [
    "شركة بريطانية مسجّلة منذ 2015",
    "رقم الشركة 09613257",
    "وكيل ACSP مسجّل لدى Companies House",
    "إشراف HMRC لمكافحة غسل الأموال",
    "دعم دولي بالعربية والإنجليزية",
  ],
  introHeading: "شركتك البريطانية.. بداية جديدة لأعمالك العالمية",
  introParas: [
    "لم يعد تأسيس شركة في بريطانيا مقتصراً على المقيمين داخل المملكة المتحدة. يستطيع رواد الأعمال من مختلف أنحاء العالم تسجيل شركة بريطانية وإدارتها من بلدانهم، والاستفادة من هيكل قانوني معروف دولياً.",
    "تمنحك الشركة البريطانية Limited كياناً قانونياً مستقلاً تستطيع من خلاله ممارسة الأنشطة التجارية المسموح بها، وإبرام العقود، وإصدار الفواتير، والتعامل مع العملاء والموردين باسم شركتك.",
    "سواء كنت تبدأ مشروعك الأول أو تخطط للتوسع خارج السوق المحلي، تساعدك ETEFORM على اختيار الحل المناسب لتأسيس أعمالك في بريطانيا.",
  ],
  introCta: "حوّل مشروعك إلى شركة بريطانية",
  benefitsHeading: "لماذا تؤسس شركتك في بريطانيا؟",
  benefits: [
    {
      title: "ملكية أجنبية كاملة",
      body: "يمكنك امتلاك شركتك البريطانية بنسبة 100% دون الحاجة إلى مساهم بريطاني أو شريك محلي.",
    },
    {
      title: "تأسيس دون سفر",
      body: "أنجز إجراءات تسجيل شركتك إلكترونياً من بلد إقامتك، دون الحاجة إلى زيارة المملكة المتحدة في الحالات التي يمكن فيها استيفاء متطلبات التحقق عن بُعد.",
    },
    {
      title: "كيان قانوني مستقل",
      body: "تتمتع الشركة البريطانية بشخصية قانونية مستقلة عن مالكيها، مع مسؤولية محدودة للمساهمين وفق القواعد القانونية المنظمة للشركة.",
    },
    {
      title: "حضور تجاري دولي",
      body: "تعامل مع عملائك ومورديك باسم شركة بريطانية مسجّلة رسمياً، وادعم توسع أعمالك في الأسواق العالمية.",
    },
    {
      title: "عنوان مسجّل في لندن",
      body: "استفد من عنوان الشركة المسجّل في لندن واستلام المراسلات الحكومية وفق الخدمات المشمولة في باقتك.",
    },
    {
      title: "سهولة إدارة الشركة",
      body: "يمكن إدارة كثير من الإجراءات القانونية والإدارية للشركة إلكترونياً من خارج المملكة المتحدة.",
    },
    {
      title: "فرص التجارة الإلكترونية",
      body: "استخدم شركتك البريطانية لتطوير متجرك الإلكتروني أو نشاطك الرقمي، والتقدم لخدمات الحسابات التجارية ومنصات الدفع وفق متطلبات كل مزود.",
    },
    {
      title: "مرونة في هيكل الملكية",
      body: "يمكنك تأسيس الشركة بمفردك أو مع شركاء، واختيار هيكل الأسهم والإدارة المناسب لطبيعة مشروعك.",
    },
  ],
  benefitsCta: "اكتشف الباقة المناسبة لأعمالك",
  legalHeading: "ما هي الشركة البريطانية Limited؟",
  legalParas: [
    "الشركة البريطانية الخاصة المحدودة بالأسهم (Private Limited Company / Ltd) من أكثر الأشكال القانونية استخداماً لتأسيس الأعمال في المملكة المتحدة.",
    "تُسجّل لدى Companies House وتحصل على رقم تسجيل فريد وشهادة تأسيس رسمية، ويمكنها إبرام العقود وامتلاك الأصول باسمها المستقل.",
    "لا يشترط أن يكون المدير أو المساهمون مواطنين بريطانيين أو مقيمين في المملكة المتحدة.",
  ],
  legalFacts: [
    {
      label: "الشكل القانوني",
      value: "Private Limited Company",
    },
    {
      label: "جهة التسجيل",
      value: "Companies House",
    },
    {
      label: "الملكية الأجنبية",
      value: "تصل إلى 100%",
    },
    {
      label: "الحد الأدنى للمديرين",
      value: "مدير واحد من الأشخاص الطبيعيين",
    },
    {
      label: "الحد الأدنى للمساهمين",
      value: "مساهم واحد",
    },
    {
      label: "عمر المدير",
      value: "16 عاماً على الأقل",
    },
    {
      label: "الإقامة في بريطانيا",
      value: "ليست شرطاً للتأسيس",
    },
    {
      label: "رأس المال",
      value: "لا يوجد حد أدنى قانوني كبير للشركة الخاصة المحدودة بالأسهم",
    },
    {
      label: "العنوان المسجّل",
      value: "إلزامي داخل الاختصاص البريطاني المعني",
    },
  ],
  audiencesHeading: "تأسيس شركة بريطانية يناسب مختلف أنواع الأعمال",
  audiencesLead: "تساعدك ETEFORM على اختيار الحل المناسب وفق طبيعة مشروعك ونشاطك التجاري والأسواق التي تستهدفها.",
  audiences: [
    {
      title: "التجارة الإلكترونية",
      body: "إدارة المتاجر الإلكترونية وبيع المنتجات دولياً.",
      href: "/activity/amazon-ecommerce",
    },
    {
      title: "البرمجيات وتكنولوجيا المعلومات",
      body: "تطوير البرمجيات والتطبيقات والاستشارات التقنية.",
      href: "/activity/saas-apps",
    },
    {
      title: "تطبيقات الهواتف والألعاب",
      body: "كيان تجاري لتطبيقات الهواتف والمنتجات الرقمية.",
      href: "/activity/mobile-app-publishers",
    },
    {
      title: "الاستشارات والخدمات المهنية",
      body: "خدمات استشارية وإدارية وتقنية عبر شركة بريطانية.",
      href: "/activity/freelancers-consultants",
    },
    {
      title: "التسويق الرقمي",
      body: "الإعلانات والتسويق وإدارة المحتوى.",
      href: "/activity/affiliate-marketing",
    },
    {
      title: "الاستيراد والتصدير",
      body: "إدارة المعاملات التجارية الدولية مع الموردين والعملاء.",
    },
    {
      title: "المنتجات الرقمية وSaaS",
      body: "إدارة الاشتراكات والخدمات الرقمية.",
      href: "/activity/saas-apps",
    },
    {
      title: "الشركات الناشئة",
      body: "إطلاق مشروع جديد بهيكل ملكية واضح.",
    },
    {
      title: "العمل الحر",
      body: "تحويل النشاط المهني إلى كيان تجاري مستقل.",
      href: "/activity/freelancers-consultants",
    },
    {
      title: "التوسع الدولي",
      body: "دعم توسع شركتك الحالية في الأسواق الخارجية.",
    },
  ],
  audiencesNote: "قد تتطلب بعض الأنشطة تراخيص إضافية. نساعدك على تحديد النشاط المناسب قبل التأسيس.",
  audiencesCta: "اعثر على حل التأسيس المناسب لنشاطك",
  receiveHeading: "ماذا تحصل عليه عند تأسيس شركتك البريطانية؟",
  receiveLead: "عند اكتمال التسجيل لدى Companies House تحصل على المستندات الأساسية التي تثبت تأسيس الكيان القانوني.",
  documents: [
    {
      title: "شهادة التأسيس",
      en: "Certificate of Incorporation",
      body: "المستند الرسمي لإثبات تسجيل الشركة وتاريخ تأسيسها.",
    },
    {
      title: "رقم تسجيل الشركة",
      en: "CRN",
      body: "الرقم الفريد في السجل الرسمي البريطاني.",
    },
    {
      title: "عقد التأسيس",
      en: "Memorandum of Association",
      body: "اتفاق المؤسسين على إنشاء الشركة.",
    },
    {
      title: "النظام الأساسي",
      en: "Articles of Association",
      body: "قواعد إدارة الشركة والعلاقة بين المساهمين والمديرين.",
    },
    {
      title: "بيان رأس المال",
      en: "Statement of Capital",
      body: "بيانات رأس المال وتوزيع الأسهم عند التسجيل.",
    },
    {
      title: "مستندات رقمية",
      en: "Digital pack",
      body: "استلام المستندات إلكترونياً عبر بريدك وحساب ETEFORM.",
    },
    {
      title: "الرقم الضريبي UTR",
      en: "UTR",
      body: "الرقم الضريبي من HMRC بعد التسجيل وفق الإجراءات الحكومية.",
    },
    {
      title: "عنوان مسجّل في لندن",
      en: "Registered Office",
      body: "عنوان رسمي للسنة الأولى وفق الباقة المختارة.",
    },
  ],
  receiveCta: "ابدأ تأسيس شركتك واحصل على مستنداتها الرسمية",
  requirementsHeading: "شروط تأسيس شركة في بريطانيا لغير المقيمين",
  requirementsLead: "يمكن للأجانب تأسيس شركة بريطانية دون إقامة بريطانية أو سفر، بشرط استيفاء متطلبات التسجيل والتحقق من الهوية.",
  requirements: [
    "اسم قانوني متاح",
    "مدير واحد على الأقل",
    "مساهم واحد على الأقل",
    "نشاط ورموز SIC",
    "توزيع الأسهم وهيكل الملكية",
    "الإفصاح عن PSC",
    "عنوان مسجّل مناسب",
    "بريد إلكتروني للشركة",
    "استكمال التحقق من الهوية والامتثال",
  ],
  requirementsNote: "لا تحتاج عادةً إلى رأس مال كبير أو موظفين داخل بريطانيا لمجرد تسجيل شركة خاصة محدودة بالأسهم.",
  requirementsCta: "تحقق من متطلبات تأسيس شركتك",
  processHeading: "كيف تؤسس شركتك البريطانية مع ETEFORM؟",
  processLead: "مسار واضح من اختيار الباقة حتى استلام المستندات الرسمية.",
  process: [
    {
      n: "01",
      title: "اختر باقة التأسيس",
      body: "اختر الباقة المناسبة لنشاطك واحتياجاتك.",
    },
    {
      n: "02",
      title: "اختر اسم شركتك",
      body: "نساعدك على فحص التوفر وملاءمة قواعد الأسماء.",
    },
    {
      n: "03",
      title: "جهّز بيانات الشركة",
      body: "النشاط والمديرون والمساهمون وهيكل الأسهم والعناوين.",
    },
    {
      n: "04",
      title: "أكمل التحقق من الهوية",
      body: "عبر المسار المناسب لوثائقك وفق Companies House.",
    },
    {
      n: "05",
      title: "تسجيل الشركة رسمياً",
      body: "نقدّم الطلب لدى Companies House ونتابع النتيجة.",
    },
    {
      n: "06",
      title: "استلم شركتك",
      body: "الشهادة ورقم الشركة والمستندات الرقمية.",
    },
  ],
  processCta: "ابدأ تأسيس شركتك في ست خطوات",
  docsHeading: "الأوراق المطلوبة لتأسيس شركة في بريطانيا",
  docsLead: "يمكن تجهيز معظم المعلومات والمستندات إلكترونياً.",
  idDocs: [
    "جواز سفر أو هوية مقبولة وسارية",
    "إثبات عنوان شخصي عند الحاجة",
    "تحقق الوجه وفق طريقة التحقق",
  ],
  companyData: [
    "اسم الشركة المقترح",
    "وصف النشاط",
    "بيانات المديرين والمساهمين",
    "توزيع الأسهم",
    "بيانات PSC",
  ],
  chVerify: "الرمز الشخصي للتحقق من الهوية عند الحاجة لربطه بأدوار الشركة.",
  docsNote: "قد تختلف المستندات بحسب الجنسية وبلد الإقامة وطريقة التحقق.",
  docsCta: "تواصل معنا لمعرفة المستندات المطلوبة",
  idvHeading: "التحقق من الهوية لتأسيس شركتك البريطانية",
  idvSub: "Identity Verification for Companies House",
  idvParas: [
    "التحقق من الهوية جزء أساسي من تأسيس الشركات البريطانية لحماية السجل والتأكد من هوية المديرين والأشخاص ذوي السيطرة الكبيرة.",
    "يمكن الاستكمال عبر GOV.UK أو عبر ACSP مسجّل. بعد النجاح يصدر رمز شخصي لربط الهوية بالأدوار في الشركات البريطانية.",
  ],
  idvHelpHeading: "كيف تساعدك ETEFORM؟",
  idvHelpParas: [
    "نساعدك على اختيار مسار التحقق المناسب لوثائقك، بما في ذلك جواز الشريحة أو المسارات البديلة المتاحة.",
    "بصفتنا مزوّد خدمات مؤسسية مسجّلاً لدى Companies House، نوفر خدمات التحقق لعملائنا وفق المتطلبات القانونية.",
    "يجب على المدير المعيَّن حديثاً استيفاء متطلبات التحقق المرتبطة بالتعيين. أما PSC فعادةً لديهم مهلة منفصلة وفق القواعد الحكومية. وقد تطلب ETEFORM إكمال التحقق مبكراً ضمن سياسة الامتثال قبل تقديم الملف.",
  ],
  idvCta: "تعرّف على خدمة التحقق من الهوية",
  timingHeading: "كم يستغرق تأسيس شركة في بريطانيا؟",
  timingLead: "عادةً تعالج Companies House الطلب الإلكتروني خلال 24 ساعة من تقديم الملف المكتمل. المدة الإجمالية تعتمد على جاهزية المستندات والتحقق وأي مراجعات إضافية.",
  timingCards: [
    {
      title: "التأسيس الإلكتروني المعتاد",
      body: "عادةً خلال 24 ساعة من تقديم الطلب المكتمل.",
    },
    {
      title: "التأسيس في نفس اليوم",
      body: "متاح للطلبات المؤهلة عبر خدمة التسجيل العاجل وفق مواعيد العمل.",
    },
    {
      title: "استلام UTR",
      body: "ترسله HMRC بعد التأسيس؛ وإن لم يصل خلال 15 يوم عمل يمكن طلبه عبر القنوات الحكومية.",
    },
  ],
  timingNote: "مدة معالجة Companies House تختلف عن مدة تجهيز الملف والتحقق لدى ETEFORM.",
  timingCta: "ابدأ طلب تأسيس شركتك",
  packagesHeading: "باقات تأسيس الشركات البريطانية",
  packagesLead: "اختر الباقة المناسبة. الأسعار أدناه من كتالوج الباقات الحالي، مع فصل رسوم Companies House.",
  packagesCompareCta: "قارن جميع باقات تأسيس الشركات",
  costHeading: "كم تكلفة تأسيس شركة في بريطانيا؟",
  costParas: [
    "تبدأ أتعاب التأسيس مع ETEFORM من £450، بالإضافة إلى رسوم Companies House £100.",
    "يختلف الإجمالي حسب الباقة وعدد الأشخاص ومتطلبات التحقق والخدمات الإضافية.",
  ],
  costBreakdown: [
    "أتعاب الباقة (من £450)",
    "رسوم Companies House (£100)",
    "تحقق الهوية منفصل عن سعر الباقة: £30 للشخص قياسي (مدة تقديرية 3 أيام عمل)",
    "أو £60 للشخص مستعجل (المدة المستهدفة 30 دقيقة، حسب الأهلية وتوافق المستندات وتوفر الخدمة)",
    "خدمات إضافية اختيارية",
  ],
  costCta: "احسب تكلفة تأسيس شركتك",
  costSecondaryCta: "تفاصيل تكاليف السنة الأولى والتجديد",
  addressHeading: "عنوان مسجّل لشركتك في لندن",
  addressParas: [
    "تحتاج كل شركة بريطانية إلى عنوان مسجّل لاستلام المراسلات الرسمية.",
    "باقات ETEFORM تشمل عنواناً مسجّلاً في لندن للسنة الأولى وفق تفاصيل الباقة.",
  ],
  addressCards: [
    {
      title: "عنوان مسجّل",
      body: "عنوان رسمي لدى Companies House دون استئجار مكتب لمجرد استيفاء الشرط.",
    },
    {
      title: "استلام المراسلات",
      body: "مراسلات الجهات الحكومية إلكترونياً وفق نطاق الخدمة.",
    },
    {
      title: "خصوصية عنوان المدير",
      body: "عنوان مراسلات مناسب بدلاً من نشر عنوان السكن عند شمول الخدمة.",
    },
    {
      title: "عناوين تجارية",
      body: "خيارات المراسلات التجارية والمكاتب الافتراضية حسب الحاجة.",
    },
  ],
  addressCta: "اكتشف خدمات العناوين والمكاتب في لندن",
  bankingHeading: "الحسابات التجارية وبوابات الدفع",
  bankingLead: "بعد التسجيل يمكنك دراسة الحسابات التجارية المناسبة لنشاطك وأسواقك.",
  bankingCards: [
    {
      title: "حسابات دولية",
      body: "حلول المدفوعات والتحويلات للشركات البريطانية.",
    },
    {
      title: "متعددة العملات",
      body: "خدمات تدعم عملات مختلفة بحسب أهلية الشركة.",
    },
    {
      title: "التجارة الإلكترونية",
      body: "متطلبات ربط المنصات وخدمات استقبال المدفوعات.",
    },
    {
      title: "مساعدة WorldFirst",
      body: "الباقات المؤهلة تشمل المساعدة في تجهيز طلب حساب أعمال لدى WorldFirst.",
    },
  ],
  bankingNote: "تخضع الحسابات وبوابات الدفع لموافقة مقدمي الخدمات بصورة مستقلة عن تسجيل الشركة.",
  bankingCta: "اكتشف حلول الحسابات التجارية",
  geoHeading: "تأسيس شركة في بريطانيا من بلد إقامتك",
  geoLead: "يمكنك دراسة التأسيس دون الإقامة في المملكة المتحدة، مع دعم بالعربية والإنجليزية.",
  geoCards: [
    {
      title: "من السعودية",
      body: "تأسيس شركة في بريطانيا من السعودية",
      href: "/saudi",
    },
    {
      title: "من الإمارات",
      body: "تأسيس شركة في بريطانيا من الإمارات",
      href: "/uae",
    },
    {
      title: "من مصر",
      body: "تأسيس شركة في بريطانيا من مصر",
      href: "/egypt",
    },
    {
      title: "من الكويت",
      body: "تأسيس شركة في بريطانيا من الكويت",
      href: "/kuwait",
    },
    {
      title: "من قطر",
      body: "تأسيس شركة في بريطانيا من قطر",
      href: "/qatar",
    },
    {
      title: "من البحرين",
      body: "تأسيس شركة في بريطانيا من البحرين",
      href: "/bahrain",
    },
    {
      title: "من عُمان",
      body: "تأسيس شركة في بريطانيا من سلطنة عمان",
      href: "/oman",
    },
    {
      title: "من العراق",
      body: "تأسيس شركة في بريطانيا من العراق",
      href: "/iraq",
    },
    {
      title: "من الأردن",
      body: "تأسيس شركة في بريطانيا من الأردن",
      href: "/jordan",
    },
    {
      title: "من المغرب",
      body: "تأسيس شركة في بريطانيا من المغرب",
      href: "/morocco",
    },
  ],
  geoCta: "تأسيس شركتك البريطانية من الخارج",
  afterHeading: "دعم شركتك البريطانية بعد التأسيس",
  afterLead: "التسجيل بداية الرحلة. تحتاج الشركة إلى متابعة التزاماتها القانونية والإدارية والضريبية.",
  afterCards: [
    {
      title: "المتابعة السنوية",
      body: "تنظيم الالتزامات الدورية ومواعيد التقديم.",
      href: "/services/uk",
    },
    {
      title: "بيان التأكيد",
      body: "Confirmation Statement لدى Companies House.",
      href: "/service/confirmation-statement",
    },
    {
      title: "الحسابات السنوية",
      body: "Annual Accounts وفق نشاط الشركة.",
      href: "/service/annual-accounts",
    },
    {
      title: "ضريبة الشركات",
      body: "فهم الالتزامات والتنسيق مع مقدمي الخدمات.",
      href: "/service/corporation-tax",
    },
    {
      title: "تسجيل VAT",
      body: "للشركات المؤهلة أو الملزمة.",
      href: "/service/vat-registration",
    },
    {
      title: "تجديد العنوان",
      body: "استمرار خدمات العنوان والمراسلات.",
      href: "/service/registered-office",
    },
  ],
  afterCta: "اكتشف خدمات إدارة شركتك البريطانية",
  complianceHeading: "الالتزامات السنوية للشركات البريطانية",
  complianceLead: "تلتزم الشركات بتقديم مستندات دورية إلى Companies House وHMRC حتى عند الإدارة من الخارج.",
  complianceItems: [
    {
      title: "بيان التأكيد",
      body: "مرة كل 12 شهراً على الأقل. الرسوم الحكومية الحالية للتقديم الإلكتروني: £50.",
    },
    {
      title: "الحسابات السنوية",
      body: "الحسابات الأولى عادةً خلال 21 شهراً من التسجيل، ثم وفق المواعيد القانونية.",
    },
    {
      title: "الالتزامات الضريبية",
      body: "تعتمد على نشاط الشركة ووضعها الضريبي ومعاملاتها.",
    },
    {
      title: "العنوان المسجّل",
      body: "يجب الحفاظ عليه طوال وجود الشركة.",
    },
  ],
  complianceNote: "قد تظل الشركة الخاملة ملزمة بتقديم الحسابات وبيان التأكيد. إقامة المالك خارج بريطانيا لا تعني إعفاء ضريبياً تلقائياً.",
  complianceCta: "اطّلع على خدمات الامتثال السنوي",
  whyHeading: "لماذا تختار ETEFORM لتأسيس شركتك البريطانية؟",
  whyLead: "نقدم حلول تأسيس وإدارة أعمال دولية مع دعم بالعربية والإنجليزية.",
  whyCards: [
    {
      title: "مسجّلة منذ 2015",
      body: "ETEFORM.COM LTD برقم 09613257 — يمكن التحقق عبر السجل الحكومي.",
    },
    {
      title: "دعم ثنائي اللغة",
      body: "فريق يفهم احتياجات رواد الأعمال العرب والعملاء الدوليين.",
    },
    {
      title: "خدمات متكاملة",
      body: "من التسجيل إلى العناوين والامتثال حسب احتياجك.",
    },
    {
      title: "رسوم واضحة",
      body: "أتعاب ورسوم حكومية وإضافات قبل إتمام الطلب.",
    },
    {
      title: "تجربة رقمية",
      body: "طلب إلكتروني ومستندات رقمية عبر القنوات المتاحة.",
    },
    {
      title: "دعم مستمر",
      body: "خدمات ما بعد التأسيس والتوسع.",
    },
  ],
  credentialsHeading: "بيانات الشركة والاعتماد التنظيمي",
  credentials: [
    {
      label: "Companies House",
      value: "09613257",
      href: "https://find-and-update.company-information.service.gov.uk/company/09613257",
    },
    {
      label: "ACSP",
      value: "مزوّد خدمات مؤسسية مسجّل",
      href: "/acsp",
    },
    {
      label: "HMRC AML",
      value: "XTML00000224050",
      href: "https://www.gov.uk/guidance/money-laundering-regulations-supervised-business-register",
    },
  ],
  whyCta: "أسّس شركتك مع ETEFORM",
  reviewsHeading: "ماذا يقول عملاؤنا عن ETEFORM؟",
  reviewsCta: "اطّلع على تقييمات عملائنا",
  faqsHeading: "أسئلة شائعة حول تأسيس شركة في بريطانيا",
  faqs: [
    {
      q: "هل يمكن للأجانب تأسيس شركة في بريطانيا؟",
      a: "نعم. يمكن لغير البريطانيين تأسيس شركة خاصة محدودة بالأسهم (Private Limited Company) وامتلاكها بالكامل دون اشتراط الجنسية أو الإقامة في المملكة المتحدة، بشرط استيفاء متطلبات التسجيل والتحقق من الهوية للمديرين والأشخاص ذوي السيطرة الكبيرة. ETEFORM بصفتها ACSP مسجّلة تساعد المؤسسين من الخارج على تجهيز الملف وتقديمه إلكترونياً إلى Companies House مع دعم بالعربية والإنجليزية.",
    },
    {
      q: "هل أحتاج إلى السفر؟",
      a: "لا يشترط السفر إلى بريطانيا لتسجيل الشركة في الحالات المعتادة. يمكن استكمال التأسيس والتحقق من الهوية عن بُعد عندما تسمح المستندات وطريقة التحقق المعتمدة، ثم استلام مستندات التأسيس الرسمية إلكترونياً. قد تختلف المتطلبات حسب جنسية المؤسس ونوع الوثيقة.",
    },
    {
      q: "ما التكلفة مع ETEFORM؟",
      a: "تبدأ أتعاب خدمة التأسيس من £450 بالإضافة إلى £100 رسوم التسجيل الحكومية لدى Companies House، فيبدأ الإجمالي الأساسي المؤهل من £550. يختلف السعر النهائي حسب الباقة (Essential / Complete) واحتياجات التحقق من الهوية والخدمات الاختيارية مثل العنوان المسجّل أو خدمات ما بعد التأسيس. نعرض الرسوم الحكومية منفصلة عن أتعاب الخدمة قبل الطلب.",
    },
    {
      q: "كم يستغرق التسجيل؟",
      a: "عادةً تعالج Companies House الطلبات الإلكترونية المكتملة خلال حوالي 24 ساعة من التقديم. المدة الإجمالية من بدء الطلب حتى التسجيل تعتمد على جاهزية الاسم والبيانات والمستندات وإتمام التحقق من الهوية؛ وقد تطول عند الحاجة لمراجعات إضافية أو وثائق بديلة.",
    },
    {
      q: "هل يمكن التأسيس بشخص واحد؟",
      a: "نعم. يمكن لشخص واحد أن يكون المدير والمساهم الوحيد في الشركة الخاصة المحدودة بالأسهم، مع استيفاء متطلبات التحقق من الهوية والإفصاح عن الأشخاص ذوي السيطرة الكبيرة عند انطباقها.",
    },
    {
      q: "هل أحتاج شريكاً بريطانياً؟",
      a: "لا. لا يشترط وجود شريك أو مساهم بريطاني لتأسيس شركة خاصة محدودة بالأسهم. يمكن امتلاك الشركة بنسبة 100% من قبل مؤسس أجنبي غير مقيم، مع الالتزام بقواعد الإفصاح والتحقق المطبقة.",
    },
    {
      q: "هل أحتاج رأس مال كبير؟",
      a: "لا يوجد حد أدنى قانوني كبير لرأس المال في الشركة الخاصة المحدودة بالأسهم. كثير من المؤسسين يبدأون بأسهم ذات قيمة اسمية منخفضة، مع مراعاة الهيكل المناسب لنشاطهم ومتطلبات البنوك أو المنصات لاحقاً.",
    },
    {
      q: "هل أحتاج عنواناً بريطانياً؟",
      a: "نعم. العنوان المسجّل في المملكة المتحدة إلزامي لكل شركة بريطانية. باقات ETEFORM تشمل عنواناً مسجّلاً في لندن وفق شروط الخدمة، وهو عنوان للسجل والمراسلات الرسمية وليس بالضرورة مقراً تشغيلياً للنشاط.",
    },
    {
      q: "ما هو Companies House؟",
      a: "Companies House هو السجل الرسمي للشركات في المملكة المتحدة. منه تُسجَّل الشركات الجديدة، وتُحدَّث بياناتها العامة، وتُقدَّم الإقرارات الدورية مثل بيان التأكيد والحسابات. رقم الشركة (CRN) يصدر عنه بعد قبول ملف التأسيس.",
    },
    {
      q: "ما الفرق بين CRN وUTR؟",
      a: "CRN هو رقم تسجيل الشركة لدى Companies House ويظهر في المستندات الرسمية والسجل العام. UTR هو المرجع الضريبي الفريد الذي تصدره HMRC لأغراض الضرائب. كلاهما مهم بعد التأسيس، لكنهما من جهتين مختلفتين ولأغراض مختلفة.",
    },
    {
      q: "ما هو PSC؟",
      a: "PSC هو الشخص ذو السيطرة الكبيرة (Person with Significant Control)، مثل من يملك أكثر من 25% من الأسهم أو حقوق التصويت أو يمارس سيطرة فعلية أخرى على الشركة. يجب الإفصاح عن PSC وفق قواعد Companies House، وغالباً ما يرتبط ذلك بمتطلبات التحقق من الهوية.",
    },
    {
      q: "هل التحقق من الهوية إلزامي؟",
      a: "نعم للمديرين والأشخاص ذوي السيطرة الكبيرة وفق القواعد والمواعيد المطبقة على أدوارهم. ETEFORM كـ ACSP تساعد على مسار التحقق المناسب، بما في ذلك الحالات التي يكون فيها جواز السفر بشريحة أو بدونها وفق الخيارات المتاحة ومتطلبات الامتثال.",
    },
    {
      q: "هل يمكن بجواز بلا شريحة؟",
      a: "قد تتوفر طرق تحقق مناسبة حسب الوثيقة ومتطلبات الامتثال.",
    },
    {
      q: "هل يمكن إعادة استخدام الرمز الشخصي؟",
      a: "نعم وفق الإجراءات، دون تكرار التحقق لمجرد تأسيس شركة إضافية إذا ظل التحقق صالحاً.",
    },
    {
      q: "هل تناسب التجارة الإلكترونية؟",
      a: "نعم للأنشطة القانونية، مع الالتزام بالمتطلبات الضريبية ومتطلبات منصات الدفع.",
    },
    {
      q: "هل أحتاج حساباً بنكياً قبل التأسيس؟",
      a: "لا. يمكن دراسة الحساب التجاري بعد التسجيل.",
    },
    {
      q: "هل يمكن فتح حساب وأنا خارج بريطانيا؟",
      a: "توجد خيارات لدى بعض مقدمي الخدمات؛ القبول قرار مستقل حسب الجنسية والإقامة والنشاط.",
    },
    {
      q: "هل يمكن التأسيس في نفس اليوم؟",
      a: "تتوفر خدمة عاجلة للطلبات المؤهلة وفق مواعيد العمل. تواصل معنا للتوفر والتكلفة.",
    },
    {
      q: "هل الشركة معفاة من الضرائب لغير المقيم؟",
      a: "لا. إقامة المالك خارج بريطانيا لا تعني إعفاء تلقائياً.",
    },
    {
      q: "هل تمنحني إقامة؟",
      a: "لا. تسجيل الشركة لا يمنح تلقائياً حق الإقامة أو العمل في المملكة المتحدة.",
    },
    {
      q: "هل يمكن الإدارة من بلدي؟",
      a: "نعم مع مراعاة الامتثال والضرائب والقوانين المطبقة.",
    },
    {
      q: "هل يجب تقديم حسابات للشركة الخاملة؟",
      a: "قد تظل ملزمة بتقديم الحسابات وبيان التأكيد لدى Companies House.",
    },
    {
      q: "كيف أبدأ؟",
      a: "اختر الباقة، أرسل بيانات المشروع والاسم المقترح، ثم استكمل المستندات لنجهّز ملف التأسيس.",
    },
  ],
  finalHeading: "أعمالك العالمية تبدأ بشركة بريطانية",
  finalParas: [
    "سواء كنت تبدأ مشروعاً جديداً أو تدير متجراً إلكترونياً أو تخطط للتوسع الدولي، تساعدك ETEFORM على اتخاذ الخطوة الأولى.",
    "اختر الباقة المناسبة واستفد من دعم فريقنا بالعربية والإنجليزية.",
  ],
  finalPrimary: "ابدأ تأسيس شركتك الآن",
  finalPackages: "قارن باقات التأسيس",
  finalConsult: "احصل على استشارة مجانية",
  finalEmail: "start@eteform.com",
  sourcesHeading: "معلومات التسجيل والمصادر الرسمية",
  sources: [
    {
      label: "دليل تأسيس الشركات",
      href: "https://www.gov.uk/limited-company-formation",
    },
    {
      label: "تسجيل الشركة",
      href: "https://www.gov.uk/limited-company-formation/register-your-company",
    },
    {
      label: "رسوم Companies House",
      href: "https://www.gov.uk/government/publications/companies-house-fees/companies-house-fees",
    },
    {
      label: "التحقق من الهوية",
      href: "https://www.gov.uk/guidance/verifying-your-identity-for-companies-house",
    },
    {
      label: "سجل الشركات",
      href: "https://find-and-update.company-information.service.gov.uk/",
    },
    {
      label: "بيان التأكيد",
      href: "https://www.gov.uk/running-a-limited-company/confirmation-statement",
    },
    {
      label: "الحسابات السنوية",
      href: "https://www.gov.uk/prepare-file-annual-accounts-for-limited-company",
    },
  ],
  legalNotice: "تخضع طلبات تسجيل الشركات والتحقق من الهوية للمتطلبات القانونية والتنظيمية. وتخضع الحسابات التجارية وخدمات الدفع لموافقة مقدميها بصورة مستقلة. ولا يمنح تأسيس الشركة تلقائياً حق الإقامة أو العمل داخل المملكة المتحدة.",
  reviewedLabel: "آخر مراجعة للمحتوى",
  waMessage: "مرحباً ETEFORM — أريد تأسيس شركة بريطانية لغير المقيمين.",
  stickyStart: "ابدأ التأسيس",
  stickyWa: "واتساب",
};

const CONTENT_EN: UkLandingContent = {
  seoTitle: "Register a UK company online | ETEFORM",
  seoDescription: "Register a UK company online from abroad. UK company formation for non-residents from £450 + £100 Companies House fee, with a London registered office and official documents.",
  keywords: [
    "UK company formation",
    "UK company formation for non-residents",
    "UK company formation for foreigners",
    "Register a UK company from abroad",
    "UK Ltd company registration",
    "London company formation",
    "UK company formation cost",
  ],
  kicker: "UK company formation | UK Limited Company",
  h1: "Register a UK company",
  subtitle: "Set up a limited company from anywhere in the world. Company registration is filed with Companies House, without travelling to or living in the United Kingdom.",
  lead: "ETEFORM helps you register a UK company — from name and activity through to the certificate and official documents — with a London registered office and support in Arabic and English. This is UK company formation for founders who do not live in the UK.",
  priceEyebrow: "Formation packages from £450",
  priceTotal: "£550",
  priceNote: "Formation totals from £550 — Essential fee, £100 Companies House fee, and identity verification charged separately (£30 per person Standard or £60 per person Express). Other cases follow fees shown before payment.",
  highlights: [
    "Fully remote formation for eligible cases",
    "Up to 100% foreign ownership",
    "London registered office for year one",
    "Official certificate and digital documents",
    "Arabic and English support",
    "Electronic registration usually within 24 hours after a complete filing",
  ],
  ctaPrimary: "Start your company formation",
  ctaPackages: "Compare formation packages",
  ctaWhatsApp: "Contact us on WhatsApp",
  trustBar: [
    "UK company registered since 2015",
    "Company no. 09613257",
    "Registered ACSP with Companies House",
    "HMRC AML supervision",
    "International support in Arabic and English",
  ],
  introHeading: "Your UK company — a clear start for international business",
  introParas: [
    "UK company formation is not limited to UK residents. Entrepreneurs worldwide can register and manage a UK limited company from their home country.",
    "A UK Ltd gives you a separate legal entity for permitted trading, contracts, invoices and supplier relationships.",
    "Whether you are launching your first project or expanding abroad, ETEFORM helps you choose the right formation path.",
  ],
  introCta: "Turn your project into a UK company",
  benefitsHeading: "Why form a company in the UK?",
  benefits: [
    {
      title: "Full foreign ownership",
      body: "Own 100% of your UK company without a British shareholder.",
    },
    {
      title: "No travel required",
      body: "Complete registration online from your country of residence when remote verification is possible.",
    },
    {
      title: "Separate legal entity",
      body: "Limited liability for shareholders under UK company law.",
    },
    {
      title: "International commercial presence",
      body: "Contract and invoice under a formally registered UK company name.",
    },
    {
      title: "London registered office",
      body: "Year-one registered office and official mail handling under your package.",
    },
    {
      title: "Remote administration",
      body: "Many legal and administrative steps can be handled electronically from abroad.",
    },
    {
      title: "E-commerce opportunities",
      body: "Support online stores and digital activity, then apply to account and payment providers under each provider’s rules.",
    },
    {
      title: "Flexible ownership",
      body: "Incorporate alone or with partners and set a share structure that fits your project.",
    },
  ],
  benefitsCta: "Find the right package for your business",
  legalHeading: "What is a UK Limited company?",
  legalParas: [
    "A private company limited by shares (Ltd) is one of the most common UK business structures.",
    "It is registered at Companies House and receives a unique company number and certificate of incorporation.",
    "Directors and shareholders do not need to be UK nationals or residents.",
  ],
  legalFacts: [
    {
      label: "Legal form",
      value: "Private Limited Company",
    },
    {
      label: "Register",
      value: "Companies House",
    },
    {
      label: "Foreign ownership",
      value: "Up to 100%",
    },
    {
      label: "Minimum directors",
      value: "At least one natural person",
    },
    {
      label: "Minimum shareholders",
      value: "One",
    },
    {
      label: "Director age",
      value: "16+",
    },
    {
      label: "UK residency",
      value: "Not required to incorporate",
    },
    {
      label: "Share capital",
      value: "No large legal minimum for private companies limited by shares",
    },
    {
      label: "Registered office",
      value: "Required in the UK jurisdiction of incorporation",
    },
  ],
  audiencesHeading: "UK formation for many types of business",
  audiencesLead: "We help match the formation path to your activity and target markets.",
  audiences: [
    {
      title: "E-commerce",
      body: "Online stores selling internationally.",
      href: "/activity/amazon-ecommerce",
    },
    {
      title: "Software & IT",
      body: "Software, apps and technical consultancy.",
      href: "/activity/saas-apps",
    },
    {
      title: "Mobile apps & games",
      body: "Commercial entity for apps and digital products.",
      href: "/activity/mobile-app-publishers",
    },
    {
      title: "Consulting",
      body: "Professional services through a UK company.",
      href: "/activity/freelancers-consultants",
    },
    {
      title: "Digital marketing",
      body: "Ads, content and brand services.",
      href: "/activity/affiliate-marketing",
    },
    {
      title: "Import & export",
      body: "International trading relationships under applicable rules.",
    },
    {
      title: "Digital products & SaaS",
      body: "Subscriptions and software products.",
      href: "/activity/saas-apps",
    },
    {
      title: "Startups",
      body: "A clear ownership structure for a new venture.",
    },
    {
      title: "Freelancers",
      body: "A company structure when it fits your professional work.",
      href: "/activity/freelancers-consultants",
    },
    {
      title: "International expansion",
      body: "A UK entity to support growth abroad.",
    },
  ],
  audiencesNote: "Some activities need extra licences. We help identify requirements before you incorporate.",
  audiencesCta: "Find the right formation solution",
  receiveHeading: "What you receive when you form a UK company",
  receiveLead: "After Companies House accepts the filing, you receive the core documents that evidence incorporation.",
  documents: [
    {
      title: "Certificate of Incorporation",
      en: "Certificate of Incorporation",
      body: "Official proof of registration and incorporation date.",
    },
    {
      title: "Company number",
      en: "CRN",
      body: "Your unique Companies House identifier.",
    },
    {
      title: "Memorandum",
      en: "Memorandum of Association",
      body: "The founders’ agreement to form the company.",
    },
    {
      title: "Articles",
      en: "Articles of Association",
      body: "Rules for management and shareholder relations.",
    },
    {
      title: "Statement of capital",
      en: "Statement of Capital",
      body: "Share capital details at registration.",
    },
    {
      title: "Digital pack",
      en: "Digital pack",
      body: "Documents delivered electronically via ETEFORM.",
    },
    {
      title: "UTR",
      en: "UTR",
      body: "HMRC tax reference issued after incorporation.",
    },
    {
      title: "Registered office",
      en: "Registered Office",
      body: "London registered office for year one under package terms.",
    },
  ],
  receiveCta: "Start formation and receive your documents",
  requirementsHeading: "Requirements for non-resident founders",
  requirementsLead: "Foreigners can form a UK company without UK residency or travel, subject to registration and identity-verification rules.",
  requirements: [
    "Available legal company name",
    "At least one director",
    "At least one shareholder",
    "Activity and SIC codes",
    "Share allotment and ownership",
    "PSC disclosure",
    "Suitable registered office",
    "Company email for Companies House",
    "Identity verification and compliance",
  ],
  requirementsNote: "Large capital or UK employees are not usually required merely to register a private company limited by shares.",
  requirementsCta: "Check your formation requirements",
  processHeading: "How UK formation works with ETEFORM",
  processLead: "A clear path from package selection to official documents.",
  process: [
    {
      n: "01",
      title: "Choose a package",
      body: "Pick the package that fits your activity and support needs.",
    },
    {
      n: "02",
      title: "Choose a company name",
      body: "We help check availability and naming rules.",
    },
    {
      n: "03",
      title: "Prepare company details",
      body: "Activity, officers, shareholders, shares and addresses.",
    },
    {
      n: "04",
      title: "Complete identity verification",
      body: "Use the route that fits your documents and Companies House rules.",
    },
    {
      n: "05",
      title: "File at Companies House",
      body: "We submit and track the incorporation application.",
    },
    {
      n: "06",
      title: "Receive your UK company",
      body: "Certificate, company number and digital documents.",
    },
  ],
  processCta: "Start formation in six steps",
  docsHeading: "Documents needed to form a UK company",
  docsLead: "Most information can be prepared electronically.",
  idDocs: [
    "Valid passport or accepted ID",
    "Proof of personal address when required",
    "Face verification per the chosen method",
  ],
  companyData: [
    "Proposed company name",
    "Activity description",
    "Director and shareholder details",
    "Share allotment",
    "PSC details",
  ],
  chVerify: "Personal code when needed to link verified identity to company roles.",
  docsNote: "Accepted documents can vary by nationality, residence and verification method.",
  docsCta: "Ask which documents you need",
  idvHeading: "Identity verification for UK company formation",
  idvSub: "Identity Verification for Companies House",
  idvParas: [
    "Identity verification is central to UK company formation and ongoing transparency for directors and PSCs.",
    "Verification can be completed via GOV.UK or a registered ACSP. A personal code is then used to link identity to company roles.",
  ],
  idvHelpHeading: "How ETEFORM helps",
  idvHelpParas: [
    "We help you choose the right verification path for your documents, including chip passports or other available routes.",
    "As a registered ACSP, we provide identity-verification services under applicable legal requirements.",
    "Newly appointed directors must meet appointment-related verification rules. PSCs generally have a separate period to provide verification details. ETEFORM may require earlier completion under its compliance policy before filing.",
  ],
  idvCta: "Learn about identity verification",
  timingHeading: "How long does UK company formation take?",
  timingLead: "Companies House usually processes complete electronic applications within 24 hours. End-to-end timing depends on documents, verification and any further checks.",
  timingCards: [
    {
      title: "Usual electronic filing",
      body: "Usually within 24 hours of a complete Companies House submission.",
    },
    {
      title: "Same-day filing",
      body: "Available for eligible applications within same-day windows.",
    },
    {
      title: "UTR delivery",
      body: "HMRC issues the UTR after incorporation; if it does not arrive within 15 working days it can be requested through government channels.",
    },
  ],
  timingNote: "Companies House processing time is separate from ETEFORM onboarding and verification time.",
  timingCta: "Start your formation request",
  packagesHeading: "UK company formation packages",
  packagesLead: "Choose the package that fits. Prices below come from the live package catalogue, with the Companies House fee shown separately.",
  packagesCompareCta: "Compare all formation packages",
  costHeading: "How much does UK company formation cost?",
  costParas: [
    "ETEFORM formation fees start from £450, plus the £100 Companies House fee.",
    "Totals vary by package, people requiring verification and optional extras.",
  ],
  costBreakdown: [
    "Package fee (from £450)",
    "Companies House fee (£100)",
    "Identity verification charged separately: £30 per person Standard (estimated 3 working days)",
    "or £60 per person Express (target 30 minutes, subject to eligibility, document compatibility and service availability)",
    "Optional extras",
  ],
  costCta: "Estimate your formation cost",
  costSecondaryCta: "Year-one costs and renewals",
  addressHeading: "London registered office for your company",
  addressParas: [
    "Every UK company needs a suitable registered office for official correspondence.",
    "ETEFORM packages include a London registered office for year one under package terms.",
  ],
  addressCards: [
    {
      title: "Registered office",
      body: "Meet Companies House address requirements without leasing an office solely for that purpose.",
    },
    {
      title: "Official mail",
      body: "Government correspondence handled electronically under your service scope.",
    },
    {
      title: "Director privacy",
      body: "A service address can reduce publication of a residential address when included or purchased.",
    },
    {
      title: "Business addresses",
      body: "Trading correspondence and virtual-office options as needed.",
    },
  ],
  addressCta: "Explore London address services",
  bankingHeading: "Business accounts and payment solutions",
  bankingLead: "After incorporation you can explore business-account and payment options for your activity and markets.",
  bankingCards: [
    {
      title: "International accounts",
      body: "Payment and transfer solutions for UK companies.",
    },
    {
      title: "Multi-currency",
      body: "Multi-currency services subject to provider eligibility.",
    },
    {
      title: "E-commerce",
      body: "Requirements for connecting stores and payment acceptance.",
    },
    {
      title: "WorldFirst application help",
      body: "Eligible packages include help preparing a WorldFirst business-account application.",
    },
  ],
  bankingNote: "Business accounts and payment gateways are approved independently by providers — not by company registration alone.",
  bankingCta: "Explore business-account options",
  geoHeading: "Form a UK company from your country of residence",
  geoLead: "You can explore UK formation without living in the UK, with Arabic and English support.",
  geoCards: [
    {
      title: "From Saudi Arabia",
      body: "UK company formation from Saudi Arabia",
      href: "/saudi",
    },
    {
      title: "From the UAE",
      body: "UK company formation from the UAE",
      href: "/uae",
    },
    {
      title: "From Egypt",
      body: "UK company formation from Egypt",
      href: "/egypt",
    },
    {
      title: "From Kuwait",
      body: "UK company formation from Kuwait",
      href: "/kuwait",
    },
    {
      title: "From Qatar",
      body: "UK company formation from Qatar",
      href: "/qatar",
    },
    {
      title: "From Bahrain",
      body: "UK company formation from Bahrain",
      href: "/bahrain",
    },
    {
      title: "From Oman",
      body: "UK company formation from Oman",
      href: "/oman",
    },
    {
      title: "From Iraq",
      body: "UK company formation from Iraq",
      href: "/iraq",
    },
    {
      title: "From Jordan",
      body: "UK company formation from Jordan",
      href: "/jordan",
    },
    {
      title: "From Morocco",
      body: "UK company formation from Morocco",
      href: "/morocco",
    },
  ],
  geoCta: "Form your UK company from abroad",
  afterHeading: "Support after incorporation",
  afterLead: "Incorporation is the start. Ongoing legal, administrative and tax obligations keep the company in good standing.",
  afterCards: [
    {
      title: "Annual follow-up",
      body: "Help organising recurring filings and deadlines.",
      href: "/services/uk",
    },
    {
      title: "Confirmation statement",
      body: "Keep Companies House details up to date.",
      href: "/service/confirmation-statement",
    },
    {
      title: "Annual accounts",
      body: "Accounts preparation or coordination for your activity.",
      href: "/service/annual-accounts",
    },
    {
      title: "Corporation Tax",
      body: "Understand obligations and coordinate qualified support.",
      href: "/service/corporation-tax",
    },
    {
      title: "VAT registration",
      body: "For companies that must or choose to register.",
      href: "/service/vat-registration",
    },
    {
      title: "Registered office renewal",
      body: "Continue address and mail services.",
      href: "/service/registered-office",
    },
  ],
  afterCta: "Explore UK company management services",
  complianceHeading: "Annual compliance for UK companies",
  complianceLead: "UK companies file periodically with Companies House and HMRC even when managed from abroad.",
  complianceItems: [
    {
      title: "Confirmation statement",
      body: "At least once every 12 months. Current electronic government fee: £50.",
    },
    {
      title: "Annual accounts",
      body: "First private-company accounts usually within 21 months of incorporation, then on legal deadlines.",
    },
    {
      title: "Tax obligations",
      body: "Depend on activity, tax position and transactions.",
    },
    {
      title: "Registered office",
      body: "Must be maintained throughout the company’s life.",
    },
  ],
  complianceNote: "Dormant companies may still need Companies House accounts and a confirmation statement. Non-resident ownership is not an automatic tax exemption.",
  complianceCta: "View annual compliance services",
  whyHeading: "Why choose ETEFORM for UK company formation?",
  whyLead: "International formation and business-support solutions with Arabic and English service.",
  whyCards: [
    {
      title: "Registered since 2015",
      body: "ETEFORM.COM LTD, company no. 09613257 — verifiable on the official register.",
    },
    {
      title: "Bilingual support",
      body: "A team that understands Arab founders and international clients.",
    },
    {
      title: "Integrated services",
      body: "From incorporation to addresses and compliance.",
    },
    {
      title: "Clear fees",
      body: "Service fees, government fees and extras before you order.",
    },
    {
      title: "Digital journey",
      body: "Electronic ordering and document delivery.",
    },
    {
      title: "Ongoing support",
      body: "Post-formation services as your company grows.",
    },
  ],
  credentialsHeading: "Company details and regulatory credentials",
  credentials: [
    {
      label: "Companies House",
      value: "09613257",
      href: "https://find-and-update.company-information.service.gov.uk/company/09613257",
    },
    {
      label: "ACSP",
      value: "Registered authorised corporate service provider",
      href: "/acsp",
    },
    {
      label: "HMRC AML",
      value: "XTML00000224050",
      href: "https://www.gov.uk/guidance/money-laundering-regulations-supervised-business-register",
    },
  ],
  whyCta: "Form your company with ETEFORM",
  reviewsHeading: "What clients say about ETEFORM",
  reviewsCta: "Read our reviews",
  faqsHeading: "Frequently asked questions about UK company formation",
  faqs: [
    {
      q: "Can foreigners form a UK company?",
      a: "Yes. Non-UK nationals can form and fully own a UK private limited company without British citizenship or UK residency, provided Companies House registration and identity-verification requirements are met for directors and people with significant control. As a registered ACSP, ETEFORM helps overseas founders prepare and file electronically, with support in Arabic and English.",
    },
    {
      q: "Do I need to travel?",
      a: "No. In typical cases you do not need to travel to the UK to register. Formation and identity verification can be completed remotely when documents and the verification method allow, and official formation documents are delivered electronically. Exact requirements can vary by nationality and document type.",
    },
    {
      q: "How much does it cost with ETEFORM?",
      a: "Service fees start from £450, plus the £100 Companies House registration fee, so an eligible base total starts from £550. Final pricing depends on the package (Essential or Complete), identity-verification needs and optional extras. We show government fees separately from service fees before you order.",
    },
    {
      q: "How long does registration take?",
      a: "Companies House usually processes complete electronic applications within about 24 hours of filing. End-to-end timing from order to registration depends on name readiness, data completeness, documents and identity verification, and can take longer if further review or alternative documents are needed.",
    },
    {
      q: "Can one person incorporate?",
      a: "Yes. One person can be the sole director and sole shareholder of a private company limited by shares, subject to identity verification and PSC disclosure rules where they apply.",
    },
    {
      q: "Do I need a British partner?",
      a: "No. A British partner or shareholder is not required. A non-resident founder can own 100% of a private limited company while meeting disclosure and verification rules.",
    },
    {
      q: "Do I need large capital?",
      a: "There is no large legal minimum share capital for a private company limited by shares. Many founders start with a low nominal share value, then adjust structure later for banking or marketplace requirements.",
    },
    {
      q: "Do I need a UK address?",
      a: "Yes. Every UK company must have a registered office in the United Kingdom. ETEFORM packages include a London registered office under package terms. It is an official address for the register and formal correspondence, not necessarily your day-to-day trading premises.",
    },
    {
      q: "What is Companies House?",
      a: "Companies House is the official UK company register. New companies are incorporated there, public company details are updated there, and periodic filings such as the confirmation statement and accounts are submitted there. Your company number (CRN) is issued after the incorporation filing is accepted.",
    },
    {
      q: "CRN vs UTR?",
      a: "CRN is the Companies House company registration number shown on official documents and the public register. UTR is the unique taxpayer reference issued by HMRC for tax. Both matter after formation, but they come from different authorities for different purposes.",
    },
    {
      q: "What is a PSC?",
      a: "A PSC is a person with significant control — for example someone who owns more than 25% of shares or voting rights, or otherwise exercises significant control over the company. PSC details must be disclosed under Companies House rules and often tie into identity-verification requirements.",
    },
    {
      q: "Is identity verification mandatory?",
      a: "Yes for directors and people with significant control under the rules and timelines that apply to their roles. As an ACSP, ETEFORM helps with the appropriate verification path, including chip and non-chip passport options where available and compliant.",
    },
    {
      q: "Non-chip passport?",
      a: "Alternative verification routes may be available depending on the document and compliance requirements.",
    },
    {
      q: "Reuse a personal code?",
      a: "Yes when still valid; you do not need to re-verify solely to form another company.",
    },
    {
      q: "Suitable for e-commerce?",
      a: "Yes for lawful activities, subject to tax and payment-provider rules.",
    },
    {
      q: "Bank account before incorporation?",
      a: "Not required. Business accounts can be explored after registration.",
    },
    {
      q: "Account while living abroad?",
      a: "Some providers consider non-resident-managed companies; approval is independent.",
    },
    {
      q: "Same-day incorporation?",
      a: "An eligible same-day path may be available within filing windows. Ask us about availability and cost.",
    },
    {
      q: "Tax-free if non-resident?",
      a: "No. Owner non-residence is not an automatic company tax exemption.",
    },
    {
      q: "Does incorporation give residency?",
      a: "No. Immigration routes are separate.",
    },
    {
      q: "Manage from my country?",
      a: "Yes, subject to compliance and tax rules.",
    },
    {
      q: "Dormant company filings?",
      a: "Dormant companies may still need Companies House accounts and a confirmation statement.",
    },
    {
      q: "How do I start?",
      a: "Choose a package, share your project and proposed name, then complete documents so we can prepare the filing.",
    },
  ],
  finalHeading: "International business starts with a UK company",
  finalParas: [
    "Whether you are launching a new project, running an online store or expanding internationally, ETEFORM helps you take the first step.",
    "Choose the right package and work with our team in Arabic or English.",
  ],
  finalPrimary: "Start your company formation",
  finalPackages: "Compare formation packages",
  finalConsult: "Book a free consultation",
  finalEmail: "start@eteform.com",
  sourcesHeading: "Registration information and official sources",
  sources: [
    {
      label: "UK company formation guidance",
      href: "https://www.gov.uk/limited-company-formation",
    },
    {
      label: "Register your company",
      href: "https://www.gov.uk/limited-company-formation/register-your-company",
    },
    {
      label: "Companies House fees",
      href: "https://www.gov.uk/government/publications/companies-house-fees/companies-house-fees",
    },
    {
      label: "Identity verification",
      href: "https://www.gov.uk/guidance/verifying-your-identity-for-companies-house",
    },
    {
      label: "Company register",
      href: "https://find-and-update.company-information.service.gov.uk/",
    },
    {
      label: "Confirmation statement",
      href: "https://www.gov.uk/running-a-limited-company/confirmation-statement",
    },
    {
      label: "Annual accounts",
      href: "https://www.gov.uk/prepare-file-annual-accounts-for-limited-company",
    },
  ],
  legalNotice: "Company registration and identity verification remain subject to applicable legal and regulatory requirements. Business accounts and payment services are approved independently by their providers. Incorporating a company does not automatically grant the right to live or work in the United Kingdom.",
  reviewedLabel: "Content last reviewed",
  waMessage: "Hello ETEFORM — I want UK company formation for non-residents.",
  stickyStart: "Start formation",
  stickyWa: "WhatsApp",
};

export function getUkCompanyFormationLanding(locale: SiteLocale = "ar"): UkLandingContent {
  return locale === "en" ? CONTENT_EN : CONTENT_AR;
}
