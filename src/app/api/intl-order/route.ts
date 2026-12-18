import { AuthError } from "next-auth";
import { isDisposableEmail } from "@/lib/disposable-email";
import { requireRecaptcha } from "@/server/security/recaptcha";
import { NextResponse } from "next/server";
import { auth, signIn } from "@/server/auth";
import { getIntlPackage } from "@/lib/intl-order";
import { intlOrderPayloadSchema } from "@/lib/validation/intl-order";
import {
  APP_RATE,
  clientIpForLimit,
  rateLimit,
} from "@/server/security/rate-limit";
import { looksLikeCheckoutSpamName } from "@/lib/checkout-spam";
import { isAllowedLithuaniaFile } from "@/server/services/lithuania-application";
import {
  createIntlOrder,
  IntlOrderError,
} from "@/server/services/intl-order";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const ip = await clientIpForLimit();
    const limited = rateLimit(`guest-order-ip:${ip}`, APP_RATE.guestOrderLaunch);
    if (!limited.ok) {
      return NextResponse.json({ error: "Too many attempts" }, { status: 429 });
    }

    const form = await request.formData();
    const rawPayload = form.get("payload");
    if (typeof rawPayload !== "string") {
      return NextResponse.json({ error: "Missing payload" }, { status: 400 });
    }

    let json: unknown;
    try {
      json = JSON.parse(rawPayload);
    } catch {
      return NextResponse.json({ error: "Invalid payload JSON" }, { status: 400 });
    }

    const parsed = intlOrderPayloadSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 },
      );
    }

    if (!getIntlPackage(parsed.data.jurisdiction, parsed.data.packageId)) {
      return NextResponse.json({ error: "Unknown package" }, { status: 400 });
    }
    if (looksLikeCheckoutSpamName(parsed.data.founderName)) {
      return NextResponse.json({ error: "Check the form fields", code: "SPAM_REJECTED" }, { status: 400 });
    }

    const captcha = await requireRecaptcha(form.get("recaptchaToken"), {
      action: "intl_order",
      force: true,
    });
    if (!captcha.ok) {
      return NextResponse.json(
        { error: captcha.error, code: "CAPTCHA_FAILED" },
        { status: captcha.status },
      );
    }
    if (isDisposableEmail(parsed.data.founderEmail)) {
      return NextResponse.json(
        { error: "Use a permanent email address", code: "SPAM_REJECTED" },
        { status: 400 },
      );
    }


    const passport = form.get("passport");
    if (!(passport instanceof File) || passport.size <= 0) {
      return NextResponse.json(
        { error: "Passport file is required" },
        { status: 400 },
      );
    }
    if (!isAllowedLithuaniaFile(passport)) {
      return NextResponse.json(
        { error: "Passport file type or size not allowed" },
        { status: 400 },
      );
    }

    const addressRaw = form.get("addressProof");
    const addressProof =
      addressRaw instanceof File && addressRaw.size > 0 ? addressRaw : null;
    if (addressProof && !isAllowedLithuaniaFile(addressProof)) {
      return NextResponse.json(
        { error: "Address proof file type or size not allowed" },
        { status: 400 },
      );
    }

    const session = await auth();
    const authenticatedUserId = session?.user?.id || undefined;

    const result = await createIntlOrder({
      payload: parsed.data,
      passport,
      addressProof,
      authenticatedUserId,
    });

    if (result.systemPassword) {
      try {
        await signIn("credentials", {
          email: parsed.data.founderEmail.trim().toLowerCase(),
          password: result.systemPassword,
          redirect: false,
        });
      } catch (error) {
        if (!(error instanceof AuthError)) throw error;
        console.error("[api/intl-order] auto sign-in failed", error);
      }
    }

    return NextResponse.json({
      ok: true,
      orderId: result.order.id,
      orderNumber: result.order.orderNumber,
      invoiceId: result.invoice.id,
      payPath: `/dashboard/invoices/${result.invoice.id}?pay=${parsed.data.paymentMethod}`,
    });
  } catch (error) {
    if (error instanceof IntlOrderError) {
      const status =
        error.code === "ACCOUNT_EXISTS"
          ? 409
          : error.code === "PASSWORD_REQUIRED"
            ? 400
            : 400;
      return NextResponse.json(
        { error: error.message, code: error.code },
        { status },
      );
    }
    console.error("[api/intl-order]", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
