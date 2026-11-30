import "@/styles/pages/glossary.css";
import type { Metadata } from "next";
import Link from "next/link";
import { GlossaryHubClient } from "@/components/glossary/glossary-explorer";
import {
  JsonLdScript,
  breadcrumbJsonLd,
  definedTermSetJsonLd,
  faqJsonLd,
} from "@/components/seo/json-ld";
import { ContentCta, PageFaqs } from "@/components/site/content-page";
import { glossaryTerms } from "@/data/glossary";
import { getRequestLocale, withLocalePrefix } from "@/lib/i18n";
import { pageSocialMeta } from "@/lib/seo";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}): Promise<Metadata> {
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  return {
    title: isEn
      ? `UK Ltd registration glossary — ${glossaryTerms.length} essential terms`
      : `قاموس تأسيس الشركات البريطانية — ${glossaryTerms.length} مصطلحاً أساسياً`,
    description: isEn
      ? "Plain-language glossary for non-resident founders: Companies House, ACSP, VAT, CS01, Stripe, and more — Arabic explanations with English official terms."
      : "قاموس مبسّط لمؤسسي الشركات غير المقيمين: Companies House، ACSP، VAT، التصريح السنوي، Stripe والمزيد — شرح عربي مع المصطلح الإنجليزي الرسمي.",
    robots: { index: false, follow: true },
    keywords: isEn
      ? [
          "UK Ltd registration glossary",
          "UK business terms",
          "Companies House glossary",
          "ACSP meaning",
          "UK Ltd terminology",
          "Confirmation Statement meaning",
          "VAT UK glossary",
        ]
      : [
          "قاموس تأسيس الشركات البريطانية",
          "مصطلحات UK Ltd",
          "معنى Companies House",
          "تعريف ACSP",
          "مصطلحات تأسيس شركة",
          "معنى Confirmation Statement",
          "قاموس VAT بريطانيا",
        ],
    ...pageSocialMeta({
      title: isEn
        ? "Glossary — UK Ltd registration terms"
        : "قاموس المصطلحات — تأسيس الشركات البريطانية",
      description: isEn
        ? `${glossaryTerms.length} UK Ltd registration terms explained for non-resident founders.`
        : `${glossaryTerms.length} مصطلحاً لتسجيل شركة Ltd مُفسَّراً لمؤسسي الشركات غير المقيمين.`,
      url: "/glossary",
      locale,
      image: "/generated/pages/glossary.webp",
    }),
  };
}

export default async function GlossaryPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  const L = (path: string) => withLocalePrefix(path, locale);

  const hubFaqs = isEn
    ? [
        {
          question:
            "Does this glossary replace advice from an accountant or lawyer?",
          answer:
            "No. It's a general educational reference that explains concepts in plain language — it isn't formal legal or tax advice. For complex situations or high-stakes decisions (choosing a legal structure, cross-border tax planning) talk to a licensed accountant or adviser who knows your specific situation.",
        },
        {
          question: "Do you update terms when the rules change?",
          answer:
            "Yes, especially after major changes such as the Economic Crime and Corporate Transparency Act 2023 (ECCTA), which introduced mandatory identity verification through an ACSP. We review entries periodically to keep them aligned with current Companies House and HMRC requirements.",
        },
        {
          question:
            "Why keep each term in English instead of fully translating it?",
          answer:
            "Because the English name is what actually appears on Companies House forms, HMRC correspondence, and bank or payment-gateway screens. Keeping the original term makes it easier to recognise later in an official document, while the explanation and examples are in Arabic for full understanding.",
        },
        {
          question: "I couldn't find the term I was looking for — what now?",
          answer:
            "Use the search bar at the top of the page, or message us directly on WhatsApp or live chat. We'll add the term if it's relevant to forming or running a UK company.",
        },
      ]
    : [
        {
          question: "هل شرح المصطلحات هنا يُغني عن استشارة محاسب أو محامٍ؟",
          answer:
            "لا. هذا القاموس مرجع تعليمي عام يشرح المفاهيم بلغة مبسّطة، ولا يُعتبر استشارة قانونية أو ضريبية رسمية. في الحالات المعقدة أو القرارات المصيرية — كاختيار الهيكل القانوني أو التخطيط الضريبي عبر الحدود — يُنصح بمراجعة محاسب أو مستشار مرخّص مطّلع على وضعك الخاص.",
        },
        {
          question: "هل تُحدَّثون المصطلحات عند تغيّر القوانين؟",
          answer:
            "نعم، خصوصاً بعد تغييرات جوهرية مثل قانون ECCTA 2023 الذي أدخل التحقق الإلزامي من الهوية عبر ACSP. نراجع المحتوى دورياً لمطابقة أحدث متطلبات Companies House وHMRC.",
        },
        {
          question: "لماذا يظهر اسم كل مصطلح بالإنجليزية بدل ترجمته الكاملة؟",
          answer:
            "لأن الاسم الإنجليزي هو ما يظهر فعلياً في نماذج Companies House، ومراسلات HMRC، وواجهات البنوك وبوابات الدفع. الاحتفاظ بالمصطلح الأصلي يسهّل عليك التعرف عليه لاحقاً في أي مستند رسمي، بينما الشرح والأمثلة بالعربي حتى يكتمل الفهم.",
        },
        {
          question: "لم أجد المصطلح الذي أبحث عنه، ماذا أفعل؟",
          answer:
            "استخدم شريط البحث أعلى الصفحة، أو تواصل معنا مباشرة عبر واتساب أو الدردشة المباشرة، وسنضيف المصطلح إن كان يخص تأسيس أو إدارة شركة بريطانية.",
        },
      ];

  const hubFaqSchema = faqJsonLd(hubFaqs);

  const relatedResources = [
    {
      href: L("/guide"),
      title: isEn
        ? "UK Ltd registration guide"
        : "دليل تسجيل شركة Ltd",
      desc: isEn
        ? "The full walkthrough — from registration to your first annual filing."
        : "خطوات كاملة من التسجيل حتى أول تقرير سنوي.",
    },
    {
      href: L("/services/uk"),
      title: isEn ? "Our services" : "خدماتنا",
      desc: isEn
        ? "Everything a non-resident founder needs, in one place."
        : "كل خدمة يحتاجها المؤسس غير المقيم في مكان واحد.",
    },
    {
      href: L("/packages"),
      title: isEn ? "Pricing" : "الأسعار",
      desc: isEn
        ? "Six transparent service packages starting from £450."
        : "أربع باقات خدمة شفافة تبدأ من £450.",
    },
    {
      href: L("/acsp"),
      title: isEn ? "What is an ACSP?" : "ما هو ACSP؟",
      desc: isEn
        ? "Why identity verification through an authorised agent is now mandatory."
        : "لماذا صار التحقق من الهوية عبر وكيل معتمد إلزامياً.",
    },
    {
      href: L("/activities"),
      title: isEn ? "Business activities" : "الأنشطة التجارية",
      desc: isEn
        ? "Practical examples organised by your line of business."
        : "أمثلة عملية حسب مجال نشاطك.",
    },
    {
      href: L("/faq"),
      title: isEn ? "FAQ" : "الأسئلة الشائعة",
      desc: isEn
        ? "Quick answers beyond the glossary's scope."
        : "إجابات سريعة خارج نطاق القاموس.",
    },
  ];

  const termSetSchema = definedTermSetJsonLd({
    name: isEn
      ? "UK Company Formation Glossary"
      : "قاموس مصطلحات تأسيس الشركات البريطانية",
    description: isEn
      ? "Comprehensive glossary of UK Ltd registration terms for founders in the UK and non-resident founders from any country."
      : "قاموس شامل لمصطلحات تأسيس الشركات البريطانية لمؤسسي الشركات غير المقيمين.",
    url: L("/glossary"),
    terms: glossaryTerms.map((t) => ({
      name: t.term,
      url: L(`/glossary/${t.slug}`),
    })),
  });

  return (
    <main className="eteform-page">
      <JsonLdScript
        data={[
          termSetSchema,
          hubFaqSchema,
          breadcrumbJsonLd([
            { name: isEn ? "Home" : "الرئيسية", url: L("/") },
            {
              name: isEn ? "Glossary" : "قاموس المصطلحات",
              url: L("/glossary"),
            },
          ]),
        ]}
      />

      {/* Hero — no eyebrow, full-width H1 */}
      <header className="glossary-hub-hero">
        <div className="glossary-hub-hero-inner">
          <nav
            className="glossary-crumb"
            aria-label={isEn ? "Breadcrumb" : "مسار التنقل"}
          >
            <Link href={L("/")}>{isEn ? "Home" : "الرئيسية"}</Link>
            <span aria-hidden>/</span>
            <span>{isEn ? "Glossary" : "قاموس المصطلحات"}</span>
          </nav>
          <h1 className="glossary-hub-title">
            {isEn
              ? "UK Company Formation Glossary"
              : "قاموس مصطلحات تأسيس الشركات في بريطانيا"}
          </h1>
          <p className="glossary-hub-lead">
            {isEn
              ? `${glossaryTerms.length} essential terms for forming and running a UK Limited company as a non-resident — Companies House, ACSP, VAT, Confirmation Statement, Stripe, and more. Official English names with clear Arabic explanations.`
              : `${glossaryTerms.length} مصطلحاً أساسياً لتأسيس وإدارة شركة UK Ltd كغير مقيم — من Companies House وACSP إلى VAT والتصريح السنوي وStripe. الاسم الإنجليزي الرسمي مع شرح عربي واضح.`}
          </p>
          <div className="glossary-hub-trust" aria-hidden="false">
            <span>
              {isEn
                ? "Updated for ECCTA / ACSP rules"
                : "محدّث لقواعد ECCTA / ACSP"}
            </span>
            <span aria-hidden>•</span>
            <span>
              {isEn
                ? "Arabic + official English terms"
                : "عربي + المصطلح الإنجليزي الرسمي"}
            </span>
            <span aria-hidden>•</span>
            <span>
              {isEn ? "Linked to guides & services" : "مرتبط بالأدلة والخدمات"}
            </span>
          </div>
        </div>
      </header>

      {/* Search + category pills + term grid — client-side interactive */}
      <GlossaryHubClient locale={locale} />

      <div className="glossary-hub-results-inner">
        {/* Why this glossary exists — unique context, not just a term list */}
        <article className="glossary-section">
          <h2>
            {isEn ? "Why we built this glossary" : "لماذا نبني هذا القاموس"}
          </h2>
          <p>
            {isEn
              ? "Most non-resident founders run into UK legal and tax terminology with no precise Arabic equivalent, forcing them to piece together scattered English sources or rely on misleading literal translations. We built this glossary as a single reference covering every term that comes up when forming and running a UK Ltd — from registering with Companies House to staying compliant with HMRC and opening payment accounts. Each entry keeps the original English term, because that's what actually appears on official forms and correspondence, alongside a plain-language explanation, a practical example, and common questions — drawn from our experience as an authorised Companies House agent (ACSP) that has formed companies for founders across Egypt, Saudi Arabia, the UAE, Kuwait, and the wider Arab world since 2015."
              : "يواجه أغلب المؤسسين مصطلحات تقنية بريطانية بلا مقابل عربي دقيق، فيضطرون للبحث في مصادر إنجليزية متفرقة أو الاعتماد على ترجمة حرفية مضللة. صممنا هذا القاموس ليكون مرجعاً واحداً يجمع كل مصطلح شائع في رحلة تأسيس شركة UK Ltd وإدارتها: من التسجيل لدى Companies House إلى الالتزامات الضريبية مع HMRC وفتح حسابات الدفع. كل مصطلح مكتوب بلغته الإنجليزية الأصلية، لأنها ما يظهر فعلياً في النماذج والمراسلات الرسمية، مع شرح عربي مبسّط، مثال عملي، وأسئلة شائعة، بناءً على خبرتنا كوكيل معتمد (ACSP) أسّس شركات لعملاء من مصر والسعودية والإمارات والكويت وباقي الدول العربية منذ 2015."}
          </p>
        </article>

        {/* Related resources — internal links beyond the term grid */}
        <article className="glossary-section">
          <h2>{isEn ? "Related resources" : "موارد ذات صلة لتعمّق أكثر"}</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {relatedResources.map((r) => (
              <Link key={r.href} href={r.href} className="glossary-term-card">
                <h3>{r.title}</h3>
                <p>{r.desc}</p>
              </Link>
            ))}
          </div>
        </article>

        <PageFaqs
          title={isEn ? "Glossary FAQ" : "أسئلة شائعة حول القاموس"}
          items={hubFaqs.map((f, i) => ({ id: `glossary-hub-faq-${i}`, ...f }))}
          locale={locale}
        />

        <ContentCta
          locale={locale}
          primaryHref={L("/order")}
          primaryLabel={
            isEn ? "Start forming your company" : "ابدأ تأسيس شركتك"
          }
        />
      </div>
    </main>
  );
}
