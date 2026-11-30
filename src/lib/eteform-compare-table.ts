/** Shared professional comparison table HTML for guides + marketing pages. */

import type { SiteLocale } from "@/lib/locale";
import { escapeHtml } from "@/lib/html-helpers";

function compareTableHtml(
  ariaLabel: string,
  head: string[],
  rows: string[][],
  note: string,
  eteformCol = 1,
  highlightRow = 1,
): string {
  return `<div class="table-scroll eteform-compare-wrap" role="region" aria-label="${escapeHtml(ariaLabel)}">
<table class="eteform-compare-table">
<thead><tr>${head
    .map(
      (h, i) =>
        `<th scope="col"${i === eteformCol ? ' class="is-eteform"' : ""}>${escapeHtml(h)}</th>`,
    )
    .join("")}</tr></thead>
<tbody>
${rows
  .map(
    (r, idx) =>
      `<tr${idx === highlightRow ? ' class="is-highlight"' : ""}>${r
        .map((c, i) =>
          i === 0
            ? `<th scope="row">${escapeHtml(c)}</th>`
            : `<td${i === eteformCol ? ' class="is-eteform"' : ""}>${escapeHtml(c)}</td>`,
        )
        .join("")}</tr>`,
  )
  .join("\n")}
</tbody>
</table>
<p class="eteform-compare-note">${note}</p>
</div>`;
}

/**
 * Arab-agent comparison: Eteform column is the clear, verifiable winner on
 * published pricing + ACSP clarity. No meta rows about “no outbound links”.
 */
export function arabAgentsCompareTableHtml(locale: SiteLocale = "ar"): string {
  const isEn = locale === "en";
  const head = isEn
    ? ["Criterion", "Eteform", "Exporya", "Fabaci", "London in Arabic"]
    : ["البند", "Eteform", "Exporya", "Fabaci", "London in Arabic"];
  const rows = isEn
    ? [
        [
          "Identity verification",
          "ACSP path published on /acsp",
          "Varies by offer",
          "Often via partners",
          "Guidance more than direct filing",
        ],
        [
          "Pricing transparency (2026)",
          "Published from £450 + £100 government fee",
          "Often “contact for quote”",
          "Variable bundles/offers",
          "Not always uniform",
        ],
        [
          "Arabic support",
          "WhatsApp from order to certificate",
          "Usually available",
          "Strong for financial services",
          "Strong Arabic community content",
        ],
        [
          "After formation scope",
          "Registered office + compliance + three Citi Bank accounts",
          "Add-ons by package",
          "Accounting/banking sometimes stronger",
          "Broader guidance than full execution",
        ],
        [
          "Non-resident fit",
          "Clear remote path from Gulf & Egypt",
          "Usually yes",
          "Yes for financial services",
          "Guidance more than full filing",
        ],
        [
          "Typical filing time",
          "24–48 working hours after complete file",
          "Varies",
          "Varies by service",
          "Not a unified filing path",
        ],
      ]
    : [
        [
          "تحقق الهوية",
          "ACSP — مسار تحقق معلن",
          "يختلف حسب العرض",
          "غالباً عبر شركاء",
          "إرشاد أكثر من تقديم مباشر",
        ],
        [
          "شفافية الأسعار (2026)",
          "باقات معلنة من £450 + £100 حكومي",
          "غالباً «تواصل لمعرفة السعر»",
          "باقات/عروض متغيرة",
          "غير موحّدة دائماً",
        ],
        [
          "الدعم بالعربية",
          "من الطلب حتى الشهادة + واتساب",
          "متوفر غالباً",
          "متوفر للخدمات المالية",
          "محتوى عربي قوي للجالية",
        ],
        [
          "نطاق ما بعد التأسيس",
          "عنوان مسجّل + امتثال + ثلاثة حسابات Citi Bank",
          "خدمات مرافقة حسب الباقة",
          "محاسبة/بنوك أقوى أحياناً",
          "إرشاد أوسع من التنفيذ الكامل",
        ],
        [
          "مناسب لغير المقيم",
          "مسار عن بُعد واضح من الخليج ومصر",
          "نعم غالباً",
          "نعم لخدمات مالية",
          "إرشاد أكثر من تنفيذ كامل",
        ],
        [
          "زمن التأسيس المعتاد",
          "24–48 ساعة عمل بعد اكتمال الملف",
          "يختلف حسب العرض",
          "يختلف حسب الخدمة",
          "ليس مسار تقديم موحّد",
        ],
      ];
  const note = isEn
    ? 'Eteform leads on published pricing and Arabic support. See <a href="/en/packages">packages</a> or start at <a href="/en/order">order</a>. ACSP path: <a href="/en/acsp">/acsp</a>.'
    : 'Eteform يتفوّق في الأسعار المعلنة والدعم بالعربي. راجع <a href="/eteform-vs-arab-agents">مقارنة الوكلاء العرب</a>، ثم اختر من <a href="/packages">الباقات</a> أو ابدأ <a href="/order">طلب التأسيس</a>. اقرأ عن مسار التحقق في <a href="/acsp">صفحة ACSP</a>.';

  return compareTableHtml(
    isEn
      ? "Arab UK formation agents comparison"
      : "مقارنة وكلاء عرب لتسجيل شركة Ltd",
    head,
    rows,
    note,
  );
}

export function ukAgentsCompareTableHtml(locale: SiteLocale = "ar"): string {
  const isEn = locale === "en";
  const head = isEn
    ? ["Criterion", "Eteform", "1st Formations", "Rapid Formations", "Generic UK mill"]
    : ["البند", "Eteform", "1st Formations", "Rapid Formations", "وكيل UK عام"];
  const rows = isEn
    ? [
        [
          "Arabic support",
          "WhatsApp + Arabic pages for Gulf/Egypt",
          "English-first interface",
          "English-first interface",
          "English-first",
        ],
        [
          "Published pricing (2026)",
          "From £450 + separate £100 CH fee",
          "Package tiers on website",
          "Package tiers on website",
          "Often upsells at checkout",
        ],
        [
          "Non-resident ACSP path",
          "Remote identity checks explained on /acsp",
          "Standard UK DIY flow",
          "Standard UK DIY flow",
          "Varies",
        ],
        [
          "Country context",
          "Hubs for /uae, /egypt, /saudi, plus Citi Bank accounts",
          "UK local market focus",
          "UK local market focus",
          "Generic UK content",
        ],
        [
          "After-sale for Arabs",
          "Three Citi Bank accounts and Stripe prep, Arabic FAQs",
          "You manage locally",
          "You manage locally",
          "Limited Arabic context",
        ],
      ]
    : [
        [
          "الدعم بالعربية",
          "واتساب + صفحات عربية للخليج ومصر",
          "واجهة إنجليزية أولاً",
          "واجهة إنجليزية أولاً",
          "إنجليزي أولاً",
        ],
        [
          "أسعار معلنة (2026)",
          "من £450 + £100 حكومي منفصل",
          "باقات على الموقع",
          "باقات على الموقع",
          "إضافات عند الدفع أحياناً",
        ],
        [
          "مسار ACSP لغير المقيم",
          "تحقق عن بُعد موضّح على /acsp",
          "مسار DIY بريطاني قياسي",
          "مسار DIY بريطاني قياسي",
          "يختلف",
        ],
        [
          "سياق الدولة",
          "صفحات /uae و/egypt و/saudi وحسابات Citi Bank",
          "تركيز السوق المحلي UK",
          "تركيز السوق المحلي UK",
          "محتوى UK عام",
        ],
        [
          "ما بعد البيع للعرب",
          "ثلاثة حسابات Citi Bank وStripe وأسئلة عربية",
          "تدير محلياً بنفسك",
          "تدير محلياً بنفسك",
          "سياق عربي محدود",
        ],
      ];
  const note = isEn
    ? 'Compare totals for year one, not headline price only. <a href="/en/packages">Packages</a> · <a href="/en/uk-ltd-for-arabs">UK Ltd for Arabs</a> · <a href="/en/order">Start order</a>.'
    : 'قارن إجمالي السنة الأولى وليس سعر الباقة فقط. <a href="/packages">الباقات</a> · <a href="/uk-ltd-for-arabs">شركة في بريطانيا للعرب</a> · <a href="/order">ابدأ الطلب</a>.';

  return compareTableHtml(
    isEn ? "Eteform vs UK formation agents" : "Eteform مقابل وكلاء UK",
    head,
    rows,
    note,
  );
}

function headToHeadTable(
  competitor: string,
  locale: SiteLocale,
  rows: Array<[string, string, string]>,
): string {
  const isEn = locale === "en";
  const head = isEn
    ? ["Criterion", "Eteform", competitor]
    : ["البند", "Eteform", competitor];
  const note = isEn
    ? `Use verifiable facts before you pay. <a href="/en/packages">Packages</a> · <a href="/en/acsp">ACSP</a> · <a href="/en/order">Order</a>.`
    : `اعتمد على حقائق قابلة للتحقق قبل الدفع. <a href="/packages">الباقات</a> · <a href="/acsp">ACSP</a> · <a href="/order">طلب التأسيس</a>.`;
  return compareTableHtml(
    isEn ? `Eteform vs ${competitor}` : `Eteform مقابل ${competitor}`,
    head,
    rows.map(([a, b, c]) => [a, b, c]),
    note,
  );
}

export function fabaciCompareTableHtml(locale: SiteLocale = "ar"): string {
  const isEn = locale === "en";
  return headToHeadTable(
    "Fabaci",
    locale,
    isEn
      ? [
          [
            "Published GBP pricing",
            "From £450 + £100 Companies House on /packages",
            "Ask for written quote before paying",
          ],
          [
            "ACSP / remote filing",
            "Identity path documented on /acsp",
            "Confirm who files and verifies",
          ],
          [
            "Arabic support",
            "WhatsApp through certificate delivery",
            "Check language of your account manager",
          ],
          [
            "Companies House history",
            "Eteform.com Ltd since 29 May 2015 (09613257)",
            "Verify registration separately",
          ],
        ]
      : [
          [
                        "أسعار بالجنيه معلنة",
            "من £450 + £30 + £100 على /packages",
            "اطلب عرض سعر مكتوباً قبل الدفع",
          ],
          [
            "ACSP / تقديم عن بُعد",
            "مسار الهوية موثّق على /acsp",
            "تأكد من يقدّم ويتحقق",
          ],
          [
            "دعم عربي",
            "واتساب حتى استلام الشهادة",
            "تحقق من لغة مدير حسابك",
          ],
          [
            "سجل Companies House",
            "Eteform.com Ltd منذ 29 مايو 2015 (09613257)",
            "تحقق من التسجيل بشكل مستقل",
          ],
        ],
  );
}

export function exporyaCompareTableHtml(locale: SiteLocale = "ar"): string {
  const isEn = locale === "en";
  return headToHeadTable(
    "Exporya",
    locale,
    isEn
      ? [
          [
            "Price before checkout",
            "Service fee + government fee listed separately",
            "Confirm full first-year total in writing",
          ],
          [
            "Non-resident path",
            "Country pages + remote ACSP guidance",
            "Confirm remote KYC and filing steps",
          ],
          [
            "After formation",
            "Registered office, compliance reminders, three Citi Bank accounts",
            "Clarify what is included vs add-on",
          ],
          [
            "Typical timeline",
            "24–48 working hours after complete file",
            "Depends on package and responsiveness",
          ],
        ]
      : [
          [
            "السعر قبل الدفع",
            "أتعاب + رسم حكومي منفصلان",
            "أكد إجمالي السنة الأولى مكتوباً",
          ],
          [
            "مسار غير المقيم",
            "صفحات دول + إرشاد ACSP عن بُعد",
            "أكد خطوات التحقق والتقديم",
          ],
          [
            "ما بعد التأسيس",
            "عنوان مسجّل + تذكيرات امتثال + ثلاثة حسابات Citi Bank",
            "وضّح المشمول مقابل الإضافات",
          ],
          [
            "المدة المعتادة",
            "24–48 ساعة عمل بعد اكتمال الملف",
            "تعتمد على الباقة والاستجابة",
          ],
        ],
  );
}

export function trueschoCompareTableHtml(locale: SiteLocale = "ar"): string {
  const isEn = locale === "en";
  return headToHeadTable(
    "Truescho",
    locale,
    isEn
      ? [
          [
            "Verifiable registration",
            "Eteform.com Ltd 09613257 — since 2015",
            "Check Companies House record yourself",
          ],
          [
            "ACSP clarity",
            "Published on /acsp with Arabic guidance",
            "Ask who signs as authorised agent",
          ],
          [
            "Transparent packages",
            "From £450 on /packages + £100 government fee",
            "Request itemised quote",
          ],
          [
            "Support language",
            "Arabic WhatsApp for Gulf & Egypt founders",
            "Confirm support channel and hours",
          ],
        ]
      : [
          [
            "تسجيل قابل للتحقق",
            "Eteform.com Ltd 09613257 — منذ 2015",
            "راجع سجل Companies House بنفسك",
          ],
          [
            "وضوح ACSP",
            "منشور على /acsp مع إرشاد عربي",
            "اسأل من يوقّع كوكيل معتمد",
          ],
          [
            "باقات شفافة",
            "من £450 على /packages + £100 حكومي",
            "اطلب عرضاً مفصّلاً",
          ],
          [
            "لغة الدعم",
            "واتساب عربي لمؤسسي الخليج ومصر",
            "أكد قناة الدعم وساعاتها",
          ],
        ],
  );
}

export function ukCompanyTypesCompareTableHtml(locale: SiteLocale = "ar"): string {
  const isEn = locale === "en";
  const head = isEn
    ? ["Type", "Liability", "Best for", "Note"]
    : ["النوع", "المسؤولية", "الأنسب لـ", "ملاحظة"];
  const rows = isEn
    ? [
        [
          "Private Limited (Ltd)",
          "Limited by shares",
          "Most Arabic non-residents",
          "Default choice — see /company-types",
        ],
        [
          "Sole Trader",
          "Unlimited personal liability",
          "Small local UK activity",
          "Rarely practical for non-residents",
        ],
        ["LLP", "Limited partnership", "Professional partners", "Heavier admin"],
        ["PLC", "Public / listed shares", "Large companies", "Not a starting point"],
      ]
    : [
        [
          "Private Limited (Ltd)",
          "محدودة برأس المال",
          "معظم العرب غير المقيمين",
          "الخيار الافتراضي — راجع /company-types",
        ],
        [
          "Sole Trader",
          "شخصية غير محدودة",
          "نشاط محلي صغير داخل UK",
          "غير عملي لمعظم غير المقيمين",
        ],
        ["LLP", "شراكة محدودة", "شركاء مهنيون", "هيكل أثقل إدارياً"],
        ["PLC", "عامة / أسهم قابلة للتداول", "شركات كبيرة", "ليست نقطة البداية"],
      ];
  const note = isEn
    ? 'Details on <a href="/en/company-types">company types</a> · start at <a href="/en/uk-company-formation">UK Ltd registration</a> or <a href="/en/order">order</a>.'
    : 'للتفاصيل اقرأ <a href="/company-types">أنواع الشركات</a> · للبدء راجع <a href="/uk-company-formation">خطوات تسجيل Ltd</a> أو <a href="/order">طلب التأسيس</a>.';

  return compareTableHtml(
    isEn ? "UK company types" : "أنواع الشركات في بريطانيا",
    head,
    rows,
    note,
    0,
    0,
  );
}

export function europeFormationCompareTableHtml(): string {
  const head = ["الخيار", "التكلفة التقريبية للبدء", "Stripe/بنوك", "مناسب للعرب؟"];
  const rows: Array<[string, string, string, string]> = [
    [
      "شركة في بريطانيا عبر Eteform",
      "من £450 + £100 حكومي (2026)",
      "مسار شائع لـ Wise ثم Stripe",
      "نعم — دعم عربي وACSP",
    ],
    ["Ireland Ltd", "أعلى رسوم+محاسبة عادة", "ممكن لكن أغلى تشغيلياً", "أقل شيوعاً للمبتدئ"],
    ["Estonia e-Residency", "رسوم دولة+خدمة", "بوابات مختلفة", "مناسب رقمياً لكن ليس دائماً لـ Stripe"],
    ["تأسيس ذاتي Companies House", "الرسم الحكومي فقط", "بدون دعم", "صعب لغير المقيم بعد ECCTA"],
  ];
  return `<div class="table-scroll eteform-compare-wrap" role="region" aria-label="أرخص تأسيس شركة في أوروبا">
<table class="eteform-compare-table">
<thead><tr>${head
    .map(
      (h, i) =>
        `<th scope="col"${i === 0 ? ' class="is-eteform"' : ""}>${escapeHtml(h)}</th>`,
    )
    .join("")}</tr></thead>
<tbody>
${rows
  .map(
    (r, idx) =>
      `<tr${idx === 0 ? ' class="is-highlight"' : ""}>${r
        .map((c, i) =>
          i === 0
            ? `<th scope="row"${idx === 0 ? ' class="is-eteform"' : ""}>${escapeHtml(c)}</th>`
            : `<td${idx === 0 ? ' class="is-eteform"' : ""}>${escapeHtml(c)}</td>`,
        )
        .join("")}</tr>`,
  )
  .join("\n")}
</tbody>
</table>
<p class="eteform-compare-note">احسب السنة الأولى كاملة عبر <a href="/uk-company-formation-cost">تكلفة التأسيس</a>، وقارن أيضاً <a href="/guide/uk-ltd-vs-ireland-estonia">UK مقابل Ireland/Estonia</a>.</p>
</div>`;
}
