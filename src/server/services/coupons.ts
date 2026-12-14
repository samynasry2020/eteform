import { randomBytes } from "crypto";
import { prisma } from "@/server/db/prisma";
import {
  IRAQ_STARTUP_COUPON_CODE,
  IRAQ_STARTUP_PACKAGE_SLUG,
  IRAQ_STARTUP_PRICE_USD,
  cloudflareCountryFromHeaders,
  iraqCouponRejectMessage,
  iraqStartupWhatsAppHref,
  isIraqCountryCode,
  isIraqStartupPackageSlug,
  normalizeIraqCountryCode,
} from "@/lib/iraq-startup-promo";

export type CouponQuote = {
  code: string;
  couponId: string;
  discount: number;
  subtotal: number;
  total: number;
  label: string;
  currency?: string;
  packageSlug?: string;
};

export type QuoteCouponOptions = {
  headers?: Headers;
  packageSlug?: string | null;
  clientCountry?: string | null;
  /** Director nationality / residence codes from the form (IQ required for Iraq offer). */
  formCountryCodes?: string[] | null;
  locale?: "ar" | "en";
};

function iraqFormCountryOk(codes: string[] | null | undefined, clientCountry?: string | null) {
  if (isIraqCountryCode(clientCountry)) return true;
  return (codes || []).some((c) => isIraqCountryCode(c));
}

export async function quoteCoupon(
  codeRaw: string,
  subtotal: number,
  opts: QuoteCouponOptions = {},
): Promise<{ ok: true; quote: CouponQuote } | { ok: false; error: string }> {
  const code = codeRaw.trim().toUpperCase();
  if (!code) return { ok: false, error: "أدخل كود الخصم" };

  const coupon = await prisma.coupon.findUnique({ where: { code } });
  if (!coupon || !coupon.isActive) {
    return { ok: false, error: "كود الخصم غير صالح" };
  }
  if (coupon.expiresAt && coupon.expiresAt.getTime() < Date.now()) {
    return { ok: false, error: "انتهت صلاحية كود الخصم" };
  }
  if (coupon.maxUses != null && coupon.usedCount >= coupon.maxUses) {
    return { ok: false, error: "تم استنفاد استخدامات هذا الكود" };
  }
  if (coupon.minOrderAmount != null && subtotal < coupon.minOrderAmount) {
    return {
      ok: false,
      error: `الحد الأدنى للطلب £${Number(coupon.minOrderAmount).toFixed(2)}`,
    };
  }

  const locale = opts.locale === "en" ? "en" : "ar";

  // ── Iraq Startup special coupon ─────────────────────────────────────
  if (code === IRAQ_STARTUP_COUPON_CODE) {
    const pkgSlug = (opts.packageSlug || "").trim().toLowerCase();
    if (!isIraqStartupPackageSlug(pkgSlug)) {
      return {
        ok: false,
        error:
          locale === "en"
            ? `Coupon ${IRAQ_STARTUP_COUPON_CODE} only works with the Iraq Startup package`
            : `كود ${IRAQ_STARTUP_COUPON_CODE} يعمل فقط مع باقة Iraq Startup`,
      };
    }

    const ipCountry = opts.headers
      ? cloudflareCountryFromHeaders(opts.headers)
      : null;
    const formOk = iraqFormCountryOk(opts.formCountryCodes, opts.clientCountry);

    if (!isIraqCountryCode(ipCountry) || !formOk) {
      const wa = iraqStartupWhatsAppHref(locale);
      return {
        ok: false,
        error: `${iraqCouponRejectMessage(locale)} ${wa}`,
      };
    }

    // Package is already priced at $350 all-in — coupon is an eligibility gate.
    // If subtotal somehow exceeds 350, discount down to 350.
    const target = IRAQ_STARTUP_PRICE_USD;
    const discount = Math.max(0, Math.min(subtotal, Math.max(0, subtotal - target)));
    const total = Math.max(0, subtotal - discount);

    return {
      ok: true,
      quote: {
        code: coupon.code,
        couponId: coupon.id,
        discount: Math.round(discount * 100) / 100,
        subtotal,
        total: Math.round(total * 100) / 100,
        label: `Iraq Startup $${target}`,
        currency: "USD",
        packageSlug: IRAQ_STARTUP_PACKAGE_SLUG,
      },
    };
  }

  let discount =
    coupon.type === "PERCENTAGE"
      ? (subtotal * Number(coupon.value)) / 100
      : Number(coupon.value);

  discount = Math.max(0, Math.min(discount, subtotal));
  const total = Math.max(0, subtotal - discount);

  return {
    ok: true,
    quote: {
      code: coupon.code,
      couponId: coupon.id,
      discount: Math.round(discount * 100) / 100,
      subtotal,
      total: Math.round(total * 100) / 100,
      label:
        coupon.type === "PERCENTAGE"
          ? `${coupon.value}%`
          : `£${Number(coupon.value).toFixed(2)}`,
      currency: coupon.currency || "GBP",
    },
  };
}

export async function redeemCoupon(couponId: string) {
  await prisma.coupon.update({
    where: { id: couponId },
    data: { usedCount: { increment: 1 } },
  });
}

/**
 * One-time single-use coupon issued by the WhatsApp sales AI during a
 * negotiation. Percent is expected to already be clamped/validated by the
 * caller (see whatsapp-negotiation.ts) — this function trusts its input.
 */
export async function createWhatsAppCoupon(input: {
  percent: number;
  validDays?: number;
}) {
  const validDays = input.validDays ?? 7;
  for (let attempt = 0; attempt < 5; attempt++) {
    const code = `WA-${randomBytes(3).toString("hex").toUpperCase()}`;
    try {
      const coupon = await prisma.coupon.create({
        data: {
          code,
          type: "PERCENTAGE",
          value: input.percent,
          currency: "GBP",
          maxUses: 1,
          isActive: true,
          expiresAt: new Date(Date.now() + validDays * 24 * 60 * 60 * 1000),
        },
      });
      return coupon;
    } catch {
      // unique collision — retry
    }
  }
  throw new Error("Could not allocate WhatsApp coupon code");
}

// re-export helper for callers that only need normalization
export { normalizeIraqCountryCode };
