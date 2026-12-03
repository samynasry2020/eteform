#!/usr/bin/env node
/**
 * Weekly organic growth report + prioritized task creation.
 */
import { spawnSync } from "node:child_process";
import { mkdirSync, writeFileSync, appendFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const logFile = "/var/log/eteform-seo-growth-weekly.log";

function log(line) {
  const msg = `[${new Date().toISOString()}] ${line}\n`;
  try {
    appendFileSync(logFile, msg);
  } catch {
    /* ignore */
  }
  process.stdout.write(msg);
}

mkdirSync(path.join(root, "storage/seo-growth"), { recursive: true });
log("START weekly growth report");

const result = spawnSync(
  "npx",
  [
    "tsx",
    "--env-file=.env",
    "-e",
    `
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { buildExecutiveOverview } from "./src/server/services/seo-growth/overview.ts";
import { detectGrowthOpportunities, upsertOpportunities, listOpportunities } from "./src/server/services/seo-growth/opportunities.ts";
import { runOptimizationAgent } from "./src/server/services/seo-growth/agent.ts";
import { evaluateAlerts } from "./src/server/services/seo-growth/alerts.ts";
import { listChangeHistory } from "./src/server/services/seo-growth/tasks.ts";
import { prisma } from "./src/server/db/prisma.ts";
import { seedCommercialGeoProbes } from "./src/server/seo/geo-probe-seed.ts";
import { runCitationTrackerNow } from "./src/server/seo/engine.ts";

(async () => {
  const monthly = await buildExecutiveOverview({ preset: "monthly" });
  const weekly = await buildExecutiveOverview({ preset: "weekly" });
  const detected = await detectGrowthOpportunities();
  await upsertOpportunities(detected.drafts);
  const agent = await runOptimizationAgent("cron:seo-growth-weekly");
  const alerts = await evaluateAlerts();
  const geoSeed = await seedCommercialGeoProbes();
  // Citation probe run (authorized model) — not ChatGPT conversation logs.
  const geoRun = await runCitationTrackerNow();
  const opps = await listOpportunities({ take: 50 });
  const history = await listChangeHistory(40);
  const implemented = await prisma.seoGrowthTask.findMany({
    where: { status: { in: ["IMPLEMENTED", "VERIFIED"] } },
    orderBy: { updatedAt: "desc" },
    take: 20,
  });

  const report = {
    kind: "weekly-organic-growth-report",
    generatedAt: new Date().toISOString(),
    disclaimer: "Observed metrics from authorized GSC/GA4. No fabricated volumes or ranking guarantees.",
    weeklyObserved: weekly.metrics,
    monthlyObserved: monthly.metrics,
    freshness: { weekly: weekly.freshness, monthly: monthly.freshness },
    limitations: [...new Set([...weekly.limitations, ...monthly.limitations])],
    arabicVisibility: {
      arabicClicks: monthly.metrics.arabicClicks,
      arabicImpressions: monthly.metrics.arabicImpressions,
      commercialKeywordsWithImpressions: monthly.metrics.commercialKeywordsWithImpressions,
    },
    nonBrand: {
      weekly: weekly.metrics.nonBrandedClicks,
      monthly: monthly.metrics.nonBrandedClicks,
      brandedMonthly: monthly.metrics.brandedClicks,
    },
    conversion: {
      organicSessions: monthly.metrics.organicSessions,
      qualifiedLeads: monthly.metrics.qualifiedLeads,
      checkoutStarts: monthly.metrics.checkoutStarts,
      paidOrdersInWindow: monthly.metrics.paidOrdersOrganic,
      note: "Paid orders are not first-touch organic attribution.",
    },
    topOpportunities: opps.slice(0, 15).map((o) => ({
      priority: o.priority,
      type: o.type,
      titleEn: o.titleEn,
      affectedUrl: o.affectedUrl,
      status: o.status,
    })),
    implementedChanges: implemented.map((t) => ({
      id: t.id,
      title: t.title,
      affectedUrl: t.affectedUrl,
      status: t.status,
      beforeMetrics: t.beforeMetrics,
      afterMetrics: t.afterMetrics,
      implementedAt: t.implementedAt,
    })),
    recentChangeLog: history.slice(0, 20).map((h) => ({
      action: h.action,
      actor: h.actor,
      affectedUrl: h.affectedUrl,
      createdAt: h.createdAt,
    })),
    agent,
    alerts,
    geoProbes: {
      seed: geoSeed,
      citationRunStarted: geoRun.ok,
      citationRunNote: geoRun.ok
        ? "Citation tracker started (background). Results are synthetic probes, not ChatGPT chat logs."
        : geoRun.reason,
    },
  };

  const dir = path.join(process.cwd(), "storage/seo-growth");
  await mkdir(dir, { recursive: true });
  const day = new Date().toISOString().slice(0, 10);
  await writeFile(path.join(dir, \`weekly-report-\${day}.json\`), JSON.stringify(report, null, 2));
  await writeFile(path.join(dir, "weekly-report-latest.json"), JSON.stringify(report, null, 2));
  console.log(JSON.stringify({ ok: true, day, oppCount: opps.length, agentTasks: agent.tasksCreated }, null, 2));
  await prisma.\$disconnect().catch(() => {});
  process.exit(0);
})().catch(async (e) => {
  console.error(e);
  await prisma.\$disconnect().catch(() => {});
  process.exit(1);
});
`,
  ],
  {
    cwd: root,
    encoding: "utf8",
    env: process.env,
    timeout: 25 * 60 * 1000,
  },
);

if (result.stdout) {
  log(result.stdout.trim());
  try {
    writeFileSync(
      path.join(root, "storage/seo-growth/weekly-cron-last-stdout.json"),
      result.stdout,
    );
  } catch {
    /* ignore */
  }
}
if (result.stderr) log(`STDERR ${result.stderr.trim()}`);
log(`EXIT ${result.status}`);
process.exit(result.status ?? 1);
