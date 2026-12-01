import type { SiteLocale } from "@/lib/locale";

/** Egyptian company formation (GAFI) — distinct from `/egypt` (UK Ltd from Egypt). */
export const EGYPT_COMPANY_FORMATION_PATH = "/egypt-company-formation";

/** Last editorial review of public Egypt GAFI landing facts (ISO date). */
export const EGYPT_LAST_REVIEWED = "2026-12-01";

export type EgyptCompanyTypeId =
  | "sole"
  | "one-person"
  | "llc"
  | "general-partnership"
  | "limited-partnership"
  | "joint-stock";

export type EgyptCard = { title: string; body: string };
export type EgyptFaq = { q: string; a: string };
export type EgyptStep = { n: string; title: string; body: string };
export type EgyptCostItem = { title: string; body: string };
export type EgyptFormOption = { value: string; label: string };
export type EgyptLink = { label: string; href: string; external?: boolean };

export type EgyptCompanyType = {
  id: EgyptCompanyTypeId;
  name: string;
  nameEnLabel: string;
  summary: string;
  bullets: string[];
  suitable: string;
  cta: string;
  partners: string;
  capital: string;
};

export type EgyptFormationContent = {
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  kicker: string;
  h1: string;
  subtitle: string;
  lead: string;
  heroServicesHeading: string;
  heroServices: string[];
  ctaPrimary: string;
  ctaSecondary: string;
  ctaWhatsApp: string;
  trustLine: string;
  introHeading: string;
  introParas: string[];
  introCta: string;
  benefitsHeading: string;
  benefitsLead: string;
  benefits: EgyptCard[];
  benefitsCta: string;
  typesEyebrow: string;
  typesHeading: string;
  typesLead: string;
  types: EgyptCompanyType[];
  typesMainCta: string;
  partnersLabel: string;
  capitalLabel: string;
  suitableLabel: string;
  chooseHeading: string;
  chooseLead: string;
  chooseCards: EgyptCard[];
  chooseCta: string;
  costHeading: string;
  costLead: string;
  costItems: EgyptCostItem[];
  costNote: string;
  costCta: string;
  servicesIncludedHeading: string;
  servicesIncludedLead: string;
  servicesIncluded: EgyptCard[];
  servicesIncludedCta: string;
  foreignersHeading: string;
  foreignersParas: string[];
  foreignersCta: string;
  abroadHeading: string;
  abroadParas: string[];
  abroadCta: string;
  industriesHeading: string;
  industriesLead: string;
  industries: EgyptCard[];
  industriesCta: string;
  requirementsHeading: string;
  requirementsLead: string;
  requirements: string[];
  requirementsNote: string;
  requirementsCta: string;
  documentsHeading: string;
  documentsLead: string;
  documents: string[];
  documentsNote: string;
  documentsCta: string;
  processHeading: string;
  processLead: string;
  process: EgyptStep[];
  processCta: string;
  timelineHeading: string;
  timelineLead: string;
  timelineCards: EgyptCard[];
  timelineNote: string;
  timelineCta: string;
  registerTaxHeading: string;
  registerTaxParas: string[];
  gafiHeading: string;
  gafiParas: string[];
  onlineHeading: string;
  onlineParas: string[];
  bankHeading: string;
  bankParas: string[];
  bankNote: string;
  accountingHeading: string;
  accountingParas: string[];
  postHeading: string;
  postLead: string;
  postItems: EgyptCard[];
  whyHeading: string;
  whyLead: string;
  whyItems: EgyptCard[];
  whyAboutLabel: string;
  whyAboutHref: string;
  whyCta: string;
  formHeading: string;
  formLead: string;
  formNameLabel: string;
  formEmailLabel: string;
  formPhoneLabel: string;
  formNationalityLabel: string;
  formResidenceLabel: string;
  formActivityLabel: string;
  formFoundersLabel: string;
  formCompanyTypeLabel: string;
  formCompanyTypeOptions: EgyptFormOption[];
  formMessageLabel: string;
  formSubmit: string;
  formAltCta: string;
  formPrivacy: string;
  formSuccessTitle: string;
  formSuccessBody: string;
  faqsHeading: string;
  faqs: EgyptFaq[];
  expansionHeading: string;
  expansionLead: string;
  expansionLinks: EgyptLink[];
  finalEyebrow: string;
  finalHeading: string;
  finalParas: string[];
  finalPrimary: string;
  finalSecondary: string;
  finalWhatsApp: string;
  finalTrust: string;
  sourcesHeading: string;
  sources: { label: string; href: string }[];
  legalNotice: string;
  reviewedLabel: string;
  waMessage: string;
};

const CONTENT_AR: EgyptFormationContent = {
  seoTitle: "تأسيس شركة في مصر للمصريين والأجانب | ETEFORM",
  seoDescription: "أسّس شركتك في مصر مع ETEFORM. تأسيس شركة ذات مسؤولية محدودة، شخص واحد، منشأة فردية أو مساهمة. خدمات التسجيل واستشارات التأسيس للمصريين والأجانب.",
  keywords: [
    "تأسيس شركة في مصر",
    "فتح شركة في مصر",
    "تسجيل شركة في مصر",
    "إنشاء شركة في مصر",
    "خدمات تأسيس الشركات في مصر",
    "تكلفة تأسيس شركة في مصر",
    "تأسيس شركة ذات مسؤولية محدودة في مصر",
    "تأسيس شركة الشخص الواحد في مصر",
    "تأسيس منشأة فردية",
    "تأسيس شركة مساهمة مصرية",
    "تأسيس شركة في مصر للأجانب",
    "تأسيس شركة في مصر للمصريين بالخارج",
    "هيئة الاستثمار",
    "سجل تجاري وبطاقة ضريبية",
    "تأسيس شركة أون لاين في مصر",
  ],
  kicker: "تأسيس الشركات في مصر | Egypt Company Formation",
  h1: "تأسيس شركة في مصر للمصريين والأجانب",
  subtitle: "أسّس شركتك في مصر وابدأ أعمالك من خلال كيان قانوني يتناسب مع أهدافك التجارية والاستثمارية.",
  lead: "تساعدك ETEFORM على اختيار الشكل القانوني المناسب، وتجهيز مستندات التأسيس، وتنسيق إجراءات تسجيل شركتك لدى الهيئة العامة للاستثمار والمناطق الحرة، واستكمال المتطلبات اللازمة لبدء نشاطك التجاري. سواء كنت ترغب في تأسيس شركة ذات مسؤولية محدودة، أو شركة الشخص الواحد، أو منشأة فردية، أو شركة مساهمة، يمكنك الاستفادة من حلول تأسيس تتناسب مع طبيعة مشروعك وعدد الشركاء واحتياجاتك الاستثمارية.",
  heroServicesHeading: "خدمات تأسيس تناسب أعمالك",
  heroServices: [
    "تأسيس الشركات للمصريين والأجانب.",
    "تسجيل الشركات لدى هيئة الاستثمار.",
    "اختيار الشكل القانوني المناسب.",
    "إعداد وتنسيق مستندات وعقود التأسيس.",
    "المساعدة في إجراءات السجل التجاري والتسجيل الضريبي.",
    "حلول تأسيس للمصريين المقيمين بالخارج.",
    "خدمات واستشارات ما بعد التأسيس.",
  ],
  ctaPrimary: "ابدأ تأسيس شركتك في مصر",
  ctaSecondary: "احصل على عرض سعر",
  ctaWhatsApp: "تحدث مع مستشار تأسيس الشركات",
  trustLine: "خدمات تأسيس الشركات · دعم باللغة العربية والإنجليزية · حلول للمستثمرين ورواد الأعمال",
  introHeading: "مشروعك القادم يبدأ بشركة مسجّلة في مصر",
  introParas: [
    "تأسيس شركة هو الخطوة الأولى نحو تحويل فكرتك إلى مشروع تجاري قادر على النمو والتوسع.",
    "سواء كنت تبدأ نشاطاً جديداً، أو ترغب في تحويل عملك المستقل إلى شركة، أو تخطط للدخول في شراكة تجارية، فإن اختيار الشكل القانوني المناسب يساعدك على تنظيم أعمالك وحماية حقوقك وإدارة علاقاتك مع العملاء والموردين.",
    "تقدم ETEFORM خدمات واستشارات تأسيس الشركات في مصر، لمساعدة أصحاب المشروعات الصغيرة والشركات الناشئة والمستثمرين المحليين والأجانب على تجهيز أعمالهم للانطلاق.",
    "نعمل معك على فهم احتياجات مشروعك، واختيار نوع الشركة، وتجهيز متطلبات التسجيل، والتنسيق مع المتخصصين المحليين لاستكمال الإجراءات وفق نطاق الخدمة المتفق عليه.",
  ],
  introCta: "ابدأ مشروعك مع ETEFORM",
  benefitsHeading: "لماذا تؤسس شركتك في مصر؟",
  benefitsLead: "تتمتع مصر بسوق استهلاكي كبير وموقع جغرافي متميز، إلى جانب فرص استثمارية متنوعة في قطاعات التجارة والتكنولوجيا والصناعة والخدمات.",
  benefits: [
    {
      title: "ممارسة أعمالك من خلال كيان قانوني",
      body: "أنشئ نشاطاً تجارياً مسجّلاً يساعدك على إبرام العقود وإدارة معاملاتك بصورة منظمة.",
    },
    {
      title: "حماية حقوق الشركاء",
      body: "اختر هيكلاً قانونياً يحدد نسب الملكية والصلاحيات والمسؤوليات بين المؤسسين.",
    },
    {
      title: "الوصول إلى سوق واسع",
      body: "استفد من فرص تقديم منتجاتك وخدماتك للعملاء داخل السوق المصري والأسواق الإقليمية.",
    },
    {
      title: "فرص الاستثمار الأجنبي",
      body: "يمكن للمستثمرين الأجانب تأسيس شركات والمشاركة في العديد من الأنشطة الاقتصادية وفق القوانين والضوابط المطبقة.",
    },
    {
      title: "التعاملات التجارية والمالية",
      body: "تمكّن من التقدم لفتح حسابات أعمال والتعامل مع الموردين والعملاء وفق متطلبات الجهات المعنية.",
    },
    {
      title: "فرص النمو والتوسع",
      body: "ابدأ بالشكل القانوني الذي يناسب مشروعك، وطوّر هيكل شركتك مع توسع أعمالك ودخول شركاء أو مستثمرين جدد.",
    },
    {
      title: "حضور تجاري احترافي",
      body: "قدّم أعمالك للعملاء والشركات من خلال كيان مسجّل ومستندات رسمية تعكس هوية مشروعك.",
    },
    {
      title: "تأسيس إلكتروني",
      body: "استفد من خدمات التسجيل الإلكتروني التي توفرها هيئة الاستثمار، وفق نوع الشركة ومتطلبات التحقق والتوقيع.",
    },
  ],
  benefitsCta: "اكتشف فرص تأسيس شركتك في مصر",
  typesEyebrow: "اختيار الشكل القانوني",
  typesHeading: "أنواع الشركات التي يمكنك تأسيسها في مصر",
  typesLead: "تختلف أنواع الشركات في مصر من حيث عدد المؤسسين، ورأس المال، والمسؤولية القانونية، وطريقة الإدارة. تساعدك ETEFORM على اختيار الشكل القانوني الذي يتناسب مع طبيعة نشاطك وأهدافك، سواء كنت تبدأ مشروعك بمفردك أو بالتعاون مع شركاء ومستثمرين.",
  types: [
    {
      id: "sole",
      name: "تأسيس منشأة فردية في مصر",
      nameEnLabel: "Sole Proprietorship",
      summary: "الخيار المناسب لأصحاب الأعمال الذين يرغبون في بدء نشاط تجاري أو خدمي باسم مالك واحد.",
      bullets: [
        "عدد المؤسسين: شخص واحد.",
        "رأس المال: يحدده المالك وفق متطلبات النشاط ومسار التسجيل.",
        "الإدارة: يتولى المالك إدارة المنشأة.",
        "المسؤولية: يتحمل المالك المسؤولية الشخصية عن التزامات المنشأة.",
      ],
      suitable: "مناسبة لأصحاب المشروعات الصغيرة والتجار ومقدمي الخدمات المستقلة الذين لا يحتاجون إلى هيكل شركة منفصل متعدد الشركاء.",
      cta: "اطلب تأسيس منشأة فردية",
      partners: "شخص واحد",
      capital: "يحدده المالك (لا حد أدنى عام معلن في متطلبات خدمة الهيئة).",
    },
    {
      id: "one-person",
      name: "تأسيس شركة الشخص الواحد في مصر",
      nameEnLabel: "One Person Company — OPC",
      summary: "امتلك شركتك بمفردك دون الحاجة إلى إضافة شريك، مع الاستفادة من مبدأ المسؤولية المحدودة وفق القانون.",
      bullets: [
        "عدد المؤسسين: مؤسس واحد، شخص طبيعي أو اعتباري مؤهل.",
        "الحد الأدنى لرأس المال وفق متطلبات هيئة الاستثمار المنشورة: 1,000 جنيه مصري.",
        "إيداع رأس المال بالكامل وفق إجراءات التأسيس.",
        "المسؤولية: محدودة وفق القواعد القانونية للشركة.",
      ],
      suitable: "مناسبة لرواد الأعمال والمستقلين وأصحاب المتاجر الإلكترونية والمشروعات التقنية الذين يرغبون في تأسيس شركة مملوكة لهم بالكامل.",
      cta: "اطلب تأسيس شركة الشخص الواحد",
      partners: "مؤسس واحد",
      capital: "لا يقل عن 1,000 جنيه مصري مع إيداع كامل.",
    },
    {
      id: "llc",
      name: "تأسيس شركة ذات مسؤولية محدودة في مصر",
      nameEnLabel: "Limited Liability Company — LLC",
      summary: "حل مناسب للشركات الناشئة والمشروعات المشتركة التي تحتاج إلى هيكل قانوني مرن ومسؤولية محدودة للشركاء.",
      bullets: [
        "عدد الشركاء: من شريكين إلى 50 شريكاً.",
        "رأس المال: يحدده الشركاء وفق طبيعة النشاط والمتطلبات القانونية.",
        "المسؤولية: في حدود حصة كل شريك وفق القانون.",
        "الإدارة: مدير واحد أو أكثر وفق عقد الشركة.",
      ],
      suitable: "مناسبة للشركات التجارية والتقنية والخدمية والمشروعات التي يرغب أصحابها في تنظيم الملكية والإدارة دون تأسيس شركة مساهمة.",
      cta: "اطلب تأسيس شركة ذات مسؤولية محدودة",
      partners: "من 2 إلى 50 شريكاً",
      capital: "لا حد أدنى عام معلن في متطلبات خدمة الهيئة؛ قد يفرض النشاط المنظَّم حداً منفصلاً.",
    },
    {
      id: "general-partnership",
      name: "تأسيس شركة تضامن",
      nameEnLabel: "General Partnership",
      summary: "شكل قانوني مناسب لبعض المشروعات التي تقوم على العلاقة المباشرة والثقة بين الشركاء.",
      bullets: [
        "عدد الشركاء: شريكان على الأقل.",
        "رأس المال وفق مسار التأسيس المنشور لدى هيئة الاستثمار: 300,000 جنيه مصري على الأقل.",
        "الإدارة: وفق عقد الشركة واتفاق الشركاء.",
        "المسؤولية: يتحمل الشركاء المتضامنون مسؤولية شخصية وتضامنية عن التزامات الشركة.",
      ],
      suitable: "مناسبة للشراكات المهنية أو العائلية التي تعتمد على الاعتبار الشخصي بين الشركاء.",
      cta: "استفسر عن تأسيس شركة تضامن",
      partners: "شريكان فأكثر",
      capital: "لا يقل عن 300,000 جنيه مصري",
    },
    {
      id: "limited-partnership",
      name: "تأسيس شركة توصية بسيطة",
      nameEnLabel: "Limited Partnership",
      summary: "تجمع بين الشركاء المتضامنين المسؤولين عن إدارة الشركة والشركاء الموصين الذين يشاركون برأس المال وفق القواعد القانونية.",
      bullets: [
        "مناسبة لبعض المشروعات التي يرغب مؤسسوها في الفصل بين إدارة النشاط والمشاركة الاستثمارية.",
        "يختلف نطاق مسؤولية الشركاء بحسب صفتهم.",
        "يخضع رأس المال لمتطلبات مسار التأسيس والنشاط (حد أدنى 300,000 جنيه لمسار شركات الأشخاص المنشور لدى الهيئة).",
      ],
      suitable: "مناسبة عندما تريد الفصل بين الشركاء المديرين والشركاء الموصين.",
      cta: "استفسر عن تأسيس شركة توصية بسيطة",
      partners: "متضامنون وموصون وفق العقد",
      capital: "لا يقل عن 300,000 جنيه مصري لمسار شركات الأشخاص",
    },
    {
      id: "joint-stock",
      name: "تأسيس شركة مساهمة مصرية",
      nameEnLabel: "Joint Stock Company — JSC",
      summary: "هيكل قانوني مناسب للمشروعات الاستثمارية والشركات التي تخطط للتوسع وجذب المساهمين وتنظيم ملكيتها من خلال الأسهم.",
      bullets: [
        "عدد المؤسسين: ثلاثة مؤسسين على الأقل.",
        "الحد الأدنى العام لرأس المال المصدر: 250,000 جنيه مصري.",
        "يُسدّد 10% على الأقل عند التأسيس.",
        "يُستكمل السداد إلى 25% خلال ثلاثة أشهر، وإلى 100% خلال خمس سنوات، مع مراعاة المتطلبات الخاصة بالأنشطة المنظمة.",
        "المسؤولية: في حدود قيمة الأسهم وفق القانون.",
      ],
      suitable: "مناسبة للمشروعات الصناعية والاستثمارية والشركات ذات خطط التوسع طويلة الأجل.",
      cta: "اطلب تأسيس شركة مساهمة",
      partners: "ثلاثة مؤسسين فأكثر",
      capital: "رأس مال مصدر لا يقل عن 250,000 جنيه مع نسب سداد مرحلية",
    },
  ],
  typesMainCta: "ساعدني في اختيار نوع الشركة",
  partnersLabel: "الشركاء / المؤسسون",
  capitalLabel: "رأس المال",
  suitableLabel: "مناسبة لـ",
  chooseHeading: "كيف تختار الشكل القانوني المناسب؟",
  chooseLead: "ابدأ بعدد المؤسسين وحدود المسؤولية ورأس المال المتاح، ثم راجع نشاطك إن كان يحتاج موافقة مسبقة.",
  chooseCards: [
    {
      title: "مؤسس واحد",
      body: "المنشأة الفردية أو شركة الشخص الواحد — اختر حسب حاجتك لمسؤولية محدودة وكيان مستقل.",
    },
    {
      title: "شريكان إلى خمسين",
      body: "الشركة ذات المسؤولية المحدودة هي الخيار الأكثر شيوعاً للمشروعات المشتركة الصغيرة والمتوسطة.",
    },
    {
      title: "شراكة قائمة على الاعتبار الشخصي",
      body: "شركة التضامن أو التوصية البسيطة عندما تعتمد العلاقة على الثقة بين الشركاء، مع حد أدنى لرأس المال في مسار الهيئة لشركات الأشخاص.",
    },
    {
      title: "مشروعات أكبر أو هيكل أسهم",
      body: "الشركة المساهمة عندما تحتاج رأس مال مصدر وهيكل مساهمين وخطط توسع رأسمالي.",
    },
  ],
  chooseCta: "ساعدني في اختيار نوع الشركة",
  costHeading: "تكلفة تأسيس شركة في مصر — ماذا تدفع فعلياً؟",
  costLead: "لا توجد فاتورة ثابتة لكل الملفات. التكلفة تتكوّن عادة من بنود منفصلة نوضّحها بعد مراجعة نوع الشركة والنشاط.",
  costItems: [
    {
      title: "رأس المال المطلوب إيداعه",
      body: "يختلف حسب الشكل: يحدده المالك للمنشأة الفردية؛ لا يقل عن 1,000 جنيه مع إيداع كامل لشركة الشخص الواحد؛ لا حد أدنى عام معلن لذات المسؤولية المحدودة في خدمة الهيئة؛ لا يقل عن 300,000 جنيه لمسار شركات الأشخاص؛ ورأس مال مصدر لا يقل عن 250,000 جنيه للمساهمة مع نسب سداد 10٪ ثم 25٪ ثم 100٪.",
    },
    {
      title: "رسوم وإجراءات حكومية",
      body: "تشمل عادة ما يرتبط بالتقديم لدى هيئة الاستثمار، وشهادة عدم التباس الاسم، وتوثيق العقد، وأي رسوم نقابية أو نشر مرتبطة بنوع الشركة — وتتغير حسب التحديثات الرسمية.",
    },
    {
      title: "تراخيص النشاط والموافقات المسبقة",
      body: "بعض الأنشطة تحتاج موافقة جهة مختصة قبل التأسيس أو بعده. هذا بند مستقل عن رسوم التأسيس الأساسي.",
    },
    {
      title: "خدمة تجهيز الملف والتنسيق",
      body: "أتعاب الاستشارة وتجهيز المستندات والتنسيق تُحدَّد حسب نوع الشركة وجنسيات الشركاء ومدى اكتمال الأوراق، وتُؤكَّد قبل البدء.",
    },
  ],
  costNote: "لا نعرض أرقاماً تقريبية من السوق كأنها رسوم رسمية. أي عرض تكلفة يُبنى على نوع شركتك ونشاطك بعد مراجعة متطلبات هيئة الاستثمار الحالية.",
  costCta: "اطلب تقدير تكلفة لملفك",
  servicesIncludedHeading: "ما الذي تشمله خدمة التأسيس مع ETEFORM؟",
  servicesIncludedLead: "نركّز على الاستشارة وتنسيق الإجراءات ضمن نطاق واضح تتفق عليه قبل البدء — دون وعود بموافقات جهات أخرى.",
  servicesIncluded: [
    {
      title: "تقييم الشكل القانوني",
      body: "مراجعة عدد الشركاء والجنسيات والنشاط واقتراح الشكل الأنسب وفق متطلبات الهيئة.",
    },
    {
      title: "قائمة مستندات مخصّصة",
      body: "قائمة حسب نوع الشركة فقط — دون طلب أوراق لكل الأشكال دفعة واحدة.",
    },
    {
      title: "تنسيق عقود ومستندات التأسيس",
      body: "المساعدة في تجهيز التوكيلات والعقود والمستندات المطلوبة للتقديم عبر المسار المناسب.",
    },
    {
      title: "متابعة التسجيل",
      body: "تنسيق خطوات التسجيل لدى هيئة الاستثمار وما يرتبط بالسجل التجاري والتسجيل الضريبي ضمن نطاق الخدمة.",
    },
    {
      title: "توجيه ما بعد التأسيس",
      body: "شرح الالتزامات التالية مثل الدفاتر والمواعيد الضريبية دون ضمان نتائج بنكية أو ترخيصية.",
    },
  ],
  servicesIncludedCta: "ناقش نطاق خدمتك",
  foreignersHeading: "تأسيس شركة في مصر للأجانب",
  foreignersParas: [
    "يمكن للمستثمرين الأجانب تأسيس شركات في مصر والمشاركة في أنشطة اقتصادية كثيرة وفق قوانين الاستثمار والضوابط الخاصة بكل نشاط.",
    "عادةً يلزم إثبات شخصية ساري (جواز سفر)، ونماذج التعريف بالمستثمر، وقد تُطلب إقامة سارية للوكيل الأجنبي. بعض الأنشطة تحتاج موافقة مسبقة من الجهة المختصة.",
    "نراجع جنسيات الشركاء والنشاط قبل تجهيز الملف، ونوضح إن كان المسار عبر البوابة الإلكترونية أو مركز خدمات المستثمرين.",
  ],
  foreignersCta: "استشرنا كمؤسس أجنبي",
  abroadHeading: "تأسيس شركة في مصر للمصريين بالخارج",
  abroadParas: [
    "إذا كنت مصرياً مقيماً خارج مصر وترغب في تسجيل كيان محلي، يمكن تنسيق كثير من خطوات التأسيس عبر توكيل مميكن ينص صراحة على تأسيس الشركات، مع إثبات شخصية ساري.",
    "نساعدك على تحديد الشكل القانوني، وإعداد قائمة المستندات، وتنسيق العمل مع المتخصصين المحليين ضمن نطاق الخدمة المتفق عليه — دون اشتراط حضورك شخصياً في كل خطوة عندما يسمح المسار بذلك.",
  ],
  abroadCta: "ابدأ وأنت خارج مصر",
  industriesHeading: "أنشطة وقطاعات نساعد على تأسيسها",
  industriesLead: "نخدم ملفات تأسيس في قطاعات شائعة — مع تنبيهك مسبقاً إن كان النشاط منظَّماً ويحتاج موافقة خاصة.",
  industries: [
    {
      title: "التجارة والتوزيع",
      body: "شركات الاستيراد والتوريد والمتاجر والمشروعات التجارية العامة ضمن الأغراض المسموح بها.",
    },
    {
      title: "الخدمات والاستشارات",
      body: "مكاتب الخدمات المهنية والاستشارات — مع مراعاة قيود المهن المنظَّمة.",
    },
    {
      title: "التقنية والتجارة الإلكترونية",
      body: "مشروعات البرمجيات والمنصات والمتاجر الإلكترونية التي تحتاج كياناً مسجّلاً للتعاقد والفوترة.",
    },
    {
      title: "الصناعة والتصنيع",
      body: "مشروعات إنتاجية قد تتطلب موافقات أو اشتراطات إضافية حسب الموقع والنشاط.",
    },
    {
      title: "التعليم والتدريب",
      body: "كيانات تقدم خدمات تعليمية أو تدريبية وفق التراخيص المطلوبة للنشاط.",
    },
    {
      title: "السياحة والضيافة",
      body: "مشروعات سياحية وخدمية تخضع غالباً لموافقات قطاعية قبل أو بعد التأسيس.",
    },
  ],
  industriesCta: "أخبرنا عن نشاطك",
  requirementsHeading: "متطلبات عامة قبل فتح الملف",
  requirementsLead: "تختلف التفاصيل حسب نوع الشركة، لكن معظم الملفات تحتاج إلى وضوح في هذه النقاط قبل التقديم.",
  requirements: [
    "تحديد الشكل القانوني وعدد المؤسسين وجنسياتهم.",
    "اختيار اسم تجاري ومراجعة شهادة عدم التباس عند اشتراطها.",
    "تجهيز إثباتات الشخصية والتوكيلات المميكنة عند العمل عبر وكيل.",
    "توفير رأس المال وإيداعه بشهادة بنكية عندما يشترط الشكل ذلك.",
    "تعيين مستشار قانوني ومراقب حسابات عندما تفرض شركات الأموال ذلك.",
    "الحصول على موافقة الجهة المختصة إذا كان النشاط خاضعاً لترخيص مسبق.",
  ],
  requirementsNote: "المناطق الحرة أو الحصص العينية أو التحويل بين الأشكال قد تضيف مستندات أو موافقات.",
  requirementsCta: "احصل على قائمة متطلباتك",
  documentsHeading: "المستندات الشائعة لتأسيس الشركات في مصر",
  documentsLead: "قائمة مبدئية تظهر في كثير من ملفات هيئة الاستثمار. القائمة النهائية تعتمد على نوعك وجنسيات الشركاء والنشاط.",
  documents: [
    "إثبات شخصية ساري (رقم قومي للمصري / جواز للأجنبي).",
    "توكيل مميكن منصوص فيه على تأسيس الشركات عند العمل عبر وكيل.",
    "شهادة عدم التباس الاسم التجاري من السجل التجاري عند اشتراطها.",
    "شهادة بنكية بإيداع رأس المال عندما يشترط الشكل ذلك.",
    "نماذج التعريف بالمستثمر للشركاء أو المديرين الأجانب.",
    "مستخرج أو إقرار مراقب الحسابات موجّه لهيئة الاستثمار عند اشتراط شركات الأموال.",
    "كارنيه محامٍ ساري للتصديق على العقد عند الحاجة، وتحديد مستشار قانوني بدرجة محامٍ استئناف فأعلى لأنواع معيّنة.",
    "موافقة الجهة المختصة للأنشطة الخاضعة لموافقة مسبقة.",
    "تقرير تقييم الحصة العينية عند تقديم حصة غير نقدية.",
  ],
  documentsNote: "بعد اختيار نوع الشركة نرسل قائمة مخصّصة خطوة بخطوة.",
  documentsCta: "اطلب قائمة المستندات",
  processHeading: "خطوات تأسيس شركة في مصر مع ETEFORM",
  processLead: "مسار عملي من أول تواصل حتى جاهزية ملف التأسيس — مع إبقاء الرسوم الحكومية تحت سيطرتك.",
  process: [
    {
      n: "01",
      title: "استشارة أولية",
      body: "تخبرنا بالنشاط وعدد الشركاء والجنسيات والشكل المفضّل — أو نرشّح الأنسب ونؤكد إن لزم موافقة مسبقة.",
    },
    {
      n: "02",
      title: "تحديد الشكل والتكلفة",
      body: "نثبّت نوع الشركة ونوضح بنود التكلفة المتوقعة (رأس مال، رسوم حكومية، أتعاب خدمة) قبل أي سداد.",
    },
    {
      n: "03",
      title: "تجهيز المستندات",
      body: "تصلك قائمة واضحة ونساعدك على تجهيز التوكيلات والإثباتات وشهادة عدم الالتباس وإيداع رأس المال عند الحاجة.",
    },
    {
      n: "04",
      title: "التقديم لدى الهيئة",
      body: "ننسّق التقديم عبر البوابة الإلكترونية و/أو مركز خدمات المستثمرين حسب نوع الشركة ومتطلبات المسار.",
    },
    {
      n: "05",
      title: "استلام مستندات التأسيس",
      body: "نتابع حتى صدور مستندات التسجيل، ثم نوضح الخطوات التالية للسجل التجاري والضرائب وما بعد التأسيس.",
    },
  ],
  processCta: "ابدأ الخطوة الأولى",
  timelineHeading: "كم يستغرق تأسيس الشركة؟",
  timelineLead: "المدة تعتمد على اكتمال المستندات، ونوع الشركة، وأي موافقات نشاط، وطريقة التقديم.",
  timelineCards: [
    {
      title: "ملف مكتمل عبر المسار الإلكتروني",
      body: "عندما تكون الأوراق جاهزة ولا توجد موافقات مسبقة معقّدة، يمكن إنجاز كثير من خطوات التأسيس بسرعة نسبية عبر بوابة الهيئة — دون وعد بمدة ثابتة لكل الحالات.",
    },
    {
      title: "ملفات تحتاج موافقات أو حصص عينية",
      body: "الأنشطة المنظَّمة أو تقييم الحصص العينية أو إجراءات المناطق الحرة قد تطيل الجدول حتى صدور الموافقات.",
    },
    {
      title: "ما يحدّده العميل",
      body: "تأخير التوكيلات أو الشهادة البنكية أو بيانات الشركاء هو السبب الأشيع لإطالة الملف.",
    },
  ],
  timelineNote: "نشارك تقديراً زمنياً واقعياً لملفك بعد مراجعة المستندات — وليس ضماناً عاماً لكل العملاء.",
  timelineCta: "اسأل عن مدة ملفك",
  registerTaxHeading: "السجل التجاري والبطاقة الضريبية",
  registerTaxParas: [
    "بعد تأسيس الشركة لدى هيئة الاستثمار، تُستكمل عادة إجراءات القيد في السجل التجاري والتسجيل لدى مصلحة الضرائب المصرية للحصول على البطاقة الضريبية والرقم الضريبي وفق القواعد السارية.",
    "تساعدك ETEFORM على فهم هذه الخطوات وتنسيقها ضمن نطاق الخدمة، مع الاعتماد على المتطلبات الرسمية المنشورة لدى الجهات المختصة.",
  ],
  gafiHeading: "الهيئة العامة للاستثمار والمناطق الحرة (GAFI)",
  gafiParas: [
    "الهيئة العامة للاستثمار والمناطق الحرة هي الجهة المركزية التي تدير كثيراً من خدمات تأسيس الشركات للمستثمرين في مصر، بما في ذلك المسارات الإلكترونية ومركز خدمات المستثمرين.",
    "تختلف خدمة التأسيس حسب الشكل القانوني (منشأة فردية، شخص واحد، ذات مسؤولية محدودة، شركات أشخاص، مساهمة). نطابق ملفك مع الخدمة المنشورة ونراجع التحديثات قبل التقديم.",
  ],
  onlineHeading: "تأسيس شركة أونلاين في مصر",
  onlineParas: [
    "تتيح بوابة هيئة الاستثمار الإلكترونية تسجيل الحساب، ورفع المستندات، وسداد الرسوم ببطاقات الائتمان حيث ينطبق ذلك، والتوقيع الإلكتروني وفق نوع الشركة.",
    "بعض الأنواع تُقدَّم عبر البوابة فقط، وأخرى تتيح أيضاً مركز خدمات المستثمرين. نحدد القناة المناسبة لملفك في قائمة المستندات.",
  ],
  bankHeading: "فتح حساب بنكي للشركة",
  bankParas: [
    "تأسيس الشركة إجراء قانوني لدى الهيئة؛ قرار فتح حساب الأعمال يعود للبنك بعد استيفاء متطلباته الخاصة بالتعرف على العميل والمستندات.",
    "يمكننا توجيهك حول ترتيب المستندات المعتادة بعد التأسيس، دون ضمان موافقة أي بنك.",
  ],
  bankNote: "لا نعد بموافقة بنكية أو بمدة فتح حساب ثابتة.",
  accountingHeading: "المحاسبة والضرائب بعد التأسيس",
  accountingParas: [
    "بعد التسجيل تحتاج الشركة عادة إلى تنظيم الدفاتر، والالتزام بالمواعيد الضريبية، وتعيين مراقب حسابات عندما يفرض الشكل القانوني ذلك.",
    "نوضح الالتزامات الأساسية ونوجّهك لمتخصصين محليين عند الحاجة — دون تقديم استشارة ضريبية ملزمة كبديل عن محاسب مرخّص.",
  ],
  postHeading: "ما بعد التأسيس",
  postLead: "بعد صدور مستندات الشركة، ركّز على تشغيل منظم قبل التوسع.",
  postItems: [
    {
      title: "مستندات الشركة الرسمية",
      body: "احفظ عقد الشركة ومستخرج السجل والبطاقة الضريبية وأي قرارات تأسيس.",
    },
    {
      title: "الحساب البنكي والمدفوعات",
      body: "قدّم للبنك ما يطلبه من مستندات تعريف ونشاط — القرار للبنك.",
    },
    {
      title: "الالتزامات الدورية",
      body: "تابع الإقرارات الضريبية والتأمينات إن وُجد عاملون، وأي تجديدات سجل.",
    },
    {
      title: "تطوير الهيكل لاحقاً",
      body: "يمكن دراسة تحويل الشكل أو زيادة رأس المال عند نمو النشاط وفق الإجراءات القانونية.",
    },
  ],
  whyHeading: "لماذا ETEFORM لتأسيس شركتك في مصر؟",
  whyLead: "شركة بريطانية مسجّلة منذ 2015 برقم 09613257، بكيانات تشغيل في المملكة المتحدة والإمارات، ودعم بالعربية والإنجليزية — وننسّق ملفات التأسيس المصرية دون الادعاء بوجود فرع مصري أو صفة مكتب محاماة.",
  whyItems: [
    {
      title: "خبرة تأسيس دولية منذ 2015",
      body: "Eteform.com Ltd شركة بريطانية برقم 09613257، تعمل في خدمات تأسيس الشركات عبر الحدود منذ أكثر من عقد.",
    },
    {
      title: "حضور في المملكة المتحدة والإمارات",
      body: "نعمل من خلال كياناتنا في المملكة المتحدة ودولة الإمارات، وننسّق ملفات التأسيس المصرية مع متخصصين محليين ضمن نطاق الخدمة — دون ادعاء مكتب مصري غير موجود.",
    },
    {
      title: "دعم بالعربية والإنجليزية",
      body: "تواصل واضح لرواد الأعمال المصريين والأجانب والخليجيين بلغة تناسبهم.",
    },
    {
      title: "شفافية قبل الدفع",
      body: "نوضح الشكل القانوني والمستندات وبنود التكلفة قبل سداد الرسوم الحكومية أو أتعاب الخدمة.",
    },
    {
      title: "فصل واضح عن مسار الشركة البريطانية",
      body: "هذه الصفحة لتأسيس كيان مصري. مسار UK Limited لمن في مصر له صفحة مستقلة.",
    },
  ],
  whyAboutLabel: "تعرّف على ETEFORM",
  whyAboutHref: "/about",
  whyCta: "تحدث مع فريق التأسيس",
  formHeading: "اطلب استشارة تأسيس شركتك",
  formLead: "أخبرنا عن مشروعك، وسنساعدك على دراسة نوع الشركة المناسب والخدمات التي تحتاج إليها والتكلفة المتوقعة للتأسيس.",
  formNameLabel: "الاسم الكامل",
  formEmailLabel: "البريد الإلكتروني",
  formPhoneLabel: "رقم الهاتف أو واتساب",
  formNationalityLabel: "الجنسية",
  formResidenceLabel: "بلد الإقامة",
  formActivityLabel: "النشاط التجاري",
  formFoundersLabel: "عدد المؤسسين",
  formCompanyTypeLabel: "نوع الشركة",
  formCompanyTypeOptions: [
    { value: "sole", label: "منشأة فردية" },
    { value: "one-person", label: "شركة الشخص الواحد" },
    { value: "llc", label: "شركة ذات مسؤولية محدودة" },
    { value: "general-partnership", label: "شركة تضامن" },
    { value: "limited-partnership", label: "شركة توصية بسيطة" },
    { value: "joint-stock", label: "شركة مساهمة" },
    { value: "help-choose", label: "أحتاج إلى مساعدة في اختيار نوع الشركة" },
  ],
  formMessageLabel: "تفاصيل إضافية عن المشروع",
  formSubmit: "احصل على عرض سعر",
  formAltCta: "تواصل معنا عبر واتساب",
  formPrivacy: "تُستخدم بياناتك للتواصل معك بشأن طلب الاستشارة وفق سياسة الخصوصية الخاصة بنا.",
  formSuccessTitle: "شكراً لتواصلك مع ETEFORM",
  formSuccessBody: "تم استلام طلبك، وسيتواصل معك فريقنا لمناقشة ملف التأسيس.",
  faqsHeading: "أسئلة شائعة عن تأسيس شركة في مصر",
  faqs: [
    {
      q: "ما الفرق بين المنشأة الفردية وشركة الشخص الواحد؟",
      a: "المنشأة الفردية تاجر فرد يتحمّل الالتزامات في ذمته. شركة الشخص الواحد كيان بمسؤولية محدودة مع إيداع كامل لرأس المال لا يقل عن 1,000 جنيه وفق متطلبات خدمة الهيئة المنشورة.",
    },
    {
      q: "كم تكلفة تأسيس شركة في مصر؟",
      a: "التكلفة ليست رقماً واحداً: تشمل رأس المال المطلوب إيداعه إن وُجد، والرسوم الحكومية، وتراخيص النشاط إن لزم، وأتعاب تجهيز الملف. نوضح البنود عبر واتساب أو النموذج قبل السداد.",
    },
    {
      q: "ما أقل عدد شركاء لشركة ذات مسؤولية محدودة؟",
      a: "من 2 إلى 50 شريكاً. إذا كنت بمفردك فالخيارات الشائعة هي المنشأة الفردية أو شركة الشخص الواحد.",
    },
    {
      q: "هل يمكن للأجنبي تأسيس شركة في مصر؟",
      a: "نعم ضمن قواعد الاستثمار والنشاط. عادةً يلزم جواز ساري ونماذج تعريف المستثمر، وقد تُطلب إقامة للوكيل الأجنبي. نراجع الجنسيات والنشاط قبل التقديم.",
    },
    {
      q: "ما شهادة عدم التباس الاسم؟",
      a: "شهادة من السجل التجاري تؤكد أن الاسم التجاري غير ملتبس مع أسماء قائمة. مطلوبة في عدة أشكال مثل شركة الشخص الواحد وذات المسؤولية المحدودة والمساهمة.",
    },
    {
      q: "أين يُقدَّم ملف التأسيس؟",
      a: "عبر بوابة هيئة الاستثمار الإلكترونية، وبعض الأنواع تتيح أيضاً مركز خدمات المستثمرين. نحدد القناة حسب نوع شركتك.",
    },
    {
      q: "هل تأسيس الشركة يضمن فتح حساب بنكي؟",
      a: "لا. التأسيس إجراء قانوني؛ قرار الحساب للبنك بعد متطلباته. لا نقدم وعود موافقة.",
    },
    {
      q: "ما الحد الأدنى لرأس مال شركة الشخص الواحد؟",
      a: "وفق متطلبات خدمة الهيئة المنشورة: لا يقل عن 1,000 جنيه مصري مع شهادة بنكية بإيداع كامل رأس المال.",
    },
    {
      q: "هل للشركة ذات المسؤولية المحدودة حد أدنى عام لرأس المال؟",
      a: "لا يظهر حد أدنى عام في متطلبات خدمة الهيئة لذات المسؤولية المحدودة؛ قد يفرض النشاط المنظَّم حداً منفصلاً.",
    },
    {
      q: "ما رأس مال شركات الأشخاص (تضامن / توصية بسيطة)؟",
      a: "مسار تأسيس شركات الأشخاص المنشور لدى الهيئة يشترط رأس مال لا يقل عن 300,000 جنيه مصري.",
    },
    {
      q: "ما رأس مال الشركة المساهمة؟",
      a: "رأس مال مصدر لا يقل عن 250,000 جنيه؛ يُسدَّد 10٪ عند التأسيس، ثم يُستكمل إلى 25٪ خلال ثلاثة أشهر وإلى 100٪ خلال خمس سنوات، مع مراعاة حدود الأنشطة المنظَّمة.",
    },
    {
      q: "هل يمكن التأسيس وأنا خارج مصر؟",
      a: "غالباً نعم عبر توكيل مميكن ينص على تأسيس الشركات، مع استيفاء إثباتات الشخصية والمستندات. نوضح ما يمكن إنجازه عن بُعد لملفك.",
    },
    {
      q: "ما دور هيئة الاستثمار؟",
      a: "الهيئة العامة للاستثمار والمناطق الحرة تدير خدمات تأسيس الشركات ومسارات المستثمرين، بما في ذلك البوابة الإلكترونية ومركز خدمات المستثمرين.",
    },
    {
      q: "هل تحتاج كل الأنشطة موافقة مسبقة؟",
      a: "لا. فقط الأنشطة التي تنص القوانين على موافقة جهة مختصة قبل التأسيس. نتحقق من غرضك قبل تجهيز الملف.",
    },
    {
      q: "ما الفرق بين شركة التضامن والتوصية البسيطة؟",
      a: "في التضامن يتحمل الشركاء مسؤولية شخصية وتضامنية. في التوصية البسيطة يوجد شركاء متضامنون يديرون وشركاء موصون يشاركون برأس المال بمسؤولية محدودة وفق صفتهم.",
    },
    {
      q: "هل ETEFORM مكتب محاماة مصري؟",
      a: "لا. نحن شركة بريطانية (Eteform.com Ltd — 09613257) نقدّم استشارات وتنسيق تأسيس عبر كياناتنا في المملكة المتحدة والإمارات، ونعمل مع متخصصين محليين عند الحاجة ضمن نطاق الخدمة.",
    },
    {
      q: "هل لديكم مكتب في مصر؟",
      a: "كياناتنا التشغيلية في المملكة المتحدة والإمارات. ننسّق ملفات التأسيس المصرية دون الادعاء بوجود فرع مصري.",
    },
    {
      q: "ماذا بعد صدور السجل التجاري؟",
      a: "عادةً استكمال البطاقة الضريبية، وتنظيم الحسابات، والتقدم للبنك عند الحاجة، والالتزام بالمواعيد الدورية. نوضح الخطوات حسب ملفك.",
    },
    {
      q: "هل يمكن تحويل منشأة فردية لاحقاً إلى شركة؟",
      a: "قد يتاح التحويل أو إعادة الهيكلة وفق الإجراءات القانونية السارية. نناقش الخيار المناسب عند نمو النشاط.",
    },
    {
      q: "ما المستندات للأجانب؟",
      a: "جواز ساري، نماذج التعريف بالمستثمر، وقد تُطلب إقامة للوكيل، إضافة إلى مستندات الشكل القانوني المختار.",
    },
    {
      q: "هل الرسوم الحكومية ثابتة؟",
      a: "لا نثبت مبلغاً واحداً لكل الملفات؛ الرسوم والإجراءات تتغير حسب النوع والتحديثات الرسمية. نراجعها قبل السداد.",
    },
    {
      q: "أريد شركة بريطانية وأنا في مصر — هل هذه الصفحة؟",
      a: "لا. هذه الصفحة لتأسيس كيان مصري. لتسجيل UK Limited من مصر استخدم صفحة تأسيس الشركة البريطانية من مصر.",
    },
    {
      q: "هل تساعدون في المناطق الحرة؟",
      a: "المناطق الحرة قد تتطلب موافقة مجلس إدارة المنطقة قبل التأسيس ومستندات إضافية. نوضح إن كان غرضك يتطلب هذا المسار.",
    },
    {
      q: "هل تقدمون ضماناً لقبول الطلب؟",
      a: "لا. القبول والمدة قرار الجهات المختصة بعد استيفاء المتطلبات. نعمل على تجهيز ملف مكتمل وشفاف.",
    },
    {
      q: "كيف أبدأ الآن؟",
      a: "راسلنا عبر واتساب أو أرسل النموذج بنوع الشركة أو وصف النشاط وعدد الشركاء، وسنرد بخطوات البدء وقائمة المستندات وبنود التكلفة.",
    },
  ],
  expansionHeading: "توسيع أعمالك خارج التأسيس المحلي في مصر",
  expansionLead: "بعد أو بجانب كيانك المصري، قد تحتاج مسارات تأسيس دولية أخرى.",
  expansionLinks: [
    {
      label: "تأسيس شركة بريطانية من مصر",
      href: "/egypt",
    },
    {
      label: "تأسيس شركة في الإمارات (ETEFORM UAE)",
      href: "https://eteform.ae/ar/",
      external: true,
    },
    {
      label: "تأسيس شركة في أوزبكستان",
      href: "/uzbekistan-company-formation",
    },
  ],
  finalEyebrow: "YOUR BUSINESS. WITHOUT BORDERS.",
  finalHeading: "ابدأ مشروعك في مصر اليوم",
  finalParas: [
    "سواء كنت تبدأ مشروعك الأول، أو تؤسس شركة مع شركائك، أو تخطط للاستثمار في السوق المصري، تساعدك ETEFORM على دراسة خياراتك واختيار حل التأسيس المناسب لأعمالك.",
    "احصل على عرض مخصص لتأسيس شركتك، وتعرّف على المتطلبات والمستندات والتكاليف المرتبطة بمشروعك، واتخذ خطوتك الأولى نحو بدء أعمالك.",
  ],
  finalPrimary: "ابدأ تأسيس شركتك الآن",
  finalSecondary: "احصل على عرض سعر",
  finalWhatsApp: "تحدث مع مستشار تأسيس الشركات",
  finalTrust: "تأسيس الشركات للمصريين والأجانب · حلول للشركات الناشئة والمستثمرين · دعم بالعربية والإنجليزية",
  sourcesHeading: "المصادر الرسمية",
  sources: [
    { label: "الهيئة العامة للاستثمار والمناطق الحرة (GAFI)", href: "https://gafi.gov.eg" },
    { label: "بوابة خدمات هيئة الاستثمار", href: "https://portal.gafi.gov.eg" },
    { label: "مصلحة الضرائب المصرية", href: "https://www.eta.gov.eg" },
    { label: "منصة مصر الرقمية", href: "https://digital.gov.eg" },
  ],
  legalNotice: "تقدم ETEFORM خدمات الاستشارات وتنسيق إجراءات تأسيس الشركات وفق نطاق الخدمة المتفق عليه. تخضع طلبات التسجيل والموافقات والحسابات البنكية والتراخيص لشروط وقرارات الجهات المختصة في جمهورية مصر العربية، وقد تتغير المتطلبات والرسوم بمرور الوقت. هذا المحتوى للتعريف العام وليس بديلاً عن استشارة قانونية أو ضريبية ملزمة لحالتك.",
  reviewedLabel: "آخر مراجعة للمحتوى",
  waMessage: "مرحباً ETEFORM — أريد تأسيس شركة في مصر عبر هيئة الاستثمار. أرجو توجيهي لنوع الشركة المناسب والمستندات وتقدير بنود التكلفة.",
};
const CONTENT_EN: EgyptFormationContent = {
  seoTitle: "Company Formation in Egypt for Foreign Investors | ETEFORM",
  seoDescription: "Establish your company in Egypt with ETEFORM. LLC formation, one person companies, GAFI registration assistance and corporate services for local and international investors.",
  keywords: [
    "Egypt company formation",
    "register a company in Egypt",
    "company registration Egypt",
    "GAFI company formation",
    "Egypt LLC formation",
    "one person company Egypt",
    "sole proprietorship Egypt",
    "joint stock company Egypt",
    "Egypt company formation for foreigners",
    "Egypt company formation for Egyptians abroad",
    "Egypt commercial register",
    "Investment Authority Egypt",
    "online company formation Egypt",
    "Egypt tax card company",
  ],
  kicker: "Egypt Company Formation | GAFI",
  h1: "Company Formation in Egypt for Local and Foreign Investors",
  subtitle: "Incorporate in Egypt with a legal form that matches your commercial and investment goals.",
  lead: "ETEFORM helps you choose the right Egyptian legal form, prepare formation documents, and coordinate registration with the General Authority for Investment and Free Zones (GAFI), then complete the steps needed to start trading. Whether you need an LLC, a one-person company, a sole proprietorship or a joint-stock company, we align the path to your partners, capital and activity.",
  heroServicesHeading: "Formation services built around your file",
  heroServices: [
    "Company formation for Egyptian and foreign founders.",
    "GAFI registration coordination.",
    "Legal-form selection guidance.",
    "Preparation and coordination of formation contracts and papers.",
    "Support with commercial register and tax registration steps.",
    "Setup pathways for Egyptians living abroad.",
    "Post-incorporation orientation and next-step advice.",
  ],
  ctaPrimary: "Start your Egypt company formation",
  ctaSecondary: "Request a quote",
  ctaWhatsApp: "Talk to a formation advisor",
  trustLine: "Company formation services · Arabic & English support · Built for founders and investors",
  introHeading: "Your next venture starts with a registered Egyptian entity",
  introParas: [
    "Incorporating is the first step from an idea to a business that can contract, grow and raise trust with customers and suppliers.",
    "Whether you are launching something new, converting freelance work into a company, or entering a partnership, the legal form shapes ownership, liability and day-to-day governance.",
    "ETEFORM provides Egypt company formation advisory and coordination for SMEs, startups and local or foreign investors who need a filing-ready path.",
    "We work with you to understand the project, select the company type, prepare registration requirements, and coordinate with local specialists within the agreed service scope.",
  ],
  introCta: "Start your project with ETEFORM",
  benefitsHeading: "Why form a company in Egypt?",
  benefitsLead: "Egypt offers a large consumer market, a strategic location and diverse opportunities across trade, technology, industry and services.",
  benefits: [
    {
      title: "Operate through a legal entity",
      body: "Register a business that can sign contracts and run transactions in an organised way.",
    },
    {
      title: "Protect partner rights",
      body: "Choose a structure that defines ownership, authority and responsibility among founders.",
    },
    {
      title: "Reach a wide market",
      body: "Serve customers in Egypt and use the country as a base for regional commercial activity.",
    },
    {
      title: "Foreign investment pathways",
      body: "Foreign investors can incorporate and participate in many economic activities under applicable investment rules.",
    },
    {
      title: "Business and financial dealings",
      body: "Apply for business banking and work with suppliers and clients under the requirements of the relevant institutions — without guaranteed approvals.",
    },
    {
      title: "Room to grow",
      body: "Start with the form that fits today, then evolve the structure as partners or investors join.",
    },
    {
      title: "A professional commercial presence",
      body: "Present your work through a registered entity and official documents that reflect your project.",
    },
    {
      title: "Electronic formation options",
      body: "Use GAFI’s electronic services where your company type and verification path allow.",
    },
  ],
  benefitsCta: "Explore Egypt formation options",
  typesEyebrow: "Choosing a legal form",
  typesHeading: "Company types you can form in Egypt",
  typesLead: "Egyptian company types differ by founder count, capital, liability and management. ETEFORM helps you pick the form that fits your activity and goals — whether you start alone or with partners.",
  types: [
    {
      id: "sole",
      name: "Sole proprietorship in Egypt",
      nameEnLabel: "Sole Proprietorship",
      summary: "A fit for operators who want to trade under one owner’s name with a lighter structure than a capital company.",
      bullets: [
        "Founders: one owner.",
        "Capital: set by the owner under the activity and registration path.",
        "Management: the owner runs the business.",
        "Liability: the owner bears personal responsibility for the establishment’s obligations.",
      ],
      suitable: "Suitable for small traders and independent service providers who do not need a multi-partner company structure.",
      cta: "Request sole proprietorship setup",
      partners: "One owner",
      capital: "Set by the owner (no general minimum stated on the GAFI service page).",
    },
    {
      id: "one-person",
      name: "One-person company (OPC) in Egypt",
      nameEnLabel: "One Person Company — OPC",
      summary: "Incorporate alone with limited liability under the rules for a one-person company — without adding a second partner.",
      bullets: [
        "Founders: one natural or eligible legal person.",
        "Minimum capital on the published GAFI service path: EGP 1,000.",
        "Full capital deposit before formation as required.",
        "Liability: limited under the company’s legal rules.",
      ],
      suitable: "Suitable for solo founders, freelancers and digital businesses that want a separate limited-liability entity.",
      cta: "Request one-person company setup",
      partners: "One founder",
      capital: "At least EGP 1,000 with a full deposit.",
    },
    {
      id: "llc",
      name: "Limited liability company (LLC) in Egypt",
      nameEnLabel: "Limited Liability Company — LLC",
      summary: "A flexible multi-partner form for startups and joint ventures that need limited liability without a public share offer.",
      bullets: [
        "Partners: 2 to 50.",
        "Capital: set by the partners under activity and legal requirements.",
        "Liability: generally limited to each partner’s share under the law.",
        "Management: one or more managers under the articles.",
      ],
      suitable: "Suitable for trading, tech and service SMEs that want clear ownership without forming a joint-stock company.",
      cta: "Request LLC formation",
      partners: "2 to 50 partners",
      capital: "No general GAFI minimum listed; a regulated activity may impose its own floor.",
    },
    {
      id: "general-partnership",
      name: "General partnership in Egypt",
      nameEnLabel: "General Partnership",
      summary: "A person-based form built on direct trust between partners who accept joint personal liability.",
      bullets: [
        "Partners: at least two.",
        "Capital on the published GAFI partnerships path: at least EGP 300,000.",
        "Management: under the partnership agreement.",
        "Liability: general partners bear personal and joint liability for company obligations.",
      ],
      suitable: "Suitable for family or professional partnerships centred on personal consideration.",
      cta: "Ask about a general partnership",
      partners: "Two or more partners",
      capital: "At least EGP 300,000",
    },
    {
      id: "limited-partnership",
      name: "Limited partnership in Egypt",
      nameEnLabel: "Limited Partnership",
      summary: "Combines general partners who manage the business with limited partners who contribute capital under the applicable rules.",
      bullets: [
        "Useful when you want to separate day-to-day management from passive capital participation.",
        "Liability differs by partner status.",
        "Capital follows the partnerships formation path and activity rules (EGP 300,000 minimum on the published GAFI partnerships path).",
      ],
      suitable: "Suitable when some partners manage and others participate as limited partners.",
      cta: "Ask about a limited partnership",
      partners: "General and limited partners under the agreement",
      capital: "At least EGP 300,000 on the partnerships path",
    },
    {
      id: "joint-stock",
      name: "Egyptian joint-stock company",
      nameEnLabel: "Joint Stock Company — JSC",
      summary: "A share-based structure for larger investment projects and companies planning capital expansion.",
      bullets: [
        "Founders: at least three for a joint-stock company as a general rule.",
        "General issued-capital floor: EGP 250,000.",
        "Pay at least 10% at formation.",
        "Reach 25% within three months and 100% within five years, subject to higher floors for regulated activities.",
        "Liability: limited to the value of shares under the law.",
      ],
      suitable: "Suitable for industrial and investment projects with longer-term capital plans.",
      cta: "Request joint-stock formation",
      partners: "Three or more founders",
      capital: "Issued capital at least EGP 250,000 with staged paid-in percentages",
    },
  ],
  typesMainCta: "Help me choose a company type",
  partnersLabel: "Partners / founders",
  capitalLabel: "Capital",
  suitableLabel: "Best for",
  chooseHeading: "How do you choose the right legal form?",
  chooseLead: "Start with founder count, liability preference and available capital, then check whether your activity needs prior approval.",
  chooseCards: [
    {
      title: "One founder",
      body: "Sole proprietorship or one-person company — choose based on whether you need limited liability and a separate entity.",
    },
    {
      title: "Two to fifty partners",
      body: "An LLC is the most common path for small and mid-size joint ventures.",
    },
    {
      title: "Personal-trust partnerships",
      body: "General or limited partnership when the relationship is personal — with the GAFI partnerships capital floor.",
    },
    {
      title: "Larger projects or share structures",
      body: "A joint-stock company when you need issued capital and a shareholder framework.",
    },
  ],
  chooseCta: "Help me choose a company type",
  costHeading: "Egypt company formation cost — what you actually pay",
  costLead: "There is no single fixed invoice. Cost usually splits into separate items we clarify after reviewing your company type and activity.",
  costItems: [
    {
      title: "Capital to deposit",
      body: "Depends on form: owner-set for sole proprietorships; at least EGP 1,000 fully deposited for a one-person company; no general GAFI minimum listed for LLCs; at least EGP 300,000 on the partnerships path; issued capital from EGP 250,000 for joint-stock with 10% / 25% / 100% paid-in stages.",
    },
    {
      title: "Government procedure fees",
      body: "Typically tied to GAFI filing, name clearance, notarisation and related official charges — they change with official updates.",
    },
    {
      title: "Activity licences / prior approvals",
      body: "Regulated activities may need competent-authority consent before or after formation. That is separate from base incorporation fees.",
    },
    {
      title: "File preparation and coordination",
      body: "Advisory and coordination fees depend on company type, partner nationalities and document readiness — confirmed before work starts.",
    },
  ],
  costNote: "We do not present market rumours as official fees. Any quote is built from your company type and activity against current GAFI requirements.",
  costCta: "Request a cost estimate for your file",
  servicesIncludedHeading: "What ETEFORM’s formation service covers",
  servicesIncludedLead: "We focus on advisory and procedure coordination within a clear agreed scope — without promising third-party approvals.",
  servicesIncluded: [
    {
      title: "Legal-form assessment",
      body: "Review partners, nationalities and activity, then recommend the form that fits published GAFI rules.",
    },
    {
      title: "Tailored document list",
      body: "A checklist for your company type only — not every form on the portal.",
    },
    {
      title: "Contracts and papers coordination",
      body: "Help prepare POAs, contracts and supporting documents for the correct filing channel.",
    },
    {
      title: "Registration follow-through",
      body: "Coordinate GAFI filing and related commercial-register and tax registration steps within scope.",
    },
    {
      title: "Post-incorporation orientation",
      body: "Explain typical next obligations such as books and tax deadlines — without guaranteeing bank or licence outcomes.",
    },
  ],
  servicesIncludedCta: "Discuss your service scope",
  foreignersHeading: "Egypt company formation for foreigners",
  foreignersParas: [
    "Foreign investors can incorporate in Egypt and participate in many economic activities under investment law and activity-specific rules.",
    "Expect a valid passport, investor identification forms, and possibly a valid residence permit for a foreign agent. Some activities need prior competent-authority approval.",
    "We review nationalities and activity before preparing the file, and confirm whether filing runs through the electronic portal and/or the Investor Services Centre.",
  ],
  foreignersCta: "Consult us as a foreign founder",
  abroadHeading: "Egypt company formation for Egyptians abroad",
  abroadParas: [
    "If you are Egyptian and live outside Egypt, many formation steps can be coordinated through a digitised power of attorney that expressly authorises company formation, together with valid ID.",
    "We help you select the legal form, prepare the document list, and coordinate with local specialists within the agreed scope — without requiring you to attend every step in person when the path allows remote handling.",
  ],
  abroadCta: "Start while you are abroad",
  industriesHeading: "Sectors we commonly help incorporate",
  industriesLead: "We support formation files across common sectors — and flag early if an activity is regulated and needs special consent.",
  industries: [
    {
      title: "Trade and distribution",
      body: "Import, supply and general trading companies within permitted objects.",
    },
    {
      title: "Services and consulting",
      body: "Professional and advisory businesses — subject to regulated-profession limits.",
    },
    {
      title: "Technology and e-commerce",
      body: "Software, platforms and online stores that need a registered entity to contract and invoice.",
    },
    {
      title: "Industry and manufacturing",
      body: "Production projects that may need extra approvals depending on location and activity.",
    },
    {
      title: "Education and training",
      body: "Entities delivering education or training under the licences required for the activity.",
    },
    {
      title: "Tourism and hospitality",
      body: "Tourism and hospitality ventures that often need sector approvals before or after formation.",
    },
  ],
  industriesCta: "Tell us about your activity",
  requirementsHeading: "General requirements before opening a file",
  requirementsLead: "Details vary by company type, but most files need clarity on these points before filing.",
  requirements: [
    "Confirm legal form, founder count and nationalities.",
    "Choose a trade name and obtain name-clearance when required.",
    "Prepare IDs and digitised POAs when filing through an agent.",
    "Provide and deposit capital with a bank certificate when the form requires it.",
    "Appoint legal counsel and an auditor when capital-company rules require them.",
    "Obtain competent-authority approval if the activity needs prior consent.",
  ],
  requirementsNote: "Free zones, in-kind shares or conversions between forms may add documents or approvals.",
  requirementsCta: "Get your requirements list",
  documentsHeading: "Documents commonly needed for Egypt company formation",
  documentsLead: "A starter checklist that appears across many GAFI files. Your final list depends on type, nationality and activity.",
  documents: [
    "Valid ID (national ID for Egyptians / passport for foreigners).",
    "Digitised POA that expressly authorises company formation when using an agent.",
    "Commercial-registry name clearance when required for the legal form.",
    "Bank certificate for capital deposit when the form requires it.",
    "Investor identification forms for foreign partners or managers.",
    "Auditor extract or acceptance addressed to GAFI when required for capital companies.",
    "Valid Bar card for contract authentication when needed, plus Appeal-level legal counsel details for certain types.",
    "Competent-authority approval for regulated activities.",
    "In-kind share valuation report when contributing non-cash capital.",
  ],
  documentsNote: "After you pick a type, we send a tailored step-by-step checklist.",
  documentsCta: "Request the document list",
  processHeading: "How Egypt company formation works with ETEFORM",
  processLead: "A practical path from first contact to a filing-ready pack — with government fees kept under your control.",
  process: [
    {
      n: "01",
      title: "Initial consultation",
      body: "Share activity, partner count, nationalities and preferred form — or ask us to recommend — and confirm whether prior approvals apply.",
    },
    {
      n: "02",
      title: "Form and cost confirmation",
      body: "We lock the company type and outline expected cost components (capital, government fees, service fees) before payment.",
    },
    {
      n: "03",
      title: "Document preparation",
      body: "You receive a clear list and we help prepare POAs, IDs, name clearance and capital deposit evidence when required.",
    },
    {
      n: "04",
      title: "GAFI filing",
      body: "We coordinate filing through the electronic portal and/or Investor Services Centre according to your type.",
    },
    {
      n: "05",
      title: "Incorporation documents",
      body: "We follow through to registration papers, then outline commercial-register, tax and post-incorporation next steps.",
    },
  ],
  processCta: "Start step one",
  timelineHeading: "How long does incorporation take?",
  timelineLead: "Timing depends on document readiness, company type, activity approvals and filing channel.",
  timelineCards: [
    {
      title: "Complete electronic files",
      body: "When papers are ready and no complex prior approvals apply, many formation steps can move relatively quickly through the GAFI portal — without a fixed promise for every case.",
    },
    {
      title: "Approvals or in-kind shares",
      body: "Regulated activities, in-kind valuations or free-zone procedures can extend the timeline until consents issue.",
    },
    {
      title: "Client-side timing",
      body: "Delayed POAs, bank certificates or partner data are the most common reasons files stretch.",
    },
  ],
  timelineNote: "We share a realistic timing estimate for your file after reviewing documents — not a blanket guarantee.",
  timelineCta: "Ask about your timeline",
  registerTaxHeading: "Commercial register and tax card",
  registerTaxParas: [
    "After GAFI incorporation, companies usually complete commercial-register entry and registration with the Egyptian Tax Authority to obtain a tax card and tax ID under the rules in force.",
    "ETEFORM helps you understand and coordinate these steps within service scope, based on published official requirements.",
  ],
  gafiHeading: "General Authority for Investment and Free Zones (GAFI)",
  gafiParas: [
    "GAFI is the central authority that runs many company-formation services for investors in Egypt, including electronic pathways and the Investor Services Centre.",
    "Formation services differ by legal form (sole proprietorship, one-person company, LLC, partnerships, joint-stock). We match your file to the published service and re-check updates before filing.",
  ],
  onlineHeading: "Online company formation in Egypt",
  onlineParas: [
    "GAFI’s electronic portal supports account creation, document upload, card payment where applicable, and electronic signing according to company type.",
    "Some types are portal-only; others also allow the Investor Services Centre. We specify the channel in your checklist.",
  ],
  bankHeading: "Opening a company bank account",
  bankParas: [
    "Incorporation is a GAFI legal process; business-account approval is the bank’s decision after its own KYC and document checks.",
    "We can orient you on typical post-incorporation papers banks request — without guaranteeing any bank’s approval.",
  ],
  bankNote: "We do not promise bank approval or a fixed account-opening timeline.",
  accountingHeading: "Accounting and tax after incorporation",
  accountingParas: [
    "After registration, companies usually need organised books, tax filing calendars, and an auditor when the legal form requires one.",
    "We outline the basics and can point you to local specialists when needed — this is not a substitute for licensed tax advice on your specific case.",
  ],
  postHeading: "After incorporation",
  postLead: "Once company papers issue, focus on clean operations before you expand.",
  postItems: [
    {
      title: "Official company documents",
      body: "Keep the articles, commercial-register extract, tax card and any formation decisions.",
    },
    {
      title: "Banking and payments",
      body: "Submit whatever identity and activity evidence the bank requests — the decision is theirs.",
    },
    {
      title: "Ongoing obligations",
      body: "Track tax returns, social insurance if you hire, and register renewals.",
    },
    {
      title: "Structure later",
      body: "You can explore converting the form or increasing capital as the business grows under applicable procedures.",
    },
  ],
  whyHeading: "Why choose ETEFORM for Egypt company formation?",
  whyLead: "A UK company registered since 2015 (CRN 09613257), with operating entities in the United Kingdom and the UAE, plus Arabic and English support — coordinating Egyptian formation files without claiming an Egyptian branch or law-firm status.",
  whyItems: [
    {
      title: "International formation experience since 2015",
      body: "Eteform.com Ltd is a UK company (CRN 09613257) with more than a decade in cross-border company formation services.",
    },
    {
      title: "UK and UAE entities",
      body: "We operate through our United Kingdom and UAE entities and coordinate Egyptian formation files with local specialists within scope — without claiming a non-existent Egyptian branch.",
    },
    {
      title: "Arabic and English support",
      body: "Clear communication for Egyptian, foreign and Gulf founders in the language that fits them.",
    },
    {
      title: "Transparency before payment",
      body: "We clarify legal form, documents and cost components before government fees or service fees are paid.",
    },
    {
      title: "Separate from UK Ltd-from-Egypt",
      body: "This page is for Egyptian entities. UK Limited for founders in Egypt has its own page.",
    },
  ],
  whyAboutLabel: "About ETEFORM",
  whyAboutHref: "/about",
  whyCta: "Talk to the formation team",
  formHeading: "Request a company formation consultation",
  formLead: "Tell us about your project and we will help you review the right company type, services and expected formation costs.",
  formNameLabel: "Full name",
  formEmailLabel: "Email",
  formPhoneLabel: "Phone or WhatsApp",
  formNationalityLabel: "Nationality",
  formResidenceLabel: "Country of residence",
  formActivityLabel: "Business activity",
  formFoundersLabel: "Number of founders",
  formCompanyTypeLabel: "Company type",
  formCompanyTypeOptions: [
    { value: "sole", label: "Sole proprietorship" },
    { value: "one-person", label: "One-person company" },
    { value: "llc", label: "Limited liability company (LLC)" },
    { value: "general-partnership", label: "General partnership" },
    { value: "limited-partnership", label: "Limited partnership" },
    { value: "joint-stock", label: "Joint-stock company" },
    { value: "help-choose", label: "I need help choosing a company type" },
  ],
  formMessageLabel: "More details about your project",
  formSubmit: "Get a quotation",
  formAltCta: "Contact us on WhatsApp",
  formPrivacy: "Your details are used to contact you about this consultation request under our privacy policy.",
  formSuccessTitle: "Thank you for contacting ETEFORM",
  formSuccessBody: "We received your request and our team will follow up on your formation file.",
  faqsHeading: "Egypt company formation FAQs",
  faqs: [
    {
      q: "Sole proprietorship vs one-person company?",
      a: "A sole proprietorship is an individual trader with personal liability. A one-person company is a limited-liability entity with a full capital deposit of at least EGP 1,000 under the published GAFI service rules.",
    },
    {
      q: "How much does Egypt company formation cost?",
      a: "Cost is not one number: capital deposit if required, government procedure fees, activity licences and preparation fees. We itemise components on WhatsApp or via the form before payment.",
    },
    {
      q: "Minimum partners for an Egyptian LLC?",
      a: "2 to 50 partners. Solo founders usually look at a sole proprietorship or one-person company.",
    },
    {
      q: "Can a foreigner form a company in Egypt?",
      a: "Yes within investment and activity rules. Expect passport evidence, investor ID forms, and possibly residence for a foreign agent. We review nationalities and activity before filing.",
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
      a: "No. Formation is a legal GAFI process; bank onboarding is the bank’s decision. We do not promise approval.",
    },
    {
      q: "What is the OPC minimum capital?",
      a: "Under the published GAFI service requirements: at least EGP 1,000 with a bank certificate for the full deposit.",
    },
    {
      q: "Is there a general LLC capital minimum?",
      a: "No general minimum appears on the GAFI LLC service requirements; a regulated activity may still impose its own floor.",
    },
    {
      q: "What capital applies to partnerships?",
      a: "The published GAFI partnerships formation path requires at least EGP 300,000.",
    },
    {
      q: "What capital applies to a joint-stock company?",
      a: "Issued capital of at least EGP 250,000; pay 10% at formation, reach 25% within three months and 100% within five years, subject to higher floors for regulated activities.",
    },
    {
      q: "Can I incorporate while outside Egypt?",
      a: "Often yes through a digitised POA that authorises company formation, plus valid ID. We clarify what can be handled remotely for your file.",
    },
    {
      q: "What does GAFI do?",
      a: "The General Authority for Investment and Free Zones runs company-formation services and investor pathways, including the electronic portal and Investor Services Centre.",
    },
    {
      q: "Do all activities need prior approval?",
      a: "No. Only activities that the law subjects to competent-authority consent before formation. We check your objects before preparing the file.",
    },
    {
      q: "General vs limited partnership?",
      a: "In a general partnership, partners typically bear personal and joint liability. In a limited partnership, general partners manage while limited partners contribute capital with liability limited according to their status.",
    },
    {
      q: "Is ETEFORM an Egyptian law firm?",
      a: "No. We are a UK company (Eteform.com Ltd — CRN 09613257) providing formation advisory and coordination through our UK and UAE entities, working with local specialists when needed within scope.",
    },
    {
      q: "Do you have an office in Egypt?",
      a: "Our operating entities are in the United Kingdom and the UAE. We coordinate Egyptian formation files without claiming an Egyptian branch.",
    },
    {
      q: "What happens after the commercial register issues?",
      a: "Typically complete the tax card, organise accounts, apply to a bank if needed, and meet ongoing deadlines. We outline steps for your file.",
    },
    {
      q: "Can a sole proprietorship convert later?",
      a: "Conversion or restructuring may be available under applicable procedures. We discuss options when the business grows.",
    },
    {
      q: "What documents do foreigners need?",
      a: "A valid passport, investor ID forms, possibly residence for an agent, plus the papers for the chosen legal form.",
    },
    {
      q: "Are government fees fixed?",
      a: "We do not publish one fee for every file; official charges change by type and updates. We re-check before payment.",
    },
    {
      q: "I want a UK Limited company from Egypt — is this the page?",
      a: "No. Use the UK company formation from Egypt page linked in the expansion section.",
    },
    {
      q: "Do you help with free zones?",
      a: "Free zones may need free-zone board approval before formation and extra papers. We flag whether your objects require that path.",
    },
    {
      q: "Do you guarantee application acceptance?",
      a: "No. Acceptance and timing are decisions of the competent authorities after requirements are met. We focus on a complete, transparent file.",
    },
    {
      q: "How do I start now?",
      a: "WhatsApp us or submit the form with your company type or activity note and partner count. We reply with next steps, documents and cost components.",
    },
  ],
  expansionHeading: "Expand beyond local Egyptian incorporation",
  expansionLead: "Alongside or after your Egyptian entity, you may need other international formation paths.",
  expansionLinks: [
    {
      label: "UK company formation from Egypt",
      href: "/egypt",
    },
    {
      label: "UAE company formation (ETEFORM UAE)",
      href: "https://eteform.ae/en",
      external: true,
    },
    {
      label: "Uzbekistan company formation",
      href: "/uzbekistan-company-formation",
    },
  ],
  finalEyebrow: "YOUR BUSINESS. WITHOUT BORDERS.",
  finalHeading: "Start your Egypt project today",
  finalParas: [
    "Whether you are launching your first venture, incorporating with partners, or planning to invest in the Egyptian market, ETEFORM helps you review options and choose a formation path that fits your business.",
    "Request a tailored quotation, review the requirements, documents and costs for your project, and take the first step toward starting operations.",
  ],
  finalPrimary: "Start company formation now",
  finalSecondary: "Get a quotation",
  finalWhatsApp: "Talk to a company formation advisor",
  finalTrust: "Company formation for Egyptians and foreigners · Startup and investor solutions · Arabic and English support",
  sourcesHeading: "Official sources",
  sources: [
    { label: "General Authority for Investment and Free Zones (GAFI)", href: "https://gafi.gov.eg" },
    { label: "GAFI services portal", href: "https://portal.gafi.gov.eg" },
    { label: "Egyptian Tax Authority", href: "https://www.eta.gov.eg" },
    { label: "Egypt Digital Gateway", href: "https://digital.gov.eg" },
  ],
  legalNotice: "ETEFORM provides advisory and coordination services for company formation within the agreed scope. Registration applications, approvals, bank accounts and licences remain subject to the conditions and decisions of the competent authorities in the Arab Republic of Egypt. Requirements and fees may change. This page is general information and is not a substitute for binding legal or tax advice on your specific case.",
  reviewedLabel: "Content last reviewed",
  waMessage: "Hello ETEFORM — I want to form a company in Egypt through GAFI. Please advise on the right company type, documents and cost components.",
};

/** Locale-aware company types from the active content object. */
export function getEgyptCompanyTypes(locale: SiteLocale): EgyptCompanyType[] {
  return getEgyptCompanyFormationContent(locale).types;
}

/** Convenience alias: Arabic types list (prefer getEgyptCompanyTypes(locale) in UI). */
export const EGYPT_COMPANY_TYPES: EgyptCompanyType[] = CONTENT_AR.types;

export function getEgyptCompanyFormationContent(
  locale: SiteLocale,
): EgyptFormationContent {
  return locale === "en" ? CONTENT_EN : CONTENT_AR;
}
