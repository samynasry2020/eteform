import { NextResponse } from "next/server";

import { escapeHtml } from "@/lib/html-helpers";
import { siteConfig } from "@/lib/site";
import { uzbekistanInquirySchema } from "@/lib/validation/uzbekistan-inquiry";

import { APP_RATE, clientIpKey, rateLimit } from "@/server/security/rate-limit";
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

function leadTag(input: {
  packageInterest?: string;
  interestItVisa?: string;
}): string {
  if (
    input.packageInterest === "founder-it-visa" ||
    input.interestItVisa === "yes"
  ) {
    return "Uzbekistan IT Visa";
  }
  if (input.packageInterest === "family-relocation") {
    return "Uzbekistan Business Setup";
  }
  return "Uzbekistan Business Setup";
}

export async function POST(request: Request) {
  const limited = rateLimit(
    await clientIpKey("uzbekistan-inquiry"),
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

  const parsed = uzbekistanInquirySchema.safeParse(rawBody);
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

  const tag = leadTag(body);
  const interestedService = `${tag}${
    body.packageInterest && body.packageInterest !== "unsure"
      ? ` · ${body.packageInterest}`
      : ""
  }`;

  try {
    const lead = await createLead({
      name: body.name,
      phone: body.phone,
      email: body.email,
      country: "OTHER",
      source: "CONTACT_FORM",
      sourceDetail: "/uzbekistan-company-formation",
      interestedService,
      meta: {
        tag,
        nationality: body.nationality,
        residenceCountry: body.residenceCountry,
        businessActivity: body.businessActivity,
        existingCompany: body.existingCompany || null,
        foundersCount: body.foundersCount || null,
        employeesExpected: body.employeesExpected || null,
        interestItVisa: body.interestItVisa,
        interestFamily: body.interestFamily,
        expectedBudget: body.expectedBudget || null,
        packageInterest: body.packageInterest,
        additionalRequirements: body.additionalRequirements || null,
        locale: body.locale || null,
        consent: true,
      },
    });

    const ownerId = await getDefaultOwnerId();
    if (ownerId) {
      await createTask({
        title: `Uzbekistan lead — ${tag}`,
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
      subject: `[Uzbekistan] ${tag} · ${body.name}`,
      title: "New Uzbekistan eligibility inquiry",
      htmlBody: `
        <p style="line-height:1.7;color:#9CA3AF;">
          New Uzbekistan form submission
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
          ${row("Existing company", body.existingCompany || "—")}
          ${row("Founders", body.foundersCount || "—")}
          ${row("Expected employees", body.employeesExpected || "—")}
          ${row("IT Visa interest", body.interestItVisa || "—")}
          ${row("Family relocation", body.interestFamily || "—")}
          ${row("Budget", body.expectedBudget || "—")}
          ${row("Package", body.packageInterest || "—")}
          ${row("Locale", body.locale || "—")}
          ${row("Lead ID", lead.id)}
        </table>
        <p style="margin:0 0 8px;color:#9CA3AF;font-weight:700;">Additional requirements</p>
        <div style="padding:14px 16px;border-radius:12px;border:1px solid #2A3548;background:#111827;color:#E5E7EB;white-space:pre-wrap;line-height:1.7;">
${escapeHtml(body.additionalRequirements || "(none)")}
        </div>
      `,
    });

    if (!emailResult.ok && !("skipped" in emailResult && emailResult.skipped)) {
      console.error("[api/uzbekistan-inquiry] inbox email failed", emailResult);
    }

    await queueWarmSiteLeadOutreach(lead.id).catch((error) =>
      console.error("[api/uzbekistan-inquiry] warm WA outreach queue failed", error),
    );

    return NextResponse.json({ ok: true, tag });
  } catch (error) {
    console.error("[api/uzbekistan-inquiry]", error);
    return NextResponse.json(
      { ok: false, error: "Could not submit — try again" },
      { status: 500 },
    );
  }
}
