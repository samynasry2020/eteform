/**
 * 19 Nov 2026 — Content Writer batches 1–3 (GM approved «نزّل») + country ID-check breakdown.
 * Applied to the FINAL guide post (after content-final ops and applyContentRewrites), so every
 * old string below is exactly what the live page rendered on 19 Nov 2026. Wording only.
 * Remove the call in wordpress.ts (and this file) to revert.
 */
import type { GuidePost } from "@/lib/guide-types";

type Pair = [string | RegExp, string];

const IDV_AR = "تحقق الهوية (تحقق مدير واحد بجواز ذي شريحة مشمول في الباقة؛ £30 لكل شخص إضافي، و£120 للجواز بلا شريحة)";

const POST_CONTENT: Record<string, Pair[]> = {
  "en:how-to-file-cs01-guide-2026": [
    [
      "In this guide from <strong>Eteform.com</strong>, we explain what the CS01 is and how to file it correctly.",
      "What is a confirmation statement? It is the annual CS01 filing that confirms the company details Companies House holds. This guide explains how to file it.",
    ],
    [
      "<h2>What is the Confirmation Statement?</h2>",
      "<h2>What is a confirmation statement?</h2>",
    ],
  ],
  // batch 1 C2 [16] (CONTENT-FINAL delete; the 12 Nov op text no longer matched after the Founder price rewrite)
  "uk-dissolution-vs-liquidation-2026": [
    [/<p>مقارنة مع خدمات المنافسين العرب<br\s*\/?>بينما تركز منصات مثل Eteform[\s\S]*?<\/p>\s*/, ""],
  ],
  // batch 2 item 2
  "uk-holding-company-guide-for-arabs-2026": [
    [
      "من £450 خدمة (+ £100 Companies House + £30 تحقق هوية) مقابل تكرار الرسوم لكل شركة منفصلة.",
      "من £450 خدمة، مع تحقق هوية مدير واحد مشمول في الباقة (£30 لكل شخص إضافي، و£120 للجواز بلا شريحة)، ورسم Companies House £100 منفصل، مقابل تكرار الرسوم لكل شركة منفصلة.",
    ],
  ],
  // batch 1 (CONTENT-FINAL 607) + batch 2 item 3 + batch 3 item 2
  "british-certificate-of-origin-2026": [
    [
      "تقدم Eteform خدمات توثيق وترجمة معتمدة لهذه الشهادة بأسعار شفافة تبدأ من £450 (باقة Essential) بالإضافة إلى رسوم حكومية تبلغ حوالي £100، مقابل سرعة الإنجاز والامتثال الكامل مع متطلبات HMRC وشركات الشحن.",
      "تقدم Eteform خدمة استخراج شهادة منشأ لشحناتك من بريطانيا. سعر الخدمة £129 شاملاً رسم الغرفة التجارية.",
    ],
    [
      "إذا لم تكن قد أسست شركتك بعد، ننصح باختيار باقة التأسيس من Eteform التي تبدأ من £450 والتي تشمل كل شيء (تسجيل، عنوان، مدير، ومستندات).",
      "إذا لم تكن قد أسست شركتك بعد، يمكنك البدء بباقة التأسيس من Eteform. تبدأ الباقات من £450 وتشمل عنواناً مسجلاً في لندن. رسم Companies House £100 والتحقق من الهوية يظهران في بنود منفصلة قبل الدفع.",
    ],
    ["يتم إرسال الطلب إلكترونياً (مع خيار السرعة الفورية).", "يتم إرسال الطلب إلكترونياً."],
    ["تصلك نسخة رقمية خلال 24 ساعة، ونسخة ورقية معتمدة بالبريد.", "تصلك الشهادة بعد إصدارها."],
    [
      /<h3>أمثلة من دول عربية:<\/h3>\s*<ul><li><strong>عميل من السعودية<\/strong>[\s\S]*?<\/ul>/,
      '<p>تجد تفاصيل الخدمة وسعرها في <a href="/service/certificate-of-origin">صفحة شهادة المنشأ</a>.</p>',
    ],
    // duplicate note: keep the first, drop the second with its empty wrapper
    [
      /(<p class="eteform-compare-note">اختر من <a href="\/packages">الباقات<\/a>[\s\S]*?<\/p>)\s*<p>\s*<p class="eteform-compare-note">اختر من <a href="\/packages">الباقات<\/a>[\s\S]*?<\/p>\s*<\/p>/,
      "$1",
    ],
  ],
};

/** FAQ edits (visible FAQ + FAQPage JSON-LD both read post.faqs). */
const POST_FAQ: Record<string, { del?: string[]; q?: Pair[]; a?: Pair[] }> = {
  "british-certificate-of-origin-2026": {
    del: ["كم يستغرق إصدار الشهادة عبر Eteform؟", "ماذا يحدث إذا رفضت غرفة التجارة طلبي؟"],
    q: [["هل السعر يشمل رسوم الحكومة؟", "هل سعر شهادة المنشأ يشمل رسم الغرفة التجارية؟"]],
    a: [[
      "لا، أسعار Eteform لا تشمل رسوم الحكومة (حوالي £100) التي تُدفع مباشرة لغرفة التجارة. نحن نضمن الشفافية الكاملة.",
      "نعم. سعر شهادة المنشأ £129 شاملاً رسم الغرفة التجارية.",
    ]],
  },
};

/** Country / one-founder breakdown fix: old "£30 ID check added" wording in guide copy and excerpts. */
const ALL_GUIDES: Pair[] = [
  ["+ £30 تحقق هوية + £100", `+ ${IDV_AR} + £100`],
  ["من £450 + £30 + £100 (حسب الباقة)", `من £450 + ${IDV_AR} + £100 (حسب الباقة)`],
  ["، و£30 تحقق هوية، ورسوم Companies House £100 منفصلة", `، و${IDV_AR}، ورسوم Companies House £100 منفصلة`],
  ["مع £30 تحقق هوية و£100", `مع ${IDV_AR} و£100`],
  ["مع £30 تحقق هوية منفصل و£100", `مع ${IDV_AR} و£100`],
  // country page copy from the DB (e.g. /en/india)
  ["Identity verification is £30 for each person who must verify.", "Identity verification: one director with a chip passport included in the package; £30 per additional person, £120 without a chip."],
];

function sub(s: string, pairs: Pair[]): string {
  let out = s;
  for (const [o, n] of pairs) out = typeof o === "string" ? out.split(o).join(n) : out.replace(o, n);
  return out;
}

export function rewriteCw20261119(s: string): string;
export function rewriteCw20261119(s: string | null | undefined): string | null | undefined;
export function rewriteCw20261119(s: string | null | undefined) {
  if (!s || !s.includes("£30")) return s;
  return sub(s, ALL_GUIDES);
}

export function applyCw20261119ToPost(post: GuidePost): GuidePost {
  const key = post.locale === "en" ? `en:${post.slug}` : post.slug;
  let content = rewriteCw20261119(post.content || "") as string;
  const excerpt = rewriteCw20261119(post.excerpt || "") as string;
  const c = POST_CONTENT[key];
  if (c) content = sub(content, c);
  let faqs = post.faqs?.map((f) => ({ ...f, question: rewriteCw20261119(f.question) as string, answer: rewriteCw20261119(f.answer) as string }));
  const fq = POST_FAQ[key];
  if (fq && faqs) {
    const del = new Set(fq.del ?? []);
    faqs = faqs
      .filter((f) => !del.has(f.question.trim()))
      .map((f) => ({ ...f, question: sub(f.question, fq.q ?? []), answer: sub(f.answer, fq.a ?? []) }));
  }
  return { ...post, content, excerpt, faqs };
}
