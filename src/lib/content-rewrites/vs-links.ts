/**
 * SEO deep-audit fix package, item 3 (12 Nov 2026): the /eteform-vs-* comparison
 * pages are removed (301 → /uk-company-formation). Guide copy that only points
 * readers to them loses that sentence; any other leftover link is unwrapped to
 * plain text. Runs at render time so the WordPress DB stays untouched.
 */
const VS_ANCHOR = /<a\b[^>]*href=["'][^"']*eteform-vs-[^"']*["'][^>]*>[\s\S]*?<\/a>/i;
const VS_ANCHOR_G = /<a\b[^>]*href=["'][^"']*eteform-vs-[^"']*["'][^>]*>([\s\S]*?)<\/a>/gi;
const BLOCK = /<(p|li)(\s[^>]*)?>([\s\S]*?)<\/\1>/gi;
const CONNECTOR = /^\s*،?\s*(أو\s+|و(?=[لا])|كما\s+)/;

function dropVsSentences(inner: string): string {
  let out = inner;
  for (let guard = 0; guard < 6; guard++) {
    const m = VS_ANCHOR.exec(out);
    if (!m) break;
    const at = m.index;
    const lastDot = out.lastIndexOf(".", at - 1);
    const br = out.lastIndexOf("<br", at - 1);
    const brEnd = br >= 0 ? out.indexOf(">", br) + 1 : 0;
    const start = Math.max(lastDot + 1, brEnd, 0);
    const before = out.slice(0, start);
    let rest = out.slice(at + m[0].length);
    if (CONNECTOR.test(rest)) {
      rest = rest.replace(CONNECTOR, "");
    } else if (/^\s*\./.test(rest)) {
      rest = rest.replace(/^\s*\.\s*/, "");
    } else {
      const dot = rest.indexOf(".");
      rest = dot >= 0 ? rest.slice(dot + 1).replace(/^\s+/, "") : "";
    }
    out = (before.trim() ? before.replace(/\s*$/, " ") : before) + rest;
  }
  return out;
}

export function removeVsComparisonLinks(s: string): string {
  if (!s || !s.includes("eteform-vs-")) return s;
  let out = s.split(
    'راجع <a href="/eteform-vs-arab-agents">مقارنة الوكلاء العرب</a>، ثم اختر من',
  ).join("اختر من");
  out = out.replace(BLOCK, (whole, tag: string, attrs: string | undefined, inner: string) => {
    if (!VS_ANCHOR.test(inner)) return whole;
    const next = dropVsSentences(inner).replace(/\s+$/, "");
    const text = next.replace(/<[^>]+>/g, "").replace(/[\s:–-]+/g, "");
    if (!text) return "";
    return `<${tag}${attrs || ""}>${next}</${tag}>`;
  });
  out = out.replace(/<ul>\s*<\/ul>/g, "");
  out = out.replace(VS_ANCHOR_G, "$1");
  return out;
}
