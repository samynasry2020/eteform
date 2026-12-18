import { headers } from "next/headers";

type Bucket = { count: number; resetAt: number };

const store = new Map<string, Bucket>();

/** Best-effort client IP for server actions / route handlers. */
export async function clientIpKey(suffix = "") {
  const h = await headers();
  const forwarded = h.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ip =
    forwarded ||
    h.get("x-real-ip")?.trim() ||
    h.get("cf-connecting-ip")?.trim() ||
    "unknown";
  return suffix ? `${ip}:${suffix}` : ip;
}

/**
 * Client IP for abuse limits.
 *
 * Only trust `cf-connecting-ip` when Cloudflare also sent `cf-ray` (edge always
 * sets both). Do not fall back to `x-forwarded-for` / `x-real-ip` — those are
 * forgeable if a client hits the origin without Cloudflare rewriting headers.
 * Direct-to-origin traffic shares one `direct-origin` bucket so spoofed IPs
 * cannot rotate past guestOrderLaunch / contactForm.
 */
export async function clientIpForLimit() {
  const h = await headers();
  const cfIp = h.get("cf-connecting-ip")?.trim();
  const cfRay = h.get("cf-ray")?.trim();
  if (cfIp && cfRay) return cfIp;
  return "direct-origin";
}

/** Canonical mailbox for rate limiting: lowercase, drop +tags, Gmail ignores dots. */
export function normalizeEmailForLimit(raw: string) {
  const email = raw.trim().toLowerCase();
  const at = email.lastIndexOf("@");
  if (at <= 0) return email;
  let local = email.slice(0, at);
  let domain = email.slice(at + 1);
  const plus = local.indexOf("+");
  if (plus >= 0) local = local.slice(0, plus);
  if (domain === "googlemail.com") domain = "gmail.com";
  if (domain === "gmail.com") local = local.replace(/\./g, "");
  return `${local}@${domain}`;
}

/** a***@domain - for logs, never the full address. */
export function maskEmail(raw: string) {
  const at = raw.lastIndexOf("@");
  if (at <= 0) return raw ? `${raw[0]}***` : "";
  return `${raw[0]}***@${raw.slice(at + 1)}`;
}

/**
 * In-memory fixed window limiter (single Node process).
 * Returns ok:false when the key exceeded `limit` within `windowMs`.
 */
export function rateLimit(
  key: string,
  opts: { limit: number; windowMs: number },
): { ok: true } | { ok: false; retryAfterSec: number } {
  const now = Date.now();
  let bucket = store.get(key);
  if (!bucket || bucket.resetAt <= now) {
    bucket = { count: 0, resetAt: now + opts.windowMs };
    store.set(key, bucket);
  }
  bucket.count += 1;
  if (bucket.count > opts.limit) {
    return {
      ok: false,
      retryAfterSec: Math.max(1, Math.ceil((bucket.resetAt - now) / 1000)),
    };
  }
  // Opportunistic cleanup of expired keys
  if (store.size > 5_000) {
    for (const [k, v] of store) {
      if (v.resetAt <= now) store.delete(k);
    }
  }
  return { ok: true };
}

export const AUTH_RATE = {
  login: { limit: 12, windowMs: 15 * 60 * 1000 },
  register: { limit: 8, windowMs: 60 * 60 * 1000 },
  passwordReset: { limit: 5, windowMs: 60 * 60 * 1000 },
  passwordResetIp: { limit: 5, windowMs: 60 * 60 * 1000 },
  passwordResetEmail: { limit: 3, windowMs: 60 * 60 * 1000 },
  resendVerify: { limit: 4, windowMs: 15 * 60 * 1000 },
  adminLogin: { limit: 12, windowMs: 15 * 60 * 1000 },
  adminTotp: { limit: 12, windowMs: 15 * 60 * 1000 },
  adminSms: { limit: 12, windowMs: 15 * 60 * 1000 },
  clientTotp: { limit: 12, windowMs: 15 * 60 * 1000 },
} as const;

export const APP_RATE = {
  // Client-side debounces ~600ms; 20/10s gives headroom without allowing runaway loops.
  formationSave: { limit: 20, windowMs: 10 * 1000 },
  formationLaunch: { limit: 10, windowMs: 5 * 60 * 1000 },
  companiesHouseCheck: { limit: 20, windowMs: 60 * 1000 },
  companyLookup: { limit: 20, windowMs: 60 * 1000 },
  serviceOrderLaunch: { limit: 8, windowMs: 5 * 60 * 1000 },
  /**
   * Shared budget for ALL public guest checkouts that create orders + admin email.
   * Key as `guest-order-ip:${ip}` so surfaces share one 3/10m window.
   * IP-only — bots rotate emails to bypass email-keyed buckets.
   */
  guestOrderLaunch: { limit: 3, windowMs: 10 * 60 * 1000 },
  /** @deprecated alias — use guestOrderLaunch */
  idvOrderLaunch: { limit: 3, windowMs: 10 * 60 * 1000 },
  ticketCreate: { limit: 10, windowMs: 10 * 60 * 1000 },
  couponValidate: { limit: 20, windowMs: 60 * 1000 },
  /**
   * Shared budget for ALL public contact/inquiry lead forms.
   * Key as `contact-form-ip:${ip}` so surfaces share one 4/10m window.
   */
  contactForm: { limit: 4, windowMs: 10 * 60 * 1000 },
  siteChat: { limit: 30, windowMs: 10 * 60 * 1000 },
  waTrack: { limit: 60, windowMs: 60 * 1000 },
} as const;
