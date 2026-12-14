/**
 * Full-site knowledge for the public website chatbot.
 * Aggregates UK packages (DB), homepage sections, country GEO pages,
 * extra guides, service routes, and curated FAQs.
 */
import type { ContentSection } from "@/components/site/content-page";
import { getHomeContent } from "@/lib/content";
import { countries, getCountry } from "@/lib/countries";
import { getFaqDatabase } from "@/lib/faq-data/localize";
import { getHomeCountrySections } from "@/lib/home-country-services";
import { htmlToPlainText } from "@/lib/html-helpers";
import { getExtraPages } from "@/lib/pages";
import { getServiceDetail, serviceSlugs } from "@/lib/services-detail";
import { siteConfig } from "@/lib/site";
import { getWhatsAppKnowledge } from "@/server/services/whatsapp-knowledge";

type Locale = "ar" | "en";

type Cached = { text: string; builtAt: number };
const cache: Partial<Record<Locale, Cached>> = {};
const TTL_MS = 10 * 60 * 1000;

function trim(text: string, max = 280): string {
  const plain = htmlToPlainText(text).replace(/\s+/g, " ").trim();
  return plain.length <= max ? plain : `${plain.slice(0, max - 1)}…`;
}

function compactSections(sections: ContentSection[], perSection = 220): string {
  return sections
    .slice(0, 6)
    .map((s) => {
      const bullets = s.bullets?.slice(0, 4).join("; ");
      const body = trim(s.body ?? "", perSection);
      return bullets ? `- ${s.title}: ${body} (${bullets})` : `- ${s.title}: ${body}`;
    })
    .join("\n");
}

function buildJurisdictions(locale: Locale): string {
  const isEn = locale === "en";
  const sections = getHomeCountrySections(locale);
  const lines = sections.map((sec) => {
    const services = sec.services
      .map((s) => {
        const price =
          s.priceUsd == null
            ? isEn
              ? "on request"
              : "حسب الطلب"
            : isEn
              ? `from $${s.priceUsd}`
              : `من $${s.priceUsd}`;
        return `  • ${s.title} (${price}) — ${trim(s.body, 140)} → https://eteform.com${s.href}`;
      })
      .join("\n");
    return [
      `## ${sec.title} (${sec.kicker})`,
      trim(sec.lead, 240),
      sec.note ? trim(sec.note, 160) : "",
      `Main CTA: https://eteform.com${sec.ctaHref}`,
      services,
    ]
      .filter(Boolean)
      .join("\n");
  });
  return lines.join("\n\n");
}

function buildExtraPages(locale: Locale): string {
  const isEn = locale === "en";
  const pages = getExtraPages(locale) as Record<
    string,
    { h1: string; lead: string; price: string; sections: ContentSection[] }
  >;
  const lines = Object.entries(pages).map(([slug, page]) => {
    return [
      `## /${slug}`,
      `${page.h1} — ${trim(page.lead, 200)} (${page.price})`,
      compactSections(page.sections, 180),
      `URL: https://eteform.com/${slug}`,
    ].join("\n");
  });
  return `${isEn ? "# Extra guides & comparisons" : "# أدلة ومقارنات إضافية"}\n${lines.join("\n\n")}`;
}

function buildCountryPages(locale: Locale): string {
  const isEn = locale === "en";
  const lines = countries.map((c) => {
    const localized = getCountry(c.slug, locale);
    if (!localized) return "";
    const firstSection = localized.sections[0];
    return `- /${c.slug} (${localized.name}): ${trim(localized.lead, 180)}${firstSection ? ` — ${trim(firstSection.body ?? "", 120)}` : ""} → https://eteform.com/${c.slug}`;
  });
  return `${isEn ? "# Country pages (UK formation from your country)" : "# صفحات الدول (تأسيس UK من بلدك)"}\n${lines.filter(Boolean).join("\n")}`;
}

function buildServiceIndex(locale: Locale): string {
  const isEn = locale === "en";
  const lines = serviceSlugs.slice(0, 35).map((slug) => {
    const detail = getServiceDetail(slug, locale);
    if (!detail) return "";
    return `- /service/${slug}: ${detail.title} — ${detail.price} — ${trim(detail.lead, 140)}`;
  });
  return `${isEn ? "# UK service pages (sample)" : "# صفحات خدمات UK (عينة)"}\n${lines.filter(Boolean).join("\n")}`;
}

function buildKeyRoutes(locale: Locale): string {
  const isEn = locale === "en";
  const home = getHomeContent(locale);
  const routes = [
    ["/", isEn ? "Home" : "الرئيسية"],
    ["/packages", isEn ? "UK packages comparison" : "مقارنة باقات UK"],
    ["/order", isEn ? "UK order checkout" : "طلب تأسيس UK"],
    ["/uk-company-formation", isEn ? "UK formation guide" : "دليل تأسيس UK"],
    ["/uk-company-formation-cost", isEn ? "Year-1 UK costs" : "تكلفة السنة الأولى UK"],
    ["/uk-ltd-for-arabs", isEn ? "Pan-Arab UK hub" : "مركز UK للعرب"],
    ["/services/uk", isEn ? "Post-formation UK services" : "خدمات ما بعد التأسيس UK"],
    ["/faq", isEn ? "FAQ hub" : "الأسئلة الشائعة"],
    ["/guide", isEn ? "Guides library" : "مكتبة الأدلة"],
    ["/contact", isEn ? "Contact" : "تواصل"],
    ["/about", isEn ? "About Eteform" : "من نحن"],
    ["/acsp", isEn ? "ACSP identity verification" : "ACSP وتحقق الهوية"],
    ["/verify-identity", isEn ? "Verify Eteform on Companies House" : "تحقق من Eteform"],
    ["/calculator", isEn ? "Cost calculator" : "حاسبة التكلفة"],
    ["/packages", isEn ? "Packages & pricing" : "الباقات والأسعار"],
    ["/glossary", isEn ? "Glossary" : "المصطلحات"],
    ["/store", isEn ? "Service store" : "متجر الخدمات"],
  ] as const;

  const routeLines = routes.map(([path, label]) => `- ${label}: https://eteform.com${path}`).join("\n");

  return [
    isEn ? "# Site scope & key URLs" : "# نطاق الموقع وروابط مهمة",
    trim(home.directAnswer || home.lead, 300),
    trim(home.introLead, 220),
    routeLines,
    isEn
      ? "Eteform covers: UK Ltd/LLP formation, country-specific UK pages for Arab markets, packages, guides, glossary, and UK post-formation compliance. US company formation is not offered on the public site."
      : "Eteform يغطي: تأسيس UK Ltd/LLP، صفحات الدول لـ UK للعرب، الباقات، الأدلة، المصطلحات، وامتثال بريطانيا بعد التأسيس. تأسيس الشركات الأمريكية غير معروض على الموقع العام.",
  ].join("\n");
}

function buildExtendedFaqs(locale: Locale): string {
  const isEn = locale === "en";
  const faqs = getFaqDatabase(locale)
    .filter((f) => f.priority === "high" || f.priority === "medium")
    .slice(0, 48)
    .map((f) =>
      isEn
        ? `Q: ${f.question}\nA: ${trim(f.answer, 300)}`
        : `س: ${f.question}\nج: ${trim(f.answer, 300)}`,
    );
  return `${isEn ? "# Extended FAQ (approved)" : "# أسئلة شائعة موسّعة (معتمدة)"}\n${faqs.join("\n\n")}`;
}

function buildCompanyFacts(locale: Locale): string {
  const isEn = locale === "en";
  return isEn
    ? [
        "# Eteform identity",
        `- ${siteConfig.legalName} — ACSP with Companies House since 2015.`,
        `- Companies House no. 09613257 — VAT GB389288918.`,
        `- Registered office: 5th Floor, 167-169 Great Portland Street, London, W1W 5PF.`,
        `- Email: ${siteConfig.contactEmail} — WhatsApp: +${siteConfig.whatsappPhone}.`,
        "- UK service fees from £450 GBP; Companies House fee £100 separate unless an activity package says all-in.",
        "- Public offer is UK only. Do not quote US LLC/Corp, Cyprus, or Lithuania formation.",
        "- Never invent prices. Link to the correct page when the visitor asks about a specific country or service.",
      ].join("\n")
    : [
        "# هوية Eteform",
        `- ${siteConfig.legalName} — وكيل ACSP لدى Companies House منذ 2015.`,
        `- رقم الشركة 09613257 — VAT GB389288918.`,
        `- العنوان: 5th Floor, 167-169 Great Portland Street, London, W1W 5PF.`,
        `- البريد: ${siteConfig.contactEmail} — واتساب: +${siteConfig.whatsappPhone}.`,
        "- أتعاب UK من £450؛ + تحقق الهوية: £30 للشخص قياسي أو £60 للشخص مستعجل (منفصل عن سعر الباقة) و£100 Companies House منفصلان إلا في باقات الأنشطة الشاملة.",
        "- العرض العام بريطانيا فقط. لا تعرض تأسيس LLC/Corp أمريكي ولا قبرص ولا ليتوانيا.",
        "- لا تخترع أسعاراً. أرسل رابط الصفحة المناسبة عند السؤال عن دولة أو خدمة محددة.",
      ].join("\n");
}

async function build(locale: Locale): Promise<string> {
  const base = await getWhatsAppKnowledge(locale);
  const parts = [
    buildCompanyFacts(locale),
    buildKeyRoutes(locale),
    buildJurisdictions(locale),
    buildExtraPages(locale),
    buildCountryPages(locale),
    buildServiceIndex(locale),
    buildExtendedFaqs(locale),
    locale === "en" ? "# UK packages & DB services (base catalog)" : "# باقات UK وخدمات DB (أساس)",
    base,
  ];
  return parts.join("\n\n");
}

export async function getSiteChatKnowledge(locale: Locale = "ar"): Promise<string> {
  const cached = cache[locale];
  if (cached && Date.now() - cached.builtAt < TTL_MS) return cached.text;
  const text = await build(locale);
  cache[locale] = { text, builtAt: Date.now() };
  return text;
}

export function invalidateSiteChatKnowledge() {
  for (const key of Object.keys(cache)) delete cache[key as Locale];
}
