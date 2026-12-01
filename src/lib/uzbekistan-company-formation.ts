import type { SiteLocale } from "@/lib/locale";
import { UZBEKISTAN_COMPANY_FORMATION_PATH } from "@/lib/company-formation-nav";

export { UZBEKISTAN_COMPANY_FORMATION_PATH };

/** Last editorial review of public Uzbekistan landing facts (ISO date). */
export const UZBEKISTAN_LAST_REVIEWED = "2026-12-01";

export type UzCard = { title: string; body: string };
export type UzFaq = { q: string; a: string };
export type UzStep = { n: string; title: string; body: string };
export type UzPackage = {
  id: "business-setup" | "founder-it-visa" | "family-relocation";
  title: string;
  nameEn: string;
  summary: string;
  includes: string[];
  cta: string;
};
export type UzPathway = {
  id: string;
  title: string;
  body: string;
  note?: string;
  cta: string;
  href: string;
};

export type UzbekistanContent = {
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  kicker: string;
  h1: string;
  subtitle: string;
  lead: string;
  highlights: string[];
  ctaPrimary: string;
  ctaSecondary: string;
  trustLine: string;
  introHeading: string;
  introParas: string[];
  introCta: string;
  benefitsHeading: string;
  benefitsLead: string;
  benefits: UzCard[];
  benefitsCta: string;
  parkHeading: string;
  parkParas: string[];
  parkBenefitsHeading: string;
  parkBenefits: string[];
  parkSupport: string;
  parkCta: string;
  visaHeading: string;
  visaAnswer: string;
  visaParas: string[];
  visaPerksHeading: string;
  visaPerks: string[];
  visaSupport: string;
  visaCta: string;
  pathwaysHeading: string;
  pathways: UzPathway[];
  activitiesHeading: string;
  activitiesLead: string;
  activities: UzCard[];
  activitiesSupport: string;
  activitiesCta: string;
  servicesHeading: string;
  servicesLead: string;
  services: UzCard[];
  servicesCta: string;
  processHeading: string;
  processLead: string;
  process: UzStep[];
  processCta: string;
  docsHeading: string;
  docsLead: string;
  docs: string[];
  docsNote: string;
  docsCta: string;
  taxHeading: string;
  taxParas: string[];
  taxCta: string;
  familyHeading: string;
  familyParas: string[];
  familyCards: UzCard[];
  familyCta: string;
  packagesHeading: string;
  packagesLead: string;
  packages: UzPackage[];
  costHeading: string;
  costParas: string[];
  costCta: string;
  whyHeading: string;
  whyLead: string;
  whyItems: UzCard[];
  whyCta: string;
  faqsHeading: string;
  faqs: UzFaq[];
  finalHeading: string;
  finalParas: string[];
  finalPrimary: string;
  finalWhatsApp: string;
  finalQuote: string;
  finalTrust: string[];
  formHeading: string;
  formLead: string;
  formSubmit: string;
  formSuccessTitle: string;
  formSuccessBody: string;
  sourcesHeading: string;
  sources: { label: string; href: string }[];
  legalNotice: string;
  reviewedLabel: string;
  waMessage: string;
  breadcrumbFormation: string;
  breadcrumbUz: string;
};

const CONTENT_AR: UzbekistanContent = {
  seoTitle: "تأسيس شركة في أوزبكستان وتأشيرة IT لمدة 3 سنوات | ETEFORM",
  seoDescription:
    "اكتشف خطوات تأسيس شركة في أوزبكستان، وعضوية IT Park، وتأشيرة IT للمؤسسين والمستثمرين لمدة تصل إلى 3 سنوات. احصل على استشارة مجانية من ETEFORM.",
  keywords: [
    "تأسيس شركة في أوزبكستان",
    "تأسيس الشركات في أوزبكستان",
    "فتح شركة في أوزبكستان",
    "تأسيس شركة في أوزبكستان للأجانب",
    "تأسيس شركة في أوزبكستان للعرب",
    "الإقامة في أوزبكستان",
    "تأشيرة IT أوزبكستان",
    "IT Park أوزبكستان",
    "تكلفة تأسيس شركة في أوزبكستان",
    "تأسيس شركة تكنولوجيا في أوزبكستان",
  ],
  kicker: "أوزبكستان | تأسيس الشركات | IT Visa",
  h1: "تأسيس شركة في أوزبكستان والإقامة لمدة تصل إلى 3 سنوات",
  subtitle:
    "ابدأ أعمالك في واحدة من الوجهات الصاعدة للاستثمار والتكنولوجيا في آسيا الوسطى، واستكشف فرص تأسيس الشركات والحصول على تأشيرة IT Visa للمؤسسين والمستثمرين والمتخصصين في تقنية المعلومات.",
  lead:
    "مع ETEFORM، يمكنك التخطيط لتأسيس شركتك في أوزبكستان، والتعرف على فرص الانضمام إلى IT Park Uzbekistan، واختيار المسار المناسب لتوسيع أعمالك أو الانتقال إلى سوق جديد. نساعدك على فهم المتطلبات القانونية والتجارية، ودراسة أهلية نشاطك، والتخطيط لإجراءات التأسيس والتأشيرة من خلال نقطة تواصل واحدة وباللغة العربية أو الإنجليزية.",
  highlights: [
    "تأشيرة متعددة الدخول لمدة تصل إلى 3 سنوات",
    "إمكانية التملك الأجنبي الكامل للشركة",
    "فرص الانضمام إلى IT Park Uzbekistan",
    "خيارات انتقال أفراد الأسرة",
    "حوافز ضريبية للشركات المؤهلة",
    "استشارات تأسيس باللغة العربية",
  ],
  ctaPrimary: "ابدأ تأسيس شركتك",
  ctaSecondary: "احصل على استشارة مجانية",
  trustLine:
    "استشارات أعمال دولية | دعم باللغة العربية والإنجليزية | حلول تأسيس تناسب نشاطك",
  introHeading: "بوابتك لتأسيس الأعمال والاستثمار في أوزبكستان",
  introParas: [
    "أصبحت أوزبكستان وجهة متنامية للشركات الدولية ورواد الأعمال الباحثين عن بيئة أعمال جديدة تجمع بين تكاليف التشغيل التنافسية، وفرص الاستثمار، وتطور البنية التحتية الرقمية.",
    "وتعمل الحكومة الأوزبكية على جذب الشركات الأجنبية، خصوصاً في مجالات البرمجيات، والذكاء الاصطناعي، والخدمات التقنية، وتعهيد الأعمال، من خلال منظومة IT Park Uzbekistan والبرامج المرتبطة بها.",
    "سواء كنت تخطط لإطلاق مشروع تقني جديد، أو تأسيس فرع لشركتك الحالية، أو توسيع نشاطك في الأسواق الدولية، فإن أوزبكستان تستحق الدراسة كوجهة لتأسيس الأعمال والانتقال المهني.",
    "تساعدك ETEFORM على تقييم هذه الفرصة وفق طبيعة نشاطك وأهدافك الاستثمارية ومتطلباتك الشخصية والعائلية.",
  ],
  introCta: "اكتشف فرص تأسيس شركتك في أوزبكستان",
  benefitsHeading: "لماذا تختار أوزبكستان لتأسيس شركتك؟",
  benefitsLead:
    "توفر أوزبكستان مجموعة من المزايا التي تجعلها خياراً جذاباً لرواد الأعمال والشركات التقنية الراغبة في التوسع الدولي.",
  benefits: [
    {
      title: "ملكية أجنبية تصل إلى 100%",
      body: "يمكن للمستثمرين الأجانب تأسيس شركات مملوكة لهم بالكامل ضمن الأشكال القانونية والأنشطة التي تسمح بذلك، دون الحاجة بالضرورة إلى شريك محلي.",
    },
    {
      title: "فرص الإقامة طويلة الأجل",
      body: "توفر تأشيرة IT Visa للمؤسسين والمستثمرين والمتخصصين المؤهلين إمكانية الإقامة في أوزبكستان لمدة تصل إلى ثلاث سنوات.",
    },
    {
      title: "حوافز ضريبية للشركات التقنية",
      body: "تستفيد بعض الشركات المقبولة في IT Park من حوافز ضريبية وتنظيمية وفق نشاطها وإيراداتها ومدى استيفائها للشروط السارية.",
    },
    {
      title: "تكاليف تشغيل تنافسية",
      body: "تتيح أوزبكستان للشركات دراسة خيارات مناسبة للمكاتب والتوظيف والخدمات التشغيلية مقارنة بالعديد من الأسواق الدولية.",
    },
    {
      title: "موقع استراتيجي في آسيا الوسطى",
      body: "تمثل أوزبكستان نقطة انطلاق للشركات التي تستهدف أسواق آسيا الوسطى وتقديم الخدمات للعملاء الدوليين.",
    },
    {
      title: "بيئة داعمة للشركات التقنية",
      body: "توفر منظومة IT Park برامج ومبادرات لدعم الشركات الناشئة وتطوير المنتجات الرقمية وتصدير الخدمات التقنية.",
    },
    {
      title: "فرص العمل والإقامة مع العائلة",
      body: "يمكن لحاملي تأشيرة IT المؤهلين استكشاف خيارات انتقال أفراد الأسرة والاستقرار أثناء إدارة أعمالهم في أوزبكستان.",
    },
    {
      title: "فرص استثمار وتملك العقارات",
      body: "يتيح برنامج IT Visa لحامليه مزايا مرتبطة بتملك العقارات في أوزبكستان، وفق القواعد القانونية المنظمة لذلك.",
    },
  ],
  benefitsCta: "تحدث مع مستشار تأسيس الشركات",
  parkHeading: "ما هو IT Park Uzbekistan؟",
  parkParas: [
    "IT Park Uzbekistan منظومة وطنية مدعومة من الحكومة الأوزبكية، تهدف إلى تطوير قطاع التكنولوجيا والخدمات الرقمية وجذب الشركات والاستثمارات الأجنبية.",
    "يوفر البرنامج للشركات المقبولة فرصاً للاستفادة من بيئة أعمال متخصصة، وحوافز ضريبية وفق شروط الأهلية، وبرامج دعم تساعد الشركات التقنية على النمو والتوسع وتصدير خدماتها.",
    "يمكن للشركات المحلية والأجنبية التي تستوفي متطلبات البرنامج التقدم للحصول على عضوية IT Park.",
  ],
  parkBenefitsHeading: "ماذا تستفيد شركتك من عضوية IT Park؟",
  parkBenefits: [
    "الاستفادة من الحوافز المتاحة للأنشطة المؤهلة",
    "الوصول إلى منظومة أعمال تقنية متخصصة",
    "فرص تطوير الأعمال والتوسع الدولي",
    "برامج دعم الشركات والتصدير عند الأهلية",
    "إمكانية التقدم لتأشيرة IT للمؤسسين والمستثمرين والمتخصصين المؤهلين",
    "الوصول إلى المواهب التقنية والخدمات التشغيلية المحلية",
  ],
  parkSupport:
    "تختلف مزايا IT Park حسب طبيعة النشاط التجاري وحجم الإيرادات ونسبة الصادرات ومتطلبات البرنامج. لذلك تبدأ دراسة تأسيس شركتك بتحديد النشاط المناسب وفهم الشروط المرتبطة به.",
  parkCta: "تحقق من أهلية شركتك للانضمام إلى IT Park",
  visaHeading: "تأشيرة أوزبكستان IT Visa لمدة تصل إلى 3 سنوات",
  visaAnswer:
    "تأشيرة IT في أوزبكستان هي تأشيرة متعددة الدخول تصل مدتها إلى ثلاث سنوات، وتستهدف مؤسسي شركات IT Park والمستثمرين والمتخصصين المؤهلين في تقنية المعلومات.",
  visaParas: [
    "إذا كنت تبحث عن فرصة للإقامة في أوزبكستان من خلال تأسيس مشروع تقني أو الاستثمار أو العمل في مجال تكنولوجيا المعلومات، فقد تكون تأشيرة IT Visa إحدى الخيارات المناسبة لك.",
    "IT Visa تأشيرة متعددة الدخول تستهدف المؤسسين والمستثمرين والمتخصصين المؤهلين، وتتيح لحامليها الإقامة والعمل في أوزبكستان لمدة تصل إلى ثلاث سنوات دون الحاجة إلى تصريح عمل منفصل، ضمن نطاق وشروط البرنامج.",
  ],
  visaPerksHeading: "مزايا تأشيرة IT Visa",
  visaPerks: [
    "مدة تصل إلى ثلاث سنوات",
    "إمكانية الدخول والخروج المتعدد",
    "إمكانية العمل وفق شروط التأشيرة",
    "فرص انتقال أفراد الأسرة بتأشيرات مناسبة",
    "إمكانية الاستفادة من بعض الخدمات الاجتماعية والتعليمية والصحية وفق القواعد السارية",
    "مزايا متعلقة بتملك العقارات",
    "إمكانية التجديد عند استمرار استيفاء المتطلبات",
  ],
  visaSupport:
    "سواء كان هدفك تطوير شركتك التقنية، أو الانتقال إلى أوزبكستان لإدارة أعمالك، أو الاستثمار في قطاع التكنولوجيا، فإن اختيار فئة التأشيرة الصحيحة يعد خطوة أساسية قبل بدء الإجراءات.",
  visaCta: "اكتشف مسار تأشيرة IT المناسب لك",
  pathwaysHeading: "كيف تحصل على الإقامة في أوزبكستان من خلال IT Visa؟",
  pathways: [
    {
      id: "founder",
      title: "تأسيس شركة تكنولوجيا في أوزبكستان",
      body: "هذا المسار مخصص لمؤسسي الشركات المسجلة والمقبولة ضمن IT Park Uzbekistan. يمكن لرواد الأعمال الأجانب دراسة تأسيس شركة تقنية، والتقدم للحصول على عضوية IT Park، ثم طلب تأشيرة IT وفق شروط البرنامج. ولا تذكر الشروط المنشورة لفئة المؤسسين حداً أدنى للاستثمار بقيمة 10,000 دولار مماثلاً للحد المطلوب في فئة المستثمرين.",
      note: "قد يكون هذا المسار مناسباً لأصحاب شركات البرمجيات والمشروعات التقنية والمنتجات الرقمية والشركات الناشئة.",
      cta: "استكشف مسار تأسيس الشركة",
      href: "#uz-eligibility",
    },
    {
      id: "investor",
      title: "الاستثمار في شركة تكنولوجيا",
      body: "يمكن للمستثمرين الأجانب التقدم ضمن مسار الاستثمار في قطاع تكنولوجيا المعلومات عند تقديم تمويل مؤهل لا يقل عن ما يعادل 10,000 دولار أمريكي، بموجب اتفاقية استثمار تستوفي متطلبات البرنامج.",
      note: "مناسب للمستثمرين الراغبين في دعم شركات التكنولوجيا أو المشاركة في تطوير مشروعات تقنية داخل أوزبكستان.",
      cta: "استكشف فرص الاستثمار",
      href: "#uz-eligibility",
    },
    {
      id: "professional",
      title: "متخصصو تكنولوجيا المعلومات",
      body: "يمكن للمتخصصين المؤهلين دراسة التقدم للحصول على IT Visa عند العمل لدى كيان محلي مناسب وإثبات دخل من أنشطة تقنية لا يقل عن ما يعادل 30,000 دولار أمريكي خلال الاثني عشر شهراً السابقة للتقديم.",
      note: "يشمل ذلك، عند استيفاء الشروط، المتخصصين في تطوير البرمجيات والهندسة التقنية وتكنولوجيا المعلومات والمجالات ذات الصلة.",
      cta: "تحقق من أهليتك كمتخصص تقني",
      href: "#uz-eligibility",
    },
  ],
  activitiesHeading: "ما الشركات والأنشطة المناسبة للتأسيس في أوزبكستان؟",
  activitiesLead:
    "تتمتع أوزبكستان بمنظومة متنامية من شركات التكنولوجيا والخدمات الرقمية. وقد تكون الأنشطة التالية مناسبة لدراسة تأسيس شركة والانضمام إلى IT Park وفق التصنيف الرسمي للنشاط.",
  activities: [
    {
      title: "شركات تطوير البرمجيات",
      body: "تطوير التطبيقات والبرمجيات والأنظمة المخصصة للشركات والعملاء الدوليين.",
    },
    {
      title: "شركات الذكاء الاصطناعي",
      body: "تطوير حلول الذكاء الاصطناعي، وتحليل البيانات، والأتمتة، والمنتجات التقنية.",
    },
    {
      title: "شركات SaaS",
      body: "تطوير وتشغيل المنتجات البرمجية التي تقدم خدماتها عبر الإنترنت بنظام الاشتراك.",
    },
    {
      title: "تطوير المواقع والتطبيقات",
      body: "تصميم وتطوير المنصات الإلكترونية وتطبيقات الهواتف الذكية والحلول الرقمية.",
    },
    {
      title: "استشارات تكنولوجيا المعلومات",
      body: "تقديم الخدمات الاستشارية والتقنية وإدارة الأنظمة والبنية التحتية الرقمية.",
    },
    {
      title: "الأمن السيبراني والحوسبة السحابية",
      body: "تطوير وتقديم الحلول التقنية المتعلقة بحماية المعلومات وإدارة البيئات السحابية.",
    },
    {
      title: "تعهيد الخدمات التقنية",
      body: "تقديم خدمات البرمجة والدعم الفني وإدارة الأنظمة لصالح الشركات الدولية.",
    },
    {
      title: "تعهيد عمليات الأعمال BPO",
      body: "تقديم خدمات الأعمال المؤهلة للأسواق الدولية وفق شروط العضوية والتصدير.",
    },
    {
      title: "تطوير الألعاب الإلكترونية",
      body: "تطوير ألعاب الكمبيوتر والهواتف المحمولة والمنتجات التفاعلية.",
    },
    {
      title: "التكنولوجيا التعليمية EdTech",
      body: "تطوير المنصات والبرمجيات والحلول التقنية الموجهة للتعليم والتدريب.",
    },
  ],
  activitiesSupport:
    "إذا لم تجد نشاطك ضمن هذه المجالات، يمكنك إرسال تفاصيل مشروعك لدراسة إمكانية تأسيسه واختيار الشكل القانوني والبرنامج المناسب.",
  activitiesCta: "تحقق من أهلية نشاطك التجاري",
  servicesHeading: "حلول تأسيس الشركات والإقامة في أوزبكستان مع ETEFORM",
  servicesLead:
    "نعمل على تسهيل التخطيط لدخول الأسواق الدولية من خلال حلول استشارية وتنسيق إجراءات تأسيس الشركات وإدارة الأعمال. يمكنك مناقشة احتياجات مشروعك معنا، بداية من اختيار النشاط والشكل القانوني، وصولاً إلى التخطيط لعضوية IT Park والتأشيرة والخدمات التشغيلية.",
  services: [
    {
      title: "تأسيس الشركات في أوزبكستان",
      body: "مساعدتك في اختيار الهيكل القانوني المناسب، وفهم متطلبات التسجيل، وتجهيز ملف تأسيس الشركة.",
    },
    {
      title: "عضوية IT Park Uzbekistan",
      body: "دراسة نشاطك ومتطلبات العضوية والمساعدة في إعداد ملف الشركة وخطة أعمالها.",
    },
    {
      title: "تأشيرة IT للمؤسسين والمستثمرين",
      body: "تقييم المسار المناسب ومساعدتك في فهم المستندات والمتطلبات المرتبطة بطلب التأشيرة.",
    },
    {
      title: "إعداد خطة العمل",
      body: "مساندة إعداد خطة أعمال توضح طبيعة المشروع والخدمات والأسواق المستهدفة والنمو المتوقع.",
    },
    {
      title: "العنوان التجاري والمكتب",
      body: "دراسة خيارات العنوان المسجل والمكاتب والمساحات التشغيلية المناسبة لطبيعة الشركة.",
    },
    {
      title: "الحسابات البنكية للشركات",
      body: "المساعدة في تجهيز ملف طلب الحساب البنكي وفهم متطلبات البنوك والمؤسسات المالية.",
    },
    {
      title: "المحاسبة والامتثال الضريبي",
      body: "تنسيق احتياجات الشركة المحاسبية والضريبية والإدارية من خلال مقدمي الخدمات المؤهلين حسب نطاق الاتفاق.",
    },
    {
      title: "انتقال المؤسس وأفراد الأسرة",
      body: "مناقشة خيارات التأشيرات والإقامة والسكن والاحتياجات المرتبطة بالانتقال إلى أوزبكستان.",
    },
  ],
  servicesCta: "اطلب خطة تأسيس مصممة خصيصاً لشركتك",
  processHeading: "خطوات تأسيس شركة في أوزبكستان والحصول على IT Visa",
  processLead:
    "نساعدك على فهم مراحل تأسيس شركتك من خلال مسار واضح يبدأ بالتقييم وينتهي بالتخطيط لتشغيل أعمالك.",
  process: [
    {
      n: "01",
      title: "الاستشارة وتحديد أهدافك",
      body: "نتعرف على نشاطك التجاري وأهدافك الاستثمارية ومتطلبات الإقامة والتوسع الدولي.",
    },
    {
      n: "02",
      title: "اختيار النشاط وتجهيز المستندات",
      body: "تحديد الشكل القانوني المناسب ومتطلبات التسجيل وتجهيز المعلومات والمستندات الأساسية.",
    },
    {
      n: "03",
      title: "تسجيل الشركة",
      body: "تنسيق إجراءات تسجيل الكيان القانوني في أوزبكستان وفق نطاق الخدمة المتفق عليه.",
    },
    {
      n: "04",
      title: "التقدم لعضوية IT Park",
      body: "إعداد ملف النشاط التجاري وخطة العمل للتقدم إلى البرنامج عندما تكون الشركة مؤهلة.",
    },
    {
      n: "05",
      title: "طلب تأشيرة IT",
      body: "تجهيز متطلبات مسار التأشيرة المناسب للمؤسس أو المستثمر أو المتخصص المؤهل.",
    },
    {
      n: "06",
      title: "بدء تشغيل أعمالك",
      body: "دراسة احتياجات الحساب البنكي والمكتب والمحاسبة والموظفين وانتقال أفراد الأسرة.",
    },
  ],
  processCta: "ابدأ الخطوة الأولى اليوم",
  docsHeading: "المستندات المطلوبة لتأسيس شركة في أوزبكستان",
  docsLead:
    "تختلف المستندات المطلوبة حسب جنسية المؤسس، والشكل القانوني للشركة، وطبيعة النشاط، ومسار التأشيرة المختار. وتشمل المستندات والمعلومات الأساسية التي قد تحتاج إليها:",
  docs: [
    "جواز سفر ساري المفعول",
    "بيانات المؤسسين والمساهمين والمديرين",
    "اسم الشركة المقترح",
    "وصف النشاط التجاري",
    "هيكل الملكية ونسب المساهمات",
    "خطة عمل عند طلب عضوية IT Park",
    "مستندات الشركة الأم عند تأسيس شركة تابعة",
    "إثبات التمويل عند التقديم ضمن فئة المستثمرين",
    "إثبات الخبرة والدخل عند التقديم ضمن فئة المتخصصين",
    "مستندات أفراد الأسرة عند طلب التأشيرات العائلية",
  ],
  docsNote:
    "قد تتطلب بعض المستندات ترجمة معتمدة أو تصديقاً رسمياً أو إجراءات إضافية بحسب بلد الإصدار.",
  docsCta: "احصل على قائمة المستندات المناسبة لحالتك",
  taxHeading: "الضرائب والحوافز الاستثمارية في أوزبكستان",
  taxParas: [
    "تعد الحوافز المرتبطة بمنظومة IT Park أحد العوامل التي تدفع الشركات التقنية الدولية لدراسة تأسيس أعمالها في أوزبكستان.",
    "قد تستفيد الشركات المؤهلة من إعفاءات أو تخفيضات ضريبية وبرامج دعم مرتبطة بطبيعة النشاط والتصدير ومتطلبات العضوية. النظام الضريبي المطبق على الشركات العادية يختلف عن النظام المتاح لشركات IT Park المؤهلة.",
    "وفقاً للمنشورات الرسمية حول تمديد الحوافز لمصدّري تقنية المعلومات، تتجه الامتيازات تدريجياً نحو الشركات ذات نسبة تصدير مرتفعة من الإيرادات، مع استمرار مراجعة الشروط حتى آفاق زمنية طويلة الأمد. لذلك لا تُعلن حوافز موحّدة لكل الشركات دون تحقق من الأهلية.",
    "تساعدك ETEFORM على فهم الخيارات المتاحة وتحديد الاحتياجات المحاسبية والضريبية قبل اختيار هيكل شركتك.",
  ],
  taxCta: "استفسر عن الحوافز الضريبية المتاحة لشركتك",
  familyHeading: "الانتقال والإقامة في أوزبكستان مع العائلة",
  familyParas: [
    "لا يقتصر التخطيط للانتقال إلى أوزبكستان على تسجيل الشركة أو الحصول على التأشيرة، بل يشمل أيضاً احتياجات الأسرة والسكن والتعليم والخدمات اليومية.",
    "يتيح برنامج IT Visa لحامليه دراسة خيارات التأشيرات المتاحة لأفراد الأسرة، بما يشمل الزوج أو الزوجة والأطفال والوالدين ضمن الشروط المعمول بها.",
    "إذا كنت تخطط للانتقال مع عائلتك، يمكنك مناقشة احتياجاتك معنا ودراسة الخيارات المناسبة للإقامة والتأشيرات والسكن وإدارة أعمالك من أوزبكستان.",
  ],
  familyCards: [
    {
      title: "خيارات التأشيرات العائلية",
      body: "دراسة متطلبات تأشيرات الأسرة وفق حالة كل فرد ومدة الإقامة المتاحة.",
    },
    {
      title: "السكن وتملك العقارات",
      body: "مناقشة احتياجات السكن وخيارات التملك المرتبطة بحاملي IT Visa وفق القانون.",
    },
    {
      title: "التعليم والخدمات الصحية",
      body: "الاطلاع على إمكانية الاستفادة من الخدمات التعليمية والصحية وفق القواعد السارية.",
    },
    {
      title: "إدارة الأعمال والاستقرار العائلي",
      body: "التوفيق بين تشغيل الشركة ومتطلبات الاستقرار اليومي للأسرة في طشقند وخارجها.",
    },
  ],
  familyCta: "خطط لانتقالك إلى أوزبكستان مع عائلتك",
  packagesHeading: "اختر حل تأسيس الأعمال المناسب لأهدافك",
  packagesLead:
    "سواء كنت ترغب في تأسيس شركة جديدة، أو الانتقال إلى أوزبكستان لإدارة مشروعك، أو التخطيط لإقامة عائلتك، يمكنك طلب عرض مخصص يتناسب مع احتياجاتك.",
  packages: [
    {
      id: "business-setup",
      title: "باقة تأسيس الأعمال",
      nameEn: "Uzbekistan Business Setup",
      summary:
        "مناسبة لرواد الأعمال والشركات الراغبة في تأسيس كيان تجاري في أوزبكستان.",
      includes: [
        "استشارة تأسيس الأعمال",
        "تقييم النشاط التجاري",
        "دراسة الهيكل القانوني",
        "تجهيز متطلبات التسجيل",
        "تنسيق إجراءات التأسيس",
        "دراسة احتياجات العنوان التجاري",
      ],
      cta: "اطلب عرض سعر",
    },
    {
      id: "founder-it-visa",
      title: "باقة المؤسس وتأشيرة IT",
      nameEn: "Uzbekistan Founder & IT Visa",
      summary:
        "مناسبة لأصحاب المشروعات التقنية الذين يرغبون في تأسيس شركة ودراسة فرص الإقامة من خلال برنامج IT Visa.",
      includes: [
        "خدمات تأسيس الأعمال",
        "دراسة أهلية IT Park",
        "دعم إعداد خطة العمل",
        "تنسيق طلب العضوية",
        "تقييم متطلبات تأشيرة المؤسس",
        "المساعدة في تجهيز ملف التأشيرة",
      ],
      cta: "ابدأ تقييم الأهلية",
    },
    {
      id: "family-relocation",
      title: "باقة تأسيس الأعمال والانتقال العائلي",
      nameEn: "Uzbekistan Business & Family Relocation",
      summary:
        "مناسبة لرواد الأعمال الراغبين في التخطيط لتأسيس شركتهم والانتقال إلى أوزبكستان مع أفراد الأسرة.",
      includes: [
        "دراسة تأسيس الشركة",
        "تقييم عضوية IT Park",
        "التخطيط لتأشيرة IT",
        "دراسة خيارات التأشيرات العائلية",
        "دراسة احتياجات السكن والمكتب",
        "التخطيط للخدمات التشغيلية والمحاسبية",
      ],
      cta: "احصل على عرض مخصص",
    },
  ],
  costHeading: "كم تكلفة تأسيس شركة في أوزبكستان والحصول على الإقامة؟",
  costParas: [
    "تختلف تكلفة تأسيس شركة في أوزبكستان حسب نوع النشاط، وعدد المؤسسين، والشكل القانوني، ومتطلبات العنوان التجاري، وعضوية IT Park، والتأشيرات المطلوبة.",
    "قد تشمل التكلفة رسوم تسجيل الشركة، وتجهيز المستندات، والترجمة والتصديق، والخدمات المهنية، ورسوم التأشيرات، والمصاريف التشغيلية السنوية.",
    "توفر لك ETEFORM إمكانية طلب عرض مخصص بناءً على طبيعة مشروعك واحتياجاتك، حتى تتمكن من تقييم الميزانية المطلوبة قبل بدء الإجراءات.",
  ],
  costCta: "احصل على تكلفة تأسيس شركتك",
  whyHeading: "لماذا تختار ETEFORM لتأسيس شركتك دولياً؟",
  whyLead:
    "اختيار مستشار أعمال يفهم متطلبات الأسواق الدولية يساعدك على اتخاذ قرارات أفضل عند تأسيس شركتك في دولة جديدة. تقدم ETEFORM حلولاً واستشارات لتأسيس الأعمال الدولية من خلال حضورها المؤسسي في المملكة المتحدة والإمارات العربية المتحدة.",
  whyItems: [
    {
      title: "خبرة في تأسيس الأعمال الدولية",
      body: "نفهم احتياجات رواد الأعمال والمستثمرين الراغبين في دخول أسواق جديدة وتطوير أعمالهم خارج بلدانهم.",
    },
    {
      title: "دعم باللغة العربية والإنجليزية",
      body: "تواصل واضح ومباشر لمساعدتك على فهم الإجراءات والمتطلبات والخيارات المتاحة.",
    },
    {
      title: "حلول تناسب طبيعة مشروعك",
      body: "نساعدك على دراسة الهيكل القانوني والخدمات المناسبة لأهدافك بدلاً من تقديم حل واحد لجميع العملاء.",
    },
    {
      title: "شفافية في التكاليف",
      body: "نوضح نطاق الخدمات والتكاليف والمتطلبات ضمن العرض المقدم لك قبل بدء الإجراءات.",
    },
    {
      title: "نقطة تواصل واحدة",
      body: "نسهّل عليك تنسيق احتياجات تأسيس الشركة والاستشارات والخدمات المرتبطة بتطوير أعمالك الدولية.",
    },
    {
      title: "دعم الأعمال بعد التأسيس",
      body: "ندرس احتياجات شركتك المستمرة في الإدارة والمحاسبة والامتثال والتوسع الدولي.",
    },
  ],
  whyCta: "تحدث مع فريق ETEFORM",
  faqsHeading: "الأسئلة الشائعة حول تأسيس الشركات والإقامة في أوزبكستان",
  faqs: [
    {
      q: "هل يمكن للأجانب تأسيس شركة في أوزبكستان؟",
      a: "نعم، يمكن للأجانب تأسيس شركات في أوزبكستان، بما في ذلك الشركات ذات المسؤولية المحدودة، وفق القواعد المنظمة للشكل القانوني والنشاط التجاري.",
    },
    {
      q: "هل يمكن تأسيس شركة في أوزبكستان بملكية أجنبية كاملة؟",
      a: "نعم، تسمح العديد من الأنشطة والأشكال القانونية بتملك الأجانب للشركات بنسبة تصل إلى 100%، مع مراعاة أي قيود خاصة بالنشاط.",
    },
    {
      q: "هل يمكن الحصول على إقامة في أوزبكستان عن طريق تأسيس شركة؟",
      a: "يمكن لمؤسسي الشركات المقبولة في IT Park Uzbekistan التقدم للحصول على IT Visa عند استيفاء شروط البرنامج. ولا يمنح تسجيل الشركة وحده حق الإقامة تلقائياً.",
    },
    {
      q: "ما مدة تأشيرة IT Visa في أوزبكستان؟",
      a: "تصل مدة التأشيرة إلى ثلاث سنوات، وهي تأشيرة متعددة الدخول للمؤهلين ضمن فئات المؤسسين والمستثمرين والمتخصصين.",
    },
    {
      q: "هل يجب استثمار 10,000 دولار للحصول على IT Visa؟",
      a: "يشترط مسار المستثمرين تقديم تمويل مؤهل لا يقل عن 10,000 دولار أمريكي أو ما يعادله. أما فئة مؤسسي شركات IT Park، فلها متطلبات مستقلة ولا تتضمن الشروط المنشورة نفس الحد الاستثماري صراحةً.",
    },
    {
      q: "هل يمكن تأسيس شركة في أوزبكستان عن بعد؟",
      a: "تتوفر آليات للتسجيل الإلكتروني وتنسيق إجراءات التأسيس، لكن إمكانية استكمال جميع الإجراءات عن بعد تعتمد على المستندات والتوكيلات ومتطلبات التسجيل والبنوك والتأشيرات. يمكن تقييم ذلك حسب حالة كل عميل.",
    },
    {
      q: "هل يمكن تأسيس شركة في أوزبكستان دون شريك محلي؟",
      a: "يمكن تأسيس العديد من أنواع الشركات بملكية أجنبية كاملة دون مساهم محلي، حسب النشاط والشكل القانوني المختار.",
    },
    {
      q: "هل يمكن تأسيس شركة بشخص واحد؟",
      a: "توجد أشكال قانونية تسمح بتأسيس شركات بمؤسس واحد. أما متطلبات الانضمام إلى IT Park والتأشيرة فتخضع لدراسة منفصلة.",
    },
    {
      q: "هل أحتاج إلى توظيف موظفين للحصول على عضوية IT Park؟",
      a: "تعتمد متطلبات التوظيف والتشغيل على طبيعة النشاط والبرنامج الذي تتقدم إليه. يجب تقييم متطلبات شركتك وفق البرنامج المناسب دون الخلط بين شروط العضوية وبرامج الحوافز الأخرى.",
    },
    {
      q: "ما تكلفة تأسيس شركة في أوزبكستان؟",
      a: "تختلف التكلفة حسب الشكل القانوني، والنشاط، وعدد المؤسسين، والخدمات المطلوبة. يمكنك طلب عرض سعر مخصص من ETEFORM.",
    },
    {
      q: "هل شركات IT Park معفاة من الضرائب؟",
      a: "تتوفر حوافز وإعفاءات ضريبية لبعض الشركات المؤهلة. وتتحدد الاستفادة الفعلية حسب النشاط والإيرادات والتصدير واللوائح السارية.",
    },
    {
      q: "هل يمكنني فتح حساب بنكي لشركتي في أوزبكستان؟",
      a: "يمكن للشركات التقدم لفتح حسابات بنكية لدى البنوك المحلية وفق متطلبات معرفة العميل والامتثال والسياسات الخاصة بكل بنك.",
    },
    {
      q: "هل يمكن الانتقال إلى أوزبكستان مع الزوجة والأطفال؟",
      a: "يوفر برنامج IT Visa خيارات تأشيرات لأفراد الأسرة وفق متطلبات الجهات المختصة. وقد تختلف مدة التأشيرة العائلية عن مدة تأشيرة مقدم الطلب الرئيسي.",
    },
    {
      q: "هل يمكن شراء عقار في أوزبكستان باستخدام IT Visa؟",
      a: "يتضمن البرنامج مزايا مرتبطة بتملك العقارات لحاملي IT Visa، وفق القوانين والإجراءات المعمول بها.",
    },
    {
      q: "هل IT Visa تمنح الإقامة الدائمة أو الجنسية الأوزبكية؟",
      a: "لا. IT Visa تأشيرة طويلة الأجل تصل مدتها إلى ثلاث سنوات، وليست برنامجاً يمنح الإقامة الدائمة أو الجنسية تلقائياً.",
    },
    {
      q: "هل يستطيع رواد الأعمال العرب تأسيس شركة في أوزبكستان؟",
      a: "يمكن لرواد الأعمال من الدول العربية دراسة تأسيس الشركات في أوزبكستان وفق متطلبات الجنسية والإجراءات القانونية والامتثال المطبقة على كل حالة.",
    },
    {
      q: "هل يمكن تجديد تأشيرة IT Visa؟",
      a: "يمكن دراسة تجديد التأشيرة وفق متطلبات البرنامج واستمرار استيفاء شروط الأهلية وقت التجديد.",
    },
    {
      q: "ما الفرق بين تأسيس شركة عادية وشركة عضو في IT Park؟",
      a: "الشركة العادية تخضع للنظام القانوني والضريبي العام، بينما يمكن للشركة المقبولة في IT Park الاستفادة من الحوافز والمزايا الخاصة بالبرنامج وفق الشروط المطبقة عليها.",
    },
    {
      q: "هل يمكن تأسيس شركة برمجيات أو SaaS في أوزبكستان؟",
      a: "نعم، تعد البرمجيات والمنتجات الرقمية من المجالات التي تستهدفها المنظومة التقنية في أوزبكستان، مع ضرورة تحديد النشاط الرسمي والتحقق من أهلية الشركة للبرنامج.",
    },
  ],
  finalHeading: "ابدأ رحلتك نحو تأسيس شركتك في أوزبكستان",
  finalParas: [
    "هل تفكر في تأسيس شركة تكنولوجيا، أو التوسع في الأسواق الدولية، أو الحصول على تأشيرة IT والإقامة في أوزبكستان؟",
    "أخبرنا عن مشروعك وأهدافك، وسنساعدك على فهم الخيارات المتاحة واختيار مسار التأسيس المناسب لاحتياجاتك.",
    "احصل على تقييم أولي مجاني لمشروعك وناقش احتياجاتك مع فريق ETEFORM باللغة العربية أو الإنجليزية.",
  ],
  finalPrimary: "احصل على استشارة مجانية",
  finalWhatsApp: "تواصل معنا عبر واتساب",
  finalQuote: "اطلب عرض سعر مخصص",
  finalTrust: [
    "تواصل مباشر مع فريق الاستشارات",
    "خصوصية بياناتك",
    "عرض خدمات واضح قبل بدء الإجراءات",
    "دعم باللغة العربية والإنجليزية",
  ],
  formHeading: "اطلب استشارة تأسيس شركة في أوزبكستان",
  formLead:
    "أخبرنا ببعض المعلومات عن مشروعك لنتمكن من دراسة احتياجاتك وتقديم التوجيه المناسب.",
  formSubmit: "أرسل طلب الاستشارة",
  formSuccessTitle: "شكراً لتواصلك مع ETEFORM",
  formSuccessBody:
    "تم استلام طلبك بنجاح، وسيتواصل معك فريقنا لمناقشة احتياجات مشروعك.",
  sourcesHeading: "المصادر الرسمية ومعلومات البرنامج",
  sources: [
    {
      label: "IT Park Uzbekistan",
      href: "https://www.it-park.uz/",
    },
    {
      label: "Uzbekistan IT Visa",
      href: "https://www.outsource.gov.uz/en/explore-opportunities/it-visa",
    },
    {
      label: "بوابة تقديم IT Visa",
      href: "https://it-relocation.uz/",
    },
    {
      label: "دليل تسجيل الأعمال للأجانب",
      href: "https://www.outsource.gov.uz/en/media/how-to-register-a-business-in-uzbekistan-a-complete-guide-for-foreign-founders",
    },
  ],
  legalNotice:
    "تقدم ETEFORM خدمات الاستشارات وتنسيق الإجراءات وفق نطاق الخدمة المتفق عليه. تخضع طلبات تسجيل الشركات وعضوية IT Park والتأشيرات والحسابات البنكية لشروط وقرارات الجهات المختصة، وقد تتغير المتطلبات والحوافز بمرور الوقت.",
  reviewedLabel: "آخر مراجعة للمحتوى",
  waMessage:
    "مرحباً ETEFORM — أريد استشارة حول تأسيس شركة / تأشيرة IT في أوزبكستان.",
  breadcrumbFormation: "تأسيس الشركات",
  breadcrumbUz: "أوزبكستان",
};

const CONTENT_EN: UzbekistanContent = {
  seoTitle: "Uzbekistan Company Formation & 3-Year IT Visa | ETEFORM",
  seoDescription:
    "Explore Uzbekistan company formation, IT Park membership, and IT Visa options for founders, investors, and technology professionals. Request a free consultation.",
  keywords: [
    "Uzbekistan company formation",
    "Uzbekistan company registration",
    "Uzbekistan business setup",
    "Uzbekistan IT Visa",
    "IT Park Uzbekistan registration",
    "Uzbekistan founder visa",
    "Uzbekistan business relocation",
    "Uzbekistan company formation for foreigners",
    "Uzbekistan 3-year visa",
    "Uzbekistan SaaS company formation",
  ],
  kicker: "Uzbekistan | Company Formation | IT Visa",
  h1: "Uzbekistan Company Formation & 3-Year IT Visa",
  subtitle:
    "Establish your technology business in Uzbekistan and explore long-term business relocation opportunities through the IT Park Uzbekistan ecosystem.",
  lead:
    "With ETEFORM, you can plan your Uzbekistan company formation, explore IT Park Uzbekistan membership, and choose the right pathway to expand or relocate. We help you understand legal and commercial requirements, assess activity eligibility, and coordinate formation and visa planning through one Arabic- and English-speaking contact point.",
  highlights: [
    "Multi-entry visa for up to 3 years",
    "Full foreign ownership where permitted",
    "IT Park Uzbekistan membership pathways",
    "Family relocation options",
    "Tax incentives for eligible companies",
    "Formation advice in Arabic and English",
  ],
  ctaPrimary: "Start your company setup",
  ctaSecondary: "Book a free consultation",
  trustLine:
    "International business advisory | Arabic & English support | Solutions tailored to your activity",
  introHeading: "Your gateway to business setup and investment in Uzbekistan",
  introParas: [
    "Uzbekistan is emerging as a destination for international companies and founders seeking competitive operating costs, investment opportunity, and a growing digital infrastructure.",
    "The government is actively attracting foreign technology, AI, digital services, and outsourcing businesses through IT Park Uzbekistan and related programmes.",
    "Whether you are launching a new technology venture, opening a branch, or expanding internationally, Uzbekistan is worth evaluating as a formation and relocation destination.",
    "ETEFORM helps you assess the opportunity against your activity, investment goals, and personal or family requirements.",
  ],
  introCta: "Explore Uzbekistan company formation",
  benefitsHeading: "Why choose Uzbekistan for company formation?",
  benefitsLead:
    "Uzbekistan offers practical advantages for founders and technology companies planning international expansion.",
  benefits: [
    {
      title: "Up to 100% foreign ownership",
      body: "Foreign investors can incorporate wholly owned companies where the legal form and activity allow — without a mandatory local partner in many cases.",
    },
    {
      title: "Longer-term residence pathways",
      body: "The IT Visa may allow eligible founders, investors, and professionals to reside in Uzbekistan for up to three years.",
    },
    {
      title: "Tax incentives for qualifying tech companies",
      body: "Eligible IT Park members may access tax and regulatory incentives based on activity, revenue, and programme conditions in force.",
    },
    {
      title: "Competitive operating costs",
      body: "Office, hiring, and operating options can be more cost-effective than many alternative international markets.",
    },
    {
      title: "Strategic Central Asia location",
      body: "Uzbekistan is a practical base for serving Central Asian markets and international clients.",
    },
    {
      title: "Supportive technology ecosystem",
      body: "IT Park programmes support startups, digital product development, and technology service exports.",
    },
    {
      title: "Work and live with family options",
      body: "Eligible IT Visa holders can explore family relocation while managing operations in Uzbekistan.",
    },
    {
      title: "Real-estate related opportunities",
      body: "The IT Visa programme includes published advantages related to purchasing property, subject to applicable law.",
    },
  ],
  benefitsCta: "Speak with a formation advisor",
  parkHeading: "What is IT Park Uzbekistan?",
  parkParas: [
    "IT Park Uzbekistan is a national, government-backed ecosystem designed to grow technology and digital services and attract foreign companies and investment.",
    "Admitted companies may access a specialised business environment, eligibility-based incentives, and support programmes that help technology firms grow and export services.",
    "Local and foreign companies that meet programme requirements may apply for IT Park membership.",
  ],
  parkBenefitsHeading: "What can your company gain from IT Park membership?",
  parkBenefits: [
    "Access to incentives available for qualifying activities",
    "Entry into a specialised technology business ecosystem",
    "Business development and international expansion support",
    "Export and company support programmes when eligible",
    "IT Visa pathways for eligible founders, investors, and professionals",
    "Access to local technology talent and operating services",
  ],
  parkSupport:
    "Benefits vary by activity, revenue profile, export share, and programme rules. Formation planning therefore starts with the right activity classification and eligibility review.",
  parkCta: "Check IT Park eligibility",
  visaHeading: "Uzbekistan IT Visa for up to 3 years",
  visaAnswer:
    "The Uzbekistan IT Visa is a multi-entry visa valid for up to three years for founders of IT Park resident companies, investors, and qualifying IT professionals.",
  visaParas: [
    "If you want to live in Uzbekistan by building a technology company, investing, or working in IT, the IT Visa may be a relevant pathway.",
    "It is a multi-entry visa for eligible founders, investors, and professionals and may allow residence and work for up to three years without a separate work permit, within programme scope and conditions.",
  ],
  visaPerksHeading: "IT Visa advantages",
  visaPerks: [
    "Validity of up to three years",
    "Multiple entries",
    "Work rights under visa conditions",
    "Family visa options where available",
    "Access to certain social, education, and healthcare arrangements under applicable rules",
    "Property-related advantages under the programme",
    "Renewal where eligibility continues",
  ],
  visaSupport:
    "Whether your goal is company growth, relocation to manage operations, or technology investment, choosing the correct visa category is essential before filing.",
  visaCta: "Find your IT Visa pathway",
  pathwaysHeading: "How to qualify for residence through the IT Visa",
  pathways: [
    {
      id: "founder",
      title: "Form a technology company in Uzbekistan",
      body: "This pathway is for founders of companies registered and admitted as IT Park residents. Foreign entrepreneurs can plan incorporation, apply for IT Park membership, then pursue the IT Visa under programme rules. Published founder criteria do not expressly impose the same USD 10,000 financing threshold used for investors.",
      note: "Often relevant for software companies, digital products, and technology startups.",
      cta: "Explore company formation",
      href: "#uz-eligibility",
    },
    {
      id: "investor",
      title: "Invest in a technology company",
      body: "Foreign investors may qualify by providing eligible financing of at least the equivalent of USD 10,000 to an IT legal entity under an investment agreement that meets programme requirements.",
      note: "Suited to investors supporting technology companies or projects in Uzbekistan.",
      cta: "Explore investment options",
      href: "#uz-eligibility",
    },
    {
      id: "professional",
      title: "IT professionals",
      body: "Qualified IT specialists may apply when employed by an eligible local entity and confirming IT-related income of at least the equivalent of USD 30,000 for the previous 12 months.",
      note: "May include software engineering, technical roles, and related IT specialisations when requirements are met.",
      cta: "Check professional eligibility",
      href: "#uz-eligibility",
    },
  ],
  activitiesHeading: "Which businesses fit Uzbekistan formation?",
  activitiesLead:
    "Uzbekistan’s technology ecosystem covers a wide range of digital activities. The following areas are commonly reviewed for company formation and IT Park membership, subject to official activity classification.",
  activities: [
    {
      title: "Software development companies",
      body: "Custom applications, systems, and software products for corporate and international clients.",
    },
    {
      title: "Artificial intelligence companies",
      body: "AI products, data analysis, automation, and related technical solutions.",
    },
    {
      title: "SaaS businesses",
      body: "Subscription software products delivered online to local or international customers.",
    },
    {
      title: "Web and app development",
      body: "Digital platforms, mobile apps, and product engineering services.",
    },
    {
      title: "IT consulting",
      body: "Technical advisory, systems management, and digital infrastructure services.",
    },
    {
      title: "Cybersecurity and cloud",
      body: "Information security and cloud environment solutions.",
    },
    {
      title: "IT outsourcing",
      body: "Programming, support, and systems management for international clients.",
    },
    {
      title: "Business process outsourcing (BPO)",
      body: "Eligible business services for international markets under membership and export conditions.",
    },
    {
      title: "Game development",
      body: "PC, mobile, and interactive entertainment products.",
    },
    {
      title: "EdTech",
      body: "Education and training platforms, software, and digital learning products.",
    },
  ],
  activitiesSupport:
    "If your activity is not listed, share project details so we can review formation options and the right legal structure.",
  activitiesCta: "Check your activity eligibility",
  servicesHeading: "Uzbekistan formation and residence solutions with ETEFORM",
  servicesLead:
    "We help you plan international market entry through advisory support and coordinated company-formation workflows — from activity and legal form selection through IT Park, visa planning, and operating services.",
  services: [
    {
      title: "Uzbekistan company formation",
      body: "Help choosing a suitable legal structure, understanding registration requirements, and preparing the incorporation file.",
    },
    {
      title: "IT Park Uzbekistan membership",
      body: "Activity and membership review, plus support preparing the company file and business plan.",
    },
    {
      title: "IT Visa for founders and investors",
      body: "Pathway assessment and guidance on documents and requirements for the visa application.",
    },
    {
      title: "Business plan support",
      body: "Help outlining the project, services, target markets, and growth plan.",
    },
    {
      title: "Registered address and office",
      body: "Review of registered address, office, and operating-space options for your company profile.",
    },
    {
      title: "Corporate banking applications",
      body: "Preparation support for bank account applications and guidance on bank requirements.",
    },
    {
      title: "Accounting and tax compliance",
      body: "Coordination of accounting and tax needs through qualified providers under the agreed scope.",
    },
    {
      title: "Founder and family relocation",
      body: "Discussion of visas, residence, housing, and relocation needs for life in Uzbekistan.",
    },
  ],
  servicesCta: "Request a tailored formation plan",
  processHeading: "Steps to form a company and pursue the IT Visa",
  processLead:
    "We help you navigate formation through a clear path — from initial assessment to operating readiness.",
  process: [
    {
      n: "01",
      title: "Consultation and goals",
      body: "We review your activity, investment goals, residence needs, and international expansion plans.",
    },
    {
      n: "02",
      title: "Activity and documents",
      body: "Select the legal form, map registration requirements, and prepare core information and documents.",
    },
    {
      n: "03",
      title: "Company registration",
      body: "Coordinate legal-entity registration in Uzbekistan under the agreed service scope.",
    },
    {
      n: "04",
      title: "IT Park application",
      body: "Prepare the activity file and business plan for membership when the company is eligible.",
    },
    {
      n: "05",
      title: "IT Visa filing",
      body: "Prepare the founder, investor, or professional pathway requirements.",
    },
    {
      n: "06",
      title: "Start operations",
      body: "Plan banking, office, accounting, staffing, and family relocation needs.",
    },
  ],
  processCta: "Take the first step today",
  docsHeading: "Documents for Uzbekistan company formation",
  docsLead:
    "Requirements vary by founder nationality, legal form, activity, and visa pathway. Core information typically includes:",
  docs: [
    "Valid passport",
    "Founder, shareholder, and director details",
    "Proposed company name",
    "Business activity description",
    "Ownership structure and share percentages",
    "Business plan for IT Park applications",
    "Parent-company documents for subsidiaries",
    "Financing evidence for investor pathways",
    "Experience and income evidence for professionals",
    "Family documents for dependent visas",
  ],
  docsNote:
    "Some documents may need certified translation, legalisation, or additional steps depending on the issuing country.",
  docsCta: "Get a document checklist for your case",
  taxHeading: "Taxation and investment incentives in Uzbekistan",
  taxParas: [
    "IT Park incentives are a key reason technology companies evaluate Uzbekistan formation.",
    "Eligible companies may access exemptions, reductions, or support programmes tied to activity, exports, and membership conditions. Ordinary companies remain under the general tax regime.",
    "Official publications on IT export incentives describe a progressive focus on companies with a high export share of revenue, with long-horizon programme conditions. Incentives are not a blanket zero-tax promise for every company.",
    "ETEFORM helps you understand available options and accounting needs before you choose a company structure.",
  ],
  taxCta: "Ask about incentives for your company",
  familyHeading: "Relocating to Uzbekistan with your family",
  familyParas: [
    "Relocation planning goes beyond company registration and visas — it includes housing, education, healthcare, and daily life.",
    "IT Visa holders can explore family visa options for spouses, children, and parents under applicable rules.",
    "If you plan to relocate with your family, we can discuss residence, housing, and operating needs for life in Uzbekistan.",
  ],
  familyCards: [
    {
      title: "Family visa options",
      body: "Review dependent visa requirements and available durations for each family member.",
    },
    {
      title: "Housing and property",
      body: "Discuss housing needs and property-related options available to IT Visa holders under law.",
    },
    {
      title: "Education and healthcare",
      body: "Understand access to education and healthcare arrangements under applicable rules.",
    },
    {
      title: "Business and family stability",
      body: "Balance company operations with practical family settlement in Tashkent and beyond.",
    },
  ],
  familyCta: "Plan your family relocation",
  packagesHeading: "Choose the formation solution that fits your goals",
  packagesLead:
    "Whether you need company setup, relocation to manage your business, or family residence planning, request a quotation tailored to your needs.",
  packages: [
    {
      id: "business-setup",
      title: "Business Setup package",
      nameEn: "Uzbekistan Business Setup",
      summary:
        "For founders and companies establishing a commercial entity in Uzbekistan.",
      includes: [
        "Business formation consultation",
        "Activity assessment",
        "Legal structure review",
        "Registration requirements preparation",
        "Formation coordination",
        "Registered address needs review",
      ],
      cta: "Request a quote",
    },
    {
      id: "founder-it-visa",
      title: "Founder & IT Visa package",
      nameEn: "Uzbekistan Founder & IT Visa",
      summary:
        "For technology founders seeking company setup and residence planning through the IT Visa programme.",
      includes: [
        "Business formation services",
        "IT Park eligibility review",
        "Business plan support",
        "Membership application coordination",
        "Founder visa requirements assessment",
        "Visa file preparation support",
      ],
      cta: "Start eligibility review",
    },
    {
      id: "family-relocation",
      title: "Business & Family Relocation package",
      nameEn: "Uzbekistan Business & Family Relocation",
      summary:
        "For entrepreneurs planning company establishment and family relocation to Uzbekistan.",
      includes: [
        "Company formation planning",
        "IT Park membership assessment",
        "IT Visa pathway planning",
        "Family visa options review",
        "Housing and office needs review",
        "Operating and accounting planning",
      ],
      cta: "Get a custom quotation",
    },
  ],
  costHeading: "How much does Uzbekistan company formation and residence cost?",
  costParas: [
    "Costs vary by activity, number of founders, legal form, registered address needs, IT Park membership, and visas.",
    "Budgets may include registration fees, document preparation, translation and legalisation, professional services, visa fees, and annual operating costs.",
    "ETEFORM provides a custom quotation based on your project so you can assess budget before you proceed.",
  ],
  costCta: "Get your formation cost estimate",
  whyHeading: "Why choose ETEFORM for international company formation?",
  whyLead:
    "An advisor who understands cross-border requirements helps you make better decisions when forming a company in a new country. ETEFORM provides international formation advisory through its institutional presence in the United Kingdom and the United Arab Emirates.",
  whyItems: [
    {
      title: "International formation experience",
      body: "We understand founders and investors entering new markets and building businesses outside their home countries.",
    },
    {
      title: "Arabic and English support",
      body: "Clear communication so you understand procedures, requirements, and available options.",
    },
    {
      title: "Solutions matched to your project",
      body: "We review legal structure and services around your goals — not a one-size-fits-all package.",
    },
    {
      title: "Transparent costing",
      body: "Scope, fees, and requirements are set out in your quotation before work begins.",
    },
    {
      title: "One point of contact",
      body: "We coordinate formation advisory and related international business support needs.",
    },
    {
      title: "After-formation support",
      body: "We can review ongoing administration, accounting, compliance, and expansion needs.",
    },
  ],
  whyCta: "Talk to the ETEFORM team",
  faqsHeading: "Frequently asked questions about Uzbekistan formation and residence",
  faqs: [
    {
      q: "Can foreigners form a company in Uzbekistan?",
      a: "Yes. Foreigners can incorporate companies in Uzbekistan, including limited-liability companies, under the rules for the chosen legal form and activity.",
    },
    {
      q: "Can foreigners own 100% of a Uzbekistan company?",
      a: "Yes, many activities and legal forms allow full foreign ownership, subject to any activity-specific restrictions.",
    },
    {
      q: "Can company formation lead to residence in Uzbekistan?",
      a: "Founders of companies admitted to IT Park Uzbekistan may apply for an IT Visa when programme conditions are met. Incorporation alone does not automatically grant residence.",
    },
    {
      q: "How long is the Uzbekistan IT Visa?",
      a: "It can be valid for up to three years as a multi-entry visa for eligible founders, investors, and professionals.",
    },
    {
      q: "Is a USD 10,000 investment required for the IT Visa?",
      a: "The investor pathway requires eligible financing of at least USD 10,000 or equivalent. The founder pathway for IT Park residents has separate published requirements and does not expressly state the same investment threshold.",
    },
    {
      q: "Can I form a Uzbekistan company remotely?",
      a: "Electronic registration and coordinated filing are available, but full remote completion depends on documents, powers of attorney, banking, and visa requirements. We assess this case by case.",
    },
    {
      q: "Do I need a local partner?",
      a: "Many company types can be formed with full foreign ownership and no local shareholder, depending on activity and legal form.",
    },
    {
      q: "Can a single founder incorporate?",
      a: "Some legal forms allow a single founder. IT Park membership and visa requirements are assessed separately.",
    },
    {
      q: "Do I need employees for IT Park membership?",
      a: "Hiring and operating requirements depend on the activity and programme track. Assess your company’s obligations under the relevant programme without mixing membership rules with other incentive schemes.",
    },
    {
      q: "How much does Uzbekistan company formation cost?",
      a: "Costs vary by legal form, activity, founders, and services required. Request a custom quotation from ETEFORM.",
    },
    {
      q: "Are IT Park companies tax-exempt?",
      a: "Some eligible companies may access incentives or exemptions. Actual benefit depends on activity, revenue, exports, and rules in force.",
    },
    {
      q: "Can I open a corporate bank account in Uzbekistan?",
      a: "Companies may apply with local banks subject to KYC, compliance, and each bank’s policies. Approval is the bank’s decision.",
    },
    {
      q: "Can I relocate with my spouse and children?",
      a: "The IT Visa programme provides family visa options under competent-authority rules. Family visa durations may differ from the primary applicant’s visa.",
    },
    {
      q: "Can IT Visa holders buy property in Uzbekistan?",
      a: "The programme includes published property-related advantages for IT Visa holders, subject to applicable law and procedures.",
    },
    {
      q: "Does the IT Visa grant permanent residency or citizenship?",
      a: "No. It is a long-term visa of up to three years — not automatic permanent residence or citizenship.",
    },
    {
      q: "Can Arab entrepreneurs form companies in Uzbekistan?",
      a: "Yes. Entrepreneurs from Arab countries can explore Uzbekistan formation subject to nationality, legal, and compliance requirements for each case.",
    },
    {
      q: "Can the IT Visa be renewed?",
      a: "Renewal can be considered under programme rules if eligibility continues at renewal time.",
    },
    {
      q: "What is the difference between a regular company and an IT Park member?",
      a: "A regular company follows the general legal and tax regime. An admitted IT Park member may access programme incentives and benefits under applicable conditions.",
    },
    {
      q: "Can I form a software or SaaS company in Uzbekistan?",
      a: "Yes. Software and digital products are core focus areas of the technology ecosystem, subject to correct activity classification and programme eligibility.",
    },
  ],
  finalHeading: "Start your Uzbekistan company formation journey",
  finalParas: [
    "Planning a technology company, international expansion, or an IT Visa and residence pathway in Uzbekistan?",
    "Tell us about your project and goals — we will help you understand the options and choose the right formation path.",
    "Get a free initial assessment and speak with the ETEFORM team in Arabic or English.",
  ],
  finalPrimary: "Book a free consultation",
  finalWhatsApp: "Contact us on WhatsApp",
  finalQuote: "Request a custom quotation",
  finalTrust: [
    "Direct access to the advisory team",
    "Your data stays private",
    "Clear service scope before work starts",
    "Arabic and English support",
  ],
  formHeading: "Request a Uzbekistan company formation consultation",
  formLead:
    "Share a few details about your project so we can review your needs and provide the right guidance.",
  formSubmit: "Send consultation request",
  formSuccessTitle: "Thank you for contacting ETEFORM",
  formSuccessBody:
    "Your request was received successfully. Our team will contact you to discuss your project needs.",
  sourcesHeading: "Official sources and programme information",
  sources: [
    { label: "IT Park Uzbekistan", href: "https://www.it-park.uz/" },
    {
      label: "Uzbekistan IT Visa",
      href: "https://www.outsource.gov.uz/en/explore-opportunities/it-visa",
    },
    { label: "IT Visa application portal", href: "https://it-relocation.uz/" },
    {
      label: "Business registration guide for foreign founders",
      href: "https://www.outsource.gov.uz/en/media/how-to-register-a-business-in-uzbekistan-a-complete-guide-for-foreign-founders",
    },
  ],
  legalNotice:
    "ETEFORM provides advisory services and procedure coordination within the agreed scope. Company registration, IT Park membership, visas, and bank accounts remain subject to the conditions and decisions of the competent authorities. Requirements and incentives may change over time.",
  reviewedLabel: "Content last reviewed",
  waMessage:
    "Hello ETEFORM — I would like a consultation on Uzbekistan company formation / IT Visa.",
  breadcrumbFormation: "Company Formation",
  breadcrumbUz: "Uzbekistan",
};

export function getUzbekistanCompanyFormationContent(
  locale: SiteLocale = "ar",
): UzbekistanContent {
  return locale === "en" ? CONTENT_EN : CONTENT_AR;
}
