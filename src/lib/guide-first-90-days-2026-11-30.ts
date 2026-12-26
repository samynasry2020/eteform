import type { LocalGuideArticle } from "@/lib/guide-content";

/**
 * Long-tail education: first 90 days after UK Ltd for overseas directors.
 * Intent: /guide/uk-ltd-first-90-days-overseas — not money pages.
 * Complements UTR guide + annual compliance calendar (year view).
 * Facts: GOV.UK find-utr-number; first-company-accounts-and-return; dormant-for-CT.
 */

export const first90DaysGuideAr: LocalGuideArticle = {
  slug: "uk-ltd-first-90-days-overseas",
  locale: "ar",
  title: "أول 90 يوماً بعد تأسيس UK Ltd وأنت خارج بريطانيا — قائمة عملية",
  excerpt:
    "ماذا تفعل بعد شهادة التأسيس: حفظ المستندات، انتظار UTR على العنوان المسجّل، دفتر مواعيد السنة الأولى، والبنك — من دون وعود بموافقة جهة مالية.",
  date: "2026-11-30T18:00:00.000Z",
  modified: "2026-11-30T18:00:00.000Z",
  nextStepsHtml:
    "لتفاصيل رقم UTR راجع <a href=\"/guide/uk-ltd-company-utr-overseas\">دليل UTR لغير المقيم</a>. للسنة كاملة انظر <a href=\"/guide/uk-company-annual-compliance-calendar\">التقويم السنوي</a>. إن لم تبدأ بعد من مصر فافتح <a href=\"/egypt\">تأسيس UK Ltd من مصر</a>، أو قارن <a href=\"/packages\">الباقات</a> واقرأ <a href=\"/uk-company-formation\">خطوات التأسيس</a>.",
  faqs: [
    {
      question: "هل أول 90 يوماً تعني أن الشركة خاملة تلقائياً؟",
      answer:
        "ليس بالضرورة. HMRC تعتبر الشركة غالباً خاملة لضريبة الشركات إن لم تبدأ التداول وليس لديها دخل آخر. لكن Companies House ما زال يتوقع حسابات وConfirmation Statement في مواعيدها. الخمول الضريبي ليس إعفاءً من كل الأوراق.",
    },
    {
      question: "متى أسجّل ضريبة الشركات؟",
      answer:
        "التسجيل لدى HMRC يرتبط ببدء النشاط أو بالمواعيد التي تفرضها الجهة. السنة الأولى قد تحتاج أكثر من إقرار واحد لأن فترة الحسابات الأولى غالباً أطول من 12 شهراً بينما فترة الإقرار الضريبي لا تتجاوز 12 شهراً — راجع GOV.UK حول أول حسابات وإقرار. محاسب يضبط التواريخ على تاريخ شهادتك.",
    },
    {
      question: "أين تصل الخطابات الرسمية إن كنت في الخليج أو مصر؟",
      answer:
        "إلى العنوان المسجّل في بريطانيا. إن كان المكتب لدى وكيل في لندن، يصل البريد هناك أولاً. في مسار Eteform نمسح الوارد ونرسله رقمياً؛ ذلك لا يغيّر مواعيد HMRC أو Companies House.",
    },
    {
      question: "هل أحتاج حساباً بنكياً بريطانياً في أول ثلاثة أشهر؟",
      answer:
        "التأسيس لا يشترط حساباً بنكياً. كثير من غير المقيمين يبدأون لاحقاً بحلول أعمال مناسبة لملفهم. قرار البنك أو منصة الدفع للجهة نفسها عند استيفاء متطلباتها؛ لا يوجد مسار يضمن الموافقة.",
    },
  ],
  sections: [
    {
      title: "الجواب المختصر",
      body: "بعد صدور شهادة التأسيس ورقم الشركة، رتّب ثلاثة مسارات معاً: أرشيف المستندات، استلام بريد HMRC وCompanies House على العنوان المسجّل، ووضع تواريخ السنة الأولى في تقويمك. أول 90 يوماً ليست «فراغاً»؛ هي الفترة التي يصل فيها غالباً خطاب UTR ويظهر فيها إن كنت ستتداول فوراً أم تبقى بلا نشاط مؤقتاً.",
    },
    {
      title: "الأسبوع الأول — ما تحتفظ به",
      bullets: [
        "شهادة التأسيس ورقم الشركة (CRN) ونسخة من IN01 أو ملخص التسجيل.",
        "بيانات المديرين والمساهمين والعنوان المسجّل كما قُدّمت.",
        "رمزك الشخصي (Personal Code) إن صدر بعد تحقق الهوية — احفظه بعيداً عن المشاركة العشوائية.",
        "إيصال رسوم Companies House منفصلة عن أتعاب الوكيل.",
      ],
    },
    {
      title: "الأسابيع التالية — البريد وUTR",
      body: "GOV.UK يذكر أن UTR يصل عادةً بالبريد بعد نحو 15 يوماً من التسجيل، وأن المدة تطول إن كنت تعيش في الخارج. الخطاب يذهب إلى العنوان المسجّل في المملكة المتحدة. إن كنت تعتمد على مكتب مسجّل في لندن، اسأل الوكيل عن مسار المسح الرقمي حتى لا يضيع الخطاب في انتظار بريد دولي. تفاصيل أطول في دليل UTR لغير المقيم.",
    },
    {
      title: "دفتر السنة الأولى — لا تنتظر نهاية العام",
      body: "أول حسابات لـ Companies House غالباً تغطي أكثر من 12 شهراً لأنها تبدأ من يوم التأسيس وتنتهي في تاريخ المرجع المحاسبي الذي يحدده السجل. بالمقابل، فترة إقرار ضريبة الشركات لا تتجاوز 12 شهراً؛ لذلك قد تحتاج أول سنة إلى إقرارين ومواعيد دفع متعددة حسب ما يشرحه GOV.UK. اكتب تاريخ الشهادة الآن، ولا تعتمد على «سأرتّب لاحقاً». Confirmation Statement (CS01) يأتي حول ذكرى التأسيس — ضع تذكيراً قبلها بشهر.",
    },
    {
      title: "إن لم تتداول بعد",
      body: "شركة جديدة لم تبدأ التداول قد تُعامل كخاملة لضريبة الشركات وفق إرشادات HMRC، ويشمل «التداول» البيع والشراء وتأجير العقار والإعلان والتوظيف والحصول على فائدة في سياقات معينة. حتى مع الخمول الضريبي تبقى حسابات Companies House وCS01 مطلوبين. إن توقفت لاحقاً عن النشاط، يمكن إخبار HMRC وفق مسارهم؛ هذا الدليل لا يغني عن محاسب لحالتك.",
    },
    {
      title: "بنك ومدفوعات — توقيت واقعي",
      body: "لا تربط نجاح التأسيس بموافقة بنك أو Stripe. جهّز موقعاً أو ملفاً يوضح النشاط، وطابق الاسم والعنوان مع السجل، ثم قدّم للجهة المالية عندما تكون مستعداً. القرار لها عند اكتمال متطلباتها. إن احتجت مقارنة مسارات بعد التأسيس، ابدأ من دليل الامتثال السنوي ثم صفحة الخدمات البريطانية حسب حاجتك.",
    },
    {
      title: "ماذا نتابع نحن في الأسابيع الأولى",
      body: "في مسار Eteform نتابع وصول الشهادة، ومسح بريد المكتب المسجّل (بما فيه UTR عند وروده)، وتذكير بمواعيد CS01 ضمن الخدمات المتفق عليها. الحسابات الكاملة وإقرار Corporation Tax الفعلي يُحالان عادةً لمحاسب يفهم المديرين غير المقيمين. أنت تبقى مسؤولاً عن قرارات النشاط والضريبة في بلد إقامتك.",
    },
  ],
};

export const first90DaysGuideEn: LocalGuideArticle = {
  slug: "uk-ltd-first-90-days-overseas",
  locale: "en",
  title: "First 90 days after UK Ltd formation when you live abroad",
  excerpt:
    "A practical checklist after the certificate: store documents, watch for the UTR at the registered office, diary year-one dates, and bank timing — without promising any provider’s approval.",
  date: "2026-11-30T18:00:00.000Z",
  modified: "2026-11-30T18:00:00.000Z",
  nextStepsHtml:
    "For UTR detail see the <a href=\"/en/guide/uk-ltd-company-utr-overseas\">overseas UTR guide</a>. For the full year, use the <a href=\"/en/guide/uk-company-annual-compliance-calendar\">annual compliance calendar</a>. If you have not formed yet from Egypt, open <a href=\"/en/egypt\">UK Ltd from Egypt</a>, or compare <a href=\"/en/packages\">packages</a> and read <a href=\"/en/uk-company-formation\">formation steps</a>.",
  faqs: [
    {
      question: "Do the first 90 days mean the company is automatically dormant?",
      answer:
        "Not automatically. HMRC often treats a company as dormant for Corporation Tax if it has not started trading and has no other income. Companies House still expects accounts and a confirmation statement on time. Tax dormancy is not a full paperwork holiday.",
    },
    {
      question: "When should I register for Corporation Tax?",
      answer:
        "Registration ties to when you start activity and to HMRC’s rules. The first accounts period is often longer than 12 months, while a Corporation Tax accounting period cannot exceed 12 months — so you may file two returns for year one, as GOV.UK explains. An accountant should map dates to your incorporation day.",
    },
    {
      question: "Where do official letters go if I live in the Gulf or Egypt?",
      answer:
        "To the UK registered office. If that address is a London agent, mail arrives there first. On the Eteform path we scan and forward digitally; that does not change HMRC or Companies House deadlines.",
    },
    {
      question: "Do I need a UK bank account in the first three months?",
      answer:
        "Incorporation does not require a bank account. Many non-residents open a business account later when the file is ready. Banks and payment platforms decide when their requirements are met; there is no guaranteed approval path.",
    },
  ],
  sections: [
    {
      title: "Short answer",
      body: "Once you have the certificate and company number, run three tracks together: archive the formation pack, catch Companies House and HMRC mail at the registered office, and diary year-one deadlines. The first 90 days are not empty time. That is when the UTR letter often arrives and when you decide whether you will trade soon or stay inactive for a while.",
    },
    {
      title: "Week one — what to keep",
      bullets: [
        "Certificate of incorporation, company number (CRN), and a copy of the filing summary.",
        "Director, shareholder and registered-office details as filed.",
        "Your personal code from identity verification, stored safely and not shared casually.",
        "The Companies House fee receipt, kept separate from any agent invoice.",
      ],
    },
    {
      title: "Following weeks — mail and the UTR",
      body: "GOV.UK says the UTR usually arrives by post about 15 days after registration, and that overseas residents wait longer. The letter goes to the UK registered office. If you use a London registered office, ask how scanned mail is sent so you are not waiting on international post alone. More detail is in the overseas UTR guide.",
    },
    {
      title: "Year-one diary — do not wait until month twelve",
      body: "First Companies House accounts often cover more than 12 months because they start on incorporation and end on the accounting reference date. A Corporation Tax accounting period cannot be longer than 12 months, so you may need two tax returns and two payment deadlines in year one, as GOV.UK sets out. Write down the incorporation date now. Put a reminder a month before the first Confirmation Statement (CS01) anniversary.",
    },
    {
      title: "If you are not trading yet",
      body: "A new company that has not started trading may be treated as dormant for Corporation Tax under HMRC guidance. Trading can include buying, selling, renting property, advertising, employing someone or receiving interest in the senses HMRC uses. Even then, Companies House accounts and the confirmation statement remain due. If you later stop trading, use HMRC’s dormancy path; this article is not personal tax advice.",
    },
    {
      title: "Banking and payments — realistic timing",
      body: "Do not treat bank or Stripe approval as part of incorporation success. Prepare a clear activity file, match names and addresses to the register, then apply when you are ready. Each provider decides when requirements are met. For what comes after formation, use the annual compliance guide and UK services pages for the tasks you actually need.",
    },
    {
      title: "What we track in the early weeks",
      body: "On the Eteform path we follow certificate delivery, scan registered-office mail (including the UTR when it lands), and remind you about CS01 where that is in your package. Full accounts and the live Corporation Tax return usually go to an accountant used to non-resident directors. You stay responsible for trading decisions and tax in your country of residence.",
    },
  ],
};
