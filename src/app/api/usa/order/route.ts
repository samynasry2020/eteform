import { AuthError } from "next-auth";
import { NextResponse } from "next/server";
import { auth, signIn } from "@/server/auth";
import { usaOrderPayloadSchema } from "@/lib/validation/usa-order";
import {
  APP_RATE,
  clientIpForLimit,
  rateLimit,
} from "@/server/security/rate-limit";
import { looksLikeCheckoutSpamName } from "@/lib/checkout-spam";
import {
  createUsaOrder,
  UsaOrderError,
} from "@/server/services/usa-order";
import { usaPublicApiGone } from "@/server/services/usa-public-gate";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const gone = usaPublicApiGone();
  if (gone) return gone;
  try {
    const body = await request.json();
    const parsed = usaOrderPayloadSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const ip = await clientIpForLimit();
    const limited = rateLimit(`usa-order-ip:${ip}`, APP_RATE.guestOrderLaunch);
    if (!limited.ok) {
      return NextResponse.json({ error: "Too many attempts" }, { status: 429 });
    }
    if (looksLikeCheckoutSpamName(parsed.data.contactName)) {
      return NextResponse.json({ error: "Check the form fields", code: "SPAM_REJECTED" }, { status: 400 });
    }


    const session = await auth();
    const result = await createUsaOrder({
      payload: parsed.data,
      authenticatedUserId: session?.user?.id || undefined,
    });

    if (result.systemPassword) {
      try {
        await signIn("credentials", {
          email: parsed.data.contactEmail.trim().toLowerCase(),
          password: result.systemPassword,
          redirect: false,
        });
      } catch (error) {
        if (!(error instanceof AuthError)) throw error;
        console.error("[api/usa/order] auto sign-in failed", error);
      }
    }

    return NextResponse.json({
      ok: true,
      orderId: result.order.id,
      orderNumber: result.order.orderNumber,
      invoiceId: result.invoice.id,
      totalUsd: result.quote.totalUsd,
      payPath: `/dashboard/invoices/${result.invoice.id}?pay=${parsed.data.paymentMethod}`,
    });
  } catch (error) {
    if (error instanceof UsaOrderError) {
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
    console.error("[api/usa/order]", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
