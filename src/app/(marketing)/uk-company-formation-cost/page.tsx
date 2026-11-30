import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  JsonLdScript,
  breadcrumbJsonLd,
  faqJsonLd,
  howToJsonLd,
} from "@/components/seo/json-ld";
import {
  ContentCta,
  ContentHero,
  ContentSections,
  PageFaqs,
  type ContentSection,
} from "@/components/site/content-page";
import { getRequestLocale, withLocalePrefix } from "@/lib/i18n";
import { pageSocialMeta } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { applyCrawl8Meta } from "@/lib/seo-crawl8-2026-11-19";

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

async function generateMetadataPreCrawl8({
  searchParams,
}: PageProps): Promise<Metadata> {
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  return {
    title: isEn
      ? "UK Ltd formation cost 2026 — £450 + £100 Companies House"
      : "تكلفة تأسيس شركة في بريطانيا 2026 — £450 + £100 Companies House",
    description: isEn
      ? "What you pay in year one: packages from £450 to £1,600 with one director's ID check included, Companies House £100 separate. No buried government fee. Compare tiers, then start."
      : "ما تدفعه في السنة الأولى: باقات من £450 إلى £1,600 مع تحقق هوية مدير واحد مشمول، و£100 Companies House منفصل. بدون دمج الرسم الحكومي. قارن المستويات ثم ابدأ.",
    keywords: isEn
      ? [
          "UK Ltd formation cost",
          "cost to form UK Ltd 2026",
          "Companies House filing fee",
          "UK Ltd packages from £450",
        ]
      : [
          "تكلفة تأسيس شركة في بريطانيا",
          "تكلفة تأسيس شركة بريطانية 2026",
          "أسعار تأسيس UK Ltd",
          "رسوم Companies House",
          "فتح شركة في بريطانيا كم تكلف",
        ],
    ...pageSocialMeta({
      title: isEn
        ? "UK Ltd formation cost 2026"
        : "تكلفة تأسيس شركة في بريطانيا 2026",
      description: isEn
        ? "What you really pay: packages from £450 + official government fees — no vague all-in marketing."
        : "ما تدفعه فعلاً: باقات من £450 + الرسوم الحكومية الرسمية — بدون سعر تسويقي غامض.",
      url: "/uk-company-formation-cost",
      locale,
      image: "/generated/pages/pricing.webp",
    }),
  };
}

const sectionsAr: ContentSection[] = [
  {
    title: "ماذا تدفع اليوم — وماذا لا يدخل في السعر؟",
    body: "سعر الباقة على الموقع هو أتعاب خدمة Eteform: إعداد الملف، وتقديم الطلب لدى Companies House.\n\nتحقق الهوية الإجباري (تحقق مدير واحد بجواز ذي شريحة مشمول في الباقة؛ £30 لكل شخص إضافي، و£120 للجواز بلا شريحة) ورسم التسجيل الحكومي (£100) يظهران كبندين منفصلين في الفاتورة قبل الدفع حتى تعرف الإجمالي دون مفاجآت. كل الباقات الأربع تشمل عنواناً مسجّلاً في لندن.",
  },
  {
    title: "أتعاب Eteform مقابل رسم Companies House",
    body: "أتعابنا تبدأ من £450 لباقة البداية (Starter). عند الدفع على باقة البداية: £450 باقة + £30 تحقق هوية لكل شخص إضافي (تحقق مدير واحد بجواز ذي شريحة مشمول؛ £120 للجواز بلا شريحة) + £100 Companies House.\n\nالباقات الأعلى: Founder £595، Business £850، Premium £1,600 — كلها بالجنيه، مع نفس بنود التحقق والرسم الحكومي المنفصلين.",
    bullets: [
      "Starter £450 — تأسيس + عنوان مسجّل بلندن",
      "Founder £595 — يضيف خصوصية عنوان المدير",
      "Business £850 — عنوان تجاري كامل مع فرز البريد",
      "Premium £1,600 — عنوان Plus + رد هاتفي بريطاني",
      "رسم Companies House £100 — يُحسب بالسعر الرسمي وقت التقديم",
    ],
  },
  {
    title: "ميزانية السنة الأولى بعد التأسيس",
    body: "التأسيس ليس آخر تكلفة. إذا بدأت نشاطاً تجارياً، قد تحتاج امتثالاً سنوياً ومحاسبة.\n\nالعنوان المسجّل مشمول في الباقة للسنة الأولى؛ راقب تجديد العنوان لاحقاً. للتقدير التفصيلي استخدم /calculator أو راجع /services/uk.",
    bullets: [
      "Confirmation Statement (CS01) — التزام سنوي على السجل",
      "تجديد العنوان المسجّل — بعد السنة الأولى إن استمررت معنا",
      "VAT أو Corporation Tax — فقط إذا نشاطك يتطلب ذلك",
      "محاسبة — عند بدء الفوترة أو استقبال مدفوعات",
    ],
  },
  {
    title: "هل بريطانيا أرخص من الإمارات أو أمريكا؟",
    body: "لغير المقيم الذي يريد كياناً رقمياً سريعاً دون رخصة إقامة، بريطانيا غالباً أوضح وأقل تكلفة أولية.\n\nالإمارات ترتفع كثيراً عند شمول التأشيرة. أمريكا مسار مختلف (EIN، BOI، ضرائب ولاية). قارن التفاصيل في /services/uk قبل أن تقرر.",
  },
  {
    title: "كيف تحسب قبل الدفع",
    body: "اختر باقتك من /packages (Starter / Founder / Business / Premium). أكّد تحقق الهوية (تحقق مدير واحد بجواز ذي شريحة مشمول في الباقة؛ £30 لكل شخص إضافي، و£120 للجواز بلا شريحة) و£100 Companies House في صفحة الدفع.\n\nإذا كنت من مصر أو الخليج وتريد سياقاً محلياً، ابدأ من /uk-ltd-for-arabs ثم صفحة دولتك.",
  },
];

const sectionsEn: ContentSection[] = [
  {
    title: "What you pay today — and what is not included",
    body: "The package price is Eteform's service fee: file preparation and filing at Companies House.\n\nRequired identity verification (one director with a chip passport included in the package; £30 per additional person, £120 without a chip) and the £100 government registration charge appear as separate lines on your invoice before payment. All four packages already include a London registered office.",
  },
  {
    title: "Eteform fees vs Companies House",
    body: "Our fees start from £450 for Starter. At Starter checkout: £450 package + identity verification (one director with a chip passport included in the package; £30 per additional person, £120 without a chip) + £100 Companies House.\n\nHigher tiers: Founder £595, Business £850, Premium £1,600 — all in GBP, with the same separate IDV and government fee lines.",
    bullets: [
      "Starter £450 — formation + London registered office",
      "Founder £595 — adds director-address privacy",
      "Business £850 — full trading address with mail sorting",
      "Premium £1,600 — Plus address + UK phone answering",
      "Companies House £100 — at the official rate when we file",
    ],
  },
  {
    title: "Year-one costs after formation",
    body: "Formation is not the last cost. Once you trade, you may need annual compliance and accounting.\n\nRegistered office is included for year one; watch address renewal later. Use /calculator or /services/uk for a clearer estimate.",
    bullets: [
      "Confirmation Statement (CS01) — annual register obligation",
      "Registered office renewal — after year one if you stay with us",
      "VAT or Corporation Tax — only if your activity requires it",
      "Accounting — once you invoice or receive payments",
    ],
  },
  {
    title: "Is the UK cheaper than UAE or USA?",
    body: "For non-residents who want a fast digital entity without a residency visa, the UK is often the clearest low first-year path.\n\nUAE costs rise when a visa is bundled in. The USA is a different EIN/state-tax path — compare details on /services/uk.",
  },
  {
    title: "How to estimate before paying",
    body: "Pick a package from /packages (Starter / Founder / Business / Premium). Confirm the identity verification (one director with a chip passport included in the package; £30 per additional person, £120 without a chip) and £100 Companies House fee at checkout.\n\nFounders can start at /uk-ltd-for-arabs, then open their country page.",
  },
];

const faqsAr = [
  {
    id: "cost-1",
    question: "كم تكلفة تأسيس شركة في بريطانيا مع Eteform؟",
    answer:
      "أتعاب الخدمة من £450 (Starter) إلى £1,600 (Premium). عند الدفع يُضاف تحقق الهوية الإجباري (تحقق مدير واحد بجواز ذي شريحة مشمول في الباقة؛ £30 لكل شخص إضافي، و£120 للجواز بلا شريحة) و£100 رسوم Companies House. كل الباقات تشمل عنواناً مسجّلاً في لندن. راجع /packages و/calculator.",
  },
  {
    id: "cost-2",
    question: "هل الرسوم الحكومية مشمولة في سعر £450؟",
    answer:
      "لا. £450 هي أتعاب خدمتنا فقط. تحقق الهوية (تحقق مدير واحد بجواز ذي شريحة مشمول في الباقة؛ £30 لكل شخص إضافي، و£120 للجواز بلا شريحة) ورسم Companies House £100 يظهران كبندين منفصلين قبل الدفع.",
  },
  {
    id: "cost-3",
    question: "ما ميزانية السنة الأولى الواقعية؟",
    answer:
      "ابدأ بتفصيل الرسوم: أتعاب الباقة + تحقق الهوية + £100 رسم Companies House. العنوان المسجّل مشمول في السنة الأولى؛ لاحقاً قد تحتاج CS01 ومحاسبة وVAT حسب نشاطك. استخدم /calculator لتقدير أوضح.",
  },
  {
    id: "cost-4",
    question: "هل تأسيس Ltd أرخص من الإمارات أو أمريكا؟",
    answer:
      "غالباً نعم لغير المقيم الذي يريد كياناً رقمياً سريعاً دون رخصة إقامة. قارن التفاصيل في /services/uk — الإمارات أعلى تكلفة عند شمول التأشيرة، وأمريكا مسار مختلف (EIN/ضرائب).",
  },
];

const faqsEn = [
  {
    id: "cost-1",
    question: "How much does UK Ltd formation cost with Eteform?",
    answer:
      "Service fees run from £450 (Starter) to £1,600 (Premium). At checkout add required identity verification (one director with a chip passport included in the package; £30 per additional person, £120 without a chip) and £100 Companies House. Every tier includes a London registered office. See /packages and /calculator.",
  },
  {
    id: "cost-2",
    question: "Are government fees included in the £450 price?",
    answer:
      "No. £450 is our service fee only. The identity verification (one director with a chip passport included in the package; £30 per additional person, £120 without a chip) and £100 Companies House fee appear as separate lines before payment.",
  },
  {
    id: "cost-3",
    question: "What is a realistic year-one budget?",
    answer:
      "Start from the fee breakdown: package fee + identity verification + the £100 Companies House fee. Registered office is included in year one; later you may need CS01, accounting, and VAT depending on activity. Use /calculator for a clearer estimate.",
  },
  {
    id: "cost-4",
    question: "Is UK Ltd cheaper than UAE or USA setup?",
    answer:
      "Often yes for non-residents who want a fast digital entity without a residency visa. Compare details on /services/uk — UAE rises when a visa is included; USA is a different EIN/tax path.",
  },
];

export default async function UkCompanyFormationCostPage({
  searchParams,
}: PageProps) {
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  const L = (path: string) => withLocalePrefix(path, locale);
  const faqs = isEn ? faqsEn : faqsAr;
  const trustpilot =
    siteConfig.sameAs.find((u) => u.includes("trustpilot.com")) ||
    "https://www.trustpilot.com/review/eteform.com";

  const packagesHref = L("/packages");
  const packagesLabel = isEn ? "See packages" : "صفحة الباقات";
  const packagesCell = () => (
    <Link
      href={packagesHref}
      className="link-gold underline underline-offset-2 font-semibold"
    >
      {packagesLabel}
    </Link>
  );

  const rows: [string, ReactNode, string][] = isEn
    ? [
        ["Starter (service)", "£450", "one director's ID check included (£30 per additional person, £120 without a chip) + £100 Companies House"],
        ["Founder / Business / Premium", "£595 / £850 / £1,600", "Director privacy → trading address → phone"],
        ["Identity verification", "Included / +£90 / £30 / £120", "Required on every standard package: one director with a chip passport included (without a chip: the included £30 is credited and you pay £90 more); £30 per additional person, £120 without a chip"],
        ["Companies House filing", "£100", "Paid at filing — separate line"],
        ["Year-one compliance", "Varies", "CS01 + accounting if trading"],
      ]
    : [
        ["البداية — Starter (أتعاب)", "£450", "تحقق هوية مدير واحد مشمول (£30 لكل شخص إضافي، و£120 بلا شريحة) + رسم CH £100"],
        ["المؤسس / الأعمال / بريميوم", "£595 / £850 / £1,600", "خصوصية المدير ← عنوان تجاري ← هاتف"],
        ["تحقق الهوية", "مشمول / +£90 / £30 / £120", "إجباري في كل باقة قياسية: تحقق مدير واحد بجواز ذي شريحة مشمول (لو الجواز بلا شريحة: يُخصم الـ£30 المشمولة وتدفع £90 زيادة)؛ £30 لكل شخص إضافي، و£120 للجواز بلا شريحة"],
        ["تسجيل Companies House", "£100", "يُدفع عند التقديم — بند منفصل"],
        ["امتثال السنة الأولى", "يتفاوت", "CS01 + محاسبة عند النشاط"],
      ];

  return (
    <div className="eteform-page">
      <JsonLdScript
        data={[
          breadcrumbJsonLd([
            { name: isEn ? "Home" : "الرئيسية", url: L("/") },
            {
              name: isEn ? "UK formation cost" : "تكلفة تأسيس بريطانيا",
              url: L("/uk-company-formation-cost"),
            },
          ]),
          faqJsonLd(faqs),
          howToJsonLd({
            name: isEn
              ? "Estimate your UK Ltd formation cost"
              : "قدّر تكلفة تأسيس شركتك في بريطانيا",
            description: isEn
              ? "Break down service fees, government fees, and optional address costs."
              : "افصل أتعاب الخدمة والرسوم الحكومية وتكلفة العنوان الاختياري.",
            url: L("/uk-company-formation-cost"),
            steps: isEn
              ? [
                  "Pick a formation package (from £450)",
                  "Add London registered office only if you need it",
                  "Confirm Companies House government fee at checkout",
                  "Budget year-one Confirmation Statement + accounting if you trade",
                ]
              : [
                  "اختر باقة التأسيس (من £450)",
                  "أضف عنوان لندن فقط إذا احتجته",
                  "أكد رسوم Companies House الحكومية عند الدفع",
                  "احسب امتثال السنة الأولى والمحاسبة إن بدأ النشاط",
                ],
          }),
        ].filter((item): item is NonNullable<typeof item> => item != null)}
      />

      <ContentHero
        eyebrow={isEn ? "Pricing clarity · 2026" : "وضوح الأسعار · 2026"}
        title={
          isEn
            ? "UK Ltd formation cost in 2026"
            : "تكلفة تأسيس شركة في بريطانيا 2026"
        }
        lead={
          isEn
            ? "The honest breakdown Arabic founders ask for: what £450 covers, what Companies House charges separately, and what year-one really looks like — from Eteform.com Ltd (09613257)."
            : "هذه الصفحة تجيب عن سؤال واحد: كم تدفع فعلاً لتسجيل شركة Ltd في بريطانيا؟\n\nأتعاب Eteform تبدأ من £450. البداية: £450 + £30 تحقق هوية لكل شخص إضافي (تحقق مدير واحد بجواز ذي شريحة مشمول؛ £120 للجواز بلا شريحة) + £100 Companies House. والجدول أدناه يلخّص السنة الأولى — بدون أرقام تسويقية مضلّلة."
        }
      />

      <section className="mt-10 overflow-x-auto rounded-2xl border border-[var(--eteform-border)] bg-white shadow-sm">
        <table className="w-full min-w-[36rem] text-sm">
          <thead className="bg-[var(--eteform-surface,#f1f5f9)] text-[var(--eteform-heading,#0f172a)]">
            <tr>
              <th className="px-4 py-3 text-start font-bold">
                {isEn ? "Item" : "البند"}
              </th>
              <th className="px-4 py-3 text-start font-bold">
                {isEn ? "Typical cost" : "التكلفة المعتادة"}
              </th>
              <th className="px-4 py-3 text-start font-bold">
                {isEn ? "Note" : "ملاحظة"}
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([a, b, c]) => (
              <tr
                key={a}
                className="border-t border-[var(--eteform-border)] text-[var(--eteform-muted)]"
              >
                <td className="px-4 py-3 font-semibold text-[var(--eteform-heading,#0f172a)]">
                  {a}
                </td>
                <td className="px-4 py-3">{b}</td>
                <td className="px-4 py-3">{c}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <ContentSections sections={isEn ? sectionsEn : sectionsAr} locale={locale} />

      <p className="mt-10 max-w-3xl text-sm leading-7 text-[var(--eteform-muted)]">
        {isEn ? "Eteform.com Ltd — verify 09613257 on Companies House. Reviews on " : "Eteform.com Ltd — تحقق من الرقم 09613257 على Companies House. التقييمات على "}
        <a
          href={trustpilot}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[var(--eteform-gold-dark,#a8863a)] underline"
        >
          Trustpilot
        </a>
        .
      </p>

      <section className="mt-12">
        <h2 className="text-2xl font-extrabold text-[var(--eteform-heading,#0f172a)]">
          {isEn ? "Next steps" : "الخطوات التالية"}
        </h2>
        <ul className="mt-4 grid gap-3 md:grid-cols-2">
          {[
            {
              // Head-term 25 Nov 2026 (INTERNAL-LINKS rows 33, 74).
              href: isEn ? "/" : "/uk-company-formation",
              label: isEn ? "Companies House filing steps" : "خطوات التسجيل لدى Companies House",
            },
            {
              href: "/packages",
              label: isEn ? "Live UK packages" : "باقات التأسيس الحالية",
            },
            {
              href: "/services/uk",
              label: isEn ? "VAT, address & add-ons" : "VAT والعنوان والخدمات",
            },
            {
              href: "/calculator",
              label: isEn ? "Cost calculator" : "حاسبة التكلفة",
            },
            {
              href: "/acsp",
              label: isEn ? "What ACSP means" : "ما معنى ACSP",
            },
            {
              href: "/order",
              label: isEn ? "Start formation" : "ابدأ التأسيس",
            },
          ].map((item) => (
            <li key={item.href}>
              <Link href={L(item.href)} className="eteform-related-card">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <PageFaqs
        title={isEn ? "Cost FAQs" : "أسئلة التكلفة"}
        items={faqs}
        locale={locale}
      />
      <ContentCta
        locale={locale}
        primaryHref="/order"
        primaryLabel={isEn ? "Start UK Ltd from £450" : "ابدأ التأسيس من £450"}
        secondaryHref="/packages"
        secondaryLabel={isEn ? "See packages" : "عرض الباقات"}
      />
    </div>
  );
}

// Crawl #8 metadata (19 Nov 2026): exact reviewed title/description, applied only while live OLD still matches.
export async function generateMetadata(
  ...args: Parameters<typeof generateMetadataPreCrawl8>
) {
  return applyCrawl8Meta(await generateMetadataPreCrawl8(...args));
}
