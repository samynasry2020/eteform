import type { Metadata } from "next";
import Link from "next/link";
import {
  JsonLdScript,
  breadcrumbJsonLd,
  faqJsonLd,
  howToJsonLd,
} from "@/components/seo/json-ld";
import {
  ContentCta,
  ContentHero,
  PageFaqs,
} from "@/components/site/content-page";
import { getRequestLocale, withLocalePrefix } from "@/lib/i18n";
import { brandImage, brandMedia } from "@/lib/page-media";
import { pageSocialMeta } from "@/lib/seo";
import { whatsappHref } from "@/lib/site";
import { BrandPromoMedia } from "@/components/marketing/brand-promo-media";
import { applyCrawl8Meta } from "@/lib/seo-crawl8-2026-11-19";

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const faqsAr = [
  {
    id: "sp-what",
    question: "ما هو مسار Stripe لغير المقيمين عبر شركة بريطانية؟",
    answer:
      "المسار هو: تسجيل شركة Ltd عبر ACSP، ثم عنوان مسجّل، ثم — من باقة المؤسس فما فوق — مساعدة في طلب WorldFirst، ثم التقديم على Stripe إن احتجته. WorldFirst تقرر قبول طلب الحساب، وStripe تقرر طلبها من جهتها. لا القبول الأول مضمون ولا الثاني.",
  },
  {
    id: "sp-egypt",
    question: "هل شركة UK تحل مشكلة Stripe في مصر والدول غير المدعومة؟",
    answer:
      "غالباً نعم كمسار قانوني شائع: Stripe لا يفتح حساباً شخصياً مباشراً في عدة دول، بينما يقبل شركات UK Ltd بعد التحقق. تحتاج شركة حقيقية ونشاط واضح وحساباً بنكياً باسم الشركة، بدون VPN. للتفاصيل من مصر راجع [تسجيل شركة Ltd من مصر](/egypt).",
  },
  {
    id: "sp-package",
    question: "أي باقة Eteform أنسب لمسار Stripe؟",
    answer:
      "كل باقات UK تشمل عنواناً مسجّلاً في لندن. ابدأ من Starter (£450) أو Founder (£650) حسب مستوى الخصوصية. يُضاف تحقق الهوية (تحقق مدير واحد بجواز ذي شريحة مشمول في الباقة؛ £30 لكل شخص إضافي، و£120 للجواز بلا شريحة) و£100 Companies House منفصلان. قارن على [الباقات](/packages) ثم أكمل من [طلب التأسيس](/order).",
  },
  {
    id: "sp-approval",
    question: "هل تضمنون قبول Stripe أو البنك؟",
    answer:
      "لا. من باقات المؤسس والأعمال وبريميوم تساعد إيتيفورم في طلب WorldFirst. قرار القبول يعود إلى WorldFirst، وهو غير مضمون. أما Stripe، إن احتجته، فخطوة لاحقة، وقرارها يصدر من المنصة بعد استيفاء متطلباتها. باقة البداية لا تشمل مساعدة طلب WorldFirst.",
  },
  {
    id: "sp-egypt-payout",
    question: "هل تصل مدفوعات Stripe إلى بنكي في مصر مباشرة؟",
    answer:
      "عادةً تدفع Stripe إلى حساب أعمال باسم الشركة البريطانية، لا إلى حسابك الشخصي في مصر. تحويل الرصيد لاحقاً إلى بنك مصري يعتمد على مزوّد الحساب (مثل WorldFirst إن قُبل الطلب) وعلى بنكك وحدود السويفت. لا نعد بمسار تحويل أو توقيت محدد. للتأسيس من مصر راجع [صفحة مصر](/egypt).",
  },
];

const faqsEn = [
  {
    id: "sp-what",
    question: "What is the Stripe path for non-residents via a UK company?",
    answer:
      "The path is: form a UK Ltd through an ACSP, then a registered office, then — from the Founder package upward — help with a WorldFirst application, then apply to Stripe if you need it. WorldFirst decides whether to approve the account application, and Stripe decides its own application. Neither approval is guaranteed.",
  },
  {
    id: "sp-egypt",
    question: "Does a UK company solve Stripe in Egypt and unsupported countries?",
    answer:
      "Often yes as a common legal path: Stripe does not open personal accounts in many countries, while it accepts UK Ltd companies after checks. You need a real company, a clear activity, and a bank account in the company name, without a VPN. For Egypt details see [UK Ltd registration from Egypt](/egypt).",
  },
  {
    id: "sp-package",
    question: "Which Eteform package fits the Stripe path?",
    answer:
      "Every UK package includes a London registered office. Start with Starter (£450) or Founder (£650) depending on privacy needs. Add identity verification (one director with a chip passport included in the package; £30 per additional person, £120 without a chip) and a separate £100 Companies House fee. Compare on [packages](/packages), then continue at [order](/order).",
  },
  {
    id: "sp-approval",
    question: "How do Stripe and bank applications work after formation?",
    answer:
      "From the Founder, Business and Premium packages, Eteform helps with the WorldFirst application. WorldFirst decides approval, and it is not guaranteed. Stripe, if you need it, is a later step, and Stripe decides when its requirements are met. The Starter package does not include WorldFirst application help.",
  },
  {
    id: "sp-egypt-payout",
    question: "Do Stripe payouts land in my Egyptian bank directly?",
    answer:
      "Stripe usually pays a business account in the UK company name, not your personal account in Egypt. Moving balances later to an Egyptian bank depends on the account provider (such as WorldFirst if approved) and on your bank’s SWIFT rules. We do not promise a transfer path or timing. For formation from Egypt see the [Egypt page](/egypt).",
  },
];

async function generateMetadataPreCrawl8({
  searchParams,
}: PageProps): Promise<Metadata> {
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  const description = isEn
    ? "After you form a UK company, Founder, Business and Premium include help with a WorldFirst application, then you can apply to Stripe. WorldFirst and Stripe each decide approval, and neither is guaranteed."
    : "بعد تأسيس الشركة البريطانية، باقات المؤسس والأعمال وبريميوم تشمل مساعدة في طلب WorldFirst، ثم يمكن التقديم على Stripe. كل من WorldFirst وStripe يقرر القبول، وهو غير مضمون.";
  return {
    title: isEn
      ? "Stripe via WorldFirst — UK Ltd path for non-residents"
      : "Stripe عبر WorldFirst — مسار للمؤسسين من مصر والخليج",
    description,
    keywords: isEn
      ? [
          "Stripe WorldFirst UK Ltd",
          "Stripe for non-residents",
          "Stripe Egypt UK company",
          "open Stripe from Egypt",
          "WorldFirst then Stripe",
        ]
      : [
          "Stripe عبر WorldFirst",
          "فتح Stripe من مصر",
          "Stripe للخليج شركة بريطانية",
          "مسار Stripe WorldFirst",
          "Stripe لغير المقيمين",
        ],
    ...pageSocialMeta({
      title: isEn
        ? "Stripe via WorldFirst for Arabic founders | Eteform"
        : "Stripe عبر WorldFirst للمؤسسين العرب | Eteform",
      description,
      url: "/stripe-path",
      locale,
      image: brandMedia.stripePath.og,
    }),
  };
}

export default async function StripePathPage({ searchParams }: PageProps) {
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  const L = (path: string) => withLocalePrefix(path, locale);
  const faqs = isEn ? faqsEn : faqsAr;
  const heroVisual = brandImage("stripePath", "square", locale);

  const steps = isEn
    ? [
        {
          name: "Form a UK Ltd via ACSP",
          text: "Remote identity checks and Companies House filing — usually registered within 24 hours (per GOV.UK) after a complete file.",
        },
        {
          name: "Secure a UK registered office",
          text: "Required for every Ltd. Add director privacy when platforms or banks ask for a cleaner public profile.",
        },
        {
          name: "Apply for a WorldFirst account",
          text: "From the Founder, Business and Premium packages, Eteform helps with the WorldFirst application after formation. WorldFirst decides approval, and it is not guaranteed. The Starter package does not include this help.",
        },
        {
          name: "Apply to Stripe",
          text: "If you have an account and you need Stripe, match the company name, address, account details and website or activity description. No VPN. Stripe decides approval, and it is not guaranteed.",
        },
      ]
    : [
        {
          name: "أسّس UK Ltd عبر ACSP",
          text: "تحقق هوية عن بُعد وتقديم Companies House — الشركة عادةً تُسجّل خلال 24 ساعة حسب GOV.UK بعد اكتمال الملف.",
        },
        {
          name: "وفّر عنواناً مسجّلاً في UK",
          text: "إلزامي لكل Ltd. أضف خصوصية المدير عندما تطلب المنصات أو البنوك ملفاً أوضح.",
        },
        {
          name: "قدّم طلب حساب WorldFirst",
          text: "من باقات المؤسس والأعمال وبريميوم، تساعد إيتيفورم في طلب WorldFirst بعد التأسيس. قرار القبول يعود إلى WorldFirst، وهو غير مضمون. باقة البداية لا تشمل هذه المساعدة.",
        },
        {
          name: "قدّم على Stripe",
          text: "إذا أصبح لديك حساب واحتجت Stripe، طابق اسم الشركة والعنوان وتفاصيل الحساب ووصف النشاط أو الموقع. بدون VPN. قرار قبول Stripe يعود إلى المنصة، وهو غير مضمون.",
        },
      ];

  return (
    <div className="eteform-page">
      <JsonLdScript
        data={[
          breadcrumbJsonLd([
            { name: isEn ? "Home" : "الرئيسية", url: L("/") },
            {
              name: isEn ? "Stripe path" : "مسار Stripe",
              url: L("/stripe-path"),
            },
          ]),
          howToJsonLd({
            name: isEn
              ? "Stripe path for Arabic founders via UK Ltd"
              : "مسار Stripe للعرب عبر شركة بريطانية",
            description: isEn
              ? "Form a UK Ltd, add a registered office, open a digital business account, then apply to Stripe."
              : "أسّس UK Ltd، أضف عنواناً مسجّلاً، افتح حساب أعمال رقمي، ثم قدّم على Stripe.",
            url: L("/stripe-path"),
            steps: steps.map((s) => ({ name: s.name, text: s.text })),
          }),
          faqJsonLd(
            faqs.map((item) => ({
              question: item.question,
              answer: item.answer.replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1"),
            })),
          ),
        ].filter((item): item is NonNullable<typeof item> => item != null)}
      />

      <ContentHero
        eyebrow={isEn ? "Operating stack · Any country" : "مسار التشغيل · من أي بلد"}
        title={
          isEn
            ? "Stripe via WorldFirst: UK Ltd, then account application, then Stripe"
            : "Stripe عبر WorldFirst: شركة بريطانية، ثم طلب الحساب، ثم Stripe"
        }
        lead={
          isEn
            ? "For founders from any country who need a real UK entity, a London registered office option, and a clear order of steps for WorldFirst then Stripe. We prepare the file; each provider decides approval when its requirements are met. Neither approval is guaranteed."
            : "للمؤسسين الناطقين بالعربية الذين يحتاجون كياناً بريطانياً حقيقياً، وعنواناً مسجّلاً في لندن عند الحاجة، وترتيباً واضحاً: WorldFirst ثم Stripe. نجهّز الملف؛ وكل جهة تقرر القبول عند استيفاء متطلباتها — ولا القبول الأول مضمون ولا الثاني."
        }
        image={heroVisual}
      />

      <div className="mt-8 flex flex-wrap gap-3">
        <Link href={L("/order")} className="btn btn-gold">
          {isEn ? "Start formation" : "ابدأ التأسيس"}
        </Link>
        <Link href={L("/packages")} className="btn btn-outline-gold">
          {isEn ? "Compare packages" : "قارن الباقات"}
        </Link>
        <Link href={L("/service/bank-referral")} className="btn btn-outline-gold">
          {isEn ? "Bank guidance" : "إرشاد بنكي"}
        </Link>
        <a
          href={whatsappHref(
            isEn
              ? "Hello — I want the Stripe path after the WorldFirst application."
              : "مرحباً — أريد مسار Stripe بعد طلب WorldFirst.",
            locale,
            "/stripe-path",
          )}
          className="btn btn-outline-gold"
          target="_blank"
          rel="noreferrer"
        >
          {isEn ? "WhatsApp" : "واتساب"}
        </a>
      </div>

      <div className="mt-10">
        <BrandPromoMedia
          posterSrc={brandMedia.stripePath.poster}
          videoSrc={brandMedia.stripePath.video}
          posterAlt={heroVisual.alt}
          caption={
            isEn
              ? "UK formation, WorldFirst application help, then Stripe — walkthrough (tap to play)"
              : "تأسيس الشركة، ثم مساعدة طلب WorldFirst، ثم Stripe — فيديو تعريفي (اضغط للتشغيل)"
          }
        />
      </div>

      <section className="mt-12 max-w-3xl space-y-4 leading-8 text-[var(--eteform-muted)]">
        <h2 className="text-2xl font-extrabold text-[var(--eteform-gold-light)]">
          {isEn ? "What this path includes" : "ما يشمله هذا المسار"}
        </h2>
        <ol className="list-decimal space-y-3 ps-6">
          {steps.map((s) => (
            <li key={s.name}>
              <strong className="text-[var(--eteform-text)]">{s.name}</strong>
              <span> — {s.text}</span>
            </li>
          ))}
        </ol>
        <p className="rounded-xl border border-[var(--eteform-border)] bg-[rgba(19,34,56,0.45)] px-4 py-3 text-sm">
          {isEn
            ? "Eteform executes every request legally and completely, and prepares a clear file aligned with the provider’s requirements."
            : "Eteform ينفّذ الطلبات بشكل قانوني وكامل، ويجهّز ملفاً واضحاً ومتوافقاً مع متطلبات الجهة المالية."}
        </p>
      </section>

      <section className="mt-12 max-w-3xl space-y-4 leading-8 text-[var(--eteform-muted)]">
        <h2 className="text-2xl font-extrabold text-[var(--eteform-gold-light)]">
          {isEn
            ? "From Egypt and the Gulf: what usually blocks the file"
            : "من مصر والخليج: ما يعطّل الملف عادةً"}
        </h2>
        <p>
          {isEn
            ? "Applications stall when the website or product page does not match the Companies House activity, when a VPN hides the real location, or when Stripe is asked to pay a personal account instead of a company business account. From Egypt, Stripe rarely supports a personal path; the common sequence is UK Ltd → London registered office → WorldFirst application (Founder+) → Stripe with matching data. From the Gulf the same order applies, with clearer banking options in some cases — still without a guaranteed approval."
            : "تتعثّر الطلبات عندما لا يطابق الموقع أو صفحة المنتج نشاط Companies House، أو عند استخدام VPN يخفي الموقع الحقيقي، أو عندما يُطلب من Stripe الدفع إلى حساب شخصي بدل حساب أعمال باسم الشركة. من مصر نادراً ما يدعم Stripe المسار الشخصي؛ التسلسل الشائع: UK Ltd ثم عنوان لندن المسجّل ثم طلب WorldFirst (من المؤسس فما فوق) ثم Stripe ببيانات متطابقة. من الخليج ينطبق الترتيب نفسه، مع خيارات بنكية أوضح أحياناً — دون ضمان موافقة."}
        </p>
        <p>
          {isEn
            ? "After a payout lands in the company account, moving funds to a local bank in Egypt or the Gulf is a separate step between you, the provider, and your bank. Formation does not include that transfer. Country detail for Egypt: [UK company from Egypt](/egypt)."
            : "بعد وصول الدفعة إلى حساب الشركة، تحويل الرصيد إلى بنك محلي في مصر أو الخليج خطوة منفصلة بينك وبين المزوّد وبنكك. التأسيس لا يشمل هذا التحويل. تفاصيل مصر: [تسجيل شركة Ltd من مصر](/egypt)."}
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-extrabold text-[var(--eteform-gold-light)]">
          {isEn ? "Recommended next steps" : "الخطوات المقترحة الآن"}
        </h2>
        <ul className="mt-4 grid gap-3 md:grid-cols-2">
          {[
            {
              href: "/packages",
              label: isEn
                ? "UK packages (London registered office included)"
                : "باقات UK (عنوان لندن المسجّل مشمول)",
            },
            {
              href: "/egypt",
              label: isEn
                ? "Forming from Egypt — documents and banking notes"
                : "التأسيس من مصر — المستندات وملاحظات الحساب",
            },
            {
              href: "/saudi",
              label: isEn
                ? "Forming from Saudi Arabia — banking and Stripe notes"
                : "التأسيس من السعودية — ملاحظات الحساب وStripe",
            },
            {
              href: "/uae",
              label: isEn
                ? "Forming from the UAE — banking and Stripe notes"
                : "التأسيس من الإمارات — ملاحظات الحساب وStripe",
            },
            {
              href: "/kuwait",
              label: isEn
                ? "Forming from Kuwait — banking expectations"
                : "التأسيس من الكويت — توقعات الحساب البنكي",
            },
            {
              href: "/qatar",
              label: isEn
                ? "Forming from Qatar — ownership and banking"
                : "التأسيس من قطر — الملكية والحساب",
            },
            {
              href: "/bahrain",
              label: isEn
                ? "Forming from Bahrain — CR and banking notes"
                : "التأسيس من البحرين — السجل والحساب",
            },
            {
              href: "/oman",
              label: isEn
                ? "Forming from Oman — banking and Stripe notes"
                : "التأسيس من عُمان — ملاحظات الحساب وStripe",
            },
            {
              href: "/jordan",
              label: isEn
                ? "Forming from Jordan — banking and Stripe notes"
                : "التأسيس من الأردن — ملاحظات الحساب وStripe",
            },
            {
              href: "/morocco",
              label: isEn
                ? "Forming from Morocco — banking and Stripe notes"
                : "التأسيس من المغرب — ملاحظات الحساب وStripe",
            },
            {
              href: "/iraq",
              label: isEn
                ? "Forming from Iraq — suitability and payments"
                : "التأسيس من العراق — الملاءمة والمدفوعات",
            },
            {
              href: "/tunisia",
              label: isEn
                ? "Forming from Tunisia — banking and Stripe notes"
                : "التأسيس من تونس — ملاحظات الحساب وStripe",
            },
            {
              href: "/algeria",
              label: isEn
                ? "Forming from Algeria — banking and Stripe notes"
                : "التأسيس من الجزائر — ملاحظات الحساب وStripe",
            },
            {
              href: "/palestine",
              label: isEn
                ? "Forming as a Palestinian founder — payments notes"
                : "التأسيس للمؤسس الفلسطيني — ملاحظات المدفوعات",
            },
            {
              href: "/turkey",
              label: isEn
                ? "Forming from Türkiye — banking and Stripe notes"
                : "التأسيس من تركيا — ملاحظات الحساب وStripe",
            },
            {
              href: "/pakistan",
              label: isEn
                ? "Forming from Pakistan — banking and Stripe notes"
                : "التأسيس من باكستان — ملاحظات الحساب وStripe",
            },
            {
              href: "/india",
              label: isEn
                ? "Forming from India — banking and Stripe notes"
                : "التأسيس من الهند — ملاحظات الحساب وStripe",
            },
            {
              href: "/philippines",
              label: isEn
                ? "Forming from the Philippines — banking and Stripe notes"
                : "التأسيس من الفلبين — ملاحظات الحساب وStripe",
            },
            {
              href: "/nigeria",
              label: isEn
                ? "Forming from Nigeria — banking and Stripe notes"
                : "التأسيس من نيجيريا — ملاحظات الحساب وStripe",
            },
            {
              href: "/lebanon",
              label: isEn
                ? "Forming from Lebanon — suitability and banking"
                : "التأسيس من لبنان — الملاءمة والحساب",
            },
            {
              href: "/service/premium-virtual-office",
              label: isEn
                ? "Stronger address (Tenancy Agreement)"
                : "عنوان أقوى (عقد إيجار Tenancy)",
            },
            {
              href: "/service/bank-referral",
              label: isEn ? "Bank account guidance" : "إرشاد الحساب البنكي",
            },
            {
              href: "/after-formation",
              label: isEn
                ? "After-formation checklist"
                : "قائمة تحقق بعد التأسيس",
            },
            {
              href: "/activity/stripe-payment-gateways",
              label: isEn ? "Stripe activity guide" : "دليل نشاط Stripe",
            },
            {
              href: "/uk-ltd-for-arabs",
              label: isEn ? "UK Ltd from any country hub" : "تأسيس UK Ltd من أي بلد",
            },
          ].map((item) => (
            <li key={item.href}>
              <Link
                href={L(item.href)}
                className="block rounded-xl border border-[var(--eteform-border)] bg-[rgba(19,34,56,0.45)] px-4 py-3 text-sm font-semibold text-[var(--eteform-gold-light)] hover:border-[var(--eteform-gold)]"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <PageFaqs
        title={isEn ? "Stripe path FAQs" : "أسئلة مسار Stripe"}
        items={faqs}
        locale={locale}
        markdownLinks
      />

      <ContentCta
        locale={locale}
        whatsappPrimary
        primaryHref="/order"
        primaryLabel={isEn ? "Start formation" : "ابدأ التأسيس"}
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
