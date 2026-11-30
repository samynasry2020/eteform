#!/usr/bin/env npx tsx
/**
 * Direct customer acquisition via local Postfix (127.0.0.1:25).
 * Do NOT use Zoho. Always CC start@eteform.com.
 * Human approval required before live send (--dry-run first).
 *
 * Campaign: DIRECT customers only (not referral/reseller/agency partnership).
 * See .cursor/rules/eteform-direct-customer-acquisition.mdc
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
const CC = "start@eteform.com";

const SIG = `Samy Abdelmalak
ETEFORM
start@eteform.com
https://eteform.com

ETEFORM.COM LTD
167-169 Great Portland Street, 5th Floor, London, England, W1W 5PF
If this is not relevant, reply “unsubscribe” and we will not contact you again.`;

/**
 * Ordered by priority + buying-intent score (not title match).
 * ≥80 prioritize · 65–79 manual review · <65 hold (not in send list).
 * belong (Omar) held: local-heavy Egypt furniture, score 62.
 */
const MAILS: LeadMail[] = [
  // 88 — P1 ecommerce external markets
  {
    to: "vaibhav.singh@luxuryforyou.com",
    subject: "Luxury For You — UK corporate structure",
    text: `Dear Vaibhav,

Luxury For You’s members-only access to designer fashion — born in Dubai with global shipping — looks like a brand built for international customers from day one.

ETEFORM supports founders who want a UK company as part of that international footprint: a clean corporate base for overseas trading and contracts.

Is that something you have explored for Luxury For You?

${SIG}`,
  },
  // 84 — P1 ecommerce external markets
  {
    to: "reem@thewallpaperkids.com",
    subject: "The Wallpaper Kids — international structure",
    text: `Dear Reem,

The Wallpaper Kids’ sensory-informed designs for children’s spaces — created in Dubai and delivered internationally — caught my attention.

ETEFORM helps founders in a similar position set up a UK company when overseas customers or suppliers make that structure useful.

Is a UK company something you have thought about for the brand, or would you rather leave it for later?

${SIG}`,
  },
  // 80 — P1 ecommerce international positioning
  {
    to: "sahil@exotiqa.ae",
    subject: "Exotiqa — UK company for international growth?",
    text: `Dear Sahil,

I noticed Exotiqa’s designer eyewear — designed in Dubai with a clear international feel — and wanted to reach out briefly.

ETEFORM helps ecommerce founders set up a UK company when they are expanding suppliers, contracts, or markets abroad. It is a practical corporate step, not a long product pitch.

If that is something you have considered for Exotiqa, would a short call this week or next be useful?

${SIG}`,
  },
  // 76 — P1 ecommerce + sourcing (manual review band OK)
  {
    to: "nihal@bhealth.shop",
    subject: "B. Health Shop — UK company for international ops?",
    text: `Dear Nihal,

B. Health Shop’s focus on practitioner-grade supplements in the UAE stood out — particularly the clinician-trusted, clean-label positioning.

As health ecommerce brands expand sourcing or markets, some founders use a UK company for a clearer international structure. ETEFORM helps with that formation step for non-UK residents.

Would a short call be helpful, or is a UK entity not relevant for you at the moment?

${SIG}`,
  },
  // 72 — P1 UAE-heavy ecommerce (manual review)
  {
    to: "mukta@misspalettable.com",
    subject: "MissPalettable — UK company question",
    text: `Dear Mukta,

MissPalettable’s conscious beauty curation in the UAE stood out — especially the focus on carefully chosen skincare and cosmetics.

As brands like yours grow, some founders look at a UK company to support international suppliers or shipping more cleanly. ETEFORM handles that formation step remotely for non-UK residents.

Have you considered a UK entity for MissPalettable, or is that not on the radar yet?

${SIG}`,
  },
  // 68 — local UAE shipping stronger than export (manual review)
  {
    to: "mansi@thesleepchapter.com",
    subject: "The Sleep Chapter — UK company for growth?",
    text: `Dear Mansi,

The Sleep Chapter’s weighted blankets — focused on better sleep and deep-pressure comfort, with UAE shipping — stood out as a clear consumer brand.

ETEFORM helps ecommerce founders set up a UK company when international suppliers or markets become part of the next stage.

Would a brief conversation about that be useful for The Sleep Chapter, or is it not a priority right now?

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
        campaign: "direct-customer-acquisition",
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
