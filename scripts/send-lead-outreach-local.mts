#!/usr/bin/env npx tsx
/**
 * Direct customer acquisition via local Postfix (127.0.0.1:25).
 * Do NOT use Zoho. Always CC start@eteform.com.
 * Human approval required before live send (--dry-run first).
 *
 * Campaign: DIRECT customers only (not referral/reseller/agency partnership).
 * See .cursor/rules/eteform-direct-customer-acquisition.mdc
 *
 * Lead list (PII) lives OUTSIDE git:
 *   storage/lead-outreach/mails.local.json   (gitignored via storage/)
 *   or LEAD_OUTREACH_FILE=/absolute/path.json
 *
 * Example shape: scripts/lead-outreach.mails.example.json
 *
 * Usage:
 *   npx tsx scripts/send-lead-outreach-local.mts --dry-run
 *   npx tsx scripts/send-lead-outreach-local.mts
 */
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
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

const DEFAULT_MAILS_PATH = resolve(
  process.cwd(),
  "storage/lead-outreach/mails.local.json",
);

function loadMails(): LeadMail[] {
  const path = process.env.LEAD_OUTREACH_FILE?.trim() || DEFAULT_MAILS_PATH;
  if (!existsSync(path)) {
    throw new Error(
      `Lead list not found: ${path}\n` +
        `Copy scripts/lead-outreach.mails.example.json to storage/lead-outreach/mails.local.json ` +
        `(gitignored) and fill real recipients. Do not commit prospect emails.`,
    );
  }
  const raw = JSON.parse(readFileSync(path, "utf8")) as {
    mails?: LeadMail[];
  };
  const list = Array.isArray(raw.mails) ? raw.mails : [];
  if (list.length === 0) {
    throw new Error(`No mails[] entries in ${path}`);
  }
  return list.map((m) => {
    if (!m?.to?.includes("@") || !m.subject?.trim() || !m.text?.trim()) {
      throw new Error(`Invalid mail entry in ${path}`);
    }
    return {
      to: m.to.trim(),
      subject: m.subject.trim(),
      text: m.text.replaceAll("{{SIG}}", SIG).trim(),
    };
  });
}

async function main() {
  const dry = process.argv.includes("--dry-run");
  const mails = loadMails();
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
        count: mails.length,
        note: dry
          ? "Human approval required before live send"
          : "LIVE send — ensure owner approved these drafts",
      },
      null,
      2,
    ),
  );

  for (const mail of mails) {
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
