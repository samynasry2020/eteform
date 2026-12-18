import "@/styles/pages/pvo.css";
import { isDisposableEmail } from "@/lib/disposable-email";
import { requireRecaptcha } from "@/server/security/recaptcha";
import { RecaptchaForm } from "@/components/site/recaptcha-form";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthError } from "next-auth";
import { auth, signIn } from "@/server/auth";
import { JsonLdScript, breadcrumbJsonLd } from "@/components/seo/json-ld";
import { getRequestLocale, withLocalePrefix } from "@/lib/i18n";
import { noindexSelfCanonical } from "@/lib/seo";
import { isNextRedirect } from "@/lib/is-next-redirect";
import { getCompanyProfile } from "@/server/services/companies-house";
import { getActivePaymentMethods } from "@/server/services/formation";
import {
  createGuestServiceOrder,
  GuestCheckoutError,
} from "@/server/services/guest-checkout";
import { guestServiceOrderSchema } from "@/lib/validation/misc";
import {
  APP_RATE,
  clientIpForLimit,
  rateLimit,
} from "@/server/security/rate-limit";
import { looksLikeCheckoutSpamName } from "@/lib/checkout-spam";

type Props = {
  searchParams: Promise<{
    number?: string;
    error?: string;
  }>;
};

export async function generateMetadata({
  searchParams,
}: { searchParams: Props["searchParams"] }): Promise<Metadata> {
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  const title = isEn
    ? "Order commercial business address"
    : "اطلب العنوان التجاري الحقيقي";
  return {
    title,
    ...noindexSelfCanonical("/order/service", locale),
  };
}

async function submitGuestServiceOrder(formData: FormData) {
  "use server";

  const locale = formData.get("locale") === "en" ? "en" : "ar";
  const isEn = locale === "en";
  const raw = {
    companyNumber: String(formData.get("companyNumber") || ""),
    clientName: String(formData.get("clientName") || ""),
    clientEmail: String(formData.get("clientEmail") || ""),
    clientPhone: String(formData.get("clientPhone") || ""),
    clientCountry: String(formData.get("clientCountry") || "") || undefined,
    password: String(formData.get("password") || "") || undefined,
    paymentMethod: String(formData.get("paymentMethod") || ""),
    locale,
  };

  const backTo = `/order/service?number=${encodeURIComponent(raw.companyNumber)}`;

  const ip = await clientIpForLimit();
  const limited = rateLimit(`service-order-ip:${ip}`, APP_RATE.guestOrderLaunch);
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
    action: "guest_service_order",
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


  const parsed = guestServiceOrderSchema.safeParse(raw);
  if (!parsed.success) {
    redirect(
      `${backTo}&error=${encodeURIComponent(
        isEn ? "Check the form fields" : "راجع حقول النموذج",
      )}`,
    );
  }

  const session = await auth();

  try {
    const result = await createGuestServiceOrder({
      ...parsed.data,
      preferredPaymentMethod: parsed.data.paymentMethod,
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
      redirect(`${backTo}&error=${encodeURIComponent(error.message)}`);
    }
    console.error("submitGuestServiceOrder", error);
    redirect(
      `${backTo}&error=${encodeURIComponent(
        isEn ? "Something went wrong — try again" : "حدث خطأ — حاول مجدداً",
      )}`,
    );
  }
}

export default async function OrderServicePage({ searchParams }: Props) {
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  const L = (path: string) => withLocalePrefix(path, locale);
  const sp = await searchParams;
  const number = (sp.number || "").trim().toUpperCase();

  if (!number) {
    redirect(L("/company-check"));
  }

  const [profile, session, paymentMethods] = await Promise.all([
    getCompanyProfile(number),
    auth(),
    getActivePaymentMethods(locale),
  ]);

  if (!profile) {
    return (
      <main className="pvo-section">
        <div className="pvo-section-inner">
          <h1>{isEn ? "Company not found" : "لم يتم العثور على الشركة"}</h1>
          <p>
            {isEn
              ? "We couldn't find that company number. Check it and try again."
              : "لم نجد رقم الشركة هذا. تحقق منه وحاول مجدداً."}
          </p>
          <Link href={L("/company-check")} className="btn btn-gold">
            {isEn ? "Back to company check" : "العودة لفحص الشركة"}
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="pvo-section">
      <div className="pvo-section-inner">
        <JsonLdScript
          data={breadcrumbJsonLd([
            { name: isEn ? "Home" : "الرئيسية", url: L("/") },
            { name: isEn ? "Real commercial address" : "عنوان تجاري حقيقي", url: L("/service/premium-virtual-office") },
            { name: isEn ? "Order" : "الطلب", url: L("/order/service") },
          ])}
        />
        <nav className="eteform-svc-crumb" aria-label={isEn ? "Breadcrumb" : "مسار التنقل"}>
          <Link href={L("/")}>{isEn ? "Home" : "الرئيسية"}</Link>
          <span aria-hidden>/</span>
          <Link href={L("/service/premium-virtual-office")}>
            {isEn ? "Real commercial address" : "عنوان تجاري حقيقي"}
          </Link>
          <span aria-hidden>/</span>
          <span>{isEn ? "Order" : "الطلب"}</span>
        </nav>

        <h1>
          {isEn
            ? "Order commercial business address"
            : "اطلب العنوان التجاري الحقيقي"}
        </h1>

        <div className="pvo-check-result">
          <h3>{profile.companyName}</h3>
          <p>{profile.companyNumber}</p>
        </div>

        {sp.error ? <p className="pvo-check-error">{sp.error}</p> : null}

        <RecaptchaForm recaptchaAction="guest_service_order" action={submitGuestServiceOrder} className="pvo-check-form">
          <input type="hidden" name="companyNumber" value={profile.companyNumber} />
          <input type="hidden" name="locale" value={locale} />

          <label>
            {isEn ? "Full name" : "الاسم الكامل"}
            <input
              name="clientName"
              required
              defaultValue={session?.user?.name || ""}
              readOnly={Boolean(session?.user)}
              className="pvo-check-input"
            />
          </label>

          <label>
            {isEn ? "Email" : "البريد الإلكتروني"}
            <input
              type="email"
              name="clientEmail"
              required
              defaultValue={session?.user?.email || ""}
              readOnly={Boolean(session?.user)}
              className="pvo-check-input"
            />
          </label>

          <label>
            {isEn ? "Phone" : "الهاتف"}
            <input name="clientPhone" required className="pvo-check-input" />
          </label>

          {!session?.user ? (
            <label>
              {isEn ? "Set a password (8+ characters)" : "اختر كلمة مرور (٨ أحرف فأكثر)"}
              <input
                type="password"
                name="password"
                minLength={8}
                required
                className="pvo-check-input"
              />
            </label>
          ) : null}

          <fieldset>
            <legend>{isEn ? "Payment method" : "طريقة الدفع"}</legend>
            {paymentMethods.map((m, i) => (
              <label key={m.id} className="pvo-check-row">
                <input
                  type="radio"
                  name="paymentMethod"
                  value={m.id}
                  defaultChecked={i === 0}
                  required
                />
                {m.name}
              </label>
            ))}
          </fieldset>

          <button type="submit" className="btn btn-gold">
            {isEn ? "Confirm order — £650" : "تأكيد الطلب — £650"}
          </button>
        </RecaptchaForm>
      </div>
    </main>
  );
}
