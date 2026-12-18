/**
 * Client-safe reCAPTCHA helpers (site key only — never the secret).
 * Supports Next (NEXT_PUBLIC_*) and Astro marketing (PUBLIC_*).
 */
export type RecaptchaAction =
  | "contact"
  | "register"
  | "login"
  | "admin_login"
  | "forgot_password"
  | "formation_launch"
  | "company_name_check"
  | "company_lookup"
  | "document_legalisation"
  | "certified_translation"
  | "uk_trademark_application"
  | "identity_verification"
  | "ready_made_company"
  | "guest_service_order"
  | "consultation_order"
  | "intl_order"
  | "usa_order"
  | "egypt_inquiry"
  | "uzbekistan_inquiry"
  | "didww_inquiry"
  | "business_accounts_offer"
  | "activity_help"
  | "site_chat"
  | "lithuania_application"
  | "mobile_login"
  | "mobile_register"
  | "mobile_forgot_password";

export function getRecaptchaSiteKey(): string {
  return (
    process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ||
    process.env.PUBLIC_RECAPTCHA_SITE_KEY ||
    ""
  ).trim();
}

export function isRecaptchaClientEnabled(): boolean {
  return getRecaptchaSiteKey().length > 0;
}

export function recaptchaErrorMessage(locale: "ar" | "en" = "ar"): string {
  return locale === "en"
    ? "Security check failed — please refresh and try again."
    : "فشل التحقق الأمني — حدّث الصفحة وحاول مرة أخرى.";
}
