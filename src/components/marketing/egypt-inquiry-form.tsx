"use client";

import { recaptchaErrorMessage } from "@/lib/recaptcha";
import {
  executeRecaptcha,
  isRecaptchaReady,
} from "@/components/site/recaptcha-client";

import { useState, type FormEvent } from "react";
import type { SiteLocale } from "@/lib/locale";
import { getEgyptCompanyFormationContent } from "@/lib/egypt-company-formation";
import { whatsappHref } from "@/lib/site";

type Props = {
  locale: SiteLocale;
};

export function EgyptInquiryForm({ locale }: Props) {
  const isEn = locale === "en";
  const c = getEgyptCompanyFormationContent(locale);
  const wa = whatsappHref(c.waMessage, locale, "/egypt-company-formation#consultation");
  const [status, setStatus] = useState<"idle" | "saving" | "done" | "error">(
    "idle",
  );
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("saving");
    setError(null);
    const form = e.currentTarget;
    const fd = new FormData(form);

    try {
      let recaptchaToken: string | undefined;
      if (await isRecaptchaReady()) {
        const token = await executeRecaptcha("egypt_inquiry");
        if (!token) throw new Error("recaptcha");
        recaptchaToken = token;
      }
      const res = await fetch("/api/egypt-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fd.get("name"),
          email: fd.get("email"),
          phone: fd.get("phone"),
          nationality: fd.get("nationality"),
          residenceCountry: fd.get("residenceCountry"),
          businessActivity: fd.get("businessActivity"),
          foundersCount: fd.get("foundersCount"),
          companyType: fd.get("companyType"),
          projectNotes: fd.get("projectNotes") || "",
          locale,
          consent: fd.get("consent") === "on",
          companyWebsite: fd.get("companyWebsite") || "",
          recaptchaToken,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) throw new Error(data.error || "failed");
      setStatus("done");
      form.reset();
    } catch {
      setStatus("error");
      setError(
        isEn
          ? "Could not submit — please try WhatsApp instead."
          : "تعذّر الإرسال — جرّب واتساب بدلاً من ذلك.",
      );
    }
  }

  if (status === "done") {
    return (
      <div className="eg-form-success" role="status">
        <p className="eg-form-success-title">{c.formSuccessTitle}</p>
        <p>{c.formSuccessBody}</p>
        <button
          type="button"
          className="btn btn-outline-gold"
          onClick={() => setStatus("idle")}
        >
          {isEn ? "Submit another inquiry" : "إرسال طلب آخر"}
        </button>
      </div>
    );
  }

  return (
    <form className="eg-form" onSubmit={handleSubmit} noValidate>
      <div className="eg-form-grid">
        <label>
          <span>{c.formNameLabel}</span>
          <input name="name" required autoComplete="name" maxLength={255} />
        </label>
        <label>
          <span>{c.formEmailLabel}</span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            maxLength={255}
          />
        </label>
        <label>
          <span>{c.formPhoneLabel}</span>
          <input
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            maxLength={64}
            dir="ltr"
          />
        </label>
        <label>
          <span>{c.formNationalityLabel}</span>
          <input name="nationality" required maxLength={120} />
        </label>
        <label>
          <span>{c.formResidenceLabel}</span>
          <input name="residenceCountry" required maxLength={120} />
        </label>
        <label>
          <span>{c.formFoundersLabel}</span>
          <input name="foundersCount" required maxLength={40} />
        </label>
        <label>
          <span>{c.formCompanyTypeLabel}</span>
          <select name="companyType" required defaultValue="">
            <option value="" disabled>
              {isEn ? "Select…" : "اختر…"}
            </option>
            {c.formCompanyTypeOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>{c.formActivityLabel}</span>
          <input name="businessActivity" required maxLength={500} />
        </label>
        <label className="eg-form-span">
          <span>{c.formMessageLabel}</span>
          <textarea name="projectNotes" rows={4} maxLength={4000} />
        </label>
      </div>

      <div className="eg-hp" aria-hidden="true">
        <label>
          Company website
          <input
            name="companyWebsite"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
      </div>

      <label className="eg-consent">
        <input name="consent" type="checkbox" required />
        <span>{c.formPrivacy}</span>
      </label>

      {error ? (
        <p className="eg-form-error" role="alert">
          {error}
        </p>
      ) : null}

      <div className="eg-form-actions">
        <button
          type="submit"
          className="btn btn-gold"
          disabled={status === "saving"}
        >
          {status === "saving"
            ? isEn
              ? "Sending…"
              : "جاري الإرسال…"
            : c.formSubmit}
        </button>
        <a
          href={wa}
          className="btn btn-outline-gold"
          target="_blank"
          rel="noopener noreferrer"
        >
          {c.formAltCta}
        </a>
      </div>
    </form>
  );
}
