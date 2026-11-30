/**
 * Multi-market business banking paths after UK Ltd formation.
 * Partner bank is never named in public copy.
 */

export type BankingMarketId = "uk" | "uae" | "us";

export type BankingMarket = {
  id: BankingMarketId;
  path: string;
  titleAr: string;
  titleEn: string;
  h1Ar: string;
  h1En: string;
  leadAr: string;
  leadEn: string;
  seoDescAr: string;
  seoDescEn: string;
  keywordsAr: string[];
  keywordsEn: string[];
  whoAr: string;
  whoEn: string;
  stepsTitleAr: string;
  stepsTitleEn: string;
  stepsAr: string[];
  stepsEn: string[];
  docsTitleAr: string;
  docsTitleEn: string;
  docsAr: string[];
  docsEn: string[];
  whyAr: string;
  whyEn: string;
};

export const BUSINESS_BANKING_HUB_PATH = "/business-banking";

export const bankingMarkets: BankingMarket[] = [
  {
    id: "uk",
    path: "/uk-banking",
    titleAr: "حساب بنكي بريطاني لشركة UK Ltd",
    titleEn: "UK business account for your UK Ltd",
    h1Ar: "فتح حساب أعمال بريطاني لشركتك UK Ltd",
    h1En: "Open a UK business account for your UK Ltd",
    leadAr:
      "بعد شهادة التأسيس نجهّز ملف الحساب البريطاني بالمستندات المطلوبة ونقدّم عبر شركاء بنكيين معتمدين حتى يصدر الحساب باسم شركتك — جاهز للتشغيل اليومي وربط Stripe.",
    leadEn:
      "After incorporation we prepare your UK business-account file with the required documents and submit through approved banking partners until the account is issued in your company name — ready for day-to-day trading and Stripe.",
    seoDescAr:
      "مسار حساب بنكي بريطاني لغير المقيم بعد تأسيس UK Ltd: تجهيز ملف كامل وتقديم عبر شركاء معتمدين مع Eteform حتى يصدر الحساب باسم الشركة.",
    seoDescEn:
      "UK business banking path for non-residents after UK Ltd formation: complete file prep and partner submission with Eteform until the account is issued in the company name.",
    keywordsAr: [
      "فتح حساب بنكي بريطاني لشركة UK",
      "حساب أعمال UK لغير المقيم",
      "حساب بنكي بعد تسجيل شركة Ltd بريطانية",
    ],
    keywordsEn: [
      "UK business account non-resident",
      "bank account after UK Ltd formation",
      "UK Ltd banking for Arabs",
    ],
    whoAr:
      "مناسب لمن يشغّل شركة بريطانية عن بُعد ويحتاج حسابًا بالجنيه أو بتفاصيل بريطانية للفوترة وStripe والموردين الأوروبيين.",
    whoEn:
      "For remote UK Ltd operators who need a sterling or UK-detail account for invoicing, Stripe and European suppliers.",
    stepsTitleAr: "كيف يسير المسار البريطاني",
    stepsTitleEn: "How the UK path works",
    stepsAr: [
      "مراجعة نشاط الشركة ورمز SIC مع ما ستقوله في طلب الحساب",
      "جمع شهادة التأسيس وCRN وهوية المدير وإثبات العنوان",
      "تجهيز الملف وفق قائمة الشريك البنكي المعتمد",
      "التقديم معك حتى يصدر الحساب باسم الشركة",
    ],
    stepsEn: [
      "Align company activity and SIC with the account application story",
      "Collect the certificate, CRN, director ID and proof of address",
      "Prepare the file against the approved partner checklist",
      "Submit with you until the account is issued in the company name",
    ],
    docsTitleAr: "مستندات المسار البريطاني",
    docsTitleEn: "UK path documents",
    docsAr: [
      "شهادة التأسيس ورقم الشركة (CRN)",
      "عنوان مسجّل مطابق لـ Companies House",
      "جواز سفر المدير وإثبات سكن حديث",
      "وصف نشاط واضح وموقع أو صفحة نشاط عند الحاجة",
    ],
    docsEn: [
      "Certificate of Incorporation and CRN",
      "Registered office matching Companies House",
      "Director passport and recent proof of address",
      "Clear activity description and a live page when needed",
    ],
    whyAr:
      "الحساب البريطاني يسهّل الفوترة بالsterling وربط بوابات الدفع التي تتوقع كيانًا وتفاصيل UK بعد التأسيس.",
    whyEn:
      "A UK account makes sterling invoicing and payment-gateway onboarding smoother when providers expect a UK entity and UK account details.",
  },
  {
    id: "uae",
    path: "/business-banking",
    titleAr: "حساب بنكي في الإمارات لشركة بريطانية",
    titleEn: "UAE business account for UK Ltd owners",
    h1Ar: "فتح حساب بنكي في الإمارات لأصحاب الشركات البريطانية",
    h1En: "Open a UAE business account for UK Ltd owners",
    leadAr:
      "إذا كان تشغيلك في دبي أو أبوظبي أو الخليج يحتاج قناة محلية، نجهّز ملف الحساب الإماراتي لشركتك البريطانية ونقدّم عبر شركاء معتمدين حتى يصدر الحساب ويخدم تحويلاتك وموردينك في المنطقة.",
    leadEn:
      "If your Dubai, Abu Dhabi or Gulf operations need a local channel, we prepare a UAE business-account file for your UK Ltd and submit through approved partners until the account is issued for regional transfers and suppliers.",
    seoDescAr:
      "حساب بنكي إماراتي لأصحاب UK Ltd: تجهيز الملف وتقديم عبر شركاء معتمدين مع Eteform بعد تأسيس الشركة البريطانية — مناسب للتشغيل والتحويلات في الخليج.",
    seoDescEn:
      "UAE business account for UK Ltd owners: file prep and partner submission with Eteform after UK formation — suited to Gulf trading and transfers.",
    keywordsAr: [
      "فتح حساب بنكي في الإمارات لشركة بريطانية",
      "حساب بنكي دبي لشركة UK Ltd",
      "حساب إماراتي لغير المقيم بعد التأسيس",
    ],
    keywordsEn: [
      "UAE bank account for UK Ltd",
      "Dubai business account UK company",
      "Gulf banking after UK formation",
    ],
    whoAr:
      "مناسب لمن يدير نشاطًا من الإمارات أو يتعامل مع عملاء وموردين خليجيين ويريد حسابًا محليًا بجانب الكيان البريطاني.",
    whoEn:
      "For founders operating from the UAE or serving Gulf clients and suppliers who want a local account alongside the UK entity.",
    stepsTitleAr: "كيف يسير المسار الإماراتي",
    stepsTitleEn: "How the UAE path works",
    stepsAr: [
      "توضيح علاقة الشركة البريطانية بنشاطك في الإمارات",
      "تجميع مستندات التأسيس UK وأي إثبات تشغيل محلي متاح",
      "إعداد الملف وفق متطلبات الشريك في الإمارات",
      "التقديم معك حتى يصدر الحساب ويصبح جاهزًا للتحويلات",
    ],
    stepsEn: [
      "Clarify how the UK company relates to your UAE activity",
      "Gather UK incorporation docs and any local operating proof you have",
      "Build the file to the UAE partner requirements",
      "Submit with you until the account is live for transfers",
    ],
    docsTitleAr: "مستندات المسار الإماراتي",
    docsTitleEn: "UAE path documents",
    docsAr: [
      "شهادة التأسيس البريطانية وCRN",
      "هوية المدير وجواز السفر",
      "إثبات عنوان وإقامة أو تواجد تشغيلي حسب الحالة",
      "وصف واضح للعلاقة بين الشركة UK والنشاط في الخليج",
    ],
    docsEn: [
      "UK Certificate of Incorporation and CRN",
      "Director ID and passport",
      "Address and residency or operating presence as applicable",
      "Clear description of the UK company vs Gulf activity link",
    ],
    whyAr:
      "القناة الإماراتية تقرّب التحويلات والموردين والدفع المحلي دون إلغاء قيمة الكيان البريطاني للأسواق الدولية.",
    whyEn:
      "A UAE channel brings local transfers and suppliers closer without replacing the UK entity for international markets.",
  },
  {
    id: "us",
    path: "/business-banking",
    titleAr: "حساب بنكي أمريكي لشركة بريطانية",
    titleEn: "US business account for UK Ltd owners",
    h1Ar: "فتح حساب بنكي في أمريكا لشركتك البريطانية",
    h1En: "Open a US business account for your UK company",
    leadAr:
      "لما تفوتر أو تستلم بالدولار أو تتعامل مع منصات أمريكية، نجهّز ملف الحساب الأمريكي لشركتك UK Ltd ونقدّم عبر شركاء معتمدين حتى يصدر الحساب باسم الشركة ويدعم التسوية بالدولار.",
    leadEn:
      "When you invoice or settle in dollars or work with US platforms, we prepare a US business-account file for your UK Ltd and submit through approved partners until the account is issued in the company name for USD settlement.",
    seoDescAr:
      "حساب بنكي أمريكي لأصحاب UK Ltd: تجهيز وتقديم عبر شركاء معتمدين مع Eteform بعد التأسيس — مناسب للفوترة بالدولار والمنصات الأمريكية.",
    seoDescEn:
      "US business account for UK Ltd owners: prep and partner submission with Eteform after formation — suited to USD invoicing and US platforms.",
    keywordsAr: [
      "فتح حساب بنكي أمريكي لشركة بريطانية",
      "حساب دولار لشركة UK Ltd",
      "حساب بنكي أمريكا لغير المقيم",
    ],
    keywordsEn: [
      "US bank account for UK Ltd",
      "USD business account UK company",
      "US banking after UK formation",
    ],
    whoAr:
      "مناسب لمن يبيع للسوق الأمريكي أو يستلم من منصات بالدولار ويريد حسابًا أمريكيًا بجانب الشركة البريطانية.",
    whoEn:
      "For founders selling into the US market or receiving USD platform payouts who want a US account beside the UK company.",
    stepsTitleAr: "كيف يسير المسار الأمريكي",
    stepsTitleEn: "How the US path works",
    stepsAr: [
      "تحديد سبب الحساب الأمريكي (فوترة، منصة، موردون)",
      "ربط ملف UK Ltd بالطلب الأمريكي بشكل متسق",
      "تجهيز المستندات وفق قائمة الشريك الأمريكي",
      "التقديم معك حتى يصدر الحساب وتبدأ التسوية بالدولار",
    ],
    stepsEn: [
      "Define why you need the US account (invoicing, platform, suppliers)",
      "Keep the UK Ltd story consistent on the US application",
      "Prepare documents to the US partner checklist",
      "Submit with you until the account is live for USD settlement",
    ],
    docsTitleAr: "مستندات المسار الأمريكي",
    docsTitleEn: "US path documents",
    docsAr: [
      "شهادة التأسيس البريطانية وCRN",
      "هوية المدير وبيانات المساهمين حسب الطلب",
      "وصف النشاط والأسواق المستهدفة بالدولار",
      "أي مستندات منصة أو عقود توضح مصدر الإيراد",
    ],
    docsEn: [
      "UK Certificate of Incorporation and CRN",
      "Director ID and shareholder details as required",
      "Activity description and USD target markets",
      "Platform or contract proof of revenue source when useful",
    ],
    whyAr:
      "الحساب الأمريكي يسهّل استلام الدولار والتعامل مع منصات وموردين يتوقعون تفاصيل بنكية أمريكية.",
    whyEn:
      "A US account simplifies USD receipts and working with platforms or suppliers that expect US banking details.",
  },
];

export function getBankingMarket(id: BankingMarketId): BankingMarket {
  const found = bankingMarkets.find((m) => m.id === id);
  if (!found) throw new Error(`Unknown banking market: ${id}`);
  return found;
}
