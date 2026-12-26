/* HOME-AR-001 v3 (11 Dec 2026): hero slider. Slide text is the owner's verbatim text (t61u, Samy 8:46 PM PT). Do not reword. */
export type SlideCta = { label: string; href?: string; external?: boolean; whatsapp?: boolean };
export type HeroSlide = {
  id: string;
  title: string;
  desc: string;
  ctas: SlideCta[];
  img: { base: string; alt: string; posD: string; posM: string };
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "core",
    title: "خدمات الشركات والأعمال البريطانية للمقيمين خارج بريطانيا",
    desc: "ETEFORM.COM LTD مزود ACSP معتمد. تأسيس الشركات البريطانية، والتحقق من الهوية، والعناوين، وخدمات المستندات.",
    ctas: [
      { label: "افتح صفحة التأسيس", href: "/uk-company-formation" },
      { label: "قارن الباقات", href: "/packages" },
    ],
    img: {
      base: "/generated/home-ar/slide-1-london-office",
      posD: "72% 40%",
      posM: "86% 50%",
      alt: "رسم توضيحي لمكتب أعمال أنيق في لندن بإطلالة على البرلمان وبرج الساعة",
    },
  },
  {
    id: "non-residents",
    title: "للمقيمين خارج المملكة المتحدة",
    desc: "المدير لا يشترط أن يقيم في بريطانيا. الشركة تحتاج عنواناً مسجّلاً داخل المملكة المتحدة. خطوات التسجيل في صفحة التأسيس.",
    ctas: [
      { label: "افتح صفحة التأسيس", href: "/uk-company-formation" },
      { label: "متطلبات المدير", href: "/uk-company-formation" },
    ],
    img: {
      base: "/generated/home-ar/slide-2-global-team",
      posD: "70% 30%",
      posM: "62% 50%",
      alt: "رسم توضيحي لفريق من رواد الأعمال حول حاسوب محمول أمام كرة أرضية مضيئة ومعالم لندن",
    },
  },
  {
    id: "identity",
    title: "التحقق من الهوية للشركات البريطانية",
    desc: "استكمل متطلبات Companies House عبر حلول تحقق احترافية وسريعة، للأفراد المؤسسين أو لأصحاب الشركات القائمة.",
    ctas: [
      { label: "ابدأ التحقق", href: "/identity-verification" },
      { label: "زيارة IDVUK", href: "https://idvuk.com/ar", external: true },
    ],
    img: {
      base: "/generated/home-ar/slide-3-identity",
      posD: "70% 45%",
      posM: "72% 50%",
      alt: "رسم توضيحي لحاسوب محمول يعرض التحقق من الهوية مع جواز سفر وبطاقة هوية وميزان العدالة",
    },
  },
  {
    id: "banking",
    title: "حلول حسابات الأعمال والمدفوعات الدولية",
    desc: "استكشف خيارات حسابات الأعمال والخدمات المالية المناسبة لشركتك البريطانية، مع دعم في فهم المتطلبات وتجهيز الطلبات.",
    ctas: [
      { label: "استكشف الحلول", href: "/business-banking" },
      { label: "اعرف المزيد", href: "/stripe-path" },
    ],
    img: {
      base: "/generated/home-ar/slide-4-banking",
      posD: "70% 45%",
      posM: "72% 50%",
      alt: "رسم توضيحي لحاسوب محمول بخريطة عالمية مع بطاقة دفع وهاتف وعملات ذهبية",
    },
  },
  {
    id: "address",
    title: "عنوان مسجّل في لندن وخدمات ما بعد التأسيس",
    desc: "من العنوان القانوني والمراسلات الرسمية إلى الامتثال والإدارة السنوية، نوفر لك حلولًا تدعم شركتك بعد التسجيل.",
    ctas: [
      { label: "استكشف الخدمات", href: "/service/registered-office" },
      { label: "اطلب عرضًا", whatsapp: true },
    ],
    img: {
      base: "/generated/home-ar/slide-5-registered-office",
      posD: "72% 40%",
      posM: "86% 50%",
      alt: "رسم توضيحي لمكتب تنفيذي في لندن عليه مراسلات رسمية وختم وكرة أرضية",
    },
  },
];
