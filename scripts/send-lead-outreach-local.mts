#!/usr/bin/env npx tsx
/**
 * Lead outreach via local Postfix only (mail.eteform.com / 127.0.0.1:25).
 * Do NOT use Zoho API / Composio Zoho for this path.
 *
 * Always CC start@eteform.com.
 * Human approval required before live send (use --dry-run first).
 * Follow .cursor/rules/eteform-b2b-cold-email.mdc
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
/** Always CC ops inbox on every lead send. */
const CC = "start@eteform.com";

const SIG = `Samy Abdelmalak
ETEFORM.COM LTD
start@eteform.com
https://eteform.com`;

/**
 * Personalized drafts only — replace/extend after research + owner approval.
 * No prices, CRNs, or keyword CTAs in first-touch cold email.
 */
const MAILS: LeadMail[] = [
  {
    to: "sahil@exotiqa.ae",
    subject: "Exotiqa and a UK company — quick thought",
    text: `Dear Sahil,

I came across Exotiqa’s designer eyewear — designed in Dubai with a clear international positioning — and wanted to reach out briefly.

ETEFORM supports ecommerce founders who are expanding beyond their home market and need a UK company as part of that step: cleaner supplier contracts, overseas trading setup, and a more structured international footprint.

If that is on your radar for Exotiqa, I would be glad to compare notes on what usually makes sense at your stage — no hard sell, just a practical conversation.

Would you be open to a short call this week or next?

${SIG}`,
  },
  {
    to: "miqbal@dotcommerce.co",
    subject: "Referral idea for Dot Commerce clients expanding internationally",
    text: `Dear Mudassar,

Dot Commerce’s work building high-performance stores on Shopify, Adobe Commerce, and BigCommerce for scaling brands stood out — particularly the focus on conversion and long-term platform growth.

When those clients later need a UK company for cross-border trading, ETEFORM can take that handoff cleanly: formation and ongoing corporate administration, so your team stays focused on commerce engineering.

If referrals of that kind would add value for your clients, I would welcome a short conversation about how a simple partner introduction could work.

Would a 15-minute call be useful?

${SIG}`,
  },
  {
    to: "moiz@expandabley.com",
    subject: "Partner handoff for Expandabley ecommerce clients",
    text: `Dear Moiz,

I work with ecommerce agencies in the UAE whose clients eventually need a UK company as they sell or contract internationally.

ETEFORM handles that corporate side — formation and practical administration — so agencies like Expandabley can stay focused on growth work and still offer a reliable next step when the question comes up.

If that kind of referral handoff would be useful for your clients, I would be glad to explore it briefly.

Are you open to a short intro call?

${SIG}`,
  },
  {
    to: "shafraz@adzyn.com",
    subject: "ADZYN clients who need a UK company — partnership angle",
    text: `Dear Shafraz,

ADZYN’s ecommerce and growth work in Dubai caught my attention — especially supporting brands that are building a serious online presence.

Occasionally those brands need a UK company as they expand suppliers, contracts, or markets. ETEFORM can support that step as a quiet referral partner, without pulling your team into corporate admin.

If that would strengthen what you can offer selected clients, I would be happy to discuss a light-touch introduction process.

Would it make sense to connect for 15 minutes?

${SIG}`,
  },
  {
    to: "mukta@misspalettable.com",
    subject: "MissPalettable — UK company for international growth?",
    text: `Dear Mukta,

MissPalettable’s conscious beauty curation in the UAE is a clear niche, and brands at that stage often start weighing international suppliers and shipping more carefully.

ETEFORM helps founders set up a UK company when that expansion path becomes real — practical corporate structure without turning the conversation into a product pitch.

If a UK entity is something you have considered for MissPalettable, I would be glad to share how founders in similar positions usually approach it.

Would a brief call be helpful?

${SIG}`,
  },
  {
    to: "reem@thewallpaperkids.com",
    subject: "The Wallpaper Kids — international structure conversation",
    text: `Dear Reem,

The Wallpaper Kids’ sensory-informed designs for children’s spaces — created in Dubai and delivered internationally — stood out as a brand already operating across borders.

As that footprint grows, some founders look at a UK company to support overseas customers, suppliers, or contracts more cleanly. ETEFORM helps with that corporate step in a straightforward way.

If that is relevant for where you are taking the brand, I would welcome a short conversation.

Would you be open to connecting?

${SIG}`,
  },
  {
    to: "omar.aboelsoud@shopbelong.com",
    subject: "belong والتوسّع الدولي — فكرة مختصرة",
    text: `الأستاذ عمر،

اطلعت على مشروع belong في الأثاث والديكور المنزلي، ولاحظت أنكم تعملون على نطاق واسع يشمل فئات متعددة وبرامج للتجار.

عند التوسّع أو التعامل مع موردين ومدفوعات خارج السوق المحلي، يحتاج كثير من المؤسسين إلى هيكل شركة بريطانية بسيط وواضح. ETEFORM تقدّم هذا الجانب بشكل عملي دون تعقيد غير ضروري.

إذا كان الموضوع على راداركم لـ belong، يسعدني أن نناقشه باختصار ونرى إن كان مناسباً لمرحلتكم الحالية.

هل يناسبك مكالمة قصيرة خلال الأيام القادمة؟

${SIG}`,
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
        note: dry
          ? "Human approval required before live send"
          : "LIVE send — ensure owner approved these drafts",
      },
      null,
      2,
    ),
  );

  for (const mail of MAILS) {
    if (dry) {
      console.log(
        JSON.stringify({
          wouldSend: mail.to,
          subject: mail.subject,
          words: mail.text.trim().split(/\s+/).length,
        }),
      );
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
