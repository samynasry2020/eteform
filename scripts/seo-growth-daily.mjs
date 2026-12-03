#!/usr/bin/env node
/**
 * Daily SEO & GEO Growth Intelligence sync.
 * Syncs GSC/GA4 (via collect + live rollup), refreshes opportunities,
 * audits priority pages, evaluates alerts.
 */
import { spawnSync } from "node:child_process";
import { mkdirSync, appendFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const logDir = "/var/log";
const logFile = path.join(logDir, "eteform-seo-growth-daily.log");

function log(line) {
  const msg = `[${new Date().toISOString()}] ${line}\n`;
  try {
    appendFileSync(logFile, msg);
  } catch {
    // ignore log write failures
  }
  process.stdout.write(msg);
}

mkdirSync(path.join(root, "storage/seo-growth"), { recursive: true });
log("START daily growth sync");

const result = spawnSync(
  "npx",
  [
    "tsx",
    "--env-file=.env",
    "-e",
    `
import { prisma } from "./src/server/db/prisma.ts";
import { runGrowthSync } from "./src/server/services/seo-growth/sync.ts";
import { runOptimizationAgent } from "./src/server/services/seo-growth/agent.ts";
import { updateGrowthSettings, getOrCreateGrowthSettings } from "./src/server/services/seo-growth/settings.ts";
(async () => {
  try {
    const settings = await getOrCreateGrowthSettings();
    if (settings.agentMode === "MONITOR_ONLY") {
      await updateGrowthSettings({ agentMode: "SUGGEST_APPROVE" });
    }
    // Slim growth path: live GSC rollup + opportunities (skip heavy keyword collect).
    const gsc = await runGrowthSync("gsc");
    const opps = await runGrowthSync("opportunities");
    const agent = await runOptimizationAgent("cron:seo-growth-daily");
    const syncOk = gsc.ok && opps.ok;
    console.log(JSON.stringify({
      syncOk,
      gscRunId: gsc.runId,
      gscError: gsc.error || null,
      oppsRunId: opps.runId,
      oppsError: opps.error || null,
      agent,
    }, null, 2));
    process.exit(syncOk ? 0 : 2);
  } finally {
    await prisma.$disconnect().catch(() => {});
  }
})().catch(async (e) => {
  console.error(e);
  await prisma.$disconnect().catch(() => {});
  process.exit(1);
});
`,
  ],
  {
    cwd: root,
    encoding: "utf8",
    env: process.env,
    timeout: 20 * 60 * 1000,
  },
);

if (result.stdout) log(result.stdout.trim());
if (result.stderr) log(`STDERR ${result.stderr.trim()}`);
log(`EXIT ${result.status}`);
process.exit(result.status ?? 1);
