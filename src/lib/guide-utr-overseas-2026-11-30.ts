import type { LocalGuideArticle } from "@/lib/guide-content";

/**
 * Long-tail education: Company UTR for overseas / non-resident directors.
 * Intent owner: /guide/uk-ltd-company-utr-overseas — not a money page.
 * Facts: GOV.UK /find-utr-number (as of Nov 2026).
 */

export const utrOverseasGuideAr: LocalGuideArticle = {
  slug: "uk-ltd-company-utr-overseas",
  locale: "ar",
  title: "رقم UTR لشركة بريطانية وأنت خارج المملكة — متى يصل وكيف تستلمه",
  excerpt:
    "ما هو رقم UTR لـ Ltd، لماذا يتأخر إن كان المدير خارج بريطانيا، وكيف يصل الخطاب إلى العنوان المسجّل في لندن.",
  date: "2026-11-30T12:00:00.000Z",
  modified: "2026-11-30T12:00:00.000Z",
  nextStepsHtml:
    "بعد استلام UTR راجع <a href=\"/annual-compliance\">الامتثال السنوي</a> (CS01 والحسابات). إن لم تُؤسَّس الشركة بعد، من مصر ابدأ من <a href=\"/egypt\">تأسيس UK Ltd من مصر</a>، أو قارن المسار من <a href=\"/uk-company-formation\">خطوات التأسيس</a> أو <a href=\"/packages\">الباقات</a>.",
  faqs: [
    {
      question: "هل UTR هو رقم الشركة في Companies House؟",
      answer:
        "لا. رقم الشركة (CRN) يظهر على شهادة التأسيس من Companies House. رقم UTR رقم ضريبي من عشر خانات تصدره HMRC للشركة لأغراض Corporation Tax.",
    },
    {
      question: "كم يستغرق وصول خطاب UTR إذا كنت في الخليج أو مصر؟",
      answer:
        "GOV.UK يذكر أن الخطاب يصل عادةً بالبريد بعد نحو 15 يوماً من التسجيل، وأن المدة تطول إن كنت تعيش في الخارج. الخطاب يُرسل إلى العنوان المسجّل للشركة في بريطانيا، لا إلى عنوانك الشخصي في بلد الإقامة.",
    },
    {
      question: "ماذا أفعل إذا ضاع الخطاب أو لم يصل؟",
      answer:
        "يمكنك طلب نسخة من Corporation Tax UTR عبر خدمة HMRC الإلكترونية؛ تُرسل إلى عنوان النشاط المسجّل لدى Companies House. إن كان عنوانك المسجّل لدى وكيل (مثل مكتب مسجّل في لندن)، اطلب منهم مراجعة البريد الوارد.",
    },
    {
      question: "هل أحتاج UTR قبل فتح حساب بنكي أو Stripe؟",
      answer:
        "ليس دائماً في أول أيام التأسيس. كثير من البنوك والمنصات تطلب لاحقاً مستندات ضريبية أو الرقم عند اكتمال الملف. القرار يبقى للجهة المالية عند استيفاء متطلباتها؛ لا يوجد مسار يضمن الموافقة.",
    },
  ],
  sections: [
    {
      title: "الجواب المختصر",
      body: "رقم UTR (Unique Taxpayer Reference) للشركة المحدودة هو مرجع ضريبي من عشر خانات تصدره HMRC بعد تأسيس Ltd. يصل عادةً بخطاب ورقي إلى العنوان المسجّل في بريطانيا بعد نحو 15 يوماً من التسجيل، وGOV.UK يوضح أن الانتظار يكون أطول إذا كنت تعيش في الخارج. إن كان مكتبك المسجّل في لندن لدى وكيل، فالخطاب يصل هناك أولاً — لا إلى منزلك في الرياض أو القاهرة.",
    },
    {
      title: "لماذا يهم UTR المدير غير المقيم؟",
      body: "بعد التأسيس تحتاج الشركة لاحقاً إلى التعامل مع HMRC: تسجيل Corporation Tax عند بدء النشاط أو عند الاقتضاء، ثم الإقرارات. البنوك والمحاسبون ومنصات الدفع تسأل أحياناً عن UTR ضمن المستندات. من يدير الشركة من الخليج أو مصر دون عنوان بريطاني شخصي يعتمد على أن البريد الرسمي يصل إلى العنوان المسجّل ثم يُحوَّل إليه رقمياً أو بالبريد.",
    },
    {
      title: "متى يصدر وأين يُرسل؟",
      bullets: [
        "GOV.UK: تحصل على UTR عند تسجيل شركة محدودة (أو عند Self Assessment للأفراد).",
        "الوصول المعتاد للخطاب بالبريد حول 15 يوماً بعد التسجيل.",
        "الإقامة خارج المملكة تطيل المدة حسب ما ينشره GOV.UK.",
        "لطلب نسخة لاحقاً: خدمة طلب Corporation Tax UTR إلكترونياً؛ HMRC ترسلها إلى عنوان النشاط المسجّل في Companies House.",
      ],
    },
    {
      title: "ما الذي نراه عملياً على العنوان المسجّل في لندن",
      body: "في مسار Eteform، العنوان المسجّل في لندن يستقبل بريد Companies House وHMRC. نمسح الخطابات الواردة — ومنها خطاب UTR غالباً — ونرسلها للعميل رقمياً حتى لا ينتظر وصول البريد الدولي إلى الخليج أو مصر. هذا لا يغيّر مواعيد HMRC؛ يختصر فقط خطوة «الخطاب عند الوكيل ثم إليك». إن تأخر الخطاب، نراجع الصندوق ونوجّهك لطلب نسخة من خدمة HMRC عند الحاجة.",
    },
    {
      title: "UTR الشركة مقابل الرقم الشخصي",
      body: "لا تخلط بين UTR الشركة وUTR الفرد في Self Assessment. الشركة كيان منفصل: CRN من Companies House، وUTR من HMRC لأغراض ضريبة الشركات. عنوانك الشخصي في بلد الإقامة لا يستبدل العنوان المسجّل القانوني في بريطانيا لاستلام هذا الخطاب.",
    },
    {
      title: "بعد وصول الرقم — ماذا بعد؟",
      body: "احفظ نسخة من الخطاب مع شهادة التأسيس. ضع موعد Confirmation Statement (CS01) ومواعيد الحسابات في تقويمك — التفاصيل في دليل الامتثال السنوي. إن بدأت نشاطاً يحتاج محاسبة كاملة، اتفق مع محاسب يفهم المديرين غير المقيمين قبل أول إقرار Corporation Tax. التأسيس نفسه مسار منفصل عن الضرائب السنوية.",
    },
  ],
};

export const utrOverseasGuideEn: LocalGuideArticle = {
  slug: "uk-ltd-company-utr-overseas",
  locale: "en",
  title: "UK company UTR when you live abroad — timing and how mail arrives",
  excerpt:
    "What a limited company UTR is, why overseas directors wait longer, and how the letter reaches a London registered office first.",
  date: "2026-11-30T12:00:00.000Z",
  modified: "2026-11-30T12:00:00.000Z",
  nextStepsHtml:
    "After you have the UTR, review <a href=\"/en/annual-compliance\">annual compliance</a> (CS01 and accounts). If you have not formed yet, from Egypt start at <a href=\"/en/egypt\">UK Ltd from Egypt</a>, or the general path via <a href=\"/en/uk-company-formation\">formation steps</a> or <a href=\"/en/packages\">packages</a>.",
  faqs: [
    {
      question: "Is the UTR the same as the Companies House number?",
      answer:
        "No. The company number (CRN) is on the certificate of incorporation from Companies House. The UTR is a separate 10-digit tax reference issued by HMRC for Corporation Tax.",
    },
    {
      question: "How long does the UTR letter take if I live in the Gulf or Egypt?",
      answer:
        "GOV.UK says you usually get the UTR by post around 15 days after you register, and that it takes longer if you live overseas. The letter goes to the company’s UK registered office, not to your home address abroad.",
    },
    {
      question: "What if the letter is lost or never arrives?",
      answer:
        "You can request a copy of the Corporation Tax UTR online; HMRC sends it to the business address registered with Companies House. If that address is a London registered office provider, ask them to check incoming post.",
    },
    {
      question: "Do I need the UTR before opening a bank or Stripe account?",
      answer:
        "Not always in the first days after incorporation. Some banks and platforms ask for tax documents later. Each provider decides when their requirements are met; there is no guaranteed approval path.",
    },
  ],
  sections: [
    {
      title: "Short answer",
      body: "A limited company’s Unique Taxpayer Reference (UTR) is a 10-digit HMRC tax ID. GOV.UK says the letter usually arrives by post about 15 days after you register, and that overseas residents wait longer. It is posted to the UK registered office. If that office is with an agent in London, the letter lands there first — not at your address in Riyadh or Cairo.",
    },
    {
      title: "Why overseas directors care about the UTR",
      body: "Once the company exists, HMRC becomes part of the story: Corporation Tax registration when required, then returns. Banks, accountants and payment platforms sometimes ask for the UTR in their document list. Directors who live outside the UK depend on official mail reaching the registered office and then being forwarded.",
    },
    {
      title: "When it is issued and where it is sent",
      bullets: [
        "GOV.UK: you get a UTR when you set up a limited company (or when you register for Self Assessment as an individual).",
        "Typical posting window: around 15 days after registration.",
        "Living overseas lengthens the wait, per GOV.UK.",
        "To request a copy later: HMRC’s online Corporation Tax UTR request; they send it to the Companies House registered business address.",
      ],
    },
    {
      title: "What we see at a London registered office",
      body: "On the Eteform path, the London registered office receives Companies House and HMRC post. We scan incoming letters — including the UTR letter when it arrives — and send them to the client digitally so you are not waiting on international forwarding alone. That does not change HMRC’s timeline; it only shortens the step from “letter at the agent” to “PDF in your inbox”. If it is late, we check the box and point you to HMRC’s copy request when needed.",
    },
    {
      title: "Company UTR versus your personal tax reference",
      body: "Do not mix the company UTR with an individual’s Self Assessment UTR. The company is a separate entity: CRN from Companies House, UTR from HMRC for Corporation Tax. Your residential address abroad does not replace the UK registered office for this letter.",
    },
    {
      title: "After the number arrives",
      body: "Keep the letter with the certificate of incorporation. Diary the Confirmation Statement (CS01) and accounts deadlines — see the annual compliance guide. If you will trade and need full accounts, agree an accountant who works with non-resident directors before the first Corporation Tax return. Formation and ongoing tax admin are related but not the same job.",
    },
  ],
};
