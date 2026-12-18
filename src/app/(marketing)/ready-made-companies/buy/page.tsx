import "@/styles/pages/ready-made-companies.css";
import { isDisposableEmail } from "@/lib/disposable-email";
import { requireRecaptcha } from "@/server/security/recaptcha";
import { RecaptchaForm } from "@/components/site/recaptcha-form";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthError } from "next-auth";
import { auth, signIn } from "@/server/auth";
import { getRequestLocale } from "@/lib/i18n";
import { withLocalePrefix } from "@/lib/locale";
import { isNextRedirect } from "@/lib/is-next-redirect";
import { noindexSelfCanonical } from "@/lib/seo";
import {
  getReadyMadeCompany,
  readyMadeSellPriceGbp,
  READY_MADE_INCLUSIONS_AR,
  READY_MADE_INCLUSIONS_EN,
} from "@/lib/ready-made-companies";
import {
  createGuestReadyMadeCompanyOrder,
  GuestCheckoutError,
} from "@/server/services/guest-checkout";
import { getActivePaymentMethods } from "@/server/services/formation";
import {
  APP_RATE,
  clientIpForLimit,
  rateLimit,
} from "@/server/security/rate-limit";
import { looksLikeCheckoutSpamName } from "@/lib/checkout-spam";

type Props = {
  searchParams: Promise<{ number?: string; error?: string }>;
};

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Props["searchParams"];
}): Promise<Metadata> {
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  return {
    title: isEn ? "Buy ready-made UK company" : "شراء شركة بريطانية جاهزة",
    ...noindexSelfCanonical("/ready-made-companies/buy", locale),
  };
}

async function submitReadyMadeBuy(formData: FormData) {
  "use server";

  const locale = formData.get("locale") === "en" ? "en" : "ar";
  const isEn = locale === "en";
  const companyNumber = String(formData.get("companyNumber") || "").trim();
  const backTo = `/ready-made-companies/buy?number=${encodeURIComponent(companyNumber)}`;

  const raw = {
    companyNumber,
    clientName: String(formData.get("clientName") || ""),
    clientEmail: String(formData.get("clientEmail") || ""),
    clientPhone: String(formData.get("clientPhone") || ""),
    clientCountry: String(formData.get("clientCountry") || "") || undefined,
    password: String(formData.get("password") || "") || undefined,
    preferredPaymentMethod: String(formData.get("paymentMethod") || "stripe"),
    locale,
  };

  const ip = await clientIpForLimit();
  const limited = rateLimit(`guest-order-ip:${ip}`, APP_RATE.guestOrderLaunch);
  if (!limited.ok) {
    redirect(
      `${backTo}&error=${encodeURIComponent(
        isEn ? "Too many attempts — try later" : "محاولات كثيرة — حاول لاحقاً",
      )}`,
    );
  }

  if (looksLikeCheckoutSpamName(raw.clientName)) {
    redirect(
      `${backTo}&error=${encodeURIComponent(
        isEn ? "Check the form fields" : "راجع حقول النموذج",
      )}}`,
    );
  }

  const captcha = await requireRecaptcha(formData.get("recaptchaToken"), {
    action: "ready_made_company",
    locale,
    force: true,
  });
  if (!captcha.ok) {
    redirect(
      `${backTo}&error=${encodeURIComponent(captcha.error)}`,
    );
  }

  if (isDisposableEmail(raw.clientEmail)) {
    redirect(
      `${backTo}&error=${encodeURIComponent(
        isEn ? "Use a permanent email address" : "استخدم بريداً دائماً",
      )}}`,
    );
  }


  if (!raw.clientName || !raw.clientEmail || !raw.clientPhone) {
    redirect(
      `${backTo}&error=${encodeURIComponent(
        isEn ? "Check the form fields" : "راجع حقول النموذج",
      )}`,
    );
  }

  const session = await auth();

  try {
    const result = await createGuestReadyMadeCompanyOrder({
      ...raw,
      authenticatedUserId: session?.user?.id,
    });

    const invoicePath = `/dashboard/invoices/${result.invoice.id}`;
    if (result.newAccountPassword) {
      try {
        await signIn("client-login", {
          email: raw.clientEmail,
          password: result.newAccountPassword,
          redirectTo: invoicePath,
        });
      } catch (error) {
        if (isNextRedirect(error)) throw error;
        if (!(error instanceof AuthError)) throw error;
        redirect(`/login?callbackUrl=${encodeURIComponent(invoicePath)}`);
      }
    } else {
      redirect(invoicePath);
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
      redirect(`${backTo}&error=${encodeURIComponent(error.message)}`);
    }
    console.error("submitReadyMadeBuy", error);
    redirect(
      `${backTo}&error=${encodeURIComponent(
        isEn ? "Something went wrong — try again" : "حدث خطأ — حاول مجدداً",
      )}`,
    );
  }
}

export default async function ReadyMadeBuyPage({ searchParams }: Props) {
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  const L = (path: string) => withLocalePrefix(path, locale);
  const sp = await searchParams;
  const number = (sp.number || "").trim();
  const company = number ? getReadyMadeCompany(number) : null;
  const session = await auth();
  const paymentMethods = await getActivePaymentMethods(locale);
  const inclusions = isEn ? READY_MADE_INCLUSIONS_EN : READY_MADE_INCLUSIONS_AR;

  if (!company) {
    return (
      <main className="rmc-page">
        <h1>{isEn ? "Company not found" : "الشركة غير متاحة"}</h1>
        <p className="rmc-lead">
          {isEn
            ? "That ready-made listing is missing or no longer available."
            : "هذه الشركة غير موجودة في القائمة أو لم تعد متاحة."}
        </p>
        <Link href={L("/ready-made-companies")} className="btn btn-gold">
          {isEn ? "Back to catalogue" : "العودة للكتالوج"}
        </Link>
      </main>
    );
  }

  const sell = readyMadeSellPriceGbp(company.supplierPriceGbp);

  return (
    <main className="rmc-page">
      <p className="mb-3 text-sm text-[var(--eteform-muted)]">
        <Link href={L("/ready-made-companies")}>
          {isEn ? "Catalogue" : "الكتالوج"}
        </Link>
        <span aria-hidden> · </span>
        {isEn ? "Checkout" : "إتمام الشراء"}
      </p>
      <h1>{isEn ? "Buy ready-made company" : "شراء شركة جاهزة"}</h1>
      {sp.error ? <p className="rmc-error">{sp.error}</p> : null}

      <div className="rmc-buy-card">
        <h2>{company.name}</h2>
        <p className="rmc-buy-meta">
          {isEn ? "Company number" : "رقم الشركة"}: <code>{company.number}</code>
          <br />
          {isEn ? "Incorporated" : "تاريخ التأسيس"}: {company.incorporationDate}
          <br />
          {company.jurisdiction}
        </p>
        <p className="rmc-price">£{sell.toLocaleString("en-GB")}</p>
        <ul className="rmc-includes">
          {inclusions.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <RecaptchaForm recaptchaAction="ready_made_company" action={submitReadyMadeBuy} className="rmc-buy-form">
          <input type="hidden" name="locale" value={locale} />
          <input type="hidden" name="companyNumber" value={company.number} />

          <label>
            {isEn ? "Full name" : "الاسم الكامل"}
            <input name="clientName" required autoComplete="name" />
          </label>
          <label>
            {isEn ? "Email" : "البريد الإلكتروني"}
            <input name="clientEmail" type="email" required autoComplete="email" />
          </label>
          <label>
            {isEn ? "Phone / WhatsApp" : "الجوال / واتساب"}
            <input name="clientPhone" required autoComplete="tel" />
          </label>
          <label>
            {isEn ? "Country" : "الدولة"}
            <input name="clientCountry" autoComplete="country-name" />
          </label>
          {!session?.user ? (
            <label>
              {isEn ? "Create password (8+ characters)" : "أنشئ كلمة مرور (8 أحرف فأكثر)"}
              <input
                name="password"
                type="password"
                required
                minLength={8}
                autoComplete="new-password"
              />
            </label>
          ) : null}
          <label>
            {isEn ? "Payment method" : "طريقة الدفع"}
            <select name="paymentMethod" defaultValue="stripe" required>
              {(paymentMethods.length
                ? paymentMethods
                : [{ id: "stripe", name: isEn ? "Card (Stripe)" : "بطاقة (Stripe)" }]
              ).map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name}
                </option>
              ))}
            </select>
          </label>
          <button type="submit" className="btn btn-gold">
            {isEn
              ? `Continue to pay £${sell.toLocaleString("en-GB")}`
              : `متابعة لدفع £${sell.toLocaleString("en-GB")}`}
          </button>
        </RecaptchaForm>
      </div>
    </main>
  );
}
