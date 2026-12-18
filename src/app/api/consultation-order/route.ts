import { AuthError } from "next-auth";
import { isDisposableEmail } from "@/lib/disposable-email";
import { requireRecaptcha } from "@/server/security/recaptcha";
import { NextResponse } from "next/server";
import { auth, signIn } from "@/server/auth";
import {
  APP_RATE,
  clientIpForLimit,
  rateLimit,
} from "@/server/security/rate-limit";
import { looksLikeCheckoutSpamName } from "@/lib/checkout-spam";
import { consultationOrderPayloadSchema } from "@/lib/validation/consultation-order";
import {
  createConsultationOrder,
  ConsultationOrderError,
} from "@/server/services/consultation-order";
import { isAllowedLithuaniaFile } from "@/server/services/lithuania-application";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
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

    const parsed = consultationOrderPayloadSchema.safeParse(json);
    if (!parsed.success) {
      const fields = parsed.error.flatten().fieldErrors;
      console.warn(
        "[api/consultation-order] validation",
        Object.keys(fields).sort().join(","),
      );
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const ip = await clientIpForLimit();
    const limited = rateLimit(`consultation-order-ip:${ip}`, APP_RATE.guestOrderLaunch);
    if (!limited.ok) {
      return NextResponse.json({ error: "Too many attempts" }, { status: 429 });
    }
    if (looksLikeCheckoutSpamName(parsed.data.clientName)) {
      return NextResponse.json({ error: "Check the form fields", code: "SPAM_REJECTED" }, { status: 400 });
    }

    const captcha = await requireRecaptcha(form.get("recaptchaToken"), {
      action: "consultation_order",
      force: true,
    });
    if (!captcha.ok) {
      return NextResponse.json(
        { error: captcha.error, code: "CAPTCHA_FAILED" },
        { status: captcha.status },
      );
    }
    if (isDisposableEmail(parsed.data.clientEmail)) {
      return NextResponse.json(
        { error: "Use a permanent email address", code: "SPAM_REJECTED" },
        { status: 400 },
      );
    }


    const supportRaw = form.get("supportingFile");
    const supportingFile =
      supportRaw instanceof File && supportRaw.size > 0 ? supportRaw : null;
    if (supportingFile && !isAllowedLithuaniaFile(supportingFile)) {
      return NextResponse.json(
        { error: "Supporting file type or size not allowed" },
        { status: 400 },
      );
    }

    const session = await auth();
    const result = await createConsultationOrder({
      payload: parsed.data,
      supportingFile,
      authenticatedUserId: session?.user?.id || undefined,
    });

    if (result.systemPassword) {
      try {
        await signIn("credentials", {
          email: parsed.data.clientEmail.trim().toLowerCase(),
          password: result.systemPassword,
          redirect: false,
        });
      } catch (error) {
        if (!(error instanceof AuthError)) throw error;
        console.error("[api/consultation-order] auto sign-in failed", error);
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
    if (error instanceof ConsultationOrderError) {
      return NextResponse.json(
        { error: error.message, code: error.code },
        {
          status:
            error.code === "ACCOUNT_EXISTS"
              ? 409
              : error.code === "PASSWORD_REQUIRED"
                ? 400
                : 400,
        },
      );
    }
    console.error("[api/consultation-order]", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
