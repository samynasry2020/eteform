"use client";

import Link from "next/link";
import { FormEvent, useRef, useState } from "react";
import { homeRedesignAr, homeRedesignEn } from "@/lib/home-redesign-copy";
import { trackHomeEvent } from "@/components/marketing/home-track-link";

type CheckResult = {
  available?: boolean;
  exact?: boolean;
  warning?: boolean;
  source?: string;
  error?: string;
  message?: string;
  matches?: Array<{ title?: string }>;
};

function normalizeCompanyName(value: string) {
  return value
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, " ")
    .replace(/\b(LTD|LIMITED|PLC|LLP|COM)\b/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function hasCloseMatch(query: string, matches: Array<{ title?: string }> | undefined) {
  const normalizedQuery = normalizeCompanyName(query);
  if (!normalizedQuery || !matches?.length) return false;
  return matches.some((match) => {
    const title = normalizeCompanyName(match.title || "");
    if (!title) return false;
    if (title === normalizedQuery) return true;
    if (title.startsWith(`${normalizedQuery} `) || normalizedQuery.startsWith(`${title} `)) return true;
    const queryWord = normalizedQuery.split(" ")[0] || "";
    const titleWord = title.split(" ")[0] || "";
    return queryWord.length >= 5 && queryWord === titleWord;
  });
}

type Status = "idle" | "loading" | "available" | "unavailable" | "review" | "error" | "invalid";

function looksEnglishName(value: string) {
  const trimmed = value.trim().replace(/\s+/g, " ");
  return trimmed.length >= 2 && trimmed.length <= 160 && /^[A-Za-z0-9&.,'’()\-\s]+$/.test(trimmed);
}

export function HomeNameChecker({ locale }: { locale: "ar" | "en" }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const inputRef = useRef<HTMLInputElement>(null);
  const copy = locale === "en" ? homeRedesignEn : homeRedesignAr;
  const orderBase = locale === "en" ? "/en/order" : "/order";

  async function runSearch(raw = query) {
    if (!looksEnglishName(raw)) {
      setStatus("invalid");
      return;
    }
    setStatus("loading");
    trackHomeEvent("company_name_search", { method: "homepage" });
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 12000);
    try {
      const res = await fetch(
        `/api/companies-house/check-name?q=${encodeURIComponent(raw.trim())}&locale=${locale}`,
        { signal: controller.signal },
      );
      const data = (await res.json()) as CheckResult;
      if (res.status === 400) {
        setStatus("invalid");
        trackHomeEvent("company_name_search_result", { result: "invalid" });
        return;
      }
      if (!res.ok || data.error || data.source === "local_fallback") {
        setStatus("error");
        trackHomeEvent("company_name_search_result", { result: "error" });
        return;
      }
      if (data.available === false || data.exact) {
        setStatus("unavailable");
        trackHomeEvent("company_name_search_result", { result: "unavailable" });
        return;
      }
      if (data.warning || hasCloseMatch(raw, data.matches)) {
        setStatus("review");
        trackHomeEvent("company_name_search_result", { result: "review" });
        return;
      }
      if (data.available === true && data.source === "companies_house") {
        setStatus("available");
        trackHomeEvent("company_name_search_result", { result: "available" });
        return;
      }
      setStatus("error");
      trackHomeEvent("company_name_search_result", { result: "error" });
    } catch {
      setStatus("error");
      trackHomeEvent("company_name_search_result", { result: "error" });
    } finally {
      window.clearTimeout(timer);
    }
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    await runSearch();
  }

  const orderHref = `${orderBase}?q=${encodeURIComponent(query.trim())}`;

  return (
    <section id="name-check" className="hr-checker" aria-labelledby="name-check-heading">
      <h2 id="name-check-heading">{copy.checkerTitle}</h2>
      <p>{copy.checkerLead}</p>
      <form onSubmit={onSubmit} noValidate aria-busy={status === "loading"}>
        <label htmlFor="home-company-name">{copy.checkerLabel}</label>
        <input
          ref={inputRef}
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
          maxLength={160}
          aria-invalid={status === "invalid"}
          aria-describedby="home-company-name-help"
        />
        <p id="home-company-name-help" className="hr-helper">
          {copy.checkerHelper}
        </p>
        <button type="submit" className="hr-btn hr-btn-primary" disabled={status === "loading"}>
          {status === "loading" ? copy.loadingTitle : copy.checkerButton}
        </button>
      </form>
      <p className="hr-helper">{copy.checkerSupport}</p>
      <div className="hr-result" data-status={status} aria-live="polite">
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
            <Link
              className="hr-btn hr-btn-primary"
              href={orderHref}
              onClick={() => trackHomeEvent("begin_application", { source: "name_check" })}
            >
              {copy.availableCta}
            </Link>
          </>
        ) : null}
        {status === "unavailable" ? (
          <>
            <strong>{copy.unavailableTitle}</strong>
            <p>{copy.unavailableBody}</p>
            <button
              type="button"
              className="hr-btn"
              onClick={() => {
                setStatus("idle");
                inputRef.current?.focus();
                inputRef.current?.select();
              }}
            >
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
            <button type="button" className="hr-btn" onClick={() => void runSearch()}>
              {copy.errorCta}
            </button>
          </>
        ) : null}
        {status === "invalid" ? <p role="alert">{copy.invalid}</p> : null}
      </div>
      <p className="hr-disclaimer">{copy.checkerDisclaimer}</p>
    </section>
  );
}
