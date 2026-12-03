import type { LocalGuideArticle } from "@/lib/guide-content";

/**
 * Long-tail education: PSC register for overseas UK Ltd owners.
 * Intent: /guide/uk-ltd-psc-register-overseas — not money pages.
 * Complements ACSP/identity guide + CS01 (which confirms PSC, does not replace updates).
 * Facts: GOV.UK guidance/people-with-significant-control-pscs (updated Jul 2026).
 */

export const pscOverseasGuideAr: LocalGuideArticle = {
  slug: "uk-ltd-psc-register-overseas",
  locale: "ar",
  title: "سجل PSC لشركة UK Ltd وأنت خارج بريطانيا — من يُسجَّل ومتى تُحدَّث البيانات",
  excerpt:
    "من يُعدّ شخصاً ذا سيطرة جوهرية، نطاقات الأسهم، مهلة 14 يوماً للتحديث، وربط تحقق الهوية وPersonal Code — للمديرين والمساهمين غير المقيمين.",
  date: "2026-11-30T22:00:00.000Z",
  modified: "2026-11-30T22:00:00.000Z",
  nextStepsHtml:
    "لتحقق الهوية وPersonal Code راجع <a href=\"/guide/acsp-identity-verification-eccta\">دليل ACSP والتحقق</a>. لتأكيد البيانات سنوياً انظر <a href=\"/guide/uk-ltd-cs01-confirmation-statement-overseas\">Confirmation Statement</a>. من مصر ابدأ من <a href=\"/egypt\">تأسيس UK Ltd من مصر</a>، أو المسار العام عبر <a href=\"/uk-company-formation\">خطوات التأسيس</a> أو <a href=\"/packages\">الباقات</a>.",
  faqs: [
    {
      question: "هل كل مساهم يُسجَّل كـ PSC؟",
      answer:
        "ليس بالضرورة. وفق GOV.UK يُعدّ PSC عادةً من يملك أكثر من 25٪ من الأسهم أو حقوق التصويت، أو يستطيع تعيين أو عزل أغلبية المديرين، أو يؤثر/يسيطر على الشركة بوسائل أخرى في ظروف محدودة. مساهم بـ 20٪ فقط قد لا يدخل بهذا الشرط، لكن راجع هيكل حقوق التصويت والنظام الأساسي.",
    },
    {
      question: "متى أبلّغ Companies House بتغيير PSC؟",
      answer:
        "عند تغيّر البيانات الشخصية أو طبيعة السيطرة، يجب إبلاغ Companies House خلال 14 يوماً من تأكيد التغيير وفق إرشادهم. لا تنتظر Confirmation Statement السنوي لإصلاح سيطرة أو عنوان خدمة تغيّر فعلياً.",
    },
    {
      question: "هل يجب على PSC غير المقيم تحقق الهوية؟",
      answer:
        "نعم في المسار الحالي: من يصبح PSC يتحقق من هويته لدى Companies House ويقدّم Personal Code لدوره كـ PSC، ولكل حالة فترة 14 يوماً تعتمد على تاريخ التسجيل وما إذا كان مديراً أيضاً — راجع إرشاد «متى تتحقق». التحقق مرة واحدةً للهوية؛ تقديم الرمز مرتبط بالدور.",
    },
    {
      question: "ماذا لو لم يوجد PSC؟",
      answer:
        "لا تُترك خانة PSC فارغة. إن لم يوجد أحد يستوفي الشروط، تسجّل بياناً يوضح السبب لدى Companies House وفق مسارهم. الحالات المعقّدة (صناديق، شركات وسيطة) تحتاج استشارة مهنية مستقلة.",
    },
  ],
  sections: [
    {
      title: "الجواب المختصر",
      body: "PSC (Person with Significant Control) هو من يملك أو يسيطر على الشركة بشكل جوهري — غالباً عبر الأسهم أو التصويت أو سلطة تعيين المديرين. تُسجَّل بياناته عند التأسيس، وتُحدَّث عند أي تغيير جوهري، ويُؤكَّد وجود السجل ضمن Confirmation Statement السنوي. إن كنت مساهماً مقيماً في مصر أو الخليج، الإقامة خارج المملكة لا تلغي الواجب؛ الفرق العملي هو تنسيق تحقق الهوية وعنوان الخدمة والبريد على المكتب المسجّل.",
    },
    {
      title: "من يدخل عادةً في تعريف PSC",
      bullets: [
        "أكثر من 25٪ من الأسهم أو حقوق التصويت.",
        "سلطة تعيين أو عزل أغلبية أعضاء مجلس الإدارة.",
        "تأثير أو سيطرة أخرى في ظروف محدودة — راجع الإرشاد الكامل للحالات غير الشائعة.",
        "عند التسجيل تُذكر نسبة الأسهم/التصويت ضمن نطاقات: أكثر من 25٪ حتى 50٪ inclusive، أكثر من 50٪ وأقل من 75٪، أو 75٪ فأكثر.",
      ],
    },
    {
      title: "ما البيانات التي تؤكّدها قبل الإرسال",
      body: "قبل إرسال معلومات PSC لـ Companies House تؤكد مع الشخص: الاسم، تاريخ الميلاد، الجنسية وبلد الإقامة، عنوان المراسلة (service address)، عنوان السكن (لا يُفصح عنه علناً كعنوان السكن)، تاريخ أصبح فيه PSC، تاريخ تأكيد التفاصيل، وكل طبائع السيطرة المنطبقة. رفض تقديم المعلومات جريمة وفق تحذير GOV.UK؛ الشركة ملزمة بمحاولة التواصل والتعريف.",
    },
    {
      title: "التحديث من الخارج — لا تربطه بموعد CS01 فقط",
      body: "تغيير عنوان الخدمة، أو انتقال حصة من 30٪ إلى 60٪، أو دخول شريك جديد فوق 25٪، يحتاج إبلاغاً خلال 14 يوماً من تأكيد التغيير. Confirmation Statement يراجع ويؤكّد الصورة السنوية؛ لا يستبدل الإبلاغ الفوري عن تغيّر السيطرة. كثير من غير المقيمين يؤجّلون «حتى يأتي الوكيل في الذكرى السنوية» فيبقى السجل العام غير مطابق للواقع.",
    },
    {
      title: "تحقق الهوية وPersonal Code لدور PSC",
      body: "بعد تحقق الهوية تحصل على Personal Code وتقدّمه لـ Companies House لدورك كـ PSC عبر الخدمة المخصّصة. لكل PSC فترة 14 يوماً لتقديم الرمز؛ التوقيت يعتمد على ما إذا سُجّل قبل 18 نوفمبر 2025 وما إذا كان مديراً أيضاً. لا حاجة لتحقق هوية لـ PSC متوفى وفق تحديث GOV.UK (يوليو 2026) مع بقاء السجل حتى إجراءات الوصية المناسبة. احفظ الرمز بعيداً عن المشاركة العشوائية.",
    },
    {
      title: "سيناريوهات شائعة للعرب غير المقيمين",
      bullets: [
        "مؤسس وحيد بـ 100٪ أسهم: أنت عادةً PSC ومدير — تحقق الهوية يغطي الدورين وفق المواعيد.",
        "شريكان 50/50: كلاهما فوق 25٪ — كلاهما PSC.",
        "ثلاثة شركاء متساوون تقريباً تحت أو فوق العتبة: احسب حقوق التصويت بدقة؛ لا تفترض أن «التساوي» يلغي PSC.",
        "شركة أم في الإمارات تملك UK Ltd: قد يظهر كيان اعتباري أو أشخاص خلفه — الحالات المركّبة تحتاج محامٍ أو محاسب متخصص.",
      ],
    },
    {
      title: "كيف نساعد في Eteform",
      body: "عند التأسيس عبر Eteform.com Ltd (وكيل ACSP) نجمع بيانات PSC ضمن ملف IN01 ونربط تحقق الهوية حيث ينطبق المسار. لتغييرات لاحقة نوجّهك لنموذج التحديث الصحيح ولا نخلط ذلك مع رسوم Companies House المنفصلة عن أتعاب الخدمة. للحسابات والضريبة الشخصية في بلد إقامتك يبقى المحاسب المحلي أو مستشار ضريبي مختص مسؤولاً عن رأيه.",
    },
  ],
};

export const pscOverseasGuideEn: LocalGuideArticle = {
  slug: "uk-ltd-psc-register-overseas",
  locale: "en",
  title: "UK Ltd PSC register when you live abroad — who to record and when to update",
  excerpt:
    "Who counts as a person with significant control, share bands, the 14-day update window, and how identity verification plus Personal Codes fit — for non-resident directors and shareholders.",
  date: "2026-11-30T22:00:00.000Z",
  modified: "2026-11-30T22:00:00.000Z",
  nextStepsHtml:
    "For identity checks and Personal Codes see the <a href=\"/en/guide/acsp-identity-verification-eccta\">ACSP verification guide</a>. For the yearly confirmation, read <a href=\"/en/guide/uk-ltd-cs01-confirmation-statement-overseas\">Confirmation Statement overseas</a>. From Egypt start at <a href=\"/en/egypt\">UK Ltd from Egypt</a>, or the general path via <a href=\"/en/uk-company-formation\">formation steps</a> or <a href=\"/en/packages\">packages</a>.",
  faqs: [
    {
      question: "Is every shareholder a PSC?",
      answer:
        "Not automatically. GOV.UK generally treats as a PSC anyone with more than 25% of shares or voting rights, who can appoint or remove a majority of directors, or who otherwise influences or controls the company in limited cases. A 20% shareholder may fall outside that share test — still check voting rights and the articles.",
    },
    {
      question: "When must Companies House be told about a PSC change?",
      answer:
        "When personal details or the nature of control change, tell Companies House within 14 days of confirming the change. Do not wait for the annual Confirmation Statement to fix control or a service address that already moved.",
    },
    {
      question: "Must an overseas PSC verify identity?",
      answer:
        "Under the current path, yes: a PSC verifies for Companies House and provides a Personal Code for the PSC role, with a 14-day window that depends on registration timing and whether they are also a director — see GOV.UK “when you need to verify”. Identity is verified once; supplying the code is role-linked.",
    },
    {
      question: "What if the company has no PSC?",
      answer:
        "PSC information cannot be left blank. If nobody meets the conditions, you register a statement explaining why, following Companies House rules. Trusts and layered ownership need independent professional advice.",
    },
  ],
  sections: [
    {
      title: "Short answer",
      body: "A person with significant control (PSC) owns or controls the company in a meaningful way — usually through shares, voting rights, or power to appoint directors. Details are filed at incorporation, updated when facts change, and checked again in the yearly Confirmation Statement. Living in Egypt or the Gulf does not remove the duty; the practical work is coordinating identity verification, a usable service address, and registered-office mail.",
    },
    {
      title: "Who usually counts as a PSC",
      bullets: [
        "More than 25% of shares or voting rights.",
        "Power to appoint or remove a majority of the board.",
        "Other significant influence or control in limited cases — see the full GOV.UK guidance for uncommon structures.",
        "When registering, report share/voting levels in bands: over 25% up to and including 50%, more than 50% and less than 75%, or 75% or more.",
      ],
    },
    {
      title: "Details to confirm before you file",
      body: "Before sending PSC information you confirm with the person: name, date of birth, nationality and country of residence, service address, usual residential address (not disclosed as a home address on the public register), the date they became a PSC, the date they confirmed the details, and every nature of control that applies. GOV.UK warns that refusing to provide PSC information is a criminal offence; the company must try to identify and contact possible PSCs.",
    },
    {
      title: "Updating from abroad — do not wait for CS01 day",
      body: "A new service address, a move from 30% to 60% ownership, or a new partner above 25% needs a filing within 14 days of confirming the change. The Confirmation Statement reviews the yearly picture; it does not replace timely change filings. Overseas founders often delay “until the agent’s anniversary reminder” and leave the public register out of date.",
    },
    {
      title: "Identity verification and Personal Codes for the PSC role",
      body: "After verifying identity you receive a Personal Code and supply it to Companies House for your PSC role via the dedicated service. Each PSC has a 14-day window; timing depends on whether they were registered before 18 November 2025 and whether they are also a director. GOV.UK (July 2026) notes you do not complete identity verification for a deceased PSC, who remains on the register until probate or letters of administration. Store the code securely.",
    },
    {
      title: "Common patterns for non-resident Arab founders",
      bullets: [
        "Sole founder at 100%: usually both director and PSC — identity verification covers the roles on their respective timelines.",
        "Two partners at 50/50: both above 25% — both are PSCs.",
        "Three near-equal partners: calculate voting rights carefully; “equal split” does not automatically remove PSC status.",
        "UAE parent owning the UK Ltd: a legal entity or people behind it may appear — layered cases need a lawyer or specialist adviser.",
      ],
    },
    {
      title: "How Eteform helps",
      body: "When you incorporate through Eteform.com Ltd (an ACSP agent) we collect PSC details in the IN01 file and connect identity verification where the path applies. For later changes we point you to the correct update filing and keep Companies House fees separate from our service fee. Local personal tax in your country of residence stays with your own accountant or tax adviser.",
    },
  ],
};
