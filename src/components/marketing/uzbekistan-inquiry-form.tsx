"use client";

import { recaptchaErrorMessage } from "@/lib/recaptcha";
import {
  executeRecaptcha,
  isRecaptchaReady,
} from "@/components/site/recaptcha-client";

import { useRef, useState } from "react";
import type { FormEvent, FocusEvent, MutableRefObject } from "react";
import { pushDataLayer } from "@/lib/analytics";
import type { SiteLocale } from "@/lib/locale";
import { getUzbekistanCompanyFormationContent } from "@/lib/uzbekistan-company-formation";
import {
  UZBEKISTAN_SERVICE_OPTIONS,
  type UzbekistanServiceOption,
} from "@/lib/validation/uzbekistan-inquiry";

type Props = {
  locale: SiteLocale;
  defaultService?: UzbekistanServiceOption;
};

const SERVICE_LABELS: Record<
  UzbekistanServiceOption,
  { ar: string; en: string }
> = {
  "company-formation": {
    ar: "تأسيس شركة في أوزبكستان",
    en: "Uzbekistan company formation",
  },
  "it-park-membership": {
    ar: "عضوية IT Park",
    en: "IT Park membership",
  },
  "formation-and-it-visa": {
    ar: "تأسيس شركة وتأشيرة IT",
    en: "Company formation & IT Visa",
  },
  "tech-investment": {
    ar: "الاستثمار في شركة تقنية",
    en: "Investment in a technology company",
  },
  "it-professional-visa": {
    ar: "تأشيرة متخصص تقنية المعلومات",
    en: "IT professional visa",
  },
  "family-relocation": {
    ar: "الانتقال مع العائلة",
    en: "Family relocation",
  },
  "general-consultation": {
    ar: "استشارة عامة",
    en: "General consultation",
  },
};

function trackOnce(
  fired: MutableRefObject<Set<string>>,
  event: string,
  payload: Record<string, unknown>,
) {
  if (fired.current.has(event)) return;
  fired.current.add(event);
  pushDataLayer(event, payload);
}

export function UzbekistanInquiryForm({ locale, defaultService }: Props) {
  const isEn = locale === "en";
  const c = getUzbekistanCompanyFormationContent(locale);
  const [status, setStatus] = useState<"idle" | "saving" | "done" | "error">(
    "idle",
  );
  const [error, setError] = useState<string | null>(null);
  const fired = useRef(new Set<string>());

  function onFieldFocus(_e: FocusEvent<HTMLFormElement>) {
    trackOnce(fired, "uzbekistan_form_start", { locale });
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("saving");
    setError(null);
    const form = e.currentTarget;
    const fd = new FormData(form);

    try {
      let recaptchaToken: string | undefined;
      if (await isRecaptchaReady()) {
        const token = await executeRecaptcha("uzbekistan_inquiry");
        if (!token) throw new Error("recaptcha");
        recaptchaToken = token;
      }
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
          serviceInterest: fd.get("serviceInterest"),
          projectNotes: fd.get("projectNotes") || "",
          locale,
          consent: fd.get("consent") === "on",
          companyWebsite: fd.get("companyWebsite") || "",
          recaptchaToken,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) throw new Error(data.error || "failed");
      pushDataLayer("uzbekistan_form_submit", { locale });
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
        <p className="uz-form-success-title">{c.formSuccessTitle}</p>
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

  const label = (ar: string, en: string) => (isEn ? en : ar);
  const defaultSvc =
    defaultService && UZBEKISTAN_SERVICE_OPTIONS.includes(defaultService)
      ? defaultService
      : "general-consultation";

  return (
    <form
      onSubmit={handleSubmit}
      onFocus={onFieldFocus}
      className="uz-form"
      aria-labelledby="uz-form-heading"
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
          <span>{label("رقم الهاتف أو واتساب", "Phone or WhatsApp")}</span>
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
        <label className="uz-field">
          <span>{label("نوع النشاط التجاري", "Business activity type")}</span>
          <input name="businessActivity" type="text" required maxLength={500} />
        </label>
        <label className="uz-field uz-field-span">
          <span>{label("الخدمة المطلوبة", "Service required")}</span>
          <select name="serviceInterest" required defaultValue={defaultSvc}>
            {UZBEKISTAN_SERVICE_OPTIONS.map((value) => (
              <option key={value} value={value}>
                {isEn ? SERVICE_LABELS[value].en : SERVICE_LABELS[value].ar}
              </option>
            ))}
          </select>
        </label>
        <label className="uz-field uz-field-span">
          <span>{label("أخبرنا المزيد عن مشروعك (اختياري)", "Tell us more about your project (optional)")}</span>
          <textarea name="projectNotes" rows={4} maxLength={4000} />
        </label>
      </div>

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
            ? "I agree to the processing of my data under the privacy policy so ETEFORM can contact me about this request."
            : "أوافق على معالجة بياناتي وفق سياسة الخصوصية للتواصل معي بشأن هذا الطلب."}
        </span>
      </label>

      {error ? (
        <p className="uz-form-error" role="alert">
          {error}
        </p>
      ) : null}

      <button type="submit" className="btn btn-gold" disabled={status === "saving"}>
        {status === "saving"
          ? isEn
            ? "Sending…"
            : "جاري الإرسال…"
          : c.formSubmit}
      </button>
    </form>
  );
}
