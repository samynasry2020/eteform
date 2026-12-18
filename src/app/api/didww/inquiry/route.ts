import { NextResponse } from "next/server";
import { isDisposableEmail } from "@/lib/disposable-email";
import { looksLikeCheckoutSpamName } from "@/lib/checkout-spam";
import { requireRecaptcha } from "@/server/security/recaptcha";
import { z } from "zod";

import { APP_RATE, clientIpKey,
  clientIpForLimit, rateLimit } from "@/server/security/rate-limit";
import {
  createLead,
  createTask,
  getDefaultOwnerId,
} from "@/server/services/leads";
import { queueWarmSiteLeadOutreach } from "@/server/services/whatsapp-lead-pipeline";

export const dynamic = "force-dynamic";

const inquirySchema = z.object({
  name: z.string().trim().min(2).max(120),
  phone: z.string().trim().min(7).max(40),
  email: z.string().trim().email().max(255).optional().or(z.literal("")),
  country: z.string().trim().max(80).optional(),
  locale: z.enum(["ar", "en"]).optional(),
  message: z.string().trim().max(2000).optional(),
  didCountry: z.string().trim().max(80).optional(),
  didCountryIso: z.string().trim().max(8).optional(),
  didType: z.string().trim().max(80).optional(),
  didArea: z.string().trim().max(120).optional(),
  didPrefix: z.string().trim().max(40).optional(),
  setupPrice: z.number().finite().min(0).max(100_000).optional(),
  monthlyPrice: z.number().finite().min(0).max(100_000).optional(),
  channelsIncluded: z.number().int().min(0).max(10_000).optional(),
  didGroupId: z.string().trim().max(80).optional(),
  companyWebsite: z.string().max(200).optional(),
});

export async function POST(request: Request) {
  const limited = rateLimit(
    `didww-inquiry-ip:${await clientIpForLimit()}`,
    APP_RATE.contactForm,
  );
  if (!limited.ok) {
    return NextResponse.json(
      { ok: false, error: "طلبات كثيرة — حاول بعد قليل" },
      { status: 429, headers: { "Retry-After": String(limited.retryAfterSec) } },
    );
  }

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid payload" }, { status: 400 });
  }

  const parsed = inquirySchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "بيانات غير مكتملة — الاسم والجوال مطلوبان" },
      { status: 400 },
    );
  }
  const body = parsed.data;
  if (body.companyWebsite) {
    return NextResponse.json({ ok: true });
  }


  const captcha = await requireRecaptcha((rawBody as { recaptchaToken?: unknown } | null)?.recaptchaToken, {
    action: "didww_inquiry",
    force: true,
  });
  if (!captcha.ok) {
    return NextResponse.json(
      { ok: false, error: captcha.error, code: "CAPTCHA_FAILED" },
      { status: captcha.status },
    );
  }

  if (looksLikeCheckoutSpamName(body.name) || isDisposableEmail(body.email)) {
    // Silent accept — same posture as filled honeypot.
    return NextResponse.json({ ok: true });
  }

  const selection = [
    body.didCountry,
    body.didCountryIso ? `(${body.didCountryIso})` : null,
    body.didType,
    body.didPrefix ? `+${body.didPrefix.replace(/^\+/, "")}` : null,
    body.didArea,
    body.monthlyPrice != null ? `$${body.monthlyPrice}/mo` : null,
  ]
    .filter(Boolean)
    .join(" · ");

  try {
    const lead = await createLead({
      name: body.name,
      phone: body.phone,
      email: body.email || undefined,
      country: body.country || body.didCountryIso || undefined,
      source: "CONTACT_FORM",
      sourceDetail: "/service/virtual-numbers",
      interestedService: "virtual_numbers",
      meta: {
        kind: "didww_inquiry",
        locale: body.locale || "ar",
        message: body.message || null,
        selection: selection || null,
        did: {
          country: body.didCountry || null,
          iso: body.didCountryIso || null,
          type: body.didType || null,
          area: body.didArea || null,
          prefix: body.didPrefix || null,
          setupPrice: body.setupPrice ?? null,
          monthlyPrice: body.monthlyPrice ?? null,
          channelsIncluded: body.channelsIncluded ?? null,
          groupId: body.didGroupId || null,
        },
      },
    });

    const ownerId = await getDefaultOwnerId();
    if (ownerId) {
      await createTask({
        title: selection
          ? `تفعيل رقم DID — ${selection}`
          : "طلب أرقام افتراضية / كول سنتر",
        dueAt: new Date(Date.now() + 60 * 60 * 1000),
        leadId: lead.id,
        assignedToUserId: ownerId,
        createdByUserId: ownerId,
        priority: "HIGH",
      });
    }

    await queueWarmSiteLeadOutreach(lead.id).catch((error) =>
      console.error("[api/didww/inquiry] warm WA outreach failed", error),
    );

    return NextResponse.json({ ok: true, leadId: lead.id });
  } catch (error) {
    console.error("[api/didww/inquiry]", error);
    return NextResponse.json(
      { ok: false, error: "تعذّر إرسال الطلب — جرّب واتساب أو أعد المحاولة" },
      { status: 500 },
    );
  }
}
