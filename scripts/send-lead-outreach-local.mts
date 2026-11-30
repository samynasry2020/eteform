#!/usr/bin/env npx tsx
/**
 * Lead outreach via local Postfix only (mail.eteform.com / 127.0.0.1:25).
 * Do NOT use Zoho API / Composio Zoho for this path.
 *
 * Usage:
 *   npx tsx scripts/send-lead-outreach-local.mts --dry-run
 *   npx tsx scripts/send-lead-outreach-local.mts
 */
import nodemailer from "nodemailer";

type LeadMail = {
  to: string;
  subject: string;
  text: string;
};

const FROM = process.env.EMAIL_FROM?.trim() || "Eteform <start@eteform.com>";
const REPLY_TO = "start@eteform.com";
/** Always BCC/CC ops inbox on every lead send. */
const CC = "start@eteform.com";

/** Formal partnership / founder templates — edit list before live send. */
const MAILS: LeadMail[] = [
  {
    to: "sahil@exotiqa.ae",
    subject: "UK Ltd formation for Exotiqa — scope and fees (ACSP)",
    text: `Dear Sahil,

Eteform.com Ltd (Companies House 09613257) is a registered ACSP. We incorporate UK limited companies for non-resident ecommerce founders in Dubai.

If Exotiqa (or a brand you operate) needs a UK Ltd for international payments, Amazon UK, or supplier contracts:

• ACSP-led incorporation (IN01)
• Service fee from £450; Companies House fee £100 — billed and disclosed separately
• Registered office available when required
• Typical filing window: 24–48 UK business hours after a complete file (timeline, not a guaranteed outcome)

We do not guarantee bank accounts, Stripe approval, or visa results.

Reply with your preferred company name direction and number of shareholders, and I will return a short filing checklist and quote.

Kind regards,
Samy Abdelmalak
Eteform.com Ltd | ACSP | CH 09613257
start@eteform.com | https://eteform.com/packages`,
  },
  {
    to: "miqbal@dotcommerce.co",
    subject: "Referral partnership — UK Ltd for Dot Commerce clients | Eteform ACSP",
    text: `Dear Mudassar,

Eteform.com Ltd (Companies House 09613257) is a registered ACSP. We form UK Ltd companies for non-resident ecommerce brands.

For Dot Commerce clients who need a UK entity after store build (Stripe, Amazon UK, or supplier contracts), we can operate as your named formation partner:

• ACSP incorporation
• From £450 service + £100 Companies House fee (separate)
• Registered office options
• Typical 24–48 UK business hours after complete documents

Excluded: bank / Stripe / visa guarantees.

Reply “pack” for a one-page referral brief (fees, document checklist, client introduction wording).

Kind regards,
Samy Abdelmalak
Eteform.com Ltd | start@eteform.com
https://eteform.com/packages`,
  },
  {
    to: "moiz@expandabley.com",
    subject: "Referral partnership — UK Ltd for Expandabley ecommerce clients | Eteform ACSP",
    text: `Dear Moiz,

Eteform.com Ltd (CH 09613257) is a registered ACSP incorporating UK Ltd companies for non-residents.

When Expandabley clients need a UK entity for payments infrastructure or marketplace expansion, we provide a defined handoff:

• ACSP-led filing
• From £450 + £100 Companies House fee (separate)
• Registered office options
• Typical filing 24–48 UK business hours after a complete file

No bank, Stripe, or visa guarantees.

Reply “pack” for the one-page partner brief.

Kind regards,
Samy Abdelmalak
Eteform.com Ltd | start@eteform.com`,
  },
  {
    to: "shafraz@adzyn.com",
    subject: "Partner brief — UK Ltd referrals for ADZYN clients | Eteform ACSP",
    text: `Dear Shafraz,

Eteform.com Ltd (Companies House 09613257) — registered ACSP.

Offer for ADZYN: structured referral for clients who need a UK Ltd after digital delivery.

Deliverables: ACSP incorporation; from £450 + £100 CH fee separate; registered office options; typical 24–48 UK business hours after complete documents.
Limits: no guaranteed banking, Stripe, or visas.

Reply “pack” for the one-page referral brief.

Kind regards,
Samy Abdelmalak
Eteform.com Ltd | start@eteform.com`,
  },
  {
    to: "mukta@misspalettable.com",
    subject: "UK Ltd for MissPalettable — scope and fees (ACSP)",
    text: `Dear Mukta,

Eteform.com Ltd (Companies House 09613257) is a registered ACSP.

If MissPalettable needs a UK limited company for international payments or supplier contracts:

• UK Ltd incorporation via ACSP
• Service from £450 + Companies House £100 (separate)
• Registered office available
• Typical filing 24–48 UK business hours after complete documents

We do not guarantee Stripe, banking, or immigration outcomes.

If relevant, reply with preferred company name direction and shareholder count for a short checklist and quote.

Kind regards,
Samy Abdelmalak
Eteform.com Ltd | start@eteform.com
https://eteform.com/packages`,
  },
  {
    to: "reem@thewallpaperkids.com",
    subject: "UK Ltd for The Wallpaper Kids — scope and fees (ACSP)",
    text: `Dear Reem,

Eteform.com Ltd (Companies House 09613257) is a registered ACSP forming UK Ltd companies for non-resident founders.

If The Wallpaper Kids needs a UK entity for international sales or suppliers:

• ACSP incorporation
• From £450 service + £100 Companies House fee (separate)
• Registered office options
• Typical 24–48 UK business hours after complete file

No bank / Stripe / visa guarantees.

Reply with name preference and shareholder count for a filing checklist and quote.

Kind regards,
Samy Abdelmalak
Eteform.com Ltd | start@eteform.com`,
  },
  {
    to: "omar.aboelsoud@shopbelong.com",
    subject: "تأسيس Ltd بريطانية — نطاق ورسوم واضحة (Eteform ACSP)",
    text: `الأستاذ عمر،

شركة Eteform.com Ltd (رقم Companies House: 09613257) وكيل ACSP مسجّل.

إذا احتجتَ شركة Ltd في بريطانيا لـ belong (مدفوعات دولية أو عقود توريد):

• تأسيس عبر مسار ACSP / IN01
• رسوم خدمة من £450 + رسوم Companies House £100 منفصلة ومعلنة مسبقاً
• مكتب مسجّل عند الحاجة
• نافذة تقديم معتادة 24–48 ساعة عمل بريطانية بعد اكتمال الملف (ليست ضماناً للنتيجة)

لا نضمن حساباً بنكياً ولا موافقة Stripe ولا تأشيرة.

إن رغبت، أرسل اسم الشركة المقترح وعدد المساهمين لنرسل قائمة مستندات وعرض سعر مختصر.

مع التقدير،
سامي عبد الملاك
Eteform.com Ltd | start@eteform.com
https://eteform.com/packages`,
  },
];

async function main() {
  const dry = process.argv.includes("--dry-run");
  const transporter = nodemailer.createTransport({
    host: process.env.LEAD_SMTP_HOST?.trim() || "127.0.0.1",
    port: Number(process.env.LEAD_SMTP_PORT) || 25,
    secure: false,
    ignoreTLS: true,
    disableFileAccess: true,
    disableUrlAccess: true,
  });

  console.log(
    JSON.stringify(
      {
        mode: dry ? "dry-run" : "live",
        from: FROM,
        cc: CC,
        via: "local-postfix",
        count: MAILS.length,
      },
      null,
      2,
    ),
  );

  for (const mail of MAILS) {
    if (dry) {
      console.log(JSON.stringify({ wouldSend: mail.to, subject: mail.subject }));
      continue;
    }
    const info = await transporter.sendMail({
      from: FROM,
      replyTo: REPLY_TO,
      to: mail.to,
      cc: CC,
      subject: mail.subject,
      text: mail.text,
    });
    console.log(
      JSON.stringify({
        ok: true,
        to: mail.to,
        cc: CC,
        messageId: info.messageId,
        response: info.response,
        accepted: info.accepted,
        rejected: info.rejected,
      }),
    );
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
