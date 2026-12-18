import "@/styles/pages/document-legalisation.css";
import { isDisposableEmail } from "@/lib/disposable-email";
import { requireRecaptcha } from "@/server/security/recaptcha";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthError } from "next-auth";
import { auth, signIn } from "@/server/auth";
import { JsonLdScript, breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/components/seo/json-ld";
import CertifiedTranslationForm from "@/components/marketing/certified-translation-form";
import { ProseText } from "@/components/site/content-page";
import { getFaqsForExtraPage } from "@/lib/faq-data/localize";
import { getRequestLocale, withLocalePrefix } from "@/lib/i18n";
import { getExtraPage } from "@/lib/pages";
import { pageSocialMeta, noindexSelfCanonical } from "@/lib/seo";
import { isNextRedirect } from "@/lib/is-next-redirect";
import {
  createGuestTranslationOrder,
  GuestCheckoutError,
} from "@/server/services/guest-checkout";
import { certifiedTranslationOrderSchema } from "@/lib/validation/misc";
import { APP_RATE, clientIpForLimit, rateLimit } from "@/server/security/rate-limit";
import { looksLikeCheckoutSpamName } from "@/lib/checkout-spam";
import { applySeoRewrite } from "@/lib/seo-rewrites-2026-11-10";
import { applyVisEnMeta } from "@/lib/vis-en";

const SLUG = "certified-translation";
const PRICE_PER_PAGE = 25;

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

async function generateMetadataBase({
  searchParams,
}: PageProps): Promise<Metadata> {
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  const data = getExtraPage(SLUG, locale);
  const title = isEn
    ? "Certified Translation — £25/page, order online"
    : "ترجمة معتمدة — £25 للصفحة، اطلب أونلاين";
  const description = isEn
    ? "Certified translation accepted by UKVI, universities, and embassies — fixed £25 per page, order and pay online in minutes."
    : "ترجمة معتمدة مقبولة من UKVI والجامعات والسفارات — سعر ثابت £25 للصفحة، اطلب وادفع أونلاين في دقائق.";
  return {
    title,
    description,
    keywords: isEn
      ? ["certified translation UK", "Arabic English translation", "UKVI certified translation", "cheap certified translation London"]
      : ["ترجمة معتمدة", "ترجمة معتمدة لندن", "ترجمة عربي انجليزي معتمدة", "ترجمة رسمية UKVI"],
    ...(data
      ? pageSocialMeta({
          title,
          description,
          url: `/${SLUG}`,
          locale,
        })
      : {
          // Missing content: noindex + self-canonical only (no hreflang cluster).
          ...noindexSelfCanonical(`/${SLUG}`, locale),
        }),
  };
}

async function submitCertifiedTranslationOrder(formData: FormData) {
  "use server";

  const locale = formData.get("locale") === "en" ? "en" : "ar";
  const isEn = locale === "en";
  const document = formData.get("document");

  const raw = {
    fromLanguage: String(formData.get("fromLanguage") || ""),
    toLanguage: String(formData.get("toLanguage") || ""),
    pages: String(formData.get("pages") || ""),
    express: String(formData.get("express") || "false"),
    clientName: String(formData.get("clientName") || ""),
    clientEmail: String(formData.get("clientEmail") || ""),
    clientPhone: String(formData.get("clientPhone") || ""),
    locale,
  };

  const backTo = `/${SLUG}`;

  const ip = await clientIpForLimit();
  const limited = rateLimit(`translation-order-ip:${ip}`, APP_RATE.guestOrderLaunch);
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
    action: "certified_translation",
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


  const parsed = certifiedTranslationOrderSchema.safeParse(raw);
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
        isEn ? "Please upload your document" : "من فضلك ارفع المستند",
      )}`,
    );
  }

  const session = await auth();

  try {
    const result = await createGuestTranslationOrder({
      ...parsed.data,
      document: document as File,
      authenticatedUserId: session?.user?.id,
    });

    if (result.newAccountPassword) {
      // Newly created guest account — sign in with the system-generated
      // password (never shown to the customer) so they can reach the
      // dashboard-gated invoice page. They'll get a "set your password"
      // link by email once payment clears — see sendPaymentReceivedEmail().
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
    console.error("submitCertifiedTranslationOrder", error);
    redirect(
      `${backTo}?error=${encodeURIComponent(
        isEn ? "Something went wrong — try again" : "حدث خطأ — حاول مجدداً",
      )}`,
    );
  }
}

export default async function CertifiedTranslationPage({
  searchParams,
}: PageProps) {
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  const L = (path: string) => withLocalePrefix(path, locale);
  const sp = await searchParams;
  const error = typeof sp.error === "string" ? sp.error : undefined;

  const data = getExtraPage(SLUG, locale);
  const faqs = getFaqsForExtraPage(SLUG, locale);
  const [session] = await Promise.all([auth()]);

  const title = data?.h1 || (isEn ? "Certified Translation" : "ترجمة معتمدة");
  const lead = isEn
    ? "Official translations accepted by UKVI, universities, and embassies — fixed £25 per page, order and pay online in minutes."
    : "ترجمات رسمية مقبولة من UKVI والجامعات والسفارات — سعر ثابت £25 للصفحة، اطلب وادفع أونلاين في دقائق.";

  return (
    <main className="eteform-page">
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
            price: String(PRICE_PER_PAGE),
          }),
          ...(faqs.length
            ? [faqJsonLd(faqs.map((f) => ({ question: f.question, answer: f.answer })))]
            : []),
        ]}
      />

      {/* Hero */}
      <section className="eteform-dl-hero">
        <div className="eteform-dl-hero-inner">
          <nav className="eteform-svc-crumb" aria-label={isEn ? "Breadcrumb" : "مسار التنقل"}>
            <Link href={L("/")}>{isEn ? "Home" : "الرئيسية"}</Link>
            <span aria-hidden>/</span>
            <span>{title}</span>
          </nav>
          <p className="eteform-svc-kicker">
            {isEn ? "Document Services" : "خدمات التوثيق"}
          </p>
          <h1 className="eteform-dl-hero-title">{title}</h1>
          <p className="eteform-dl-hero-lead">{lead}</p>
        </div>
      </section>

      {/* Interactive Form */}
      <section className="eteform-dl-form-section">
        <div className="eteform-dl-form-inner">
          <CertifiedTranslationForm
            locale={locale}
            action={submitCertifiedTranslationOrder}
            sessionName={session?.user?.name || undefined}
            sessionEmail={session?.user?.email || undefined}
            initialError={error}
          />
        </div>
      </section>

      {/* Content sections (existing SEO copy) */}
      {data?.sections?.length ? (
        <section className="eteform-dl-how">
          <div className="eteform-dl-how-inner">
            {data.sections.map((s) => (
              <div key={s.title} style={{ marginBottom: "2rem" }}>
                <h2>{s.title}</h2>
                {s.body ? (
                  <p>
                    <ProseText locale={locale}>{s.body}</ProseText>
                  </p>
                ) : null}
                {s.bullets?.length ? (
                  <ul>
                    {s.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* FAQ */}
      {faqs.length ? (
        <section className="eteform-dl-faq">
          <div className="eteform-dl-faq-inner">
            <h2>{isEn ? "Frequently asked questions" : "الأسئلة الشائعة"}</h2>
            {faqs.map((faq) => (
              <details key={faq.id} className="eteform-dl-faq-item">
                <summary>{faq.question}</summary>
                <p>
                  <ProseText locale={locale}>{faq.answer}</ProseText>
                </p>
              </details>
            ))}
          </div>
        </section>
      ) : null}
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
  return applyVisEnMeta(meta, "/en/certified-translation", locale);
}
