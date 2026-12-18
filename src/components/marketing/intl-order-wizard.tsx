"use client";

import { recaptchaErrorMessage } from "@/lib/recaptcha";
import {
  executeRecaptcha,
  isRecaptchaReady,
} from "@/components/site/recaptcha-client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  getIntlOrderConfig,
  type IntlJurisdiction,
} from "@/lib/intl-order";
import type { SiteLocale } from "@/lib/locale";
import { withLocalePrefix } from "@/lib/locale";

type PaymentMethod = { id: string; name: string };

type Props = {
  jurisdiction: IntlJurisdiction;
  locale: SiteLocale;
  paymentMethods: PaymentMethod[];
  isAuthenticated: boolean;
  prefillPackage?: string;
};

type Draft = {
  packageId: string;
  companyName: string;
  activity: string;
  shareholdersCount: string;
  founderName: string;
  founderEmail: string;
  founderPhone: string;
  founderCountry: string;
  password: string;
  paymentMethod: "stripe" | "paypal" | "";
};

const emptyDraft = (prefill?: string): Draft => ({
  packageId: prefill || "",
  companyName: "",
  activity: "",
  shareholdersCount: "1",
  founderName: "",
  founderEmail: "",
  founderPhone: "",
  founderCountry: "",
  password: "",
  paymentMethod: "",
});

export function IntlOrderWizard({
  jurisdiction,
  locale,
  paymentMethods,
  isAuthenticated,
  prefillPackage,
}: Props) {
  const router = useRouter();
  const config = getIntlOrderConfig(jurisdiction, locale);
  const of = config.orderFlow;
  const L = (path: string) => withLocalePrefix(path, locale);
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<Draft>(() => emptyDraft(prefillPackage));
  const [passport, setPassport] = useState<File | null>(null);
  const [addressProof, setAddressProof] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const selectedPkg = useMemo(
    () => config.packages.find((p) => p.id === draft.packageId) || null,
    [config.packages, draft.packageId],
  );

  const detailsHref =
    jurisdiction === "usa"
      ? L("/services/usa")
      : jurisdiction === "cyprus"
        ? L("/services/cyprus")
        : L("/services/uk");

  function patch(partial: Partial<Draft>) {
    setDraft((prev) => ({ ...prev, ...partial }));
    setError(null);
  }

  function validateStep(index: number): string | null {
    if (index === 0 && !draft.packageId) {
      return locale === "en" ? "Choose a package." : "اختر باقة.";
    }
    if (index === 1) {
      if (draft.companyName.trim().length < 2) {
        return locale === "en"
          ? "Enter the proposed company name."
          : "أدخل الاسم المقترح للشركة.";
      }
      if (draft.activity.trim().length < 2) {
        return locale === "en" ? "Enter the activity." : "أدخل النشاط.";
      }
      const n = Number(draft.shareholdersCount);
      if (!Number.isFinite(n) || n < 1) {
        return locale === "en"
          ? "Enter a valid members count."
          : "أدخل عدداً صالحاً للأعضاء.";
      }
    }
    if (index === 2) {
      if (draft.founderName.trim().length < 2) {
        return locale === "en" ? "Enter the founder name." : "أدخل اسم المؤسس.";
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.founderEmail.trim())) {
        return locale === "en" ? "Enter a valid email." : "أدخل بريداً صالحاً.";
      }
      if (draft.founderPhone.trim().length < 6) {
        return locale === "en" ? "Enter a phone number." : "أدخل رقم الهاتف.";
      }
      if (draft.founderCountry.trim().length < 2) {
        return locale === "en" ? "Enter the country." : "أدخل البلد.";
      }
      if (!isAuthenticated && draft.password.length < 8) {
        return locale === "en"
          ? "Password must be at least 8 characters."
          : "كلمة المرور 8 أحرف على الأقل.";
      }
    }
    if (index === 3 && !passport) {
      return locale === "en"
        ? "Upload a passport or ID file."
        : "ارفع ملف جواز السفر أو الهوية.";
    }
    if (index === 5 && !draft.paymentMethod) {
      return locale === "en"
        ? "Choose a payment method."
        : "اختر طريقة الدفع.";
    }
    return null;
  }

  function goNext() {
    const msg = validateStep(step);
    if (msg) {
      setError(msg);
      return;
    }
    setError(null);
    setStep((s) => Math.min(s + 1, of.steps.length - 1));
  }

  function goBack() {
    setError(null);
    setStep((s) => Math.max(s - 1, 0));
  }

  async function submit() {
    const msg = validateStep(5);
    if (msg) {
      setError(msg);
      return;
    }
    if (!draft.packageId || !passport || !selectedPkg) return;

    setSubmitting(true);
    setError(null);
    try {
      const payload = {
        jurisdiction,
        packageId: draft.packageId,
        companyName: draft.companyName.trim(),
        activity: draft.activity.trim(),
        shareholdersCount: Number(draft.shareholdersCount),
        founderName: draft.founderName.trim(),
        founderEmail: draft.founderEmail.trim(),
        founderPhone: draft.founderPhone.trim(),
        founderCountry: draft.founderCountry.trim(),
        paymentMethod: draft.paymentMethod,
        password: isAuthenticated ? undefined : draft.password,
        locale,
      };

      const form = new FormData();
      if (await isRecaptchaReady()) {
        const token = await executeRecaptcha("intl_order");
        if (!token) throw new Error("recaptcha");
        form.set("recaptchaToken", token);
      }
      form.set("payload", JSON.stringify(payload));
      form.set("passport", passport);
      if (addressProof) form.set("addressProof", addressProof);

      const res = await fetch("/api/intl-order", {
        method: "POST",
        body: form,
      });
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        code?: string;
        payPath?: string;
      };

      if (res.status === 409 || data.code === "ACCOUNT_EXISTS") {
        setError(of.accountExists);
        setSubmitting(false);
        return;
      }
      if (!res.ok || !data.payPath) {
        setError(data.error || of.errorGeneric);
        setSubmitting(false);
        return;
      }

      router.push(L(data.payPath));
    } catch {
      setError(of.errorGeneric);
      setSubmitting(false);
    }
  }

  return (
    <div className="lt-order-wizard">
      <ol className="lt-progress-steps" aria-label={of.h1}>
        {of.steps.map((label, i) => (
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
          <h2>{of.packageStepTitle}</h2>
          <div className="lt-order-packages">
            {config.packages.map((pkg) => {
              const active = draft.packageId === pkg.id;
              const title = locale === "en" ? pkg.titleEn : pkg.titleAr;
              const body = locale === "en" ? pkg.bodyEn : pkg.bodyAr;
              const points = locale === "en" ? pkg.pointsEn : pkg.pointsAr;
              const note = locale === "en" ? pkg.noteEn : pkg.noteAr;
              const official = locale === "en" ? pkg.officialCostsNoteEn : pkg.officialCostsNoteAr;
              return (
                <button
                  key={pkg.id}
                  type="button"
                  className={
                    active
                      ? "lt-order-package is-selected"
                      : "lt-order-package"
                  }
                  onClick={() => patch({ packageId: pkg.id })}
                >
                  <strong>{title}</strong>
                  <span>{body}</span>
                  <ul>
                    {points.slice(0, 4).map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                  <em>{locale === "en" ? "Eteform fee" : "أتعاب Eteform"}: ${pkg.eteformFeeUsd}</em>
                  {official ? <small>{official}</small> : null}
                  {note ? <small>{note}</small> : null}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      {step === 1 ? (
        <div className="lt-order-step">
          <h2>{of.companyStepTitle}</h2>
          <p className="lt-order-note">{of.companyNameHint}</p>
          <label className="lt-field">
            <span>{of.companyNameLabel}</span>
            <input
              className="input"
              value={draft.companyName}
              onChange={(e) => patch({ companyName: e.target.value })}
              placeholder={of.companyNameHint}
              autoComplete="organization"
            />
          </label>
          <label className="lt-field">
            <span>{of.activityLabel}</span>
            <input
              className="input"
              value={draft.activity}
              onChange={(e) => patch({ activity: e.target.value })}
            />
          </label>
          <label className="lt-field">
            <span>{of.shareholdersLabel}</span>
            <input
              className="input"
              type="number"
              min={1}
              max={50}
              value={draft.shareholdersCount}
              onChange={(e) => patch({ shareholdersCount: e.target.value })}
            />
          </label>
        </div>
      ) : null}

      {step === 2 ? (
        <div className="lt-order-step">
          <h2>{of.foundersStepTitle}</h2>
          <label className="lt-field">
            <span>{of.founderNameLabel}</span>
            <input
              className="input"
              value={draft.founderName}
              onChange={(e) => patch({ founderName: e.target.value })}
              autoComplete="name"
            />
          </label>
          <label className="lt-field">
            <span>{of.founderEmailLabel}</span>
            <input
              className="input"
              type="email"
              value={draft.founderEmail}
              onChange={(e) => patch({ founderEmail: e.target.value })}
              autoComplete="email"
            />
          </label>
          <label className="lt-field">
            <span>{of.founderPhoneLabel}</span>
            <input
              className="input"
              value={draft.founderPhone}
              onChange={(e) => patch({ founderPhone: e.target.value })}
              autoComplete="tel"
            />
          </label>
          <label className="lt-field">
            <span>{of.founderCountryLabel}</span>
            <input
              className="input"
              value={draft.founderCountry}
              onChange={(e) => patch({ founderCountry: e.target.value })}
            />
          </label>
          {!isAuthenticated ? (
            <label className="lt-field">
              <span>{of.accountPasswordLabel}</span>
              <input
                className="input"
                type="password"
                value={draft.password}
                onChange={(e) => patch({ password: e.target.value })}
                autoComplete="new-password"
              />
              <small>{of.accountPasswordHint}</small>
            </label>
          ) : null}
        </div>
      ) : null}

      {step === 3 ? (
        <div className="lt-order-step">
          <h2>{of.documentsStepTitle}</h2>
          <label className="lt-field">
            <span>{of.passportLabel}</span>
            <input
              className="input"
              type="file"
              accept=".pdf,.png,.jpg,.jpeg,.webp"
              onChange={(e) => setPassport(e.target.files?.[0] || null)}
            />
            <small>{of.passportHint}</small>
          </label>
          <label className="lt-field">
            <span>{of.addressProofLabel}</span>
            <input
              className="input"
              type="file"
              accept=".pdf,.png,.jpg,.jpeg,.webp"
              onChange={(e) => setAddressProof(e.target.files?.[0] || null)}
            />
            <small>{of.addressProofHint}</small>
          </label>
        </div>
      ) : null}

      {step === 4 ? (
        <div className="lt-order-step">
          <h2>{of.summaryStepTitle}</h2>
          {selectedPkg ? (
            <div className="lt-order-summary">
              <p>
                <strong>{locale === "en" ? selectedPkg.titleEn : selectedPkg.titleAr}</strong>
              </p>
              <p>
                {draft.companyName} · {draft.activity} · {draft.shareholdersCount}{" "}
                {locale === "en" ? "members" : "عضو/مساهم"}
              </p>
              <p>
                {draft.founderName} · {draft.founderEmail}
              </p>
              <ul>
                <li>
                  <strong>{of.eteformFeeHeading}</strong>
                  <span>{`$${selectedPkg.eteformFeeUsd}`}</span>
                </li>
                {selectedPkg.officialCostsNoteEn || selectedPkg.officialCostsNoteAr ? (
                  <li>
                    <strong>{of.officialCostsHeading}</strong>
                    <span>
                      {locale === "en"
                        ? selectedPkg.officialCostsNoteEn
                        : selectedPkg.officialCostsNoteAr}
                    </span>
                  </li>
                ) : null}
              </ul>
              {of.noGuaranteeNote ? (
                <p className="lt-order-note">{of.noGuaranteeNote}</p>
              ) : null}
              {(locale === "en" ? selectedPkg.noteEn : selectedPkg.noteAr) ? (
                <p className="lt-order-note">
                  {locale === "en" ? selectedPkg.noteEn : selectedPkg.noteAr}
                </p>
              ) : null}
            </div>
          ) : null}
        </div>
      ) : null}

      {step === 5 ? (
        <div className="lt-order-step">
          <h2>{of.paymentStepTitle}</h2>
          <p>{of.paymentMethodLabel}</p>
          <div className="lt-order-pay-methods">
            {(paymentMethods.length
              ? paymentMethods
              : [
                  { id: "stripe", name: of.payStripe },
                  { id: "paypal", name: of.payPaypal },
                ]
            ).map((m) => (
              <label key={m.id} className="lt-order-pay-option">
                <input
                  type="radio"
                  name="paymentMethod"
                  checked={draft.paymentMethod === m.id}
                  onChange={() =>
                    patch({
                      paymentMethod: m.id as "stripe" | "paypal",
                    })
                  }
                />
                <span>{m.name}</span>
              </label>
            ))}
          </div>
          {selectedPkg ? (
            <p className="lt-order-pay-total">
              {of.eteformFeeHeading}:{" "}
              <strong>{`$${selectedPkg.eteformFeeUsd}`}</strong>
            </p>
          ) : null}
        </div>
      ) : null}

      <div className="lt-order-nav">
        {step > 0 ? (
          <button type="button" className="btn btn-outline-gold" onClick={goBack}>
            {of.backCta}
          </button>
        ) : (
          <Link href={detailsHref} className="btn btn-outline-gold">
            {locale === "en" ? "Service details" : "تفاصيل الخدمة"}
          </Link>
        )}
        {step < of.steps.length - 1 ? (
          <button type="button" className="btn btn-gold" onClick={goNext}>
            {of.nextCta}
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-gold"
            disabled={submitting}
            onClick={() => void submit()}
          >
            {submitting
              ? locale === "en"
                ? "Submitting…"
                : "جارٍ الإرسال…"
              : of.submitCta}
          </button>
        )}
      </div>
    </div>
  );
}
