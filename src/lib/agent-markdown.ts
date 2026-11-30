/**
 * Agent-facing Markdown for Accept: text/markdown negotiation
 * (Cloudflare Agent Readiness / Markdown for Agents).
 */

const ORIGIN = "https://eteform.com";

function estimateTokens(text: string): number {
  // Rough GPT-style estimate; good enough for x-markdown-tokens.
  return Math.max(1, Math.round(text.length / 4));
}

/** True when the client prefers text/markdown over text/html. */
export function prefersMarkdownAccept(accept: string | null | undefined): boolean {
  if (!accept) return false;
  const a = accept.toLowerCase();
  if (!a.includes("text/markdown")) return false;
  if (!a.includes("text/html")) return true;

  const qFor = (type: string): number => {
    const re = new RegExp(
      `${type.replace("/", "\\/")}\\s*(?:;\\s*q\\s*=\\s*([0-9.]+))?`,
      "i",
    );
    const m = a.match(re);
    if (!m) return -1;
    return m[1] != null ? Number(m[1]) : 1;
  };
  return qFor("text/markdown") >= qFor("text/html");
}

export function buildAgentMarkdown(pathname: string, locale: "ar" | "en"): {
  body: string;
  tokens: number;
} {
  const bare = pathname.replace(/^\/en(?=\/|$)/, "") || "/";
  const isEn = locale === "en" || pathname === "/en" || pathname.startsWith("/en/");

  const body =
    bare === "/"
      ? homepageMarkdown(isEn)
      : pageStubMarkdown(bare, isEn);

  return { body, tokens: estimateTokens(body) };
}

function homepageMarkdown(isEn: boolean): string {
  if (isEn) {
    return `---
title: ETEFORM — UK Ltd for non-residents
description: Remote UK Limited company registration with ACSP identity verification. Packages from £450 plus identity check and Companies House fees.
---

# ETEFORM

ETEFORM (Eteform.com Ltd) helps non-resident founders register a UK Limited company remotely, with ACSP identity verification and filing at Companies House.

## Start here

- [Order / packages](${ORIGIN}/en/order)
- [Compare packages](${ORIGIN}/en/packages)
- [Companies House filing steps](${ORIGIN}/en/uk-company-formation)
- [UK Ltd for Arabs](${ORIGIN}/en/uk-ltd-for-arabs)
- [About / trust](${ORIGIN}/en/about)
- [ACSP](${ORIGIN}/en/acsp)

## Other jurisdictions

- [UAE company formation](${ORIGIN}/en/uae-company-formation)
- [Saudi company formation](${ORIGIN}/en/saudi-company-formation)
- [US company formation](${ORIGIN}/en/us-company-formation)

## Agent discovery

- [llms.txt](${ORIGIN}/llms.txt) — curated citation map
- [llms-full.txt](${ORIGIN}/llms-full.txt) — full public URL inventory
- [robots.txt](${ORIGIN}/robots.txt)
- [sitemap.xml](${ORIGIN}/sitemap.xml)
- [API catalog](${ORIGIN}/.well-known/api-catalog)

## Facts

- Legal name: Eteform.com Ltd
- Companies House: 09613257
- VAT: GB389288918
- Service packages from £450 + £30 identity verification; Companies House fee separate (~£100)
- Typical filing window after a complete file: 24–48 UK business hours (not a guarantee)

## Contact

- https://eteform.com/en/contact
- WhatsApp: https://wa.me/447418316616
`;
  }

  return `---
title: إيتيفورم — شركة Ltd لغير المقيمين
description: تسجيل شركة Limited بريطانية عن بُعد مع تحقق هوية ACSP. باقات من £450 بالإضافة لتحقق الهوية ورسوم Companies House.
---

# إيتيفورم (ETEFORM)

إيتيفورم (Eteform.com Ltd) تساعد المؤسسين غير المقيمين على تسجيل شركة Limited بريطانية عن بُعد، مع تحقق هوية ACSP وتقديم الملف لدى Companies House.

## ابدأ من هنا

- [الطلب / الباقات](${ORIGIN}/order)
- [مقارنة الباقات](${ORIGIN}/packages)
- [خطوات التسجيل لدى Companies House](${ORIGIN}/uk-company-formation)
- [UK Ltd للعرب](${ORIGIN}/uk-ltd-for-arabs)
- [من نحن](${ORIGIN}/about)
- [ما هو ACSP](${ORIGIN}/acsp)

## دول أخرى

- [تأسيس شركة في الإمارات](${ORIGIN}/uae-company-formation)
- [تأسيس شركة في السعودية](${ORIGIN}/saudi-company-formation)
- [تأسيس شركة في أمريكا](${ORIGIN}/us-company-formation)

## اكتشاف للوكلاء (AI agents)

- [llms.txt](${ORIGIN}/llms.txt)
- [llms-full.txt](${ORIGIN}/llms-full.txt)
- [robots.txt](${ORIGIN}/robots.txt)
- [sitemap.xml](${ORIGIN}/sitemap.xml)
- [API catalog](${ORIGIN}/.well-known/api-catalog)

## حقائق

- الاسم القانوني: Eteform.com Ltd
- رقم Companies House: 09613257
- ضريبة القيمة المضافة: GB389288918
- باقات الخدمة من £450 + £30 تحقق هوية؛ رسوم Companies House منفصلة (~£100)
- نافذة التقديم المعتادة بعد اكتمال الملف: 24–48 ساعة عمل بريطانية (ليست ضماناً)

## تواصل

- https://eteform.com/contact
- واتساب: https://wa.me/447418316616
`;
}

function pageStubMarkdown(barePath: string, isEn: boolean): string {
  const path = barePath.startsWith("/") ? barePath : `/${barePath}`;
  const href = isEn && path !== "/" ? `${ORIGIN}/en${path === "/" ? "" : path}` : `${ORIGIN}${path}`;
  const title = path.replace(/^\//, "") || "home";
  return `---
title: ${title} — ETEFORM
---

# ${title}

- Canonical page: ${href}
- Site map for agents: [${ORIGIN}/llms.txt](${ORIGIN}/llms.txt)
- Full URL list: [${ORIGIN}/llms-full.txt](${ORIGIN}/llms-full.txt)

Request this URL with \`Accept: text/markdown\` for a compact agent-readable summary. Prefer llms.txt for citation priority.
`;
}

/** RFC 8288 Link values for agent discovery on HTML responses. */
export const AGENT_DISCOVERY_LINK_HEADER = [
  `</.well-known/api-catalog>; rel="api-catalog"`,
  `</llms.txt>; rel="describedby"; type="text/plain"`,
  `</llms-full.txt>; rel="alternate"; type="text/plain"; title="llms-full"`,
  `</robots.txt>; rel="describedby"; type="text/plain"`,
  `</sitemap.xml>; rel="describedby"; type="application/xml"`,
].join(", ");

export const CONTENT_SIGNAL_HEADER =
  "ai-train=yes, search=yes, ai-input=yes";
