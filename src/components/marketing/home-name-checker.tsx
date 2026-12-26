"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { homeRedesignAr, homeRedesignEn } from "@/lib/home-redesign-copy";

type CheckResult = {
  available?: boolean;
  exact?: boolean;
  warning?: boolean;
  source?: string;
  error?: string;
  message?: string;
  matches?: unknown[];
};

type Status = "idle" | "loading" | "available" | "unavailable" | "review" | "error" | "invalid";

function looksEnglishName(value: string) {
  const trimmed = value.trim();
  return trimmed.length >= 2 && trimmed.length <= 160 && /^[A-Za-z0-9&.,'’()\-\s]+$/.test(trimmed);
}

export function HomeNameChecker({ locale }: { locale: "ar" | "en" }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const copy = locale === "en" ? homeRedesignEn : homeRedesignAr;
  const orderBase = locale === "en" ? "/en/order" : "/order";

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!looksEnglishName(query)) {
      setStatus("invalid");
      return;
    }
    setStatus("loading");
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 12000);
    try {
      const res = await fetch(
        `/api/companies-house/check-name?q=${encodeURIComponent(query.trim())}&locale=${locale}`,
        { signal: controller.signal },
      );
      const data = (await res.json()) as CheckResult;
      if (!res.ok || data.error) {
        setStatus(res.status === 400 ? "invalid" : "error");
        return;
      }
      if (data.source === "local_fallback" || data.error) {
        setStatus("error");
        return;
      }
      if (data.available === false || data.exact) {
        setStatus("unavailable");
        return;
      }
      if (data.warning || (data.matches && data.matches.length > 0)) {
        setStatus("review");
        return;
      }
      if (data.available) {
        setStatus("available");
        return;
      }
      setStatus("review");
    } catch {
      setStatus("error");
    } finally {
      window.clearTimeout(timer);
    }
  }

  const orderHref = `${orderBase}?q=${encodeURIComponent(query.trim())}`;

  return (
    <section id="name-check" className="hr-checker" aria-labelledby="name-check-heading">
      <h2 id="name-check-heading">{copy.checkerTitle}</h2>
      <p>{copy.checkerLead}</p>
      <form onSubmit={onSubmit}>
        <label htmlFor="home-company-name">{copy.checkerLabel}</label>
        <input
          id="home-company-name"
          name="companyName"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setStatus("idle");
          }}
          placeholder={copy.checkerPlaceholder}
          autoComplete="organization"
          dir="ltr"
        />
        <p className="hr-helper">{copy.checkerHelper}</p>
        <button type="submit" className="hr-btn hr-btn-primary" disabled={status === "loading"}>
          {copy.checkerButton}
        </button>
      </form>
      <p className="hr-helper">{copy.checkerSupport}</p>
      <div className="hr-result" aria-live="polite">
        {status === "loading" ? (
          <>
            <strong>{copy.loadingTitle}</strong>
            <p>{copy.loadingBody}</p>
          </>
        ) : null}
        {status === "available" ? (
          <>
            <strong>{copy.availableTitle}</strong>
            <p>{copy.availableBody}</p>
            <Link className="hr-btn hr-btn-primary" href={orderHref}>
              {copy.availableCta}
            </Link>
          </>
        ) : null}
        {status === "unavailable" ? (
          <>
            <strong>{copy.unavailableTitle}</strong>
            <p>{copy.unavailableBody}</p>
            <button type="button" className="hr-btn" onClick={() => setStatus("idle")}>
              {copy.unavailableCta}
            </button>
          </>
        ) : null}
        {status === "review" ? (
          <>
            <strong>{copy.reviewTitle}</strong>
            <p>{copy.reviewBody}</p>
            <Link className="hr-btn" href={locale === "en" ? "/en/contact" : "/contact"}>
              {copy.reviewCta}
            </Link>
          </>
        ) : null}
        {status === "error" ? (
          <>
            <strong>{copy.errorTitle}</strong>
            <p>{copy.errorBody}</p>
            <button type="button" className="hr-btn" onClick={() => setStatus("idle")}>
              {copy.errorCta}
            </button>
          </>
        ) : null}
        {status === "invalid" ? <p>{copy.invalid}</p> : null}
      </div>
      <p className="hr-disclaimer">{copy.checkerDisclaimer}</p>
    </section>
  );
}
