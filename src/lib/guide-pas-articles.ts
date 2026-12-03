import type { LocalGuideArticle } from "@/lib/guide-content";
import {
  europeFormationCompareTableHtml,
  ukCompanyTypesCompareTableHtml,
} from "@/lib/eteform-compare-table";

/** First PAS batch publish (content authored Aug 2026). */
const PUBLISHED = "2026-08-03T12:00:00.000Z";
/** Last substantive edit to this file (git history). */
const MODIFIED = "2026-09-18T03:01:29.000Z";

/**
 * People-also-search style guides — Arabic formation topics with professional
 * comparison tables and contextual Eteform-only inlinks (no path spam).
 */
export const pasGuideArticles: LocalGuideArticle[] = [
  {
    slug: "benefits-uk-company-formation-arabs-2026",
    title: "فوائد إنشاء شركة في بريطانيا 2026 — لماذا يختارها المؤسس العربي؟",
    excerpt:
      "فوائد شركة في بريطانيا لغير المقيم: مسؤولية محدودة، سمعة دولية، مسار Wise Business و Stripe، وباقات شفافة من £450.",
    date: PUBLISHED,
    modified: MODIFIED,
    image: "/generated/guides/photo/benefits-uk-company-formation-arabs-2026-ai.webp",
    imageAlt: "فوائد شركة Ltd للعرب — لندن وEteform 2026",
    nextStepsHtml:
      "إذا كانت الفوائد تناسب هدفك، من مصر ابدأ من <a href=\"/egypt\">تأسيس UK Ltd من مصر</a>، أو المسار العام عبر <a href=\"/uk-company-formation\">خطوات تسجيل Ltd</a> ثم راجع <a href=\"/uk-ltd-for-arabs\">شركة في بريطانيا للعرب</a> و<a href=\"/uk-company-formation-cost\">التكلفة</a>.",
    faqs: [
      {
        question: "هل تسجيل Ltd يمنح إقامة؟",
        answer:
          "لا. التأسيس سجل تجاري منفصل عن التأشيرات. التفاصيل في /uk-ltd-for-arabs.",
      },
      {
        question: "ما أبرز فائدة عملية لغير المقيم؟",
        answer:
          "كيان قانوني منفصل يسهّل الفوترة الدولية ومسارات مثل Wise Business ثم Stripe عند اكتمال الملف — دون خلط ذلك بوعد الإقامة.",
      },
      {
        question: "لماذا Eteform تحديداً؟",
        answer:
          "أسعار معلنة من £450 + £100 حكومي، مسار ACSP بالعربي، ودعم من الطلب للشهادة.",
      },
    ],
    sections: [
      {
        title: "الإجابة المباشرة",
        body: "أبرز فوائد إنشاء شركة في بريطانيا للمؤسس العربي غير المقيم عام 2026: مسؤولية محدودة، رقم شركة رسمي (CRN)، عنوان مسجّل في لندن عند الحاجة، ومسار تشغيلي أوضح للبنوك الرقمية وبوابات الدفع. التأسيس لا يمنح إقامة — لكنه يفصل ذمتك المالية ويمنحك كياناً يُفوتر عالمياً باسم الشركة.",
      },
      {
        title: "فوائد عملية تهمّك",
        bullets: [
          "فصل الذمة المالية عنك شخصياً (Private Limited)",
          "تأسيس عن بُعد عبر وكيل ACSP دون سفر — راجع /acsp",
          "سمعة اختصاص شركة في بريطانيا أمام عملاء وبوابات دفع",
          "مرونة اختيار SIC وإدارة الشركة من بلدك",
          "امتثال سنوي واضح (CS01 وحسابات) يمكن جدولته",
        ],
      },
      {
        title: "لماذا يختار كثير من العرب Eteform؟",
        body: "الفرق العملي ليس في «اسم الوكيل» بل في ما يمكنك التحقق منه قبل الدفع: باقات معلنة، فصل الرسم الحكومي، ودعم عربي حتى استلام الشهادة.",
      },
      {
        title: "متى لا تكون الفائدة كافية؟",
        body: "إذا كان نشاطك محلياً بالكامل داخل بلدك ولا تحتاج كياناً دولياً، قد لا تستحق تكلفة الامتثال السنوي. إذا كان سوقك أمريكياً صرفاً، قارن أولاً مع مسار UK Ltd عبر دليل العرب غير المقيمين قبل الدفع.",
      },
    ],
  },
  {
    slug: "form-uk-company-online-2026",
    title: "تسجيل شركة Ltd أونلاين من المنزل 2026 — بدون سفر وبتحقق ACSP",
    excerpt:
      "كيف يكتمل التقديم الإلكتروني من بلدك: الاسم، المستندات، ACSP، ثم استلام الشهادة — بعد الصفحة التجارية للتأسيس.",
    date: PUBLISHED,
    modified: MODIFIED,
    image: "/generated/guides/photo/form-uk-company-online-2026-ai.webp",
    imageAlt: "تسجيل شركة Ltd أونلاين من المنزل — Eteform",
    nextStepsHtml:
      "بعد تجهيز الجواز وإثبات العنوان ابدأ من <a href=\"/uk-company-formation\">خطوات التسجيل لدى Companies House</a>، أو راجع <a href=\"/acsp\">ACSP</a> و<a href=\"/packages\">الباقات</a>.",
    faqs: [
      {
        question: "هل الإنشاء الأونلاين قانوني لغير المقيم؟",
        answer:
          "نعم عبر وكيل ACSP والتحقق من الهوية عن بُعد. ابدأ بعد تجهيز المستندات من /uk-company-formation.",
      },
      {
        question: "كم يستغرق المسار الأونلاين؟",
        answer:
          "الشركة عادةً تُسجّل خلال 24 ساعة حسب GOV.UK بعد اكتمال الملف والدفع لدى Companies House.",
      },
    ],
    howToSteps: [
      "افحص اسم الشركة بالإنجليزية وتأكد من التوفر",
      "اختر باقة تناسب حاجتك للعنوان المسجّل",
      "ارفع المستندات وأكمل التحقق ACSP",
      "ادفع واستلم Certificate of Incorporation",
    ],
    sections: [
      {
        title: "الإجابة المباشرة",
        body: "هذه الصفحة لمسار التقديم من المنزل بدون سفر — وليست الصفحة التجارية. التسجيل الإلكتروني عبر ACSP: تجهّز الجواز وإثبات العنوان، تختار اسماً متاحاً، ثم تقدّم من /uk-company-formation. الشركة عادةً تُسجّل خلال 24 ساعة حسب GOV.UK بعد اكتمال الملف. لا تحتاج سفراً إلى المملكة المتحدة للتأسيس نفسه.",
      },
      {
        title: "الخطوات بالترتيب",
        bullets: [
          "فحص الاسم وتجنب التشابه مع علامات مسجّلة",
          "اختيار باقة تشمل عنواناً مسجّلاً إن لم تملك عنوان UK — /packages",
          "إدخال المديرين والمساهمين ورمز SIC",
          "التحقق من الهوية عبر مسار ACSP — /acsp",
          "الدفع ثم متابعة Companies House حتى الشهادة",
        ],
      },
      {
        title: "لماذا لا يكفي «التقديم الذاتي»؟",
        body: "بعد ECCTA أصبح التحقق عبر ACSP عملياً إلزامياً لكثير من التقديمات الإلكترونية. التوفير الظاهري في الرسم فقط يضيع إذا رُفض الملف أو عُلّق التحقق.",
      },
      {
        title: "بعد استلام الشهادة",
        body: "احفظ رقم CRN والشهادة رقمياً، ثم خطط للحساب (Wise Business أو Revolut Business غالباً لغير المقيم) والامتثال السنوي. التفاصيل في /uk-banking و/packages.",
      },
    ],
  },
  {
    slug: "uk-company-types-arabs-2026",
    title: "أنواع الشركات في بريطانيا 2026 — أي هيكل يناسب غير المقيم؟",
    excerpt:
      "Ltd مقابل Sole Trader وLLP وPLC: جدول واضح للمؤسس العربي مع توصية Private Limited كخيار افتراضي.",
    date: PUBLISHED,
    modified: MODIFIED,
    image: "/generated/guides/photo/uk-company-types-arabs-2026-ai.webp",
    imageAlt: "أنواع الشركات في بريطانيا — دليل Eteform",
    nextStepsHtml:
      "بعد اختيار Ltd، راجع <a href=\"/company-types\">صفحة أنواع الشركات</a> ثم ابدأ من <a href=\"/uk-company-formation\">خطوات التأسيس</a> أو <a href=\"/order\">طلب التأسيس</a>.",
    faqs: [
      {
        question: "ما أفضل نوع للعرب غير المقيمين؟",
        answer:
          "Private Limited Company (Ltd) في معظم الحالات. التفاصيل على /company-types.",
      },
      {
        question: "هل LLP أفضل للشراكة؟",
        answer:
          "أحياناً للشركاء المهنيين، لكنه أثقل إدارياً. معظم غير المقيمين يبدؤون بـ Ltd ثم يراجعون الهيكل لاحقاً.",
      },
    ],
    sections: [
      {
        title: "الإجابة المباشرة",
        body: "أنواع الشركات في بريطانيا الأشهر: Private Limited (Ltd)، Sole Trader، LLP، وPLC. لغير المقيم العربي يكون Ltd هو الافتراضي لأنه يفصل المسؤولية ويسهّل التعامل البنكي والفوترة الدولية. لا تخلط اختيار الهيكل بوعد الإقامة.",
      },
      {
        title: "جدول المقارنة",
        htmlBody: ukCompanyTypesCompareTableHtml(),
      },
      {
        title: "كيف تختار بسرعة؟",
        body: "إذا كنت فرداً أو شريكاً بنسبة واضحة وتريد مسؤولية محدودة دون تعقيد PLC — اختر Ltd. إذا كان لديك شركاء مهنيون يريدون LLP فافهم الالتزامات المحاسبية أولاً عبر /company-types قبل الدفع.",
      },
    ],
  },
  {
    slug: "open-uk-branch-foreign-company-2026",
    title: "فتح فرع شركة في بريطانيا 2026 — فرع أجنبي أم شركة في بريطانيا جديدة؟",
    excerpt:
      "الفرق بين تسجيل Overseas Company/فرع وبين تأسيس Ltd جديدة — ومتى يكون المسار الثاني أوضح لغير المقيم.",
    date: PUBLISHED,
    modified: MODIFIED,
    image: "/generated/guides/photo/open-uk-branch-foreign-company-2026-ai.webp",
    imageAlt: "فتح فرع شركة في بريطانيا مقابل Ltd جديدة — Eteform",
    nextStepsHtml:
      "معظم المؤسسين العرب يناسبهم Ltd مستقلة: ابدأ من <a href=\"/uk-ltd-for-arabs\">شركة في بريطانيا للعرب</a> أو اطلب استشارة عبر <a href=\"/contact\">التواصل</a>.",
    faqs: [
      {
        question: "هل الفرع أسهل من Ltd جديدة؟",
        answer:
          "ليس دائماً. كثير من العرب يفضّلون Ltd جديدة لوضوح الفوترة والبنوك. ناقش مسارك عبر /contact.",
      },
    ],
    sections: [
      {
        title: "الإجابة المباشرة",
        body: "فتح فرع شركة في بريطانيا يعني غالباً تسجيل وجود لشركة أجنبية (Overseas company) لدى Companies House، وهو مسار مختلف عن تأسيس Private Limited جديدة. كثير من المؤسسين العرب يختارون Ltd مستقلة لسهولة التشغيل مع Wise Business و Stripe لاحقاً — راجع /uk-ltd-for-arabs.",
      },
      {
        title: "فرع أجنبي مقابل Ltd جديدة",
        bullets: [
          "الفرع: يرتبط بالشركة الأم قانونياً ومحاسبياً",
          "Ltd جديدة: كيان بريطاني مستقل برقم CRN",
          "البنوك وبوابات الدفع غالباً أوضح مع Ltd حقيقية",
          "التكلفة والامتثال السنوي يختلفان — قارن على /uk-company-formation-cost",
        ],
      },
      {
        title: "متى تفضّل Ltd عبر Eteform؟",
        body: "إذا كنت تؤسس حضوراً دولياً جديداً وليس فرعاً قانونياً لشركة أم قائمة، فـ Ltd أوضح وأسرع عن بُعد.",
      },
    ],
  },
  {
    slug: "cheapest-company-formation-europe-2026",
    title: "أرخص تأسيس شركة في أوروبا 2026 — هل شركة في بريطانيا ما زالت الأذكى؟",
    excerpt:
      "مقارنة تكلفة عملية: شركة في بريطانيا عبر Eteform مقابل Ireland وEstonia والتقديم الذاتي — دون وعود وهمية.",
    date: PUBLISHED,
    modified: MODIFIED,
    image: "/generated/guides/photo/cheapest-company-formation-europe-2026-ai.webp",
    imageAlt: "أرخص تأسيس شركة في أوروبا — مقارنة تكلفة Eteform",
    nextStepsHtml:
      "احسب السنة الأولى من <a href=\"/uk-company-formation-cost\">صفحة التكلفة</a>، ثم قارن البدائل في <a href=\"/guide/uk-ltd-vs-ireland-estonia\">UK مقابل Ireland/Estonia</a> واختر من <a href=\"/packages\">الباقات</a>.",
    faqs: [
      {
        question: "ما الأرخص فعلاً للعرب؟",
        answer:
          "احسب السنة الأولى كاملة لا رسم اليوم فقط. مسار Eteform من £450 + £100 حكومي غالباً أوضح — /uk-company-formation-cost.",
      },
    ],
    sections: [
      {
        title: "الإجابة المباشرة",
        body: "أرخص تأسيس شركة في أوروبا ليس دائماً أقل رسم حكومي؛ الأذكى لمن يريد فوترة دولية ودعماً عربياً هو غالباً شركة في بريطانيا بشفافية سعرية. في 2026 تبدأ باقات Eteform من £450 + £100 رسوم Companies House. قارن البدائل في الجدول التالي دون الانخداع بـ«أرخص رسم فقط».",
      },
      {
        title: "جدول التكلفة والمنفعة",
        htmlBody: europeFormationCompareTableHtml(),
      },
      {
        title: "أخطاء شائعة عند مطاردة السعر",
        bullets: [
          "تجاهل رسوم العنوان والامتثال السنوي",
          "اختيار ولاية لا تناسب بوابة الدفع التي تحتاجها",
          "الاعتماد على وكيل بلا أسعار معلنة",
        ],
      },
    ],
  },
  {
    slug: "open-uk-ltd-company-guide-2026",
    title: "المستندات المطلوبة لفتح شركة LTD في بريطانيا 2026",
    excerpt:
      "ما الذي تحتاجه قبل الدفع: جواز السفر، إثبات العنوان، الاسم الإنجليزي، SIC، عنوان مسجّل ووكيل ACSP — قائمة عملية للمؤسس العربي.",
    date: PUBLISHED,
    modified: MODIFIED,
    image: "/generated/guides/photo/open-uk-ltd-company-guide-2026-ai.webp",
    imageAlt: "المستندات المطلوبة لفتح شركة LTD في بريطانيا — Eteform 2026",
    nextStepsHtml:
      "بعد تجهيز الأوراق ابدأ من <a href=\"/uk-company-formation\">خطوات تسجيل Ltd</a> أو قارن <a href=\"/packages\">الباقات</a>.",
    faqs: [
      {
        question: "هل LTD و Limited وشركة بريطانية نفس الشيء؟",
        answer:
          "في الاستخدام الشائع نعم يقصدون Private Limited Company. راجع /guide/what-is-uk-british-company-2026.",
      },
      {
        question: "ما المطلوب قبل الدفع؟",
        answer:
          "جواز ساري، إثبات عنوان، اسم إنجليزي متاح، ووكيل ACSP. للتسجيل التجاري استخدم /uk-company-formation.",
      },
    ],
    sections: [
      {
        title: "الإجابة المباشرة",
        body: "هذه الصفحة للمستندات المطلوبة قبل فتح شركة LTD — وليست صفحة التأسيس التجارية. لغير المقيم تحتاج عادة: جواز سفر ساري لكل مدير ومساهم ذي سيطرة، إثبات عنوان حديث، اسماً إنجليزياً متاحاً، وصف نشاط ورمز SIC، وعنواناً مسجّلاً في UK، ثم تحقق هوية عبر ACSP. للبدء بالتسجيل استخدم /uk-company-formation.",
      },
      {
        title: "قائمة المستندات",
        bullets: [
          "جواز سفر ساري لكل مدير ومساهم ذي سيطرة جوهرية",
          "إثبات عنوان حديث (فاتورة خدمات أو كشف بنكي)",
          "اسم إنجليزي متاح لدى Companies House",
          "وصف النشاط ورمز SIC",
          "عنوان مسجّل في المملكة المتحدة — /service/registered-office",
          "تحقق هوية عبر وكيل ACSP — /acsp",
        ],
      },
      {
        title: "ما الذي لا تحتاجه للتأسيس نفسه",
        bullets: [
          "حساب بنكي بريطاني — يأتي بعد الشهادة، راجع /uk-banking",
          "سفر إلى لندن أو إقامة بريطانية",
          "رأس مال مدفوع في بنك UK",
        ],
      },
      {
        title: "من الأوراق إلى التسجيل",
        body: "بعد اكتمال المستندات، مسار التقديم التجاري على /uk-company-formation ثم قارن الباقات على /packages.",
      },
    ],
  },
  {
    slug: "form-usa-company-non-residents-vs-uk-2026",
    title: "تأسيس شركة في أمريكا لغير المقيمين 2026 — ومتى تفضّل شركة في بريطانيا؟",
    excerpt:
      "متى يكون الكيان الأمريكي منطقياً ومتى تبقى الشركة البريطانية أوضح للعرب من حيث التكلفة والتشغيل عن بُعد.",
    date: PUBLISHED,
    modified: MODIFIED,
    image: "/generated/guides/photo/form-usa-company-non-residents-vs-uk-2026-ai.webp",
    imageAlt: "تأسيس شركة أمريكا لغير المقيمين مقابل شركة في بريطانيا — Eteform",
    nextStepsHtml:
      "قارن الأسواق الثلاثة في <a href=\"/services/uk\">UK مقابل الإمارات وأمريكا</a>، وإن اخترت بريطانيا ابدأ من <a href=\"/uk-company-formation\">خطوات تسجيل Ltd</a>.",
    faqs: [
      {
        question: "هل Eteform يؤسس شركات أمريكية؟",
        answer:
          "تركيز Eteform هو شركة في بريطانيا وACSP. لمسار أمريكا تحتاج مزوداً أمريكياً مختصاً؛ نساعدك على توضيح الفروقات عبر /services/uk.",
      },
    ],
    sections: [
      {
        title: "الإجابة المباشرة",
        body: "تأسيس شركة في أمريكا لغير المقيمين (مثل LLC في بعض الولايات) مسار مختلف ضريبياً وبنكياً عن شركة في بريطانيا. إذا كان هدفك أوروبا أو Stripe أو عملاء دوليين بفواتير Ltd، فالشركة البريطانية غالباً أوضح وأرخص للبدء عن بُعد. إذا كان سوقك أمريكياً صرفاً فقد تحتاج كياناً أمريكياً من مزود مختص.",
      },
      {
        title: "مقارنة سريعة UK مقابل USA",
        bullets: [
          "شركة في بريطانيا: ACSP، أسعار معلنة، دعم عربي عبر Eteform",
          "USA LLC: تسجيل ولاية + EIN + بنك أمريكي أصعب لغير المقيم",
          "لا تخلط التأسيس بالتأشيرة في البلدين",
          "راجع أيضاً /services/uk",
        ],
      },
      {
        title: "إن اخترت بريطانيا",
        body: "استخدم مسار Eteform الشفاف: افهم التكلفة من /uk-company-formation-cost قبل الدفع.",
      },
    ],
  },
  {
    slug: "what-is-uk-british-company-2026",
    title: "شركة بريطانية 2026 — ما هي شركة في بريطانيا وكيف تعمل لغير المقيم؟",
    excerpt:
      "تعريف عملي للشركة البريطانية (Private Limited): التسجيل، المسؤولية، العنوان، والامتثال — مع روابط Eteform للبدء.",
    date: PUBLISHED,
    modified: MODIFIED,
    image: "/generated/guides/photo/what-is-uk-british-company-2026-ai.webp",
    imageAlt: "ما هي الشركة البريطانية Private Limited — Eteform",
    nextStepsHtml:
      "بعد فهم التعريف، ابدأ من <a href=\"/uk-company-formation\">خطوات تسجيل Ltd</a> ثم راجع <a href=\"/company-types\">أنواع الشركات</a>.",
    faqs: [
      {
        question: "هل الشركة البريطانية تساوي إقامة بريطانية؟",
        answer: "لا. الشركة سجل تجاري وليست تأشيرة. راجع /uk-ltd-for-arabs.",
      },
      {
        question: "ما الفرق بين Ltd وSole Trader؟",
        answer:
          "Ltd كيان منفصل بمسؤولية محدودة؛ Sole Trader ذمة شخصية. التفاصيل في /company-types.",
      },
    ],
    sections: [
      {
        title: "الإجابة المباشرة",
        body: "الشركة البريطانية الأشهر لرواد الأعمال هي Private Limited Company (Ltd): كيان مسجّل في Companies House، بمسؤولية محدودة، وعنوان مسجّل داخل المملكة المتحدة. غير المقيم يستطيع امتلاكها وإدارتها عن بُعد عبر وكيل ACSP مثل Eteform — دون أن يعني ذلك إقامة أو تأشيرة.",
      },
      {
        title: "مكونات يجب فهمها",
        bullets: [
          "Certificate of Incorporation ورقم CRN",
          "المديرون والمساهمون وPSC",
          "العنوان المسجّل والمراسلات الرسمية",
          "الالتزامات السنوية: CS01 والحسابات",
        ],
      },
      {
        title: "أنواع مرتبطة",
        htmlBody: ukCompanyTypesCompareTableHtml(),
      },
      {
        title: "من التعريف إلى التنفيذ",
        body: "إذا قررت أن Ltd تناسبك، ابدأ من /uk-company-formation ثم قارن الباقات على /packages.",
      },
    ],
  },
  {
    slug: "uk-company-formation-arabs-complete-guide-2026",
    title:
      "تسجيل Ltd 2026 — الدليل الكامل للعرب (خطوات، رسوم Companies House، ACSP)",
    excerpt:
      "كل ما يبحث عنه العرب يومياً: تأسيس وتسجيل شركة Ltd في بريطانيا عن بُعد، رسوم 2026، التحقق ACSP، Wise Business و Stripe، والامتثال — بدون وهم الإقامة.",
    date: "2026-08-25T12:00:00.000Z",
    modified: "2026-08-25T12:00:00.000Z",
    image:
      "/generated/brand/uk-formation-stripe-hero.webp",
    imageAlt:
      "تسجيل Ltd للعرب 2026 — Companies House وACSP وEteform",
    nextStepsHtml:
      "جاهز للتنفيذ؟ من مصر ابدأ من <a href=\"/egypt\">تأسيس UK Ltd من مصر</a>، أو المسار العام عبر <a href=\"/uk-company-formation\">خطوات تسجيل Ltd</a>، قارن <a href=\"/packages\">الباقات</a>، أو افتح <a href=\"/uk-ltd-for-arabs\">دليل العرب</a> ثم <a href=\"/order\">اطلب التأسيس</a>.",
    faqs: [
      {
        question: "هل تسجيل Ltd يعطيني فيزا أو إقامة؟",
        answer:
          "لا. التسجيل في Companies House سجل تجاري فقط — لا يمنح تأشيرة عمل أو إقامة. أي وعد بالعكس مضلّل. التأسيس يفتح مساراً تجارياً (فوترة، بنك، بوابات دفع) وليس مسار هجرة.",
      },
      {
        question: "كم تكلفة تسجيل Ltd في 2026؟",
        answer:
          "رسوم Companies House للتأسيس الإلكتروني £100 (حوالي £100) التزام حكومي منفصل. أتعاب الوكيل المعتمد تختلف — Eteform تعرض باقات من £450 + الرسم الحكومي على /packages و/uk-company-formation-cost.",
      },
      {
        question: "كم يستغرق تسجيل شركة في بريطانيا؟",
        answer:
          "بعد اكتمال الملف والتحقق من الهوية عبر ACSP، الشركة عادةً تُسجّل خلال 24 ساعة حسب GOV.UK.",
      },
      {
        question: "هل أحتاج السفر إلى لندن؟",
        answer:
          "لا للتأسيس نفسه. جواز سفر، إثبات عنوان من بلدك، وتحقق هوية عن بُعد عبر وكيل ACSP كافٍ في الغالبية العظمى من الحالات.",
      },
      {
        question: "ما الفرق بين «تأسيس» و«تسجيل» شركة في بريطانيا؟",
        answer:
          "في بحث جوجل العربي يُستخدم الاثنان للمعنى نفسه: إنشاء Private Limited Company (Ltd) لدى Companies House والحصول على رقم CRN وشهادة التأسيس.",
      },
      {
        question: "هل Stripe يفتح تلقائياً بعد Ltd؟",
        answer:
          "لا. تحتاج شركة حقيقية + عنوان مسجّل + حساب باسم الشركة (Wise Business أو Revolut Business غالباً) + موقع/نشاط واضح. راجع /stripe-path — الموافقة قرار Stripe وليس Companies House.",
      },
      {
        question: "ما هو بيت الشركات البريطاني (Companies House)؟",
        answer:
          "السجل الرسمي لشركات UK في England & Wales. يصدر رقم الشركة CRN، ينشر بيانات المديرين والعنوان المسجّل، ويتابع الامتثال السنوي مثل CS01.",
      },
      {
        question: "هل يمكن تسجيل شركة Ltd من مصر أو السعودية أو الإمارات؟",
        answer:
          "نعم — الجنسية لا تمنع. لكل بلد صفحة Eteform: /egypt و/saudi و/uae مع مستندات محلية وروابط البنك و Stripe.",
      },
    ],
    howToSteps: [
      "حدّد نشاطك ورمز SIC المناسب قبل اختيار الاسم",
      "افحص الاسم الإنجليزي المقترح وتجنّب التشابه مع علامات مسجّلة",
      "جهّز جوازاً سارياً وإثبات عنوان حديث من بلد إقامتك",
      "اختر باقة تشمل عنواناً مسجّلاً في UK إن لم تملك عنواناً بريطانياً",
      "أكمل التحقق من الهوية عبر وكيل ACSP — راجع /acsp",
      "ادفع رسوم Companies House واستلم Certificate of Incorporation ورقم CRN",
      "افتح Wise Business أو Revolut Business باسم الشركة ثم خطّط Stripe أو Amazon",
    ],
    sections: [
      {
        title: "الإجابة المباشرة",
        body: "تسجيل Ltd (Private Limited — Ltd) في 2026 يعني تسجيل كيان قانوني لدى Companies House عن بُعد: أي جنسية، بدون إقامة UK، الشركة عادةً تُسجّل خلال 24 ساعة حسب GOV.UK بعد ملف كامل. تحتاج جوازاً سارياً، إثبات عنوان، اسماً إنجليزياً متاحاً، عنواناً مسجّلاً في المملكة المتحدة، وتحقق هوية عبر وكيل ACSP وفق ECCT. رسوم الحكومة للتأسيس الإلكتروني £100 منفصلة عن أتعاب الوكيل. التأسيس لا يمنح فيزا — لكنه مسار عملي للفوترة الدولية وWise Business و Stripe عند اكتمال الملف.",
      },
      {
        title: "لماذا يبحث العرب عن تسجيل Ltd يومياً؟",
        body: "البحث العربي على جوجل يدور حول ثلاث حاجات حقيقية: كياناً باسم شركتك أمام عملاء أوروبيين، حساباً وبوابة دفع (Stripe و Shopify و Amazon) عندما البلد المحلي لا يكفي، وفصل الذمة المالية عن النشاط الشخصي. كثير من الاستعلامات تبدأ بـ «تاسيس شركة بريطانية» أو «تسجيل شركة في بريطانيا» أو «فتح شركة في بريطانيا» — كلها تقود لنفس المسار: Ltd + CRN + امتثال سنوي. الخطأ الشائع هو خلط التأسيس بـ «الهجرة إلى بريطانيا»؛ السجل التجاري لا يستبدل تأشيرة.",
      },
      {
        title: "Companies House — ما هو «بيت الشركات البريطاني»؟",
        body: "Companies House (سجل الشركات) الجهة التي تُنشئ Ltd وتصدر Certificate of Incorporation ورقم CRN. السجل العام يعرض اسم الشركة، العنوان المسجّل، المديرين، وملف PSC (المستفيدين الفعليين). بعد التأسيس تتلقى مراسلات رسمية — لذلك العنوان المسجّل في UK ليس ترفاً بل التزاماً. المصدر الرسمي للرسوم: GOV.UK/companies-house-filing-fees — راجع الرقم قبل الدفع لأن الأسعار تتغير.",
      },
      {
        title: "رسوم 2026 — ماذا تدفع فعلياً؟",
        bullets: [
          "تأسيس إلكتروني (Standard): £100 رسوم Companies House — التزام حكومي منفصل",
          "Same-Day incorporation: رسوم أعلى إذا احتجت شهادة نفس اليوم",
          "أتعاب الوكيل ACSP: تختلف — Eteform من £450 للباقة الأساسية + الرسم الحكومي",
          "عنوان مسجّل لندن + حماية عنوان المدير: إضافات اختيارية — راجع /packages",
          "امتثال سنوي: CS01 (~£50 رقمياً من 2026) + حسابات — ليس «رسوم تأسيس»",
        ],
      },
      {
        title: "ACSP والتحقق من الهوية — لماذا أصبح إلزامياً؟",
        body: "منذ ECCT 2023 أصبح التحقق من هوية المديرين والمسيطرين محورياً. Authorised Corporate Service Provider (ACSP) وكيل معتمد يتحقق من جوازك وإثبات عنوانك (وأحياناً Liveness بالكاميرا) قبل التقديم. التقديم «الذاتي» بدون تحقق صحيح يعرّض الملف للرفض أو التعليق. بعد التحقق قد تحصل على Personal Code لاستخدام Companies House لاحقاً. التفاصيل في /acsp و/guide/companies-house-changes-acsp-identity-verification-2026.",
      },
      {
        title: "المستندات قبل أن تبدأ",
        bullets: [
          "جواز سفر ساري لكل مدير ومساهم ذي سيطرة (صور واضحة)",
          "إثبات عنوان حديث من بلد إقامتك — فاتورة خدمات أو كشف بنكي",
          "اسم شركة بالإنجليزية (Latin) — Companies House لا يقبل اسماً عربياً في السجل",
          "وصف نشاط حقيقي + رمز SIC — يظهر لاحقاً في البنك وStripe",
          "عنوان مسجّل UK — يمكن توفيره عبر الباقة إن لم تملك عنواناً بريطانياً",
          "بريد إلكتروني فعّال — Companies House وHMRC يراسلونك عليه سنوياً",
        ],
      },
      {
        title: "خطوات تأسيس شركة Ltd — بالترتيب العملي",
        bullets: [
          "1) حدّد الهدف: تجارة إلكترونية، SaaS، استشارات، Amazon — يؤثر على SIC والبنك",
          "2) افحص الاسم على أداة فحص Eteform أو Companies House — تجنّب التشابه مع علامات",
          "3) اختر باقة: عنوان مسجّل، خصوصية مدير، Same-Day إن لزم — /packages",
          "4) أدخل المديرين والمساهمين ونسب الملكية (PSC) بالإنجليزية كما في الجواز",
          "5) أكمل ACSP: رفع المستندات والتحقق — /verify-identity",
          "6) ادفع رسوم Companies House + أتعاب الوكيل — تبدأ من /uk-company-formation",
          "7) استلم CRN + Certificate — احفظهما PDF؛ ابدأ Wise Business أو Revolut Business ثم Stripe إن كان هدفك",
        ],
      },
      {
        title: "بعد الشهادة: بنك، Stripe، Amazon",
        body: "Companies House ينهي التأسيس — لا يفتح حساباً بنكياً. غير المقيم يبدأ غالباً بـ Wise Business أو Revolut Business باسم Ltd. البنوك التقليدية (Barclays, HSBC) قد تطلب حضوراً؛ لذلك البحث «فتح حساب بنكي في بريطانيا لغير المقيمين» شائع — راجع /uk-banking. Stripe يحتاج تطابق الاسم والعنوان مع السجل + موقع يشرح النشاط — راجع /stripe-path. Amazon Seller UK يحتاج CRN + VAT أحياناً — /amazon-seller.",
      },
      {
        title: "تأسيس من مصر، السعودية، الإمارات — هل يختلف؟",
        body: "القانون البريطاني واحد؛ الذي يختلف هو مستندات إثبات العنوان المحلي وتوقعات البنك. من مصر: /egypt — Stripe غالباً غير متاح للأفراد محلياً فيُستخدم Ltd كمسار. من السعودية: /saudi — فصل السجل التجاري المحلي عن عقود خارجية. من الإمارات: /uae — Ltd بجانب Free Zone وليس بديلاً عنه. من الكويت وقطر: /kuwait و/qatar. للمقارنة بين الدول العربية: /uk-ltd-for-arabs.",
      },
      {
        title: "الامتثال السنوي — لا تنسَ بعد التأسيس",
        body: "Ltd ليست «تأسيساً ثم نسيان». سنوياً: Confirmation Statement (CS01) لتأكيد بيانات المديرين والعنوان، حسابات Companies House، وCorporation Tax لـ HMRC عند وجود نشاط. الشركة الخاملة (Dormant) لها صيغة أبسط لكنها ليست إعفاءً كاملاً. CS01 ومواعيد الامتثال: /annual-compliance و/service/confirmation-statement.",
      },
      {
        title: "أخطاء تُضيّع وقتك وتُأخر الفهرسة والموافقات",
        bullets: [
          "توقع فيزا UK من مجرد Ltd — يسبب خيبة ومراجعات سلبية",
          "VPN عند فتح Wise أو Stripe — سبب شائع للتعليق",
          "نشاط SIC لا يطابق ما على موقعك — رفض البنك و Stripe",
          "توقّع «حساب فوري» بدون ملف جاهز — جهّز مستندات حقيقية ونشاطاً واضحاً",
          "اختيار وكيل بلا أسعار معلنة",
          "تجاهل CS01 في السنة الأولى — غرامات تصاعدية",
        ],
      },
      {
        title: "Ltd أم Sole Trader — ماذا يناسب العرب؟",
        body: "Sole Trader مسار محلي بريطاني بذمة شخصية — غير عملي لمعظم العرب خارج UK. Ltd كيان منفصل بمسؤولية محدودة وCRN — ما يطلبه Stripe وAmazon وعملاء B2B. مقارنة تفصيلية: /company-types و/guide/sole-trader-vs-limited-company-uk.",
      },
    ],
  },
];
