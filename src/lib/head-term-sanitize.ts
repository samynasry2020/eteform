/**
 * Strip bare commercial head terms from non-owner SERP fields.
 * Homepage (/) owns: «تأسيس شركة في بريطانيا» / «تأسيس شركة بريطانية» / "UK company formation".
 * Country pages may keep geo-qualified forms («من مصر: …» / «… من مصر» / "… from Egypt").
 * Activity/service/guide/process pages must not open with the bare head term.
 */
import type { SiteLocale } from "@/lib/locale";
import { stripLocalePrefix } from "@/lib/locale";

const AR_FI = "تأسيس شركة في بريطانيا";
const AR_BR = "تأسيس شركة بريطانية";
const EN_HEAD = /uk company formation/i;

/** Paths allowed to keep the bare commercial head term in title/H1/meta. */
export function isFormationHeadTermOwnerPath(path: string): boolean {
  const clean = stripLocalePrefix((path || "/").split("?")[0] || "/") || "/";
  return clean === "/";
}

function isGeoQualifiedAr(value: string): boolean {
  const v = value.trim();
  if (/^من\s+\S+/.test(v)) return true;
  if (new RegExp(`${AR_FI}\\s+من\\s+`).test(v)) return true;
  if (new RegExp(`${AR_BR}\\s+من\\s+`).test(v)) return true;
  if (/لغير المقيمين|للعرب|من أي بلد/.test(v) && (v.includes(AR_FI) || v.includes(AR_BR))) {
    // Distinct non-resident / pan-Arab intents — keep qualifier, soften bare open below.
    return /لغير المقيمين|للعرب|من أي بلد/.test(v);
  }
  return false;
}

function isGeoQualifiedEn(value: string): boolean {
  return /\bfrom\s+[A-ZÀ-ÖØ-öø-ÿ]|\bfor non-residents\b|\bfor arabs?\b/i.test(value);
}

/**
 * Rewrite a SERP title/H1 so non-owner URLs do not compete with homepage.
 * Safe no-op when already geo-qualified or on the owner path.
 */
export function sanitizeOwnedFormationHeadTitle(
  title: string,
  path: string,
  locale: SiteLocale = "ar",
): string {
  const raw = (title || "").replace(/\s+/g, " ").trim();
  if (!raw || isFormationHeadTermOwnerPath(path)) return raw;

  if (locale === "en") {
    if (!EN_HEAD.test(raw)) return raw;
    if (isGeoQualifiedEn(raw)) {
      // Prefer "Open a UK Ltd from …" over bare "UK company formation from …" only when
      // the string opens with the head term (strong SERP signal).
      return raw.replace(/^UK company formation\b/i, "UK Ltd from abroad").replace(
        /^Form a UK company\b/i,
        "Open a UK Ltd",
      );
    }
    return raw
      .replace(/^UK company formation for\b/i, "UK Ltd package for")
      .replace(/^UK company formation\b/i, "UK Ltd registration")
      .replace(/\bUK company formation\b/gi, "UK Ltd registration");
  }

  // Arabic
  if (!raw.includes(AR_FI) && !raw.includes(AR_BR)) return raw;
  if (isGeoQualifiedAr(raw) && /^من\s+/.test(raw.trim())) return raw;

  let out = raw;
  // Non-resident / pan-Arab hub: keep qualifier, drop bare commercial open.
  if (/لغير المقيمين/.test(out) && out.includes(AR_FI)) {
    return out.replace(AR_FI, "شركة Ltd في بريطانيا");
  }
  if (/للعرب|من أي بلد/.test(out) && (out.includes(AR_FI) || out.includes(AR_BR))) {
    return out.replace(AR_FI, "شركة Ltd").replace(AR_BR, "شركة Ltd");
  }
  // Activity-style «تأسيس شركة بريطانية لـ…»
  out = out.replace(`${AR_BR} لـ`, "باقة Ltd لـ").replace(`${AR_BR} ل`, "باقة Ltd ل");
  out = out.replace(`${AR_FI} لـ`, "باقة Ltd لـ").replace(`${AR_FI} ل`, "باقة Ltd ل");
  // Bare open
  if (out.startsWith(AR_FI)) out = `تسجيل Ltd${out.slice(AR_FI.length)}`;
  else if (out.startsWith(AR_BR)) out = `باقة Ltd${out.slice(AR_BR.length)}`;
  // Remaining bare mid-title (non-geo)
  if (!isGeoQualifiedAr(out)) {
    out = out.replaceAll(AR_FI, "تسجيل Ltd").replaceAll(AR_BR, "باقة Ltd");
  }
  return out.replace(/\s+/g, " ").trim();
}

/**
 * Soften meta descriptions on non-owner pages: keep geo «من …», drop bare head stuffing.
 */
export function sanitizeOwnedFormationHeadDescription(
  description: string,
  path: string,
  locale: SiteLocale = "ar",
): string {
  const raw = (description || "").replace(/\s+/g, " ").trim();
  if (!raw || isFormationHeadTermOwnerPath(path)) return raw;

  if (locale === "en") {
    if (!EN_HEAD.test(raw) && !/form a uk company/i.test(raw)) return raw;
    if (/\bfrom\s+/i.test(raw)) return raw;
    return raw
      .replace(/\bUK company formation\b/gi, "UK Ltd registration")
      .replace(/\bform a UK company\b/gi, "form a UK Ltd");
  }

  if (!raw.includes(AR_FI) && !raw.includes(AR_BR)) return raw;
  if (isGeoQualifiedAr(raw)) return raw;
  return raw.replaceAll(AR_FI, "تسجيل Ltd").replaceAll(AR_BR, "باقة Ltd");
}
