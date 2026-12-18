import { NextResponse } from "next/server";
import { looksLikeCheckoutSpamName } from "@/lib/checkout-spam";
import { requireRecaptcha } from "@/server/security/recaptcha";
import { z } from "zod";
import { APP_RATE, clientIpKey,
  clientIpForLimit, rateLimit } from "@/server/security/rate-limit";
import { createLead, createTask, getDefaultOwnerId } from "@/server/services/leads";
import { queueWarmSiteLeadOutreach } from "@/server/services/whatsapp-lead-pipeline";

const schema = z.object({
  activity: z.string().trim().min(2).max(255),
  country: z.string().trim().min(2).max(8),
  contact: z.string().trim().min(5).max(64),
  name: z.string().trim().min(1).max(255),
  locale: z.enum(["ar", "en"]).optional(),
  companyWebsite: z.string().max(200).optional(),
});

export async function POST(request: Request) {
  const limited = rateLimit(
    `activity-help-ip:${await clientIpForLimit()}`,
    APP_RATE.contactForm,
  );
  if (!limited.ok) {
    return NextResponse.json(
      { ok: false, error: "Too many requests" },
      { status: 429, headers: { "Retry-After": String(limited.retryAfterSec) } },
    );
  }

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid payload" }, { status: 400 });
  }

  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Invalid payload" }, { status: 400 });
  }

  if (parsed.data.companyWebsite) {
    return NextResponse.json({ ok: true });
  }


  const captcha = await requireRecaptcha((raw as { recaptchaToken?: unknown } | null)?.recaptchaToken, {
    action: "activity_help",
    force: true,
  });
  if (!captcha.ok) {
    return NextResponse.json(
      { ok: false, error: captcha.error, code: "CAPTCHA_FAILED" },
      { status: captcha.status },
    );
  }

  if (looksLikeCheckoutSpamName(parsed.data.name)) {
    // Silent accept — same posture as filled honeypot.
    return NextResponse.json({ ok: true });
  }

  const { activity, country, contact, name, locale } = parsed.data;

  try {
    const lead = await createLead({
      name,
      phone: contact,
      country,
      source: "CONTACT_FORM",
      sourceDetail: "/packages#activities",
      interestedService: `اختيار نشاط — ${activity}`,
      meta: {
        activityHelp: true,
        activity,
        locale: locale || "ar",
        path: "/packages#activities",
      },
    });

    const ownerId = await getDefaultOwnerId();
    if (ownerId) {
      await createTask({
        title: `رد — مساعدة اختيار نشاط (${activity})`,
        dueAt: new Date(Date.now() + 60 * 60 * 1000),
        leadId: lead.id,
        assignedToUserId: ownerId,
        createdByUserId: ownerId,
        priority: "HIGH",
      });
    }

    await queueWarmSiteLeadOutreach(lead.id).catch((error) =>
      console.error("[api/activity-help] warm WA failed", error),
    );

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[api/activity-help]", error);
    return NextResponse.json(
      { ok: false, error: "Could not submit — try again" },
      { status: 500 },
    );
  }
}
