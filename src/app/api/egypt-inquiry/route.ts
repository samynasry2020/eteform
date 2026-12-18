import { NextResponse } from "next/server";
import { isDisposableEmail } from "@/lib/disposable-email";
import { looksLikeCheckoutSpamName } from "@/lib/checkout-spam";
import { requireRecaptcha } from "@/server/security/recaptcha";

import { escapeHtml } from "@/lib/html-helpers";
import { siteConfig } from "@/lib/site";
import { egyptInquirySchema } from "@/lib/validation/egypt-inquiry";

import { APP_RATE, clientIpKey,
  clientIpForLimit, rateLimit } from "@/server/security/rate-limit";
import { sendTransactionalEmail } from "@/server/services/email";
import { createLead, createTask, getDefaultOwnerId } from "@/server/services/leads";
import { queueWarmSiteLeadOutreach } from "@/server/services/whatsapp-lead-pipeline";

const CONTACT_INBOX = siteConfig.contactEmail || "start@eteform.com";

function row(label: string, value: string) {
  return `
    <tr>
      <td style="padding:8px 0;color:#9CA3AF;vertical-align:top;width:36%;">${escapeHtml(label)}</td>
      <td style="padding:8px 0;color:#E8D49A;white-space:pre-wrap;">${escapeHtml(value)}</td>
    </tr>`;
}

function leadTag(companyType: string): string {
  switch (companyType) {
    case "sole":
      return "Egypt Sole Proprietorship";
    case "one-person":
      return "Egypt One-Person Company";
    case "llc":
      return "Egypt LLC";
    case "general-partnership":
      return "Egypt General Partnership";
    case "limited-partnership":
      return "Egypt Limited Partnership";
    case "joint-stock":
      return "Egypt Joint-Stock";
    default:
      return "Egypt Formation Consultation";
  }
}

export async function POST(request: Request) {
  const limited = rateLimit(
    `egypt-inquiry-ip:${await clientIpForLimit()}`,
    APP_RATE.contactForm,
  );
  if (!limited.ok) {
    return NextResponse.json(
      { ok: false, error: "Too many requests" },
      { status: 429, headers: { "Retry-After": String(limited.retryAfterSec) } },
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid payload" }, { status: 400 });
  }

  const parsed = egyptInquirySchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Invalid inquiry payload" },
      { status: 400 },
    );
  }
  const body = parsed.data;

  if (body.companyWebsite) {
    return NextResponse.json({ ok: true });
  }


  const captcha = await requireRecaptcha((rawBody as { recaptchaToken?: unknown } | null)?.recaptchaToken, {
    action: "egypt_inquiry",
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

  const tag = leadTag(body.companyType);
  const interestedService = `${tag} · ${body.companyType}`;

  try {
    const lead = await createLead({
      name: body.name,
      phone: body.phone,
      email: body.email,
      country: "EG",
      source: "CONTACT_FORM",
      sourceDetail: "/egypt-company-formation",
      interestedService,
      meta: {
        tag,
        nationality: body.nationality,
        residenceCountry: body.residenceCountry,
        businessActivity: body.businessActivity,
        foundersCount: body.foundersCount,
        companyType: body.companyType,
        projectNotes: body.projectNotes || null,
        locale: body.locale || null,
        consent: true,
      },
    });

    const ownerId = await getDefaultOwnerId();
    if (ownerId) {
      await createTask({
        title: `Egypt lead — ${tag}`,
        dueAt: new Date(Date.now() + 60 * 60 * 1000),
        leadId: lead.id,
        assignedToUserId: ownerId,
        createdByUserId: ownerId,
        priority: "HIGH",
      });
    }

    const adminUrl = `${siteConfig.url}/admin/leads/${lead.id}`;
    const emailResult = await sendTransactionalEmail({
      to: CONTACT_INBOX,
      force: true,
      locale: "en",
      replyTo: body.email,
      subject: `[Egypt] ${tag} · ${body.name}`,
      title: "New Egypt company formation inquiry",
      htmlBody: `
        <p style="line-height:1.7;color:#9CA3AF;">
          New Egypt formation form submission
          (<a href="${escapeHtml(adminUrl)}" style="color:#C9A84C;">open lead</a>).
        </p>
        <table role="presentation" style="width:100%;border-collapse:collapse;margin:16px 0;">
          ${row("Tag", tag)}
          ${row("Name", body.name)}
          ${row("Email", body.email)}
          ${row("WhatsApp", body.phone)}
          ${row("Nationality", body.nationality)}
          ${row("Residence", body.residenceCountry)}
          ${row("Activity", body.businessActivity)}
          ${row("Founders", body.foundersCount)}
          ${row("Company type", body.companyType)}
          ${row("Locale", body.locale || "—")}
          ${row("Lead ID", lead.id)}
        </table>
        <p style="margin:0 0 8px;color:#9CA3AF;font-weight:700;">Project notes</p>
        <div style="padding:14px 16px;border-radius:12px;border:1px solid #2A3548;background:#111827;color:#E5E7EB;white-space:pre-wrap;line-height:1.7;">
${escapeHtml(body.projectNotes || "(none)")}
        </div>
      `,
    });

    if (!emailResult.ok && !("skipped" in emailResult && emailResult.skipped)) {
      console.error("[api/egypt-inquiry] inbox email failed", emailResult);
    }

    await queueWarmSiteLeadOutreach(lead.id).catch((error) =>
      console.error("[api/egypt-inquiry] warm WA outreach queue failed", error),
    );

    return NextResponse.json({ ok: true, tag });
  } catch (error) {
    console.error("[api/egypt-inquiry]", error);
    return NextResponse.json(
      { ok: false, error: "Could not submit — try again" },
      { status: 500 },
    );
  }
}
