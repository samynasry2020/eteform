"use client";

import { withRecaptchaAction } from "@/components/site/with-recaptcha-action";
import { useMemo, useState } from "react";
import {
  UK_TRADEMARK_PACKAGES,
  getUkTrademarkPackage,
  ukTrademarkTotalGbp,
  type UkTrademarkMarkKind,
  type UkTrademarkPackageId,
} from "@/lib/uk-trademark-data";

type Locale = "ar" | "en";

const TOTAL_STEPS = 4;

const MARK_KINDS: Array<{
  value: UkTrademarkMarkKind;
  label: { ar: string; en: string };
}> = [
  { value: "word", label: { ar: "كلمة / اسم فقط", en: "Word / name only" } },
  { value: "logo", label: { ar: "شعار فقط", en: "Logo only" } },
  { value: "combined", label: { ar: "كلمة + شعار", en: "Word + logo" } },
];

function L(locale: Locale) {
  return (o: { ar: string; en: string }) => o[locale];
}

export default function UkTrademarkForm({
  locale,
  action,
  sessionName,
  sessionEmail,
  initialError,
  initialPackageId,
}: {
  locale: Locale;
  action: (formData: FormData) => void;
  sessionName?: string;
  sessionEmail?: string;
  initialError?: string;
  initialPackageId?: UkTrademarkPackageId;
}) {
  const t = L(locale);
  const isEn = locale === "en";
  const [step, setStep] = useState(initialError ? TOTAL_STEPS : 1);

  const [packageId, setPackageId] = useState<UkTrademarkPackageId>(
    initialPackageId && getUkTrademarkPackage(initialPackageId)
      ? initialPackageId
      : "precheck",
  );
  const [markKind, setMarkKind] = useState<UkTrademarkMarkKind>("word");
  const [markText, setMarkText] = useState("");
  const [classesDescription, setClassesDescription] = useState("");
  const [clientName, setClientName] = useState(sessionName || "");
  const [clientEmail, setClientEmail] = useState(sessionEmail || "");
  const [clientPhone, setClientPhone] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [fileName, setFileName] = useState("");

  const selected = useMemo(
    () => getUkTrademarkPackage(packageId)!,
    [packageId],
  );
  const total = ukTrademarkTotalGbp(selected);
  const needsLogo = markKind === "logo" || markKind === "combined";

  const stepLabels = isEn
    ? ["Package", "Mark details", "Your details", "Review & pay"]
    : ["الباقة", "تفاصيل العلامة", "بياناتك", "المراجعة والدفع"];

  function canAdvance(s: number): boolean {
    if (s === 1) return Boolean(getUkTrademarkPackage(packageId));
    if (s === 2) {
      if (!markText.trim() || classesDescription.trim().length < 3) return false;
      if (needsLogo && !fileName) return false;
      return true;
    }
    if (s === 3) {
      return !!(clientName.trim() && clientEmail.trim() && clientPhone.trim());
    }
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
    <form action={withRecaptchaAction(action, "uk_trademark_application")} className="eteform-dl-form" id="uk-trademark-order">
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="packageId" value={packageId} />
      <input type="hidden" name="markKind" value={markKind} />

      <div className="eteform-dl-steps">
        {stepLabels.map((label, i) => (
          <div
            key={label}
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
        {isEn ? "Total due now: " : "الإجمالي المستحق الآن: "}
        <strong style={{ color: "var(--eteform-gold, #C9A84C)" }}>£{total}</strong>
        <span className="eteform-tm-total-note">
          {isEn
            ? ` (service £${selected.serviceFeeGbp} + government / UKIPO £${selected.governmentFeeGbp})`
            : ` (خدمة £${selected.serviceFeeGbp} + رسوم حكومية / UKIPO £${selected.governmentFeeGbp})`}
        </span>
      </p>

      <div
        className="eteform-dl-step-content"
        style={{ display: step === 1 ? "block" : "none" }}
      >
        <h2 className="eteform-dl-step-title">
          {isEn ? "Choose your package" : "اختر باقتك"}
        </h2>
        <p className="eteform-dl-step-lead">
          {isEn
            ? "Government fees go to UKIPO in full. We keep none of that part."
            : "رسوم الحكومة تُدفع لـ UKIPO كاملة — لا نحتفظ منها بشيء."}
        </p>
        <div className="eteform-tm-pkg-grid">
          {UK_TRADEMARK_PACKAGES.map((pkg) => {
            const pkgTotal = ukTrademarkTotalGbp(pkg);
            const active = packageId === pkg.id;
            return (
              <button
                key={pkg.id}
                type="button"
                className={`eteform-tm-pkg-card ${active ? "is-active" : ""} ${pkg.popular ? "is-popular" : ""}`}
                onClick={() => setPackageId(pkg.id)}
              >
                {pkg.popular ? (
                  <span className="eteform-tm-pkg-badge">
                    {isEn ? "Most popular" : "الأكثر طلباً"}
                  </span>
                ) : null}
                <strong>{t(pkg.name)}</strong>
                <span className="eteform-tm-pkg-refund">{t(pkg.refundLabel)}</span>
                <span className="eteform-tm-pkg-price">£{pkg.serviceFeeGbp}</span>
                <span className="eteform-tm-pkg-vat">
                  {isEn ? "inc. VAT (service)" : "شامل VAT (خدمة)"}
                </span>
                <span className="eteform-tm-pkg-gov">
                  {pkg.processingFeeGbp > 0 ? (isEn ? `+ £${pkg.processingFeeGbp} processing fee` : `+ £${pkg.processingFeeGbp} رسوم معالجة`) : null}
                </span>
                <span className="eteform-tm-pkg-gov">
                  {isEn
                    ? `+ £${pkg.governmentFeeGbp} government / UKIPO fees`
                    : `+ £${pkg.governmentFeeGbp} رسوم حكومية / UKIPO`}
                </span>
                <span className="eteform-tm-pkg-sum">
                  {isEn ? `Total £${pkgTotal}` : `الإجمالي £${pkgTotal}`}
                </span>
                <ul>
                  {pkg.features[locale].map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </button>
            );
          })}
        </div>
      </div>

      <div
        className="eteform-dl-step-content"
        style={{ display: step === 2 ? "block" : "none" }}
      >
        <h2 className="eteform-dl-step-title">
          {isEn ? "Describe the mark" : "صف العلامة"}
        </h2>
        <div className="eteform-dl-form-grid">
          <div className="eteform-dl-field">
            <label>{isEn ? "Mark type" : "نوع العلامة"}</label>
            <select
              value={markKind}
              onChange={(e) => setMarkKind(e.target.value as UkTrademarkMarkKind)}
            >
              {MARK_KINDS.map((k) => (
                <option key={k.value} value={k.value}>
                  {t(k.label)}
                </option>
              ))}
            </select>
          </div>
          <div className="eteform-dl-field">
            <label>
              {isEn ? "Word mark / brand name" : "نص العلامة / اسم العلامة"}
            </label>
            <input
              name="markText"
              value={markText}
              onChange={(e) => setMarkText(e.target.value)}
              maxLength={255}
              required={step === 2}
            />
          </div>
          <div className="eteform-dl-field" style={{ gridColumn: "1 / -1" }}>
            <label>
              {isEn
                ? "Goods / services (classes)"
                : "السلع أو الخدمات (الفئات)"}
            </label>
            <textarea
              name="classesDescription"
              value={classesDescription}
              onChange={(e) => setClassesDescription(e.target.value)}
              rows={4}
              maxLength={2000}
              placeholder={
                isEn
                  ? "e.g. Class 35 advertising; online retail of clothing"
                  : "مثال: فئة 35 إعلان؛ تجارة ملابس أونلاين"
              }
              required={step === 2}
            />
          </div>
          {needsLogo ? (
            <div className="eteform-dl-field" style={{ gridColumn: "1 / -1" }}>
              <label>{isEn ? "Logo file" : "ملف الشعار"}</label>
              <input
                type="file"
                name="logo"
                accept="image/png,image/jpeg,image/webp,image/svg+xml,.pdf"
                onChange={(e) =>
                  setFileName(e.target.files?.[0]?.name || "")
                }
                required={step === 2 && needsLogo}
              />
              {fileName ? (
                <span className="eteform-dl-file-name">{fileName}</span>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>

      <div
        className="eteform-dl-step-content"
        style={{ display: step === 3 ? "block" : "none" }}
      >
        <h2 className="eteform-dl-step-title">
          {isEn ? "Your contact details" : "بيانات التواصل"}
        </h2>
        <div className="eteform-dl-form-grid">
          <div className="eteform-dl-field">
            <label>{isEn ? "Full name" : "الاسم الكامل"}</label>
            <input
              name="clientName"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              required={step === 3}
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
              required={step === 3}
            />
          </div>
          <div className="eteform-dl-field">
            <label>{isEn ? "Phone / WhatsApp" : "هاتف / واتساب"}</label>
            <input
              name="clientPhone"
              value={clientPhone}
              onChange={(e) => setClientPhone(e.target.value)}
              required={step === 3}
              dir="ltr"
            />
          </div>
        </div>
      </div>

      <div
        className="eteform-dl-step-content"
        style={{ display: step === 4 ? "block" : "none" }}
      >
        <h2 className="eteform-dl-step-title">
          {isEn ? "Review and pay" : "مراجعة والدفع"}
        </h2>
        <ul className="eteform-tm-review">
          <li>
            <strong>{isEn ? "Package" : "الباقة"}:</strong> {t(selected.name)}
          </li>
          <li>
            <strong>{isEn ? "Service" : "الخدمة"}:</strong> £
            {selected.serviceFeeGbp}
          </li>
          <li>
            <strong>{isEn ? "Government / UKIPO" : "الحكومة / UKIPO"}:</strong> £
            {selected.governmentFeeGbp}
          </li>
          <li>
            <strong>{isEn ? "Total" : "الإجمالي"}:</strong> £{total}
          </li>
          <li>
            <strong>{isEn ? "Mark" : "العلامة"}:</strong> {markText} (
            {MARK_KINDS.find((k) => k.value === markKind)
              ? t(MARK_KINDS.find((k) => k.value === markKind)!.label)
              : markKind}
            )
          </li>
        </ul>
        <label className="eteform-dl-check">
          <input
            type="checkbox"
            checked={termsAccepted}
            onChange={(e) => setTermsAccepted(e.target.checked)}
          />
          <span>
            {isEn
              ? "I understand UKIPO fees are paid to the office, objections are not included, and UKIPO decides registration."
              : "أفهم أن رسوم UKIPO تُدفع للمكتب، والاعتراضات غير مشمولة، وقرار التسجيل لمكتب العلامات."}
          </span>
        </label>
      </div>

      <div className="eteform-dl-form-nav">
        {step > 1 ? (
          <button type="button" className="btn btn-outline-gold" onClick={back}>
            {isEn ? "Back" : "رجوع"}
          </button>
        ) : (
          <span />
        )}
        {step < TOTAL_STEPS ? (
          <button
            type="button"
            className="btn btn-gold"
            onClick={next}
            disabled={!canAdvance(step)}
          >
            {isEn ? "Continue" : "متابعة"}
          </button>
        ) : (
          <button
            type="submit"
            className="btn btn-gold"
            disabled={!canAdvance(4)}
          >
            {isEn ? `Pay £${total}` : `ادفع £${total}`}
          </button>
        )}
      </div>
    </form>
  );
}
