"use client";

import { useId, useState } from "react";
import type { SiteLocale } from "@/lib/locale";
import { siteOffices } from "@/lib/site";

type OfficesSectionProps = {
  locale: SiteLocale;
  /** Compact dropdown for footer brand column */
  variant?: "page" | "footer";
  className?: string;
};

export function OfficesSection({
  locale,
  variant = "page",
  className,
}: OfficesSectionProps) {
  const isEn = locale === "en";
  const title = isEn ? "Our Offices" : "فروعنا";
  const countryLabel = isEn ? "Country" : "البلد";
  const addressLabel = isEn ? "Address" : "العنوان";
  const selectLabel = isEn ? "Select office" : "اختر الفرع";
  const selectId = useId();
  const [selectedId, setSelectedId] = useState<string>(siteOffices[0].id);

  const selected =
    siteOffices.find((office) => office.id === selectedId) ?? siteOffices[0];

  if (variant === "footer") {
    const country = isEn ? selected.countryEn : selected.countryAr;
    const phoneLabel =
      (isEn ? selected.phoneLabelEn : selected.phoneLabelAr) ||
      (isEn ? "Phone" : "الهاتف");

    return (
      <section
        className={["site-offices", "site-offices--footer", className]
          .filter(Boolean)
          .join(" ")}
        aria-label={title}
      >
        <h2 className="site-offices-footer-title" dir={isEn ? "ltr" : "rtl"}>
          {title}
        </h2>

        <label className="site-offices-select-label" htmlFor={selectId}>
          <span className="sr-only">{selectLabel}</span>
          <select
            id={selectId}
            className="site-offices-select"
            value={selected.id}
            onChange={(event) => setSelectedId(event.target.value)}
            dir={isEn ? "ltr" : "rtl"}
          >
            {siteOffices.map((office) => (
              <option key={office.id} value={office.id}>
                {isEn ? office.branchEn : office.branchAr}
              </option>
            ))}
          </select>
        </label>

        <dl className="site-office-facts site-office-facts--footer-panel">
          <div>
            <dt>{countryLabel}</dt>
            <dd>{country}</dd>
          </div>
          <div>
            <dt>{addressLabel}</dt>
            <dd dir="ltr">{selected.address}</dd>
          </div>
          {selected.phoneDigits && selected.phoneDisplay ? (
            <div>
              <dt>{phoneLabel}</dt>
              <dd>
                <a href={`tel:+${selected.phoneDigits}`} dir="ltr">
                  {selected.phoneDisplay}
                </a>
              </dd>
            </div>
          ) : null}
          {selected.credentialLabelAr && selected.credentialValueAr ? (
            <div>
              <dt>
                {isEn
                  ? selected.credentialLabelEn || selected.credentialLabelAr
                  : selected.credentialLabelAr}
              </dt>
              <dd dir="ltr">
                {isEn
                  ? selected.credentialValueEn || selected.credentialValueAr
                  : selected.credentialValueAr}
              </dd>
            </div>
          ) : null}
        </dl>
      </section>
    );
  }

  return (
    <section
      className={["site-offices", "site-offices--page", className]
        .filter(Boolean)
        .join(" ")}
      aria-labelledby="site-offices-heading"
    >
      <header className="site-offices-head">
        <h2 id="site-offices-heading">{title}</h2>
      </header>

      <div className="site-offices-grid">
        {siteOffices.map((office) => {
          const branch = isEn ? office.branchEn : office.branchAr;
          const country = isEn ? office.countryEn : office.countryAr;
          const phoneLabel =
            (isEn ? office.phoneLabelEn : office.phoneLabelAr) ||
            (isEn ? "Phone" : "الهاتف");
          return (
            <article
              key={office.id}
              className="site-office-card"
              aria-labelledby={`office-${office.id}-title`}
            >
              <h3 id={`office-${office.id}-title`}>{branch}</h3>
              <dl className="site-office-facts">
                <div>
                  <dt>{countryLabel}</dt>
                  <dd>{country}</dd>
                </div>
                <div>
                  <dt>{addressLabel}</dt>
                  <dd dir="ltr">{office.address}</dd>
                </div>
                {office.phoneDigits && office.phoneDisplay ? (
                  <div>
                    <dt>{phoneLabel}</dt>
                    <dd>
                      <a href={`tel:+${office.phoneDigits}`} dir="ltr">
                        {office.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                ) : null}
                {office.credentialLabelAr && office.credentialValueAr ? (
                  <div>
                    <dt>
                      {isEn
                        ? office.credentialLabelEn || office.credentialLabelAr
                        : office.credentialLabelAr}
                    </dt>
                    <dd dir="ltr">
                      {isEn
                        ? office.credentialValueEn || office.credentialValueAr
                        : office.credentialValueAr}
                    </dd>
                  </div>
                ) : null}
              </dl>
            </article>
          );
        })}
      </div>
    </section>
  );
}
