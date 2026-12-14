/**
 * Samy 19 Nov 2026 (Wise/Revolut/Payoneer: «شيلهم من كل الصفحات»).
 * Render-time removal for copy outside the repo (WordPress guides, Activity /
 * CatalogCountry rows) and a safety net for repo copy. No claim about
 * WorldFirst is invented: a provider name is only swapped for WorldFirst where
 * the sentence just points to "where to open the business account"; inside
 * lists with other items the provider is simply dropped.
 * Remove this rewriter's line in ./index.ts to revert.
 */
const P = String.raw`(?:Wise(?:\s+Business)?|Revolut(?:\s+Business)?|Payoneer)`;
// separators between two provider names
const SEP = String.raw`(?:\s*[,،/]\s*(?:(?:and|or|أو|و)\s*)?|\s+(?:and|or|أو)\s+|\s+و\s*|\s*و(?=W|R|P))`;
const GROUP = new RegExp(String.raw`(?<![A-Za-z])${P}(?:${SEP}${P})*(?![A-Za-z])`, "g");
const ONLY_PROVIDERS = new RegExp(String.raw`^${P}(?:${SEP}${P})*$`);

/** exact, reviewed sentence-level replacements (checked first) */
const EXACT: Array<[string, string]> = [
  ["Business account guidance (Wise Business or Revolut Business or similar, subject to eligibility)", "Business account guidance (WorldFirst, subject to eligibility)"],
  ["Guidance to open a business account (Wise Business or Revolut — subject to eligibility)", "Guidance to open a business account (WorldFirst — subject to eligibility)"],
  ["Stripe و Payoneer/Wise باسم الشركة حسب الأهلية", "Stripe باسم الشركة حسب الأهلية"],
  ["Receive payments in the company name via Wise Business and Stripe where the platform allows", "Receive payments in the company name via Stripe where the platform allows"],
  ["Stripe and Wise paths usually start with a Ltd", "Stripe usually starts with a Ltd"],
  ["digital paths such as Wise/Revolut under each provider’s rules, ", ""],
  ["أو مسارات رقمية مثل Wise/Revolut حسب شروط كل جهة، ", ""],
  ["Stripe والبنوك وWise وRevolut يراجعون", "Stripe والبنوك يراجعون"],
  ["Stripe, banks, Wise, and Revolut each run", "Stripe and banks each run"],
  ["(Wise، Revolut، سترايب)", "(WorldFirst، سترايب)"],
  ["(Wise, Revolut, Stripe)", "(WorldFirst, Stripe)"],
  ["Wise Business و Stripe نادراً ما يطلبان", "Stripe نادراً ما يطلب"],
  ["Wise and Stripe rarely request", "Stripe rarely requests"],
  ["Stripe, Amazon, Wise, and British digital accounts", "Stripe, Amazon, and British digital accounts"],
  ["I opened Wise but have not used it — am I still dormant?", "I opened a business account but have not used it — am I still dormant?"],
  ["فتحت Wise ولم أستخدمه — هل ما زلت خاملًا؟", "فتحت حساباً تجارياً ولم أستخدمه — هل ما زلت خاملًا؟"],
  ["Do Stripe and Wise accept LLPs?", "Does Stripe accept LLPs?"],
  ["هل Wise Business وسترايب يقبلان LLP؟", "هل سترايب يقبل LLP؟"],
  ["لا. نرشدك لـ Wise Business أو Revolut أو مسارات أخرى مناسبة", "لا. نرشدك لـ WorldFirst أو مسارات أخرى مناسبة"],
  ["وحساب Business (Wise Business أو Revolut Business) يدعم", "وحساب Business (WorldFirst) يدعم"],
  ["Stripe يقبل عادة حسابات Wise Business أو Payoneer المرتبطة بتفاصيل بنكية افتراضية بريطانية (IBAN بريطاني) دون الحاجة لحساب بنك تقليدي كامل — ", "Stripe يحتاج حساباً بنكياً باسم الشركة — "],
  ["(Mercury, Wise)", "(Mercury)"],
  ["(Wise Business أو Revolut — حسب أهليتك)", "(WorldFirst — حسب أهليتك)"],
  ["(Wise أو Revolut — حسب أهليتك)", "(WorldFirst — حسب أهليتك)"],
  ["(Wise أو Revolut أو مسار آخر)", "(WorldFirst أو مسار آخر)"],
  ["(Wise أو Revolut حسب أهليتك)", "(WorldFirst حسب أهليتك)"],
  ["المملكة المتحدة: Wise Business، Revolut Business، Starling", "المملكة المتحدة: Starling"],
  ["مسار Wise Business و Stripe،", "مسار Stripe،"],
  ["Stripe، Wise، Revolut Business، وجميع البنوك", "Stripe وجميع البنوك"],
  ["Banks (Wise / Revolut):", "Banks:"],
];

/** Guides whose whole topic is these providers: left as is (needs an editorial decision). */
export const NO_WISE_SKIPPED_TOPIC_SLUGS = [
  "open-wise-revolut-business-uk-guide-2026",
  "wise-vs-revolut-for-uk-business-2026",
];

function rewriteSegment(seg: string): string {
  return seg.replace(GROUP, (m: string, offset: number, whole: string) => {
    const before = whole.slice(0, offset);
    const after = whole.slice(offset + m.length);
    // 1) inside a list: "X، Wise، Y" / "X, Wise and Y" / "(Wise, Stripe, Shopify)"
    const prevSep = before.match(/(\s*[,،]\s*(?:and\s+|or\s+|و|أو\s+)?|\s+(?:and|or|أو)\s+|\s+و)$/);
    const nextSep = after.match(/^(\s*[,،]\s*)(?=[^\s,،])/);
    // only a whole list item: next char must close the item (separator, bracket, end, punctuation)
    if (!/^(?:\s*[,،)\]»"؛;.:]|\s*$|\s+(?:and|or|و|أو)\s)/.test(after)) return m;
    if (prevSep && /[^\s(،,]\S*\s*$/.test(before.slice(0, before.length - prevSep[0].length)) && !/[.:؟!]\s*$/.test(before.slice(0, before.length - prevSep[0].length))) {
      return "\u0000" + prevSep[0].length; // marker: drop previous separator + group
    }
    if (nextSep && (/[(\[«"]\s*$/.test(before) || /(?:^|[,،]\s*)$/.test(before) === false)) {
      // group at list start followed by ", other" → drop group + separator
      if (/[(\[«"]\s*$/.test(before)) return "\u0001" + nextSep[0].length;
    }
    // anything else (standalone mention) is left for an editorial rewrite — no WorldFirst claim is invented
    return m;
  });
}

function applyMarkers(s: string): string {
  // \u0000N: delete N chars before the marker; \u0001N: delete N chars after it
  let out = s;
  out = out.replace(/([\s\S]*?)\u0000(\d+)/g, (_m, pre: string, n: string) => pre.slice(0, pre.length - Number(n)));
  out = out.replace(/\u0001(\d+)([\s\S]*)/g, (_m, n: string, rest: string) => rest.slice(Number(n)));
  return out;
}

export function removeWiseRevolut(s: string): string {
  if (!s || !/Wise|Revolut|Payoneer/.test(s)) return s;
  if (NO_WISE_SKIPPED_TOPIC_SLUGS.some((slug) => s.includes(`data-topic-skip="${slug}"`))) return s;
  let out = s;
  for (const [a, b] of EXACT) if (out.includes(a)) out = out.split(a).join(b);
  // operate on text between tags only (never inside attributes / hrefs)
  out = out
    .split(/(<[^>]*>)/)
    .map((part) => (part.startsWith("<") ? part : applyMarkers(rewriteSegment(part))))
    .join("");
  return out.replace(/WorldFirst(?:\s*(?:,|،|\/|or|and|أو|و)\s*WorldFirst)+/g, "WorldFirst");
}
