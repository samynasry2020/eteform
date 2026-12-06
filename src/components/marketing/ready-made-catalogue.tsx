"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { ReadyMadeCompany } from "@/lib/ready-made-companies";
import {
  readyMadeAgeMonths,
  readyMadeIncorporationYear,
  readyMadeSellPriceGbp,
} from "@/lib/ready-made-companies";

type Props = {
  locale: "ar" | "en";
  companies: ReadyMadeCompany[];
  years: number[];
  buyBasePath: string;
};

function formatIncorpDate(date: string): string {
  const m = String(date || "")
    .trim()
    .match(/^(\d{1,2})[\/-](\d{1,2})[\/-](\d{4})$/);
  if (!m) return date;
  return `${m[1].padStart(2, "0")}/${m[2].padStart(2, "0")}/${m[3]}`;
}

function jurisdictionLabel(jurisdiction: string, isEn: boolean): string {
  if (jurisdiction === "Scotland") {
    return isEn ? "Scotland" : "اسكتلندا";
  }
  if (jurisdiction === "England and Wales") {
    return isEn ? "England & Wales" : "إنجلترا وويلز";
  }
  return jurisdiction;
}

function ageMonthsLabel(months: number, isEn: boolean): string {
  if (isEn) {
    return months === 1 ? "1 month" : `${months} months`;
  }
  if (months === 1) return "شهر واحد";
  if (months === 2) return "شهرين";
  if (months >= 3 && months <= 10) return `${months} أشهر`;
  return `${months} شهرًا`;
}

export function ReadyMadeCatalogue({
  locale,
  companies,
  years,
  buyBasePath,
}: Props) {
  const isEn = locale === "en";
  const [q, setQ] = useState("");
  const [year, setYear] = useState<"all" | string>("all");
  const [jurisdiction, setJurisdiction] = useState<"all" | "ew" | "sc">("all");

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const yearNum = year === "all" ? null : Number(year);
    return companies.filter((c) => {
      if (jurisdiction === "ew" && c.jurisdiction !== "England and Wales") {
        return false;
      }
      if (jurisdiction === "sc" && c.jurisdiction !== "Scotland") return false;
      if (yearNum) {
        const y = readyMadeIncorporationYear(c.incorporationDate);
        if (y !== yearNum) return false;
      }
      if (!needle) return true;
      return (
        c.name.toLowerCase().includes(needle) ||
        c.number.toLowerCase().includes(needle) ||
        c.incorporationDate.includes(needle)
      );
    });
  }, [companies, q, jurisdiction, year]);

  return (
    <div className="rmc-wrap">
      <div className="rmc-toolbar">
        <label className="rmc-search">
          <span className="sr-only">{isEn ? "Search" : "بحث"}</span>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={
              isEn
                ? "Search by name or company number…"
                : "ابحث بالاسم أو رقم الشركة…"
            }
          />
        </label>

        <label className="rmc-filter">
          <span className="rmc-filter-label">
            {isEn ? "Year" : "سنة التأسيس"}
          </span>
          <select
            value={year}
            onChange={(e) => setYear(e.target.value)}
            aria-label={isEn ? "Incorporation year" : "سنة التأسيس"}
          >
            <option value="all">{isEn ? "All years" : "كل السنوات"}</option>
            {years.map((y) => (
              <option key={y} value={String(y)}>
                {y}
              </option>
            ))}
          </select>
        </label>

        <label className="rmc-filter">
          <span className="rmc-filter-label">
            {isEn ? "Jurisdiction" : "الاختصاص"}
          </span>
          <select
            value={jurisdiction}
            onChange={(e) =>
              setJurisdiction(e.target.value as "all" | "ew" | "sc")
            }
            aria-label={isEn ? "Jurisdiction" : "الاختصاص"}
          >
            <option value="all">
              {isEn ? "All jurisdictions" : "كل الاختصاصات"}
            </option>
            <option value="ew">
              {isEn ? "England & Wales" : "إنجلترا وويلز"}
            </option>
            <option value="sc">{isEn ? "Scotland" : "اسكتلندا"}</option>
          </select>
        </label>

        <p className="rmc-count" aria-live="polite">
          {isEn
            ? `${filtered.length} of ${companies.length}`
            : `${filtered.length} من ${companies.length}`}
        </p>
      </div>

      {years.length > 0 ? (
        <div
          className="rmc-year-chips"
          role="group"
          aria-label={isEn ? "Filter by year" : "تصفية حسب السنة"}
        >
          <button
            type="button"
            className={`rmc-year-chip${year === "all" ? " is-active" : ""}`}
            onClick={() => setYear("all")}
          >
            {isEn ? "All years" : "كل السنوات"}
          </button>
          {years.map((y) => (
            <button
              key={y}
              type="button"
              className={`rmc-year-chip${year === String(y) ? " is-active" : ""}`}
              onClick={() => setYear(String(y))}
            >
              {y}
            </button>
          ))}
        </div>
      ) : null}

      <div className="rmc-table-wrap" data-rmc-desktop>
        <table className="rmc-table">
          <thead>
            <tr>
              <th scope="col">{isEn ? "Company name" : "اسم الشركة"}</th>
              <th scope="col">{isEn ? "Company number" : "رقم الشركة"}</th>
              <th scope="col">{isEn ? "Incorporated" : "تاريخ التأسيس"}</th>
              <th scope="col">{isEn ? "Age (months)" : "العمر (بالشهور)"}</th>
              <th scope="col">{isEn ? "Jurisdiction" : "الاختصاص"}</th>
              <th scope="col">{isEn ? "Total price" : "السعر الإجمالي"}</th>
              <th scope="col">
                <span className="sr-only">{isEn ? "Buy" : "شراء"}</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((c) => {
              const sell = readyMadeSellPriceGbp(c.supplierPriceGbp);
              const y = readyMadeIncorporationYear(c.incorporationDate);
              const ageMonths = readyMadeAgeMonths(c.incorporationDate);
              return (
                <tr key={c.number}>
                  <td className="rmc-td-name">
                    <strong>{c.name}</strong>
                  </td>
                  <td>
                    <code className="rmc-number">{c.number}</code>
                  </td>
                  <td>
                    <span className="rmc-date">
                      {formatIncorpDate(c.incorporationDate)}
                    </span>
                    {y ? <span className="rmc-year-badge">{y}</span> : null}
                  </td>
                  <td className="rmc-td-age">
                    {ageMonths === null ? (
                      "—"
                    ) : (
                      <span className="rmc-age">{ageMonthsLabel(ageMonths, isEn)}</span>
                    )}
                  </td>
                  <td className="rmc-td-jurisdiction">
                    {jurisdictionLabel(c.jurisdiction, isEn)}
                  </td>
                  <td className="rmc-td-price">
                    <strong>£{sell.toLocaleString("en-GB")}</strong>
                  </td>
                  <td className="rmc-td-action">
                    <Link
                      href={`${buyBasePath}?number=${encodeURIComponent(c.number)}`}
                      className="btn btn-gold rmc-buy"
                    >
                      {isEn ? "Buy now" : "اشترِ الآن"}
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <ul className="rmc-cards" data-rmc-mobile>
        {filtered.map((c) => {
          const sell = readyMadeSellPriceGbp(c.supplierPriceGbp);
          const y = readyMadeIncorporationYear(c.incorporationDate);
          const ageMonths = readyMadeAgeMonths(c.incorporationDate);
          return (
            <li key={c.number} className="rmc-card">
              <div className="rmc-card-top">
                <strong className="rmc-card-name">{c.name}</strong>
                <span className="rmc-card-price">
                  £{sell.toLocaleString("en-GB")}
                </span>
              </div>
              <dl className="rmc-card-meta">
                <div>
                  <dt>{isEn ? "Number" : "الرقم"}</dt>
                  <dd>
                    <code className="rmc-number">{c.number}</code>
                  </dd>
                </div>
                <div>
                  <dt>{isEn ? "Incorporated" : "التأسيس"}</dt>
                  <dd>
                    <span className="rmc-date">
                      {formatIncorpDate(c.incorporationDate)}
                    </span>
                    {y ? <span className="rmc-year-badge">{y}</span> : null}
                  </dd>
                </div>
                <div>
                  <dt>{isEn ? "Age" : "العمر"}</dt>
                  <dd>
                    {ageMonths === null
                      ? "—"
                      : ageMonthsLabel(ageMonths, isEn)}
                  </dd>
                </div>
                <div>
                  <dt>{isEn ? "Jurisdiction" : "الاختصاص"}</dt>
                  <dd>{jurisdictionLabel(c.jurisdiction, isEn)}</dd>
                </div>
              </dl>
              <Link
                href={`${buyBasePath}?number=${encodeURIComponent(c.number)}`}
                className="btn btn-gold rmc-card-buy"
              >
                {isEn ? "Buy now" : "اشترِ الآن"}
              </Link>
            </li>
          );
        })}
      </ul>

      {filtered.length === 0 ? (
        <p className="rmc-empty">
          {isEn
            ? "No companies match these filters."
            : "لا توجد شركات مطابقة لهذه التصفية."}
        </p>
      ) : null}

      <p className="rmc-table-note">
        {isEn
          ? "Listed total includes apostille, registered address, DHL document shipping, and identity verification."
          : "السعر الإجمالي الظاهر يشمل الأبوستيل والعنوان المسجّل وشحن المستندات بـ DHL وتأكيد الهوية."}
      </p>
    </div>
  );
}
