"use client";

import { withRecaptchaAction } from "@/components/site/with-recaptcha-action";
import { useMemo, useState } from "react";

type Locale = "ar" | "en";

const TOTAL_STEPS = 4;
const PRICE_PER_PAGE = 25;
const EXPRESS_FEE = 15;

const LANGUAGES = [
  { value: "Arabic", label: { ar: "العربية", en: "Arabic" } },
  { value: "English", label: { ar: "الإنجليزية", en: "English" } },
  { value: "French", label: { ar: "الفرنسية", en: "French" } },
  { value: "Spanish", label: { ar: "الإسبانية", en: "Spanish" } },
  { value: "Turkish", label: { ar: "التركية", en: "Turkish" } },
  { value: "Urdu", label: { ar: "الأردية", en: "Urdu" } },
  { value: "Farsi", label: { ar: "الفارسية", en: "Farsi" } },
  { value: "Russian", label: { ar: "الروسية", en: "Russian" } },
  { value: "German", label: { ar: "الألمانية", en: "German" } },
  { value: "other", label: { ar: "لغة أخرى", en: "Other language" } },
];

function L(locale: Locale) {
  return (o: { ar: string; en: string }) => o[locale];
}

export default function CertifiedTranslationForm({
  locale,
  action,
  sessionName,
  sessionEmail,
  initialError,
}: {
  locale: Locale;
  action: (formData: FormData) => void;
  sessionName?: string;
  sessionEmail?: string;
  initialError?: string;
}) {
  const t = L(locale);
  const isEn = locale === "en";
  const [step, setStep] = useState(initialError ? TOTAL_STEPS : 1);

  const [fromLanguage, setFromLanguage] = useState("Arabic");
  const [fromOther, setFromOther] = useState("");
  const [toLanguage, setToLanguage] = useState("English");
  const [toOther, setToOther] = useState("");
  const [pages, setPages] = useState(1);
  const [express, setExpress] = useState(false);
  const [clientName, setClientName] = useState(sessionName || "");
  const [clientEmail, setClientEmail] = useState(sessionEmail || "");
  const [clientPhone, setClientPhone] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [fileName, setFileName] = useState("");

  const resolvedFrom = fromLanguage === "other" ? fromOther.trim() : fromLanguage;
  const resolvedTo = toLanguage === "other" ? toOther.trim() : toLanguage;

  const total = useMemo(
    () => pages * PRICE_PER_PAGE + (express ? EXPRESS_FEE : 0),
    [pages, express],
  );

  const stepLabels = isEn
    ? ["Languages & pages", "Upload & speed", "Your details", "Review & pay"]
    : ["اللغات والصفحات", "الرفع والسرعة", "بياناتك", "المراجعة والدفع"];

  function canAdvance(s: number): boolean {
    if (s === 1) return !!resolvedFrom && !!resolvedTo && pages >= 1;
    if (s === 2) return !!fileName;
    if (s === 3) return !!(clientName.trim() && clientEmail.trim() && clientPhone.trim());
    if (s === 4) return termsAccepted;
    return false;
  }

  function next() {
    if (step < TOTAL_STEPS && canAdvance(step)) setStep(step + 1);
  }
  function back() {
    if (step > 1) setStep(step - 1);
  }

  const isLocked = Boolean(sessionEmail);

  return (
    <form action={withRecaptchaAction(action, "certified_translation")} className="eteform-dl-form">
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="fromLanguage" value={resolvedFrom} />
      <input type="hidden" name="toLanguage" value={resolvedTo} />
      <input type="hidden" name="pages" value={pages} />
      <input type="hidden" name="express" value={express ? "true" : "false"} />

      <div className="eteform-dl-steps">
        {stepLabels.map((label, i) => (
          <div
            key={i}
            className={`eteform-dl-step-indicator ${i + 1 === step ? "active" : ""} ${i + 1 < step ? "done" : ""}`}
          >
            <span className="eteform-dl-step-num">{i + 1}</span>
            <span className="eteform-dl-step-label">{label}</span>
          </div>
        ))}
      </div>

      {initialError ? (
        <p className="eteform-dl-express-note" role="alert">
          {initialError}
        </p>
      ) : null}

      <p className="eteform-dl-step-lead" style={{ marginTop: "0.5rem" }}>
        {isEn ? "Estimated total: " : "الإجمالي التقديري: "}
        <strong style={{ color: "var(--eteform-gold, #C9A84C)" }}>£{total}</strong>
      </p>

      {/* Step 1 — Languages & pages */}
      <div className="eteform-dl-step-content" style={{ display: step === 1 ? "block" : "none" }}>
        <h2 className="eteform-dl-step-title">
          {isEn ? "Which languages, and how many pages?" : "من أي لغة وإلى أي لغة، وكام صفحة؟"}
        </h2>
        <p className="eteform-dl-step-lead">
          {isEn
            ? "£25 per page (up to 250 words). Need more than 30 pages? Contact us for a custom quote."
            : "£25 للصفحة (حتى 250 كلمة). لمستندات أكبر من 30 صفحة، تواصل معنا لعرض سعر خاص."}
        </p>
        <div className="eteform-dl-form-grid">
          <div className="eteform-dl-field">
            <label>{isEn ? "From language" : "من لغة"}</label>
            <select value={fromLanguage} onChange={(e) => setFromLanguage(e.target.value)}>
              {LANGUAGES.map((lng) => (
                <option key={lng.value} value={lng.value}>
                  {t(lng.label)}
                </option>
              ))}
            </select>
          </div>
          {fromLanguage === "other" ? (
            <div className="eteform-dl-field">
              <label>{isEn ? "Specify source language" : "حدد اللغة المصدر"}</label>
              <input value={fromOther} onChange={(e) => setFromOther(e.target.value)} />
            </div>
          ) : null}
          <div className="eteform-dl-field">
            <label>{isEn ? "To language" : "إلى لغة"}</label>
            <select value={toLanguage} onChange={(e) => setToLanguage(e.target.value)}>
              {LANGUAGES.map((lng) => (
                <option key={lng.value} value={lng.value}>
                  {t(lng.label)}
                </option>
              ))}
            </select>
          </div>
          {toLanguage === "other" ? (
            <div className="eteform-dl-field">
              <label>{isEn ? "Specify target language" : "حدد اللغة الهدف"}</label>
              <input value={toOther} onChange={(e) => setToOther(e.target.value)} />
            </div>
          ) : null}
          <div className="eteform-dl-field">
            <label>{isEn ? "Number of pages" : "عدد الصفحات"}</label>
            <input
              type="number"
              min={1}
              max={30}
              value={pages}
              onChange={(e) => setPages(Math.min(30, Math.max(1, Number(e.target.value) || 1)))}
            />
          </div>
        </div>
      </div>

      {/* Step 2 — Upload & speed (real file input, always mounted) */}
      <div className="eteform-dl-step-content" style={{ display: step === 2 ? "block" : "none" }}>
        <h2 className="eteform-dl-step-title">
          {isEn ? "Upload your document" : "ارفع المستند"}
        </h2>
        <div className="eteform-dl-upload">
          <div className="eteform-dl-dropzone">
            <input
              type="file"
              name="document"
              accept=".pdf,.jpg,.jpeg,.png"
              required
              onChange={(e) => setFileName(e.target.files?.[0]?.name || "")}
              style={{ display: "block", margin: "0 auto" }}
            />
            <p className="muted">
              {fileName
                ? fileName
                : isEn
                  ? "PDF, JPG, or PNG — max 10MB"
                  : "PDF أو JPG أو PNG — الحد الأقصى 10 ميجا"}
            </p>
          </div>
        </div>

        <div className="eteform-dl-express-toggle" style={{ marginTop: "1.25rem" }}>
          <label>
            <input
              type="checkbox"
              checked={express}
              onChange={(e) => setExpress(e.target.checked)}
            />
            {isEn ? `Express — ready in 24 hours (+£${EXPRESS_FEE})` : `مستعجل — جاهز خلال 24 ساعة (+£${EXPRESS_FEE})`}
          </label>
        </div>
      </div>

      {/* Step 3 — Your details */}
      <div className="eteform-dl-step-content" style={{ display: step === 3 ? "block" : "none" }}>
        <h2 className="eteform-dl-step-title">
          {isEn ? "Your details" : "بياناتك"}
        </h2>
        <div className="eteform-dl-form-grid">
          <div className="eteform-dl-field">
            <label>{isEn ? "Full name" : "الاسم الكامل"}</label>
            <input
              name="clientName"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              readOnly={isLocked}
              placeholder={isEn ? "Ahmed Al-Rashid" : "أحمد الراشد"}
            />
          </div>
          <div className="eteform-dl-field">
            <label>{isEn ? "Email" : "البريد الإلكتروني"}</label>
            <input
              type="email"
              name="clientEmail"
              value={clientEmail}
              onChange={(e) => setClientEmail(e.target.value)}
              readOnly={isLocked}
              placeholder="email@example.com"
            />
          </div>
          <div className="eteform-dl-field">
            <label>{isEn ? "Phone" : "رقم الهاتف"}</label>
            <input
              type="tel"
              name="clientPhone"
              value={clientPhone}
              onChange={(e) => setClientPhone(e.target.value)}
              placeholder="+44 7XXX XXX XXX"
            />
          </div>
        </div>
        {!isLocked ? (
          <p className="eteform-dl-notes">
            {isEn
              ? "No password needed now — pay first, then we'll email you a link to set up your account and track this order."
              : "مفيش حاجة تسجّلها دلوقتي — ادفع الأول، وهنبعتلك إيميل تعيّن بيه كلمة مرور لحسابك وتتابع طلبك."}
          </p>
        ) : null}
      </div>

      {/* Step 4 — Review & submit */}
      <div className="eteform-dl-step-content" style={{ display: step === 4 ? "block" : "none" }}>
        <h2 className="eteform-dl-step-title">
          {isEn ? "Review your order" : "راجع طلبك"}
        </h2>
        <div className="eteform-dl-review">
          <div className="eteform-dl-review-section">
            <h3>{isEn ? "Translation" : "الترجمة"}</h3>
            <p>
              {resolvedFrom} → {resolvedTo} · {pages} {isEn ? "page(s)" : "صفحة"}
              {express ? (isEn ? " · Express" : " · مستعجل") : ""}
            </p>
          </div>
          <div className="eteform-dl-review-section">
            <h3>{isEn ? "Contact" : "بيانات التواصل"}</h3>
            <p>{clientName}</p>
            <p className="muted">{clientEmail}</p>
            <p className="muted">{clientPhone}</p>
          </div>
          <div className="eteform-dl-review-total">
            <span>{isEn ? "Total" : "المجموع"}</span>
            <strong>£{total}</strong>
          </div>
        </div>

        <div className="eteform-dl-terms">
          <label>
            <input
              type="checkbox"
              checked={termsAccepted}
              onChange={(e) => setTermsAccepted(e.target.checked)}
            />
            {isEn
              ? "I agree to the terms of service and privacy policy"
              : "أوافق على شروط الخدمة وسياسة الخصوصية"}
          </label>
        </div>

        <p className="eteform-dl-notes">
          {isEn
            ? "Next: you'll be taken to a secure invoice page to pay by card (Stripe) or PayPal."
            : "الخطوة التالية: هتنتقل لصفحة فاتورة آمنة عشان تدفع بالبطاقة (Stripe) أو PayPal."}
        </p>
      </div>

      <div className="eteform-dl-nav">
        {step > 1 && (
          <button type="button" className="eteform-dl-back-btn" onClick={back}>
            {isEn ? "Back" : "رجوع"}
          </button>
        )}
        <div className="eteform-dl-nav-spacer" />
        {step < TOTAL_STEPS ? (
          <button
            type="button"
            className="eteform-dl-next-btn"
            disabled={!canAdvance(step)}
            onClick={next}
          >
            {isEn ? "Continue" : "التالي"}
          </button>
        ) : (
          <button type="submit" className="eteform-dl-submit-btn" disabled={!canAdvance(4)}>
            {isEn ? `Confirm order — £${total}` : `تأكيد الطلب — £${total}`}
          </button>
        )}
      </div>
    </form>
  );
}
