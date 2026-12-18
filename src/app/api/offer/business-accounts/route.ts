import { NextResponse } from "next/server";
import { looksLikeCheckoutSpamName } from "@/lib/checkout-spam";
import { requireRecaptcha } from "@/server/security/recaptcha";
import { z } from "zod";
import { APP_RATE, clientIpKey,
  clientIpForLimit, rateLimit } from "@/server/security/rate-limit";
import { createLead, createTask, getDefaultOwnerId } from "@/server/services/leads";
import { queueWarmSiteLeadOutreach } from "@/server/services/whatsapp-lead-pipeline";

const PACKAGES = new Set(["uk-founder", "uk-business", "uk-premium"]);

const schema = z.object({
  name: z.string().trim().min(2).max(255),
  phone: z.string().trim().min(8).max(32),
  packageSlug: z.string().trim(),
  locale: z.enum(["ar", "en"]).optional(),
  companyWebsite: z.string().max(200).optional(),
});

const PACKAGE_LABEL: Record<string, string> = {
  "uk-founder": "المؤسس",
  "uk-business": "Complete",
  "uk-premium": "بريميوم",
};

export async function POST(request: Request) {
  const limited = rateLimit(
    `offer-business-accounts-ip:${await clientIpForLimit()}`,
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
  if (!parsed.success || !PACKAGES.has(parsed.data.packageSlug)) {
    return NextResponse.json({ ok: false, error: "Invalid payload" }, { status: 400 });
  }

  if (parsed.data.companyWebsite) {
    return NextResponse.json({ ok: true });
  }


  const captcha = await requireRecaptcha((raw as { recaptchaToken?: unknown } | null)?.recaptchaToken, {
    action: "business_accounts_offer",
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

  const label = PACKAGE_LABEL[parsed.data.packageSlug] || parsed.data.packageSlug;

  try {
    const lead = await createLead({
      name: parsed.data.name,
      phone: parsed.data.phone,
      source: "CONTACT_FORM",
      sourceDetail: "/offer/business-accounts",
      interestedService: `عرض ثلاثة أسواق — ${label}`,
      meta: {
        packageSlug: parsed.data.packageSlug,
        locale: parsed.data.locale || "ar",
        offer: "uk-uae-us-bank-stripe-paypal",
      },
    });

    const ownerId = await getDefaultOwnerId();
    if (ownerId) {
      await createTask({
        title: `رد خلال ساعة — عرض الحسابات الثلاثة (${label})`,
        dueAt: new Date(Date.now() + 60 * 60 * 1000),
        leadId: lead.id,
        assignedToUserId: ownerId,
        createdByUserId: ownerId,
        priority: "HIGH",
      });
    }

    await queueWarmSiteLeadOutreach(lead.id).catch((error) =>
      console.error("[api/offer/business-accounts] warm WA failed", error),
    );

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[api/offer/business-accounts]", error);
    return NextResponse.json(
      { ok: false, error: "Could not submit" },
      { status: 500 },
    );
  }
}
