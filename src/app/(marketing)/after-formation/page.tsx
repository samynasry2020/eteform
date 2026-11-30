import type { Metadata } from "next";
import Link from "next/link";
import {
  JsonLdScript,
  breadcrumbJsonLd,
  faqJsonLd,
  howToJsonLd,
} from "@/components/seo/json-ld";
import { ContentCta, ContentHero, ProseText } from "@/components/site/content-page";
import { getRequestLocale, withLocalePrefix } from "@/lib/i18n";
import { brandMedia } from "@/lib/page-media";
import { pageSocialMeta } from "@/lib/seo";

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

type ChecklistItem = {
  id: string;
  titleAr: string;
  titleEn: string;
  bodyAr: string;
  bodyEn: string;
  href?: string;
};

const CHECKLIST: ChecklistItem[] = [
  {
    id: "docs",
    titleAr: "احفظ مستندات التأسيس",
    titleEn: "Save your incorporation documents",
    bodyAr:
      "شهادة التأسيس (Certificate of Incorporation) وMEM/ARTS ورقم الشركة (CRN) — هتحتاجهم للبنك وStripe والمنصات.",
    bodyEn:
      "Certificate of Incorporation, MEM/ARTS and your CRN — you will need them for banking, Stripe and platforms.",
  },
  {
    id: "address",
    titleAr: "تأكد من العنوان المسجّل",
    titleEn: "Confirm your registered office",
    bodyAr:
      "كل Ltd محتاج عنوان UK. لو محتاج إثبات أقوى للبنك أو المنصات، راجع المكتب الافتراضي البريميوم (Tenancy).",
    bodyEn:
      "Every Ltd needs a UK address. If banks or platforms need stronger proof, consider Premium Virtual Office (Tenancy).",
    href: "/service/premium-virtual-office",
  },
  {
    id: "bank",
    titleAr: "قدّم طلب حساب WorldFirst",
    titleEn: "Apply for a WorldFirst account",
    bodyAr:
      "من باقات المؤسس والأعمال وبريميوم، تساعد إيتيفورم في طلب WorldFirst بعد صدور الشهادة. قرار القبول يعود إلى WorldFirst، وهو غير مضمون. باقة البداية لا تشمل هذه المساعدة. أما Stripe، إن احتجته، فخطوة لاحقة.",
    bodyEn:
      "From the Founder, Business and Premium packages, Eteform helps with the WorldFirst application after the certificate. WorldFirst decides approval, and it is not guaranteed. The Starter package does not include this help. Stripe, if you need it, is a later step.",
    href: "/business-banking",
  },
  {
    id: "stripe",
    titleAr: "قدّم على Stripe (إن احتجته)",
    titleEn: "Apply to Stripe (if you need it)",
    bodyAr:
      "بعد الحساب البنكي: طابق اسم الشركة والعنوان والحساب والموقع. بدون VPN. راجع مسار Stripe الكامل.",
    bodyEn:
      "After banking: match company name, address, bank and website. No VPN. See the full Stripe path.",
    href: "/stripe-path",
  },
  {
    id: "ct",
    titleAr: "سجّل Corporation Tax عند الحاجة",
    titleEn: "Register for Corporation Tax when due",
    bodyAr:
      "عادة خلال 3 أشهر من بدء النشاط الفعلي. نقدر نساعدك في التسجيل كخدمة منفصلة.",
    bodyEn:
      "Usually within 3 months of starting real trading. We can help with registration as a standalone service.",
    href: "/service/corporation-tax",
  },
  {
    id: "vat",
    titleAr: "راقب عتبة VAT",
    titleEn: "Watch the VAT threshold",
    bodyAr:
      "سجّل VAT عند الحاجة (حوالي £90,000 مبيعات UK أو حسب نموذجك). التسجيل خدمة منفصلة لدى Eteform.",
    bodyEn:
      "Register for VAT when needed (around £90,000 UK turnover or per your model). Registration is a standalone Eteform service.",
    href: "/service/vat-registration",
  },
  {
    id: "books",
    titleAr: "ابدأ مسك دفاتر بسيط",
    titleEn: "Start simple bookkeeping",
    bodyAr:
      "احتفظ بكل فاتورة وتحويل من اليوم الأول. حتى الشركة الخاملة لها التزامات سنوية.",
    bodyEn:
      "Keep every invoice and transfer from day one. Even a dormant company has annual filing duties.",
  },
  {
    id: "compliance",
    titleAr: "ضع مواعيد الامتثال السنوي",
    titleEn: "Diary annual compliance dates",
    bodyAr:
      "CS01 سنوياً + حسابات (خاملة أو نشطة). اشترك في خدمات الامتثال عشان ما تتفاجئش بغرامة أو شطب.",
    bodyEn:
      "Annual CS01 plus accounts (dormant or active). Use compliance services so you are not surprised by penalties or strike-off.",
    href: "/annual-compliance",
  },
];

export async function generateMetadata({
  searchParams,
}: PageProps): Promise<Metadata> {
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  const description = isEn
    ? "A practical checklist after UK Ltd formation: your documents, WorldFirst application help, Stripe, Corporation Tax, VAT and the annual confirmation statement."
    : "قائمة تحقق بعد تأسيس الشركة البريطانية: المستندات، مساعدة طلب WorldFirst، وStripe، وضريبة الشركات، وVAT، وبيان التأكيد السنوي.";
  return {
    title: isEn
      ? "After formation checklist — banking and filings"
      : "قائمة تحقق بعد التأسيس — الحساب والالتزامات",
    description,
    keywords: isEn
      ? [
          "after UK Ltd registration",
          "first steps UK Ltd",
          "CS01 reminder",
          "dormant company accounts UK",
        ]
      : [
          "بعد تأسيس الشركة البريطانية",
          "أول خطوات بعد التأسيس",
          "تذكير CS01",
          "حسابات شركة dormant",
        ],
    ...pageSocialMeta({
      title: isEn
        ? "After formation checklist | Eteform"
        : "قائمة تحقق بعد التأسيس | Eteform",
      description,
      url: "/after-formation",
      locale,
      image: brandMedia.companiesHouseTrust.og,
    }),
  };
}

export default async function AfterFormationPage({ searchParams }: PageProps) {
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  const L = (path: string) => withLocalePrefix(path, locale);

  return (
    <div className="eteform-page">
      <JsonLdScript
        data={[
          breadcrumbJsonLd([
            { name: isEn ? "Home" : "الرئيسية", url: L("/") },
            {
              name: isEn ? "After formation" : "بعد التأسيس",
              url: L("/after-formation"),
            },
          ]),
          howToJsonLd({
            name: isEn
              ? "First steps after UK Ltd formation"
              : "أول خطوات بعد تسجيل شركة Ltd",
            description: isEn
              ? "Save documents, confirm the registered office, apply for a WorldFirst account, apply to payment gateways afterwards, and diary annual filings."
              : "احفظ المستندات، أكّد العنوان المسجّل، قدّم طلب حساب WorldFirst، ثم قدّم لبوابات الدفع، وسجّل مواعيد الامتثال السنوي.",
            url: L("/after-formation"),
            steps: CHECKLIST.map((item) => ({
              name: isEn ? item.titleEn : item.titleAr,
              text: isEn ? item.bodyEn : item.bodyAr,
            })),
          }),
          faqJsonLd(
            CHECKLIST.map((item) => ({
              question: isEn ? item.titleEn : item.titleAr,
              answer: isEn ? item.bodyEn : item.bodyAr,
            })),
          ),
        ].filter((item): item is NonNullable<typeof item> => item != null)}
      />

      <ContentHero
        eyebrow={isEn ? "Post-formation" : "بعد التأسيس"}
        title={
          isEn
            ? "Your UK Ltd checklist after incorporation"
            : "قائمة تحقق شركتك البريطانية بعد التأسيس"
        }
        lead={
          isEn
            ? "A practical checklist from the certificate to WorldFirst application help, then Stripe and annual filings. From the Founder package upward, Eteform helps with the WorldFirst application. WorldFirst decides approval, and it is not guaranteed."
            : "قائمة عملية من الشهادة إلى مساعدة طلب WorldFirst، ثم Stripe والامتثال السنوي. من باقة المؤسس فما فوق، تساعد إيتيفورم في طلب WorldFirst. قرار القبول يعود إلى WorldFirst، وهو غير مضمون."
        }
      />

      <div className="mt-8 flex flex-wrap gap-3">
        <Link href={L("/business-banking")} className="btn btn-gold">
          {isEn ? "Open a business account" : "افتح حساب أعمال"}
        </Link>
        <Link href={L("/stripe-path")} className="btn btn-outline-gold">
          {isEn ? "Stripe path" : "مسار Stripe"}
        </Link>
        <Link href={L("/packages")} className="btn btn-outline-gold">
          {isEn ? "Formation packages" : "باقات التأسيس"}
        </Link>
        <Link href={L("/annual-compliance")} className="btn btn-outline-gold">
          {isEn ? "Annual compliance" : "الامتثال السنوي"}
        </Link>
      </div>

      <ol className="mt-12 max-w-3xl space-y-4">
        {CHECKLIST.map((item, index) => (
          <li
            key={item.id}
            className="rounded-xl border border-[var(--eteform-border)] bg-[rgba(19,34,56,0.45)] px-5 py-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-[var(--eteform-muted)]">
                  {isEn ? `Step ${index + 1}` : `الخطوة ${index + 1}`}
                </p>
                <h2 className="mt-1 text-lg font-extrabold text-[var(--eteform-gold-light)]">
                  {isEn ? item.titleEn : item.titleAr}
                </h2>
                <p className="mt-2 leading-7 text-[var(--eteform-muted)]">
                  <ProseText locale={locale}>
                    {isEn ? item.bodyEn : item.bodyAr}
                  </ProseText>
                </p>
              </div>
              {item.href ? (
                <Link
                  href={L(item.href)}
                  className="btn btn-outline-gold shrink-0 text-sm"
                >
                  {isEn ? "Open" : "افتح"}
                </Link>
              ) : null}
            </div>
          </li>
        ))}
      </ol>

      <ContentCta
        locale={locale}
        whatsappPrimary
        primaryHref="/service/bank-referral"
        primaryLabel={isEn ? "Bank account guidance" : "إرشاد الحساب البنكي"}
        secondaryHref={isEn ? "/" : "/uk-company-formation"}
        secondaryLabel={isEn ? "UK Ltd registration" : "تسجيل شركة Ltd"}
      />
    </div>
  );
}
