import "@/styles/pages/identity-verification.css";
import { isDisposableEmail } from "@/lib/disposable-email";
import { requireRecaptcha } from "@/server/security/recaptcha";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthError } from "next-auth";
import { auth, signIn } from "@/server/auth";
import {
  JsonLdScript,
  breadcrumbJsonLd,
  faqJsonLd,
  howToJsonLd,
  serviceJsonLd,
} from "@/components/seo/json-ld";
import IdentityVerificationForm from "@/components/marketing/identity-verification-form";
import { IdvukReferral } from "@/components/marketing/idvuk-referral";
import { ProseText } from "@/components/site/content-page";
import { normalizePaymentBrandProse } from "@/lib/brand-prose";
import { linkifiedPlainText } from "@/lib/linkify-internal-paths";
import { getRequestLocale, withLocalePrefix } from "@/lib/i18n";
import { ensureMetaDescription, pageSocialMeta } from "@/lib/seo";
import { isNextRedirect } from "@/lib/is-next-redirect";
import { siteConfig } from "@/lib/site";
import {
  createGuestIdentityVerificationOrder,
  GuestCheckoutError,
} from "@/server/services/guest-checkout";
import { identityVerificationOrderSchema } from "@/lib/validation/misc";
import { EXPRESS_IDENTITY_VERIFICATION_FEE_GBP } from "@/lib/pricing";
import { parseIdentityVerificationVariant } from "@/lib/identity-verification-products";
import { APP_RATE, clientIpForLimit, rateLimit } from "@/server/security/rate-limit";
import { looksLikeCheckoutSpamName } from "@/lib/checkout-spam";
import { applyVisEnMeta } from "@/lib/vis-en";

const SLUG = "identity-verification";
const PRICE_GBP = 30;
const EXPRESS_GBP = EXPRESS_IDENTITY_VERIFICATION_FEE_GBP;
const UPDATED = "2026-11-02";

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

async function generateMetadataPreVisEn({
  searchParams,
}: PageProps): Promise<Metadata> {
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  const title = isEn
    ? "Companies House identity verification"
    : "التحقق من الهوية لدى Companies House";
  const description = ensureMetaDescription(
    isEn
      ? `Verify one director or PSC online with Eteform as a registered ACSP. £${PRICE_GBP} Standard (estimated 3 working days) or £${EXPRESS_GBP} Express (target 30 minutes, subject to eligibility, document compatibility and service availability) — English passport details, secure link after payment, ID + proof of address + selfie. Separate from formation packages and Companies House filing fees.`
      : `تحقق هوية مدير أو PSC أونلاين عبر Eteform، مزوّد خدمات مؤسسية مسجّل (ACSP). £${PRICE_GBP} قياسي (3 أيام عمل) أو £${EXPRESS_GBP} مستعجل (المدة المستهدفة 30 دقيقة، حسب الأهلية وتوافق المستندات وتوفر الخدمة) — بيانات الجواز بالإنجليزية، رابط آمن بعد الدفع، هوية + إثبات عنوان + صورة حية. منفصل عن باقات التأسيس ورسوم Companies House.`,
    locale,
  );
  return {
    title,
    description,
    keywords: isEn
      ? [
          "paid director identity check",
          "PSC identity check fee",
          "Companies House IDV product",
          "standalone identity verification",
          "pay for director IDV",
        ]
      : [
          "رسوم تحقق هوية مدير",
          "تحقق هوية PSC مدفوع",
          "منتج تحقق هوية منفصل",
          "تحقق هوية بدون باقة تأسيس",
          "خدمة تحقق هوية مدفوعة",
        ],
    ...pageSocialMeta({
      title,
      description,
      url: `/${SLUG}`,
      locale,
    }),
  };
}

async function submitIdentityVerificationOrder(formData: FormData) {
  "use server";

  const locale = formData.get("locale") === "en" ? "en" : "ar";
  const isEn = locale === "en";
  const raw = {
    clientName: String(formData.get("clientName") || ""),
    clientEmail: String(formData.get("clientEmail") || ""),
    clientPhone: String(formData.get("clientPhone") || ""),
    clientCountry: String(formData.get("clientCountry") || ""),
    locale,
    variant: parseIdentityVerificationVariant(formData.get("variant")),
  };

  const backTo = `/${SLUG}`;

  const ip = await clientIpForLimit();
  const limited = rateLimit(`guest-order-ip:${ip}`, APP_RATE.guestOrderLaunch);
  if (!limited.ok) {
    redirect(
      `${backTo}?error=${encodeURIComponent(
        isEn ? "Too many attempts — try later" : "محاولات كثيرة — حاول لاحقاً",
      )}`,
    );
  }

  if (
    looksLikeCheckoutSpamName(raw.clientName) ||
    looksLikeCheckoutSpamName(String(formData.get("companyName") || ""))
  ) {
    redirect(
      `${backTo}?error=${encodeURIComponent(
        isEn ? "Check the form fields" : "راجع حقول النموذج",
      )}`,
    );
  }

  const captcha = await requireRecaptcha(formData.get("recaptchaToken"), {
    action: "identity_verification",
    locale,
    force: true,
  });
  if (!captcha.ok) {
    redirect(
      `${backTo}?error=${encodeURIComponent(captcha.error)}`,
    );
  }

  if (isDisposableEmail(raw.clientEmail)) {
    redirect(
      `${backTo}?error=${encodeURIComponent(
        isEn ? "Use a permanent email address" : "استخدم بريداً دائماً",
      )}}`,
    );
  }


  const parsed = identityVerificationOrderSchema.safeParse(raw);
  if (!parsed.success) {
    redirect(
      `${backTo}?error=${encodeURIComponent(
        isEn ? "Check the form fields" : "راجع حقول النموذج",
      )}`,
    );
  }

  const session = await auth();

  try {
    const result = await createGuestIdentityVerificationOrder({
      ...parsed.data,
      authenticatedUserId: session?.user?.id,
      variant: parsed.data.variant,
    });

    if (result.newAccountPassword) {
      try {
        await signIn("client-login", {
          email: parsed.data.clientEmail,
          password: result.newAccountPassword,
          redirectTo: `/dashboard/invoices/${result.invoice.id}`,
        });
      } catch (error) {
        if (isNextRedirect(error)) throw error;
        if (!(error instanceof AuthError)) throw error;
        redirect(
          `/login?callbackUrl=${encodeURIComponent(`/dashboard/invoices/${result.invoice.id}`)}`,
        );
      }
    } else {
      redirect(`/dashboard/invoices/${result.invoice.id}`);
    }
  } catch (error) {
    if (isNextRedirect(error)) throw error;
    if (error instanceof GuestCheckoutError) {
      if (error.code === "ACCOUNT_EXISTS") {
        redirect(
          `/login?callbackUrl=${encodeURIComponent(backTo)}&notice=${encodeURIComponent(
            isEn
              ? "An account already exists for this email — log in to continue"
              : "يوجد حساب مسجّل بهذا البريد — سجّل الدخول للمتابعة",
          )}`,
        );
      }
      redirect(`${backTo}?error=${encodeURIComponent(error.message)}`);
    }
    console.error("submitIdentityVerificationOrder", error);
    redirect(
      `${backTo}?error=${encodeURIComponent(
        isEn ? "Something went wrong — try again" : "حدث خطأ — حاول مجدداً",
      )}`,
    );
  }
}

export default async function IdentityVerificationPage({
  searchParams,
}: PageProps) {
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  const L = (path: string) => withLocalePrefix(path, locale);
  const sp = await searchParams;
  const error = typeof sp.error === "string" ? sp.error : undefined;
  const optionRaw = Array.isArray(sp.option) ? sp.option[0] : sp.option;
  const initialVariant = parseIdentityVerificationVariant(optionRaw);
  const session = await auth();
  const orderHref = (option: "standard" | "express") =>
    `${L(`/${SLUG}`)}?option=${option}#idv-order`;

  const title = isEn
    ? "Companies House identity verification"
    : "التحقق من الهوية لدى Companies House";
  const lead = isEn
    ? "A paid electronic identity check for one director or person with significant control (PSC). Eteform.com Ltd completes the check as a registered ACSP so your Companies House file can move forward."
    : "فحص هوية إلكتروني مدفوع لمدير واحد أو شخص ذي سيطرة جوهرية (PSC). تنفّذه Eteform.com Ltd بصفتها مزوّد خدمات مؤسسية مسجّلاً (ACSP) حتى يتقدّم ملفك لدى Companies House.";

  const whoNeeds = isEn
    ? [
        "Directors or PSCs who need identity verification through a registered ACSP before filing",
        "Founders already ordering UK Ltd formation with Eteform who prefer our secure check instead of self-verifying on GOV.UK",
        "Existing clients who need a fresh verification for a new appointment or filing that requires a verified identity",
      ]
    : [
        "المديرون أو الأشخاص ذوو السيطرة الجوهرية (PSC) الذين يحتاجون تحقق هوية عبر وكيل ACSP قبل التقديم",
        "مؤسسون يطلبون تأسيس UK Ltd مع Eteform ويفضّلون الفحص الآمن معنا بدل التحقق الذاتي على GOV.UK",
        "عملاء حاليون يحتاجون تحققاً جديداً لتعيين أو ملف يتطلب هوية موثّقة",
      ];

  const whatYouGet = isEn
    ? [
        `Identity verification for one person to Companies House / ACSP standards — £${PRICE_GBP} Standard (estimated 3 working days) or £${EXPRESS_GBP} Express (target 30 minutes, subject to eligibility, document compatibility and service availability)`,
        "Certified translation of identity and address documents when the ACSP check needs it — charged separately at £25 per page (up to 250 words; Express +£15 for 24 hours), not included in the verification fee",
        "A private secure link after payment to complete the check online",
        "Confirmation recorded on your Eteform ACSP file for filing and Personal Code follow-up",
        "Team follow-up if your file is marked for manual review in UK business hours",
      ]
    : [
        `تحقق هوية لشخص واحد وفق معايير Companies House / ACSP — £${PRICE_GBP} قياسي (3 أيام عمل) أو £${EXPRESS_GBP} مستعجل (المدة المستهدفة 30 دقيقة، حسب الأهلية وتوافق المستندات وتوفر الخدمة)`,
        "ترجمة معتمدة لمستندات الهوية وإثبات العنوان عندما يحتاجها فحص ACSP — منفصلة بسعر £25 للصفحة (حتى 250 كلمة؛ المستعجل +£15 خلال 24 ساعة) وغير مشمولة في رسم التحقق",
        "رابط خاص وآمن بعد الدفع لإكمال الفحص أونلاين",
        "تسجيل النتيجة في ملف ACSP لديك للتقديم ومتابعة Personal Code",
        "متابعة من الفريق إذا وُضع الملف للمراجعة اليدوية خلال ساعات العمل البريطانية",
      ];

  const arabicDocsPoints = isEn
    ? [
        {
          title: "Arabic and non-English documents",
          body: "If your passport is clear but your proof of address is in Arabic, many English-only portals delay the check. When translation is required, we can arrange a certified translation of your identity and address documents, charged separately at £25 per page (up to 250 words; Express +£15 for 24 hours).",
        },
        {
          title: "ACSP verification for non-residents",
          body: "Eteform.com Ltd is a registered Companies House ACSP and formation agent (09613257). We complete the identity check, record the result on your file, and issue your Personal Code — without requiring a UK mobile number for GOV.UK text messages.",
        },
        {
          title: "Personal Code, within 3 working days (Standard) or 30 minutes (Express)",
          body: "With a valid passport and acceptable proof of address, we handle the verification for you. After payment and the live selfie, we issue your Companies House Personal Code in an estimated 3 working days on Standard, or with a 30-minute target on Express (subject to eligibility, document compatibility and service availability).",
        },
        {
          title: "Founders from many countries",
          body: "We complete identity checks for non-resident founders from Egypt, the Gulf, the Levant, Syria, Iraq, Yemen, Sudan and elsewhere when a valid passport and acceptable proof of address are provided. Certified translation is available when needed, charged separately at £25 per page.",
        },
      ]
    : [
        {
          title: "مستندات بالعربية أو بغير الإنجليزية",
          body: "إذا كان جواز السفر واضحاً وإثبات العنوان بالعربية، تتأخر كثير من البوابات الإنجليزية. وعند الحاجة إلى ترجمة، نوفّر ترجمة معتمدة لمستندات الهوية وإثبات العنوان بسعر منفصل £25 للصفحة (حتى 250 كلمة؛ المستعجل +£15 خلال 24 ساعة).",
        },
        {
          title: "تحقق عبر وكيل ACSP لغير المقيمين",
          body: "Eteform.com Ltd وكيل ACSP ووكيل تأسيس مسجّل لدى Companies House برقم 09613257. نُكمل تحقق الهوية، ونسجّل النتيجة في ملفك، ونُصدر رمز Personal Code، دون اشتراط رقم هاتف بريطاني لرسائل GOV.UK.",
        },
        {
          title: "Personal Code خلال مدة تقديرية 3 أيام عمل (قياسي) أو مدة مستهدفة 30 دقيقة (مستعجل، حسب الأهلية وتوافق المستندات وتوفر الخدمة) بعد الدفع",
          body: "إذا كان جواز السفر سارياً وإثبات العنوان مقبولاً، نتولى التحقق عنك. بعد الدفع وإكمال الصورة الحية نُصدر رمز Personal Code خلال مدة تقديرية 3 أيام عمل (قياسي) أو مدة مستهدفة 30 دقيقة (مستعجل، حسب الأهلية وتوافق المستندات وتوفر الخدمة).",
        },
        {
          title: "مؤسسون من دول كثيرة",
          body: "نُكمل تحقق الهوية لمؤسسين غير مقيمين من مصر والخليج والشام وسوريا والعراق واليمن والسودان وغيرها، عند تقديم جواز ساري وإثبات عنوان مقبول. وتتوفر ترجمة معتمدة عند الحاجة بسعر منفصل £25 للصفحة.",
        },
      ];

  const beforeYouPay = isEn
    ? [
        "Valid passport (preferred) or another accepted photo ID for your country",
        "Proof of address from the last 3 months showing your name and current address",
        "Ability to complete a live selfie / liveness check on your phone or computer",
        "Full name in English letters exactly as printed on your passport",
      ]
    : [
        "جواز سفر ساري (الأفضل) أو مستند هوية بصورة مقبول في بلدك",
        "إثبات عنوان خلال آخر 3 أشهر يظهر اسمك وعنوانك الحالي",
        "إمكانية إكمال صورة حية / فحص الحضور على الجوال أو الحاسوب",
        "الاسم الكامل بالحروف الإنجليزية كما في جواز السفر حرفاً بحرف",
      ];

  const steps = isEn
    ? [
        {
          title: "Enter your details in English",
          body: "Full name exactly as on your passport, email, WhatsApp phone, and country of residence.",
        },
        {
          title: `Pay the fee: £${PRICE_GBP} Standard or £${EXPRESS_GBP} Express`,
          body: "Secure online payment. Formation packages and Companies House filing fees are always separate.",
        },
        {
          title: "Complete the secure check",
          body: "You receive a private link to upload your identity document, proof of address, and a live selfie.",
        },
        {
          title: "Receive your Personal Code",
          body: "With a valid passport and proof of address, we handle the verification for you. Your Personal Code is issued in an estimated 3 working days on Standard, or with a 30-minute target on Express (subject to eligibility, document compatibility and service availability) after payment.",
        },
      ]
    : [
        {
          title: "أدخل بياناتك بالإنجليزية",
          body: "الاسم الكامل كما في جواز السفر، والبريد الإلكتروني، ورقم واتساب، وبلد الإقامة.",
        },
        {
          title: `ادفع الرسوم: £${PRICE_GBP} قياسي أو £${EXPRESS_GBP} مستعجل`,
          body: "الدفع آمن عبر الإنترنت. باقات التأسيس ورسوم Companies House منفصلة دائماً.",
        },
        {
          title: "أكمل الفحص الآمن",
          body: "يصلك رابط خاص لرفع مستند الهوية وإثبات العنوان والصورة الحية.",
        },
        {
          title: "استلم Personal Code",
          body: "بجواز سفر ساري وإثبات عنوان مقبول، نتولى التحقق عنك، ويُصدر Personal Code خلال مدة تقديرية 3 أيام عمل (قياسي) أو مدة مستهدفة 30 دقيقة (مستعجل، حسب الأهلية وتوافق المستندات وتوفر الخدمة) بعد الدفع.",
        },
      ];

  const faqs = isEn
    ? [
        {
          id: "idv-what",
          question: "What is this identity verification service?",
          answer:
            "A paid electronic identity verification for one person, carried out by Eteform.com Ltd as a registered ACSP. After payment you receive a private link to complete ID, address proof, and selfie checks.",
        },
        {
          id: "idv-price",
          question: "What do £30 Standard and £60 Express include — and what is separate?",
          answer:
            "Standard is £30 per person, completed within 3 working days. Express is £60 per person, paid in full, with a 30-minute target, subject to eligibility, document compatibility and service availability. Both cover verification for one person, the secure online check, and team follow-up if the file needs review. Companies House filing fees and UK Ltd formation packages are separate — compare them on /packages.",
        },
        {
          id: "idv-express",
          question: "What is Express identity verification?",
          answer:
            "Express is £60 per person, paid in full, and the check is with a 30-minute target, subject to eligibility, document compatibility and service availability. Standard is £30 per person, completed within 3 working days. The same prices apply whatever passport you hold. Identity verification is charged separately from formation packages, and certified translation, if needed, is a separate £25 per page.",
        },
        {
          id: "idv-vs-guide",
          question: "Is this the free Personal Code guide?",
          answer:
            "No. The free walkthrough at /verify-identity explains how to get a Companies House Personal Code yourself on GOV.UK. This page is the paid ACSP verification service when you want Eteform to verify your identity.",
        },
        {
          id: "idv-english",
          question: "Why must I enter details in English?",
          answer:
            "Companies House and ACSP filings use Latin-script English names and addresses. Enter your name exactly as printed on your passport in English letters — Arabic script in the name field can delay or reject the check.",
        },
        {
          id: "idv-docs",
          question: "Which documents will I need?",
          answer:
            "Typically a valid passport (or accepted national ID), recent proof of address, and a live selfie. The order form updates accepted documents when you choose your country of residence.",
        },
        {
          id: "idv-time",
          question: "How long does it take?",
          answer:
            "With a valid passport and acceptable proof of address, we handle the verification for you and issue your Personal Code in an estimated 3 working days on Standard, or with a 30-minute target on Express (subject to eligibility, document compatibility and service availability) after payment, including the live selfie step.",
        },
        {
          id: "idv-arabic-translation",
          question: "Do you translate Arabic identity documents?",
          answer:
            "Yes when translation is required for the ACSP check. Certified translation of identity and address documents is not included in the verification fee: it is charged separately at £25 per page (up to 250 words; Express +£15 for 24 hours), the same as any other document, on /certified-translation.",
        },
        {
          id: "idv-nationalities",
          question: "Can founders from Syria, Iraq, Yemen or Sudan verify?",
          answer:
            "Yes. With a valid passport and acceptable recent proof of address, we handle the verification for you, and we issue the Personal Code in an estimated 3 working days on Standard, or with a 30-minute target on Express (subject to eligibility, document compatibility and service availability) after payment. Certified translation is available when needed, charged separately at £25 per page.",
        },
        {
          id: "idv-formation",
          question: "Do I still need this if I am ordering formation?",
          answer:
            "Identity verification is required for directors/PSCs on many filings. If you order a formation package, identity verification is handled as part of that file (charged separately from the package: £30 per person Standard or £60 per person Express). Use this page when you need verification on its own.",
        },
      ]
    : [
        {
          id: "idv-what",
          question: "ما خدمة تحقق الهوية هذه؟",
          answer:
            "تحقق هوية إلكتروني مدفوع لشخص واحد، تنفّذه Eteform.com Ltd بصفتها ACSP مسجّلاً. بعد الدفع يصلك رابط خاص لإكمال فحص الهوية وإثبات العنوان والصورة الحية.",
        },
        {
          id: "idv-price",
          question: "ماذا يشمل £30 قياسي و£60 مستعجل — وما المنفصل؟",
          answer:
            "القياسي £30 للشخص ويُنجَز خلال 3 أيام عمل. المستعجل £60 للشخص يُدفع كاملاً ومدته المستهدفة 30 دقيقة حسب الأهلية وتوافق المستندات وتوفر الخدمة. وكلاهما يشمل التحقق لشخص واحد، والفحص الآمن أونلاين، ومتابعة من الفريق إذا احتاج الملف مراجعة. رسوم Companies House وباقات تأسيس UK Ltd منفصلة — قارنها على /packages.",
        },
        {
          id: "idv-express",
          question: "ما التحقق المستعجل من الهوية؟",
          answer:
            "المستعجل £60 للشخص، يُدفع كاملاً والمدة المستهدفة للفحص 30 دقيقة حسب الأهلية وتوافق المستندات وتوفر الخدمة. القياسي £30 للشخص ويُنجَز خلال 3 أيام عمل. الأسعار نفسها مهما كان نوع جواز السفر. تحقق الهوية منفصل عن باقات التأسيس، والترجمة المعتمدة عند الحاجة منفصلة بسعر £25 للصفحة.",
        },
        {
          id: "idv-vs-guide",
          question: "هل هذه صفحة دليل Personal Code المجاني؟",
          answer:
            "لا. الدليل المجاني على /verify-identity يشرح كيف تحصل على Personal Code بنفسك عبر GOV.UK. هذه الصفحة هي خدمة التحقق المدفوعة عبر ACSP عندما تريد أن تتحقق Eteform من هويتك.",
        },
        {
          id: "idv-english",
          question: "لماذا يجب إدخال البيانات بالإنجليزية؟",
          answer:
            "ملفات Companies House وACSP تعتمد الأسماء والعناوين بالحروف الإنجليزية اللاتينية. اكتب اسمك كما يظهر في جواز السفر بالإنجليزية حرفاً بحرف — كتابة الاسم بالعربية قد تؤخر التحقق أو ترفضه.",
        },
        {
          id: "idv-docs",
          question: "ما المستندات التي سأحتاجها؟",
          answer:
            "عادة جواز سفر ساري (أو هوية وطنية مقبولة)، إثبات عنوان حديث، وصورة حية. نموذج الطلب يحدّث المستندات المقبولة عند اختيار بلد الإقامة.",
        },
        {
          id: "idv-time",
          question: "كم يستغرق التحقق؟",
          answer:
            "إذا كان جواز السفر سارياً وإثبات العنوان مقبولاً، نتولى التحقق عنك ونُصدر Personal Code خلال مدة تقديرية 3 أيام عمل (قياسي) أو مدة مستهدفة 30 دقيقة (مستعجل، حسب الأهلية وتوافق المستندات وتوفر الخدمة) بعد إتمام الدفع، بما في ذلك خطوة الصورة الحية.",
        },
        {
          id: "idv-arabic-translation",
          question: "هل تترجمون مستندات الهوية العربية؟",
          answer:
            "نعم عند الحاجة إلى ترجمة لإتمام التحقق. الترجمة المعتمدة لمستندات الهوية وإثبات العنوان غير مشمولة في رسم التحقق: تُحسب منفصلة بسعر £25 للصفحة (حتى 250 كلمة؛ المستعجل +£15 خلال 24 ساعة) كأي مستند آخر، عبر /certified-translation.",
        },
        {
          id: "idv-nationalities",
          question: "هل يمكن لمؤسسين من سوريا أو العراق أو اليمن أو السودان إتمام التحقق؟",
          answer:
            "نعم. إذا كان جواز السفر سارياً وإثبات العنوان الحديث مقبولاً، فنتولى التحقق عنك، ونُصدر Personal Code خلال مدة تقديرية 3 أيام عمل (قياسي) أو مدة مستهدفة 30 دقيقة (مستعجل، حسب الأهلية وتوافق المستندات وتوفر الخدمة) بعد الدفع. وتتوفر ترجمة معتمدة عند الحاجة بسعر منفصل £25 للصفحة.",
        },
        {
          id: "idv-formation",
          question: "هل أحتاجه إن كنت أطلب تأسيس شركة؟",
          answer:
            "تحقق الهوية مطلوب للمديرين/PSC في كثير من الملفات. إذا طلبت باقة تأسيس، يُعالَج التحقق ضمن الملف (منفصل عن سعر الباقة: £30 للشخص قياسي أو £60 للشخص مستعجل). استخدم هذه الصفحة عندما تحتاج التحقق وحده.",
        },
      ];

  const howTo = howToJsonLd({
    name: title,
    description: lead,
    url: L(`/${SLUG}`),
    steps: steps.map((s) => ({ name: s.title, text: s.body })),
  });

  return (
    <main className="eteform-page eteform-idv">
      <JsonLdScript
        data={[
          breadcrumbJsonLd([
            { name: isEn ? "Home" : "الرئيسية", url: L("/") },
            { name: title, url: L(`/${SLUG}`) },
          ]),
          serviceJsonLd({
            name: title,
            description: lead,
            url: L(`/${SLUG}`),
            price: String(PRICE_GBP),
            priceCurrency: "GBP",
            category: "ACSP identity verification",
          }),
          serviceJsonLd({
            name: isEn
              ? "Express identity verification"
              : "تحقق الهوية المستعجل",
            description: isEn
              ? `The same ACSP identity verification with a 30-minute target, subject to eligibility, document compatibility and service availability. £${EXPRESS_GBP} per person, paid in full.`
              : `التحقق نفسه من الهوية عبر ACSP مدته المستهدفة 30 دقيقة حسب الأهلية وتوافق المستندات وتوفر الخدمة. £${EXPRESS_GBP} للشخص، يُدفع كاملاً.`,
            url: L(`/${SLUG}`),
            price: String(EXPRESS_GBP),
            priceCurrency: "GBP",
            category: "Express ACSP identity verification",
          }),
          // FAQPage text = what <ProseText> renders in the visible FAQ.
          faqJsonLd(
            faqs.map((f) => ({
              question: f.question,
              answer: linkifiedPlainText(
                normalizePaymentBrandProse(f.answer),
                locale,
              ),
            })),
          ),
          ...(howTo ? [howTo] : []),
        ]}
      />

      <section className="eteform-idv-hero">
        <div className="eteform-idv-hero-inner">
          <nav
            className="eteform-idv-crumb"
            aria-label={isEn ? "Breadcrumb" : "مسار التنقل"}
          >
            <Link href={L("/")}>{isEn ? "Home" : "الرئيسية"}</Link>
            <span aria-hidden>/</span>
            <span>{title}</span>
          </nav>

          <div className="eteform-idv-hero-grid">
            <div>
              <p className="eteform-idv-kicker">
                {isEn ? "Identity services" : "خدمات التحقق"}
              </p>
              <h1 className="eteform-idv-title">{title}</h1>
              <p className="eteform-idv-lead">{lead}</p>
              <p className="eteform-idv-lead">
                {isEn ? (
                  <>
                    Prefer to verify yourself on GOV.UK and send a Personal
                    Code? Read the free guide (with screen walkthrough video) at{" "}
                    <Link href={L("/verify-identity")}>
                      verify identity &amp; Personal Code
                    </Link>
                    , or watch on{" "}
                    <a
                      href="https://www.youtube.com/watch?v=__ugK7AihMY"
                      target="_blank"
                      rel="noreferrer"
                    >
                      YouTube
                    </a>
                    .
                  </>
                ) : (
                  <>
                    تفضّل التحقق بنفسك على GOV.UK وإرسال Personal Code؟ اقرأ
                    الدليل المجاني (مع فيديو لشاشات التحقق) في{" "}
                    <Link href={L("/verify-identity")}>
                      تحقق الهوية ورمز Personal Code
                    </Link>
                    ، أو شاهده على{" "}
                    <a
                      href="https://www.youtube.com/watch?v=__ugK7AihMY"
                      target="_blank"
                      rel="noreferrer"
                    >
                      YouTube
                    </a>
                    .
                  </>
                )}
              </p>
              <div className="eteform-idv-actions">
                <a href="#idv-order" className="btn btn-gold">
                  {isEn
                    ? `Start verification — £${PRICE_GBP}`
                    : `ابدأ التحقق — £${PRICE_GBP}`}
                </a>
                <a href={orderHref("express")} className="btn btn-outline-gold">
                  {isEn
                    ? `Express (30 minutes) — £${EXPRESS_GBP}`
                    : `سريع (المدة المستهدفة 30 دقيقة) — £${EXPRESS_GBP}`}
                </a>
                <Link href={L("/acsp")} className="btn btn-outline-gold">
                  {isEn ? "What is an ACSP?" : "ما هو ACSP؟"}
                </Link>
              </div>
              <p className="eteform-idv-trust">
                {isEn
                  ? `${siteConfig.legalName} · Companies House ${siteConfig.companyNumber} · incorporated in 2015 · current ACSP`
                  : `${siteConfig.legalName} · رقم الشركة ${siteConfig.companyNumber} · مسجّلة منذ 2015 · وكيل ACSP حالي`}
                {" · "}
                {isEn ? "Updated" : "آخر تحديث"}{" "}
                <time dateTime={UPDATED}>{UPDATED}</time>
              </p>
            </div>

            <aside className="eteform-idv-price-card" aria-label={isEn ? "Price" : "السعر"}>
              <p className="eteform-idv-price-label">
                {isEn ? "Standard fee" : "الرسوم القياسية"}
              </p>
              <p className="eteform-idv-price-value">
                £{PRICE_GBP}
                <span>{isEn ? "/ person" : "/ شخص"}</span>
              </p>
              <p className="eteform-idv-price-note">
                {isEn
                  ? "One director or PSC. Standard is £30, estimated 3 working days; Express is £60, target 30 minutes, subject to eligibility, document compatibility and service availability. Formation packages and Companies House filing fees stay separate."
                  : "مدير أو PSC واحد. القياسي £30 بمدة تقديرية 3 أيام عمل، والمستعجل £60 بمدة مستهدفة 30 دقيقة حسب الأهلية وتوافق المستندات وتوفر الخدمة. باقات التأسيس ورسوم Companies House منفصلة."}
              </p>
              <ul className="eteform-idv-price-list">
                {(isEn
                  ? [
                      "Secure online check after payment",
                      "Passport, proof of address, and live selfie",
                      "Certified translation available when needed (£25 per page, charged separately)",
                      "Clear requirements: a valid passport and acceptable address proof",
                      "Personal Code within 3 working days (Standard) or 30 minutes (Express) after payment",
                    ]
                  : [
                      "فحص آمن عبر الإنترنت بعد الدفع",
                      "جواز سفر وإثبات عنوان وصورة حية",
                      "ترجمة معتمدة عند الحاجة (£25 للصفحة، تُحسب منفصلة)",
                      "متطلبات واضحة: جواز ساري وإثبات عنوان مقبول",
                      "إصدار Personal Code خلال مدة تقديرية 3 أيام عمل (قياسي) أو مدة مستهدفة 30 دقيقة (مستعجل، حسب الأهلية وتوافق المستندات وتوفر الخدمة) بعد الدفع",
                    ]
                ).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      <div className="eteform-idv-body">
        <section id="idv-options" className="eteform-idv-section eteform-idv-options">
          <h2>
            {isEn
              ? "Two speeds: Standard or Express"
              : "سرعتان: قياسي أو مستعجل"}
          </h2>
          <p className="eteform-idv-section-lead">
            {isEn
              ? "The same identity verification, at two speeds. The price is per person, in pounds, paid in full, and is paid before the check starts."
              : "تحقق الهوية نفسه بسرعتين. السعر للشخص الواحد بالجنيه الإسترليني، يُدفع كاملاً، ويُدفع قبل بدء الفحص."}
          </p>
          <div className="eteform-idv-compare">
            <article className="eteform-idv-card">
              <p className="eteform-idv-card-label">
                {isEn ? "Standard" : "القياسي"}
              </p>
              <h3>
                {isEn ? "Standard identity verification" : "تحقق الهوية القياسي"}
              </h3>
              <p className="eteform-idv-card-price">
                £{PRICE_GBP}
                <span>{isEn ? " / person" : " / شخص"}</span>
              </p>
              <p>
                {isEn
                  ? "Completed within 3 working days."
                  : "يُنجَز خلال 3 أيام عمل."}
              </p>
              <ul className="eteform-idv-card-list">
                {(isEn
                  ? [
                      "The check runs after payment",
                      "Passport, proof of address, and a live photo",
                      "Same price for any passport",
                      "One person per order",
                    ]
                  : [
                      "يُنجَز الفحص بعد الدفع",
                      "الجواز وإثبات العنوان وصورة حية",
                      "السعر نفسه لأي جواز سفر",
                      "شخص واحد في كل طلب",
                    ]
                ).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="eteform-idv-card-actions">
                <a href={orderHref("standard")} className="btn btn-outline-gold">
                  {isEn ? `Order standard — £${PRICE_GBP}` : `اطلب القياسي — £${PRICE_GBP}`}
                </a>
              </div>
            </article>
            <article className="eteform-idv-card eteform-idv-card--accent">
              <p className="eteform-idv-card-label">
                {isEn ? "Express" : "المستعجل"}
              </p>
              <h3>
                {isEn
                  ? "Express identity verification"
                  : "تحقق الهوية المستعجل"}
              </h3>
              <p className="eteform-idv-card-price">
                £{EXPRESS_GBP}
                <span>{isEn ? " / person" : " / شخص"}</span>
              </p>
              <p>
                {isEn
                  ? "Target 30 minutes, subject to eligibility, document compatibility and service availability."
                  : "مدته المستهدفة 30 دقيقة حسب الأهلية وتوافق المستندات وتوفر الخدمة."}
              </p>
              <ul className="eteform-idv-card-list">
                {(isEn
                  ? [
                      "Paid in full, no top-up or credit",
                      "Passport, proof of address, and a live photo",
                      "Same price for any passport",
                      "One person per order",
                    ]
                  : [
                      "يُدفع كاملاً دون خصم أو تعويض",
                      "الجواز وإثبات العنوان وصورة حية",
                      "السعر نفسه لأي جواز سفر",
                      "شخص واحد في كل طلب",
                    ]
                ).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="eteform-idv-card-actions">
                <a href={orderHref("express")} className="btn btn-gold">
                  {isEn
                    ? `Order express — £${EXPRESS_GBP}`
                    : `اطلب المستعجل — £${EXPRESS_GBP}`}
                </a>
              </div>
            </article>
          </div>
        </section>

        <p className="eteform-idv-callout">
          <strong>{isEn ? "In short: " : "باختصار: "}</strong>
          {isEn
            ? "With a valid passport and proof of address, we handle the verification for you. Your Personal Code is issued in an estimated 3 working days on Standard, or with a 30-minute target on Express (subject to eligibility, document compatibility and service availability) after payment."
            : "بجواز سفر ساري وإثبات عنوان مقبول، نتولى التحقق عنك، ويُصدر Personal Code خلال مدة تقديرية 3 أيام عمل (قياسي) أو مدة مستهدفة 30 دقيقة (مستعجل، حسب الأهلية وتوافق المستندات وتوفر الخدمة) بعد الدفع."}
        </p>

        <section className="eteform-idv-section">
          <h2>{isEn ? "Who it is for & what you get" : "لمن · وماذا تحصل عليه"}</h2>
          <div className="eteform-idv-split">
            <div className="eteform-idv-panel">
              <h3>{isEn ? "Who this service is for" : "لمن هذه الخدمة؟"}</h3>
              <ul className="eteform-idv-checklist">
                {whoNeeds.map((item) => (
                  <li key={item}>
                    <span className="eteform-idv-check" aria-hidden>
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="eteform-idv-panel">
              <h3>{isEn ? "What you get" : "ماذا تحصل عليه"}</h3>
              <ul className="eteform-idv-checklist">
                {whatYouGet.map((item) => (
                  <li key={item}>
                    <span className="eteform-idv-check" aria-hidden>
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section
          id="arabic-documents"
          className="eteform-idv-section eteform-idv-arabic"
        >
          <h2>
            {isEn
              ? "Arabic documents & non-resident identity checks"
              : "مستندات عربية وتحقق هوية لغير المقيمين"}
          </h2>
          <p className="eteform-idv-section-lead">
            <ProseText locale={locale}>
          {isEn
            ? "Overseas portals and many English-only agents often delay when the address proof is in Arabic, or when GOV.UK self-serve is hard to finish without a UK phone number. As a registered ACSP, Eteform completes the check, with certified translation available when needed (charged separately at £25 per page). With a valid passport and proof of address, we handle the verification for you and issue your Personal Code in an estimated 3 working days on Standard, or with a 30-minute target on Express (subject to eligibility, document compatibility and service availability) after payment."
            : "البوابات الأجنبية وكثير من الوكلاء الذين يعملون بالإنجليزية فقط غالباً ما يتأخرون عندما يكون إثبات العنوان بالعربية، أو عندما يصعب إكمال التحقق الذاتي على GOV.UK من دون رقم هاتف بريطاني. بصفتنا وكيل ACSP مسجّلاً نُكمل التحقق، ونوفّر ترجمة معتمدة عند الحاجة بسعر منفصل £25 للصفحة. وإذا كان جواز السفر سارياً وإثبات العنوان مقبولاً، نتولى التحقق عنك ونُصدر Personal Code خلال مدة تقديرية 3 أيام عمل (قياسي) أو مدة مستهدفة 30 دقيقة (مستعجل، حسب الأهلية وتوافق المستندات وتوفر الخدمة) بعد الدفع."}
            </ProseText>
          </p>
          <div className="eteform-idv-arabic-grid">
            {arabicDocsPoints.map((item) => (
              <article key={item.title} className="eteform-idv-panel">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
          <div className="eteform-idv-arabic-actions">
            <a href="#idv-order" className="btn btn-gold">
              {isEn
                ? `Start identity verification — £${PRICE_GBP}`
                : `ابدأ تحقق الهوية — £${PRICE_GBP}`}
            </a>
            <Link href={L("/verify-identity")} className="btn btn-outline-gold">
              {isEn ? "Personal Code guide" : "دليل Personal Code"}
            </Link>
          </div>
        </section>

        <section className="eteform-idv-section">
          <h2>{isEn ? "Prepare before you pay" : "جهّز قبل الدفع"}</h2>
          <p className="eteform-idv-section-lead">
            <ProseText locale={locale}>
              {isEn
                ? "Accepted documents change by country — select your residence in the form below to see the usual list for your market."
                : "المستندات المقبولة تختلف حسب الدولة — اختر بلد الإقامة في النموذج أدناه لترى القائمة المعتادة لسوقك."}
            </ProseText>
          </p>
          <ul className="eteform-idv-checklist">
            {beforeYouPay.map((item) => (
              <li key={item}>
                <span className="eteform-idv-check" aria-hidden>
                  ✓
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="eteform-idv-section">
          <h2>{isEn ? "How it works" : "خطوات الخدمة"}</h2>
          <ol className="eteform-idv-steps">
            {steps.map((step, i) => (
              <li key={step.title} className="eteform-idv-step">
                <span className="eteform-idv-step-num" aria-hidden>
                  {i + 1}
                </span>
                <div>
                  <p className="eteform-idv-step-title">{step.title}</p>
                  <p className="eteform-idv-step-body">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="eteform-idv-section">
          <h2>
            {isEn ? "Two ways to prove identity" : "مساران لإثبات الهوية"}
          </h2>
          <div className="eteform-idv-compare">
            <article className="eteform-idv-card eteform-idv-card--accent">
              <p className="eteform-idv-card-label">
                {isEn ? "This page" : "هذه الصفحة"}
              </p>
              <h3>
                {isEn
                  ? `Paid ACSP check — £${PRICE_GBP}`
                  : `تحقق ACSP مدفوع — £${PRICE_GBP}`}
              </h3>
              <p>
                {isEn
                  ? "We verify you online and record the result on your Eteform file for filings and compliance."
                  : "نتحقق منك أونلاين ونسجّل النتيجة في ملفك لدى Eteform للتقديم والامتثال."}
              </p>
              <div className="eteform-idv-card-actions">
                <a href="#idv-order" className="btn btn-gold">
                  {isEn ? "Order now" : "اطلب الآن"}
                </a>
              </div>
            </article>
            <article className="eteform-idv-card eteform-idv-card--muted">
              <p className="eteform-idv-card-label">
                {isEn ? "Free guide" : "دليل مجاني"}
              </p>
              <h3>
                {isEn ? "Self-verify on GOV.UK" : "تحقق ذاتي على GOV.UK"}
              </h3>
              <p>
                {isEn
                  ? "Follow the Personal Code walkthrough yourself, then send us your code when ready."
                  : "اتبع شرح Personal Code بنفسك، ثم أرسل لنا الرمز عند الجاهزية."}
              </p>
              <div className="eteform-idv-card-actions">
                <Link href={L("/verify-identity")} className="btn btn-outline-gold">
                  {isEn ? "Open Personal Code guide" : "افتح دليل Personal Code"}
                </Link>
              </div>
            </article>
          </div>
          <p className="eteform-idv-section-lead">
            <ProseText locale={locale}>
              {isEn
                ? "Need the full company formation path instead? Start from /packages. Want to understand our ACSP role? See /acsp."
                : "تحتاج مسار تأسيس الشركة كاملاً؟ ابدأ من /packages. تريد فهم دورنا كـ ACSP؟ راجع /acsp."}
            </ProseText>
          </p>
        </section>

        <IdvukReferral
          locale={locale}
          variant="article"
          className="eteform-idv-section"
        />

        <section id="idv-order" className="eteform-idv-order">
          <IdentityVerificationForm
            key={initialVariant}
            locale={locale}
            action={submitIdentityVerificationOrder}
            sessionName={session?.user?.name || undefined}
            sessionEmail={session?.user?.email || undefined}
            initialError={error}
            initialVariant={initialVariant}
          />
          <p className="eteform-idv-note">
            <ProseText locale={locale}>
              {isEn
                ? "Already forming with us? Your order manager can also start identity verification from your client file — you do not always need a separate checkout here."
                : "لديك طلب تأسيس معنا؟ يمكن لمدير الطلب أيضاً بدء تحقق الهوية من ملف العميل — لا تحتاج دائماً دفعاً منفصلاً من هذه الصفحة."}
            </ProseText>
          </p>
        </section>

        <section className="eteform-idv-faq">
          <h2>{isEn ? "Frequently asked questions" : "الأسئلة الشائعة"}</h2>
          {faqs.map((faq) => (
            <details key={faq.id} className="eteform-idv-faq-item">
              <summary>{faq.question}</summary>
              <p>
                <ProseText locale={locale}>{faq.answer}</ProseText>
              </p>
            </details>
          ))}
        </section>
      </div>
    </main>
  );
}

// VIS-EN-PUBLISH-001 (11 Dec 2026): reviewed English title/description (EN only; canonical/hreflang unchanged).
export async function generateMetadata(
  ...args: Parameters<typeof generateMetadataPreVisEn>
): Promise<Metadata> {
  const meta = await generateMetadataPreVisEn(...args);
  const locale = await getRequestLocale(args[0].searchParams);
  return applyVisEnMeta(meta, "/en/identity-verification", locale);
}
