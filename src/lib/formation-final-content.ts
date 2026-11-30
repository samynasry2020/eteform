/**
 * Item I (staging only, not approved for production): /uk-company-formation
 * copy generated verbatim from drafts/formation-ar/uk-company-formation-*.final.md
 * and meta.final.md, plus the non-resident hub link from questions.md.
 * Do not hand-edit; regenerate from the finals.
 */
export type FormationBlock =
  | { t: "p"; text: string }
  | { t: "h3"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "cta"; links: { label: string; href: string }[] };

export type FormationCopy = {
  title: string;
  description: string;
  h1: string;
  intro: FormationBlock[];
  sections: { h2: string; blocks: FormationBlock[] }[];
  faqTitle: string;
  faqs: { id: string; question: string; answer: string }[];
};

export const FORMATION_EN: FormationCopy = {
  "title": "Companies House registration steps and timing | Eteform",
  "description": "How Ltd registration works at Companies House: name, SIC, directors, identity checks, registered office and when the certificate arrives. Fees and packages stay on the home and packages pages.",
  "h1": "Companies House registration steps and timing",
  "intro": [
    {
      "t": "p",
      "text": "Eteform.com Ltd is a registered ACSP, supervised by HMRC for anti-money laundering (XTML00000224050). UK company 09613257, registered since 2015."
    },
    {
      "t": "p",
      "text": "UK Ltd registration means registering a private limited company (Ltd) at Companies House. It is all done online, from Saudi Arabia, the UAE, Egypt or anywhere else, with no travel. It suits founders who live outside the UK, including Arabic speakers in the Gulf and Egypt, and we work with you in Arabic or English. Our Starter package is £450. You also pay the £100 Companies House fee and an identity check for each director and each person with significant control: £30 with a chipped passport, £120 without. GOV.UK says Companies House usually registers an online application within 24 hours, and same-day filing costs an extra £156. HMRC then posts the company's UTR, usually in about 15 days."
    },
    {
      "t": "p",
      "text": "This page walks through the process from start to finish: choosing a name, the details the register asks for, when you pay, when the certificate arrives and what happens next. If you live outside the UK, the registered office, identity check and tax steps are covered below. Arab founders living outside the UK can start with [UK Ltd for non-resident Arabs](/en/uk-ltd-for-arabs). Country pages such as [from Egypt](/en/egypt), [from Saudi Arabia](/en/saudi) and [from the UAE](/en/uae) go into local documents."
    },
    {
      "t": "cta",
      "links": [
        {
          "label": "Start your order",
          "href": "/en/order"
        },
        {
          "label": "Compare packages",
          "href": "/en/packages"
        },
        {
          "label": "Ask us on WhatsApp",
          "href": "/api/track/wa?msg=Hello+%E2%80%94+I+want+UK+company+formation%3A+packages%2C+timeline%2C+and+documents.&locale=en&src=uk-company-formation&utm_source=whatsapp&utm_medium=site_cta&utm_campaign=uk-company-formation"
        }
      ]
    }
  ],
  "sections": [
    {
      "h2": "What do you get when you form a UK company?",
      "blocks": [
        {
          "t": "p",
          "text": "You get a separate legal entity with a company number (CRN) and a certificate of incorporation from Companies House, the UK's official company register. The company signs contracts, issues invoices and owns assets in its own name, and shareholders' liability is limited to the value of their shares."
        },
        {
          "t": "p",
          "text": "GOV.UK says most UK companies are limited by shares, and that's the type our packages form. You don't need much share capital. GOV.UK gives the example of a company issuing 500 shares at £1 each, which has share capital of £500, and you can go much lower. Share capital isn't linked to what the company is worth."
        },
        {
          "t": "p",
          "text": "What formation doesn't give you matters too. A company isn't a visa or residency, and it doesn't come with a bank account."
        }
      ]
    },
    {
      "h2": "How to form a UK company, step by step",
      "blocks": [
        {
          "t": "h3",
          "text": "1. Choose a company name"
        },
        {
          "t": "p",
          "text": "The name must usually end in Limited or Ltd and can't be the same as a registered company's name. Companies House treats some names as the same even when details differ, so adding \"UK\" or punctuation doesn't make a name new. Sensitive words, or words suggesting a link to government, need permission first."
        },
        {
          "t": "p",
          "text": "We check the name with you before you pay. You can also try it yourself in the search box on the [homepage](/en). That result is indicative, and the final decision comes when the application is filed."
        },
        {
          "t": "h3",
          "text": "2. Describe the business with SIC codes"
        },
        {
          "t": "p",
          "text": "The register asks you to describe the company's activity with one or more SIC codes. We pick codes that match what you'll actually sell. An online clothing shop has a different code from a software consultancy, and a mismatched code can lead to questions later from banks and payment providers."
        },
        {
          "t": "h3",
          "text": "3. Directors, shareholders and people with significant control"
        },
        {
          "t": "p",
          "text": "You need at least one director aged 16 or over and at least one shareholder, and they can be the same person. Every person with significant control (PSC) must be disclosed. The clearest example is someone who holds more than 25% of the shares or voting rights."
        },
        {
          "t": "p",
          "text": "If you and a partner split the shares 50/50, you're both PSCs. A third partner with 10% and no management role isn't a PSC because of that stake alone."
        },
        {
          "t": "h3",
          "text": "4. Registered office and director address"
        },
        {
          "t": "p",
          "text": "The company needs a physical UK address where official post can reach it. A PO Box isn't accepted. Every Eteform package includes a London registered office for the first year. We scan every Companies House and HMRC letter that arrives at that address and send it to you digitally."
        },
        {
          "t": "p",
          "text": "Each director also needs a service address, which appears on the public Companies House register. If you don't want your home address showing there, the Founder package and above include a London director service address. You can see what each package includes on the [packages page](/en/packages)."
        },
        {
          "t": "h3",
          "text": "5. Identity verification"
        },
        {
          "t": "p",
          "text": "[Identity verification](/en/identity-verification) is now a legal requirement for every director and PSC before incorporation. You can verify yourself through GOV.UK and send us your personal code, or we can do it for you. Eteform.com Ltd is a registered ACSP, supervised by HMRC for anti-money laundering (XTML00000224050)."
        },
        {
          "t": "p",
          "text": "We send you a secure verification link. You'll need your passport, a recent proof of personal address and a selfie taken on your phone. The fee is £30 per person with a chip e-passport and £120 per person with a passport without a chip. The camera step may not work on some older phones; a newer phone usually fixes it, and if not, message us on WhatsApp. The [identity verification guide](/en/verify-identity) explains both routes."
        },
        {
          "t": "h3",
          "text": "6. Pay, then we file"
        },
        {
          "t": "p",
          "text": "Once verification is complete, you pay the order in full by card, Apple Pay or PayPal. After payment we prepare and file form IN01. When you register online, the memorandum of association is created automatically, and GOV.UK lets companies use standard model articles instead of writing their own. We never file before payment is complete."
        },
        {
          "t": "h3",
          "text": "7. Receive your certificate"
        },
        {
          "t": "p",
          "text": "Once a complete file is submitted, GOV.UK says Companies House usually registers an online application within 24 hours. It can take longer if Companies House asks for more information. If timing matters, a [same-day filing option](/en/service/same-day) costs an extra £156. It applies on Companies House business days to a complete file sent before the usual 3pm UK cut-off, and Companies House timing isn't guaranteed."
        },
        {
          "t": "p",
          "text": "Your certificate and core company documents arrive digitally in your client area and by email, and you can download them from your client area whenever you need them."
        }
      ]
    },
    {
      "h2": "Where to see fees (without repeating the full tables here)",
      "blocks": [
        {
          "t": "p",
          "text": "Service fees start at £450. Every order also adds the Companies House online incorporation fee (£100) and an identity check per person (£30 with a chip passport, £120 without). The identity check is per person, not per role."
        },
        {
          "t": "p",
          "text": "Year-1 composition and renewals: [UK company formation cost](/en/uk-company-formation-cost). Tier comparison (Starter to Premium): [packages](/en/packages)."
        },
        {
          "t": "cta",
          "links": [
            {
              "label": "Start your order",
              "href": "/en/order"
            },
            {
              "label": "Ask us on WhatsApp",
              "href": "/api/track/wa?msg=Hello+%E2%80%94+I+want+UK+company+formation%3A+packages%2C+timeline%2C+and+documents.&locale=en&src=uk-company-formation&utm_source=whatsapp&utm_medium=site_cta&utm_campaign=uk-company-formation"
            }
          ]
        }
      ]
    },
    {
      "h2": "What about a bank account?",
      "blocks": [
        {
          "t": "p",
          "text": "You don't need a UK bank account to register the company. Banking comes after the certificate. From the Founder package upward, we guide you on the documents and information WorldFirst asks for, and we check your application with you before you submit it yourself. WorldFirst decides approval, and it is not guaranteed. Starter doesn't include this help."
        }
      ]
    },
    {
      "h2": "What happens after formation?",
      "blocks": [
        {
          "t": "p",
          "text": "When you register online, the company is usually set up for Corporation Tax at the same time. HMRC then posts the company's tax reference (UTR) to the registered office, usually about 15 days after incorporation. If you use our registered office, we scan it and send it to you digitally when it arrives."
        },
        {
          "t": "p",
          "text": "Ongoing duties start from there. The confirmation statement is due at least once every 12 months, and the Companies House fee for filing it online is £50. The first annual accounts are due within 21 months of incorporation. The registered office in your package covers the first year, and from year two you can renew it with us or appoint another UK address."
        },
        {
          "t": "p",
          "text": "If you'd like us to prepare and file the confirmation statement or accounts, or to renew the registered office, we'll tell you what's needed and what it costs before you commit. See [annual compliance](/en/annual-compliance). If you formed on the Founder package or above, this is when we start work on your WorldFirst application."
        }
      ]
    },
    {
      "h2": "Who is a UK company for?",
      "blocks": [
        {
          "t": "p",
          "text": "A few examples. An Amazon or Shopify seller who wants a UK entity to apply to sell into the UK; the platform decides whether to approve the account. A freelancer or agency with clients in Europe, the Gulf or elsewhere who needs contracts and invoices in a company name. The owner of an existing business who wants a separate entity for a new line of work."
        },
        {
          "t": "p",
          "text": "If you're forming from a particular country, these pages cover its documents and practical details: [from Egypt](/en/egypt), [from Saudi Arabia](/en/saudi) and [from the UAE](/en/uae). For Arab founders living outside the UK, see [UK Ltd for non-resident Arabs](/en/uk-ltd-for-arabs)."
        }
      ]
    },
    {
      "h2": "Why form your company with Eteform?",
      "blocks": [
        {
          "t": "p",
          "text": "Eteform.com Ltd is a UK company registered since 2015 under number 09613257. You can look it up on the Companies House register and check that the name, number and address match what you see here. We file your formation ourselves, follow up in Arabic and English on WhatsApp and email during UK business hours, and show every fee as its own line before you pay."
        }
      ]
    },
    {
      "h2": "Start your UK company",
      "blocks": [
        {
          "t": "p",
          "text": "Send us your proposed name, your email, your preferred language (Arabic or English) and when you need the company, on WhatsApp or at start@eteform.com. We'll check the name and send you an itemised quote before you pay anything. The identity check comes first, then full payment, and then we file and follow up until your certificate arrives."
        },
        {
          "t": "cta",
          "links": [
            {
              "label": "Start your order",
              "href": "/en/order"
            },
            {
              "label": "Compare packages",
              "href": "/en/packages"
            },
            {
              "label": "Ask us on WhatsApp",
              "href": "/api/track/wa?msg=Hello+%E2%80%94+I+want+UK+company+formation%3A+packages%2C+timeline%2C+and+documents.&locale=en&src=uk-company-formation&utm_source=whatsapp&utm_medium=site_cta&utm_campaign=uk-company-formation"
            }
          ]
        }
      ]
    }
  ],
  "faqTitle": "Companies House registration FAQs",
  "faqs": [
    {
      "question": "Can I form a UK company without travelling to the UK?",
      "answer": "Yes. Companies House registration is online, and identity verification is done remotely through a registered ACSP or GOV.UK. You don't need to travel to or live in the UK.",
      "id": "ukf-1"
    },
    {
      "question": "Where is the year-1 fee breakdown?",
      "answer": "On [UK company formation cost](/en/uk-company-formation-cost). Compare service tiers on [packages](/en/packages). Same-day filing, if you need it, is an optional £156 add-on on [same-day filing](/en/service/same-day).",
      "id": "ukf-2"
    },
    {
      "question": "What do the formation fees not include?",
      "answer": "The package fee, the Companies House fee and the identity check cover formation, and Starter includes the registered office for the first year. They don't include optional extras, or duties that fall due later, such as the confirmation statement and its £50 Companies House fee.",
      "id": "ukf-3"
    },
    {
      "question": "How long does it take to form a UK company?",
      "answer": "We file once the identity checks are done and the order is paid. GOV.UK says Companies House usually registers an online application within 24 hours, though it can take longer if Companies House asks for more information.",
      "id": "ukf-4"
    },
    {
      "question": "Is same-day incorporation available?",
      "answer": "Yes, for an extra £156. It applies on business days to a complete file sent before the usual 3pm UK cut-off, and Companies House timing isn't guaranteed.",
      "id": "ukf-5"
    },
    {
      "question": "What documents do I need?",
      "answer": "A valid passport for each director and person with significant control, a recent proof of personal address, a selfie during the identity check, a proposed company name in English, and a short description of the business. The UK registered office is included in our packages.",
      "id": "ukf-6"
    },
    {
      "question": "Do I need share capital to form the company?",
      "answer": "There's no large minimum. GOV.UK says a share can have any value and that shareholders must pay for their shares in full if the company shuts down, so it suggests a low value such as £1 per share.",
      "id": "ukf-7"
    },
    {
      "question": "Can I be the only director and shareholder?",
      "answer": "Yes. A company can have one director and one shareholder, and they can be the same person.",
      "id": "ukf-8"
    },
    {
      "question": "When does the company's UTR arrive?",
      "answer": "HMRC posts it to the registered office, usually about 15 days after incorporation. If you use our registered office, we send it to you digitally when it arrives.",
      "id": "ukf-9"
    },
    {
      "question": "Where do I find my certificate of incorporation?",
      "answer": "Your certificate and core company documents arrive by email and in your client area, where you can download them. A UK company doesn't get a trade licence the way it would in some countries; the certificate of incorporation is the official proof of registration.",
      "id": "ukf-10"
    },
    {
      "question": "Do you open a bank account for me?",
      "answer": "We don't open accounts ourselves. From the Founder package upward, we help with a WorldFirst business account application. WorldFirst decides approval, and it is not guaranteed.",
      "id": "ukf-11"
    },
    {
      "question": "Does a UK company give me residency or the right to work in the UK?",
      "answer": "No. Owning or running a UK company doesn't give you the right to live or work in the UK. That needs separate immigration permission. Forming a company is only a registration on the companies register.",
      "id": "ukf-12"
    }
  ]
};

export const FORMATION_AR: FormationCopy = {
  "title": "خطوات التسجيل لدى Companies House والمدة | Eteform",
  "description": "كيف يعمل تسجيل Ltd لدى Companies House: الاسم، ورمز SIC، والمديرون، والتحقق من الهوية، والعنوان المسجّل، ومتى تصل الشهادة. الرسوم والباقات على الصفحة الرئيسية وصفحة الباقات.",
  "h1": "خطوات التسجيل لدى Companies House والمدة",
  "intro": [
    {
      "t": "p",
      "text": "إيتيفورم مزوّد خدمات مؤسسية مسجّل (ACSP)، ويخضع لإشراف HMRC في مكافحة غسل الأموال (رقم التسجيل XTML00000224050). شركة بريطانية رقمها 09613257، مسجّلة منذ 2015."
    },
    {
      "t": "p",
      "text": "تسجيل Ltd يعني تسجيل شركة خاصة محدودة (Ltd) في بريطانيا لدى Companies House. الإجراء إلكتروني بالكامل، فتستطيع إنجازه من السعودية أو الإمارات أو مصر أو أي بلد آخر دون أن تسافر. الخدمة مناسبة لمن يعيش خارج بريطانيا، ومنهم المؤسسون العرب في الخليج ومصر، ونتابع معك بالعربية أو الإنجليزية. تبدأ أتعابنا من £450 لباقة البداية، ويُضاف إليها رسم Companies House وقدره £100، ورسم التحقق من الهوية لكل مدير ولكل شخص ذي سيطرة كبيرة: £30 مع جواز بشريحة، و£120 مع جواز بلا شريحة. وتذكر GOV.UK أن الشركة تُسجَّل عادةً خلال 24 ساعة من تقديم الطلب الإلكتروني، ويتوفر التقديم في نفس اليوم مقابل £156 إضافية. وبعد التأسيس ترسل HMRC الرقم الضريبي للشركة (UTR) عادةً خلال نحو 15 يوماً."
    },
    {
      "t": "p",
      "text": "تشرح هذه الصفحة المسار من أوله: كيف تختار الاسم، وما البيانات التي يطلبها السجل، ومتى تدفع، ومتى تصلك الشهادة، وما الذي يحدث بعدها. وإذا كنت تعيش خارج بريطانيا، فخطوات العنوان المسجّل والتحقق من الهوية والضرائب مشروحة أدناه. وللمؤسسين العرب خارج بريطانيا ابدأ من [دليل المؤسس العربي](/uk-ltd-for-arabs). وصفحات البلدان مثل [من مصر](/egypt) و[من السعودية](/saudi) و[من الإمارات](/uae) تتناول المستندات المحلية."
    },
    {
      "t": "cta",
      "links": [
        {
          "label": "ابدأ طلب التأسيس",
          "href": "/order"
        },
        {
          "label": "قارن الباقات",
          "href": "/packages"
        },
        {
          "label": "اسألنا على واتساب",
          "href": "/api/track/wa?msg=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B+%E2%80%94+%D8%A3%D8%B1%D9%8A%D8%AF+%D8%AA%D8%A3%D8%B3%D9%8A%D8%B3+%D8%B4%D8%B1%D9%83%D8%A9+%D9%81%D9%8A+%D8%A8%D8%B1%D9%8A%D8%B7%D8%A7%D9%86%D9%8A%D8%A7%3A+%D8%A7%D9%84%D8%A8%D8%A7%D9%82%D8%A7%D8%AA+%D9%88%D8%A7%D9%84%D9%85%D8%AF%D8%A9+%D9%88%D8%A7%D9%84%D9%85%D8%B3%D8%AA%D9%86%D8%AF%D8%A7%D8%AA.&locale=ar&src=uk-company-formation&utm_source=whatsapp&utm_medium=site_cta&utm_campaign=uk-company-formation"
        }
      ]
    }
  ],
  "sections": [
    {
      "h2": "ما الذي تحصل عليه عند تأسيس شركة بريطانية؟",
      "blocks": [
        {
          "t": "p",
          "text": "تحصل على كيان قانوني مستقل له رقم تسجيل (CRN) وشهادة تأسيس صادرة من Companies House، وهو السجل الرسمي للشركات في المملكة المتحدة. الشركة توقّع العقود باسمها، وتصدر الفواتير، وتملك الأصول، ومسؤولية المساهمين فيها محدودة بقيمة الأسهم التي يملكونها."
        },
        {
          "t": "p",
          "text": "تذكر GOV.UK أن معظم الشركات البريطانية محدودة بالأسهم، وهذا هو الشكل الذي نؤسسه في باقاتنا. ولا تحتاج إلى رأس مال كبير: تذكر GOV.UK مثالاً لشركة أصدرت 500 سهم بقيمة جنيه واحد للسهم، فيكون رأس مالها المصدر £500، ويمكن أن يكون أقل من ذلك بكثير. ورأس المال المسجّل لا علاقة له بقيمة الشركة الفعلية."
        },
        {
          "t": "p",
          "text": "وما لا يمنحه التأسيس مهم أيضاً: الشركة ليست تأشيرة ولا إقامة، ولا تأتي ومعها حساب بنكي."
        }
      ]
    },
    {
      "h2": "خطوات تأسيس شركة بريطانية",
      "blocks": [
        {
          "t": "h3",
          "text": "1. اختيار اسم الشركة"
        },
        {
          "t": "p",
          "text": "يجب أن ينتهي الاسم عادةً بكلمة Limited أو Ltd، وألا يطابق اسم شركة مسجّلة أخرى. وتعدّ Companies House بعض الأسماء متطابقة حتى لو اختلفت في التفاصيل، فإضافة كلمة UK أو علامة ترقيم لا تجعل الاسم جديداً. كما تحتاج بعض الكلمات الحساسة، أو التي توحي بصلة بجهة حكومية، إلى إذن مسبق."
        },
        {
          "t": "p",
          "text": "نفحص الاسم معك قبل أن تدفع. وتستطيع أن تجرّبه بنفسك أولاً من خانة البحث في [الصفحة الرئيسية](/)، والنتيجة هناك إرشادية، والقبول النهائي يكون عند تقديم الطلب."
        },
        {
          "t": "h3",
          "text": "2. تحديد النشاط ورموز SIC"
        },
        {
          "t": "p",
          "text": "يطلب السجل وصف نشاط الشركة برمز أو أكثر من رموز SIC. نختار الرموز التي تصف ما ستبيعه فعلاً، فمتجر إلكتروني للملابس يختلف رمزه عن شركة استشارات برمجية، والرمز الخاطئ قد يسبب أسئلة لاحقاً من البنوك ومنصات الدفع."
        },
        {
          "t": "h3",
          "text": "3. المديرون والمساهمون والأشخاص ذوو السيطرة الكبيرة"
        },
        {
          "t": "p",
          "text": "تحتاج الشركة إلى مدير واحد على الأقل لا يقل عمره عن 16 سنة، ومساهم واحد على الأقل، ويجوز أن يكون الشخص نفسه. ويجب الإفصاح عن كل شخص ذي سيطرة كبيرة (PSC)، وأوضح مثال عليه من يملك أكثر من 25% من الأسهم أو حقوق التصويت."
        },
        {
          "t": "p",
          "text": "فلو أسست الشركة مع شريك وقسّمتما الأسهم مناصفة، فكلاكما شخص ذو سيطرة كبيرة. أما شريك ثالث يملك 10% فقط ولا يدير شيئاً، فلا يُعدّ كذلك بسبب حصته وحدها."
        },
        {
          "t": "h3",
          "text": "4. العنوان المسجّل وعنوان المدير"
        },
        {
          "t": "p",
          "text": "يجب أن يكون للشركة عنوان فعلي داخل المملكة المتحدة تصل إليه المراسلات الرسمية، ولا يُقبل صندوق بريد. كل باقاتنا تشمل عنواناً مسجّلاً في لندن للسنة الأولى. وكل رسائل Companies House وHMRC التي تصل إلى هذا العنوان نمسحها ضوئياً ونرسلها إليك إلكترونياً."
        },
        {
          "t": "p",
          "text": "ويحتاج كل مدير كذلك إلى عنوان مراسلات يظهر في السجل العام لدى Companies House. فإن لم تُرد أن يظهر عنوان سكنك هناك، فباقة المؤسس (Founder) وما فوقها تتضمن عنوان مراسلات للمدير في لندن. وتجد ما تشمله كل باقة في [صفحة الباقات](/packages)."
        },
        {
          "t": "h3",
          "text": "5. التحقق من الهوية"
        },
        {
          "t": "p",
          "text": "صار [التحقق من الهوية](/identity-verification) شرطاً قانونياً لكل مدير ولكل شخص ذي سيطرة كبيرة قبل التأسيس. يمكنك إنجازه بنفسك عبر GOV.UK ثم إرسال الرمز الشخصي إلينا، أو أن نتولاه نحن. إيتيفورم مزوّد خدمات مؤسسية مسجّل (ACSP)، ويخضع لإشراف HMRC في مكافحة غسل الأموال (رقم التسجيل XTML00000224050)."
        },
        {
          "t": "p",
          "text": "نرسل إليك رابط تحقق آمناً، وتحتاج إلى جواز السفر، وإثبات عنوان شخصي حديث، وصورة شخصية (سيلفي) تلتقطها بالهاتف. رسم التحقق £30 للشخص الذي يحمل جوازاً إلكترونياً بشريحة، و£120 للشخص الذي يحمل جوازاً بلا شريحة. وقد لا تعمل خطوة الكاميرا على بعض الهواتف القديمة، وغالباً يحل هاتف أحدث المشكلة، وإن لم يحلها فراسلنا على واتساب. وتشرح صفحة [التحقق من الهوية](/verify-identity) الطريقين بالتفصيل."
        },
        {
          "t": "h3",
          "text": "6. الدفع ثم التقديم"
        },
        {
          "t": "p",
          "text": "بعد اكتمال التحقق يُدفع مبلغ الطلب كاملاً، بالبطاقة أو Apple Pay أو PayPal، ثم نُعدّ نموذج التأسيس IN01 ونقدّمه. ومع التسجيل الإلكتروني يُنشأ عقد التأسيس (Memorandum) تلقائياً، وتسمح GOV.UK باعتماد النظام الأساسي النموذجي (Model Articles) بدلاً من كتابة نظام خاص. لا نقدّم أي طلب قبل اكتمال الدفع."
        },
        {
          "t": "h3",
          "text": "7. استلام شهادة التأسيس"
        },
        {
          "t": "p",
          "text": "بعد تقديم الملف المكتمل، تذكر GOV.UK أن Companies House تسجّل الطلب الإلكتروني عادةً خلال 24 ساعة. وقد تطول المدة إذا طلبت Companies House معلومات إضافية. وإن كان التوقيت مهماً لك، فهناك خيار [التقديم في نفس اليوم](/service/same-day) بـ £156 إضافية. يسري في أيام عمل Companies House على الملف المكتمل قبل موعد الإغلاق المعتاد الساعة 3 عصراً بتوقيت بريطانيا، ولا نضمن توقيت إصدار Companies House للشهادة."
        },
        {
          "t": "p",
          "text": "تصلك الشهادة ومستندات الشركة الأساسية إلكترونياً في حسابك لدينا وعلى بريدك، وتستطيع تنزيلها من حسابك متى احتجت إليها."
        }
      ]
    },
    {
      "h2": "أين ترى الرسوم دون تكرار الجداول هنا",
      "blocks": [
        {
          "t": "p",
          "text": "أتعاب الخدمة تبدأ من £450. ويُضاف إلى كل طلب رسم التأسيس الإلكتروني لدى Companies House (£100) والتحقق من الهوية لكل شخص (£30 مع جواز بشريحة، و£120 بدونه). ورسم التحقق عن كل شخص لا عن كل صفة."
        },
        {
          "t": "p",
          "text": "تركيب تكلفة السنة الأولى والتجديدات: [تكلفة تأسيس شركة في بريطانيا](/uk-company-formation-cost). مقارنة المستويات من البداية إلى بريميوم: [الباقات](/packages)."
        },
        {
          "t": "cta",
          "links": [
            {
              "label": "ابدأ طلب التأسيس",
              "href": "/order"
            },
            {
              "label": "اسألنا على واتساب",
              "href": "/api/track/wa?msg=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B+%E2%80%94+%D8%A3%D8%B1%D9%8A%D8%AF+%D8%AA%D8%A3%D8%B3%D9%8A%D8%B3+%D8%B4%D8%B1%D9%83%D8%A9+%D9%81%D9%8A+%D8%A8%D8%B1%D9%8A%D8%B7%D8%A7%D9%86%D9%8A%D8%A7%3A+%D8%A7%D9%84%D8%A8%D8%A7%D9%82%D8%A7%D8%AA+%D9%88%D8%A7%D9%84%D9%85%D8%AF%D8%A9+%D9%88%D8%A7%D9%84%D9%85%D8%B3%D8%AA%D9%86%D8%AF%D8%A7%D8%AA.&locale=ar&src=uk-company-formation&utm_source=whatsapp&utm_medium=site_cta&utm_campaign=uk-company-formation"
            }
          ]
        }
      ]
    },
    {
      "h2": "ماذا عن الحساب البنكي؟",
      "blocks": [
        {
          "t": "p",
          "text": "لا تحتاج إلى حساب بنكي بريطاني لتسجيل الشركة، فالحساب خطوة تأتي بعد صدور الشهادة. من باقة المؤسس فما فوق نرشدك إلى المستندات والمعلومات التي يطلبها WorldFirst، ونراجع الطلب معك قبل أن تقدّمه بنفسك. القرار لدى WorldFirst، والموافقة غير مضمونة. أما باقة البداية فلا تشمل هذه المساعدة."
        }
      ]
    },
    {
      "h2": "ماذا يحدث بعد التأسيس؟",
      "blocks": [
        {
          "t": "p",
          "text": "عند التسجيل الإلكتروني تُسجَّل الشركة عادةً في ضريبة الشركات تلقائياً، ثم ترسل HMRC الرقم الضريبي للشركة (UTR) بالبريد إلى العنوان المسجّل، عادةً بعد نحو 15 يوماً من التأسيس. وإن كنت تستخدم عنواننا المسجّل، نمسح الخطاب ونرسله إليك إلكترونياً عند وصوله."
        },
        {
          "t": "p",
          "text": "بعدها تبدأ الالتزامات الدورية. بيان التأكيد (Confirmation Statement) يُقدَّم مرة على الأقل كل 12 شهراً، ورسمه لدى Companies House £50 عند تقديمه إلكترونياً. والحسابات السنوية الأولى تُقدَّم خلال 21 شهراً من التأسيس. والعنوان المسجّل المشمول في الباقة يغطي السنة الأولى، ومن السنة الثانية تجدده معنا أو تعيّن عنواناً بريطانياً آخر."
        },
        {
          "t": "p",
          "text": "إن أردت أن نُعدّ بيان التأكيد أو الحسابات ونقدّمها عنك، أو أن نجدد العنوان المسجّل، نخبرك بالمطلوب وتكلفته قبل أن تلتزم بشيء. وتجد التفاصيل في صفحة [الالتزامات السنوية](/annual-compliance). وإن أسست الشركة على باقة المؤسس أو أعلى، فهذا هو الوقت الذي نبدأ فيه العمل على طلب WorldFirst."
        }
      ]
    },
    {
      "h2": "لمن تناسب الشركة البريطانية؟",
      "blocks": [
        {
          "t": "p",
          "text": "بعض الأمثلة: بائع على Amazon أو Shopify يريد كياناً بريطانياً يتقدّم به للبيع في السوق البريطانية، علماً بأن قبول الحساب قرار المنصة نفسها. ومستقل أو وكالة تتعامل مع عملاء في أوروبا والخليج وغيرهما وتحتاج إلى عقود وفواتير باسم شركة. وصاحب عمل قائم يريد كياناً مستقلاً لنشاط جديد."
        },
        {
          "t": "p",
          "text": "وإن كنت تؤسس من بلد بعينه، فهذه الصفحات تتناول المستندات والتفاصيل العملية لكل بلد: [من مصر](/egypt)، و[من السعودية](/saudi)، و[من الإمارات](/uae). وللمؤسسين العرب المقيمين خارج بريطانيا، راجع [دليل المؤسس العربي](/uk-ltd-for-arabs)."
        }
      ]
    },
    {
      "h2": "لماذا تؤسس شركتك مع Eteform؟",
      "blocks": [
        {
          "t": "p",
          "text": "Eteform.com Ltd شركة بريطانية مسجّلة منذ 2015 برقم 09613257، ويمكنك أن تبحث عنها بنفسك في سجل Companies House وتطابق الاسم والرقم والعنوان مع ما تراه هنا. نقدّم ملف التأسيس بأنفسنا، ونتابع معك بالعربية والإنجليزية على واتساب والبريد خلال ساعات العمل في بريطانيا، ونعرض كل رسم في بند منفصل قبل أن تدفع."
        }
      ]
    },
    {
      "h2": "ابدأ تأسيس شركتك البريطانية",
      "blocks": [
        {
          "t": "p",
          "text": "أرسل لنا الاسم المقترح، وبريدك الإلكتروني، ولغتك المفضلة (العربية أو الإنجليزية)، ومتى تحتاج الشركة، على واتساب أو على start@eteform.com. نفحص الاسم ونرسل لك عرضاً مفصّلاً قبل أن تدفع أي شيء. بعدها يأتي التحقق من الهوية، ثم الدفع الكامل، ثم نقدّم الملف ونتابعك حتى تصلك الشهادة."
        },
        {
          "t": "cta",
          "links": [
            {
              "label": "ابدأ طلب التأسيس",
              "href": "/order"
            },
            {
              "label": "قارن الباقات",
              "href": "/packages"
            },
            {
              "label": "اسألنا على واتساب",
              "href": "/api/track/wa?msg=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B+%E2%80%94+%D8%A3%D8%B1%D9%8A%D8%AF+%D8%AA%D8%A3%D8%B3%D9%8A%D8%B3+%D8%B4%D8%B1%D9%83%D8%A9+%D9%81%D9%8A+%D8%A8%D8%B1%D9%8A%D8%B7%D8%A7%D9%86%D9%8A%D8%A7%3A+%D8%A7%D9%84%D8%A8%D8%A7%D9%82%D8%A7%D8%AA+%D9%88%D8%A7%D9%84%D9%85%D8%AF%D8%A9+%D9%88%D8%A7%D9%84%D9%85%D8%B3%D8%AA%D9%86%D8%AF%D8%A7%D8%AA.&locale=ar&src=uk-company-formation&utm_source=whatsapp&utm_medium=site_cta&utm_campaign=uk-company-formation"
            }
          ]
        }
      ]
    }
  ],
  "faqTitle": "أسئلة شائعة عن التسجيل لدى Companies House",
  "faqs": [
    {
      "question": "هل يمكن تأسيس شركة بريطانية دون السفر إلى بريطانيا؟",
      "answer": "نعم. التسجيل لدى Companies House إلكتروني، والتحقق من الهوية يتم عن بُعد عبر مزوّد خدمات مؤسسية مسجّل (ACSP) أو عبر GOV.UK. لا يُشترط أن تسافر أو تقيم في المملكة المتحدة.",
      "id": "ukf-1"
    },
    {
      "question": "أين تفصيل رسوم السنة الأولى؟",
      "answer": "في [تكلفة تأسيس شركة في بريطانيا](/uk-company-formation-cost). قارن مستويات الخدمة في [الباقات](/packages). والتقديم في نفس اليوم، إن احتجته، إضافة اختيارية بـ £156 في [التقديم في نفس اليوم](/service/same-day).",
      "id": "ukf-2"
    },
    {
      "question": "ما الذي لا تشمله رسوم التأسيس؟",
      "answer": "أتعاب الباقة ورسم Companies House ورسم التحقق من الهوية تغطي التأسيس، وتشمل باقة البداية العنوان المسجّل للسنة الأولى. ولا تشمل الإضافات الاختيارية، ولا الالتزامات التي يحين موعدها لاحقاً مثل بيان التأكيد ورسمه لدى Companies House £50.",
      "id": "ukf-3"
    },
    {
      "question": "كم يستغرق تأسيس شركة بريطانية؟",
      "answer": "نقدّم الملف بعد اكتمال التحقق من الهوية والدفع. وتذكر GOV.UK أن Companies House تسجّل الطلب الإلكتروني عادةً خلال 24 ساعة، وقد تطول المدة إذا طلبت معلومات إضافية.",
      "id": "ukf-4"
    },
    {
      "question": "هل يوجد تأسيس في نفس اليوم؟",
      "answer": "نعم، مقابل £156 إضافية. يسري في أيام العمل على الملف المكتمل قبل الساعة 3 عصراً بتوقيت بريطانيا عادةً، ولا نضمن توقيت إصدار Companies House للشهادة.",
      "id": "ukf-5"
    },
    {
      "question": "ما المستندات المطلوبة لتأسيس الشركة؟",
      "answer": "جواز سفر ساري لكل مدير ولكل شخص ذي سيطرة كبيرة، وإثبات عنوان شخصي حديث، وصورة شخصية (سيلفي) أثناء التحقق، واسم مقترح للشركة بالإنجليزية، ووصف مختصر لنشاطها. العنوان المسجّل في بريطانيا مشمول في باقاتنا.",
      "id": "ukf-6"
    },
    {
      "question": "هل أحتاج إلى رأس مال لتأسيس الشركة؟",
      "answer": "لا يُشترط حد أدنى كبير. تذكر GOV.UK أن قيمة السهم يمكن أن تكون أي مبلغ، وأن المساهم يلتزم بدفع قيمة أسهمه كاملة إذا أُغلقت الشركة، ولهذا تقترح قيمة منخفضة مثل جنيه واحد للسهم.",
      "id": "ukf-7"
    },
    {
      "question": "هل يمكن أن أكون المدير والمساهم الوحيد؟",
      "answer": "نعم. يجوز أن يكون للشركة مدير واحد ومساهم واحد، ويجوز أن يكون الشخص نفسه.",
      "id": "ukf-8"
    },
    {
      "question": "متى يصل الرقم الضريبي للشركة (UTR)؟",
      "answer": "ترسله HMRC بالبريد إلى العنوان المسجّل، عادةً بعد نحو 15 يوماً من التأسيس. وإن كنت تستخدم عنواننا المسجّل، نرسله إليك إلكترونياً عند وصوله.",
      "id": "ukf-9"
    },
    {
      "question": "أين أجد شهادة التأسيس بعد التسجيل؟",
      "answer": "تصلك شهادة التأسيس ومستندات الشركة الأساسية على بريدك الإلكتروني وفي حسابك لدينا، وتستطيع تنزيلها من هناك. الشركة البريطانية ليس لها رخصة تجارية كما في بعض البلدان، وشهادة التأسيس هي الإثبات الرسمي لتسجيلها.",
      "id": "ukf-10"
    },
    {
      "question": "هل تفتحون لي حساباً بنكياً؟",
      "answer": "لا نفتح الحسابات بأنفسنا. من باقة المؤسس فما فوق نساعدك في طلب حساب أعمال لدى WorldFirst. القرار لدى WorldFirst، والموافقة غير مضمونة.",
      "id": "ukf-11"
    },
    {
      "question": "هل تمنحني الشركة البريطانية إقامة أو حق العمل في بريطانيا؟",
      "answer": "لا. امتلاك الشركة أو إدارتها لا يمنحك حق الإقامة أو العمل في المملكة المتحدة، فذلك يحتاج إلى إذن هجرة مستقل. تأسيس الشركة تسجيل في سجل الشركات فقط.",
      "id": "ukf-12"
    }
  ]
};

/** CW-COPY-B intro swap (held off until SEO/GM release with head-term pack). */
export const P1B_INTRO_ENABLED = false;
export const P1B_INTRO_SWAP: Record<"ar" | "en", { before: string; after: string }> = {
  ar: {
    before:
      "تسجيل Ltd يعني تسجيل شركة خاصة محدودة (Ltd) في بريطانيا لدى Companies House. الإجراء إلكتروني بالكامل، فتستطيع إنجازه من السعودية أو الإمارات أو مصر أو أي بلد آخر دون أن تسافر. الخدمة مناسبة لمن يعيش خارج بريطانيا، ومنهم المؤسسون العرب في الخليج ومصر، ونتابع معك بالعربية أو الإنجليزية. تبدأ أتعابنا من £450 لباقة البداية، ويُضاف إليها رسم Companies House وقدره £100، ورسم التحقق من الهوية لكل مدير ولكل شخص ذي سيطرة كبيرة: £30 مع جواز بشريحة، و£120 مع جواز بلا شريحة. وتذكر GOV.UK أن الشركة تُسجَّل عادةً خلال 24 ساعة من تقديم الطلب الإلكتروني، ويتوفر التقديم في نفس اليوم مقابل £156 إضافية. وبعد التأسيس ترسل HMRC الرقم الضريبي للشركة (UTR) عادةً خلال نحو 15 يوماً.",
    after:
      "التسجيل لدى Companies House هو الخطوة الرسمية التي تُنشئ شركتك الخاصة المحدودة (Ltd) في بريطانيا. الإجراء إلكتروني بالكامل دون سفر. تبدأ أتعابنا من £450 لباقة البداية، ويُضاف إليها رسم Companies House £100 والتحقق من الهوية. بعد تقديم الملف مكتملًا ومدفوعًا، تذكر GOV.UK أن الطلب الإلكتروني يُسجَّل عادةً خلال 24 ساعة، وهذا غير مضمون. وللعرض التجاري راجع [الرئيسية](/).",
  },
  en: {
    before:
      "UK Ltd registration means registering a private limited company (Ltd) at Companies House. It is all done online, from Saudi Arabia, the UAE, Egypt or anywhere else, with no travel. It suits founders who live outside the UK, including Arabic speakers in the Gulf and Egypt, and we work with you in Arabic or English. Our Starter package is £450. You also pay the £100 Companies House fee and an identity check for each director and each person with significant control: £30 with a chipped passport, £120 without. GOV.UK says Companies House usually registers an online application within 24 hours, and same-day filing costs an extra £156. HMRC then posts the company's UTR, usually in about 15 days.",
    after:
      "Companies House registration is the official step that creates your private limited company (Ltd) in the UK. It is all done online with no travel. Our Starter package is £450 plus the £100 Companies House fee and identity checks. Once the file is complete and paid, GOV.UK says online applications are usually registered within 24 hours, and that timing is not guaranteed. For the commercial offer, go to the [homepage](/en).",
  },
};
