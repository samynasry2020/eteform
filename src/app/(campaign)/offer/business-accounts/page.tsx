import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { OfferLeadForm } from "@/app/(campaign)/offer/business-accounts/offer-form";
import { JsonLdScript } from "@/components/seo/json-ld";
import { getRequestLocale } from "@/lib/i18n";
import { absoluteUrl, siteConfig, whatsappHref } from "@/lib/site";

/*
 * Campaign page copy: Content Writer finals (en.final.md / ar.final.md,
 * jsonld-*.final.json), approved 11 Nov 2026. Copy is verbatim; do not edit
 * here without a new final. The FAQ arrays below are the exact JSON-LD
 * mainEntity text, so the visible FAQ and FAQPage JSON-LD stay 1:1.
 */

type Card = {
  name: string;
  price: string;
  fees: string;
  lines: string[];
  btn: string;
  href: string;
};

type OfferCopy = {
  title: string;
  description: string;
  ogLocale: string;
  h1: string;
  lead: string;
  fees: string;
  acsp: string;
  cta: string;
  ctaHref: string;
  h2bank: string;
  bank: string;
  h2do: string;
  do: string;
  h2pk: string;
  pk: string;
  note: string;
  badge: string;
  cards: Card[];
  starter: string;
  h2talk: string;
  talk: string;
  h2faq: string;
  faq: Array<{ question: string; answer: string }>;
  waLabel: string;
  foot: string;
  formNames: Record<string, string>;
  wa: string;
};

const COPY: Record<"en" | "ar", OfferCopy> = {
  "en": {
    "h1": "UK company formation with WorldFirst account application help",
    "lead": "From the Founder package upward, we help you form a UK limited company and then help with your WorldFirst application after the company is formed. WorldFirst reviews the file and decides whether to approve it, and which currencies and receiving details you can use; approval is not guaranteed.",
    "fees": "The service fee is £650 on Founder, £850 on Business and £1,600 on Premium, plus an identity check per person (one director with a chip passport included in the package; £30 per additional person, £120 without a chip) for each director or shareholder who must be verified, and the separate £100 Companies House fee. The Starter package at £450 covers formation and a London registered office only, without WorldFirst application help.",
    "acsp": "Eteform.com Ltd is a registered ACSP, supervised by HMRC for anti-money laundering (XTML00000224050). We are UK company 09613257, registered since 2015.",
    "cta": "Start with Founder",
    "ctaHref": "/en/order?package=uk-founder",
    "h2bank": "Is WorldFirst a bank?",
    "bank": "For a non-resident who wants a business account for a UK company, WorldFirst offers a WorldFirst World Account, a multi-currency account for sending, receiving, holding and converting business payments. It is not a bank, and it is not a bank account: World First UK Limited is authorised by the Financial Conduct Authority as an Electronic Money Institution, firm reference number 900508. If the application is approved, WorldFirst may add receiving details in currencies it supports, including GBP, USD and EUR among others it currently publishes, and availability is, as WorldFirst publishes, subject to where you're registered (checked November 2026).",
    "h2do": "What do we do, and what does WorldFirst decide?",
    "do": "We form the UK company, carry out the Companies House identity checks, and, from the Founder package upward, help with your WorldFirst application after the company is formed. In practice, we guide you on the documents and information WorldFirst asks for, and we check your application with you before you submit it yourself. You can also read [how WorldFirst application help works](https://eteform.com/en/uk-banking). WorldFirst runs its own Know Your Customer, fraud and compliance checks. It may ask for further documents, and it may decline an application or limit the currencies, receiving details or payment routes available to you. Some activities and some jurisdictions fall outside what it will support. We do not guarantee approval, and we cannot confirm eligibility before WorldFirst has finished its review.",
    "h2pk": "Packages on this offer",
    "pk": "This page covers the three packages that include help with your WorldFirst application. Founder is £650 and includes UK limited company formation, a London registered office for the first year, a director service address so your home address stays off the public register, and help with your WorldFirst application. Compared with Starter, Founder adds WorldFirst application help and that director service address. Business is £850: everything in Founder, plus a full trading address (Virtual Business Address). Premium is £1,600: everything in Business, plus UK phone answering in your company's name. On every package you also pay the identity check per person and the £100 Companies House fee.",
    "note": "Service fee below. Add an identity check per person (one director with a chip passport included in the package; £30 per additional person, £120 without a chip) and a separate £100 Companies House fee. From Founder upward, help with your WorldFirst application is included. WorldFirst decides approval, and it is not guaranteed.",
    "badge": "Most chosen",
    "cards": [
      {
        "name": "Founder",
        "price": "£650",
        "fees": "+ £30 ID check per additional person (one director with a chip passport included; £120 without a chip) · + £100 register fee",
        "lines": [
          "UK Ltd formation",
          "London registered office (first year)",
          "Director service address",
          "Help with your WorldFirst application"
        ],
        "btn": "Start this package",
        "href": "/en/order?package=uk-founder"
      },
      {
        "name": "Business",
        "price": "£850",
        "fees": "+ £30 ID check per additional person (one director with a chip passport included; £120 without a chip) · + £100 register fee",
        "lines": [
          "Everything in Founder, plus a full trading address (Virtual Business Address)"
        ],
        "btn": "Start this package",
        "href": "/en/order?package=uk-business"
      },
      {
        "name": "Premium",
        "price": "£1,600",
        "fees": "+ £30 ID check per additional person (one director with a chip passport included; £120 without a chip) · + £100 register fee",
        "lines": [
          "Everything in Business, plus UK phone answering in your company's name"
        ],
        "btn": "Start this package",
        "href": "/en/order?package=uk-premium"
      }
    ],
    "starter": "Only need the company and a London registered office? Starter is £450, plus the identity check per person and the £100 Companies House fee, without WorldFirst application help. [See all packages](/en/packages)",
    "h2talk": "Talk to us",
    "talk": "Leave your name, WhatsApp number and the package you have in mind, or message us on WhatsApp at +44 7418 316616 during UK business hours. Tell us where you live and what the company will do, without sending sensitive documents in the first message. We will explain the steps and whether this service fits you.",
    "h2faq": "Frequently asked questions",
    "faq": [
      {
        "question": "Do you open a WorldFirst account for me, or guarantee approval?",
        "answer": "No. From the Founder package upward we help with your WorldFirst application after the company is formed. WorldFirst reviews the file and decides whether to approve it. Approval, currencies and receiving details are not guaranteed."
      },
      {
        "question": "Is WorldFirst a bank?",
        "answer": "No. World First UK Limited is authorised by the Financial Conduct Authority as an Electronic Money Institution, firm reference number 900508. It is not a bank, and this is not a bank account. An approved account can be used to send, receive, hold and convert business payments, and WorldFirst may add receiving details in currencies it supports. Features, currencies and routes are WorldFirst's to confirm after its review."
      },
      {
        "question": "Will I get separate business accounts in the UK, the UAE and the United States?",
        "answer": "No. If WorldFirst approves the application, you get one World Account. WorldFirst may then let you add receiving details in currencies it supports, which can include GBP, USD and EUR, among others it publishes. Availability is WorldFirst's decision and, as WorldFirst publishes, is subject to where you're registered. That is not the same as opening a local account in each country."
      },
      {
        "question": "Which packages include WorldFirst application help?",
        "answer": "Founder (£650), Business (£850) and Premium (£1,600) include help with your WorldFirst application. The Starter package at £450 covers formation and a London registered office only, and does not include that help. Every package also adds an identity check per person (one director with a chip passport included in the package; £30 per additional person, £120 without a chip) for each director or shareholder who must be verified, and the £100 Companies House fee. WorldFirst still decides approval on every application. WorldFirst currently publishes that the World Account itself is free to open, with no ongoing account fees; its payment and conversion fees are on its pricing page and can change."
      },
      {
        "question": "What documents does WorldFirst usually ask for?",
        "answer": "Typically a valid passport or driving licence for the applying director, identity documents for shareholders who own 25% or more, the Companies House number and company details (which must match the public record), a trading address if it differs from the registered office, the industry, an estimate of monthly turnover, the applying director's residential address, and the names and dates of birth of the current directors. WorldFirst may also ask for proof of address from the past three months, evidence of the source of funds, a website, or a declaration of beneficial ownership. If it asks for a bank statement, WorldFirst says that statement must be from a licensed bank, not Wise, Revolut or Tide, and dated within the past three months."
      },
      {
        "question": "How long does WorldFirst take to review an application?",
        "answer": "WorldFirst publishes that a review can take up to two working days, and that it may ask for more information in the meantime. That is a published review window, not a promise that the account will be approved or ready in that time. See [WorldFirst's guide to opening a World Account as a company](https://www.worldfirst.com/uk/help-center/onboarding/open-a-world-account-as-company/)."
      },
      {
        "question": "I don't live in the UK. Can I still apply?",
        "answer": "You can form a UK company without living in the UK or travelling there. A WorldFirst application is a separate review, completed online, and WorldFirst decides eligibility after its own checks. WorldFirst's published list of countries and regions it serves does not name the UAE, Saudi Arabia or Egypt; that page is not clearly a list of countries where directors may live, and WorldFirst still decides each application. We cannot confirm eligibility in advance, so ask us about your situation before you rely on an account."
      },
      {
        "question": "Can individuals pay me directly?",
        "answer": "WorldFirst states that it \"does not permit clients to accept funds from individual sources.\" Direct payments from individuals are not allowed under that rule. WorldFirst does publish that you may receive payouts from approved marketplaces, payment service providers and, if you are a freelancer, freelancer platforms, subject to its checks, and that it may ask for invoices or contracts before releasing a payment."
      },
      {
        "question": "Will you apply to a high-street bank such as Barclays or HSBC?",
        "answer": "No. Our help covers WorldFirst only. We do not apply to high-street banks such as Barclays or HSBC for you."
      }
    ],
    "title": "UK company + WorldFirst application help",
    "description": "Form a UK limited company and, from Founder upward, get help with your WorldFirst application. WorldFirst decides approval; it is not guaranteed.",
    "ogLocale": "en_GB",
    "waLabel": "WhatsApp now",
    "foot": "Eteform.com Ltd · registered ACSP, supervised by HMRC for anti-money laundering (XTML00000224050) · 09613257",
    "formNames": {
      "uk-founder": "Founder",
      "uk-business": "Business",
      "uk-premium": "Premium"
    },
    "wa": "Hi, I'd like to know more about the UK company + WorldFirst business account offer"
  },
  "ar": {
    "h1": "تسجيل شركة بريطانية مع المساعدة في طلب حساب WorldFirst",
    "lead": "من باقة المؤسس فما فوق نساعدك في تأسيس شركة بريطانية محدودة، ثم نساعدك في طلب WorldFirst بعد تأسيس الشركة. يراجع WorldFirst الملف ويقرر قبول الطلب أو رفضه، وأي العملات وتفاصيل الاستلام تُتاح لك، والموافقة غير مضمونة.",
    "fees": "رسوم الخدمة £650 على باقة المؤسس، و£850 على باقة الأعمال، و£1,600 على باقة بريميوم، ويُضاف تحقق الهوية لكل شخص (£30 للجواز ذي الشريحة أو £120 بدونه) عن كل مدير أو مساهم يلزم التحقق منه، ورسم Companies House البالغ £100 منفصلاً. أما باقة البداية بسعر £450 فتشمل التأسيس والعنوان المسجّل في لندن فقط، دون مساعدة طلب WorldFirst.",
    "acsp": "ETEFORM.COM LTD (Eteform) مزوّد خدمات مؤسسية مسجّل (ACSP)، ويخضع لإشراف HMRC في مكافحة غسل الأموال (XTML00000224050). وهي شركة بريطانية رقمها 09613257، مسجّلة منذ عام 2015.",
    "cta": "ابدأ بباقة المؤسس",
    "ctaHref": "/order?package=uk-founder",
    "h2bank": "هل WorldFirst بنك؟",
    "bank": "لمن يريد حساباً لشركة بريطانية لغير المقيمين، تقدم WorldFirst حساب World Account، وهو حساب متعدد العملات لإرسال مدفوعات الأعمال واستلامها والاحتفاظ بها وتحويلها. وهو ليس بنكاً، وليس حساباً بنكياً: شركة World First UK Limited مرخّصة من هيئة السلوك المالي البريطانية (FCA) كمؤسسة نقود إلكترونية، ورقم ترخيصها 900508. إذا قُبل الطلب، قد يتيح WorldFirst تفاصيل استلام بالعملات التي يدعمها، ومنها الجنيه الإسترليني والدولار واليورو مما ينشره حالياً، والإتاحة، كما ينشر WorldFirst، تخضع لمكان التسجيل (راجعناها في نوفمبر 2026).",
    "h2do": "ماذا نفعل نحن، وماذا يقرر WorldFirst؟",
    "do": "نؤسس الشركة البريطانية، ونجري تحقق الهوية المطلوب لدى Companies House، ومن باقة المؤسس فما فوق نساعدك في طلب WorldFirst بعد تأسيس الشركة. نرشدك إلى المستندات والمعلومات التي يطلبها WorldFirst، ونراجع الطلب معك قبل أن تقدّمه بنفسك. ويمكنك أيضاً أن تقرأ [كيف نساعد في طلب WorldFirst](https://eteform.com/uk-banking). يجري WorldFirst فحوصه الخاصة للتعرف على العميل ومكافحة الاحتيال والامتثال. وقد يطلب مستندات إضافية، وقد يرفض الطلب أو يقيّد العملات أو تفاصيل الاستلام أو مسارات التحويل المتاحة لك. وبعض الأنشطة وبعض البلدان خارج ما يدعمه. نحن لا نضمن القبول، ولا يمكننا تأكيد أهليتك قبل أن ينتهي WorldFirst من مراجعته.",
    "h2pk": "الباقات في هذا العرض",
    "pk": "يغطي هذا العرض الباقات الثلاث التي تشمل المساعدة في طلب WorldFirst. باقة المؤسس بـ £650 تشمل تأسيس الشركة، وعنواناً مسجّلاً في لندن للسنة الأولى، وعنوان مراسلة للمدير حتى يبقى عنوان سكنك خارج السجل العام، والمساعدة في طلب WorldFirst. ومقارنةً بباقة البداية، تضيف باقة المؤسس المساعدة في طلب WorldFirst وعنوان مراسلة المدير. باقة الأعمال بـ £850: كل ما في باقة المؤسس، بالإضافة إلى عنوان تجاري كامل (Virtual Business Address). وباقة بريميوم بـ £1,600: كل ما في باقة الأعمال، بالإضافة إلى الرد على الهاتف في بريطانيا باسم الشركة. وفي كل باقة يُضاف تحقق الهوية لكل شخص ورسم Companies House البالغ £100.",
    "note": "السعر أدناه رسوم الخدمة. يُضاف تحقق الهوية لكل شخص (تحقق مدير واحد بجواز ذي شريحة مشمول في الباقة؛ £30 لكل شخص إضافي، و£120 للجواز بلا شريحة) و£100 رسوم Companies House منفصلة. من باقة المؤسس فصاعداً تشمل الباقة المساعدة في طلب WorldFirst. قرار القبول يعود إلى WorldFirst، وهو غير مضمون.",
    "badge": "الأكثر اختياراً",
    "cards": [
      {
        "name": "المؤسس — Founder",
        "price": "£650",
        "fees": "+ £30 تحقق هوية لكل شخص إضافي (تحقق مدير واحد بجواز ذي شريحة مشمول؛ £120 للجواز بلا شريحة) · + £100 رسم السجل",
        "lines": [
          "تأسيس UK Ltd",
          "عنوان مسجّل في لندن (السنة الأولى)",
          "عنوان مراسلة للمدير",
          "المساعدة في طلب WorldFirst"
        ],
        "btn": "ابدأ بهذه الباقة",
        "href": "/order?package=uk-founder"
      },
      {
        "name": "الأعمال — Business",
        "price": "£850",
        "fees": "+ £30 تحقق هوية لكل شخص إضافي (تحقق مدير واحد بجواز ذي شريحة مشمول؛ £120 للجواز بلا شريحة) · + £100 رسم السجل",
        "lines": [
          "كل ما في باقة المؤسس، بالإضافة إلى عنوان تجاري كامل (Virtual Business Address)"
        ],
        "btn": "ابدأ بهذه الباقة",
        "href": "/order?package=uk-business"
      },
      {
        "name": "بريميوم — Premium",
        "price": "£1,600",
        "fees": "+ £30 تحقق هوية لكل شخص إضافي (تحقق مدير واحد بجواز ذي شريحة مشمول؛ £120 للجواز بلا شريحة) · + £100 رسم السجل",
        "lines": [
          "كل ما في باقة الأعمال، بالإضافة إلى الرد على الهاتف في بريطانيا باسم الشركة"
        ],
        "btn": "ابدأ بهذه الباقة",
        "href": "/order?package=uk-premium"
      }
    ],
    "starter": "تحتاج الشركة والعنوان المسجّل في لندن فقط؟ باقة البداية بسعر £450، مع تحقق الهوية لكل شخص ورسم Companies House البالغ £100، دون مساعدة طلب WorldFirst. [اطّلع على كل الباقات](/packages)",
    "h2talk": "تواصل معنا",
    "talk": "اترك اسمك ورقم واتساب والباقة التي تفضّلها، أو راسلنا على واتساب +44 7418 316616 خلال ساعات العمل في بريطانيا. اذكر بلد إقامتك ونشاط الشركة، دون أن ترسل مستندات حسّاسة في الرسالة الأولى. نشرح لك الخطوات وما إذا كانت الخدمة مناسبة لحالتك.",
    "h2faq": "أسئلة شائعة",
    "faq": [
      {
        "question": "هل تفتحون لي حساباً لدى WorldFirst، أو تضمنون قبوله؟",
        "answer": "لا. من باقة المؤسس فما فوق نساعدك في طلب WorldFirst بعد تأسيس الشركة. يراجع WorldFirst الملف ويقرر قبوله أو رفضه. القبول والعملات وتفاصيل الاستلام غير مضمونة."
      },
      {
        "question": "هل WorldFirst بنك؟",
        "answer": "لا. شركة World First UK Limited مرخّصة من هيئة السلوك المالي البريطانية (FCA) كمؤسسة نقود إلكترونية، ورقم ترخيصها 900508. وهو ليس بنكاً، وليس حساباً بنكياً. يمكن استخدام الحساب المقبول لإرسال مدفوعات الأعمال واستلامها والاحتفاظ بها وتحويلها، وقد يتيح WorldFirst تفاصيل استلام بالعملات التي يدعمها. أما المزايا والعملات ومسارات التحويل فيؤكدها WorldFirst بعد مراجعته."
      },
      {
        "question": "هل سأحصل على حسابات أعمال منفصلة في بريطانيا والإمارات وأمريكا؟",
        "answer": "لا. إذا قبل WorldFirst الطلب تحصل على حساب World Account واحد. وقد يتيح لك بعد ذلك إضافة تفاصيل استلام بالعملات التي يدعمها، ومنها الجنيه الإسترليني والدولار واليورو وغيرها مما ينشره. والإتاحة قرار WorldFirst، وكما ينشر هو، تخضع لمكان التسجيل. وهذا ليس فتح حساب محلي في كل بلد."
      },
      {
        "question": "أي الباقات تشمل المساعدة في طلب WorldFirst؟",
        "answer": "باقات المؤسس (£650) والأعمال (£850) وبريميوم (£1,600) تشمل المساعدة في طلب WorldFirst. أما باقة البداية بسعر £450 فتشمل التأسيس والعنوان المسجّل في لندن فقط، ولا تشمل هذه المساعدة. وفي كل باقة يُضاف تحقق الهوية لكل شخص (£30 للجواز ذي الشريحة أو £120 بدونه) عن كل مدير أو مساهم يلزم التحقق منه، ورسم Companies House البالغ £100. ويبقى قرار القبول لدى WorldFirst في كل الأحوال. وينشر WorldFirst حالياً أن فتح حساب World Account نفسه مجاني، وأنه لا رسوم اشتراك أو صيانة عليه؛ أما رسوم التحويل والصرف فعلى صفحة أسعاره، وقد تتغير."
      },
      {
        "question": "ما المستندات التي يطلبها WorldFirst عادةً؟",
        "answer": "عادةً جواز سفر ساري أو رخصة قيادة للمدير مقدّم الطلب، ومستندات هوية للمساهمين الذين يملكون 25% أو أكثر، ورقم الشركة في Companies House وبياناتها (ويجب أن تطابق السجل العام)، وعنوان التداول إن اختلف عن العنوان المسجّل، والنشاط، وتقديراً لحجم النشاط الشهري المتوقع، وعنوان سكن المدير مقدّم الطلب، وأسماء المديرين الحاليين وتواريخ ميلادهم. وقد يطلب أيضاً إثبات عنوان خلال الأشهر الثلاثة الماضية، أو ما يبيّن مصدر الأموال، أو موقعاً إلكترونياً، أو إقراراً بالملكية المستفيدة. وإذا طلب كشف حساب من بنك، يقول WorldFirst إن الكشف يجب أن يكون من بنك مرخّص، وليس من Wise أو Revolut أو Tide، ومؤرخاً خلال الأشهر الثلاثة الماضية."
      },
      {
        "question": "كم يستغرق WorldFirst لمراجعة الطلب؟",
        "answer": "ينشر WorldFirst أن المراجعة قد تستغرق حتى يومي عمل، وأنه قد يطلب معلومات إضافية خلال هذه المدة. هذه نافذة مراجعة منشورة، وليست وعداً بأن يُقبل الحساب أو يصبح جاهزاً في ذلك الوقت. راجع [دليل WorldFirst لفتح World Account للشركات](https://www.worldfirst.com/uk/help-center/onboarding/open-a-world-account-as-company/)."
      },
      {
        "question": "أنا لا أقيم في بريطانيا، هل يمكنني التقديم؟",
        "answer": "يمكنك تأسيس شركة بريطانية دون أن تقيم في بريطانيا ودون أن تسافر إليها. أما طلب WorldFirst فمراجعة منفصلة تتم عبر الإنترنت، ويقرر WorldFirst الأهلية بعد فحوصه الخاصة. قائمة البلدان والمناطق التي ينشر WorldFirst أنه وشركاته التابعة يخدمونها لا تسمّي الإمارات أو السعودية أو مصر، والصفحة ليست بوضوح قائمة بالبلدان التي يجوز أن يقيم فيها المديرون، ويبقى القرار لدى WorldFirst في كل طلب. لا يمكننا تأكيد الأهلية مسبقاً، فاسألنا عن حالتك قبل أن تعتمد على وجود حساب."
      },
      {
        "question": "هل يمكن للأفراد أن يدفعوا لي مباشرة؟",
        "answer": "يذكر WorldFirst أنه لا يسمح للعملاء باستلام أموال من أفراد. والمدفوعات المباشرة من الأفراد غير مسموحة وفق هذه القاعدة. وينشر WorldFirst أنه يمكن استلام دفعات من أسواق إلكترونية معتمدة ومزودي خدمات الدفع، ومن منصات المستقلين إن كنت مستقلاً، وذلك بعد فحوصه، وأنه قد يطلب فواتير أو عقوداً قبل صرف دفعة."
      },
      {
        "question": "هل تقدّمون طلباً إلى بنك تقليدي مثل Barclays أو HSBC؟",
        "answer": "لا. مساعدتنا تقتصر على WorldFirst فقط. نحن لا نقدّم طلباً إلى البنوك التقليدية مثل Barclays أو HSBC نيابة عنك."
      }
    ],
    "title": "تسجيل شركة بريطانية مع المساعدة في طلب WorldFirst",
    "description": "نؤسس شركتك البريطانية، ومن باقة المؤسس فما فوق نساعدك في طلب WorldFirst بعد تأسيس الشركة. قرار القبول يعود إلى WorldFirst، والموافقة غير مضمونة.",
    "ogLocale": "ar_SA",
    "waLabel": "واتساب الآن",
    "foot": "ETEFORM.COM LTD (Eteform) · مزوّد خدمات مؤسسية مسجّل (ACSP)، ويخضع لإشراف HMRC في مكافحة غسل الأموال (XTML00000224050) · 09613257",
    "formNames": {
      "uk-founder": "المؤسس",
      "uk-business": "الأعمال",
      "uk-premium": "بريميوم"
    },
    "wa": "مرحباً، أريد أن أعرف أكثر عن عرض تأسيس شركة بريطانية مع حساب أعمال WorldFirst"
  }
};

const FAQ_JSONLD: Record<"en" | "ar", Record<string, unknown>> = {
  "en": {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "inLanguage": "en",
    "url": "https://eteform.com/en/offer/business-accounts",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Do you open a WorldFirst account for me, or guarantee approval?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No. From the Founder package upward we help with your WorldFirst application after the company is formed. WorldFirst reviews the file and decides whether to approve it. Approval, currencies and receiving details are not guaranteed."
        }
      },
      {
        "@type": "Question",
        "name": "Is WorldFirst a bank?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No. World First UK Limited is authorised by the Financial Conduct Authority as an Electronic Money Institution, firm reference number 900508. It is not a bank, and this is not a bank account. An approved account can be used to send, receive, hold and convert business payments, and WorldFirst may add receiving details in currencies it supports. Features, currencies and routes are WorldFirst's to confirm after its review."
        }
      },
      {
        "@type": "Question",
        "name": "Will I get separate business accounts in the UK, the UAE and the United States?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No. If WorldFirst approves the application, you get one World Account. WorldFirst may then let you add receiving details in currencies it supports, which can include GBP, USD and EUR, among others it publishes. Availability is WorldFirst's decision and, as WorldFirst publishes, is subject to where you're registered. That is not the same as opening a local account in each country."
        }
      },
      {
        "@type": "Question",
        "name": "Which packages include WorldFirst application help?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Founder (£650), Business (£850) and Premium (£1,600) include help with your WorldFirst application. The Starter package at £450 covers formation and a London registered office only, and does not include that help. Every package also adds an identity check per person (one director with a chip passport included in the package; £30 per additional person, £120 without a chip) for each director or shareholder who must be verified, and the £100 Companies House fee. WorldFirst still decides approval on every application. WorldFirst currently publishes that the World Account itself is free to open, with no ongoing account fees; its payment and conversion fees are on its pricing page and can change."
        }
      },
      {
        "@type": "Question",
        "name": "What documents does WorldFirst usually ask for?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Typically a valid passport or driving licence for the applying director, identity documents for shareholders who own 25% or more, the Companies House number and company details (which must match the public record), a trading address if it differs from the registered office, the industry, an estimate of monthly turnover, the applying director's residential address, and the names and dates of birth of the current directors. WorldFirst may also ask for proof of address from the past three months, evidence of the source of funds, a website, or a declaration of beneficial ownership. If it asks for a bank statement, WorldFirst says that statement must be from a licensed bank, not Wise, Revolut or Tide, and dated within the past three months."
        }
      },
      {
        "@type": "Question",
        "name": "How long does WorldFirst take to review an application?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "WorldFirst publishes that a review can take up to two working days, and that it may ask for more information in the meantime. That is a published review window, not a promise that the account will be approved or ready in that time. See [WorldFirst's guide to opening a World Account as a company](https://www.worldfirst.com/uk/help-center/onboarding/open-a-world-account-as-company/)."
        }
      },
      {
        "@type": "Question",
        "name": "I don't live in the UK. Can I still apply?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "You can form a UK company without living in the UK or travelling there. A WorldFirst application is a separate review, completed online, and WorldFirst decides eligibility after its own checks. WorldFirst's published list of countries and regions it serves does not name the UAE, Saudi Arabia or Egypt; that page is not clearly a list of countries where directors may live, and WorldFirst still decides each application. We cannot confirm eligibility in advance, so ask us about your situation before you rely on an account."
        }
      },
      {
        "@type": "Question",
        "name": "Can individuals pay me directly?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "WorldFirst states that it \"does not permit clients to accept funds from individual sources.\" Direct payments from individuals are not allowed under that rule. WorldFirst does publish that you may receive payouts from approved marketplaces, payment service providers and, if you are a freelancer, freelancer platforms, subject to its checks, and that it may ask for invoices or contracts before releasing a payment."
        }
      },
      {
        "@type": "Question",
        "name": "Will you apply to a high-street bank such as Barclays or HSBC?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No. Our help covers WorldFirst only. We do not apply to high-street banks such as Barclays or HSBC for you."
        }
      }
    ]
  },
  "ar": {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "inLanguage": "ar",
    "url": "https://eteform.com/offer/business-accounts",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "هل تفتحون لي حساباً لدى WorldFirst، أو تضمنون قبوله؟",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "لا. من باقة المؤسس فما فوق نساعدك في طلب WorldFirst بعد تأسيس الشركة. يراجع WorldFirst الملف ويقرر قبوله أو رفضه. القبول والعملات وتفاصيل الاستلام غير مضمونة."
        }
      },
      {
        "@type": "Question",
        "name": "هل WorldFirst بنك؟",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "لا. شركة World First UK Limited مرخّصة من هيئة السلوك المالي البريطانية (FCA) كمؤسسة نقود إلكترونية، ورقم ترخيصها 900508. وهو ليس بنكاً، وليس حساباً بنكياً. يمكن استخدام الحساب المقبول لإرسال مدفوعات الأعمال واستلامها والاحتفاظ بها وتحويلها، وقد يتيح WorldFirst تفاصيل استلام بالعملات التي يدعمها. أما المزايا والعملات ومسارات التحويل فيؤكدها WorldFirst بعد مراجعته."
        }
      },
      {
        "@type": "Question",
        "name": "هل سأحصل على حسابات أعمال منفصلة في بريطانيا والإمارات وأمريكا؟",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "لا. إذا قبل WorldFirst الطلب تحصل على حساب World Account واحد. وقد يتيح لك بعد ذلك إضافة تفاصيل استلام بالعملات التي يدعمها، ومنها الجنيه الإسترليني والدولار واليورو وغيرها مما ينشره. والإتاحة قرار WorldFirst، وكما ينشر هو، تخضع لمكان التسجيل. وهذا ليس فتح حساب محلي في كل بلد."
        }
      },
      {
        "@type": "Question",
        "name": "أي الباقات تشمل المساعدة في طلب WorldFirst؟",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "باقات المؤسس (£650) والأعمال (£850) وبريميوم (£1,600) تشمل المساعدة في طلب WorldFirst. أما باقة البداية بسعر £450 فتشمل التأسيس والعنوان المسجّل في لندن فقط، ولا تشمل هذه المساعدة. وفي كل باقة يُضاف تحقق الهوية لكل شخص (£30 للجواز ذي الشريحة أو £120 بدونه) عن كل مدير أو مساهم يلزم التحقق منه، ورسم Companies House البالغ £100. ويبقى قرار القبول لدى WorldFirst في كل الأحوال. وينشر WorldFirst حالياً أن فتح حساب World Account نفسه مجاني، وأنه لا رسوم اشتراك أو صيانة عليه؛ أما رسوم التحويل والصرف فعلى صفحة أسعاره، وقد تتغير."
        }
      },
      {
        "@type": "Question",
        "name": "ما المستندات التي يطلبها WorldFirst عادةً؟",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "عادةً جواز سفر ساري أو رخصة قيادة للمدير مقدّم الطلب، ومستندات هوية للمساهمين الذين يملكون 25% أو أكثر، ورقم الشركة في Companies House وبياناتها (ويجب أن تطابق السجل العام)، وعنوان التداول إن اختلف عن العنوان المسجّل، والنشاط، وتقديراً لحجم النشاط الشهري المتوقع، وعنوان سكن المدير مقدّم الطلب، وأسماء المديرين الحاليين وتواريخ ميلادهم. وقد يطلب أيضاً إثبات عنوان خلال الأشهر الثلاثة الماضية، أو ما يبيّن مصدر الأموال، أو موقعاً إلكترونياً، أو إقراراً بالملكية المستفيدة. وإذا طلب كشف حساب من بنك، يقول WorldFirst إن الكشف يجب أن يكون من بنك مرخّص، وليس من Wise أو Revolut أو Tide، ومؤرخاً خلال الأشهر الثلاثة الماضية."
        }
      },
      {
        "@type": "Question",
        "name": "كم يستغرق WorldFirst لمراجعة الطلب؟",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "ينشر WorldFirst أن المراجعة قد تستغرق حتى يومي عمل، وأنه قد يطلب معلومات إضافية خلال هذه المدة. هذه نافذة مراجعة منشورة، وليست وعداً بأن يُقبل الحساب أو يصبح جاهزاً في ذلك الوقت. راجع [دليل WorldFirst لفتح World Account للشركات](https://www.worldfirst.com/uk/help-center/onboarding/open-a-world-account-as-company/)."
        }
      },
      {
        "@type": "Question",
        "name": "أنا لا أقيم في بريطانيا، هل يمكنني التقديم؟",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "يمكنك تأسيس شركة بريطانية دون أن تقيم في بريطانيا ودون أن تسافر إليها. أما طلب WorldFirst فمراجعة منفصلة تتم عبر الإنترنت، ويقرر WorldFirst الأهلية بعد فحوصه الخاصة. قائمة البلدان والمناطق التي ينشر WorldFirst أنه وشركاته التابعة يخدمونها لا تسمّي الإمارات أو السعودية أو مصر، والصفحة ليست بوضوح قائمة بالبلدان التي يجوز أن يقيم فيها المديرون، ويبقى القرار لدى WorldFirst في كل طلب. لا يمكننا تأكيد الأهلية مسبقاً، فاسألنا عن حالتك قبل أن تعتمد على وجود حساب."
        }
      },
      {
        "@type": "Question",
        "name": "هل يمكن للأفراد أن يدفعوا لي مباشرة؟",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "يذكر WorldFirst أنه لا يسمح للعملاء باستلام أموال من أفراد. والمدفوعات المباشرة من الأفراد غير مسموحة وفق هذه القاعدة. وينشر WorldFirst أنه يمكن استلام دفعات من أسواق إلكترونية معتمدة ومزودي خدمات الدفع، ومن منصات المستقلين إن كنت مستقلاً، وذلك بعد فحوصه، وأنه قد يطلب فواتير أو عقوداً قبل صرف دفعة."
        }
      },
      {
        "@type": "Question",
        "name": "هل تقدّمون طلباً إلى بنك تقليدي مثل Barclays أو HSBC؟",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "لا. مساعدتنا تقتصر على WorldFirst فقط. نحن لا نقدّم طلباً إلى البنوك التقليدية مثل Barclays أو HSBC نيابة عنك."
        }
      }
    ]
  }
};

const OFFER_SLUGS = ["uk-founder", "uk-business", "uk-premium"] as const;

/** Renders inline [label](href) links from the final copy as anchors. */
function rich(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const href = m[2];
    const external = /^https?:\/\//.test(href) && !href.startsWith("https://eteform.com");
    out.push(
      external ? (
        <a key={k++} href={href} target="_blank" rel="noopener noreferrer">
          {m[1]}
        </a>
      ) : (
        <a key={k++} href={href}>
          {m[1]}
        </a>
      ),
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  const c = COPY[locale === "en" ? "en" : "ar"];
  return {
    title: c.title,
    description: c.description,
    robots: { index: false, follow: false, nocache: true },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      locale: c.ogLocale,
      title: c.title,
      description: c.description,
      images: [absoluteUrl(siteConfig.ogImage)],
    },
    twitter: {
      card: "summary_large_image",
      title: c.title,
      description: c.description,
      images: [absoluteUrl(siteConfig.ogImage)],
    },
  };
}

export const dynamic = "force-dynamic";

export default async function BusinessAccountsOfferPage() {
  const locale = await getRequestLocale();
  const lang = locale === "en" ? "en" : "ar";
  const c = COPY[lang];

  const wa = whatsappHref(c.wa, locale, "/offer/business-accounts");

  const cta = (
    <p className="offer-cta">
      <Link href={c.ctaHref} className="offer-btn offer-btn-gold">
        {c.cta}
      </Link>
    </p>
  );

  return (
    <>
      <JsonLdScript data={FAQ_JSONLD[lang]} />
      <header className="offer-hero">
        <div className="offer-hero-inner">
          <img
            className="offer-logo"
            src="/brand/eteform-logo-on-dark.svg"
            alt="Eteform"
            width={240}
            height={42}
          />
          <h1>{c.h1}</h1>
          <p className="offer-lead">{c.lead}</p>
        </div>
      </header>

      <main className="offer-main">
        <section className="offer-intro">
          <p>{c.fees}</p>
          <p className="offer-trust">{c.acsp}</p>
          {cta}
        </section>

        <section className="offer-section">
          <h2>{c.h2bank}</h2>
          <p>{c.bank}</p>
        </section>

        <section className="offer-section">
          <h2>{c.h2do}</h2>
          <p>{rich(c.do)}</p>
        </section>

        <section className="offer-section" id="packages">
          <h2>{c.h2pk}</h2>
          <p>{c.pk}</p>
          <p className="offer-guarantee">{c.note}</p>

          <div className="offer-grid">
            {c.cards.map((card, i) => (
              <article
                key={OFFER_SLUGS[i]}
                className={i === 0 ? "offer-card is-featured" : "offer-card"}
              >
                {i === 0 ? <span className="offer-badge">{c.badge}</span> : null}
                <h3>
                  {card.name} — <span className="offer-price">{card.price}</span>
                </h3>
                <p className="offer-fees">{card.fees}</p>
                <ul>
                  {card.lines.map((line) => (
                    <li key={line}>
                      <span aria-hidden>✓</span>
                      {line}
                    </li>
                  ))}
                </ul>
                <div className="offer-actions">
                  <Link href={card.href} className="offer-btn offer-btn-navy">
                    {card.btn}
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <p className="offer-starter">{rich(c.starter)}</p>
          {cta}
        </section>

        <section className="offer-capture" id="lead">
          <div>
            <h2>{c.h2talk}</h2>
            <p>{c.talk}</p>
            <p className="offer-wa">
              <a className="offer-btn offer-btn-gold" href={wa}>
                {c.waLabel}
              </a>
            </p>
          </div>
          <OfferLeadForm
            locale={lang}
            defaultSlug="uk-founder"
            packages={OFFER_SLUGS.map((slug) => ({ slug, name: c.formNames[slug] }))}
          />
        </section>

        <section className="offer-section offer-faq" id="faq">
          <h2>{c.h2faq}</h2>
          {c.faq.map((item) => (
            <div className="offer-faq-item" key={item.question}>
              <h3>{item.question}</h3>
              <p>{rich(item.answer)}</p>
            </div>
          ))}
          {cta}
        </section>

        <p className="offer-foot">{c.foot}</p>
      </main>
    </>
  );
}
