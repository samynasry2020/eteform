"use client";

import { recaptchaErrorMessage } from "@/lib/recaptcha";
import {
  executeRecaptcha,
  isRecaptchaReady,
} from "@/components/site/recaptcha-client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { SiteLocale } from "@/lib/locale";
import { withLocalePrefix } from "@/lib/locale";
import {
  CONSULTATION_ORDER_PATH,
  CONSULTATION_TYPES,
  buildConsultationPrefill,
  getConsultationCopy,
  getConsultationType,
  resolveConsultationFee,
  type ConsultationDepth,
  type ConsultationTypeId,
} from "@/lib/consultation";

type PaymentMethod = { id: string; name: string };

type Props = {
  locale: SiteLocale;
  paymentMethods: PaymentMethod[];
  isAuthenticated: boolean;
  prefillPackage?: string;
  prefillFocus?: string;
  prefillType?: string;
};

type Draft = {
  typeId: ConsultationTypeId;
  depth: ConsultationDepth;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  clientCountry: string;
  clientAddress: string;
  clientCity: string;
  targetCountries: string[];
  description: string;
  budgetRange: string;
  timeline: string;
  typeAnswers: Record<string, string>;
  password: string;
  passwordConfirm: string;
  paymentMethod: "stripe" | "paypal" | "";
};

function money(n: number, locale: SiteLocale) {
  return locale === "en" ? `$${n}` : `${n}$`;
}

export function ConsultationOrderWizard({
  locale,
  paymentMethods,
  isAuthenticated,
  prefillPackage,
  prefillFocus,
  prefillType,
}: Props) {
  const router = useRouter();
  const c = getConsultationCopy(locale);
  const isEn = locale === "en";
  const L = (path: string) => withLocalePrefix(path, locale);
  const prefill = buildConsultationPrefill(
    locale,
    prefillFocus,
    prefillType,
    prefillPackage,
  );

  const [step, setStep] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [draft, setDraft] = useState<Draft>(() => ({
    typeId: prefill.typeId,
    depth: prefill.depth,
    clientName: "",
    clientEmail: "",
    clientPhone: "",
    clientCountry: "",
    clientAddress: "",
    clientCity: "",
    targetCountries: prefill.targetCountries,
    description: prefill.description,
    budgetRange: "",
    timeline: "exploring",
    typeAnswers: {},
    password: "",
    passwordConfirm: "",
    paymentMethod: "",
  }));

  const selectedType = useMemo(
    () => getConsultationType(draft.typeId)!,
    [draft.typeId],
  );

  const fee = useMemo(
    () => resolveConsultationFee(draft.typeId, draft.depth),
    [draft.typeId, draft.depth],
  );

  function patch(partial: Partial<Draft>) {
    setDraft((prev) => ({ ...prev, ...partial }));
    setError(null);
  }

  function setType(typeId: ConsultationTypeId) {
    const next = getConsultationType(typeId)!;
    patch({
      typeId,
      depth: next.deepFeeUsd ? draft.depth : "standard",
      typeAnswers: {},
    });
  }

  function toggleTarget(id: string) {
    setDraft((prev) => {
      const has = prev.targetCountries.includes(id);
      return {
        ...prev,
        targetCountries: has
          ? prev.targetCountries.filter((x) => x !== id)
          : [...prev.targetCountries, id],
      };
    });
    setError(null);
  }

  function setAnswer(fieldId: string, value: string) {
    setDraft((prev) => ({
      ...prev,
      typeAnswers: { ...prev.typeAnswers, [fieldId]: value },
    }));
    setError(null);
  }

  function validate(index: number): string | null {
    if (index === 0 && !selectedType) {
      return isEn ? "Choose a consultation type." : "اختر نوع الاستشارة.";
    }
    if (index === 1) {
      if (draft.clientName.trim().length < 2) {
        return isEn ? "Enter your full name." : "أدخل اسمك الكامل.";
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.clientEmail.trim())) {
        return isEn ? "Enter a valid email." : "أدخل بريداً صالحاً.";
      }
      if (draft.clientPhone.trim().length < 6) {
        return isEn ? "Enter a phone number." : "أدخل رقم الهاتف.";
      }
      if (draft.clientCountry.trim().length < 2) {
        return isEn ? "Enter your country." : "أدخل البلد.";
      }
      if (draft.clientCity.trim().length < 2) {
        return isEn ? "Enter your city." : "أدخل المدينة.";
      }
      if (draft.clientAddress.trim().length < 5) {
        return isEn ? "Enter your street address." : "أدخل عنوان الشارع.";
      }
    }
    if (index === 2) {
      if (!draft.targetCountries.length) {
        return isEn
          ? "Select at least one target country."
          : "اختر دولة مستهدفة واحدة على الأقل.";
      }
      if (!draft.budgetRange.trim()) {
        return isEn ? "Enter a budget range." : "أدخل نطاق الميزانية.";
      }
      if (!draft.timeline) {
        return isEn ? "Choose a timeline." : "اختر الجدول الزمني.";
      }
    }
    if (index === 3) {
      for (const field of selectedType.fields) {
        const answer = (draft.typeAnswers[field.id] || "").trim();
        if (field.required && !answer) {
          return isEn
            ? `Please complete: ${field.labelEn}`
            : `أكمل الحقل: ${field.labelAr}`;
        }
      }
    }
    if (index === 4 && !isAuthenticated) {
      if (draft.password.length < 8) {
        return isEn
          ? "Password must be at least 8 characters."
          : "كلمة المرور 8 أحرف على الأقل.";
      }
      if (draft.password !== draft.passwordConfirm) {
        return isEn
          ? "Password confirmation does not match."
          : "تأكيد كلمة المرور غير متطابق.";
      }
    }
    if (index === 5 && !draft.paymentMethod) {
      return isEn ? "Choose a payment method." : "اختر طريقة الدفع.";
    }
    return null;
  }

  function next() {
    const err = validate(step);
    if (err) {
      setError(err);
      return;
    }
    setStep((s) => Math.min(s + 1, c.steps.length - 1));
  }

  async function submit() {
    const err = validate(5);
    if (err) {
      setError(err);
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const form = new FormData();
      if (await isRecaptchaReady()) {
        const token = await executeRecaptcha("consultation_order");
        if (!token) throw new Error("recaptcha");
        form.set("recaptchaToken", token);
      }
      form.set(
        "payload",
        JSON.stringify({
          typeId: draft.typeId,
          depth: draft.depth,
          clientName: draft.clientName,
          clientEmail: draft.clientEmail,
          clientPhone: draft.clientPhone,
          clientCountry: draft.clientCountry,
          clientAddress: draft.clientAddress,
          clientCity: draft.clientCity,
          targetCountries: draft.targetCountries,
          description: draft.description,
          budgetRange: draft.budgetRange,
          timeline: draft.timeline,
          typeAnswers: draft.typeAnswers,
          paymentMethod: draft.paymentMethod,
          password: isAuthenticated ? undefined : draft.password,
          locale,
        }),
      );
      if (file) form.set("supportingFile", file);

      const res = await fetch("/api/consultation-order", {
        method: "POST",
        body: form,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data?.code === "ACCOUNT_EXISTS") {
          setError(c.accountExists);
          return;
        }
        setError(
          typeof data?.error === "string" ? data.error : c.errorGeneric,
        );
        return;
      }
      if (data?.payPath) {
        router.push(L(data.payPath));
        return;
      }
      setError(c.errorGeneric);
    } catch {
      setError(c.errorGeneric);
    } finally {
      setSubmitting(false);
    }
  }

  const payMethods = paymentMethods.filter(
    (m) => m.id === "stripe" || m.id === "paypal",
  );

  return (
    <div className="lt-order-wizard eteform-consultation-order">
      <ol className="lt-progress-steps" aria-label={isEn ? "Steps" : "الخطوات"}>
        {c.steps.map((label, i) => (
          <li
            key={label}
            className={
              i === step ? "is-active" : i < step ? "is-done" : undefined
            }
          >
            <button type="button" onClick={() => i < step && setStep(i)}>
              <span>{i + 1}</span>
              {label}
            </button>
          </li>
        ))}
      </ol>

      {error ? (
        <p className="lt-form-error" role="alert">
          {error}
        </p>
      ) : null}

      {step === 0 ? (
        <div className="lt-order-step">
          <h2>{c.typeStep}</h2>
          <label className="lt-field">
            <span>{isEn ? "Consultation type" : "نوع الاستشارة"}</span>
            <select
              className="input"
              value={draft.typeId}
              onChange={(e) => setType(e.target.value as ConsultationTypeId)}
            >
              {CONSULTATION_TYPES.map((t) => (
                <option key={t.id} value={t.id}>
                  {(isEn ? t.titleEn : t.titleAr) +
                    ` — ${money(t.feeUsd, locale)}`}
                  {t.popular ? (isEn ? " · popular" : " · شائعة") : ""}
                </option>
              ))}
            </select>
          </label>

          <div className="eteform-usa-order-quote">
            <div>
              <strong>{isEn ? selectedType.titleEn : selectedType.titleAr}</strong>
              <p>{isEn ? selectedType.bodyEn : selectedType.bodyAr}</p>
            </div>
            <strong className="eteform-usa-order-total">
              {money(fee, locale)}
            </strong>
          </div>

          {selectedType.deepFeeUsd ? (
            <>
              <h3 className="eteform-usa-order-subh">{c.depthLabel}</h3>
              <div className="eteform-usa-order-chips">
                {(
                  [
                    ["standard", c.depthStandard, selectedType.feeUsd],
                    ["deep", c.depthDeep, selectedType.deepFeeUsd],
                  ] as const
                ).map(([value, label, price]) => (
                  <button
                    key={value}
                    type="button"
                    className={
                      draft.depth === value
                        ? "eteform-usa-order-chip is-active"
                        : "eteform-usa-order-chip"
                    }
                    onClick={() => patch({ depth: value })}
                  >
                    {label} · {money(price, locale)}
                  </button>
                ))}
              </div>
            </>
          ) : null}

          {(selectedType.disclaimerAr || selectedType.disclaimerEn) && (
            <p className="lt-order-note">
              {isEn ? selectedType.disclaimerEn : selectedType.disclaimerAr}
            </p>
          )}
        </div>
      ) : null}

      {step === 1 ? (
        <div className="lt-order-step">
          <h2>{c.clientStep}</h2>
          <div className="eteform-usa-partner-grid">
            <label className="lt-field">
              <span>{c.nameLabel}</span>
              <input
                className="input"
                value={draft.clientName}
                onChange={(e) => patch({ clientName: e.target.value })}
              />
            </label>
            <label className="lt-field">
              <span>{c.emailLabel}</span>
              <input
                className="input"
                type="email"
                autoComplete="email"
                value={draft.clientEmail}
                onChange={(e) => patch({ clientEmail: e.target.value })}
              />
            </label>
            <label className="lt-field">
              <span>{c.phoneLabel}</span>
              <input
                className="input"
                autoComplete="tel"
                value={draft.clientPhone}
                onChange={(e) => patch({ clientPhone: e.target.value })}
              />
            </label>
            <label className="lt-field">
              <span>{c.countryLabel}</span>
              <input
                className="input"
                value={draft.clientCountry}
                onChange={(e) => patch({ clientCountry: e.target.value })}
              />
            </label>
            <label className="lt-field">
              <span>{c.cityLabel}</span>
              <input
                className="input"
                value={draft.clientCity}
                onChange={(e) => patch({ clientCity: e.target.value })}
              />
            </label>
            <label className="lt-field eteform-usa-partner-wide">
              <span>{c.addressLabel}</span>
              <input
                className="input"
                value={draft.clientAddress}
                onChange={(e) => patch({ clientAddress: e.target.value })}
              />
            </label>
          </div>
        </div>
      ) : null}

      {step === 2 ? (
        <div className="lt-order-step">
          <h2>{c.detailsStep}</h2>
          <p className="lt-order-note">{c.targetsLabel}</p>
          <div className="eteform-usa-order-chips">
            {c.targets.map((t) => (
              <button
                key={t.id}
                type="button"
                className={
                  draft.targetCountries.includes(t.id)
                    ? "eteform-usa-order-chip is-active"
                    : "eteform-usa-order-chip"
                }
                onClick={() => toggleTarget(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
          <label className="lt-field">
            <span>{c.budgetLabel}</span>
            <input
              className="input"
              value={draft.budgetRange}
              onChange={(e) => patch({ budgetRange: e.target.value })}
              placeholder={isEn ? "e.g. $5,000–$15,000" : "مثال: 5000–15000$"}
            />
          </label>
          <label className="lt-field">
            <span>{c.timelineLabel}</span>
            <select
              className="input"
              value={draft.timeline}
              onChange={(e) => patch({ timeline: e.target.value })}
            >
              {c.timelines.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.label}
                </option>
              ))}
            </select>
          </label>
          <label className="lt-field">
            <span>{c.descriptionLabel}</span>
            <textarea
              className="input"
              rows={4}
              value={draft.description}
              onChange={(e) => patch({ description: e.target.value })}
            />
          </label>
        </div>
      ) : null}

      {step === 3 ? (
        <div className="lt-order-step">
          <h2>{c.typeFieldsStep}</h2>
          <p className="lt-order-note">
            {isEn ? selectedType.titleEn : selectedType.titleAr}
          </p>
          {selectedType.fields.map((field) => (
            <label key={field.id} className="lt-field">
              <span>
                {isEn ? field.labelEn : field.labelAr}
                {field.required ? " *" : ""}
              </span>
              {field.kind === "textarea" ? (
                <textarea
                  className="input"
                  rows={4}
                  value={draft.typeAnswers[field.id] || ""}
                  placeholder={
                    isEn ? field.placeholderEn : field.placeholderAr
                  }
                  onChange={(e) => setAnswer(field.id, e.target.value)}
                />
              ) : field.kind === "select" ? (
                <select
                  className="input"
                  value={draft.typeAnswers[field.id] || ""}
                  onChange={(e) => setAnswer(field.id, e.target.value)}
                >
                  <option value="">
                    {isEn ? "Select…" : "اختر…"}
                  </option>
                  {(field.options || []).map((o) => (
                    <option key={o.id} value={o.id}>
                      {isEn ? o.labelEn : o.labelAr}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  className="input"
                  value={draft.typeAnswers[field.id] || ""}
                  placeholder={
                    isEn ? field.placeholderEn : field.placeholderAr
                  }
                  onChange={(e) => setAnswer(field.id, e.target.value)}
                />
              )}
            </label>
          ))}
          <label className="lt-field">
            <span>{c.uploadLabel}</span>
            <input
              className="input"
              type="file"
              accept=".pdf,image/*"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
            />
            <span className="lt-order-note">{c.uploadHint}</span>
          </label>
        </div>
      ) : null}

      {step === 4 ? (
        <div className="lt-order-step">
          <h2>
            {isAuthenticated
              ? isEn
                ? "Account"
                : "الحساب"
              : c.accountStep}
          </h2>
          {isAuthenticated ? (
            <p className="lt-order-note">
              {isEn
                ? "You are signed in. Continue to payment."
                : "أنت مسجّل الدخول. تابع إلى الدفع."}
            </p>
          ) : (
            <>
              <p className="lt-order-note">
                {c.loginPrompt}{" "}
                <Link
                  href={`${L("/login")}?callbackUrl=${encodeURIComponent(L(CONSULTATION_ORDER_PATH))}`}
                  className="link-gold"
                >
                  {c.loginLink}
                </Link>
              </p>
              <div className="eteform-usa-partner-grid">
                <label className="lt-field">
                  <span>{c.passwordLabel}</span>
                  <input
                    className="input"
                    type="password"
                    autoComplete="new-password"
                    value={draft.password}
                    onChange={(e) => patch({ password: e.target.value })}
                  />
                </label>
                <label className="lt-field">
                  <span>{c.passwordConfirmLabel}</span>
                  <input
                    className="input"
                    type="password"
                    autoComplete="new-password"
                    value={draft.passwordConfirm}
                    onChange={(e) =>
                      patch({ passwordConfirm: e.target.value })
                    }
                  />
                </label>
              </div>
              <p className="lt-order-note">{c.passwordHint}</p>
            </>
          )}
        </div>
      ) : null}

      {step === 5 ? (
        <div className="lt-order-step">
          <h2>{c.summaryStep}</h2>
          <ul className="eteform-usa-order-summary">
            <li>
              <span>{isEn ? "Type" : "النوع"}</span>
              <strong>
                {isEn ? selectedType.titleEn : selectedType.titleAr}
              </strong>
            </li>
            <li>
              <span>{c.depthLabel}</span>
              <strong>
                {draft.depth === "deep" ? c.depthDeep : c.depthStandard}
              </strong>
            </li>
            <li>
              <span>{c.emailLabel}</span>
              <strong dir="ltr">{draft.clientEmail}</strong>
            </li>
            <li className="is-total">
              <span>{c.feeHeading}</span>
              <strong>{money(fee, locale)}</strong>
            </li>
          </ul>
          <div className="lt-order-pay-methods">
            <p className="lt-order-note">{c.paymentStep}</p>
            {payMethods.map((m) => (
              <label key={m.id} className="lt-order-pay-option">
                <input
                  type="radio"
                  name="consult-pay"
                  checked={draft.paymentMethod === m.id}
                  onChange={() =>
                    patch({ paymentMethod: m.id as "stripe" | "paypal" })
                  }
                />
                <span>
                  {m.id === "stripe"
                    ? c.payStripe
                    : m.id === "paypal"
                      ? c.payPaypal
                      : m.name}
                </span>
              </label>
            ))}
          </div>
          <p className="lt-order-note">{c.deliverableNote}</p>
          <p className="lt-order-note">{c.noGuaranteeNote}</p>
        </div>
      ) : null}

      <div className="lt-order-nav">
        {step > 0 ? (
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={submitting}
          >
            {c.back}
          </button>
        ) : (
          <span />
        )}
        {step < c.steps.length - 1 ? (
          <button type="button" className="btn btn-gold" onClick={next}>
            {c.next}
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-gold"
            onClick={submit}
            disabled={submitting}
          >
            {submitting
              ? isEn
                ? "Submitting…"
                : "جارٍ الإرسال…"
              : c.submit}
          </button>
        )}
      </div>
    </div>
  );
}
