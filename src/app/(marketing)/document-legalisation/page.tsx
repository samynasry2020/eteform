import type { Metadata } from "next";
import { isDisposableEmail } from "@/lib/disposable-email";
import { requireRecaptcha } from "@/server/security/recaptcha";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthError } from "next-auth";
import { auth, signIn } from "@/server/auth";
import { getRequestLocale, withLocalePrefix } from "@/lib/i18n";
import { pageSocialMeta } from "@/lib/seo";
import { isNextRedirect } from "@/lib/is-next-redirect";
import {
  createGuestDocumentLegalisationOrder,
  GuestCheckoutError,
} from "@/server/services/guest-checkout";
import { documentLegalisationOrderSchema } from "@/lib/validation/misc";
import { APP_RATE, clientIpForLimit, rateLimit } from "@/server/security/rate-limit";
import { looksLikeCheckoutSpamName } from "@/lib/checkout-spam";
import "@/styles/pages/document-legalisation.css";
import DocumentLegalisationForm from "@/components/marketing/document-legalisation-form";
import { ProseText } from "@/components/site/content-page";
import { applySeoRewrite } from "@/lib/seo-rewrites-2026-11-10";
import { applyVisEnMeta } from "@/lib/vis-en";

const SLUG = "document-legalisation";

// Exporya P7-v2 (25 Nov 2026): static copy from ROWS-v2.csv, rendered verbatim.
const P7_UK_APOSTILLE_A = "<h2>أبوستيل بريطانيا</h2><p>أبوستيل بريطانيا شهادة رسمية يصدرها مكتب التصديق في وزارة الخارجية البريطانية (FCDO). يتحقق المكتب مما إذا كانت التوقيعات أو الأختام على الوثيقة البريطانية تطابق سجلاته، وإذا طابقت يرفق الأبوستيل. ولا يُستخدم هذا المسار لتوثيق وثيقة صادرة خارج المملكة المتحدة.</p><p>للأبوستيل نوعان: ورقي يُرسل بالبريد، وإلكتروني (e-Apostille) عبر رفع ملف PDF موقّع إلكترونياً من كاتب عدل أو محامٍ بريطاني. يستغرق الأبوستيل الإلكتروني 1–2 يوم عمل، والأبوستيل الورقي 3–5 أيام عمل. ونحن نرتب أبوستيل بريطانيا الإلكتروني أو الورقي.</p><p>بعض الوثائق لا تقبل الأبوستيل الإلكتروني حسب GOV.UK، منها شهادات الميلاد والوفاة والزواج والشراكة المدنية والتبني وأي وثيقة أخرى من مكتب التسجيل العام، وشهادات سجل الشرطة (ACRO) في إنجلترا وويلز، وشهادات DBS في إنجلترا وويلز، وشهادات الإفصاح في اسكتلندا وأيرلندا الشمالية، وشهادات البصمة، وشهادات عضوية جمعية المحاسبين القانونيين المعتمدين (ACCA). راجع الجهة التي طلبت الوثيقة لتعرف إن كانت تحتاج أبوستيلاً ورقياً أو إلكترونياً.</p><p>التوكيل الرسمي البريطاني مدرج ضمن الوثائق التي يمكن توثيقها هنا. حسب GOV.UK، يمكن توثيق التوكيل بعد تصديقه من كاتب عدل أو محامٍ بريطاني. ونحن نرتب هذا التصديق عند الحاجة، ثم الأبوستيل.</p>";
const P7_EMBASSY_SECTIONS_A = "<p>السفارات المدرجة في هذه الصفحة هي التي نغطيها في لندن، ونرتب تصديق السفارة هناك إذا طلبت الجهة المستلمة ذلك. حسب GOV.UK، تُوثَّق الوثيقة البريطانية أولاً بأبوستيل من مكتب التصديق. وإذا لم تكن الدولة الوجهة طرفاً في اتفاقية لاهاي، تُختَم الوثيقة بعد ذلك في سفارة تلك الدولة في لندن، وقد يُطلب أيضاً اعتماد وزارة الخارجية في الدولة نفسها. راجع الجهة التي طلبت الوثيقة لتعرف ما تحتاجه.</p><h3>الإمارات</h3><p>نرتب تصديق سفارة الإمارات في لندن عندما تحتاج الوثيقة هذا التصديق. راجع الجهة التي طلبت الوثيقة لتعرف إن كان يكفي أبوستيل بريطانيا أم يلزم تصديق السفارة أيضاً.</p><h3>مصر</h3><p>نرتب تصديق سفارة مصر في لندن عندما تحتاج الوثيقة هذا التصديق. راجع الجهة التي طلبت الوثيقة لتعرف إن كان يكفي أبوستيل بريطانيا أم يلزم تصديق السفارة أيضاً.</p><h3>السعودية</h3><p>نرتب تصديق سفارة السعودية في لندن عندما تحتاج الوثيقة هذا التصديق. راجع الجهة التي طلبت الوثيقة لتعرف إن كان يكفي أبوستيل بريطانيا أم يلزم تصديق السفارة أيضاً.</p><h3>قطر</h3><p>نرتب تصديق سفارة قطر في لندن عندما تحتاج الوثيقة هذا التصديق. راجع الجهة التي طلبت الوثيقة لتعرف إن كان يكفي أبوستيل بريطانيا أم يلزم تصديق السفارة أيضاً.</p><h3>الكويت</h3><p>نرتب تصديق سفارة الكويت في لندن عندما تحتاج الوثيقة هذا التصديق. راجع الجهة التي طلبت الوثيقة لتعرف إن كان يكفي أبوستيل بريطانيا أم يلزم تصديق السفارة أيضاً.</p><h3>البحرين</h3><p>نرتب تصديق سفارة البحرين في لندن عندما تحتاج الوثيقة هذا التصديق. راجع الجهة التي طلبت الوثيقة لتعرف إن كان يكفي أبوستيل بريطانيا أم يلزم تصديق السفارة أيضاً.</p><h3>عُمان</h3><p>نرتب تصديق سفارة عُمان في لندن عندما تحتاج الوثيقة هذا التصديق. راجع الجهة التي طلبت الوثيقة لتعرف إن كان يكفي أبوستيل بريطانيا أم يلزم تصديق السفارة أيضاً.</p><h3>الأردن</h3><p>نرتب تصديق سفارة الأردن في لندن عندما تحتاج الوثيقة هذا التصديق. راجع الجهة التي طلبت الوثيقة لتعرف إن كان يكفي أبوستيل بريطانيا أم يلزم تصديق السفارة أيضاً.</p><h3>لبنان</h3><p>نرتب تصديق سفارة لبنان في لندن عندما تحتاج الوثيقة هذا التصديق. راجع الجهة التي طلبت الوثيقة لتعرف إن كان يكفي أبوستيل بريطانيا أم يلزم تصديق السفارة أيضاً.</p><h3>العراق</h3><p>نرتب تصديق سفارة العراق في لندن عندما تحتاج الوثيقة هذا التصديق. راجع الجهة التي طلبت الوثيقة لتعرف إن كان يكفي أبوستيل بريطانيا أم يلزم تصديق السفارة أيضاً.</p><h3>الجزائر</h3><p>نرتب تصديق سفارة الجزائر في لندن عندما تحتاج الوثيقة هذا التصديق. راجع الجهة التي طلبت الوثيقة لتعرف إن كان يكفي أبوستيل بريطانيا أم يلزم تصديق السفارة أيضاً.</p><h3>المغرب</h3><p>نرتب تصديق سفارة المغرب في لندن عندما تحتاج الوثيقة هذا التصديق. راجع الجهة التي طلبت الوثيقة لتعرف إن كان يكفي أبوستيل بريطانيا أم يلزم تصديق السفارة أيضاً.</p><h3>تونس</h3><p>نرتب تصديق سفارة تونس في لندن عندما تحتاج الوثيقة هذا التصديق. راجع الجهة التي طلبت الوثيقة لتعرف إن كان يكفي أبوستيل بريطانيا أم يلزم تصديق السفارة أيضاً.</p>";
const P7_UK_APOSTILLE_E = "<h2>UK apostille</h2><p>A UK apostille is the official certificate issued by the UK Legalisation Office at the FCDO. The office checks the signature, stamp or seal on a UK document against its records, and if they match it attaches an apostille. This service cannot legalise a document issued outside the UK.</p><p>There are two types. A paper apostille is sent by post. An e-Apostille is issued when you upload a PDF that has been electronically signed by a UK notary or solicitor. An e-Apostille takes 1–2 working days, and a paper apostille takes 3–5 working days. We arrange both the electronic and the paper UK apostille.</p><p>According to GOV.UK, you cannot get an e-Apostille for birth, death, marriage, civil partnership or adoption certificates, or any other document from the General Register Office; for ACRO police certificates for England and Wales; for DBS certificates for England and Wales; for disclosure certificates for Scotland and Northern Ireland; for fingerprint certificates; or for ACCA membership certificates. Check with the person asking for the document whether they need a paper apostille or an e-Apostille.</p><p>A UK power of attorney is already listed as a document we can legalise. According to GOV.UK, a power of attorney can be legalised once it has been certified by a UK notary or solicitor. We can arrange that certification when it is needed, and then the apostille.</p>";
const P7_EMBASSY_SECTIONS_E = "<p>The embassies listed on this page are the ones we cover in London, and we arrange embassy attestation there when the recipient asks for it. According to GOV.UK, a UK document is first legalised with an apostille from the Legalisation Office. If the destination country is not a party to the Hague Convention, the document is then stamped at the embassy of that country in London, and it may also need approval from the ministry of foreign affairs in that country. Check with the person who asked for the document to see what they need.</p><h3>UAE</h3><p>We arrange attestation at the UAE Embassy in London when your document needs this step. Check with the person who asked for the document whether a UK apostille is enough, or whether embassy attestation is also required.</p><h3>Egypt</h3><p>We arrange attestation at the Egyptian Embassy in London when your document needs this step. Check with the person who asked for the document whether a UK apostille is enough, or whether embassy attestation is also required.</p><h3>Saudi Arabia</h3><p>We arrange attestation at the Saudi Embassy in London when your document needs this step. Check with the person who asked for the document whether a UK apostille is enough, or whether embassy attestation is also required.</p><h3>Qatar</h3><p>We arrange attestation at the Qatari Embassy in London when your document needs this step. Check with the person who asked for the document whether a UK apostille is enough, or whether embassy attestation is also required.</p><h3>Kuwait</h3><p>We arrange attestation at the Kuwaiti Embassy in London when your document needs this step. Check with the person who asked for the document whether a UK apostille is enough, or whether embassy attestation is also required.</p><h3>Bahrain</h3><p>We arrange attestation at the Bahraini Embassy in London when your document needs this step. Check with the person who asked for the document whether a UK apostille is enough, or whether embassy attestation is also required.</p><h3>Oman</h3><p>We arrange attestation at the Omani Embassy in London when your document needs this step. Check with the person who asked for the document whether a UK apostille is enough, or whether embassy attestation is also required.</p><h3>Jordan</h3><p>We arrange attestation at the Jordanian Embassy in London when your document needs this step. Check with the person who asked for the document whether a UK apostille is enough, or whether embassy attestation is also required.</p><h3>Lebanon</h3><p>We arrange attestation at the Lebanese Embassy in London when your document needs this step. Check with the person who asked for the document whether a UK apostille is enough, or whether embassy attestation is also required.</p><h3>Iraq</h3><p>We arrange attestation at the Iraqi Embassy in London when your document needs this step. Check with the person who asked for the document whether a UK apostille is enough, or whether embassy attestation is also required.</p><h3>Algeria</h3><p>We arrange attestation at the Algerian Embassy in London when your document needs this step. Check with the person who asked for the document whether a UK apostille is enough, or whether embassy attestation is also required.</p><h3>Morocco</h3><p>We arrange attestation at the Moroccan Embassy in London when your document needs this step. Check with the person who asked for the document whether a UK apostille is enough, or whether embassy attestation is also required.</p><h3>Tunisia</h3><p>We arrange attestation at the Tunisian Embassy in London when your document needs this step. Check with the person who asked for the document whether a UK apostille is enough, or whether embassy attestation is also required.</p>";

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

async function submitDocumentLegalisationOrder(formData: FormData) {
  "use server";

  const locale = formData.get("locale") === "en" ? "en" : "ar";
  const isEn = locale === "en";
  const document = formData.get("document");

  const raw = {
    docOrigin: String(formData.get("docOrigin") || ""),
    documentType: String(formData.get("documentType") || ""),
    embassyId: String(formData.get("embassyId") || ""),
    serviceId: String(formData.get("serviceId") || ""),
    express: String(formData.get("express") || "false"),
    deliveryMethod: String(formData.get("deliveryMethod") || ""),
    clientName: String(formData.get("clientName") || ""),
    clientEmail: String(formData.get("clientEmail") || ""),
    clientPhone: String(formData.get("clientPhone") || ""),
    locale,
  };

  const backTo = `/${SLUG}`;

  const ip = await clientIpForLimit();
  const limited = rateLimit(`legalisation-order-ip:${ip}`, APP_RATE.guestOrderLaunch);
  if (!limited.ok) {
    redirect(
      `${backTo}?error=${encodeURIComponent(
        isEn ? "Too many attempts — try later" : "محاولات كثيرة — حاول لاحقاً",
      )}`,
    );
  }

  if (looksLikeCheckoutSpamName(raw.clientName)) {
    redirect(
      `${backTo}?error=${encodeURIComponent(
        isEn ? "Check the form fields" : "راجع حقول النموذج",
      )}}`,
    );
  }

  const captcha = await requireRecaptcha(formData.get("recaptchaToken"), {
    action: "document_legalisation",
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


  const parsed = documentLegalisationOrderSchema.safeParse(raw);
  if (!parsed.success) {
    redirect(
      `${backTo}?error=${encodeURIComponent(
        isEn ? "Check the form fields" : "راجع حقول النموذج",
      )}`,
    );
  }

  if (!(document instanceof File) || document.size === 0) {
    redirect(
      `${backTo}?error=${encodeURIComponent(
        isEn ? "Please upload your document" : "من فضلك ارفع الوثيقة",
      )}`,
    );
  }

  const session = await auth();

  try {
    const result = await createGuestDocumentLegalisationOrder({
      ...parsed.data,
      document: document as File,
      authenticatedUserId: session?.user?.id,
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
        redirect(`/login?callbackUrl=${encodeURIComponent(`/dashboard/invoices/${result.invoice.id}`)}`);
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
    console.error("submitDocumentLegalisationOrder", error);
    redirect(
      `${backTo}?error=${encodeURIComponent(
        isEn ? "Something went wrong — try again" : "حدث خطأ — حاول مجدداً",
      )}`,
    );
  }
}

async function generateMetadataBase({
  searchParams,
}: PageProps): Promise<Metadata> {
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  const title = isEn
    ? "Document Legalisation — Apostille & Arab Embassies | Eteform"
    : "توثيق المستندات — أبوستيل وسفارات عربية في لندن | Eteform";
  const description = isEn
    ? "Apostille and Arab Embassy attestation in London for birth, marriage, and company docs — from £89, all 22 Arab countries."
    : "أبوستيل وتصديق السفارات العربية في لندن لشهادات الميلاد والزواج ووثائق الشركات — من £89 لكل الدول العربية.";
  return {
    title: { absolute: title },
    description,
    keywords: isEn
      ? [
          "apostille London",
          "document legalisation",
          "arab embassy attestation",
          "UAE embassy legalisation",
          "Egypt embassy attestation",
          "document apostille UK",
        ]
      : [
          "أبوستيل لندن",
          "توثيق مستندات",
          "تصديق سفارات عربية",
          "توثيق سفارة الإمارات",
          "توثيق سفارة مصر",
          "شهادة أبوستيل بريطانيا",
        ],
    ...pageSocialMeta({
      title,
      description,
      url: "/document-legalisation",
      locale,
      image: "/generated/pages/document-legalisation.webp",
    }),
  };
}

export default async function Page({ searchParams }: PageProps) {
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  const L = (path: string) => withLocalePrefix(path, locale);
  const sp = await searchParams;
  const error = typeof sp.error === "string" ? sp.error : undefined;
  const session = await auth();

  const title = isEn
    ? "Document Legalisation — Apostille + Arab Embassies in London"
    : "توثيق المستندات — أبوستيل + سفارات الدول العربية في لندن";
  const lead = isEn
    ? "UK Apostille from £89, Embassy attestation from £139. FCDO e-Apostille, paper Apostille, and embassy legalisation for documents used abroad, including the 13 countries below."
    : "أبوستيل بريطاني من £89، تصديق سفارة من £139. أبوستيل FCDO إلكتروني أو ورقي وتصديق سفارة في لندن للوثائق المستخدمة في الخارج، بما في ذلك الدول الـ 13 المذكورة أدناه.";

  const countries = [
    { ar: "الإمارات", en: "UAE", price: "£229" },
    { ar: "مصر", en: "Egypt", price: "£199" },
    { ar: "السعودية", en: "Saudi Arabia", price: "£139" },
    { ar: "قطر", en: "Qatar", price: "£189" },
    { ar: "الكويت", en: "Kuwait", price: "£169" },
    { ar: "البحرين", en: "Bahrain", price: "£169" },
    { ar: "عُمان", en: "Oman", price: "£169" },
    { ar: "الأردن", en: "Jordan", price: "£159" },
    { ar: "لبنان", en: "Lebanon", price: "£179" },
    { ar: "العراق", en: "Iraq", price: "£199" },
    { ar: "الجزائر", en: "Algeria", price: "£189" },
    { ar: "المغرب", en: "Morocco", price: "£179" },
    { ar: "تونس", en: "Tunisia", price: "£179" },
  ];

  const documentTypesAr = [
    "شهادة ميلاد",
    "شهادة زواج",
    "شهادة طلاق",
    "شهادة دراسية",
    "وثائق شركة",
    "توكيل رسمي",
  ];

  const steps = isEn
    ? [
        { n: "1", title: "UK or foreign?", body: "Tell us if your document is British or from an Arab country" },
        { n: "2", title: "Choose country & type", body: "Select embassy and document type" },
        { n: "3", title: "Choose service", body: "Apostille only, or Apostille + Embassy attestation" },
        { n: "4", title: "Enter details", body: "Your personal information and document upload" },
        { n: "5", title: "Delivery", body: "How you want to receive your legalised documents" },
        { n: "6", title: "Pay & confirm", body: "Secure payment via Stripe or PayPal" },
      ]
    : [
        { n: "1", title: " britannica أم أجنبية؟", body: "حدد ما إذا كانت وثيقتك بريطانية أو من دولة عربية" },
        { n: "2", title: "اختر الدولة والنوع", body: "اختر السفارة ونوع الوثيقة" },
        { n: "3", title: "اختر الخدمة", body: "أبوستيل فقط، أو أبوستيل + تصديق السفارة" },
        { n: "4", title: "البيانات", body: "بياناتك الشخصية ورفع الوثيقة" },
        { n: "5", title: "طريقة الإرسال", body: "كيف تريد استلام وثائقك الموثقة" },
        { n: "6", title: "الدفع والتأكيد", body: "دفع آمن عبر Stripe أو PayPal" },
      ];

  const faqs = (
            isEn
              ? [
                  {
                    q: "What is an Apostille?",
                    a: "An Apostille is an official certificate issued by the UK FCDO (Foreign, Commonwealth & Development Office) that validates a UK document for use in 120+ countries that are part of the Hague Convention. An apostille may be enough on its own, or embassy attestation may also be required, depending on the country and the receiving authority. Check with the authority or embassy in the receiving country to see what is required.",
                  },
                  {
                    q: "UK Apostille prices — what's included?",
                    a: "e-Apostille (electronic): £89 — 1–2 days. Paper Apostille: £109 — 3–5 days. Express: £149 — 1 working day. All prices include FCDO government fees and our service fee. You can add express upgrade (+£60) to any service.",
                  },
                  {
                    q: "Embassy attestation prices — what's included?",
                    a: "UAE: £229 (7–12 days). Egypt: £199 (7–10 days). Saudi: £139 (3–6 days). Qatar: £189 (8–14 days). Kuwait: £169 (7–10 days). Jordan: £159 (7–10 days). All prices include Apostille + Embassy fees + Solicitor certification where required + our service fee.",
                  },
                  {
                    q: "Do I need an Apostille or Embassy attestation?",
                    a: "If your document is British, a Legalisation Office apostille may be enough, or embassy attestation may also be required after the apostille. According to GOV.UK, if the destination country is not a party to the Hague Convention, the document is then stamped at the embassy of that country in London, and it may also need approval from the ministry of foreign affairs in that country. Check with the authority or embassy in the receiving country to see what is required. If your document is foreign, it goes directly through the embassy.",
                  },
                  {
                    q: "What UK documents can be legalised?",
                    a: "UK birth certificates, marriage certificates, divorce certificates, academic/degree certificates, DBS checks, police clearance, company documents (Certificate of Incorporation, Board Resolutions), Powers of Attorney, and driving licences.",
                  },
                  {
                    q: "How long does the process take?",
                    a: "e-Apostille: 1–2 working days. Paper Apostille: 3–5 days. Express: 1 working day. Embassy attestation: 3–15 working days depending on the embassy (Saudi fastest at 3–6 days, Qatar/Iraq longest at 8–15 days).",
                  },
                  {
                    q: "Do I need to visit in person?",
                    a: "No. You can send your documents by post (Royal Mail tracked, £8), drop them at our London office (free), or use international return (DHL/FedEx, £25). We handle everything and return your legalised documents.",
                  },
                  {
                    q: "How do I check that a UK apostille is genuine?",
                    a: "GOV.UK provides a service to verify a paper or electronic apostille issued in the UK. You need the issue date and the apostille number, both of which are printed on the certificate.",
                  },
                ]
              : [
                  {
                    q: "ما هو الأبوستيل؟",
                    a: "الأبوستيل هو شهادة رسمية تصدرها وزارة الخارجية البريطانية (FCDO) تُثبت صحة الوثيقة البريطانية للاستخدام في أكثر من 120 دولة عضو في اتفاقية لاهاي. وقد يكفي الأبوستيل وحده، أو قد يُطلب تصديق السفارة أيضاً، حسب الدولة والجهة المستلمة. راجع سلطة الدولة المستلمة أو سفارتها لتعرف ما تحتاجه.",
                  },
                  {
                    q: "أسعار أبوستيل بريطانيا — ماذا يشمل؟",
                    a: "e-Apostille (إلكتروني): £89 — 1–2 يوم. أبوستيل ورقي: £109 — 3–5 أيام. مستعجل: £149 — يوم واحد. الأسعار تشمل رسوم FCDO الحكومية + رسوم الخدمة. يمكنك إضافة الترقية للمستعجل (+£60) لأي خدمة.",
                  },
                  {
                    q: "أسعار تصديق السفارات — ماذا يشمل؟",
                    a: "الإمارات: £229 (7–12 يوم). مصر: £199 (7–10 أيام). السعودية: £139 (3–6 أيام). قطر: £189 (8–14 يوم). الكويت: £169 (7–10 أيام). الأردن: £159 (7–10 أيام). الأسعار تشمل أبوستيل + رسوم السفارة + تصديق المحامي (إذا لزم) + رسوم الخدمة.",
                  },
                  {
                    q: "هل أحتاج أبوستيل أم تصديق سفارة؟",
                    a: "إذا كانت وثيقتك بريطانية، فقد يكفي أبوستيل من مكتب التصديق، أو قد يُطلب تصديق السفارة بعد الأبوستيل. حسب GOV.UK، إذا لم تكن الدولة الوجهة طرفاً في اتفاقية لاهاي، تُختَم الوثيقة في سفارة تلك الدولة في لندن، وقد يُطلب اعتماد وزارة الخارجية هناك. راجع سلطة الدولة المستلمة أو سفارتها لتعرف ما تحتاجه. إذا كانت وثيقتك أجنبية، تمر عبر السفارة مباشرة.",
                  },
                  {
                    q: "ما الوثائق البريطانية التي يمكن توثيقها؟",
                    a: "شهادات الميلاد والزواج والطلاق البريطانية، الشهادات الدراسية، شهادة حسن سيرة وسلوك (DBS)، شهادة نظافة سجل الشرطة، وثائق الشركات، التوكيلات الرسمية، ورخصة القيادة.",
                  },
                  {
                    q: "كم تستغرق العملية؟",
                    a: "e-Apostille: 1–2 يوم عمل. أبوستيل ورقي: 3–5 أيام. مستعجل: يوم واحد. تصديق السفارة: 3–15 يوم عمل حسب السفارة (السعودية الأسرع 3–6 أيام، قطر والعراق الأطول 8–15 يوم).",
                  },
                  {
                    q: "هل أحتاج للحضور شخصياً؟",
                    a: "لا. يمكنك إرسال وثائقك بالبريد (£8 Royal Mail) أو تسليمها في مكتبنا بلندن (مجاني) أو عبر DHL/FedEx (£25). نتولى كل شيء ونُعيد وثائقك الموثقة.",
                  },
                  {
                    q: "كيف أتحقق من أبوستيل بريطانيا؟",
                    a: "توفر GOV.UK خدمة للتحقق من أبوستيل ورقي أو إلكتروني صادر في المملكة المتحدة. تحتاج تاريخ إصدار الأبوستيل ورقمه، وكلاهما مطبوع على الشهادة.",
                  },
                ]
  );

  return (
    <main className="eteform-page">
      {/* Hero */}
      <section className="eteform-dl-hero">
        <div className="eteform-dl-hero-inner">
          <nav className="eteform-svc-crumb" aria-label={isEn ? "Breadcrumb" : "مسار التنقل"}>
            <Link href={L("/")}>{isEn ? "Home" : "الرئيسية"}</Link>
            <span aria-hidden>/</span>
            <span>{title}</span>
          </nav>
          <p className="eteform-svc-kicker">
            {isEn ? "Document Legalisation" : "توثيق المستندات"}
          </p>
          <h1 className="eteform-dl-hero-title">{title}</h1>
          <p className="eteform-dl-hero-lead">{lead}</p>
        </div>
      </section>

      {/* Interactive Form */}
      <section className="eteform-dl-form-section">
        <div className="eteform-dl-form-inner">
          <DocumentLegalisationForm
            locale={locale}
            action={submitDocumentLegalisationOrder}
            sessionName={session?.user?.name || undefined}
            sessionEmail={session?.user?.email || undefined}
            initialError={error}
          />
        </div>
      </section>

      {/* How it works */}
      <section className="eteform-dl-how">
        <div className="eteform-dl-how-inner">
          <h2>{isEn ? "How it works" : "كيف يعمل"}</h2>
          <div className="eteform-dl-how-grid">
            {steps.map((s) => (
              <div key={s.n} className="eteform-dl-how-card">
                <span className="eteform-dl-how-num">{s.n}</span>
                <h3>{s.title}</h3>
                <p>
                  <ProseText locale={locale}>{s.body}</ProseText>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* P7: UK apostille + power of attorney */}
      <section className="eteform-dl-countries" id="uk-apostille">
        <div
          className="eteform-dl-countries-inner"
          dangerouslySetInnerHTML={{ __html: isEn ? P7_UK_APOSTILLE_E : P7_UK_APOSTILLE_A }}
        />
      </section>

      {/* Countries grid */}
      <section className="eteform-dl-countries">
        <div className="eteform-dl-countries-inner">
          <h2>
            {isEn
              ? "Embassies we cover in London"
              : "السفارات التي نغطيها في لندن"}
          </h2>
          <div className="eteform-dl-countries-grid">
            {countries.map((c) => (
              <div key={c.en} className="eteform-dl-country-card">
                <span>{c[locale]}</span>
                <span className="eteform-dl-country-price">
                  {isEn ? "from" : "يبدأ من"} {c.price}
                </span>
              </div>
            ))}
          </div>
          <div
            className="eteform-dl-embassy-sections"
            dangerouslySetInnerHTML={{ __html: isEn ? P7_EMBASSY_SECTIONS_E : P7_EMBASSY_SECTIONS_A }}
          />
        </div>
      </section>

      {/* FAQ */}
      <section className="eteform-dl-faq">
        <div className="eteform-dl-faq-inner">
          <h2>{isEn ? "Frequently asked questions" : "الأسئلة الشائعة"}</h2>
          {faqs.map((faq, i) => (
            <details key={i} className="eteform-dl-faq-item">
              <summary>{faq.q}</summary>
              <p>{faq.a}</p>
            </details>
          ))}
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />
    </main>
  );
}


async function generateMetadataPreVisEn(
  ...args: Parameters<typeof generateMetadataBase>
): Promise<Metadata> {
  // SEO rewrite sheet 2026-11-10 (exact wording) keyed by canonical path.
  return applySeoRewrite(await generateMetadataBase(...args));
}

// VIS-EN-PUBLISH-001 (11 Dec 2026): reviewed English title/description (EN only; canonical/hreflang unchanged).
export async function generateMetadata(
  ...args: Parameters<typeof generateMetadataPreVisEn>
): Promise<Metadata> {
  const meta = await generateMetadataPreVisEn(...args);
  const locale = await getRequestLocale(args[0].searchParams);
  return applyVisEnMeta(meta, "/en/document-legalisation", locale);
}
