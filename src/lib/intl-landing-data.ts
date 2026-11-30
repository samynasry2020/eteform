import type { IntlLandingData } from "@/components/marketing/intl-landing-page";

const sharedRelated = [
  { href: "/services/uk", label: { ar: "جميع الخدمات الدولية", en: "All international services" } },
  { href: "/packages", label: { ar: "الباقات والأسعار", en: "Packages & pricing" } },
  { href: "/compare-packages", label: { ar: "مقارنة الباقات", en: "Compare packages" } },
];

export const intlLandingPages: Record<string, IntlLandingData> = {
  "us-llc-full-package": {
    slug: "us_llc_full",
    category: { ar: "تأسيس دولي", en: "International formation" },
    h1: {
      ar: "تأسيس LLC أمريكية — باقة متكاملة",
      en: "US LLC Full Package — Form Your American Company",
    },
    lead: {
      ar: "أسّس شركتك في أمريكا خلال أسابيع — باقة متكاملة تشمل التسجيل + EIN + Registered Agent + Operating Agreement + مساعدة فتح حساب بنكي. الأنسب لرواد الأعمال والبائعين على Amazon وShopify.",
      en: "Form your US LLC in weeks — a complete package including registration, EIN, Registered Agent, Operating Agreement, and bank account opening assistance. Ideal for entrepreneurs, Amazon sellers, and Shopify store owners.",
    },
    price: { ar: "$499", en: "$499" },
    features: {
      ar: [
        "تسجيل LLC في أي ولاية أمريكية",
        "EIN (الرقم الضريبي الفيدرالي) من IRS",
        "Registered Agent لمدة سنة كاملة",
        "Operating Agreement مخصص",
        "مساعدة فتح حساب بنكي تجاري (Mercury / Wise / Relay)",
        "دعم عربي على مدار الساعة",
        "المستندات رقمية جاهزة للاستخدام",
      ],
      en: [
        "LLC registration in any US state",
        "EIN (Federal Tax ID) from IRS",
        "Registered Agent for one full year",
        "Custom Operating Agreement",
        "Bank account opening assistance (Mercury / Wise / Relay)",
        "Arabic support around the clock",
        "Digital documents ready to use",
      ],
    },
    sections: [
      {
        title: "لماذا LLC أمريكية؟",
        body: "شركة LLC هي الشكل القانوني الأشهر والأكثر مرونة في أمريكا. توفر لك مسؤولية محدودة، مرونة في الإدارة، ومزايا ضريبية عند العمل مع عملاء أمريكيين. Stripe وAmazon وShopify تقبل LLC بشكل مباشر، وهو ما يفوق بشكل كبير قبول بعض Jurisdictions الأخرى.",
      },
      {
        title: "ما الذي تتضمنه الباقة بالتفصيل؟",
        bullets: [
          "Files of Organisation — تقديم الطلب لسجل الولاية",
          "EIN Number — الرقم الضريبي الفيدرالي من IRS",
          "Registered Agent — وكيل معتمد في الولاية لمدة سنة",
          "Operating Agreement — الاتفاقية الداخلية للشركة",
          "Bank Account Guidance — إرشاد لفتح حساب في Mercury أو Wise أو Relay",
          "Digital Document Pack — جميع المستندات رقمية جاهزة",
        ],
      },
      {
        title: "مدة التأسيس والخطوات",
        body: "عادة يتم التأسيس خلال 5-10 أيام عمل حسب الولاية. الخطوات: اختيار الولاية، تجهيز المستندات، التقديم، استلام EIN، تفعيل Registered Agent، وفتح الحساب البنكي. فريقنا يتولى كل خطوة نيابة عنك.",
      },
      {
        title: "الولايات الأكثر شيوعاً للتأسيس",
        bullets: [
          "Wyoming — أرخص ولاية، لا ضريبة دخل ولاية، خصوصية عالية",
          "Delaware — الأشهر للشركات الناشئة، محكمة أعمال متخصصة",
          "Florida — بدون ضريبة دخل شخصية، مناسب للتجارة الإلكترونية",
          "Colorado — رسوم منخفضة، بيئة متحمسة للشركات التقنية",
        ],
      },
      {
        title: "من يحتاج LLC أمريكية؟",
        bullets: [
          "بائع على Amazon US أو Shopify يحتاج حساب US",
          "صاحب SaaS يريد فتح Stripe في أمريكا",
          "مستشار يقدم خدمات لعملاء أمريكيين",
          "شركة تريد التوسع في السوق الأمريكي",
          "مستثمر يريد كياناً أمريكياً لأصوله",
        ],
      },
      {
        title: "ما بعد التأسيس — أول 90 يوماً",
        body: "بعد استلام EIN ومستندات LLC، افتح حساباً بنكياً تجارياً. راقب متطلبات الامتثال السنوي في الولاية (Annual Report). إذا كانت الشركة نشطة، قد تحتاج لتقديم إقرار ضريبي فيدرالي. فريقنا يساعدك على كل خطوة.",
      },
    ],
    faqs: [
      { id: "usllc1", question: "هل أحتاج للإقامة في أمريكا لتأسيس LLC؟", answer: "لا. يمكنك تأسيس LLC كـ non-resident بالكامل. Registered Agent يكون في الولاية نيابة عنك." },
      { id: "usllc2", question: "ما الفرق بين LLC وC-Corp؟", answer: "LLC أبسط في الإدارة والضرائب ومناسب للمؤسسين الفرديين. C-Corp مناسب لمن يريد استثمارات VC وإصدار أسهم. ننصح LLC لمعظم رواد الأعمال." },
      { id: "usllc3", question: "كم تستغرق عملية التأسيس؟", answer: "عادة 5-10 أيام عمل حسب الولاية. بعض الولايات مثل Wyoming أسرع (2-3 أيام)." },
      { id: "usllc4", question: "هل يمكنني فتح حساب Stripe مع LLC؟", answer: "نعم. LLC أمريكية مقبولة من Stripe بشكل مباشر. ستحتاج EIN ومستندات التأسيس." },
      { id: "usllc5", question: "ما هي الرسوم السنوية بعد التأسيس؟", answer: "تختلف حسب الولاية: Annual Report fees + Registered Agent renewal. عادة $100-300 سنوياً." },
    ],
    relatedLinks: [
      ...sharedRelated,
      { href: "/uk-company-formation", label: { ar: "خطوات تسجيل Ltd", en: "UK Ltd registration" } },
      { href: "/services/offshore", label: { ar: "شركات Offshore", en: "Offshore companies" } },
    ],
  },

  "uae-full-package": {
    slug: "uae_full",
    category: { ar: "الإقامة والاستثمار", en: "Residency & investment" },
    h1: {
      ar: "تأسيس شركة الإمارات + إقامة المستثمر — باقة متكاملة",
      en: "UAE Company + Investor Visa Full Package",
    },
    lead: {
      ar: "أسّس شركتك في الإمارات واحصل على إقامة المستثمر وفتح حساب بنكي — باقة شاملة من A إلى Z. Mainland أو Free Zone حسب نشاطك.",
      en: "Set up your UAE company and get an Investor Visa + bank account — a complete A-to-Z package. Mainland or Free Zone based on your activity.",
    },
    price: { ar: "AED 12,500", en: "AED 12,500" },
    features: {
      ar: [
        "تأسيس شركة LLC في الإمارات (Mainland أو Free Zone)",
        "Investor Visa لمدة 2-3 سنوات",
        "مساعدة في Family Visa",
        "فتح حساب بنكي تجاري (Emirates NBD / RAK Bank)",
        "رخصة النشاط التجاري",
        "مسجل تجاري + ختم رسمي",
        "دعم عربي متخصص",
      ],
      en: [
        "UAE LLC formation (Mainland or Free Zone)",
        "Investor Visa for 2-3 years",
        "Family Visa assistance",
        "Business bank account (Emirates NBD / RAK Bank)",
        "Trade license",
        "Commercial registration + official stamp",
        "Specialised Arabic support",
      ],
    },
    sections: [
      {
        title: "لماذا الإمارات؟",
        body: "الإمارات بيئة أعمال ممتازة: لا ضريبة دخل شخصية، موقع استراتيجي بين شرق وغرب العالم، بنية تحتية عالمية، وسمعة تجارية قوية. إقامة المستثمر تمنحك الإقامة والعمل بشكل قانوني مع إمكانية جلب العائلة.",
      },
      {
        title: "Mainland أم Free Zone؟",
        bullets: [
          "Mainland — تعمل في جميع أنحاء الإمارات بدون قيود. تحتاج مكتب فعلي.",
          "Free Zone — مزايا ضريبية إضافية وسهولة في التأسيس. بعض القيود على العمل خارج المنطقة.",
          "ننصح Mainland للتجارة والخدمات المباشرة، وFree Zone للشركات التقنية والتجارة الإلكترونية.",
        ],
      },
      {
        title: "الخطوات من الطلب حتى الإقامة",
        bullets: [
          "اختيار نوع الشركة والمنطقة",
          "تقديم المستندات (جواز سفر + إثبات عنوان)",
          "الحصول على موافقات النشاط من الجهة الرسمية",
          "الحصول على Trade License",
          "تقديم طلب Investor Visa",
          "استلام الإقامة وفتح الحساب البنكي",
        ],
      },
      {
        title: "ما بعد التأسيس",
        body: "بعد استلام الترخيص والإقامة، افتح حساباً بنكياً تجارياً. راقب تجديد الترخيص سنوياً ومتطلبات التوظيف إن وجدت. فريقنا يساعدك في الامتثال المستمر.",
      },
    ],
    faqs: [
      { id: "uae1", question: "كم تستغرق عملية التأسيس؟", answer: "عادة 2-4 أسابيع من تاريخ تقديم المستندات الكاملة." },
      { id: "uae2", question: "هل يمكنني جلب عائلتي؟", answer: "نعم. Investor Visa تمنحك إمكانية استخراج Family Visa للزوج والأولاد." },
      { id: "uae3", question: "Mainland أم Free Zone — ما الأفضل؟", answer: "يعتمد على نشاطك. نحدد لك الأنسب خلال الاستشارة المجانية." },
      { id: "uae4", question: "ما هي التكاليف السنوية بعد التأسيس؟", answer: "تجديد الترخيص + الإقامة + عنوان المكتب. نقدم لك تقدير شامل." },
    ],
    relatedLinks: [
      ...sharedRelated,
      { href: "/services/saudi", label: { ar: "تأسيس شركة السعودية", en: "Saudi company" } },
      { href: "/services/offshore", label: { ar: "RAK ICC", en: "RAK ICC" } },
    ],
  },

  "saudi-full-package": {
    slug: "saudi_full",
    category: { ar: "الإقامة والاستثمار", en: "Residency & investment" },
    h1: {
      ar: "تأسيس شركة السعودية + إقامة المستثمر — باقة متكاملة",
      en: "Saudi Company + Investor Visa Full Package",
    },
    lead: {
      ar: "أسّس LLC أو SARL في السعودية واحصل على Investor Visa ورخصة MISA — باقة شاملة مع خدمات ما بعد التأسيس.",
      en: "Form an LLC or SARL in Saudi Arabia with Investor Visa and MISA License — a complete package with post-incorporation support.",
    },
    price: { ar: "SAR 15,000", en: "SAR 15,000" },
    features: {
      ar: [
        "تأسيس LLC / SARL في السعودية",
        "Investor Visa (الإقامة)",
        "رخصة الاستثمار من MISA",
        "سجل تجاري من وزارة التجارة",
        "شهادة الغرفة التجارية",
        "فتح حساب بنكي تجاري",
        "خدمات ما بعد التأسيس",
      ],
      en: [
        "LLC / SARL formation in Saudi Arabia",
        "Investor Visa (residency)",
        "MISA Investment License",
        "Commercial registration from Ministry of Commerce",
        "Chamber of Commerce certificate",
        "Business bank account opening",
        "Post-incorporation services",
      ],
    },
    sections: [
      {
        title: "لماذا السعودية؟",
        body: "السعودية أكبر اقتصاد في المنطقة برؤية 2030 التي تفتح أبواباً جديدة للمستثمرين. فرص هائلة في التقنية، التجارة، والخدمات. إقامة المستثمر تمنحك حق العمل والإقامة مع إمكانية جلب الكوادر.",
      },
      {
        title: "الخطوات والمستندات المطلوبة",
        bullets: [
          "اختيار النشاط التجاري المناسب",
          "تقديم طلب رخصة الاستثمار عبر MISA",
          "تأسيس LLC / SARL لدى وزارة التجارة",
          "الحصول على السجل التجاري وشهادة الغرفة",
          "تقديم طلب Investor Visa",
          "فتح حساب بنكي تجاري",
        ],
      },
      {
        title: "متطلبات ما بعد التأسيس",
        body: "السعودية لها متطلبات محددة: رخصة municipal، تصريح التأمينات الاجتماعية، ومتطلبات الزكاة. فريقنا يساعدك في كل ذلك.",
      },
    ],
    faqs: [
      { id: "ksa1", question: "هل يمكن لغير السعودي تأسيس شركة؟", answer: "نعم. رؤية 2030 فتحت الباب أمام المستثمرين الأجانب بشكل كبير." },
      { id: "ksa2", question: "كم يستغرق التأسيس؟", answer: "عادة 2-4 أسابيع حسب نوع النشاط." },
      { id: "ksa3", question: "ما هي المزايا الضريبية؟", answer: "لا ضريبة دخل شخصية. ضريبة القيمة المضافة 15%." },
    ],
    relatedLinks: [
      ...sharedRelated,
      { href: "/services/uae", label: { ar: "تأسيس شركة الإمارات", en: "UAE company" } },
      { href: "/services/turkey", label: { ar: "تأسيس شركة تركيا", en: "Turkey company" } },
    ],
  },

  "egypt-full-package": {
    slug: "egypt_full",
    category: { ar: "تأسيس دولي", en: "International formation" },
    h1: {
      ar: "تأسيس شركة في مصر — باقة متكاملة",
      en: "Egypt Company Full Package",
    },
    lead: {
      ar: "أسّس شركة محدودة المسؤولية أو مساهمة في مصر — سجل تجاري + بطاقة ضريبية + توثيق + حساب بنكي. باقة شاملة بسعر تنافسي.",
      en: "Form an LLC or joint-stock company in Egypt — commercial register + tax card + notarisation + bank account. A comprehensive package at a competitive price.",
    },
    price: { ar: "EGP 25,000", en: "EGP 25,000" },
    features: {
      ar: [
        "تأسيس شركة LLC أو مساهمة",
        "سجل تجاري من الغرفة التجارية",
        "بطاقة ضريبية من الضرائب المصرية",
        "توثيق عقد التأسيس",
        "فتح حساب بنكي تجاري",
        "شهادة التأسيس",
        "دعم عربي متخصص",
      ],
      en: [
        "LLC or joint-stock company formation",
        "Commercial register from the Chamber of Commerce",
        "Tax card from Egyptian Tax Authority",
        "Notarisation of incorporation documents",
        "Business bank account opening",
        "Certificate of incorporation",
        "Specialised Arabic support",
      ],
    },
    sections: [
      {
        title: "لماذا مصر؟",
        body: "مصر أكبر سوق في شمال أفريقيا بسكان يتجاوزون 100 مليون. تكلفة التأسيس والتشغيل منخفضة جداً مقارنة بالمنطقة. فرص كبيرة في التجارة الإلكترونية، التكنولوجيا، والخدمات.",
      },
      {
        title: "أنواع الشركات في مصر",
        bullets: [
          "شركة ذات مسؤولية محدودة (LLC) — الأكثر شيوعاً للشركات الصغيرة والمتوسطة",
          "شركة مساهمة — للشركات الأكبر التي تريد إصدار أسهم",
          "فرع شركة أجنبية — لشركات تريد التوسع في مصر",
        ],
      },
      {
        title: "الخطوات والمستندات",
        bullets: [
          "اختيار نوع النشاط والهيكل القانوني",
          "إعداد عقد التأسيس والنظام الداخلي",
          "التوثيق لدى الكاتب العدل",
          "التسجيل في الغرفة التجارية",
          "الحصول على البطاقة الضريبية",
          "فتح الحساب البنكي",
        ],
      },
    ],
    faqs: [
      { id: "eg1", question: "هل يمكن لغير المصري تأسيس شركة؟", answer: "نعم. foreigners يمكنهم تأسيس LLC أو فرع شركة أجنبية في مصر." },
      { id: "eg2", question: "كم تستغرق العملية؟", answer: "عادة 2-3 أسابيع من تاريخ تقديم المستندات." },
      { id: "eg3", question: "ما هي التكاليف السنوية؟", answer: "تجديد السجل التجاري + إقرارات ضريبية. تكلفة منخفضة جداً." },
    ],
    relatedLinks: [
      ...sharedRelated,
      { href: "/services/saudi", label: { ar: "تأسيس شركة السعودية", en: "Saudi company" } },
      { href: "/services/uae", label: { ar: "تأسيس شركة الإمارات", en: "UAE company" } },
    ],
  },

  "turkey-full-package": {
    slug: "turkey_full",
    category: { ar: "الإقامة والاستثمار", en: "Residency & investment" },
    h1: {
      ar: "تأسيس شركة تركيا + إقامة المستثمر — باقة متكاملة",
      en: "Turkey Company + Investor Residence Permit Full Package",
    },
    lead: {
      ar: "أسّس Limited Şirketi في تركيا واحصل على Investor Residence Permit — بوابة أوروبا بأسعار معقولة وśćيال سريعة.",
      en: "Form a Limited Şirketi in Turkey with an Investor Residence Permit — your gateway to Europe at an affordable price with fast processing.",
    },
    price: { ar: "$1,200", en: "$1,200" },
    features: {
      ar: [
        "تأسيس Limited Şirketi (شركة محدودة المسؤولية)",
        "Investor Residence Permit (إقامة المستثمر)",
        "رقم ضريبي تركي (Vergi Numarası)",
        "سجل تجاري من الغرفة التجارية",
        "مساعدة فتح حساب بنكي",
        "ترجمة المستندات",
        "دعم عربي كامل",
      ],
      en: [
        "Limited Şirketi (LLC) formation",
        "Investor Residence Permit",
        "Turkish tax number (Vergi Numarası)",
        "Commercial registration from chamber of commerce",
        "Bank account opening assistance",
        "Document translation",
        "Full Arabic support",
      ],
    },
    sections: [
      {
        title: "لماذا تركيا؟",
        body: "تركيا بوابة أوروبا بأسعار معقولة. إقامة المستثمر تمنحك الإقامة القانونية مع إمكانية السفر لمعظم الدول الأوروبية. اقتصاد كبير وفرص واسعة في التجارة والتقنية.",
      },
      {
        title: "خطوات التأسيس",
        bullets: [
          "اختيار النشاط واسم الشركة",
          "إعداد عقد التأسيس والنظام الداخلي للشركة",
          "التسجيل لدى إدارة السجل التجاري",
          "الحصول على الرقم الضريبي",
          "فتح حساب بنكي",
          "تقديم طلب Investor Residence Permit",
        ],
      },
      {
        title: "الإقامة والاستفادات",
        body: "Investor Residence Permit تمنحك الإقامة لمدة سنة قابلة للتجديد. يمكنك العمل والإقامة قانونياً، وفتح حساب بنكي، والاستفادة من الخدمات العامة. يمكن تحويلها لإقامة دائمة بعد 5 سنوات.",
      },
    ],
    faqs: [
      { id: "tr1", question: "هل يمكنني العمل في تركيا مع الإقامة؟", answer: "نعم. Investor Residence Permit تمنحك حق العمل والإقامة قانونياً." },
      { id: "tr2", question: "كم تستغرق عملية التأسيس؟", answer: "عادة 1-2 أسابيع للتأسيس + 2-4 أسابيع للإقامة." },
      { id: "tr3", question: "هل يمكنني جلب عائلتي؟", answer: "نعم. يمكنك استخراج إقامة للزوج والأولاد." },
      { id: "tr4", question: "ما هي الحد الأدنى للاستثمار؟", answer: "لا يوجد حد أدنى رسمي لتأسيس LLC. ننصح بميزانية تشغيل مناسبة." },
    ],
    relatedLinks: [
      ...sharedRelated,
      { href: "/services/georgia", label: { ar: "تأسيس شركة جورجيا", en: "Georgia company" } },
      { href: "/services/uae", label: { ar: "تأسيس شركة الإمارات", en: "UAE company" } },
    ],
  },

  georgia: {
    slug: "georgia_llc",
    category: { ar: "الإقامة والاستثمار", en: "Residency & investment" },
    h1: {
      ar: "تأسيس شركة في جورجيا — باقة متكاملة",
      en: "Georgia Company Formation — Full Package",
    },
    lead: {
      ar: "جورجيا من أكثر الدول سهولة وسرعة للتأسيس — تأسيس خلال أيام، ضرائب منخفضة، وإقامة مستثمر سهلة. الأنسب للمبتدئين والشركات الناشئة.",
      en: "Georgia is one of the fastest and easiest countries to form a company in — incorporation within days, low taxes, and easy investor residence. Ideal for beginners and startups.",
    },
    price: { ar: "$699", en: "$699" },
    features: {
      ar: [
        "تأسيس سريع ورخيص في جورجيا (5-7 أيام)",
        "لا حاجة لحضور شخصي",
        "Investor Residence Permit",
        "رقم ضريبي وسجل تجاري",
        "مساعدة فتح حساب بنكي",
        "ضريبة دخل منخفضة (15%)",
        "دعم عربي",
      ],
      en: [
        "Fast and affordable formation in Georgia (5-7 days)",
        "No need to attend in person",
        "Investor Residence Permit",
        "Tax ID and commercial registration",
        "Bank account opening assistance",
        "Low income tax (15%)",
        "Arabic support",
      ],
    },
    sections: [
      {
        title: "لماذا جورجيا؟",
        body: "جورجيا من أكثر الدول سهولة في التأسيس: لا حاجة لحضور شخصي، تأسيس خلال أيام، ضرائب منخفضة (15% ضريبة الدخل)، وإقامة المستثمر سهلة. مثالية للمبتدئين والشركات الناشئة.",
      },
      {
        title: "مقارنة سريعة",
        bullets: [
          "التأسيس عن بُعد خلال 5–7 أيام",
          "تكلفة منخفضة نسبياً للمبتدئين",
          "ضريبة شركات حوالي 15%",
          "إقامة مستثمر متاحة عبر الشركاء المحليين",
        ],
      },
    ],
    faqs: [
      { id: "geo1", question: "هل أحتاج للحضور شخصياً في جورجيا؟", answer: "لا. التأسيس يمكن أن يتم بالكامل عن بُعد عبر وكيل معتمد." },
      { id: "geo3", question: "هل يمكنني فتح حساب بنكي في جورجيا؟", answer: "نعم. نساعدك في فتح حساب بنكي بعد التأسيس." },
    ],
    relatedLinks: [
      ...sharedRelated,
      { href: "/services/turkey", label: { ar: "تأسيس شركة تركيا", en: "Turkey company" } },
      { href: "/services/offshore", label: { ar: "شركات Offshore", en: "Offshore companies" } },
    ],
  },

  "offshore-companies": {
    slug: "offshore_bvi",
    category: { ar: "تأسيس دولي", en: "International formation" },
    h1: {
      ar: "تأسيس شركات Offshore — BVI وSeychelles وBelize وRAK",
      en: "Offshore Company Formation — BVI, Seychelles, Belize & RAK",
    },
    lead: {
      ar: "أسّس شركة خارجية (Offshore) للخصوصية الضريبية وحماية الأصول — BVI, Seychelles, Belize, أو RAK ICC في الإمارات.",
      en: "Form an offshore company for tax efficiency and asset protection — BVI, Seychelles, Belize, or RAK ICC in the UAE.",
    },
    price: { ar: "من $1,200 إلى $2,500", en: "From $1,200 to $2,500" },
    features: {
      ar: [
        "تأسيس شركة في BVI أو Seychelles أو Belize أو RAK",
        "Registered Agent لمدة سنة كاملة",
        "شهادة التأسيس والنظام الأساسي",
        "مساعدة فتح حساب بنكي دولي",
        "خصوصية عالية لבעלי الشركة",
        "لا ضريبة أرباح على النشاط الخارجي",
        "إدارة مبسّطة ومتطلبات منخفضة",
      ],
      en: [
        "Company formation in BVI, Seychelles, Belize, or RAK",
        "Registered Agent for one full year",
        "Certificate of Incorporation and Memorandum",
        "International bank account opening assistance",
        "High privacy for company owners",
        "No tax on offshore profits",
        "Simplified administration and low requirements",
      ],
    },
    sections: [
      {
        title: "ما هي الشركة Offshore؟",
        body: "شركة Offshore هي كيان تجاري مسجّل في دولة أخرى عن دولة الإقامة. تُستخدم لحماية الأصول، كفاءة ضريبية، وخصوصية مالية. BVI وSeychelles هما الخياران الأكثر شيوعاً عالمياً.",
      },
      {
        title: "مقارنة Jurisdictions",
        bullets: [
          "BVI — الأكثر ثقة والسمعة. مناسب للشركات الكبيرة ($2,500)",
          "Seychelles — خيار اقتصادي مع خصوصية جيدة ($1,500)",
          "Belize — أرخص خيار Offshore مع بنية تحتية جيدة ($1,200)",
          "RAK ICC — خيار إماراتي offshore بمعايير عالمية ($1,800)",
        ],
      },
      {
        title: "متى تحتاج شركة Offshore؟",
        bullets: [
          "حماية الأصول من المخاطر القانونية في بلد الإقامة",
          "إدارة استثمارات دولية من كيان واحد",
          "تجارة دولية مع عملاء في عدة دول",
          "خصوصية مالية أعلى",
        ],
      },
    ],
    faqs: [
      { id: "off1", question: "هل شركات Offshore قانونية؟", answer: "نعم. هي أدوات قانونية معتمدة عالمياً. الشريحة الضريبية في بلد الإقامة هي المسئولة عن الإقرار." },
      { id: "off2", question: "أي Jurisdiction هو الأفضل؟", answer: "يعتمد على هدفك. BVI للسمعة، Seychelles للتوازن، Belize للتكلفة، RAK لقربها من المنطقة." },
      { id: "off3", question: "هل يمكنني فتح حساب بنكي؟", answer: "نعم. نساعدك في فتح حساب في بنوك تقبل شركات Offshore." },
    ],
    relatedLinks: [
      ...sharedRelated,
      { href: "/uk-company-formation", label: { ar: "خطوات تسجيل Ltd", en: "UK Ltd registration" } },
      { href: "/crypto-fintech-licenses", label: { ar: "تراخيص Crypto", en: "Crypto licenses" } },
    ],
  },

  "crypto-fintech-licenses": {
    slug: "crypto_license",
    category: { ar: "التراخيص", en: "Licensing" },
    h1: {
      ar: "تراخيص العملات الرقمية والفنتك — تبادل وخدمات دفع",
      en: "Crypto & Fintech Licenses — Exchange and Payment Services",
    },
    lead: {
      ar: "احصل على ترخيص لتبادل العملات الرقمية أو خدمات الدفع في أفضل الولايات القضائية — Dubai VARA, BVI, Belize, Seychelles.",
      en: "Get a license for cryptocurrency exchange or payment services in the best jurisdictions — Dubai VARA, BVI, Belize, Seychelles.",
    },
    price: { ar: "من $8,000 إلى $50,000", en: "From $8,000 to $50,000" },
    features: {
      ar: [
        "ترخيص تبادل العملات الرقمية (Crypto Exchange)",
        "ترخيص خدمات الفنتك وخدمات الدفع",
        "خيارات متعددة: Dubai VARA, BVI, Belize, Seychelles",
        "إعداد الملف التقني والمالي",
        "مساعدة في امتثال AML/KYC",
        "دعم مستمر بعد الترخيص",
        "استشارة لاختيار Jurisdiction المناسب",
      ],
      en: [
        "Cryptocurrency exchange license",
        "Fintech and payment services license",
        "Multiple options: Dubai VARA, BVI, Belize, Seychelles",
        "Technical and financial file preparation",
        "AML/KYC compliance assistance",
        "Ongoing support after licensing",
        "Consultation to choose the right jurisdiction",
      ],
    },
    sections: [
      {
        title: "لماذا تحتاج ترخيص Crypto؟",
        body: "مع تزايد التنظيم عالمياً، الترخيص أصبح متطلباً أساسياً لمن يريد تشغيل منصة تبادل أو خدمات فنتك. الترخيص يمنحك المصداقية والثقة من العملاء والبنوك.",
      },
      {
        title: "الخيارات المتاحة",
        bullets: [
          "Dubai VARA — أقوى ترخيص في المنطقة. مناسب للمنصات الكبيرة ($15K+)",
          "BVI VASP — ترخيص عالمي مع سمعة قوية ($8K+)",
          "Belize — ترخيص مناسب للشركات الناشئة ($12K+)",
          "Seychelles — ترخيص اقتصادي مع مرونة ($10K+)",
        ],
      },
      {
        title: "الخطوات للحصول على الترخيص",
        bullets: [
          "اختيار Jurisdiction المناسب لنشاطك",
          "إعداد الملف التقني والمالي",
          "تقديم الطلب للجهة التنظيمية",
          "الرد على استفسارات الجهة",
          "الحصول على الترخيص المبدئي",
          "تشغيل المنصة مع الامتثال المستمر",
        ],
      },
    ],
    faqs: [
      { id: "cryp1", question: "أي Jurisdiction هو الأفضل لـ Crypto؟", answer: "يعتمد على الجمهور المستهدف. Dubai للمنطقة العربية، BVI للعالمية، Belize للتكلفة." },
      { id: "cryp2", question: "كم يستغرق الحصول على الترخيص؟", answer: "عادة 2-6 أشهر حسب Jurisdiction وتعقيد النشاط." },
      { id: "cryp3", question: "هل أحتاج لموظفين في Jurisdiction؟", answer: "بعضJurisdictions تتطلب موظفين محليين. نحدد لك المتطلبات بالتفصيل." },
    ],
    relatedLinks: [
      ...sharedRelated,
      { href: "/services/offshore", label: { ar: "شركات Offshore", en: "Offshore companies" } },
      { href: "/packages", label: { ar: "باقات UK", en: "UK packages" } },
    ],
  },

  "ready-files": {
    slug: "ready_files_us",
    category: { ar: "ملفات جاهزة", en: "Ready files" },
    h1: {
      ar: "ملفات جاهزة — Ready Files للتأسيس",
      en: "Ready Files — Pre-filled Formation Pack",
    },
    lead: {
      ar: "تجهيز كامل ملفات التأسيس بشكل جاهز للتقديم مباشرة — جميع الأوراق + النماذج المعبأة + الوثائق المترجمة + دليل خطوة بخطوة.",
      en: "A complete formation file ready to submit — all documents, pre-filled forms, translations, and a step-by-step guide.",
    },
    price: { ar: "$199", en: "$199" },
    features: {
      ar: [
        "جميع الأوراق المطلوبة مجهزة مسبقاً",
        "نماذج معبأة ببياناتك",
        "وثائق مترجمة للإنجليزية",
        "دليل التقديم خطوة بخطوة",
        "قائمة مراجعة شاملة",
        "جاهز للتقديم مباشرة",
        "توفير الوقت والجهد",
      ],
      en: [
        "All required documents pre-prepared",
        "Forms pre-filled with your details",
        "Documents translated to English",
        "Step-by-step submission guide",
        "Comprehensive checklist",
        "Ready to submit immediately",
        "Save time and effort",
      ],
    },
    sections: [
      {
        title: "ما هي Ready Files؟",
        body: "خدمة فريدة توفر لك ملفات تأسيس جاهزة للتقديم. بدلاً من ملء النماذج والبحث عن المستندات الصحيحة، نجهز لك كل شيء مسبقاً. أنسب لمن يريد التأسيس بنفسه مع توفير الوقت.",
      },
      {
        title: "ما الذي تتضمنه الباقة؟",
        bullets: [
          "US LLC: Articles of Organization معبأة + Operating Agreement + نموذج EIN",
          "UK FM: All formation documents + ACSP verification pack",
          "دليل التقديم خطوة بخطوة بالعربية",
          "قائمة مراجعة شاملة للتأكد من اكتمال الملف",
          "ترجمة احترافية لجميع المستندات",
        ],
      },
      {
        title: "كيف تعمل الخدمة؟",
        bullets: [
          "أدخل بياناتك عبر نموذج آمن",
          "نجهز لك الملف الكامل خلال 24-48 ساعة",
          "تحصل على ملف PDF جاهز للتحميل",
          "اتبع الدليل خطوة بخطوة للتقديم",
          "أرسل الملف للجهة المختصة",
        ],
      },
    ],
    faqs: [
      { id: "rf1", question: "هل أحتاج لخبرة سابقة؟", answer: "لا. الدليل مكتوب بطريقة واضحة ومبسّطة تناسب المبتدئين." },
      { id: "rf2", question: "هل الملف جاهز للتقديم فوراً؟", answer: "نعم. الملف جاهز بعد ملء بياناتك وترجمة المستندات." },
      { id: "rf3", question: "ما الفرق بين Ready Files والباقة الكاملة؟", answer: "Ready Files للملف الجاهز فقط، الباقة الكاملة تتضمن التقديم والتمثيل الكامل." },
    ],
    relatedLinks: [
      ...sharedRelated,
      { href: "/uk-company-formation", label: { ar: "خطوات تسجيل Ltd", en: "UK Ltd registration" } },
    ],
  },

  "us-corp-full-package": {
    slug: "us_corp_full",
    category: { ar: "تأسيس دولي", en: "International formation" },
    h1: {
      ar: "تأسيس C-Corp / S-Corp أمريكية — باقة متكاملة",
      en: "US C-Corp / S-Corp Full Package — Form Your American Corporation",
    },
    lead: {
      ar: "أسّس شركة C-Corp أو S-Corp في أمريكا — باقة متكاملة تتضمن التسجيل + EIN + Registered Agent + Corporate Bylaws + Stock Certificates. الأنسب لمن يريد استثمارات VC وإصدار أسهم.",
      en: "Form a C-Corp or S-Corp in the USA — a complete package including registration, EIN, Registered Agent, Corporate Bylaws, and Stock Certificates. Ideal for those seeking VC investment and stock issuance.",
    },
    price: { ar: "$599", en: "$599" },
    features: {
      ar: [
        "تسجيل C-Corp أو S-Corp في أي ولاية أمريكية",
        "EIN (الرقم الضريبي الفيدرالي) من IRS",
        "Registered Agent لمدة سنة كاملة",
        "Corporate Bylaws مخصصة",
        "Stock Certificates جاهزة",
        "مساعدة فتح حساب بنكي تجاري",
        "دعم عربي متخصص",
      ],
      en: [
        "C-Corp or S-Corp registration in any US state",
        "EIN (Federal Tax ID) from IRS",
        "Registered Agent for one full year",
        "Custom Corporate Bylaws",
        "Stock Certificates prepared",
        "Business bank account opening assistance",
        "Specialised Arabic support",
      ],
    },
    sections: [
      {
        title: "C-Corp أم LLC — أيهما تختار؟",
        body: "C-Corp هي الشكل القانوني الأنسب للشركات التي تخطط لاستثمارات VC وإصدار أسهم متعددة الطبقات. إذا كنت تخطط لجذب مستثمرين أو IPO مستقبلاً، C-Corp هي الخيار الصحيح. S-Corp خيار ضريبي متاح لمن يحقق شروطاً معينة.",
      },
      {
        title: "الباقة تشمل بالتفصيل",
        bullets: [
          "Articles of Incorporation — تقديم الطلب لسجل الولاية",
          "EIN Number — الرقم الضريبي الفيدرالي من IRS",
          "Registered Agent — وكيل معتمد في الولاية لمدة سنة",
          "Corporate Bylaws — النظام الداخلي للشركة",
          "Stock Certificates — شهادات أسهم جاهزة",
          "Board Resolutions — قرارات مجلس الإدارة الأولى",
          "Bank Account Guidance — إرشاد لفتح حساب تجاري",
        ],
      },
      {
        title: "متى تختار C-Corp؟",
        bullets: [
          "تخطط لجذب مستثمرين VC أو مستثمرين ملاك",
          "تريد إصدار أسهم متعددة الطبقات",
          "تستهدف IPO مستقبلي",
          "تحتاج هيكلاً مؤسسياً معقداً",
          "تريد الاستفادة من Delaware Court of Chancery",
        ],
      },
      {
        title: "S-Corp — الخيار الضريبي",
        body: "S-Corp هي تصنيف ضريبي (ليس شكاً قانونياً مستقلاً). تسمح بتجنب الازدواجية الضريبية. مناسبة للشركات الصغيرة التي تستوفي شروط العدد والأنواع. نساعدك في تحديد الأفضل لحالتك.",
      },
      {
        title: "ما بعد التأسيس",
        body: "بعد استلام EIN ومستندات الشركة، افتح حساباً بنكياً تجارياً. راقب متطلبات الامتثال السنوي. إذا اخترت S-Corp، قد تحتاج لتقديم Form 2553. فريقنا يساعدك على كل خطوة.",
      },
    ],
    faqs: [
      { id: "ucorp1", question: "ما الفرق بين C-Corp وS-Corp؟", answer: "C-Corp هي الشكل القانوني الأساسي. S-Corp هو تصنيف ضريبي يمكنك التقدم له بعد التأسيس. C-Corp تدفع ضريبة الشركات، S-Corp تمر الأرباح لأصحابها مباشرة." },
      { id: "ucorp2", question: "هل أحتاج للإقامة في أمريكا؟", answer: "لا. يمكنك تأسيس C-Corp كـ non-resident بالكامل. Registered Agent يكون في الولاية." },
      { id: "ucorp3", question: "أي ولاية أفضل لـ C-Corp؟", answer: "Delaware هي الأكثر شيوعاً للشركات الناشئة بسبب محكمة الشركات المتخصصة. Wyoming بديل اقتصادي." },
      { id: "ucorp4", question: "كم تستغرق العملية؟", answer: "عادة 5-10 أيام عمل حسب الولاية." },
    ],
    relatedLinks: [
      ...sharedRelated,
      { href: "/uk-company-formation", label: { ar: "خطوات تسجيل Ltd", en: "UK Ltd registration" } },
      { href: "/crypto-fintech-licenses", label: { ar: "تراخيص Crypto", en: "Crypto licenses" } },
    ],
  },
};

export function getIntlLandingPage(slug: string): IntlLandingData | null {
  return intlLandingPages[slug] || null;
}

export const intlLandingSlugs = Object.keys(intlLandingPages);
