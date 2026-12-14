import { timingSafeEqual } from "crypto";

import { NextRequest, NextResponse } from "next/server";

import {
  runComplianceDeadlineReminders,
  runInvoiceFollowUpSweep,
  runSlaBreachTaskSweep,
} from "@/server/services/automations";
import { runOverdueInvoiceSweep } from "@/server/services/dunning";
import { recordHeartbeat } from "@/server/services/heartbeat";
import { runNewLeadEscalationSweep, runAbandonedOrderLeadSweep } from "@/server/services/leads";
import { sendDailyDigests } from "@/server/services/notifications";
import {
  runRenewalSweep,
  runRenewal30DayReminders,
} from "@/server/services/subscriptions";
import {
  runPhoneOverdueSuspendSweep,
  runPhoneProvisionSync,
  runPhoneRenewalSweep,
} from "@/server/services/phone-numbers";
import { sendTenancyExpiryReminders } from "@/server/services/tenancy-agreement";
import { runPartnerBillingSweep } from "@/server/services/partners/billing";
import { runPartnershipCronSweep } from "@/server/services/partnerships/overview";
import { runCareersReminderSweep } from "@/server/services/careers/reminders";
import { processDueFollowUps } from "@/server/services/sales-platform/follow-ups";

export async function GET(request: NextRequest) {
  return runDailySweep(request);
}

export async function POST(request: NextRequest) {
  return runDailySweep(request);
}

function secretsMatch(a: string, b: string) {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

async function runDailySweep(request: NextRequest) {
  const secret = process.env.CRON_SECRET;
  const provided = request.headers.get("x-cron-secret");
  if (!secret || !provided || !secretsMatch(provided, secret)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const startedAt = Date.now();

  const [
    dunning,
    renewals,
    reminders30,
    phoneRenewals,
    phoneSuspends,
    phoneSync,
    compliance,
    invoiceFollowups,
    leadEscalations,
    abandonedOrders,
    digest,
    slaBreaches,
    tenancyExpiry,
    partners,
    partnerships,
    careers,
  ] = await Promise.all([
    runOverdueInvoiceSweep(),
    runRenewalSweep(),
    runRenewal30DayReminders(),
    runPhoneRenewalSweep().catch((e) => {
      console.error("[cron] phone renewal sweep failed", e);
      return { created: 0 };
    }),
    runPhoneOverdueSuspendSweep().catch((e) => {
      console.error("[cron] phone overdue suspend failed", e);
      return { suspended: 0 };
    }),
    runPhoneProvisionSync().catch((e) => {
      console.error("[cron] phone provision sync failed", e);
      return { matched: 0, retried: 0, routed: 0 };
    }),
    runComplianceDeadlineReminders().catch((e) => {
      console.error("[cron] compliance reminders failed", e);
      return { processed: 0 };
    }),
    runInvoiceFollowUpSweep().catch((e) => {
      console.error("[cron] invoice followup sweep failed", e);
      return { processed: 0 };
    }),
    runNewLeadEscalationSweep().catch((e) => {
      console.error("[cron] lead escalation sweep failed", e);
      return { sent: 0 };
    }),
    runAbandonedOrderLeadSweep().catch((e) => {
      console.error("[cron] abandoned order lead sweep failed", e);
      return { created: 0 };
    }),
    sendDailyDigests().catch((e) => {
      console.error("[cron] daily digest failed", e);
      return { sent: 0 };
    }),
    runSlaBreachTaskSweep().catch((e) => {
      console.error("[cron] sla breach task sweep failed", e);
      return { processed: 0 };
    }),
    sendTenancyExpiryReminders().catch((e) => {
      console.error("[cron] tenancy expiry reminders failed", e);
      return { processed: 0, sent30: 0, sent7: 0 };
    }),
    runPartnerBillingSweep().catch((e) => {
      console.error("[cron] partner billing sweep failed", e);
      return { orgs: 0, monthly: 0, weeklyStatements: 0 };
    }),
    runPartnershipCronSweep().catch((e) => {
      console.error("[cron] partnerships sweep failed", e);
      return { skipped: true, reason: String(e) };
    }),
    runCareersReminderSweep().catch((e) => {
      console.error("[cron] careers reminders (daily) failed", e);
      return {
        docUnsigned: 0,
        passportPending: 0,
        companySign: 0,
        interview24h: 0,
        interview1h: 0,
        startDateMissing: 0,
        passportPurged: 0,
      };
    }),
  ]);

  const salesFollowups = await processDueFollowUps({
    dryRun: false,
    limit: 40,
  }).catch((e) => {
    console.error("[cron] sales-platform followups failed", e);
    return { processed: 0, results: [] as unknown[] };
  });

  const itemsProcessed =
    dunning.flipped +
    dunning.remindersSent +
    renewals.created +
    reminders30.sent +
    phoneRenewals.created +
    phoneSuspends.suspended +
    phoneSync.matched +
    phoneSync.retried +
    phoneSync.routed +
    compliance.processed +
    invoiceFollowups.processed +
    leadEscalations.sent +
    abandonedOrders.created +
    digest.sent +
    slaBreaches.processed +
    tenancyExpiry.processed +
    partners.monthly +
    partners.weeklyStatements +
    salesFollowups.processed +
    (careers.docUnsigned || 0);

  await recordHeartbeat({
    jobName: "cron-daily",
    durationMs: Date.now() - startedAt,
    itemsProcessed,
  }).catch((e) => console.error("[cron] heartbeat record failed", e));

  return NextResponse.json({
    ok: true,
    overdueFlipped: dunning.flipped,
    remindersSent: dunning.remindersSent,
    renewalsCreated: renewals.created,
    renewal30Reminders: reminders30.sent,
    phoneRenewalsCreated: phoneRenewals.created,
    phoneSuspended: phoneSuspends.suspended,
    phoneProvisionMatched: phoneSync.matched,
    phoneProvisionRetried: phoneSync.retried,
    phoneRoutingSynced: phoneSync.routed,
    complianceReminders: compliance.processed,
    invoiceFollowups: invoiceFollowups.processed,
    leadEscalations: leadEscalations.sent,
    abandonedOrderLeads: abandonedOrders.created,
    dailyDigestsSent: digest.sent,
    slaBreachTasks: slaBreaches.processed,
    tenancyExpiryReminders: tenancyExpiry.processed,
    tenancyExpiry30: tenancyExpiry.sent30,
    tenancyExpiry7: tenancyExpiry.sent7,
    partnerOrgs: partners.orgs,
    partnerMonthlyFees: partners.monthly,
    partnerWeeklyStatements: partners.weeklyStatements,
    partnerships,
    careers,
    salesPlatformFollowups: salesFollowups.processed,
  });
}
