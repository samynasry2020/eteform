"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { pushDataLayer } from "@/lib/analytics";
import type { SiteLocale } from "@/lib/locale";

type Props = {
  locale: SiteLocale;
  defaultPackage?: string;
};

const YES_NO = [
  { value: "yes", ar: "نعم", en: "Yes" },
  { value: "no", ar: "لا", en: "No" },
  { value: "unsure", ar: "غير متأكد", en: "Unsure" },
] as const;

const PACKAGES = [
  { value: "business-setup", ar: "تأسيس أعمال", en: "Business Setup" },
  { value: "founder-it-visa", ar: "مؤسس وتأشيرة IT", en: "Founder & IT Visa" },
  {
    value: "family-relocation",
    ar: "أعمال وانتقال عائلي",
    en: "Business & Family Relocation",
  },
  { value: "unsure", ar: "غير محدد بعد", en: "Not sure yet" },
] as const;

export function UzbekistanInquiryForm({ locale, defaultPackage }: Props) {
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
    const fd = new FormData(form);

    try {
      const res = await fetch("/api/uzbekistan-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fd.get("name"),
          email: fd.get("email"),
          phone: fd.get("phone"),
          nationality: fd.get("nationality"),
          residenceCountry: fd.get("residenceCountry"),
          businessActivity: fd.get("businessActivity"),
          existingCompany: fd.get("existingCompany") || "",
          foundersCount: fd.get("foundersCount") || "",
          employeesExpected: fd.get("employeesExpected") || "",
          interestItVisa: fd.get("interestItVisa") || "unsure",
          interestFamily: fd.get("interestFamily") || "unsure",
          expectedBudget: fd.get("expectedBudget") || "",
          packageInterest: fd.get("packageInterest") || "unsure",
          additionalRequirements: fd.get("additionalRequirements") || "",
          locale,
          consent: fd.get("consent") === "on",
          companyWebsite: fd.get("companyWebsite") || "",
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) throw new Error(data.error || "failed");
      pushDataLayer("generate_lead", {
        method: "uzbekistan_inquiry",
        locale,
      });
      setStatus("done");
      form.reset();
    } catch {
      setStatus("error");
      setError(
        isEn
          ? "Could not submit — please try WhatsApp or email instead."
          : "تعذّر الإرسال — جرّب واتساب أو البريد الإلكتروني.",
      );
    }
  }

  if (status === "done") {
    return (
      <div className="uz-form-success" role="status">
        <p className="uz-form-success-title">
          {isEn
            ? "Thank you — we received your Uzbekistan inquiry."
            : "شكراً — استلمنا طلب تقييم أوزبكستان."}
        </p>
        <p>
          {isEn
            ? "Our team will contact you by email or WhatsApp during business hours."
            : "سيتواصل فريقنا عبر البريد أو واتساب خلال ساعات العمل."}
        </p>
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

  const label = (ar: string, en: string) => (isEn ? en : ar);

  return (
    <form
      onSubmit={handleSubmit}
      className="uz-form"
      aria-labelledby="uz-form-heading"
      noValidate={false}
    >
      <div className="uz-form-grid">
        <label className="uz-field">
          <span>{label("الاسم الكامل", "Full name")}</span>
          <input name="name" type="text" required autoComplete="name" maxLength={255} />
        </label>
        <label className="uz-field">
          <span>{label("البريد الإلكتروني", "Email")}</span>
          <input name="email" type="email" required autoComplete="email" maxLength={255} />
        </label>
        <label className="uz-field">
          <span>{label("رقم واتساب", "WhatsApp number")}</span>
          <input name="phone" type="tel" required autoComplete="tel" maxLength={64} />
        </label>
        <label className="uz-field">
          <span>{label("الجنسية", "Nationality")}</span>
          <input name="nationality" type="text" required maxLength={120} />
        </label>
        <label className="uz-field">
          <span>{label("بلد الإقامة", "Country of residence")}</span>
          <input name="residenceCountry" type="text" required maxLength={120} />
        </label>
        <label className="uz-field uz-field-span">
          <span>{label("النشاط التجاري المقترح", "Proposed business activity")}</span>
          <input name="businessActivity" type="text" required maxLength={500} />
        </label>
        <label className="uz-field uz-field-span">
          <span>
            {label(
              "شركة قائمة (إن وُجدت)",
              "Existing company (if applicable)",
            )}
          </span>
          <input name="existingCompany" type="text" maxLength={500} />
        </label>
        <label className="uz-field">
          <span>{label("عدد المؤسسين", "Number of founders")}</span>
          <input name="foundersCount" type="text" inputMode="numeric" maxLength={32} />
        </label>
        <label className="uz-field">
          <span>{label("عدد الموظفين المتوقع", "Expected employees")}</span>
          <input name="employeesExpected" type="text" inputMode="numeric" maxLength={32} />
        </label>
        <label className="uz-field">
          <span>{label("الاهتمام بتأشيرة IT", "Interest in IT Visa")}</span>
          <select name="interestItVisa" defaultValue="unsure">
            {YES_NO.map((o) => (
              <option key={o.value} value={o.value}>
                {isEn ? o.en : o.ar}
              </option>
            ))}
          </select>
        </label>
        <label className="uz-field">
          <span>{label("الاهتمام بانتقال العائلة", "Interest in family relocation")}</span>
          <select name="interestFamily" defaultValue="unsure">
            {YES_NO.map((o) => (
              <option key={o.value} value={o.value}>
                {isEn ? o.en : o.ar}
              </option>
            ))}
          </select>
        </label>
        <label className="uz-field">
          <span>{label("الميزانية المتوقعة", "Expected budget")}</span>
          <input name="expectedBudget" type="text" maxLength={120} />
        </label>
        <label className="uz-field">
          <span>{label("الباقة محل الاهتمام", "Package interest")}</span>
          <select
            name="packageInterest"
            defaultValue={defaultPackage || "unsure"}
          >
            {PACKAGES.map((o) => (
              <option key={o.value} value={o.value}>
                {isEn ? o.en : o.ar}
              </option>
            ))}
          </select>
        </label>
        <label className="uz-field uz-field-span">
          <span>{label("متطلبات إضافية", "Additional requirements")}</span>
          <textarea name="additionalRequirements" rows={4} maxLength={4000} />
        </label>
      </div>

      {/* Honeypot */}
      <div className="uz-hp" aria-hidden="true">
        <label>
          Company website
          <input name="companyWebsite" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <label className="uz-consent">
        <input name="consent" type="checkbox" required />
        <span>
          {isEn
            ? "I agree to the processing of my data under the Eteform privacy policy for this consultation request."
            : "أوافق على معالجة بياناتي وفق سياسة خصوصية Eteform لغرض طلب الاستشارة."}
        </span>
      </label>

      {error ? (
        <p className="uz-form-error" role="alert">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        className="btn btn-gold"
        disabled={status === "saving"}
      >
        {status === "saving"
          ? isEn
            ? "Sending…"
            : "جاري الإرسال…"
          : isEn
            ? "Submit eligibility request"
            : "إرسال طلب التقييم"}
      </button>
    </form>
  );
}
