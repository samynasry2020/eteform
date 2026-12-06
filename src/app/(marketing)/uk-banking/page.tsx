import type { Metadata } from "next";
import Link from "next/link";
import {
  JsonLdScript,
  breadcrumbJsonLd,
  faqJsonLd,
} from "@/components/seo/json-ld";
import {
  ContentCta,
  ContentHero,
  PageFaqs,
} from "@/components/site/content-page";
import { getRequestLocale, withLocalePrefix } from "@/lib/i18n";
import { brandMedia } from "@/lib/page-media";
import { pageSocialMeta } from "@/lib/seo";
import { MdParagraphs, mdPlain } from "@/components/site/md-paragraphs";
import { whatsappHref } from "@/lib/site";
import { applyCrawl8Meta } from "@/lib/seo-crawl8-2026-11-19";
import { BusinessBankingCompact } from "@/components/marketing/business-banking/section";

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

/** Approved WorldFirst-only copy (Content Writer banking pack 1, 9 Nov 2026). */
const BODY_AR: string[] = ["بعد صدور شهادة التأسيس، يحتاج كثير من غير المقيمين إلى حساب أعمال باسم الشركة. الخيارات تختلف: مساعدة طلب WorldFirst (من باقة المؤسس فما فوق)، ثم Stripe كخطوة لاحقة إن احتجتها.", "لا تحتاج إلى حساب كي تؤسس الشركة. قرار قبول أي حساب يعود إلى الجهة المالية، وهو غير مضمون. إيتيفورم لا تفتح الحساب بنفسها.", "لخيارات الحساب التجاري، بما فيها الشراكة مع Limited والمساعدة المستقلة لدى مزودين آخرين، راجع [الحسابات المصرفية للشركات](/business-banking). لمسار الدفع عبر Stripe راجع [مسار Stripe](/stripe-path).", "قارن ما تشمله كل باقة في [الباقات](/packages). ابدأ التأسيس من [الرئيسية](/)، وخطوات التسجيل لدى Companies House في [صفحة التسجيل](/uk-company-formation)."];
const BODY_EN: string[] = ["After the certificate, many founders abroad need a business account in the company name. Options differ: WorldFirst application help (from Founder upward), then Stripe later if you need it.", "You do not need an account to form the company. Each financial provider decides approval, and approval is not guaranteed. Eteform does not open the account itself.", "For business account options, including the Limited partnership and independent assistance with other providers, see [Business Banking](/en/business-banking). For the Stripe sequence see [Stripe path](/en/stripe-path).", "Compare packages on [packages](/en/packages). Start formation on the [homepage](/en); filing steps are on [Companies House registration](/en/uk-company-formation)."];

const faqsAr = [
  {
    id: "bk-need",
    question: "هل أحتاج حساباً قبل تسجيل الشركة؟",
    answer:
      "لا. التأسيس لا يشترط حساباً. بعد الشهادة تختار مساراً حسب باقتك واحتياجك — WorldFirst أو مزوّد رقمي أو Stripe لاحقاً — والقرار لكل جهة.",
  },
  {
    id: "bk-paths",
    question: "ما الفرق بين هذه الصفحة وصفحة WorldFirst؟",
    answer:
      "هذه الصفحة نظرة عامة على الخيارات بعد التأسيس. تفاصيل تجهيز طلب WorldFirst على [مساعدة WorldFirst](/business-banking). مسار Stripe على [مسار Stripe](/stripe-path).",
  },
  {
    id: "bk-approval",
    question: "هل تضمنون قبول أي حساب؟",
    answer:
      "لا. كل جهة مالية تراجع الملف وفق شروطها. إيتيفورم تساعد في التجهيز حيث تشمله الباقة، ولا تفتح الحساب بنفسها.",
  },
];

const faqsEn = [
  {
    id: "bk-need",
    question: "Do I need an account before the company is formed?",
    answer:
      "No. Formation does not require an account. After the certificate you choose a path by package and need — WorldFirst, a digital provider, or Stripe later — and each provider decides.",
  },
  {
    id: "bk-paths",
    question: "How is this page different from the WorldFirst page?",
    answer:
      "This page is an overview of post-formation options. WorldFirst application help lives on [WorldFirst help](/en/business-banking). The Stripe sequence lives on [Stripe path](/en/stripe-path).",
  },
  {
    id: "bk-approval",
    question: "Do you guarantee any account approval?",
    answer:
      "No. Each financial provider reviews the file on its own terms. Eteform helps prepare applications where the package includes that help, and does not open the account itself.",
  },
];

async function generateMetadataPreCrawl8({
  searchParams,
}: PageProps): Promise<Metadata> {
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  const description = isEn
    ? "After incorporation, compare account options for founders abroad: WorldFirst help, digital providers and the Stripe path — each provider decides. WorldFirst detail stays on /business-banking."
    : "بعد التأسيس، قارن خيارات الحساب للمؤسسين في الخارج: مساعدة WorldFirst، والمزوّدون الرقميون، ومسار Stripe — القرار لكل جهة. تفاصيل WorldFirst على /business-banking.";
  const title = isEn
    ? "Business account options after UK Ltd"
    : "خيارات حساب الأعمال بعد تأسيس UK Ltd";
  return {
    title,
    description,
    ...pageSocialMeta({
      title: `${title} | Eteform`,
      description,
      url: "/uk-banking",
      locale,
      image: brandMedia.formationToPayments.og,
    }),
  };
}

export default async function UkBankingPage({ searchParams }: PageProps) {
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  const L = (path: string) => withLocalePrefix(path, locale);
  const faqs = isEn ? faqsEn : faqsAr;

  return (
    <div className="eteform-page">
      <JsonLdScript
        data={[
          breadcrumbJsonLd([
            { name: isEn ? "Home" : "الرئيسية", url: L("/") },
            {
              name: isEn ? "UK banking" : "بنوك UK",
              url: L("/uk-banking"),
            },
          ]),
          faqJsonLd(faqs),
        ].filter((item): item is NonNullable<typeof item> => item != null)}
      />

      <ContentHero
        eyebrow={isEn ? "After incorporation" : "بعد التأسيس"}
        title={
          isEn
            ? "Account options after your UK Ltd is formed"
            : "خيارات الحساب بعد صدور شهادة UK Ltd"
        }
        lead={mdPlain((isEn ? BODY_EN : BODY_AR)[0])}
      />

      <div className="mt-8 flex flex-wrap gap-3">
        <Link href={L("/service/bank-referral")} className="btn btn-gold">
          {isEn ? "Bank guidance service" : "خدمة الإرشاد البنكي"}
        </Link>
        <Link href={L("/uk-company-formation")} className="btn btn-outline-gold">
          {isEn ? "Need a UK Ltd first?" : "تحتاج تأسيس أولاً؟"}
        </Link>
        <Link href={L("/packages")} className="btn btn-outline-gold">
          {isEn ? "Packages" : "الباقات"}
        </Link>
        <Link href={L("/stripe-path")} className="btn btn-outline-gold">
          {isEn ? "Stripe path" : "مسار Stripe"}
        </Link>
        <a
          href={whatsappHref(
            isEn
              ? "Hello — I want help with a WorldFirst application for my UK company."
              : "مرحباً — أريد المساعدة في طلب WorldFirst لشركتي البريطانية.",
            locale,
            "/uk-banking",
          )}
          className="btn btn-outline-gold"
          target="_blank"
          rel="noreferrer"
        >
          {isEn ? "WhatsApp" : "واتساب"}
        </a>
      </div>

      <section className="mt-12 max-w-3xl space-y-4 leading-8 text-[var(--eteform-muted)]">
        <MdParagraphs paragraphs={(isEn ? BODY_EN : BODY_AR).slice(1)} locale={locale} />
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-extrabold text-[var(--eteform-gold-light)]">
          {isEn ? "Related paths" : "مسارات مرتبطة"}
        </h2>
        <ul className="mt-4 grid gap-3 md:grid-cols-3">
          {[
            {
              href: "/business-banking",
              label: isEn
                ? "WorldFirst application help"
                : "مساعدة طلب WorldFirst",
            },
            {
              href: "/stripe-path",
              label: isEn ? "Stripe path" : "مسار Stripe",
            },
            {
              href: "/amazon-seller",
              label: isEn ? "Amazon Seller pack" : "باقة بائع Amazon",
            },
            {
              href: "/after-formation",
              label: isEn ? "After-formation checklist" : "قائمة تحقق بعد التأسيس",
            },
            {
              href: "/service/premium-virtual-office",
              label: isEn ? "Stronger address proof" : "إثبات عنوان أقوى",
            },
            {
              href: "/order",
              label: isEn ? "Form a UK Ltd" : "أسّس UK Ltd",
            },
            {
              href: "/faq/banking",
              label: isEn ? "Banking FAQ" : "أسئلة البنوك",
            },
            {
              href: "/guide/uk-personal-bank-account-for-arabs-2026",
              label: isEn
                ? "Personal UK bank account guide"
                : "دليل الحساب البنكي الشخصي في بريطانيا",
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

      <BusinessBankingCompact locale={locale} />

      <PageFaqs
        title={isEn ? "Banking FAQs" : "أسئلة البنوك"}
        items={faqs}
        locale={locale}
      />

      <ContentCta
        locale={locale}
        whatsappPrimary
        primaryHref="/service/bank-referral"
        primaryLabel={isEn ? "Bank account guidance" : "إرشاد الحساب البنكي"}
        secondaryHref="/after-formation"
        secondaryLabel={
          isEn ? "After-formation checklist" : "قائمة تحقق بعد التأسيس"
        }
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
