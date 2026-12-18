"use client";

import { withRecaptchaAction } from "@/components/site/with-recaptcha-action";
import { useMemo, useState } from "react";
import { getCountryOptions } from "@/lib/iso-countries";
import { getIdvRequirements } from "@/lib/identity-verification-requirements";
import {
  identityVerificationUnitPriceGbp,
  type IdentityVerificationVariant,
} from "@/lib/identity-verification-products";

type Locale = "ar" | "en";

const PRICE_GBP = identityVerificationUnitPriceGbp("biometric");
const EXPRESS_GBP = identityVerificationUnitPriceGbp("express");

function pick(locale: Locale) {
  return (o: { ar: string; en: string }) => o[locale];
}

export default function IdentityVerificationForm({
  locale,
  action,
  sessionName,
  sessionEmail,
  initialError,
  initialVariant = "biometric",
}: {
  locale: Locale;
  action: (formData: FormData) => void;
  sessionName?: string;
  sessionEmail?: string;
  initialError?: string;
  initialVariant?: IdentityVerificationVariant;
}) {
  const label = pick(locale);
  const isEn = locale === "en";
  const countries = useMemo(() => getCountryOptions(locale), [locale]);

  const [clientName, setClientName] = useState(sessionName || "");
  const [clientEmail, setClientEmail] = useState(sessionEmail || "");
  const [clientPhone, setClientPhone] = useState("");
  const [clientCountry, setClientCountry] = useState("SA");
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [variant, setVariant] =
    useState<IdentityVerificationVariant>(initialVariant);
  const emailLocked = Boolean(sessionEmail);
  const priceGbp = variant === "express" ? EXPRESS_GBP : PRICE_GBP;
  // The manual option was retired on 11 Dec 2026: this stays false.
  const isManual = variant === "non_biometric";

  const requirements = useMemo(
    () => getIdvRequirements(clientCountry),
    [clientCountry],
  );

  const canSubmit =
    clientName.trim().length >= 2 &&
    clientEmail.trim().includes("@") &&
    clientPhone.trim().length >= 5 &&
    termsAccepted;

  return (
    <form action={withRecaptchaAction(action, "identity_verification")} className="eteform-idv-form">
      <input type="hidden" name="locale" value={locale} />

      <div className="eteform-idv-form-head">
        <h2>{isEn ? "Order form" : "نموذج الطلب"}</h2>
        <p className="eteform-idv-form-fee">
          {isEn ? "Service fee: " : "رسوم الخدمة: "}
          <strong>£{priceGbp}</strong>
          {isEn ? " · one person" : " · شخص واحد"}
        </p>
      </div>

      <fieldset className="eteform-idv-choices">
        <legend>
          {isEn ? "How fast do you need it?" : "ما السرعة المطلوبة؟"}
        </legend>
        <label
          className={
            variant === "biometric"
              ? "eteform-idv-choice is-selected"
              : "eteform-idv-choice"
          }
        >
          <input
            type="radio"
            name="variant"
            value="biometric"
            checked={variant === "biometric"}
            onChange={() => setVariant("biometric")}
          />
          <span>
            <strong>{isEn ? "Standard" : "القياسي"}</strong>
            <span className="eteform-idv-choice-price">£{PRICE_GBP}</span>
            <small>
              {isEn
                ? "Completed within 3 working days · per person"
                : "يُنجَز خلال 3 أيام عمل · للشخص"}
            </small>
          </span>
        </label>
        <label
          className={
            variant === "express"
              ? "eteform-idv-choice is-selected"
              : "eteform-idv-choice"
          }
        >
          <input
            type="radio"
            name="variant"
            value="express"
            checked={variant === "express"}
            onChange={() => setVariant("express")}
          />
          <span>
            <strong>{isEn ? "Express" : "المستعجل"}</strong>
            <span className="eteform-idv-choice-price">£{EXPRESS_GBP}</span>
            <small>
              {isEn
                ? "Target 30 minutes, subject to eligibility · per person"
                : "مدته المستهدفة 30 دقيقة حسب الأهلية وتوافق المستندات وتوفر الخدمة · للشخص"}
            </small>
          </span>
        </label>
      </fieldset>

      {initialError ? (
        <p className="eteform-idv-alert" role="alert">
          {initialError}
        </p>
      ) : null}

      <p className="eteform-idv-form-lead">
        {isEn
          ? "Enter all personal details in English only (Latin letters), exactly as on your passport. Arabic script in the name field may delay or reject the check."
          : "أدخل كل البيانات الشخصية بالإنجليزية فقط (حروف لاتينية)، كما في جواز السفر حرفاً بحرف. كتابة الاسم بالعربية قد تؤخر التحقق أو ترفضه."}
      </p>

      <div className="eteform-idv-fields">
        <div className="eteform-idv-field eteform-idv-field--full">
          <label htmlFor="idv-name">
            {isEn
              ? "Full name in English (as on passport)"
              : "الاسم الكامل بالإنجليزية (كما في الجواز)"}
          </label>
          <input
            id="idv-name"
            name="clientName"
            type="text"
            required
            autoComplete="name"
            dir="ltr"
            lang="en"
            placeholder={
              isEn ? "e.g. Ahmed Mohamed Ali" : "مثال: Ahmed Mohamed Ali"
            }
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
          />
          <small>
            {isEn
              ? "Use English letters only — match your passport spelling."
              : "استخدم الحروف الإنجليزية فقط — طابق تهجئة جواز السفر."}
          </small>
        </div>

        <div className="eteform-idv-field">
          <label htmlFor="idv-email">
            {isEn ? "Email" : "البريد الإلكتروني"}
          </label>
          <input
            id="idv-email"
            name="clientEmail"
            type="email"
            required
            autoComplete="email"
            value={clientEmail}
            onChange={(e) => setClientEmail(e.target.value)}
            readOnly={emailLocked}
          />
        </div>

        <div className="eteform-idv-field">
          <label htmlFor="idv-phone">
            {isEn ? "Phone (WhatsApp)" : "الجوال (واتساب)"}
          </label>
          <input
            id="idv-phone"
            name="clientPhone"
            type="tel"
            required
            autoComplete="tel"
            value={clientPhone}
            onChange={(e) => setClientPhone(e.target.value)}
            placeholder="+966…"
            dir="ltr"
          />
        </div>

        <div className="eteform-idv-field eteform-idv-field--full">
          <label htmlFor="idv-country">
            {isEn
              ? "Country of residence / nationality context"
              : "بلد الإقامة / سياق الجنسية"}
          </label>
          <select
            id="idv-country"
            name="clientCountry"
            value={clientCountry}
            onChange={(e) => setClientCountry(e.target.value)}
          >
            {countries.map((c) => (
              <option key={c.code} value={c.code}>
                {c.label}
              </option>
            ))}
          </select>
          <small>
            {isEn
              ? "Document requirements below update when you change this country."
              : "متطلبات المستندات أدناه تتحدّث عند تغيير الدولة."}
          </small>
        </div>
      </div>

      <div className="eteform-idv-docs" aria-live="polite">
        <h3>
          {isManual
            ? isEn
              ? "Documents for a passport without a chip"
              : "مستندات الجواز بلا شريحة"
            : isEn
              ? "Documents for your selected country"
              : "المستندات حسب الدولة المختارة"}
        </h3>
        {isManual ? (
          <p className="eteform-idv-docs-lead">
            {isEn
              ? "Have these ready before you pay. After payment a specialist reviews them by hand."
              : "جهّزها قبل الدفع. بعد الدفع يراجعها مختص يدوياً."}
          </p>
        ) : requirements.note ? (
          <p className="eteform-idv-docs-lead">{label(requirements.note)}</p>
        ) : (
          <p className="eteform-idv-docs-lead">
            {isEn
              ? "Have these ready before you pay. After payment you upload them through the secure verification link."
              : "جهّزها قبل الدفع. بعد الدفع ترفعها عبر رابط التحقق الآمن."}
          </p>
        )}

        <h4>{isEn ? "Proof of identity" : "إثبات الهوية"}</h4>
        <ul>
          {isManual ? (
            <li>
              {isEn
                ? "Machine-readable passport without an electronic chip (photo page and machine-readable lines). An e-passport with a chip uses the £30 check."
                : "جواز مقروء آلياً بدون شريحة إلكترونية (صفحة الصورة والسطور المقروءة آلياً). جواز الشريحة يستخدم فحص £30."}
            </li>
          ) : (
            requirements.identityDocs.map((doc, i) => (
              <li key={`id-${i}`}>{label(doc)}</li>
            ))
          )}
        </ul>

        <h4>{isEn ? "Proof of address" : "إثبات العنوان"}</h4>
        <ul>
          {isManual ? (
            <>
              <li>
                {isEn
                  ? "National address certificate in your name"
                  : "شهادة العنوان الوطني باسمك"}
              </li>
              <li>
                {isEn
                  ? "Or another official proof of address from the last 3 months (utility bill, bank statement, or government letter)"
                  : "أو إثبات عنوان رسمي آخر خلال آخر 3 أشهر (فاتورة خدمات أو كشف حساب أو خطاب جهة حكومية)"}
              </li>
            </>
          ) : (
            requirements.addressDocs.map((doc, i) => (
              <li key={`addr-${i}`}>{label(doc)}</li>
            ))
          )}
        </ul>

        {isManual ? (
          <p className="eteform-idv-docs-tip">
            {isEn
              ? "A specialist reviews the passport and the address papers. This work is done by hand."
              : "يراجع مختص الجواز وأوراق العنوان. هذا العمل يُنجَز يدوياً."}
          </p>
        ) : (
          requirements.tips?.map((tip, i) => (
            <p key={`tip-${i}`} className="eteform-idv-docs-tip">
              {label(tip)}
            </p>
          ))
        )}
      </div>

      <label className="eteform-idv-terms">
        <input
          type="checkbox"
          checked={termsAccepted}
          onChange={(e) => setTermsAccepted(e.target.checked)}
        />
        <span>
          {isManual
            ? isEn
              ? "I confirm my details are accurate, entered in English as on my passport, and I understand this check is a manual specialist review of a passport without a chip."
              : "أؤكّد أن بياناتي صحيحة ومكتوبة بالإنجليزية كما في الجواز، وأفهم أن الفحص مراجعة يدوية من مختص لجواز بلا شريحة."
            : isEn
              ? "I confirm my details are accurate, entered in English as on my passport, and I will complete the identity check with valid ID and proof of address after payment."
              : "أؤكّد أن بياناتي صحيحة ومكتوبة بالإنجليزية كما في الجواز، وسأكمل تحقق الهوية بمستند هوية ساري وإثبات عنوان بعد الدفع."}
        </span>
      </label>

      <button
        type="submit"
        className="eteform-idv-submit"
        disabled={!canSubmit}
      >
        {isEn
          ? `Continue to payment — £${priceGbp}`
          : `المتابعة للدفع — £${priceGbp}`}
      </button>
    </form>
  );
}
