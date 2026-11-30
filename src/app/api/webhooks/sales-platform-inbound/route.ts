import { timingSafeEqual } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { ingestSalesPlatformReply } from "@/server/services/sales-platform/inbound";

function secretsMatch(a: string, b: string) {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

const payloadSchema = z.object({
  fromEmail: z.string().email().max(320),
  toEmail: z.string().email().max(320).optional().nullable(),
  subject: z.string().max(998).optional().nullable(),
  bodyText: z.string().max(200_000).optional(),
  text: z.string().max(200_000).optional(),
  providerMessageId: z.string().max(255).optional().nullable(),
  inReplyTo: z.string().max(2000).optional().nullable(),
  references: z.string().max(4000).optional().nullable(),
  /** Set true only when forwarder verified SPF/DKIM Authentication-Results. */
  authPass: z.boolean().optional(),
});

/**
 * Inbound reply webhook for sales-platform.
 *
 * Requires SALES_PLATFORM_INBOUND_WEBHOOK_SECRET.
 * Forwarders should pass In-Reply-To/References and authPass when available.
 * Global suppression is denied unless draft-bound or authPass=true.
 */
export async function POST(request: NextRequest) {
  const secret = process.env.SALES_PLATFORM_INBOUND_WEBHOOK_SECRET;
  const provided = request.headers.get("x-sales-platform-secret");
  if (!secret || !provided || !secretsMatch(provided, secret)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const raw = await request.json().catch(() => null);
  const parsed = payloadSchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid payload", issues: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const body = parsed.data;
  const bodyText = body.bodyText || body.text;
  if (!bodyText) {
    return NextResponse.json({ error: "Missing bodyText" }, { status: 400 });
  }

  const result = await ingestSalesPlatformReply({
    fromEmail: body.fromEmail,
    toEmail: body.toEmail,
    subject: body.subject,
    bodyText,
    providerMessageId: body.providerMessageId,
    inReplyTo: body.inReplyTo,
    references: body.references,
    authPass: body.authPass === true,
  });

  if (result.ok === false) {
    return NextResponse.json(result, { status: 400 });
  }

  return NextResponse.json(result);
}
