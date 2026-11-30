import { timingSafeEqual } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { ingestSalesPlatformReply } from "@/server/services/sales-platform/inbound";

function secretsMatch(a: string, b: string) {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

/**
 * Inbound reply webhook for sales-platform.
 * Set SALES_PLATFORM_INBOUND_WEBHOOK_SECRET and point mail forwarding here.
 * Does not send email — only classifies and updates CRM state.
 */
export async function POST(request: NextRequest) {
  const secret = process.env.SALES_PLATFORM_INBOUND_WEBHOOK_SECRET;
  const provided = request.headers.get("x-sales-platform-secret");
  if (!secret || !provided || !secretsMatch(provided, secret)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json().catch(() => null)) as {
    fromEmail?: string;
    toEmail?: string;
    subject?: string;
    bodyText?: string;
    text?: string;
    providerMessageId?: string;
  } | null;

  if (!body?.fromEmail || !(body.bodyText || body.text)) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const result = await ingestSalesPlatformReply({
    fromEmail: body.fromEmail,
    toEmail: body.toEmail,
    subject: body.subject,
    bodyText: body.bodyText || body.text || "",
    providerMessageId: body.providerMessageId,
  });

  return NextResponse.json(result);
}
