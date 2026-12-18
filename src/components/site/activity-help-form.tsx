"use client";

import { recaptchaErrorMessage } from "@/lib/recaptcha";
import {
  executeRecaptcha,
  isRecaptchaReady,
} from "@/components/site/recaptcha-client";

import { useState, type FormEvent } from "react";
import type { SiteLocale } from "@/lib/locale";

const COUNTRIES = [
  { code: "EG", ar: "مصر", en: "Egypt" },
  { code: "SA", ar: "السعودية", en: "Saudi Arabia" },
  { code: "AE", ar: "الإمارات", en: "UAE" },
  { code: "KW", ar: "الكويت", en: "Kuwait" },
  { code: "QA", ar: "قطر", en: "Qatar" },
  { code: "BH", ar: "البحرين", en: "Bahrain" },
  { code: "OM", ar: "عمان", en: "Oman" },
  { code: "JO", ar: "الأردن", en: "Jordan" },
  { code: "IQ", ar: "العراق", en: "Iraq" },
  { code: "MA", ar: "المغرب", en: "Morocco" },
  { code: "OTHER", ar: "دولة أخرى", en: "Other" },
] as const;

type Props = { locale: SiteLocale };

export function ActivityHelpForm({ locale }: Props) {
  const isEn = locale === "en";
  const [activity, setActivity] = useState("");
  const [country, setCountry] = useState("EG");
  const [contact, setContact] = useState("");
  const [name, setName] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">(
    "idle",
  );

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!activity.trim() || !contact.trim()) {
      setStatus("error");
      return;
    }
    setStatus("loading");
    try {
      let recaptchaToken: string | undefined;
      if (await isRecaptchaReady()) {
        const token = await executeRecaptcha("activity_help");
        if (!token) throw new Error("recaptcha");
        recaptchaToken = token;
      }
      const res = await fetch("/api/activity-help", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          activity: activity.trim(),
          country,
          contact: contact.trim(),
          name: name.trim() || (isEn ? "Packages visitor" : "زائر الباقات"),
          locale,
          companyWebsite: honeypot,
          recaptchaToken,
        }),
      });
      const data = (await res.json()) as { ok?: boolean };
      if (!res.ok || !data.ok) throw new Error("submit failed");
      setStatus("ok");
      setActivity("");
      setContact("");
      setName("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section
      id="activity-help"
      className="eteform-act-help"
      aria-labelledby="activity-help-title"
    >
      <h3 id="activity-help-title" className="eteform-act-help-title">
        {isEn
          ? "Can’t find your activity? Help me choose"
          : "مش لاقي نشاطك؟ ساعدني أختار"}
      </h3>
      <p className="eteform-act-help-lead">
        {isEn
          ? "Tell us the activity, your country of residence, and a WhatsApp or phone number. We’ll follow up with a clear recommendation."
          : "اكتب النشاط وبلد الإقامة ورقم واتساب أو هاتف. نرجع لك بتوصية واضحة."}
      </p>

      {status === "ok" ? (
        <p className="eteform-act-help-ok" role="status">
          {isEn
            ? "Received — we’ll contact you shortly."
            : "تم الاستلام — سنتواصل معك قريباً."}
        </p>
      ) : (
        <form className="eteform-act-help-form" onSubmit={onSubmit} noValidate>
          <label className="eteform-act-help-field eteform-act-help-field--activity">
            <span>{isEn ? "Your activity" : "نشاطك"}</span>
            <input
              value={activity}
              onChange={(e) => setActivity(e.target.value)}
              required
              maxLength={255}
              placeholder={
                isEn
                  ? "e.g. online pharmacy consulting"
                  : "مثال: استشارات صيدلانية أونلاين"
              }
            />
          </label>
          <label className="eteform-act-help-field">
            <span>{isEn ? "Country of residence" : "بلد الإقامة"}</span>
            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              required
            >
              {COUNTRIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {isEn ? c.en : c.ar}
                </option>
              ))}
            </select>
          </label>
          <label className="eteform-act-help-field">
            <span>
              {isEn ? "WhatsApp or phone" : "واتساب أو هاتف"}
            </span>
            <input
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              required
              inputMode="tel"
              autoComplete="tel"
              maxLength={64}
              placeholder={isEn ? "+20…" : "+20…"}
              dir="ltr"
            />
          </label>
          <label className="eteform-act-help-field">
            <span>
              {isEn ? "Name (optional)" : "الاسم (اختياري)"}
            </span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={255}
              autoComplete="name"
            />
          </label>
          {/* Honeypot — keep out of grid flow */}
          <label className="eteform-act-help-hp" aria-hidden="true">
            <span>Company website</span>
            <input
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </label>
          <button
            type="submit"
            className="btn btn-gold eteform-act-help-submit"
            disabled={status === "loading"}
          >
            {status === "loading"
              ? isEn
                ? "Sending…"
                : "جارٍ الإرسال…"
              : isEn
                ? "Send request"
                : "أرسل الطلب"}
          </button>
          {status === "error" ? (
            <p className="eteform-act-help-error" role="alert">
              {isEn
                ? "Could not send — check the fields and try again."
                : "تعذّر الإرسال — راجع الحقول وحاول مرة أخرى."}
            </p>
          ) : null}
        </form>
      )}
    </section>
  );
}
