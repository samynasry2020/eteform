import type { ActivityPage } from "@/lib/activities-types";
import type { SiteLocale } from "@/lib/locale";
import { applyBundledFeeWording } from "@/lib/activity-bundled-fees";

/**
 * Purchase-intent SEO for every /activity/* money page.
 * Applied on read (static catalog + DB) so titles/H1/meta stay commercial.
 * Do not target the generic head term owned by / (homepage).
 */

export type ActivityBuyIntentCopy = {
  title: string;
  h1: string;
  description: string;
  keywords: string[];
};

type LocalePair = { ar: ActivityBuyIntentCopy; en: ActivityBuyIntentCopy };

function withPrice(template: string, price: string): string {
  return template.split("{price}").join(price);
}

const BUY_INTENT: Record<string, LocalePair> = {
  "youtube-creators": {
    ar: {
      title: "باقة شركة يوتيوب وصناع محتوى في بريطانيا | من {price} + رسم السجل | Eteform",
      h1: "باقة Ltd لصناع المحتوى واليوتيوبرز",
      description: "باقة Ltd لصناع المحتوى واليوتيوبرز الذين يحتاجون فوترة أرباح وقنوات بكيان Ltd. السعر من {price}؛ رسم Companies House (£100) منفصل. يشمل تسجيل Ltd وعنوان لندن وإرشاد ما بعد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["شركة يوتيوب بريطانيا","باقة يوتيوبرز UK","تأسيس شركة لصناع المحتوى","شركة محتوى بريطانية","فوترة أرباح يوتيوب"],
    },
    en: {
      title: "UK YouTuber and creator company package | from {price} + CH fee | Eteform",
      h1: "UK Ltd package for YouTubers and content creators",
      description: "UK company package for creators who need a UK Ltd to invoice brand deals and channel income. From {price}; Companies House fee (£100) is separate. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.",
      keywords: ["YouTuber UK company","content creator UK Ltd package","UK Ltd for YouTube creators","UK Ltd for creators","YouTube UK Ltd package"],
    },
  },
  "amazon-ecommerce": {
    ar: {
      title: "باقة شركة أمازون FBA وبائعي Amazon في بريطانيا | من {price} + رسم السجل | Eteform",
      h1: "باقة Ltd لبائعي Amazon وFBA",
      description: "باقة Ltd لبائعي Amazon وFBA الذين يحتاجون CRN وعنوان لندن ومسار VAT عند الحاجة. السعر من {price}؛ رسم Companies House (£100) منفصل. يشمل تسجيل Ltd وعنوان لندن وإرشاد ما بعد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["شركة أمازون بريطانيا","باقة Amazon FBA UK","تأسيس شركة لبائع أمازون","شركة بريطانية لأمازون","Amazon seller UK Ltd"],
    },
    en: {
      title: "UK Amazon FBA seller company package | from {price} + CH fee | Eteform",
      h1: "UK Ltd package for Amazon sellers and FBA",
      description: "UK company package for Amazon/FBA sellers who need a UK Ltd, CRN, and VAT pathway guidance when required. From {price}; Companies House fee (£100) is separate. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.",
      keywords: ["Amazon UK company package","FBA UK Ltd","UK company for Amazon sellers","UK Ltd for Amazon sellers","Amazon seller UK Ltd package"],
    },
  },
  "shopify-stores": {
    ar: {
      title: "شركة بريطانية لمتجر Shopify لغير المقيمين | من {price} + رسم السجل | Eteform",
      h1: "شركة بريطانية لمتجر Shopify لغير المقيمين",
      description: "باقة UK Ltd لأصحاب متاجر Shopify خارج بريطانيا (الخليج ومصر وغيرها) لاستقبال المدفوعات وتشغيل المتجر. السعر من {price}؛ رسم Companies House (£100) منفصل. يشمل تسجيل Ltd وعنوان لندن وإرشاد ما بعد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["شركة بريطانية Shopify لغير المقيمين","Shopify Ltd package non resident","باقة متجر شوبيفاي UK","Shopify UK Ltd","متجر Shopify شركة بريطانية"],
    },
    en: {
      title: "Shopify Ltd package for non-residents | from {price} + CH fee | Eteform",
      h1: "UK Ltd for Shopify stores — non-resident founders",
      description: "UK Ltd package for Shopify stores run by non-residents who need a company for payouts and operations. From {price}; Companies House fee (£100) is separate. Includes Ltd filing via ACSP and London address guidance. No bank or Stripe guarantee.",
      keywords: ["shopify Ltd package non resident","Shopify UK company non-resident","Shopify UK Ltd package","DTC UK Ltd non-resident","UK company for online store"],
    },
  },
  "freelancers-consultants": {
    ar: {
      title: "باقة شركة فريلانسر واستشارات في بريطانيا | من {price} + رسم السجل | Eteform",
      h1: "باقة Ltd للمستقلين والمستشارين",
      description: "باقة Ltd للفريلانسرز والمستشارين الذين يحتاجون فوترة دولية بكيان Ltd. السعر من {price}؛ رسم Companies House (£100) منفصل. يشمل تسجيل Ltd وعنوان لندن وإرشاد ما بعد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["شركة فريلانسر بريطانيا","باقة استشارات UK","تأسيس شركة للمستقلين","شركة استشارية بريطانية","freelancer UK company"],
    },
    en: {
      title: "UK freelancer and consultant company package | from {price} + CH fee | Eteform",
      h1: "UK Ltd package for freelancers and consultants",
      description: "UK company package for freelancers and consultants who need a UK Ltd for international invoicing. From {price}; Companies House fee (£100) is separate. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.",
      keywords: ["freelancer UK company","consultant UK Ltd package","UK Ltd for freelancers","UK consulting company","freelancer limited company UK"],
    },
  },
  "saas-apps": {
    ar: {
      title: "باقة شركة SaaS وتطبيقات اشتراك في بريطانيا | من {price} + رسم السجل | Eteform",
      h1: "باقة Ltd لمشاريع SaaS والتطبيقات",
      description: "باقة Ltd لمشاريع SaaS والاشتراكات التي تحتاج شركة UK ومسار مدفوعات. السعر من {price}؛ رسم Companies House (£100) منفصل. يشمل تسجيل Ltd وعنوان لندن وإرشاد ما بعد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["شركة SaaS بريطانيا","باقة برمجيات UK","تأسيس شركة لتطبيق اشتراكات","software Ltd UK","شركة برمجيات بريطانية"],
    },
    en: {
      title: "UK SaaS and software subscription company package | from {price} + CH fee | Eteform",
      h1: "UK Ltd package for SaaS and software products",
      description: "UK company package for SaaS founders who need a UK Ltd for subscriptions and payment rails. From {price}; Companies House fee (£100) is separate. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.",
      keywords: ["SaaS UK company package","software UK Ltd package","UK Ltd for SaaS","subscription software UK Ltd","UK SaaS company"],
    },
  },
  "digital-agencies": {
    ar: {
      title: "باقة وكالة تسويق رقمي في بريطانيا | من {price} + رسم السجل | Eteform",
      h1: "باقة Ltd لوكالات التسويق والإعلانات",
      description: "باقة Ltd لوكالات التسويق الرقمي التي تريد فوترة عملاء دوليين من كيان UK. السعر من {price}؛ رسم Companies House (£100) منفصل. يشمل تسجيل Ltd وعنوان لندن وإرشاد ما بعد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["وكالة تسويق بريطانية","باقة وكالة رقمية UK","تأسيس شركة تسويق رقمي","digital agency UK Ltd","شركة إعلانات بريطانيا"],
    },
    en: {
      title: "UK digital marketing agency company package | from {price} + CH fee | Eteform",
      h1: "UK Ltd package for digital marketing and advertising agencies",
      description: "UK company package for digital agencies invoicing international clients through a UK Ltd. From {price}; Companies House fee (£100) is separate. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.",
      keywords: ["digital agency UK company","marketing agency UK Ltd package","UK Ltd for agency","advertising agency UK company","UK digital agency package"],
    },
  },
  "dropshipping": {
    ar: {
      title: "باقة شركة دروبشيبنج في بريطانيا | من {price} + رسم السجل | Eteform",
      h1: "باقة Ltd لمشاريع الدروبشيبينغ",
      description: "باقة Ltd لدروبشيبنج ومتاجر إعادة البيع التي تحتاج شركة UK ووصف نشاط للبنك وبوابات الدفع. السعر من {price}؛ رسم Companies House (£100) منفصل. يشمل تسجيل Ltd وعنوان لندن وإرشاد ما بعد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["شركة دروبشيبنج بريطانيا","باقة دروب شيبنج UK","تأسيس شركة دروبشيبينغ","dropshipping UK Ltd","شركة دروبشيبينغ بريطانية"],
    },
    en: {
      title: "UK dropshipping company package | from {price} + CH fee | Eteform",
      h1: "UK Ltd package for dropshipping businesses",
      description: "UK company package for dropshipping stores that need a UK Ltd, London address guidance, and payment-ready company documents. From {price}; Companies House fee (£100) is separate. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.",
      keywords: ["UK dropshipping company","dropshipping UK Ltd package","UK Ltd for dropshipping","UK Ltd for dropshippers","dropshipping Ltd package UK"],
    },
  },
  "online-courses": {
    ar: {
      title: "باقة شركة دورات ومنتجات رقمية في بريطانيا | من {price} + رسم السجل | Eteform",
      h1: "باقة Ltd لبيع الدورات والمنتجات الرقمية",
      description: "باقة Ltd لبائعي الدورات والمنتجات الرقمية الذين يريدون فوترة واشتراكات بكيان UK. السعر من {price}؛ رسم Companies House (£100) منفصل. يشمل تسجيل Ltd وعنوان لندن وإرشاد ما بعد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["شركة دورات أونلاين بريطانيا","باقة منتجات رقمية UK","تأسيس شركة للدورات","online courses UK Ltd","بيع كورسات بشركة بريطانية"],
    },
    en: {
      title: "Digital courses UK Ltd package | from {price} + CH fee | Eteform",
      h1: "UK Ltd package for Digital courses",
      description: "UK company package for Digital courses founders who need a UK company package with Companies House filing support. From {price}; Companies House fee (£100) is separate. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.",
      keywords: ["Digital courses UK company","Digital courses UK Ltd package","UK Ltd for Digital courses","Digital courses limited company UK","UK Ltd package Digital courses"],
    },
  },
  "import-export": {
    ar: {
      title: "باقة شركة استيراد وتصدير في بريطانيا | من {price} + رسم السجل | Eteform",
      h1: "باقة Ltd للاستيراد والتصدير والتجارة الدولية",
      description: "باقة Ltd لتجار الاستيراد والتصدير الذين يحتاجون كيان UK ووصف نشاط تجاري. السعر من {price}؛ رسم Companies House (£100) منفصل. يشمل تسجيل Ltd وعنوان لندن وإرشاد ما بعد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["شركة استيراد وتصدير بريطانيا","باقة تجارة دولية UK","تأسيس شركة استيراد","import export UK Ltd","شركة تجارة دولية بريطانية"],
    },
    en: {
      title: "UK import-export trading company package | from {price} + CH fee | Eteform",
      h1: "UK Ltd package for import, export and international trade",
      description: "UK company package for import-export traders who need a UK Ltd and clear trading activity wording. From {price}; Companies House fee (£100) is separate. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.",
      keywords: ["import export UK company","international trade UK Ltd package","form UK trading company","UK import export Ltd","trading Ltd package UK"],
    },
  },
  "affiliate-marketing": {
    ar: {
      title: "باقة شركة تسويق بالعمولة Affiliate في بريطانيا | من {price} + رسم السجل | Eteform",
      h1: "باقة Ltd للتسويق بالعمولة",
      description: "باقة Ltd لناشري الأفيليت الذين يريدون استلام عمولات بكيان Ltd. السعر من {price}؛ رسم Companies House (£100) منفصل. يشمل تسجيل Ltd وعنوان لندن وإرشاد ما بعد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["شركة أفيليت بريطانيا","باقة تسويق بالعمولة UK","تأسيس شركة affiliate","affiliate marketing UK Ltd","شركة عمولات بريطانية"],
    },
    en: {
      title: "Affiliate UK Ltd package | from {price} + CH fee | Eteform",
      h1: "UK Ltd package for Affiliate",
      description: "UK company package for Affiliate founders who need a UK company package with Companies House filing support. From {price}; Companies House fee (£100) is separate. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.",
      keywords: ["Affiliate UK company","Affiliate UK Ltd package","UK Ltd for Affiliate","Affiliate limited company UK","UK Ltd package Affiliate"],
    },
  },
  "holding-investments": {
    ar: {
      title: "باقة شركة قابضة واستثمار في بريطانيا | من {price} + رسم السجل | Eteform",
      h1: "باقة Ltd قابضة أو استثمارية",
      description: "باقة Ltd لهيكل قابض أو استثماري يحتاج شركة UK وضبط مساهمين — بدون استشارة ضريبية داخل الباقة. السعر من {price}؛ رسم Companies House (£100) منفصل. يشمل تسجيل Ltd وعنوان لندن وإرشاد ما بعد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["شركة قابضة بريطانيا","باقة holding UK","تأسيس شركة استثمارية","UK holding company","شركة استثمار بريطانية"],
    },
    en: {
      title: "Holding & investment UK Ltd package | from {price} + CH fee | Eteform",
      h1: "UK Ltd package for Holding & investment",
      description: "UK company package for Holding & investment founders who need a UK company package with Companies House filing support. From {price}; Companies House fee (£100) is separate. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.",
      keywords: ["Holding & investment UK company","Holding & investment UK Ltd package","UK Ltd for Holding & investment","Holding & investment limited company UK","UK Ltd package Holding & investment"],
    },
  },
  "design-creative": {
    ar: {
      title: "باقة شركة تصميم واستوديو إبداعي في بريطانيا | من {price} + رسم السجل | Eteform",
      h1: "باقة Ltd للمصممين والاستوديوهات الإبداعية",
      description: "باقة Ltd للمصممين والاستوديوهات الذين يحتاجون فوترة عملاء دوليين. السعر من {price}؛ رسم Companies House (£100) منفصل. يشمل تسجيل Ltd وعنوان لندن وإرشاد ما بعد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["شركة تصميم بريطانيا","باقة استوديو إبداعي UK","تأسيس شركة للمصممين","design studio UK Ltd","شركة كريتف بريطانية"],
    },
    en: {
      title: "Design & creative UK Ltd package | from {price} + CH fee | Eteform",
      h1: "UK Ltd package for Design & creative",
      description: "UK company package for Design & creative founders who need a UK company package with Companies House filing support. From {price}; Companies House fee (£100) is separate. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.",
      keywords: ["Design & creative UK company","Design & creative UK Ltd package","UK Ltd for Design & creative","Design & creative limited company UK","UK Ltd package Design & creative"],
    },
  },
  "tourism-travel": {
    ar: {
      title: "باقة شركة سياحة وسفر في بريطانيا | من {price} + رسم السجل | Eteform",
      h1: "باقة Ltd لوكالات السفر وتنظيم الرحلات",
      description: "باقة Ltd لوكالات السياحة والسفر التي تريد كيان UK للفوترة وتنظيم الرحلات — التراخيص المحلية منفصلة. السعر من {price}؛ رسم Companies House (£100) منفصل. يشمل تسجيل Ltd وعنوان لندن وإرشاد ما بعد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["شركة سياحة بريطانيا","باقة وكالة سفر UK","تأسيس شركة سياحة","travel agency UK Ltd","شركة رحلات بريطانية"],
    },
    en: {
      title: "UK travel and tourism company package | from {price} + CH fee | Eteform",
      h1: "UK Ltd package for travel agencies and tour operators",
      description: "UK company package for travel agencies that need a UK Ltd to invoice — local travel licences stay separate. From {price}; Companies House fee (£100) is separate. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.",
      keywords: ["UK travel company package","tourism UK Ltd","form UK travel agency company","tour operator UK company","UK Ltd for travel business"],
    },
  },
  "training-centers": {
    ar: {
      title: "باقة مركز تدريب وتعليم مهني في بريطانيا | من {price} + رسم السجل | Eteform",
      h1: "باقة Ltd لمراكز التدريب والتعليم المهني",
      description: "باقة Ltd لمراكز التدريب التي تريد فوترة برامج مهنية بكيان UK. السعر من {price}؛ رسم Companies House (£100) منفصل. يشمل تسجيل Ltd وعنوان لندن وإرشاد ما بعد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["مركز تدريب بريطانيا","باقة تدريب مهني UK","تأسيس شركة تدريب","training centre UK Ltd","شركة تعليم مهني بريطانية"],
    },
    en: {
      title: "UK training centre company package | from {price} + CH fee | Eteform",
      h1: "UK Ltd package for training and professional education centres",
      description: "UK company package for training centres that invoice programmes through a UK Ltd. From {price}; Companies House fee (£100) is separate. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.",
      keywords: ["training centre UK company","professional education UK Ltd","form UK training company","UK training business package","vocational training UK Ltd"],
    },
  },
  "online-education": {
    ar: {
      title: "باقة منصة تعليم أونلاين في بريطانيا | من {price} + رسم السجل | Eteform",
      h1: "باقة Ltd لمنصات التعليم الأونلاين",
      description: "باقة Ltd لمنصات التعليم الأونلاين التي تحتاج شركة UK للاشتراكات والفوترة. السعر من {price}؛ رسم Companies House (£100) منفصل. يشمل تسجيل Ltd وعنوان لندن وإرشاد ما بعد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["منصة تعليم أونلاين بريطانيا","باقة e-learning UK","تأسيس شركة تعليم عن بعد","online education UK Ltd","شركة تعليم إلكتروني بريطانية"],
    },
    en: {
      title: "Online education UK Ltd package | from {price} + CH fee | Eteform",
      h1: "UK Ltd package for Online education",
      description: "UK company package for Online education founders who need a UK company package with Companies House filing support. From {price}; Companies House fee (£100) is separate. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.",
      keywords: ["Online education UK company","Online education UK Ltd package","UK Ltd for Online education","Online education limited company UK","UK Ltd package Online education"],
    },
  },
  "official-gazette-publishing": {
    ar: {
      title: "باقة شركة نشر وإعلام في بريطانيا | من {price} + رسم السجل | Eteform",
      h1: "باقة Ltd للنشر والإعلام",
      description: "باقة Ltd للنشر والإعلام التجاري الذي يريد كيان UK للفوترة والنشر. السعر من {price}؛ رسم Companies House (£100) منفصل. يشمل تسجيل Ltd وعنوان لندن وإرشاد ما بعد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["شركة نشر بريطانيا","باقة إعلام UK","تأسيس شركة صحافة","publishing UK Ltd","شركة جريدة بريطانية"],
    },
    en: {
      title: "Gazette & publishing UK Ltd package | from {price} + CH fee | Eteform",
      h1: "UK Ltd package for Gazette & publishing",
      description: "UK company package for Gazette & publishing founders who need a UK company package with Companies House filing support. From {price}; Companies House fee (£100) is separate. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.",
      keywords: ["Gazette & publishing UK company","Gazette & publishing UK Ltd package","UK Ltd for Gazette & publishing","Gazette & publishing limited company UK","UK Ltd package Gazette & publishing"],
    },
  },
  "real-estate": {
    ar: {
      title: "باقة شركة عقارات واستثمار عقاري في بريطانيا | من {price} + رسم السجل | Eteform",
      h1: "باقة Ltd للعقارات والاستثمار العقاري",
      description: "باقة Ltd للعقارات والاستثمار العقاري — التأسيس لا يغني عن تراخيص الوساطة إن لزم. السعر من {price}؛ رسم Companies House (£100) منفصل. يشمل تسجيل Ltd وعنوان لندن وإرشاد ما بعد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["شركة عقارات بريطانيا","باقة استثمار عقاري UK","تأسيس شركة عقارية","real estate UK Ltd","شركة أملاك بريطانية"],
    },
    en: {
      title: "Real estate UK Ltd package | from {price} + CH fee | Eteform",
      h1: "UK Ltd package for Real estate",
      description: "UK company package for Real estate founders who need a UK company package with Companies House filing support. From {price}; Companies House fee (£100) is separate. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.",
      keywords: ["Real estate UK company","Real estate UK Ltd package","UK Ltd for Real estate","Real estate limited company UK","UK Ltd package Real estate"],
    },
  },
  "logistics-shipping": {
    ar: {
      title: "باقة شركة شحن ولوجستيات في بريطانيا | من {price} + رسم السجل | Eteform",
      h1: "باقة Ltd للشحن واللوجستيات",
      description: "باقة Ltd لوساطة الشحن واللوجستيات التي تحتاج كيان UK — التراخيص التشغيلية منفصلة. السعر من {price}؛ رسم Companies House (£100) منفصل. يشمل تسجيل Ltd وعنوان لندن وإرشاد ما بعد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["شركة شحن بريطانيا","باقة لوجستيات UK","تأسيس شركة شحن","logistics UK Ltd","شركة توصيل بريطانية"],
    },
    en: {
      title: "Logistics & shipping UK Ltd package | from {price} + CH fee | Eteform",
      h1: "UK Ltd package for Logistics & shipping",
      description: "UK company package for Logistics & shipping founders who need a UK company package with Companies House filing support. From {price}; Companies House fee (£100) is separate. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.",
      keywords: ["Logistics & shipping UK company","Logistics & shipping UK Ltd package","UK Ltd for Logistics & shipping","Logistics & shipping limited company UK","UK Ltd package Logistics & shipping"],
    },
  },
  "events-management": {
    ar: {
      title: "باقة شركة تنظيم فعاليات ومؤتمرات في بريطانيا | من {price} + رسم السجل | Eteform",
      h1: "باقة Ltd لتنظيم الفعاليات والمؤتمرات",
      description: "باقة Ltd لمنظمي الفعاليات والمؤتمرات الذين يريدون فوترة دولية بكيان UK. السعر من {price}؛ رسم Companies House (£100) منفصل. يشمل تسجيل Ltd وعنوان لندن وإرشاد ما بعد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["شركة فعاليات بريطانيا","باقة إيفنت UK","تأسيس شركة مؤتمرات","events management UK Ltd","شركة تنظيم حفلات بريطانية"],
    },
    en: {
      title: "Events UK Ltd package | from {price} + CH fee | Eteform",
      h1: "UK Ltd package for Events",
      description: "UK company package for Events founders who need a UK company package with Companies House filing support. From {price}; Companies House fee (£100) is separate. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.",
      keywords: ["Events UK company","Events UK Ltd package","UK Ltd for Events","Events limited company UK","UK Ltd package Events"],
    },
  },
  "beauty-cosmetics": {
    ar: {
      title: "باقة علامة تجميل وعطور في بريطانيا | من {price} + رسم السجل | Eteform",
      h1: "باقة Ltd لعلامات التجميل والعطور",
      description: "باقة Ltd لعلامات التجميل والعطور التي تريد بيع وتسويق بكيان UK. السعر من {price}؛ رسم Companies House (£100) منفصل. يشمل تسجيل Ltd وعنوان لندن وإرشاد ما بعد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["شركة تجميل بريطانيا","باقة علامة عطور UK","تأسيس شركة مستحضرات تجميل","beauty brand UK Ltd","شركة كوزمتكس بريطانية"],
    },
    en: {
      title: "UK beauty and fragrance brand company package | from {price} + CH fee | Eteform",
      h1: "UK Ltd package for beauty and cosmetics brands",
      description: "UK company package for beauty and fragrance brands selling with a UK Ltd. From {price}; Companies House fee (£100) is separate. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.",
      keywords: ["beauty brand UK company","cosmetics UK Ltd package","fragrance brand UK Ltd package","UK Ltd for cosmetics","UK beauty company package"],
    },
  },
  "translation-localization": {
    ar: {
      title: "باقة مكتب ترجمة وتعريب في بريطانيا | من {price} + رسم السجل | Eteform",
      h1: "باقة Ltd لخدمات الترجمة والتعريب",
      description: "باقة Ltd لمكاتب الترجمة والتعريب التي تريد فوترة عملاء دوليين. السعر من {price}؛ رسم Companies House (£100) منفصل. يشمل تسجيل Ltd وعنوان لندن وإرشاد ما بعد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["شركة ترجمة بريطانيا","باقة تعريب UK","تأسيس مكتب ترجمة","translation UK Ltd","شركة localization بريطانية"],
    },
    en: {
      title: "Translation UK Ltd package | from {price} + CH fee | Eteform",
      h1: "UK Ltd package for Translation",
      description: "UK company package for Translation founders who need a UK company package with Companies House filing support. From {price}; Companies House fee (£100) is separate. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.",
      keywords: ["Translation UK company","Translation UK Ltd package","UK Ltd for Translation","Translation limited company UK","UK Ltd package Translation"],
    },
  },
  "certified-translation-company": {
    ar: {
      title: "باقة شركة ترجمة معتمدة في بريطانيا | {price} شاملة | Eteform",
      h1: "باقة Ltd لمكتب ترجمة معتمدة",
      description: "باقة Ltd لمكتب ترجمة معتمدة يفوتر سفارات ومؤسسات. السعر النهائي {price} يشمل عنوان لندن لسنة ورسم Companies House وتحقق الهوية لمدير واحد. ليست خدمة ترجمة مستندات. بدون ضمان بنك أو قبول جهة مستقبلة.",
      keywords: ["شركة ترجمة معتمدة بريطانيا","باقة ترجمة معتمدة UK","تأسيس مكتب ترجمة معتمدة","certified translation UK Ltd","ترخيص شركة ترجمة بريطانية"],
    },
    en: {
      title: "UK certified translation company package | {price} all-in | Eteform",
      h1: "UK Ltd package for a certified translation office",
      description: "UK company package for a certified translation office that invoices embassies and institutions. Final price {price} includes London address for one year, Companies House fee and identity verification for one director. Not a document-translation service. No bank or receiving-body guarantee.",
      keywords: ["certified translation company UK","certified translation UK Ltd package","form UK translation office","legal translation company UK","UK Ltd for certified translators"],
    },
  },
  "recruitment-hr": {
    ar: {
      title: "باقة مكتب توظيف وموارد بشرية في بريطانيا | من {price} + رسم السجل | Eteform",
      h1: "باقة Ltd للتوظيف وخدمات الموارد البشرية",
      description: "باقة Ltd لوكالات التوظيف وHR التي تريد كيان UK للفوترة — تراخيص التوظيف المحلية منفصلة. السعر من {price}؛ رسم Companies House (£100) منفصل. يشمل تسجيل Ltd وعنوان لندن وإرشاد ما بعد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["مكتب توظيف بريطانيا","باقة HR UK","تأسيس شركة توظيف","recruitment agency UK Ltd","شركة موارد بشرية بريطانية"],
    },
    en: {
      title: "UK recruitment and HR agency company package | from {price} + CH fee | Eteform",
      h1: "UK Ltd package for recruitment and HR services",
      description: "UK company package for recruitment agencies — local employment-agency licences stay separate. From {price}; Companies House fee (£100) is separate. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.",
      keywords: ["recruitment agency UK company","HR UK Ltd package","form UK recruitment company","staffing agency UK Ltd","UK HR Ltd package"],
    },
  },
  "construction-contracting": {
    ar: {
      title: "باقة شركة مقاولات وتشييد في بريطانيا | من {price} + رسم السجل | Eteform",
      h1: "باقة Ltd للمقاولات والتشييد",
      description: "باقة Ltd للمقاولات والتشييد — التراخيص والمشاريع المحلية منفصلة عن التأسيس. السعر من {price}؛ رسم Companies House (£100) منفصل. يشمل تسجيل Ltd وعنوان لندن وإرشاد ما بعد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["شركة مقاولات بريطانيا","باقة تشييد UK","تأسيس شركة مقاولات","construction UK Ltd","شركة إنشاءات بريطانية"],
    },
    en: {
      title: "Construction UK Ltd package | from {price} + CH fee | Eteform",
      h1: "UK Ltd package for Construction",
      description: "UK company package for Construction founders who need a UK company package with Companies House filing support. From {price}; Companies House fee (£100) is separate. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.",
      keywords: ["Construction UK company","Construction UK Ltd package","UK Ltd for Construction","Construction limited company UK","UK Ltd package Construction"],
    },
  },
  "food-restaurants": {
    ar: {
      title: "باقة شركة أغذية ومطاعم وكلاود كيتشن في بريطانيا | من {price} + رسم السجل | Eteform",
      h1: "باقة Ltd للأغذية والمطاعم والكلاود كيتشن",
      description: "باقة Ltd للأغذية والكلاود كيتشن — الاشتراطات الصحية في سوق البيع منفصلة. السعر من {price}؛ رسم Companies House (£100) منفصل. يشمل تسجيل Ltd وعنوان لندن وإرشاد ما بعد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["شركة أغذية بريطانيا","باقة كلاود كيتشن UK","تأسيس شركة مطاعم","cloud kitchen UK Ltd","شركة طعام بريطانية"],
    },
    en: {
      title: "UK food, restaurant and cloud kitchen company package | from {price} + CH fee | Eteform",
      h1: "UK Ltd package for food brands, restaurants and cloud kitchens",
      description: "UK company package for food and cloud-kitchen businesses — local food-safety rules stay separate. From {price}; Companies House fee (£100) is separate. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.",
      keywords: ["cloud kitchen UK company","restaurant UK Ltd package","food business UK Ltd package","UK Ltd for food brand","UK catering company package"],
    },
  },
  "it-outsourcing": {
    ar: {
      title: "باقة شركة برمجة وأوتسورس في بريطانيا | من {price} + رسم السجل | Eteform",
      h1: "باقة Ltd للبرمجة وخدمات الأوتسورس",
      description: "باقة Ltd لشركات البرمجة والأوتسورس التي تريد فوترة فرق تطوير بكيان UK. السعر من {price}؛ رسم Companies House (£100) منفصل. يشمل تسجيل Ltd وعنوان لندن وإرشاد ما بعد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["شركة برمجة بريطانيا","باقة أوتسورس IT UK","تأسيس شركة تطوير","IT outsourcing UK Ltd","شركة سوفت وير بريطانية"],
    },
    en: {
      title: "IT outsourcing UK Ltd package | from {price} + CH fee | Eteform",
      h1: "UK Ltd package for IT outsourcing",
      description: "UK company package for IT outsourcing founders who need a UK company package with Companies House filing support. From {price}; Companies House fee (£100) is separate. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.",
      keywords: ["IT outsourcing UK company","IT outsourcing UK Ltd package","UK Ltd for IT outsourcing","IT outsourcing limited company UK","UK Ltd package IT outsourcing"],
    },
  },
  "car-trading": {
    ar: {
      title: "باقة شركة تجارة سيارات في بريطانيا | من {price} + رسم السجل | Eteform",
      h1: "باقة Ltd لتجارة السيارات",
      description: "باقة Ltd لتجار السيارات — التراخيص والجمارك في سوق البيع منفصلة. السعر من {price}؛ رسم Companies House (£100) منفصل. يشمل تسجيل Ltd وعنوان لندن وإرشاد ما بعد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["شركة سيارات بريطانيا","باقة تجارة سيارات UK","تأسيس شركة سيارات","car trading UK Ltd","شركة استيراد سيارات بريطانية"],
    },
    en: {
      title: "Motor vehicles UK Ltd package | from {price} + CH fee | Eteform",
      h1: "UK Ltd package for Motor vehicles",
      description: "UK company package for Motor vehicles founders who need a UK company package with Companies House filing support. From {price}; Companies House fee (£100) is separate. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.",
      keywords: ["Motor vehicles UK company","Motor vehicles UK Ltd package","UK Ltd for Motor vehicles","Motor vehicles limited company UK","UK Ltd package Motor vehicles"],
    },
  },
  "medical-consulting": {
    ar: {
      title: "باقة استشارات صحية وطبية بشركة بريطانية | من {price} + رسم السجل | Eteform",
      h1: "باقة Ltd للاستشارات الصحية والطبية",
      description: "باقة Ltd للاستشارات الصحية غير السريرية — لا ترخيص عيادة ولا ممارسة طبية داخل الباقة. السعر من {price}؛ رسم Companies House (£100) منفصل. يشمل تسجيل Ltd وعنوان لندن وإرشاد ما بعد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["استشارات طبية بريطانيا","باقة شركة صحية UK","تأسيس شركة استشارات طبية","medical consulting UK Ltd","شركة هيلث بريطانية"],
    },
    en: {
      title: "Health consulting UK Ltd package | from {price} + CH fee | Eteform",
      h1: "UK Ltd package for Health consulting",
      description: "UK company package for Health consulting founders who need a UK company package with Companies House filing support. From {price}; Companies House fee (£100) is separate. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.",
      keywords: ["Health consulting UK company","Health consulting UK Ltd package","UK Ltd for Health consulting","Health consulting limited company UK","UK Ltd package Health consulting"],
    },
  },
  "cosmetics-white-label": {
    ar: {
      title: "باقة تصنيع تجميل وايت ليبل بشركة بريطانية | من {price} + رسم السجل | Eteform",
      h1: "باقة Ltd لصناعة التجميل وايت ليبل",
      description: "باقة Ltd لعلامات التجميل وايت ليبل التي تريد كيان UK للتعاقد والفوترة مع المصنع. السعر من {price}؛ رسم Companies House (£100) منفصل. يشمل تسجيل Ltd وعنوان لندن وإرشاد ما بعد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["وايت ليبل تجميل بريطانيا","باقة private label cosmetics UK","تصنيع مستحضرات تجميل بشركة بريطانية","white label beauty UK","شركة كوزمتكس وايت ليبل"],
    },
    en: {
      title: "UK white-label cosmetics company package | from {price} + CH fee | Eteform",
      h1: "UK Ltd package for white-label beauty manufacturing brands",
      description: "UK company package for white-label cosmetics brands that need a UK company to contract and invoice. From {price}; Companies House fee (£100) is separate. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.",
      keywords: ["white label cosmetics UK company","private label beauty UK Ltd","UK cosmetics manufacturing company","UK Ltd for beauty brand","white label skincare UK company"],
    },
  },
  "law-office-expansion": {
    ar: {
      title: "باقة توسّع مكتب محاماة بشركة بريطانية | من {price} + رسم السجل | Eteform",
      h1: "باقة Ltd لتوسّع مكتب محاماة",
      description: "باقة Ltd لتوسّع مكاتب المحاماة بالفوترة الدولية — لا تغني عن قيد المحاماة المحلي. السعر من {price}؛ رسم Companies House (£100) منفصل. يشمل تسجيل Ltd وعنوان لندن وإرشاد ما بعد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["مكتب محاماة بريطانيا","باقة توسع قانوني UK","شركة محاماة بريطانية","law firm UK Ltd","تأسيس كيان لمكتب محاماة"],
    },
    en: {
      title: "Law offices UK Ltd package | from {price} + CH fee | Eteform",
      h1: "UK Ltd package for Law offices",
      description: "UK company package for Law offices founders who need a UK company package with Companies House filing support. From {price}; Companies House fee (£100) is separate. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.",
      keywords: ["Law offices UK company","Law offices UK Ltd package","UK Ltd for Law offices","Law offices limited company UK","UK Ltd package Law offices"],
    },
  },
  "pharmaceutical-consulting": {
    ar: {
      title: "باقة استشارات صيدلانية بشركة بريطانية | من {price} + رسم السجل | Eteform",
      h1: "باقة Ltd للاستشارات الصيدلانية",
      description: "باقة Ltd للاستشارات الصيدلانية غير التصنيعية — لا ترخيص دواء داخل الباقة. السعر من {price}؛ رسم Companies House (£100) منفصل. يشمل تسجيل Ltd وعنوان لندن وإرشاد ما بعد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["استشارات صيدلانية بريطانيا","باقة فارما UK","شركة استشارات أدوية","pharma consulting UK Ltd","تأسيس شركة صيدلانية استشارية"],
    },
    en: {
      title: "Pharmacist consulting UK Ltd package | from {price} + CH fee | Eteform",
      h1: "UK Ltd package for Pharmacist consulting",
      description: "UK company package for Pharmacist consulting founders who need a UK company package with Companies House filing support. From {price}; Companies House fee (£100) is separate. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.",
      keywords: ["Pharmacist consulting UK company","Pharmacist consulting UK Ltd package","UK Ltd for Pharmacist consulting","Pharmacist consulting limited company UK","UK Ltd package Pharmacist consulting"],
    },
  },
  "medical-tourism-coordination": {
    ar: {
      title: "باقة تنسيق سياحة علاجية بشركة بريطانية | من {price} + رسم السجل | Eteform",
      h1: "باقة Ltd لتنسيق السياحة العلاجية",
      description: "باقة Ltd لمنسّقي العلاج والسفر الطبي — لا ترخيص عيادة ولا وعد بنتيجة علاج. السعر من {price}؛ رسم Companies House (£100) منفصل. يشمل تسجيل Ltd وعنوان لندن وإرشاد ما بعد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["سياحة علاجية بريطانيا","باقة تنسيق علاج UK","شركة سياحة طبية","medical tourism UK Ltd","تنسيق علاج بشركة بريطانية"],
    },
    en: {
      title: "Clinic travel UK Ltd package | from {price} + CH fee | Eteform",
      h1: "UK Ltd package for Clinic travel",
      description: "UK company package for Clinic travel founders who need a UK company package with Companies House filing support. From {price}; Companies House fee (£100) is separate. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.",
      keywords: ["Clinic travel UK company","Clinic travel UK Ltd package","UK Ltd for Clinic travel","Clinic travel limited company UK","UK Ltd package Clinic travel"],
    },
  },
  "fire-pump-white-label": {
    ar: {
      title: "باقة طرمبات إطفاء وايت ليبل بشركة بريطانية | {price} + رسم السجل | Eteform",
      h1: "باقة طرمبات إطفاء وايت ليبل — كيان بريطاني للتعاقد والتوريد",
      description: "باقة Ltd لطرمبات الإطفاء وايت ليبل مع تأسيس كيان UK — الشهادات الفنية حسب الباقة المختارة. سعر كل باقة {price}؛ رسم Companies House (£100) منفصل. يشمل تسجيل Ltd وعنوان لندن وإرشاد ما بعد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["طرمبات إطفاء وايت ليبل","باقة fire pump UK","شركة مضخات حريق بريطانية","white label fire pumps","تأسيس شركة طرمبات إطفاء"],
    },
    en: {
      title: "Fire pumps UK Ltd package | {price} + CH fee | Eteform",
      h1: "UK Ltd package for Fire pumps",
      description: "UK company package for Fire pumps founders who need a UK company package with Companies House filing support. {price} per package; Companies House fee (£100) is separate. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.",
      keywords: ["Fire pumps UK company","Fire pumps UK Ltd package","UK Ltd for Fire pumps","Fire pumps limited company UK","UK Ltd package Fire pumps"],
    },
  },
  "online-nutrition": {
    ar: {
      title: "باقة برامج تغذية ومتابعة أونلاين بشركة بريطانية | من {price} + رسم السجل | Eteform",
      h1: "باقة Ltd لبرامج التغذية والمتابعة أونلاين",
      description: "باقة Ltd لبرامج التغذية والمتابعة أونلاين والاشتراكات — ليست ترخيصاً طبياً. السعر من {price}؛ رسم Companies House (£100) منفصل. يشمل تسجيل Ltd وعنوان لندن وإرشاد ما بعد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["شركة تغذية أونلاين بريطانيا","باقة nutrition coaching UK","تأسيس شركة أخصائي تغذية","online nutrition UK Ltd","برامج دايت بشركة بريطانية"],
    },
    en: {
      title: "UK online nutrition coaching company package | from {price} + CH fee | Eteform",
      h1: "UK Ltd package for online nutrition programmes and follow-up",
      description: "UK company package for nutrition coaches selling online plans and subscriptions via a UK Ltd — not a medical licence. From {price}; Companies House fee (£100) is separate. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.",
      keywords: ["online nutrition UK company","nutrition coaching UK Ltd","diet coach UK company package","UK Ltd for nutrition business","online diet programmes UK company"],
    },
  },
  "stripe-payment-gateways": {
    ar: {
      title: "باقة فتح Stripe وPayPal بشركة بريطانية من الدول العربية | من {price} + رسم السجل | Eteform",
      h1: "باقة Ltd لمسار Stripe وبوابات الدفع",
      description: "باقة Ltd لمن يريد التقديم على Stripe أو PayPal Business بكيان UK — القبول قرار البوابة وليس مضموناً. السعر من {price}؛ رسم Companies House (£100) منفصل. يشمل تسجيل Ltd وعنوان لندن وإرشاد ما بعد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["فتح Stripe بشركة بريطانية","باقة Stripe من مصر","شركة لبوابات الدفع UK","PayPal Business UK Ltd","تأسيس شركة لسترايب"],
    },
    en: {
      title: "UK company package for Stripe and PayPal Business | from {price} + CH fee | Eteform",
      h1: "UK Ltd package for Stripe and payment gateway applications",
      description: "UK company package for founders applying to Stripe or PayPal Business with a UK Ltd — approval is the provider's decision. From {price}; Companies House fee (£100) is separate. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.",
      keywords: ["Stripe UK company package","open Stripe with UK Ltd","PayPal Business UK company","UK Ltd for payment gateways","Stripe from Egypt UK company"],
    },
  },
  "mobile-app-publishers": {
    ar: {
      title: "باقة نشر تطبيقات Google Play وApp Store بشركة بريطانية | {price} شامل رسم السجل | Eteform",
      h1: "باقة Ltd لناشري تطبيقات الموبايل",
      description: "شركة بريطانية لناشري التطبيقات: {price} تشمل رسم Companies House (£100) وتحقق الهوية، مع عنوان لندن وإرشاد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["نشر تطبيقات بشركة بريطانية","باقة Google Play UK","شركة App Store Ltd","mobile app publisher UK","تأسيس شركة لنشر التطبيقات"],
    },
    en: {
      title: "UK mobile app publisher company package | {price} CH fee included | Eteform",
      h1: "UK Ltd package for Google Play and App Store publishers",
      description: "UK Ltd for app publishers: {price} includes the £100 Companies House fee and ID check, plus London address and filing support. No bank or Stripe guarantee.",
      keywords: ["app publisher UK company","Google Play UK Ltd package","App Store Ltd package UK","mobile app UK Ltd","UK Ltd for apps"],
    },
  },
  "study-abroad-consulting": {
    ar: {
      title: "باقة استشارات دراسة بالخارج وقبول جامعي بشركة بريطانية | من {price} + رسم السجل | Eteform",
      h1: "باقة Ltd لاستشارات القبول الجامعي والدراسة بالخارج",
      description: "باقة Ltd لمكاتب القبول والدراسة بالخارج — لا تضمن قبولاً جامعياً. السعر من {price}؛ رسم Companies House (£100) منفصل. يشمل تسجيل Ltd وعنوان لندن وإرشاد ما بعد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["استشارات دراسة بالخارج بريطانيا","باقة قبول جامعي UK","شركة study abroad","university admissions UK Ltd","مكتب قبول بشركة بريطانية"],
    },
    en: {
      title: "UK study-abroad and university admissions company package | from {price} + CH fee | Eteform",
      h1: "UK Ltd package for study-abroad and admissions consultants",
      description: "UK company package for admissions consultants who invoice internationally — university acceptance is never guaranteed. From {price}; Companies House fee (£100) is separate. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.",
      keywords: ["study abroad UK company","university admissions UK Ltd","education consultant UK company package","UK Ltd for study abroad","overseas education agency UK"],
    },
  },
  "gold-jewelry-trading": {
    ar: {
      title: "باقة تجارة ذهب ومجوهرات بشركة بريطانية | من {price} + رسم السجل | Eteform",
      h1: "باقة Ltd لتجارة الذهب والمجوهرات",
      description: "باقة Ltd لتجار الذهب والمجوهرات — فتح الحساب وAML قرار البنك. السعر من {price}؛ رسم Companies House (£100) منفصل. يشمل تسجيل Ltd وعنوان لندن وإرشاد ما بعد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["شركة ذهب بريطانيا","باقة تجارة مجوهرات UK","تأسيس شركة ذهب","gold trading UK Ltd","شركة مجوهرات بريطانية"],
    },
    en: {
      title: "UK gold and jewellery trading company package | from {price} + CH fee | Eteform",
      h1: "UK Ltd package for gold and jewellery trading",
      description: "UK company package for gold and jewellery traders who need a UK Ltd — bank onboarding is the bank's decision. From {price}; Companies House fee (£100) is separate. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.",
      keywords: ["UK gold trading company","jewellery UK Ltd package","UK Ltd for gold trade","gold trading limited company UK","UK jewellery Ltd package"],
    },
  },
  "supplements-nutrition": {
    ar: {
      title: "باقة علامة مكملات غذائية وفيتامينات بشركة بريطانية | من {price} + رسم السجل | Eteform",
      h1: "باقة Ltd للمكملات الغذائية والفيتامينات",
      description: "باقة Ltd لعلامات المكملات والفيتامينات — تسجيلات السلامة في سوق البيع منفصلة. السعر من {price}؛ رسم Companies House (£100) منفصل. يشمل تسجيل Ltd وعنوان لندن وإرشاد ما بعد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["شركة مكملات غذائية بريطانيا","باقة فيتامينات UK","تأسيس شركة مكملات","supplements brand UK Ltd","شركة nutraceuticals بريطانية"],
    },
    en: {
      title: "Supplements UK Ltd package | from {price} + CH fee | Eteform",
      h1: "UK Ltd package for Supplements",
      description: "UK company package for Supplements founders who need a UK company package with Companies House filing support. From {price}; Companies House fee (£100) is separate. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.",
      keywords: ["Supplements UK company","Supplements UK Ltd package","UK Ltd for Supplements","Supplements limited company UK","UK Ltd package Supplements"],
    },
  },
  "fashion-clothing-brand": {
    ar: {
      title: "باقة علامة أزياء وملابس بشركة بريطانية | من {price} + رسم السجل | Eteform",
      h1: "باقة Ltd لعلامات الأزياء والملابس",
      description: "باقة Ltd لعلامات الأزياء والملابس التي تريد متجراً وكيان UK للفوترة. السعر من {price}؛ رسم Companies House (£100) منفصل. يشمل تسجيل Ltd وعنوان لندن وإرشاد ما بعد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["علامة أزياء بريطانيا","باقة ملابس UK","تأسيس شركة فاشون","fashion brand UK Ltd","شركة ملابس بريطانية"],
    },
    en: {
      title: "UK fashion and clothing brand company package | from {price} + CH fee | Eteform",
      h1: "UK Ltd package for fashion and clothing brands",
      description: "UK company package for clothing brands that need a UK Ltd for store payouts and invoicing. From {price}; Companies House fee (£100) is separate. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.",
      keywords: ["fashion brand UK company","clothing brand UK Ltd package","UK Ltd for fashion","UK apparel Ltd package","fashion label UK limited"],
    },
  },
  "game-studios": {
    ar: {
      title: "باقة استوديو ألعاب ونشر بشركة بريطانية | من {price} + رسم السجل | Eteform",
      h1: "باقة Ltd لاستوديوهات الألعاب والنشر",
      description: "باقة Ltd لاستوديوهات الألعاب وتحصيل Steam/Mobile بكيان UK. السعر من {price}؛ رسم Companies House (£100) منفصل. يشمل تسجيل Ltd وعنوان لندن وإرشاد ما بعد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["استوديو ألعاب بريطانيا","باقة game studio UK","تأسيس شركة ألعاب","game publisher UK Ltd","شركة جيمز بريطانية"],
    },
    en: {
      title: "Games UK Ltd package | from {price} + CH fee | Eteform",
      h1: "UK Ltd package for Games",
      description: "UK company package for Games founders who need a UK company package with Companies House filing support. From {price}; Companies House fee (£100) is separate. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.",
      keywords: ["Games UK company","Games UK Ltd package","UK Ltd for Games","Games limited company UK","UK Ltd package Games"],
    },
  },
  "call-center-bpo": {
    ar: {
      title: "باقة كول سنتر وBPO بشركة بريطانية | من {price} + رسم السجل | Eteform",
      h1: "باقة Ltd لخدمات الكول سنتر والأوتسورس BPO",
      description: "باقة Ltd لمراكز الاتصال وBPO التي تريد فوترة عقود بكيان UK. السعر من {price}؛ رسم Companies House (£100) منفصل. يشمل تسجيل Ltd وعنوان لندن وإرشاد ما بعد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["كول سنتر بريطانيا","باقة BPO UK","تأسيس شركة مركز اتصال","call center UK Ltd","شركة أوتسورس بريطانية"],
    },
    en: {
      title: "UK call centre and BPO company package | from {price} + CH fee | Eteform",
      h1: "UK Ltd package for call centre and BPO services",
      description: "UK company package for call-centre and BPO operators invoicing clients through a UK Ltd. From {price}; Companies House fee (£100) is separate. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.",
      keywords: ["call centre UK company","BPO UK Ltd package","UK Ltd for BPO","outsourcing UK Ltd","UK call center Ltd package"],
    },
  },
  "solar-energy-trading": {
    ar: {
      title: "باقة تجارة معدات طاقة شمسية بشركة بريطانية | من {price} + رسم السجل | Eteform",
      h1: "باقة Ltd لتجارة معدات الطاقة الشمسية",
      description: "باقة Ltd لمستوردي وموردي معدات الطاقة الشمسية بكيان UK. السعر من {price}؛ رسم Companies House (£100) منفصل. يشمل تسجيل Ltd وعنوان لندن وإرشاد ما بعد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["شركة طاقة شمسية بريطانيا","باقة solar UK","تأسيس شركة سولار","solar equipment UK Ltd","تجارة ألواح شمسية بشركة بريطانية"],
    },
    en: {
      title: "Solar energy UK Ltd package | from {price} + CH fee | Eteform",
      h1: "UK Ltd package for Solar energy",
      description: "UK company package for Solar energy founders who need a UK company package with Companies House filing support. From {price}; Companies House fee (£100) is separate. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.",
      keywords: ["Solar energy UK company","Solar energy UK Ltd package","UK Ltd for Solar energy","Solar energy limited company UK","UK Ltd package Solar energy"],
    },
  },
  "agri-export": {
    ar: {
      title: "باقة تصدير زراعي وغذائي بشركة بريطانية | من {price} + رسم السجل | Eteform",
      h1: "باقة Ltd للتصدير الزراعي والمنتجات الغذائية",
      description: "باقة Ltd للتصدير الزراعي والغذائي — شهادات الصحة والجمارك منفصلة. السعر من {price}؛ رسم Companies House (£100) منفصل. يشمل تسجيل Ltd وعنوان لندن وإرشاد ما بعد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["تصدير زراعي بريطانيا","باقة food export UK","شركة تصدير تمور","agricultural export UK Ltd","تأسيس شركة تصدير غذائي"],
    },
    en: {
      title: "Agri export UK Ltd package | from {price} + CH fee | Eteform",
      h1: "UK Ltd package for Agri export",
      description: "UK company package for Agri export founders who need a UK company package with Companies House filing support. From {price}; Companies House fee (£100) is separate. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.",
      keywords: ["Agri export UK company","Agri export UK Ltd package","UK Ltd for Agri export","Agri export limited company UK","UK Ltd package Agri export"],
    },
  },
  "auto-parts-trading": {
    ar: {
      title: "باقة تجارة قطع غيار سيارات بشركة بريطانية | من {price} + رسم السجل | Eteform",
      h1: "باقة Ltd لتجارة قطع غيار السيارات",
      description: "باقة Ltd لتجار قطع الغيار جملة واستيراد بكيان UK. السعر من {price}؛ رسم Companies House (£100) منفصل. يشمل تسجيل Ltd وعنوان لندن وإرشاد ما بعد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["قطع غيار سيارات بريطانيا","باقة auto parts UK","تأسيس شركة قطع غيار","spare parts UK Ltd","شركة قطع غيار بريطانية"],
    },
    en: {
      title: "Auto parts UK Ltd package | from {price} + CH fee | Eteform",
      h1: "UK Ltd package for Auto parts",
      description: "UK company package for Auto parts founders who need a UK company package with Companies House filing support. From {price}; Companies House fee (£100) is separate. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.",
      keywords: ["Auto parts UK company","Auto parts UK Ltd package","UK Ltd for Auto parts","Auto parts limited company UK","UK Ltd package Auto parts"],
    },
  },
  "media-production": {
    ar: {
      title: "باقة إنتاج إعلامي وفيديو بشركة بريطانية | {price} شامل رسم السجل | Eteform",
      h1: "باقة Ltd للإنتاج الإعلامي والفيديو",
      description: "شركة بريطانية لاستوديوهات الإنتاج والفيديو: {price} تشمل رسم Companies House (£100) وتحقق الهوية، مع عنوان لندن. بدون ضمان بنك أو Stripe.",
      keywords: ["إنتاج إعلامي بريطانيا","باقة فيديو UK","تأسيس شركة إنتاج","media production UK Ltd","شركة فيديو بريطانية"],
    },
    en: {
      title: "Media production UK Ltd package | {price} CH fee included | Eteform",
      h1: "UK Ltd package for Media production",
      description: "UK Ltd for media production: {price} includes the £100 Companies House fee and ID check, plus a London address. No bank or Stripe guarantee.",
      keywords: ["Media production UK company","Media production UK Ltd package","UK Ltd for Media production","Media production limited company UK","UK Ltd package Media production"],
    },
  },
  "ad-media-buying": {
    ar: {
      title: "باقة ميديا باينج وإعلانات Meta وGoogle بشركة بريطانية | من {price} + رسم السجل | Eteform",
      h1: "باقة Ltd لوكالات شراء إعلانات Meta وGoogle",
      description: "باقة Ltd لوكالات الميديا باينج — قبول الحسابات الإعلانية قرار المنصة. السعر من {price}؛ رسم Companies House (£100) منفصل. يشمل تسجيل Ltd وعنوان لندن وإرشاد ما بعد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["ميديا باينج بريطانيا","باقة إعلانات ممولة UK","شركة media buying","Meta ads UK Ltd","تأسيس شركة إعلانات جوجل"],
    },
    en: {
      title: "UK media buying and paid ads company package | from {price} + CH fee | Eteform",
      h1: "UK Ltd package for Meta and Google media buying agencies",
      description: "UK company package for media buyers running Meta/Google ads — ad account approval is the platform's decision. From {price}; Companies House fee (£100) is separate. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.",
      keywords: ["media buying UK company","Meta ads UK Ltd package","Google ads agency UK company","UK Ltd for media buying","paid ads Ltd package UK"],
    },
  },
  "cybersecurity-consulting": {
    ar: {
      title: "باقة استشارات أمن سيبراني بشركة بريطانية | من {price} + رسم السجل | Eteform",
      h1: "باقة Ltd لاستشارات الأمن السيبراني",
      description: "باقة Ltd لمستشاري الأمن السيبراني الذين يريدون فوترة عقود بكيان UK. السعر من {price}؛ رسم Companies House (£100) منفصل. يشمل تسجيل Ltd وعنوان لندن وإرشاد ما بعد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["أمن سيبراني بريطانيا","باقة cybersecurity UK","تأسيس شركة أمن معلومات","infosec consulting UK Ltd","شركة سيبرانية بريطانية"],
    },
    en: {
      title: "Cybersecurity UK Ltd package | from {price} + CH fee | Eteform",
      h1: "UK Ltd package for Cybersecurity",
      description: "UK company package for Cybersecurity founders who need a UK company package with Companies House filing support. From {price}; Companies House fee (£100) is separate. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.",
      keywords: ["Cybersecurity UK company","Cybersecurity UK Ltd package","UK Ltd for Cybersecurity","Cybersecurity limited company UK","UK Ltd package Cybersecurity"],
    },
  },
  "accounting-bookkeeping": {
    ar: {
      title: "باقة مكتب محاسبة ومسك دفاتر بشركة بريطانية | من {price} + رسم السجل | Eteform",
      h1: "باقة Ltd لمكتب محاسبة ومسك دفاتر",
      description: "باقة Ltd لمكاتب المحاسبة ومسك الدفاتر — لا تمنح صفة محاسب قانوني بريطاني تلقائياً. السعر من {price}؛ رسم Companies House (£100) منفصل. يشمل تسجيل Ltd وعنوان لندن وإرشاد ما بعد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["مكتب محاسبة بريطانيا","باقة bookkeeping UK","تأسيس شركة محاسبة","accounting firm UK Ltd","مسك دفاتر بشركة بريطانية"],
    },
    en: {
      title: "Bookkeeping UK Ltd package | from {price} + CH fee | Eteform",
      h1: "UK Ltd package for Bookkeeping",
      description: "UK company package for Bookkeeping founders who need a UK company package with Companies House filing support. From {price}; Companies House fee (£100) is separate. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.",
      keywords: ["Bookkeeping UK company","Bookkeeping UK Ltd package","UK Ltd for Bookkeeping","Bookkeeping limited company UK","UK Ltd package Bookkeeping"],
    },
  },
  "arabic-coffee-brand": {
    ar: {
      title: "باقة علامة قهوة عربية بشركة بريطانية | من {price} + رسم السجل | Eteform",
      h1: "باقة Ltd لعلامة قهوة عربية تبيع دولياً",
      description: "باقة Ltd لعلامات القهوة العربية — سلامة الغذاء في سوق البيع منفصلة. السعر من {price}؛ رسم Companies House (£100) منفصل. يشمل تسجيل Ltd وعنوان لندن وإرشاد ما بعد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["علامة قهوة عربية بريطانيا","باقة coffee brand UK","تأسيس شركة قهوة","Arabic coffee UK Ltd","شركة بن بريطانية"],
    },
    en: {
      title: "Arabic coffee UK Ltd package | from {price} + CH fee | Eteform",
      h1: "UK Ltd package for Arabic coffee",
      description: "UK company package for Arabic coffee founders who need a UK company package with Companies House filing support. From {price}; Companies House fee (£100) is separate. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.",
      keywords: ["Arabic coffee UK company","Arabic coffee UK Ltd package","UK Ltd for Arabic coffee","Arabic coffee limited company UK","UK Ltd package Arabic coffee"],
    },
  },
  "halal-certification-consulting": {
    ar: {
      title: "باقة استشارات اعتماد حلال بشركة بريطانية | من {price} + رسم السجل | Eteform",
      h1: "باقة Ltd لاستشارات تجهيز اعتماد الحلال",
      description: "باقة Ltd لاستشارات تجهيز ملف الحلال — الشركة لا تصدر شهادة حلال. السعر من {price}؛ رسم Companies House (£100) منفصل. يشمل تسجيل Ltd وعنوان لندن وإرشاد ما بعد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["استشارات حلال بريطانيا","باقة halal consulting UK","تجهيز اعتماد حلال بشركة بريطانية","halal certification consultant UK","شركة استشارات حلال"],
    },
    en: {
      title: "Halal consulting UK Ltd package | from {price} + CH fee | Eteform",
      h1: "UK Ltd package for Halal consulting",
      description: "UK company package for Halal consulting founders who need a UK company package with Companies House filing support. From {price}; Companies House fee (£100) is separate. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.",
      keywords: ["Halal consulting UK company","Halal consulting UK Ltd package","UK Ltd for Halal consulting","Halal consulting limited company UK","UK Ltd package Halal consulting"],
    },
  },
  "london-property-management": {
    ar: {
      title: "باقة إدارة عقارات لندن لملاك الخليج بشركة بريطانية | من {price} + رسم السجل | Eteform",
      h1: "باقة إدارة أملاك لندن لملاك خليجيين عبر شركة بريطانية",
      description: "باقة Ltd لإدارة شقق لندن لملاك الخليج — تراخيص الوساطة إن لزم منفصلة. السعر من {price}؛ رسم Companies House (£100) منفصل. يشمل تسجيل Ltd وعنوان لندن وإرشاد ما بعد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["إدارة عقارات لندن","باقة property management UK","إدارة أملاك للخليج","London lettings UK Ltd","شركة إدارة عقارات بريطانية"],
    },
    en: {
      title: "London lettings UK Ltd package | from {price} + CH fee | Eteform",
      h1: "UK Ltd package for London lettings",
      description: "UK company package for London lettings founders who need a UK company package with Companies House filing support. From {price}; Companies House fee (£100) is separate. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.",
      keywords: ["London lettings UK company","London lettings UK Ltd package","UK Ltd for London lettings","London lettings limited company UK","UK Ltd package London lettings"],
    },
  },
  "quranic-online-education": {
    ar: {
      title: "باقة تعليم قرآن وتجويد عن بُعد بشركة بريطانية | من {price} + رسم السجل | Eteform",
      h1: "باقة Ltd لتعليم القرآن والتجويد عن بُعد",
      description: "باقة Ltd لأكاديميات القرآن عن بُعد والاشتراكات — ليست اعتماداً أزهرياً رسمياً. السعر من {price}؛ رسم Companies House (£100) منفصل. يشمل تسجيل Ltd وعنوان لندن وإرشاد ما بعد التأسيس. بدون ضمان بنك أو Stripe.",
      keywords: ["تعليم قرآن أونلاين بريطانيا","باقة تجويد عن بعد UK","أكاديمية قرآن بشركة بريطانية","online Quran UK Ltd","تأسيس شركة تعليم قرآني"],
    },
    en: {
      title: "Quran online UK Ltd package | from {price} + CH fee | Eteform",
      h1: "UK Ltd package for Quran online",
      description: "UK company package for Quran online founders who need a UK company package with Companies House filing support. From {price}; Companies House fee (£100) is separate. Includes Ltd filing support and London address guidance. No bank or Stripe guarantee.",
      keywords: ["Quran online UK company","Quran online UK Ltd package","UK Ltd for Quran online","Quran online limited company UK","UK Ltd package Quran online"],
    },
  },
};

export function getActivityBuyIntent(
  slug: string,
  locale: SiteLocale,
  priceLabel?: string,
): ActivityBuyIntentCopy | null {
  const pair = BUY_INTENT[slug.trim().toLowerCase()];
  if (!pair) return null;
  const copy = locale === "en" ? pair.en : pair.ar;
  const raw = (priceLabel || "").trim();
  const price =
    raw || (locale === "en" ? "package price" : "سعر الباقة");
  return {
    title: withPrice(copy.title, price),
    h1: copy.h1,
    description: withPrice(copy.description, price),
    keywords: copy.keywords,
  };
}

/** Overwrite SEO fields with purchase-intent copy; keeps package/body intact. */
export function applyActivityBuyIntentSeo(
  page: ActivityPage,
  locale: SiteLocale,
): ActivityPage {
  const intent = getActivityBuyIntent(page.slug, locale, page.package?.price);
  if (!intent) return applyBundledFeeWording(page, locale);
  return applyBundledFeeWording(
    {
      ...page,
      seoTitle: intent.title,
      h1: intent.h1,
      seoDescription: intent.description,
      keywords: intent.keywords.length ? intent.keywords : page.keywords,
    },
    locale,
  );
}

export const activityBuyIntentSlugs = Object.keys(BUY_INTENT);
