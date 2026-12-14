import { NextResponse } from "next/server";

import { couponValidateSchema } from "@/lib/validation/misc";

import { APP_RATE, clientIpKey, rateLimit } from "@/server/security/rate-limit";
import { quoteCoupon } from "@/server/services/coupons";

export async function POST(request: Request) {
  try {
    const limited = rateLimit(
      await clientIpKey("coupon-validate"),
      APP_RATE.couponValidate,
    );
    if (!limited.ok) {
      return NextResponse.json({ error: "طلبات كثيرة" }, { status: 429 });
    }

    const rawBody = await request.json();
    const parsed = couponValidateSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json({ error: "مبلغ أو كود غير صالح" }, { status: 400 });
    }
    const { code, subtotal, packageSlug, clientCountry, formCountryCodes, locale } =
      parsed.data as {
        code: string;
        subtotal: number;
        packageSlug?: string;
        clientCountry?: string;
        formCountryCodes?: string[];
        locale?: "ar" | "en";
      };
    const result = await quoteCoupon(code, subtotal, {
      headers: request.headers,
      packageSlug,
      clientCountry,
      formCountryCodes,
      locale,
    });
    if (!result.ok) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }
    return NextResponse.json({ ok: true, quote: result.quote });
  } catch {
    return NextResponse.json({ error: "تعذّر التحقق من الكود" }, { status: 500 });
  }
}
