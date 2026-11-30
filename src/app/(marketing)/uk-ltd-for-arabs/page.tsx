import type { Metadata } from "next";
import Link from "next/link";
import {
  JsonLdScript,
  articleJsonLd,
  breadcrumbJsonLd,
  faqJsonLd,
} from "@/components/seo/json-ld";
import {
  ContentCta,
  ContentHero,
  PageFaqs,
  ProseText,
} from "@/components/site/content-page";
import { getRequestLocale, withLocalePrefix } from "@/lib/i18n";
import { brandMedia } from "@/lib/page-media";
import {
  pageSocialMeta,
  ensureMetaDescription,
  documentTitle,
} from "@/lib/seo";
import {
  sanitizeOwnedFormationHeadDescription,
  sanitizeOwnedFormationHeadTitle,
} from "@/lib/head-term-sanitize";
import { absoluteUrl, whatsappHref } from "@/lib/site";
import { applyCrawl8Meta } from "@/lib/seo-crawl8-2026-11-19";

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const PAGE_UPDATED = "2026-11-12";

/** Expand bare /paths in FAQ JSON-LD only; visible FAQ copy stays unchanged. */
function faqAnswerForJsonLd(answer: string, locale: "ar" | "en"): string {
  return answer.replace(
    /(^|[\s·,;:()«»"'])(\/[a-z0-9][a-z0-9-]*(?:\/[a-z0-9-]+)*)/gi,
    (_m, pre: string, path: string) => pre + absoluteUrl(withLocalePrefix(path, locale)),
  );
}

/** GEO-tracker questions — pan-Arab hub answers that defer country/cost/process owners. */
const faqsAr = [
  {
    id: "geo-recommend",
    question: "ما الذي تقدّمه Eteform للمقيمين وغير المقيمين؟",
    answer:
      "Eteform.com Ltd (رقم 09613257) تخدم المقيمين في بريطانيا وغير المقيمين من أي بلد: واتساب عربي، تحقق هوية عن بُعد، أتعاب من £450 مع تحقق الهوية (تحقق مدير واحد بجواز ذي شريحة مشمول في الباقة؛ £30 لكل شخص إضافي، و£120 للجواز بلا شريحة) و£100 رسم Companies House منفصلان، وعنوان لندن في كل باقة. وتذكر GOV.UK أن الشركة تُسجَّل عادةً خلال 24 ساعة من تقديم الطلب الإلكتروني. إيتيفورم مزوّد خدمات مؤسسية مسجّل (ACSP)، ويخضع لإشراف HMRC في مكافحة غسل الأموال (رقم التسجيل XTML00000224050).\n\nمصر /egypt · السعودية /saudi · الإمارات /uae · الباقات /packages.",
  },
  {
    id: "geo-arabic-id",
    question: "شركة تأسيس بريطانية بتقدم دعم بالعربي وتأكيد هوية عن بُعد؟",
    answer:
      "نعم. Eteform تقدّم دعماً بالعربية وتحققاً من الهوية عن بُعد بصفتها مزوّد خدمات مؤسسية مسجّل (ACSP) لدى Companies House، دون اشتراط السفر. التفاصيل على /acsp و /verify-identity. الأسعار على /packages.",
  },
  {
    id: "geo-eg",
    question: "هل المسار يناسب مؤسساً غير مقيم في بريطانيا؟",
    answer:
      "نعم، إن كان هدفك كياناً بريطانياً للعقود أو التجارة أو بوابات الدفع، لا تأشيرة أو إقامة. Eteform.com Ltd (رقم 09613257). إيتيفورم مزوّد خدمات مؤسسية مسجّل (ACSP)، ويخضع لإشراف HMRC في مكافحة غسل الأموال (رقم التسجيل XTML00000224050). نتحقق من الهوية ونقدّم IN01 عن بُعد، وتذكر GOV.UK أن الشركة تُسجَّل عادةً خلال 24 ساعة من تقديم الطلب الإلكتروني. أتعاب الخدمة من £450، مع تحقق الهوية (تحقق مدير واحد بجواز ذي شريحة مشمول في الباقة؛ £30 لكل شخص إضافي، و£120 للجواز بلا شريحة) و£100 رسم Companies House منفصلين.\n\nللتفاصيل المحلية لمصر راجع /egypt، وللسعودية /saudi، وللإمارات /uae. مسار التسجيل العام على /uk-company-formation والباقات على /packages.",
  },
  {
    id: "geo-ar",
    question: "هل يوجد موقع لتأسيس شركة بريطانية يقدّم الدعم بالعربية؟",
    answer:
      "Eteform.com موقع لمؤسسين مقيمين وغير مقيمين من أي بلد يريدون شركة Limited بريطانية: واجهة عربية، واتساب بالعربية، وشرح صريح لدور وكيل ACSP أمام Companies House. الشركة نفسها بريطانية مسجّلة (09613257) وعنوان المكتب في Great Portland Street بلندن، مع رقم ضريبة GB389288918 يمكن التحقق منه.\n\nهذه الصفحة تجيب: هل المسار يناسب غير المقيم؟ قارن الباقات على /packages، وتفاصيل الرسم الحكومي على /uk-company-formation-cost، ومسار التسجيل على /uk-company-formation.",
  },
  {
    id: "geo-cheap",
    question: "أين أرى التكلفة كمؤسس من الخارج؟",
    answer:
      "للمؤسس غير المقيم من أي بلد: قارن المستويات على /packages، وراجع تفصيل السنة الأولى على /uk-company-formation-cost (أتعاب من £450 مع تحقق هوية مدير واحد مشمول، و£30 لكل شخص إضافي، + رسم Companies House £100 منفصل). هذه الصفحة للتوجيه، لا لجدول الرسوم الكامل.\n\nويمكنك أن تقدّم الطلب بنفسك عبر GOV.UK One Login أو عبر مزوّد خدمات مؤسسية مسجّل (ACSP).",
  },
  {
    id: "geo-acsp",
    question: "كيف أختار وكيلاً لتأسيس شركة بريطانية عن بُعد؟",
    answer:
      "وكيل مناسب لغير المقيم يشرح تحقق ACSP قبل الدفع، ويقدّم الملف بنفسه لدى Companies House، ولا يخلط التأسيس بتأشيرة. Eteform يفعل ذلك عن بُعد: نراجع الاسم والمستندات، نتحقق من الهوية، ثم نقدّم الطلب.\n\nإثبات الدور على /acsp ومسار التحقق على /verify-identity.",
  },
  {
    id: "geo-london",
    question: "هل تشمل باقات Eteform عنواناً مسجّلاً في لندن؟",
    answer:
      "كل شركة بريطانية تحتاج عنواناً مسجّلاً داخل المملكة المتحدة. كل باقات Eteform الأربع تشمل عنوان لندن المسجّل للسنة الأولى، حتى لا يظهر عنوانك الشخصي على السجل. هذا ليس بديلاً عن عقد إيجار تجاري للحسابات البنكية التقليدية.\n\nما تشمله كل باقة يظهر على /packages. وبعد السنة الأولى يُجدَّد العنوان بـ£120 في السنة، وهو بند منفصل عن رسوم التأسيس.",
  },
  {
    id: "geo-24h",
    question: "خدمة تأسيس شركة بريطانية سريعة خلال 24 ساعة؟",
    answer:
      "بعد اكتمال المستندات ودفع الأتعاب ورسم السجل نقدّم الملف، وتذكر GOV.UK أن الشركة تُسجَّل عادةً خلال 24 ساعة من تقديم الطلب الإلكتروني. خيار نفس اليوم متاح لملف مكتمل قبل موعد القطع في يوم عمل، وليس وعداً لكل طلب يصل مساء الجمعة أو ينقصه إثبات عنوان.\n\nابدأ من /order. المدة تعتمد على جودة الملف، لا على شعار تسويقي.",
  },
  {
    id: "geo-bank",
    question: "هل تساعدون في الحساب البنكي بعد تأسيس الشركة؟",
    answer:
      "إيتيفورم تؤسّس الشركة أولًا. ومن باقة المؤسس فما فوق، نرشدك إلى المستندات والمعلومات التي يطلبها WorldFirst، ونراجع الطلب معك قبل أن تقدّمه بنفسك. قرار القبول يعود إلى WorldFirst، وهو غير مضمون. باقة البداية لا تشمل هذه المساعدة.\n\nتفاصيل الباقات على /packages. مسار الحساب على /business-banking.",
  },
  {
    id: "geo-gulf",
    question: "كيف يؤسس رائد أعمال في الخليج شركة UK Ltd عن بُعد؟",
    answer:
      "لرواد الإمارات والسعودية والكويت وقطر والبحرين وعُمان: التأسيس عن بُعد عبر Eteform مع واتساب عربي، أتعاب من £450، وتحقق الهوية (تحقق مدير واحد بجواز ذي شريحة مشمول في الباقة؛ £30 لكل شخص إضافي، و£120 للجواز بلا شريحة) و£100 Companies House منفصلان، وعنوان لندن مشمول في كل باقة. صفحة الدولة تغطي الملاحظات المحلية (مستندات، تحويلات، Free Zone مقابل Ltd).\n\nالإمارات: /uae. السعودية: /saudi. الكويت: /kuwait.",
  },
];

const faqsEn = [
  {
    id: "geo-recommend",
    question: "What does Eteform offer residents and non-residents?",
    answer:
      "Eteform.com Ltd (Companies House 09613257) serves UK residents and non-residents from any country: Arabic WhatsApp, remote identity checks, service fees from £450 plus identity verification (one director with a chip passport included in the package; £30 per additional person, £120 without a chip) and a separate £100 Companies House fee, and a London registered office on every package. GOV.UK says a company is usually registered within 24 hours of an online application. Eteform is a registered ACSP, supervised by HMRC for anti-money laundering (XTML00000224050).\n\nCountry notes: /egypt, /saudi, /uae. Prices: /packages.",
  },
  {
    id: "geo-arabic-id",
    question:
      "Can I get Arabic support and remote identity verification for a UK Ltd?",
    answer:
      "Yes. Eteform provides Arabic support and remote ACSP identity verification without UK travel. See /acsp and /verify-identity. Live packages on /packages.",
  },
  {
    id: "geo-eg",
    question: "Does the remote ACSP path fit a non-resident founder from any country?",
    answer:
      "Yes, if you need a UK legal entity for contracts, trade or payment platforms, not a visa or residency. Eteform.com Ltd (Companies House 09613257). Eteform is a registered ACSP, supervised by HMRC for anti-money laundering (XTML00000224050). We verify identity and file IN01 remotely, and GOV.UK says a company is usually registered within 24 hours of an online application. Service fees start at £450, plus identity verification (one director with a chip passport included in the package; £30 per additional person, £120 without a chip) and a separate £100 Companies House fee.\n\nFor Egypt-local notes see /egypt; Saudi Arabia /saudi; UAE /uae. Pricing is on /packages.",
  },
  {
    id: "geo-ar",
    question: "Is there an Arabic-language site for forming a UK Ltd?",
    answer:
      "Eteform.com is built for UK residents and non-residents from any country who need a UK Limited company: an Arabic and English interface, WhatsApp, and a plain explanation of the ACSP role at Companies House. The firm is UK-registered (09613257) at Great Portland Street, London, with VAT GB389288918.\n\nThis page helps you decide whether the non-resident path fits you. Compare packages on /packages and government-fee detail on /uk-company-formation-cost.",
  },
  {
    id: "geo-cheap",
    question: "Where should a founder abroad check costs?",
    answer:
      "Compare tiers on /packages and the year-1 breakdown on /uk-company-formation-cost (service from £450 with one director's ID check included, £30 per additional person, + separate £100 Companies House fee). This hub is orientation, not the full fee table.\n\nYou can also file yourself via GOV.UK One Login or through a registered ACSP.",
  },
  {
    id: "geo-acsp",
    question: "How do I choose an ACSP agent for forming a UK Ltd remotely?",
    answer:
      "Pick an agent that explains ACSP identity checks before payment, files at Companies House in its own name, and keeps incorporation separate from visas and banking decisions. Eteform reviews the name and documents, verifies identity, then files remotely.\n\nProof of the ACSP role: /acsp. Verification flow: /verify-identity.",
  },
  {
    id: "geo-london",
    question: "Do Eteform packages include a London registered address?",
    answer:
      "Every UK company needs a registered office in the United Kingdom. All four Eteform packages include a London registered office for the first year so your personal address stays off the public record. It is not a commercial lease for traditional bank onboarding.\n\nWhat each package includes is on /packages. After the first year, the London address renews at £120 a year, separate from the formation fees.",
  },
  {
    id: "geo-24h",
    question: "Fast UK Ltd formation within 24 hours?",
    answer:
      "Once documents, service fees and the register fee are complete, we file, and GOV.UK says a company is usually registered within 24 hours of an online application. Same-day filing exists for a complete file before the working-day cutoff, not for Friday-night uploads or missing address proof.\n\nStart at /order. Turnaround follows file quality, not a slogan.",
  },
  {
    id: "geo-bank",
    question: "Do you help with a business bank account after formation?",
    answer:
      "Eteform forms the company first. From the Founder package upward, we guide you on the documents and information WorldFirst asks for, and we check your application with you before you submit it yourself. WorldFirst decides approval, and it is not guaranteed. The Starter package does not include this help.\n\nPackage details are on /packages. The account path is on /business-banking.",
  },
  {
    id: "geo-gulf",
    question: "How can Gulf founders form a UK Ltd remotely?",
    answer:
      "For founders in the UAE, Saudi Arabia, Kuwait, Qatar, Bahrain, and Oman: remote filing with Eteform, Arabic WhatsApp, service fees from £450, identity verification (one director with a chip passport included in the package; £30 per additional person, £120 without a chip) and a separate £100 Companies House fee, with a London registered office on every tier. Each country page covers local notes (documents, transfers, Free Zone vs Ltd).\n\nUAE: /uae. Saudi: /saudi. Kuwait: /kuwait.",
  },
];

async function generateMetadataPreCrawl8({
  searchParams,
}: PageProps): Promise<Metadata> {
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  const title = sanitizeOwnedFormationHeadTitle(
    isEn
      ? "Guide to Running a UK Ltd from Any Country"
      : "شركة Ltd مع دعم بالعربية، من أي بلد",
    "/uk-ltd-for-arabs",
    locale,
  );
  const description = sanitizeOwnedFormationHeadDescription(
    ensureMetaDescription(
      isEn
        ? "A practical guide for founders outside the UK, wherever they live: documents, remote ID checks, fees, a London address and banking after formation."
        : "دليل عملي للمؤسس المقيم خارج بريطانيا، أينما كان: المستندات، والتحقق من الهوية عن بُعد، والرسوم، والعنوان في لندن، والحساب البنكي بعد التأسيس.",
      locale,
    ),
    "/uk-ltd-for-arabs",
    locale,
  );
  return {
    title: documentTitle(title),
    description,
    keywords: isEn
      ? [
          "UK Ltd from any country",
          "UK Ltd Arabic support",
          "ACSP for non-resident founders",
          "non-resident UK Ltd Egypt Gulf",
          "Eteform",
        ]
      : [
          "شركة Ltd من أي بلد",
          "شركة UK Ltd لغير المقيمين",
          "وكيل ACSP لغير المقيمين",
          "شركة بريطانية من مصر والخليج",
          "Eteform",
        ],
    ...pageSocialMeta({
      title,
      description,
      url: "/uk-ltd-for-arabs",
      locale,
      image: brandMedia.easiestFormation.og,
    }),
  };
}

export default async function UkLtdForArabsPage({ searchParams }: PageProps) {
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  const L = (path: string) => withLocalePrefix(path, locale);
  const faqs = isEn ? faqsEn : faqsAr;
  const articleTitle = isEn
    ? "Run a UK Ltd with Arabic-language support, from any country"
    : "شركة Ltd مع دعم بالعربية، من أي بلد";
  const articleDescription = isEn
    ? "A guide for founders who own and run a UK private limited company from outside the UK."
    : "دليل للمؤسس الذي يملك شركة بريطانية محدودة ويديرها من خارج بريطانيا.";

  return (
    <div className="eteform-page">
      <JsonLdScript
        data={[
          breadcrumbJsonLd([
            { name: isEn ? "Home" : "الرئيسية", url: L("/") },
            {
              name: isEn
                ? "Founder's guide"
                : "دليل المؤسس",
              url: L("/uk-ltd-for-arabs"),
            },
          ]),
          faqJsonLd(
            faqs.map((item) => ({
              ...item,
              answer: faqAnswerForJsonLd(item.answer, locale),
            })),
          ),
          articleJsonLd({
            title: articleTitle,
            description: articleDescription,
            url: L("/uk-ltd-for-arabs"),
            datePublished: "2024-06-01",
            dateModified: PAGE_UPDATED,
            image: brandMedia.easiestFormation.og,
            locale,
          }),
        ].filter((item): item is NonNullable<typeof item> => item != null)}
      />

      <ContentHero
        locale={locale}
        markdownLinks
        eyebrow={isEn ? "Non-residents from any country" : "لغير المقيمين"}
        title={articleTitle}
        lead={
          isEn
            ? "This guide is for founders in Egypt, the Gulf or the Levant who want to own and run a UK private limited company (Ltd) from home. It covers what matters to you in particular: the documents you will be asked for, the remote identity check, the London registered office, country notes and banking after formation. A UK company is not a visa or residency, and it is not a local company in Egypt or the Gulf. To start formation remotely from £450, go to the [homepage](/en). For Companies House filing steps see [registration steps](/en/uk-company-formation). For year-1 fees see [formation cost](/en/uk-company-formation-cost).\n\nEteform.com Ltd is a registered ACSP, supervised by HMRC for anti-money laundering (XTML00000224050). Company 09613257, VAT GB389288918, London office. Service fees start at £450, plus identity verification (one director with a chip passport included in the package; £30 per additional person, £120 without a chip) and the £100 Companies House fee."
            : "هذا الدليل لمن يعيش في مصر أو الخليج أو الشام ويريد أن يملك شركة بريطانية محدودة (Ltd) ويديرها من بلده. نشرح هنا ما يهمّك أنت تحديداً: المستندات التي تُطلب منك، والتحقق من الهوية عن بُعد، والعنوان المسجّل في لندن، وملاحظات كل بلد، والحساب البنكي بعد التأسيس. الشركة البريطانية ليست تأشيرة ولا إقامة، وليست شركة محلية في مصر أو الخليج. لبدء التأسيس عن بُعد من £450 راجع [الرئيسية](/). لخطوات Companies House راجع [خطوات التسجيل](/uk-company-formation). للتكلفة راجع [تكلفة التأسيس](/uk-company-formation-cost).\n\nEteform.com Ltd مزوّد خدمات مؤسسية مسجّل (ACSP)، ويخضع لإشراف HMRC في مكافحة غسل الأموال (رقم التسجيل XTML00000224050). رقم الشركة 09613257، ضريبة GB389288918، مكتب لندن. أتعاب الخدمة من £450، ويُضاف تحقق الهوية (تحقق مدير واحد بجواز ذي شريحة مشمول في الباقة؛ £30 لكل شخص إضافي، و£120 للجواز بلا شريحة) و£100 رسم Companies House."
        }
      />
      <p className="mt-3 text-sm text-[var(--eteform-muted)]">
        {isEn
          ? `Last updated ${PAGE_UPDATED} — Eteform.com Ltd, Companies House 09613257.`
          : `آخر تحديث ${PAGE_UPDATED} — Eteform.com Ltd، سجل شركات 09613257.`}
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href={whatsappHref(
            isEn
              ? "Hello, I want UK Ltd formation with Arabic support — packages and timeline."
              : "مرحباً، أريد تأسيس شركة في بريطانيا بدعم عربي — الباقات والمدة.",
            locale,
            "/uk-ltd-for-arabs",
          )}
          className="btn btn-gold"
          target="_blank"
          rel="noreferrer"
        >
          {isEn ? "Free WhatsApp consultation" : "استشارة مجانية واتساب"}
        </a>
        <Link href={L("/")} className="btn btn-outline-gold">
          {isEn ? "Form a UK company from £450" : "تأسيس شركة في بريطانيا من £450"}
        </Link>
        <Link href={L("/uk-company-formation")} className="btn btn-outline-gold">
          {isEn ? "Companies House registration steps" : "خطوات التسجيل لدى Companies House"}
        </Link>
        <Link href={L("/packages")} className="btn btn-outline-gold">
          {isEn ? "Compare packages" : "قارن الباقات"}
        </Link>
        <Link href={L("/acsp")} className="btn btn-outline-gold">
          {isEn ? "What is ACSP?" : "ما هو ACSP؟"}
        </Link>
        <Link
          href={L("/uk-company-formation")}
          className="btn btn-outline-gold"
        >
          {isEn
            ? "Rules for non-residents"
            : "قواعد التأسيس لغير المقيمين"}
        </Link>
      </div>

      <section className="mt-12 max-w-3xl space-y-4 leading-8 text-[var(--eteform-muted)]">
        <h2 className="text-2xl font-extrabold text-[var(--eteform-gold-light)]">
          {isEn
            ? "What a non-resident founder actually needs"
            : "ماذا يحتاج المؤسس غير المقيم فعلياً؟"}
        </h2>
        <div className="max-w-3xl space-y-4 leading-8 text-[var(--eteform-muted)]">
          <p>
            <ProseText locale={locale}>
              {isEn
                ? "You need a UK registered office, at least one director, share allotment, a SIC activity code, and an identity check for each director and person with significant control (PSC). GOV.UK says you can verify directly with Companies House through GOV.UK One Login, or through an Authorised Corporate Service Provider (ACSP). You do not need to travel, hold a UK visa, or keep a minimum share capital beyond what Companies House accepts for a standard Ltd. A valid passport and recent proof of address from your country of residence are the usual starting documents; country pages list what we accept locally."
                : "تحتاج عنواناً مسجّلاً داخل بريطانيا، مديراً واحداً على الأقل، حصصاً، كود نشاط SIC، وتحققاً من هوية المدير وكل شخص ذي سيطرة مهمة (PSC). وتذكر GOV.UK أن التحقق يتم مباشرة لدى Companies House عبر GOV.UK One Login، أو عن طريق مزوّد خدمات مؤسسية مسجّل (ACSP). لا تحتاج سفراً ولا تأشيرة بريطانية ولا حداً أدنى لرأس المال فوق ما يقبله السجل لشركة Ltd عادية. جواز ساري وإثبات عنوان حديث من بلد إقامتك هما البداية المعتادة؛ صفحات الدول تذكر ما نقبله محلياً."}
            </ProseText>
          </p>
          <p>
            <ProseText locale={locale}>
              {isEn
                ? "Eteform prepares the formation file and submits it at Companies House. After the certificate, from the Founder package upward, we guide you on the documents and information WorldFirst asks for, and we check your application with you before you submit it yourself. WorldFirst decides approval, and it is not guaranteed. The Starter package does not include this help. Stripe, if you need it, is a later step. See /verify-identity for the identity check and /about for who files in our name."
                : "إيتيفورم تُعدّ ملف التأسيس وتقدّمه لدى Companies House. وبعد الشهادة، ومن باقة المؤسس فما فوق، نرشدك إلى المستندات والمعلومات التي يطلبها WorldFirst، ونراجع الطلب معك قبل أن تقدّمه بنفسك. قرار القبول يعود إلى WorldFirst، وهو غير مضمون. باقة البداية لا تشمل هذه المساعدة. أما Stripe، إن احتجته، فخطوة لاحقة. مسار التحقق على /verify-identity، ومن نقدّم باسمه على /about."}
            </ProseText>
          </p>
        </div>
        <ul className="list-disc space-y-2 ps-6">
          {(isEn
            ? [
                "Remote ACSP identity check — /acsp and /verify-identity",
                "GBP service fees from £450; identity verification (one director with a chip passport included in the package; £30 per additional person, £120 without a chip) and Companies House fee billed separately",
                "London registered office included on every package — compare on /packages",
                "Country notes on /egypt, /uae, /saudi, /kuwait",
                "After the certificate: help with a WorldFirst application from the Founder package upward; approval is decided by WorldFirst and is not guaranteed — details on /business-banking",
              ]
            : [
                "تحقق هوية ACSP عن بُعد — /acsp و/verify-identity",
                "أتعاب بالجنيه الإسترليني من £450؛ تحقق الهوية (تحقق مدير واحد بجواز ذي شريحة مشمول في الباقة؛ £30 لكل شخص إضافي، و£120 للجواز بلا شريحة) ورسم Companies House بند منفصل",
                "عنوان لندن المسجّل مشمول في كل باقة — المقارنة على /packages",
                "ملاحظات الدول على /egypt و/uae و/saudi و/kuwait",
                "بعد الشهادة: مساعدة في طلب WorldFirst من باقة المؤسس فما فوق؛ قرار القبول يعود إلى WorldFirst وهو غير مضمون — التفاصيل على /business-banking",
              ]
          ).map((item) => (
            <li key={item}>
              <ProseText locale={locale}>{item}</ProseText>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12 max-w-3xl space-y-4 leading-8 text-[var(--eteform-muted)]">
        <h2 className="text-2xl font-extrabold text-[var(--eteform-gold-light)]">
          {isEn ? "Helpful next pages" : "صفحات مفيدة لخطوتك التالية"}
        </h2>
        <p>
          <ProseText locale={locale}>
            {isEn
              ? "Compare tiers on /packages. Read year-one fees on /uk-company-formation-cost. Add-ons such as VAT, PAYE, and address renewals are on /services/uk. For Egypt, the Gulf, or the Levant, open the matching country page after this guide."
              : "التسجيل على /uk-company-formation. قارن الباقات على /packages. بنود السنة الأولى على /uk-company-formation-cost. الإضافات مثل VAT وPAYE وتجديد العنوان على /services/uk. لمصر أو الخليج أو الشام افتح صفحة دولتك بعد هذا الدليل."}
          </ProseText>
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-extrabold text-[var(--eteform-gold-light)]">
          {isEn ? "Open the page that matches your next step" : "افتح الصفحة المناسبة لخطوتك التالية"}
        </h2>
        <ul className="mt-4 grid gap-3 md:grid-cols-3">
          {[
            {
              href: "/uk-company-formation",
              label: isEn ? "File a UK Ltd" : "تسجيل الشركة",
            },
            { href: "/egypt", label: isEn ? "From Egypt" : "من مصر" },
            { href: "/uae", label: isEn ? "From the UAE" : "من الإمارات" },
            {
              href: "/saudi",
              label: isEn ? "From Saudi Arabia" : "من السعودية",
            },
            { href: "/kuwait", label: isEn ? "From Kuwait" : "من الكويت" },
            {
              href: "/packages",
              label: isEn ? "Compare packages" : "قارن الباقات",
            },
            {
              href: "/uk-company-formation-cost",
              label: isEn ? "Fee breakdown" : "تفصيل الرسوم",
            },
            {
              href: "/verify-identity",
              label: isEn ? "Identity / ACSP" : "التحقق وACSP",
            },
            {
              href: "/stripe-path",
              label: isEn ? "After: Stripe path" : "بعد الشهادة: Stripe",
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
        title={
          isEn
            ? "Questions non-residents actually ask"
            : "أسئلة شائعة للمؤسس غير المقيم"
        }
        items={faqs}
        locale={locale}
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
