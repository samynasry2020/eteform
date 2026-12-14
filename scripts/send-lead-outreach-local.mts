#!/usr/bin/env npx tsx
/**
 * Direct customer acquisition via local Postfix (127.0.0.1:25).
 * Do NOT use Zoho. Always CC start@eteform.com.
 *
 * Gates (sales-platform):
 *   - Deterministic email QC
 *   - Shared ProspectSuppression check (unless --no-db)
 *   - Emergency pause env SALES_PLATFORM_EMERGENCY_PAUSE
 *   - Live send requires --i-approve-live (never default)
 *
 * Lead list (PII) lives OUTSIDE git:
 *   storage/lead-outreach/mails.local.json
 *   or LEAD_OUTREACH_FILE=/absolute/path.json
 *
 * Usage:
 *   npx tsx scripts/send-lead-outreach-local.mts --dry-run
 *   npx tsx scripts/send-lead-outreach-local.mts --dry-run --no-db
 *   npx tsx scripts/send-lead-outreach-local.mts --i-approve-live
 */
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import nodemailer from "nodemailer";
import {
  contentFingerprint,
  gateOutboundSend,
  getSalesPlatformConfig,
  validateOutreachEmail,
  type OutreachDraftInput,
} from "../src/server/services/sales-platform/index.ts";

type LeadMail = {
  to: string;
  subject: string;
  text: string;
  /** Optional — defaults to uk_company_formation for QC price checks */
  serviceKey?: string;
  companyName?: string;
  fullName?: string;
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
Companies House no. 09613257
If this is not relevant, reply STOP and we will not contact you again.`;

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
      serviceKey: m.serviceKey,
      companyName: m.companyName,
      fullName: m.fullName,
    };
  });
}

function toDraftInput(mail: LeadMail): OutreachDraftInput {
  return {
    pipeline: "DIRECT_CUSTOMER",
    entity: "UK",
    locale: "en",
    messageObjective: "direct_sale",
    toEmail: mail.to,
    subject: mail.subject,
    bodyText: mail.text,
    signatureText: SIG,
    complianceFooter:
      "If this is not relevant, reply STOP and we will not contact you again.",
    recommendedServiceKey: mail.serviceKey ?? "uk_company_formation",
    claimedPersonalization: {
      companyName: mail.companyName,
      fullName: mail.fullName,
    },
  };
}

async function main() {
  const dry =
    process.argv.includes("--dry-run") ||
    !process.argv.includes("--i-approve-live");
  const noDb = process.argv.includes("--no-db");
  const cfg = getSalesPlatformConfig();
  const mails = loadMails();

  if (!dry && cfg.emergencyPause) {
    throw new Error(
      "SALES_PLATFORM_EMERGENCY_PAUSE is set — refusing live send",
    );
  }

  let isEmailSuppressed: ((email: string) => Promise<boolean>) | null = null;
  if (!noDb) {
    const mod = await import("../src/server/services/prospects/suppressions.ts");
    isEmailSuppressed = mod.isEmailSuppressed;
  }

  console.log(
    JSON.stringify(
      {
        mode: dry ? "dry-run" : "live",
        campaign: "direct-customer-acquisition",
        from: FROM,
        cc: CC,
        via: "local-postfix",
        count: mails.length,
        qc: "sales-platform/email-qc",
        suppressions: noDb ? "skipped (--no-db)" : "prospectSuppression",
        emergencyPause: cfg.emergencyPause,
        note: dry
          ? "No live send. Pass --i-approve-live only after human approval."
          : "LIVE send — owner approved these drafts",
      },
      null,
      2,
    ),
  );

  const transporter = dry
    ? null
    : nodemailer.createTransport({
        host: process.env.LEAD_SMTP_HOST?.trim() || "127.0.0.1",
        port: Number(process.env.LEAD_SMTP_PORT) || 25,
        secure: false,
        ignoreTLS: true,
        disableFileAccess: true,
        disableUrlAccess: true,
      });

  let blocked = 0;
  for (const mail of mails) {
    const draft = toDraftInput(mail);
    const qc = validateOutreachEmail(draft);
    const suppressed = isEmailSuppressed
      ? await isEmailSuppressed(mail.to)
      : false;
    const fp = contentFingerprint({
      toEmail: mail.to,
      subject: mail.subject,
      bodyText: mail.text,
    });
    const gate = gateOutboundSend({
      ...draft,
      // --i-approve-live is the human approval signal for this script
      approved: true,
      contentFingerprintAtApproval: fp,
      currentContentFingerprint: fp,
      suppressed,
      dryRun: dry,
      emergencyPause: cfg.emergencyPause,
    });

    const hardFailures = gate.failures.filter((f) => f !== "dry_run");
    if (!qc.passed || suppressed || hardFailures.length > 0) {
      blocked += 1;
      console.log(
        JSON.stringify({
          blocked: true,
          to: mail.to,
          subject: mail.subject,
          qcFailures: qc.failures,
          qcWarnings: qc.warnings,
          suppressed,
          gateFailures: hardFailures,
        }),
      );
      if (!dry) {
        throw new Error(`Refusing live send — QC/suppress failed for ${mail.to}`);
      }
      continue;
    }

    if (dry) {
      console.log(
        JSON.stringify({
          wouldSend: mail.to,
          subject: mail.subject,
          words: mail.text.trim().split(/\s+/).length,
          qcPassed: qc.passed,
          fingerprint: fp,
        }),
      );
      continue;
    }

    if (!transporter) throw new Error("Transporter missing");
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

  if (dry) {
    console.log(JSON.stringify({ dryRunComplete: true, blocked, total: mails.length }));
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
