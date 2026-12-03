import type { Metadata } from "next";
import type { ActivityPage } from "@/lib/activities-types";
import {
  sanitizeOwnedFormationHeadDescription,
  sanitizeOwnedFormationHeadTitle,
} from "@/lib/head-term-sanitize";
import type { SiteLocale } from "@/lib/locale";
import { stripLocalePrefix } from "@/lib/locale";

function localeFromPath(path: string): SiteLocale {
  return path === "/en" || path.startsWith("/en/") ? "en" : "ar";
}

/** Final pass: never let crawl overrides reintroduce bare head terms on non-owner URLs. */
function sanitizeCrawlMetaHeadTerms(meta: Metadata, path: string | null): Metadata {
  if (!path) return meta;
  const locale = localeFromPath(path);
  const bare = stripLocalePrefix(path) || "/";
  const out: Metadata = { ...meta };
  const titleRaw =
    typeof meta.title === "string"
      ? meta.title
      : meta.title && typeof meta.title === "object"
        ? (meta.title as { absolute?: string; default?: string }).absolute ||
          (meta.title as { absolute?: string; default?: string }).default ||
          ""
        : "";
  if (titleRaw) {
    const safe = sanitizeOwnedFormationHeadTitle(titleRaw, bare, locale);
    if (safe !== titleRaw) {
      out.title =
        meta.title && typeof meta.title === "object" && "absolute" in (meta.title as object)
          ? { absolute: safe }
          : safe;
    }
  }
  if (typeof meta.description === "string") {
    out.description = sanitizeOwnedFormationHeadDescription(
      meta.description,
      bare,
      locale,
    );
  }
  return out;
}

/**
 * Crawl #10 content bundle (19 Nov 2026), Content Writer crawl10-review-bundle, status=ready rows only,
 * minus /lang/* and /hi/* (native-language hold). Exact wording; do not edit here.
 * Same guard as crawl #8: a row applies ONLY while the page's current title/description/H1 still equals
 * the reviewed OLD string, so a later change can never be masked by a stale override.
 * Chained after applyCrawl8Meta (crawl #8 NEW values are crawl #10 OLD values where both exist).
 */
type Pair = { old: string; new: string };
type Meta10 = { title?: Pair; description?: Pair };

export const CRAWL10_META_2026_11_19: Record<string, Meta10> = {
  "/egypt": {
    "title": {
      "old": "من مصر: تأسيس شركة بريطانية عن بعد من £550 | ETEFORM",
      "new": "من مصر: تأسيس شركة بريطانية عن بعد من £550 | ETEFORM"
    },
    "description": {
      "old": "من مصر دون سفر: عنوان لندن ومستندات رسمية ودعم بالعربية. الإجمالي من £550 للحالة الأساسية — ابدأ التأسيس الإلكتروني الآن.",
      "new": "من مصر دون سفر: عنوان لندن ومستندات رسمية ودعم بالعربية. الإجمالي من £550 للحالة الأساسية — ابدأ التأسيس الإلكتروني الآن."
    }
  },
  "/saudi": {
    "title": {
      // CTR: restore commercial + price under geo lead (was weak "باقة Ltd").
      "old": "من السعودية: تأسيس شركة بريطانية عن بعد من £450 | ETEFORM",
      "new": "من السعودية: تأسيس شركة بريطانية عن بعد من £450 | ETEFORM"
    },
    "description": {
      "old": "من السعودية دون سفر: جواز وإثبات عنوان وتحقق ACSP وعنوان لندن. من £450 (تحقق مدير واحد بجواز ذي شريحة مشمول) + £100 Companies House — ابدأ الآن.",
      "new": "من السعودية دون سفر: جواز وإثبات عنوان وتحقق ACSP وعنوان لندن. من £450 (تحقق مدير واحد بجواز ذي شريحة مشمول) + £100 Companies House — ابدأ الآن."
    }
  },
  "/en/egypt": {
    "title": {
      "old": "From Egypt: UK company formation from £550 | ETEFORM",
      "new": "From Egypt: UK company formation from £550 | ETEFORM"
    },
    "description": {
      "old": "From Egypt without travel: London registered office, official documents and Arabic support. Formation totals from £550 for the eligible base case — start online.",
      "new": "From Egypt without travel: London registered office, official documents and Arabic support. Formation totals from £550 for the eligible base case — start online."
    }
  },
  "/en/saudi": {
    "title": {
      "old": "From Saudi: UK company formation from £450 | ETEFORM",
      "new": "From Saudi: UK company formation from £450 | ETEFORM"
    },
    "description": {
      "old": "From Saudi without travel: passport, Kingdom address proof, ACSP ID check, London office. From £450 (one chip-passport director ID included) + £100 Companies House — start online.",
      "new": "From Saudi without travel: passport, Kingdom address proof, ACSP ID check, London office. From £450 (one chip-passport director ID included) + £100 Companies House — start online."
    }
  },
  "/en/activity/affiliate-marketing": {
    "title": {
      "old": "Affiliate UK Ltd package | £450 CH fee included | Eteform",
      "new": "UK affiliate company | £450 CH fee included | Eteform"
    },
    "description": {
      "old": "UK company package for Affiliate founders who need a UK company package with Companies House filing support. £450 includes the £100 Companies House fee",
      "new": "UK company for affiliate publishers, comparison and coupon sites paid by commission, with clear ad labelling. £450 includes the £100 Companies House fee"
    }
  },
  "/en/activity/translation-localization": {
    "title": {
      "old": "Translation UK Ltd package | £450 CH fee included | Eteform",
      "new": "Translation agency UK Ltd | £450 CH fee included | Eteform"
    },
    "description": {
      "old": "UK company package for Translation founders who need a UK company package with Companies House filing support. £450 includes the £100 Companies House fee",
      "new": "Translation offices and localisation teams: SIC 74300, project records, and how you certify your own translations. £450 includes the £100 Companies House fee"
    }
  },
  "/en/activity/medical-consulting": {
    "title": {
      "old": "Health consulting UK Ltd package | £1150 CH fee included",
      "new": "UK health consultancy company | £1150 CH fee included"
    },
    "description": {
      "old": "UK company package for Health consulting founders who need a UK company package with Companies House filing support. £1150 includes the £100 Companies",
      "new": "Non-clinical health management consulting and medical education, with the CQC question answered early. £1150 includes the £100 Companies House fee"
    }
  },
  "/en/activity/pharmaceutical-consulting": {
    "title": {
      "old": "Pharmacist consulting UK Ltd package | £1150 CH fee included",
      "new": "Pharmacist consultations: UK Ltd | £1150 CH fee included"
    },
    "description": {
      "old": "UK company package for Pharmacist consulting founders who need a UK company package with Companies House filing support. £1150 includes the £100 Companies",
      "new": "For licensed pharmacists who sell consultations and diet plans, not medicines. £1150 includes the £100 Companies House fee"
    }
  },
  "/en/uae": {
    "description": {
      "old": "How to open a UK company from the UAE remotely: packages from £450, a £30 identity check with a chip passport, and a separate £100 Companies House fee. London registered office included.",
      "new": "From the UAE: from £450 + £100 Companies House fee. One director's ID check with a chip passport included. £30 per additional person. £120 without a chip."
    }
  },
  "/uk-company-formation-cost": {
    "title": {
      "old": "تكلفة تسجيل Ltd 2026 — £450 + £100 Companies House | Eteform",
      "new": "تكلفة تسجيل Ltd: £450 + £100 Companies House"
    }
  }
};

export const CRAWL10_H1_2026_11_19: Record<string, Pair> = {
  "/egypt": {
    "old": "من مصر: تأسيس شركة بريطانية عن بُعد",
    "new": "من القاهرة والإسكندرية والجيزة: شركتك البريطانية دون سفر"
  },
  "/saudi": {
    "old": "من السعودية: تأسيس شركة بريطانية عن بُعد",
    "new": "من الرياض وجدة والدمام: تأسيس UK Ltd عن بُعد"
  },
  "/en/egypt": {
    "old": "From Egypt: open a UK company remotely",
    "new": "From Cairo, Alexandria or Giza: a UK company without travel"
  },
  "/en/saudi": {
    "old": "From Saudi Arabia: open a UK company remotely",
    "new": "From Riyadh, Jeddah or Dammam: a UK Ltd next to your Saudi business"
  },
  "/en/activity/affiliate-marketing": {
    "old": "UK Ltd package for Affiliate",
    "new": "Affiliate marketing: a UK company for commission income"
  },
  "/en/activity/translation-localization": {
    "old": "UK Ltd package for Translation",
    "new": "Translation and localisation agencies: UK Ltd package"
  },
  "/en/activity/medical-consulting": {
    "old": "UK Ltd package for Health consulting",
    "new": "Health consulting and medical education: UK Ltd package"
  },
  "/en/activity/pharmaceutical-consulting": {
    "old": "UK Ltd package for Pharmacist consulting",
    "new": "A UK company for pharmacists who sell advice, not medicine"
  }
};

/** /guide?page=N descriptions: CW text applies only while that page's article list equals CW's snapshot. */
export const CRAWL10_GUIDE_2026_11_19: Record<"ar" | "en", Record<number, { titles: string[]; old: string; new: string }>> = {
  "ar": {
    "2": {
      "titles": [
        "فتح سجل تجاري في بريطانيا: الإجراءات والمستندات المطلوبة للمؤسسين العرب",
        "كيف تدفع لنفسك كمدير شركة محدودة في المملكة المتحدة: دليل رواد الأعمال",
        "كيف تبدأ مشروع طعام الشارع في المملكة المتحدة: دليل المؤسسين العرب",
        "الفرق بين الحل (Dissolution) والتصفية (Liquidation) للشركات البريطانية: دليل شامل للمؤسسين",
        "كيف تغيّر أمين السر (Company Secretary) لشركتك البريطانية؟ دليل شامل للمؤسسين العرب",
        "أنواع الشركات في بريطانيا: الفرق بين Ltd وPLC وLLP",
        "ضريبة الشركات (Corporation Tax) لأصحاب UK Ltd المقيمين خارج بريطانيا — الدليل الكامل 2026",
        "Sole Trader أم Limited Company في بريطانيا؟ الفرق الكامل ودليل الاختيار للعرب 2026",
        "اختيار اسم شركة UK والعلامة التجارية — دليل سريع",
        "دروبشيبينغ وShopify وAmazon UK بشركة بريطانية",
        "UK Ltd أم أيرلندا أم Estonia e-Residency؟",
        "الإقامة الضريبية وCentral Management لمديري الشركات من الخليج ومصر",
        "التقويم السنوي لشركة UK Ltd — CS01 والحسابات والضرائب",
        "الأخطاء الشائعة في Pitching Your Business: The Perfect Pitch Checklist وكيف تتجنبها لضمان تمويل مشروعك",
        "تأسيس شركة تسويق رقمي في بريطانيا (UK Digital Agency) — دليل 2026",
        "تأسيس شركة لوجستيات وشحن في بريطانيا (UK Logistics) — دليل 2026",
        "تأسيس شركة مطاعم ومواد غذائية في بريطانيا: دليل 2026",
        "تأسيس شركة تعليم وتدريب في بريطانيا (UK Education) — دليل 2026",
        "تأسيس شركة رعاية صحية في بريطانيا (UK Healthcare) — دليل 2026",
        "تأسيس شركة Fintech في بريطانيا: دليل تنظيم FCA لعام 2026",
        "تأشيرة المواهب العالمية (Global Talent Visa) لرواد التقنية العرب 2026",
        "تأشيرة توسع الأعمال (UK Expansion Worker Visa) — دليل الشركات العربية",
        "تأشيرة العمالة الماهرة (Skilled Worker Visa) لشركة UK — دليل المؤسسين 2026",
        "تأشيرة المؤسس المبتكر (Innovator Founder Visa) — دليلك لعام 2026"
      ],
      "old": "صفحة 2 — مقالات عملية لأصحاب الشركات البريطانية والمؤسسين خارج بريطانيا: الضرائب، والحسابات البنكية، والامتثال السنوي، والتحقق من الهوية، وأفكار المشاريع.",
      "new": "صفحة 2: فتح سجل تجاري في بريطانيا، وراتب المدير، والفرق بين الحل والتصفية، وأنواع الشركات Ltd وPLC وLLP، وضريبة الشركات لغير المقيمين."
    },
    "3": {
      "titles": [
        "كيف تشارك في المناقصات الحكومية البريطانية؟ — دليل الشركات العربية 2026",
        "تأمين المسؤولية المهنية لشركة UK — حماية لبيزنس الخدمات 2026",
        "UK Ltd مقابل شركة سنغافورة (Singapore Company) — مقارنة 2026",
        "UK Ltd مقابل شركة قبرص (Cyprus Company) — مقارنة للعرب 2026",
        "UK Ltd مقابل إقامة إستونيا الإلكترونية (e-Residency) — دليل العرب 2026",
        "دليل سوريا 2026",
        "البيع على Etsy للبائعين العرب — دليل شركة UK لعام 2026",
        "البيع عبر الأسواق العالمية (Marketplaces) من شركة UK — دليل 2026",
        "أفضل بوابات الدفع للتجارة الإلكترونية في بريطانيا — دليل 2026",
        "البيع على eBay UK للعرب — كيف تفتح حساب شركة ناجح في 2026",
        "تفتيش الضرائب البريطانية (HMRC Audit) — دليل الاستعداد لعام 2026",
        "الإعفاءات الرأسمالية (Capital Allowance) في بريطانيا: دليل العرب 2026",
        "ضريبة أرباح الشركات (Corporation Tax) في UK — دليل شامل للعرب 2026",
        "حساب التاجر (Merchant Account) في بريطانيا — دليلك للقبول 2026",
        "دليل CurrencyFair لشركات UK — بديل Wise القوي للتحويلات 2026",
        "دليل المدير غير المقيم (Non-Resident Director) — إدارة شركة UK من الخارج",
        "اتفاقية المساهمين (Shareholders' Agreement) لشركة UK — حماية الشركاء العرب",
        "تسجيل الرهن على أصول شركة UK (Company Charges) — دليل 2026",
        "تحويل نوع الشركة في بريطانيا (Re-registration) — دليل العرب 2026",
        "المذكرة والنظام الأساسي (Memorandum & Articles) — دستور شركتك UK",
        "كيفية تغيير اسم شركة UK — الإجراءات والتكاليف والخطوات 2026",
        "كيف تختار محاسب بريطاني لشركتك (UK Accountant) — دليل العرب 2026",
        "UK Ltd مقابل US LLC: أيهما أفضل لرواد الأعمال العرب في 2026؟",
        "الضرائب للمدير غير المقيم في شركة UK — دليل المؤسس العربي 2026"
      ],
      "old": "صفحة 3 — مقالات عملية لأصحاب الشركات البريطانية والمؤسسين خارج بريطانيا: الضرائب، والحسابات البنكية، والامتثال السنوي، والتحقق من الهوية، وأفكار المشاريع.",
      "new": "صفحة 3: المناقصات الحكومية البريطانية، وتأمين المسؤولية المهنية، ومقارنة UK Ltd بسنغافورة وقبرص وإستونيا، والبيع على Etsy وeBay."
    },
    "4": {
      "titles": [
        "الاستثمار العقاري في بريطانيا عبر شركة UK Ltd — دليل المستثمر العربي 2026",
        "تأسيس شركة استشارات في بريطانيا (UK Consultancy) للعرب — دليل 2026",
        "تأسيس شركة UK للبرمجيات و SaaS: دليل المؤسس التقني العربي 2026",
        "شركة هولدينج في بريطانيا (UK Holding Company) — دليل العرب 2026",
        "15 خطأ شائعاً عند فتح UK Ltd وكيف تتجنبها",
        "القائمة الكاملة لأكواد النشاط (SIC Codes) للشركات البريطانية للعرب 2026",
        "ملاحظات UK Ltd من المغرب والأردن 2026",
        "تسجيل VAT في UK للشركات العربية — دليل شامل 2026",
        "حساب Wise وRevolut لشركة بريطانية 2026",
        "ما هو Confirmation Statement (CS01) وكيف تقدمه لعام 2026؟",
        "دليل الدروبشيبينغ (Dropshipping) بشركة بريطانية — ضرائب، بوابات دفع، وبنوك 2026",
        "تأسيس شركة UK للتجارة الإلكترونية و Shopify — دليل تفعيل Stripe للعرب 2026",
        "تأسيس شركة UK لفتح حساب Amazon Seller — الحل النهائي للعرب في 2026",
        "فرع شركة بريطانية في مصر 2026",
        "تأسيس شركة سياحة وسفريات في بريطانيا للعرب — دليل التراخيص والعمل العالمي 2026",
        "من الرياض إلى لندن في 3 أيام — قصة نجاح متجر إلكتروني سعودي 2026",
        "نظام PAYE وتوظيف أول موظف في بريطانيا وأنت في الخليج — دليل 2026",
        "العنوان المسجل (Registered Office) في لندن — فوائده لخصوصية المؤسس العربي 2026",
        "أشهر 10 أخطاء VAT في بريطانيا يقع فيها المؤسسون العرب — دليل 2026",
        "الفرق بين شركة Ltd و Sole Trader للمستقلين العرب — أيهما تختار في 2026؟",
        "دليل مصر 2026",
        "دليل السعودية 2026",
        "دليل الإمارات 2026",
        "دليل قطر 2026"
      ],
      "old": "صفحة 4 — مقالات عملية لأصحاب الشركات البريطانية والمؤسسين خارج بريطانيا: الضرائب، والحسابات البنكية، والامتثال السنوي، والتحقق من الهوية، وأفكار المشاريع.",
      "new": "صفحة 4: الاستثمار العقاري عبر UK Ltd، وشركات الاستشارات والبرمجيات والهولدينج، وأكواد SIC، وبيان التأكيد CS01، والبيع على Amazon."
    },
    "5": {
      "titles": [
        "دليل الكويت 2026",
        "دليل البحرين 2026",
        "دليل عُمان 2026",
        "شطب وحل شركة بريطانية (Dissolution) — DS01 وخطوات 2026"
      ],
      "old": "صفحة 5 — مقالات عملية لأصحاب الشركات البريطانية والمؤسسين خارج بريطانيا: الضرائب، والحسابات البنكية، والامتثال السنوي، والتحقق من الهوية، وأفكار المشاريع.",
      "new": "صفحة 5: أدلة الكويت والبحرين وعُمان لعام 2026، وخطوات شطب الشركة البريطانية وحلّها بنموذج DS01."
    }
  },
  "en": {
    "2": {
      "titles": [
        "What is a Certificate of Good Standing? — Why You Need One 2026",
        "Standard Industrial Classification (SIC) Codes — 2026 Guide",
        "Raising Capital for Your UK Startup — From Angels to VC 2026",
        "How to Valuate Your UK Limited Company — 2026 Guide",
        "Selling Your UK Company — A Guide for Founders 2026",
        "UK e-commerce for non-resident founders",
        "UK Company for SaaS Founders — Benefits & Setup Guide 2026",
        "Data Protection & GDPR for UK Companies — A Founder's Guide 2026",
        "Intellectual Property in the UK — Protecting Your Brand & Ideas 2026",
        "How to Add or Remove a Director from Your UK Company — 2026 Guide",
        "UK Company Post-Incorporation Checklist — Your First 30 Days 2026",
        "What is a Dormant Company? — Rules & Filing Requirements 2026",
        "How to File Your UK Confirmation Statement (CS01) — 2026 Guide",
        "Audit Requirements for UK Companies — Do You Need One? 2026 Guide",
        "Keeping Financial Records for Your UK Company — 2026 Checklist",
        "Business Expenses for UK Companies — What Can You Claim? 2026 Guide",
        "Dividend Tax in the UK — How to Withdraw Profits Legally 2026",
        "UK VAT Guide for Non-UK Founders — Everything You Need to Know 2026",
        "Understanding UK Corporation Tax — A Founder's Guide 2026",
        "UK company registers you must keep",
        "How to Issue New Shares in Your UK Ltd — 2026 Guide",
        "Transferring Shares in a UK Company — Legal Steps & Tax 2026",
        "How to Re-Register Your UK Company Type — 2026 Guide",
        "UK memorandum and articles of association"
      ],
      "old": "Page 2 — Practical articles for UK company owners and founders abroad: tax, bank accounts, annual compliance, identity checks and ideas by business type.",
      "new": "Page 2: certificates of good standing, SIC codes, raising capital, valuing or selling a UK company, GDPR and your first 30 days."
    },
    "3": {
      "titles": [
        "How to Change Your UK Company Name — Step-by-Step Guide 2026",
        "Do You Need a Company Secretary for Your UK Ltd? — 2026 Guide",
        "UK Company Name Guidelines — Rules, Restrictions & Tips 2026",
        "How to Choose an Accountant for Your UK Company — 2026 Guide",
        "UK Ltd vs US LLC: Which is Better for Arab Founders in 2026?",
        "UK Company Tax for Non-Resident Directors — Complete Guide 2026",
        "UK Property Investment Through a Limited Company — 2026 Guide",
        "UK Consulting Company Guide for Arab Entrepreneurs — 2026",
        "Forming a UK Company from Morocco or Jordan — 2026 Strategy",
        "UK Company Compliance 2026: CS01 and Annual Account Deadlines",
        "When to Register for UK VAT: The £90,000 Threshold Guide 2026",
        "Establishing a UK Holding Company for Arab Investors — 2026 Guide",
        "Dropshipping with a UK Company: Law, Tax, and Banking Reality for Arabs 2026",
        "Using a UK Company to Open an Amazon Seller Account — 2026 Guide for Arabs",
        "Comparison: Egyptian Travel Agency vs. UK Travel Branch in Egypt (2026)",
        "Registering a UK Company Branch in Egypt (Branch Office): Process & Benefits 2026",
        "Forming a UK Travel Agency Company: Complete Guide for Arab Founders 2026",
        "From Riyadh to London in 3 Days — An E-commerce Success Story 2026",
        "PAYE and Hiring Your First UK Employee from the Gulf — 2026 Guide",
        "London Registered Office: Why It Matters for Your UK Company in 2026",
        "Top 10 UK VAT Mistakes Arab Founders Make — 2026 Compliance Guide",
        "UK Ltd vs. Sole Trader for Arab Freelancers — Which One to Choose in 2026?",
        "How to dissolve a UK company (DS01) — voluntary strike-off 2026"
      ],
      "old": "Page 3 — Practical articles for UK company owners and founders abroad: tax, bank accounts, annual compliance, identity checks and ideas by business type.",
      "new": "Page 3: changing a company name, company secretaries, choosing an accountant, UK Ltd vs US LLC, holding companies and Amazon seller accounts."
    }
  }
};

const norm = (s: string) => s.replace(/\s+/g, " ").trim();

type ActBody = {
  lead?: Pair;
  sicHint?: Pair;
  insertBefore?: { anchorTitle: string; section: { title: string; paragraphs: string[] } };
};
/** Activity pages whose copy comes from the DB Activity row: display-only overlay, applied only while OLD still matches. */
export const CRAWL10_ACTIVITY_BODY_2026_11_19: Record<string, ActBody> = {
  "/en/activity/medical-consulting": {
    "lead": {
      "old": "Health management consultants and medical education providers often incorporate a UK Ltd for B2B contracts — not as a substitute for clinical licences. Formation is filed with Companies House via ACSP; regulated clinical practice needs a different path.",
      "new": "Health management consultants and medical education providers often incorporate a UK Ltd for B2B contracts, not as a substitute for clinical licences. Formation is filed with Companies House via ACSP; regulated clinical practice needs a different path. Eteform is a registered ACSP, supervised by HMRC for anti-money laundering (XTML00000224050)."
    },
    "sicHint": {
      "old": "استشارات إدارية / تعليم حسب النشاط الفعلي غير السريري.",
      "new": "management consultancy or education codes, chosen with you to match the non-clinical work you actually do."
    }
  },
  "/en/activity/pharmaceutical-consulting": {
    "insertBefore": {
      "anchorTitle": "The London address",
      "section": {
        "title": "If the plan ever includes supplying medicine",
        "paragraphs": [
          "The Medicines and Healthcare products Regulatory Agency says that to sell or supply medicines to anyone other than the patient using them, you need a wholesale distribution licence, and that holders must follow good distribution practice and pass regular inspections of their site. Making, assembling or importing human medicines needs a separate manufacturer's licence.",
          "Neither licence comes with a company number. That is why this package keeps the company to consultations and plans, and why the contract should say that the company does not dispense or ship.",
          "Eteform is a registered ACSP, supervised by HMRC for anti-money laundering (XTML00000224050)."
        ]
      }
    }
  }
};

export function applyCrawl10ActivityBody(path: string, page: ActivityPage): ActivityPage {
  const r = CRAWL10_ACTIVITY_BODY_2026_11_19[path];
  if (!r) return page;
  const out: ActivityPage = { ...page };
  if (r.lead && norm(page.lead || "") === norm(r.lead.old)) out.lead = r.lead.new;
  if (r.sicHint && norm(page.sicHint || "") === norm(r.sicHint.old)) out.sicHint = r.sicHint.new;
  if (r.insertBefore) {
    const secs = page.sections || [];
    const at = secs.findIndex((s) => norm(s.title) === norm(r.insertBefore!.anchorTitle));
    const already = secs.some((s) => norm(s.title) === norm(r.insertBefore!.section.title));
    if (at >= 0 && !already) out.sections = [...secs.slice(0, at), { ...r.insertBefore.section }, ...secs.slice(at)];
  }
  return out;
}

export function crawl10H1(path: string, current: string): string {
  const r = CRAWL10_H1_2026_11_19[path];
  return r && norm(current) === norm(r.old) ? r.new : current;
}

function canonicalPath(meta: Metadata): string | undefined {
  const raw = meta.alternates?.canonical;
  const s = typeof raw === "string" ? raw : raw instanceof URL ? raw.toString() : (raw as { url?: string | URL } | null | undefined)?.url?.toString();
  if (!s) return undefined;
  try {
    const p = new URL(s, "https://eteform.com").pathname.replace(/\/+$/, "");
    return p || "/";
  } catch {
    return undefined;
  }
}

function titleCandidates(t: Metadata["title"]): string[] {
  if (!t) return [];
  if (typeof t === "string") return [t, `${t} | Eteform`];
  const o = t as { absolute?: string; default?: string };
  if (o.absolute) return [o.absolute];
  if (o.default) return [o.default, `${o.default} | Eteform`];
  return [];
}

export function applyCrawl10Meta(meta: Metadata, fallbackPaths: string[] = []): Metadata {
  const c = canonicalPath(meta);
  const keys = c ? [c] : fallbackPaths;
  const titleOk = (r: Meta10) => !!r.title && titleCandidates(meta.title).map(norm).includes(norm(r.title.old));
  const descOk = (r: Meta10) => !!r.description && typeof meta.description === "string" && norm(meta.description) === norm(r.description.old);
  const key = keys.find((k) => CRAWL10_META_2026_11_19[k] && (titleOk(CRAWL10_META_2026_11_19[k]) || descOk(CRAWL10_META_2026_11_19[k])));
  if (!key) return sanitizeCrawlMetaHeadTerms(meta, c || fallbackPaths[0] || null);
  const r = CRAWL10_META_2026_11_19[key];
  const out: Metadata = { ...meta };
  const og: Record<string, unknown> | undefined =
    meta.openGraph && typeof meta.openGraph === "object" ? { ...(meta.openGraph as Record<string, unknown>) } : undefined;
  const tw: Record<string, unknown> | undefined =
    meta.twitter && typeof meta.twitter === "object" ? { ...(meta.twitter as Record<string, unknown>) } : undefined;
  if (titleOk(r)) {
    out.title = { absolute: r.title!.new };
    if (og) og.title = r.title!.new;
    if (tw) tw.title = r.title!.new;
  }
  if (descOk(r)) {
    out.description = r.description!.new;
    if (og) og.description = r.description!.new;
    if (tw) tw.description = r.description!.new;
  }
  if (og) out.openGraph = og as Metadata["openGraph"];
  if (tw) out.twitter = tw as Metadata["twitter"];
  return sanitizeCrawlMetaHeadTerms(out, key);
}

/** Guide hub page N>1 description. Returns undefined for page 1 (unchanged). */
export function crawl10GuideDescription(locale: "ar" | "en", page: number, articleTitles: string[], current: string): string | undefined {
  if (page <= 1) return undefined;
  const isEn = locale === "en";
  const snap = CRAWL10_GUIDE_2026_11_19[locale]?.[page];
  if (snap && snap.titles.length === articleTitles.length && snap.titles.every((t, i) => norm(t) === norm(articleTitles[i] || ""))) {
    return norm(current) === norm(snap.old) ? snap.new : undefined;
  }
  // Auto: "Page N: " + first 2-4 article titles, whole titles only, max 160 chars.
  const prefix = isEn ? `Page ${page}: ` : `صفحة ${page}: `;
  const sep = isEn ? ", " : "، ";
  const picked: string[] = [];
  for (const t of articleTitles.slice(0, 4)) {
    const cand = prefix + [...picked, norm(t)].join(sep) + ".";
    if (cand.length > 160) break;
    picked.push(norm(t));
  }
  if (picked.length < 2) return undefined;
  return prefix + picked.join(sep) + ".";
}
