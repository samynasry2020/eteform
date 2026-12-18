"use client";

import { recaptchaErrorMessage } from "@/lib/recaptcha";
import {
  executeRecaptcha,
  isRecaptchaReady,
} from "@/components/site/recaptcha-client";

import { useState } from "react";
import type { FormEvent } from "react";
import { pushDataLayer } from "@/lib/analytics";

const TOPICS = [
  { value: "uk-company-formation", ar: "تأسيس شركة بريطانية", en: "UK company formation" },
  { value: "packages-pricing", ar: "الباقات والأسعار", en: "Packages & pricing" },
  { value: "banking-payments", ar: "حساب بنكي / بوابات الدفع", en: "Banking / payment gateways" },
  { value: "existing-order", ar: "متابعة طلب قائم", en: "Existing order support" },
  { value: "documents", ar: "مستندات وتصديق", en: "Documents & legalisation" },
  { value: "partnership", ar: "شراكة / وكالة", en: "Partnership / agency" },
  { value: "other", ar: "استفسار آخر", en: "Other enquiry" },
] as const;

const COUNTRIES = [
  { value: "AE", ar: "الإمارات", en: "United Arab Emirates" },
  { value: "SA", ar: "السعودية", en: "Saudi Arabia" },
  { value: "EG", ar: "مصر", en: "Egypt" },
  { value: "KW", ar: "الكويت", en: "Kuwait" },
  { value: "QA", ar: "قطر", en: "Qatar" },
  { value: "BH", ar: "البحرين", en: "Bahrain" },
  { value: "OM", ar: "عُمان", en: "Oman" },
  { value: "JO", ar: "الأردن", en: "Jordan" },
  { value: "LB", ar: "لبنان", en: "Lebanon" },
  { value: "IQ", ar: "العراق", en: "Iraq" },
  { value: "GB", ar: "المملكة المتحدة", en: "United Kingdom" },
  { value: "OTHER", ar: "دولة أخرى", en: "Other country" },
] as const;

type Props = {
  locale: "ar" | "en";
  title?: string;
  lead?: string;
};

export function ContactLeadForm({ locale, title, lead }: Props) {
  const isEn = locale === "en";
  const [status, setStatus] = useState<"idle" | "saving" | "done" | "error">(
    "idle",
  );
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("saving");
    setError(null);
    const form = e.currentTarget;
    const formData = new FormData(form);
    const topicValue = String(formData.get("interestedService") || "");
    const topicLabel =
      TOPICS.find((t) => t.value === topicValue)?.[isEn ? "en" : "ar"] ||
      topicValue;

    try {
      let recaptchaToken: string | undefined;
      if (await isRecaptchaReady()) {
        const token = await executeRecaptcha("contact");
        if (!token) throw new Error("recaptcha");
        recaptchaToken = token;
      }
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          phone: formData.get("phone"),
          email: formData.get("email"),
          country: formData.get("country") || undefined,
          interestedService: topicLabel || undefined,
          message: formData.get("message") || undefined,
          locale,
          companyWebsite: formData.get("companyWebsite") || "",
          recaptchaToken,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) throw new Error(data.error || "failed");
      pushDataLayer("generate_lead", {
        method: "contact_form",
        locale,
      });
      pushDataLayer("contact_submit", {
        method: "contact_form",
        locale,
      });
      setStatus("done");
      form.reset();
    } catch (err) {
      setStatus("error");
      const msg = err instanceof Error ? err.message : "";
      setError(
        msg === "recaptcha"
          ? recaptchaErrorMessage(locale)
          : isEn
            ? "Could not submit — please try WhatsApp or email instead."
            : "تعذّر الإرسال — جرّب واتساب أو البريد الإلكتروني.",
      );
    }
  }

  if (status === "done") {
    return (
      <div className="eteform-contact-form-success" role="status">
        <p className="eteform-contact-form-success-title">
          {isEn ? "Thanks — we received your message." : "شكراً — استلمنا رسالتك."}
        </p>
        <p>
          {isEn
            ? "Our team will reply to your email within one hour during UK business hours."
            : "سيردّ فريقنا على بريدك خلال ساعة في أوقات العمل البريطانية."}
        </p>
        <button
          type="button"
          className="btn btn-outline-gold"
          onClick={() => setStatus("idle")}
        >
          {isEn ? "Send another message" : "إرسال رسالة أخرى"}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="eteform-contact-form"
      noValidate={false}
      aria-labelledby="contact-form-heading"
    >
      {(title || lead) && (
        <header className="eteform-contact-form-head">
          {title ? (
            <h2 id="contact-form-heading">{title}</h2>
          ) : (
            <h2 id="contact-form-heading" className="sr-only">
              {isEn ? "Contact form" : "نموذج التواصل"}
            </h2>
          )}
          {lead ? <p>{lead}</p> : null}
        </header>
      )}

      {/* Honeypot — hidden from real visitors, bots tend to fill every field */}
      <input
        type="text"
        name="companyWebsite"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="eteform-contact-honeypot"
      />

      <div className="eteform-contact-form-grid">
        <label>
          <span>{isEn ? "Full name" : "الاسم الكامل"}</span>
          <input
            className="input"
            name="name"
            required
            autoComplete="name"
            maxLength={255}
          />
        </label>
        <label>
          <span>{isEn ? "Email" : "البريد الإلكتروني"}</span>
          <input
            className="input"
            name="email"
            type="email"
            required
            autoComplete="email"
            dir="ltr"
            maxLength={255}
          />
        </label>
        <label>
          <span>{isEn ? "WhatsApp / phone" : "واتساب / الهاتف"}</span>
          <input
            className="input"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            dir="ltr"
            maxLength={64}
            placeholder={isEn ? "+971…" : "+971…"}
          />
        </label>
        <label>
          <span>{isEn ? "Country" : "الدولة"}</span>
          <select className="input" name="country" defaultValue="">
            <option value="" disabled>
              {isEn ? "Select country…" : "اختر الدولة…"}
            </option>
            {COUNTRIES.map((c) => (
              <option key={c.value} value={c.value}>
                {isEn ? c.en : c.ar}
              </option>
            ))}
          </select>
        </label>
        <label className="eteform-contact-form-span">
          <span>{isEn ? "How can we help?" : "كيف يمكننا مساعدتك؟"}</span>
          <select
            className="input"
            name="interestedService"
            required
            defaultValue=""
          >
            <option value="" disabled>
              {isEn ? "Choose a topic…" : "اختر الموضوع…"}
            </option>
            {TOPICS.map((t) => (
              <option key={t.value} value={t.value}>
                {isEn ? t.en : t.ar}
              </option>
            ))}
          </select>
        </label>
        <label className="eteform-contact-form-span">
          <span>{isEn ? "Your message" : "رسالتك"}</span>
          <textarea
            className="input"
            name="message"
            required
            rows={5}
            maxLength={5000}
            placeholder={
              isEn
                ? "Tell us briefly what you need — company name ideas, package questions, or an existing order reference."
                : "اكتب باختصار ما تحتاجه — اسم الشركة، سؤال عن الباقة، أو رقم طلب قائم."
            }
          />
        </label>
      </div>

      {error ? (
        <p className="eteform-contact-form-error" role="alert">
          {error}
        </p>
      ) : null}

      <div className="eteform-contact-form-actions">
        <button
          className="btn btn-gold"
          type="submit"
          disabled={status === "saving"}
        >
          {status === "saving"
            ? isEn
              ? "Sending…"
              : "جارٍ الإرسال…"
            : isEn
              ? "Send message"
              : "إرسال الرسالة"}
        </button>
      </div>
    </form>
  );
}
