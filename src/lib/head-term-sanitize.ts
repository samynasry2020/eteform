/**
 * Strip bare commercial head terms from non-owner SERP fields.
 * /uk-company-formation owns the bare head: «تأسيس شركة في بريطانيا» / «تأسيس شركة بريطانية» /
 * "UK company formation".
 * Homepage is the services hub and must not compete for that phrase.
 * Country pages keep geo forms but must LEAD with «من …:» — not the bare head then «من».
 * Activity/service/guide/process pages must not open with the bare head term.
 */
import type { SiteLocale } from "@/lib/locale";
import { stripLocalePrefix } from "@/lib/locale";

const AR_FI = "تأسيس شركة في بريطانيا";
const AR_BR = "تأسيس شركة بريطانية";
const EN_HEAD = /uk company formation/i;

/**
 * Educational pages whose Samy-approved SERP title/description legitimately contain the phrase
 * "UK company formation" inside a full due-diligence title (12 Dec 2026, 9:59 AM PT approval).
 * The sanitizer would otherwise rewrite it to "UK Ltd registration". Exact paths only.
 */
const APPROVED_EDUCATIONAL_HEAD_PATHS = new Set(["/guide/verify-uk-formation-company"]);

function isApprovedEducationalHeadPath(path: string): boolean {
  const clean = stripLocalePrefix((path || "/").split("?")[0] || "/") || "/";
  return APPROVED_EDUCATIONAL_HEAD_PATHS.has(clean);
}

/** Paths allowed to keep the bare commercial head term in title/H1/meta. */
export function isFormationHeadTermOwnerPath(path: string): boolean {
  const clean = stripLocalePrefix((path || "/").split("?")[0] || "/") || "/";
  // The UK formation page owns the bare commercial head term.
  if (clean === "/uk-company-formation") return true;
  return false;
}

/**
 * «تأسيس شركة بريطانية من مصر عن بعد» → «من مصر: تأسيس شركة بريطانية — عن بعد»
 * so geo URLs stop opening the same way as the homepage head term.
 */
export function preferGeoLeadArTitle(raw: string): string {
  const value = (raw || "").replace(/\s+/g, " ").trim();
  if (!value) return value;
  for (const head of [AR_BR, AR_FI]) {
    if (!value.startsWith(head)) continue;
    const rest = value.slice(head.length).trim();
    const from = /^من\s+(\S+)/.exec(rest);
    if (!from) continue;
    const place = from[1];
    const after = rest.slice(from[0].length).trim().replace(/^[—–\-|:：]\s*/, "");
    if (!after) return `من ${place}: ${head}`;
    return `من ${place}: ${head} — ${after}`;
  }
  return value;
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
  if (!raw || isFormationHeadTermOwnerPath(path) || isApprovedEducationalHeadPath(path)) return raw;

  if (locale === "en") {
    if (!EN_HEAD.test(raw)) return raw;
    // Country/GEO pages that already qualify with "from …" keep the commercial phrase.
    if (isGeoQualifiedEn(raw)) return raw;
    return raw
      .replace(/^UK company formation for\b/i, "UK Ltd package for")
      .replace(/^UK company formation\b/i, "UK Ltd registration")
      .replace(/\bUK company formation\b/gi, "UK Ltd registration");
  }

  // Arabic
  if (!raw.includes(AR_FI) && !raw.includes(AR_BR)) return raw;
  // Prefer «من [بلد]:» lead so GSC stops attributing the bare head query to geo URLs.
  const geoLed = preferGeoLeadArTitle(raw);
  if (geoLed !== raw) return geoLed;
  // Already geo-led («من مصر: …») or mid-title «… من مصر» — keep.
  if (isGeoQualifiedAr(raw)) return raw;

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
  if (!raw || isFormationHeadTermOwnerPath(path) || isApprovedEducationalHeadPath(path)) return raw;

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

/**
 * Country pages keep a geo lead, but must not reuse the formation head term.
 * /uk-company-formation owns «تأسيس شركة في بريطانيا» / «تأسيس شركة بريطانية» / "UK company formation".
 */
export function separateCountryFormationHead(
  value: string,
  locale: SiteLocale = "ar",
): string {
  const raw = (value || "").replace(/\s+/g, " ").trim();
  if (!raw) return raw;
  if (locale === "en") {
    return raw.replace(/\bUK company formation\b/gi, "UK Ltd").replace(/\s+/g, " ").trim();
  }
  return raw
    .replaceAll(AR_FI, "شركة UK Ltd")
    .replaceAll(AR_BR, "شركة UK Ltd")
    .replace(/\s+/g, " ")
    .trim();
}
