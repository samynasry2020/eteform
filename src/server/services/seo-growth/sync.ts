import { prisma } from "@/server/db/prisma";
import { pullGscData, pullGa4Data } from "@/server/seo/collect";
import { detectGrowthOpportunities, upsertOpportunities } from "./opportunities";
import { runPriorityAudits } from "./audit";
import { getOrCreateGrowthSettings } from "./settings";
import { evaluateAlerts } from "./alerts";
import {
  pullGscPerformance,
  pullOrganicGa4,
  resolveDateRange,
  classifyRows,
} from "./gsc-query";
import { brandTermsFromSettings } from "./settings";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

const RUNNING_STALE_MS = 15 * 60 * 1000;

async function persistGrowthRollup() {
  const settings = await getOrCreateGrowthSettings();
  const brandTerms = brandTermsFromSettings(settings);
  const range = resolveDateRange("monthly");
  const [gsc, ga4] = await Promise.all([
    pullGscPerformance(range),
    pullOrganicGa4(range),
  ]);
  const rows = gsc.ok ? classifyRows(gsc.rows, brandTerms) : [];
  const totalClicks = rows.reduce((s, r) => s + r.clicks, 0);
  const brandedClicks = rows
    .filter((r) => r.branded)
    .reduce((s, r) => s + r.clicks, 0);
  const rollup = {
    kind: "growth-daily-rollup",
    at: new Date().toISOString(),
    range,
    gscOk: gsc.ok,
    gscError: gsc.ok ? undefined : gsc.reason,
    ga4Ok: ga4.ok,
    ga4Error: ga4.ok ? undefined : ga4.reason,
    metrics: {
      totalClicks,
      brandedClicks,
      nonBrandedClicks: totalClicks - brandedClicks,
      impressions: rows.reduce((s, r) => s + r.impressions, 0),
      rowCount: rows.length,
      organicSessions: ga4.sessions,
      generateLead: ga4.generateLead,
      beginCheckout: ga4.beginCheckout,
      conversions: ga4.conversions,
    },
    topNonBrand: rows
      .filter((r) => !r.branded)
      .sort((a, b) => b.impressions - a.impressions)
      .slice(0, 25),
  };

  const dir = path.join(process.cwd(), "storage/seo-growth");
  await mkdir(dir, { recursive: true });
  const day = new Date().toISOString().slice(0, 10);
  await writeFile(
    path.join(dir, `daily-rollup-${day}.json`),
    JSON.stringify(rollup, null, 2),
  );
  await writeFile(
    path.join(dir, "daily-rollup-latest.json"),
    JSON.stringify(rollup, null, 2),
  );
  return rollup;
}

function gscFailedFromStats(stats: Record<string, unknown>): string | null {
  const rollup = stats.rollup as { gscOk?: boolean; gscError?: string } | undefined;
  if (rollup && rollup.gscOk === false) {
    return rollup.gscError || "GSC rollup failed";
  }
  const opps = stats.opportunities as
    | { gscOk?: boolean; gscError?: string }
    | undefined;
  if (opps && opps.gscOk === false) {
    return opps.gscError || "GSC opportunities pull failed";
  }
  return null;
}

async function acquireSyncLock(kind: string) {
  const staleBefore = new Date(Date.now() - RUNNING_STALE_MS);
  await prisma.seoGrowthSyncRun.updateMany({
    where: { status: "RUNNING", startedAt: { lt: staleBefore } },
    data: {
      status: "ERROR",
      finishedAt: new Date(),
      error: "Stale RUNNING timed out after 15m",
    },
  });
  const active = await prisma.seoGrowthSyncRun.findFirst({
    where: {
      status: "RUNNING",
      startedAt: { gte: staleBefore },
    },
    orderBy: { startedAt: "desc" },
  });
  if (active) {
    return {
      blocked: true as const,
      runId: active.id,
      error: `Sync already running (${active.kind} since ${active.startedAt.toISOString()})`,
    };
  }
  const run = await prisma.seoGrowthSyncRun.create({
    data: { kind, status: "RUNNING" },
  });
  return { blocked: false as const, run };
}

export async function runGrowthSync(
  kind: "full" | "gsc" | "opportunities" | "audit" = "full",
) {
  await getOrCreateGrowthSettings();
  const lock = await acquireSyncLock(kind);
  if (lock.blocked) {
    return {
      ok: false as const,
      runId: lock.runId,
      error: lock.error,
      stats: {} as Record<string, unknown>,
    };
  }
  const run = lock.run;

  const stats: Record<string, unknown> = {};
  try {
    if (kind === "full") {
      // Heavy keyword-engine collect — admin tools / full cron only.
      try {
        stats.gsc = await pullGscData();
      } catch (error) {
        stats.gsc = {
          status: "ERROR",
          reason: error instanceof Error ? error.message : String(error),
        };
      }
      try {
        stats.ga4 = await Promise.race([
          pullGa4Data(),
          new Promise<{ status: "ERROR"; reason: string }>((resolve) =>
            setTimeout(
              () =>
                resolve({
                  status: "ERROR",
                  reason: "GA4 pull timed out after 45s; GSC rollup continues",
                }),
              45_000,
            ),
          ),
        ]);
      } catch (error) {
        stats.ga4 = {
          status: "ERROR",
          reason: error instanceof Error ? error.message : String(error),
        };
      }
      stats.rollup = await persistGrowthRollup();
    } else if (kind === "gsc") {
      // Wizard / recommended path: live GSC+GA4 rollup only (no collect engine).
      stats.rollup = await persistGrowthRollup();
    }

    if (kind === "full" || kind === "opportunities") {
      const detected = await detectGrowthOpportunities();
      const upserted = await upsertOpportunities(detected.drafts);
      stats.opportunities = {
        drafts: detected.drafts.length,
        ...upserted,
        gscOk: detected.gscOk,
        gscError: detected.gscError,
      };
    }

    if (kind === "full" || kind === "audit") {
      const audits = await runPriorityAudits();
      stats.audits = {
        count: audits.length,
        avgScore:
          audits.reduce((s, a) => s + a.score, 0) / Math.max(1, audits.length),
      };
    }

    if (kind === "full") {
      stats.alerts = await evaluateAlerts();
    }

    const gscError =
      kind === "gsc" || kind === "full" || kind === "opportunities"
        ? gscFailedFromStats(stats)
        : null;
    if (gscError) {
      await prisma.seoGrowthSyncRun.update({
        where: { id: run.id },
        data: {
          status: "ERROR",
          finishedAt: new Date(),
          error: gscError,
          statsJson: stats,
        },
      });
      return { ok: false as const, runId: run.id, error: gscError, stats };
    }

    await prisma.seoGrowthSyncRun.update({
      where: { id: run.id },
      data: {
        status: "OK",
        finishedAt: new Date(),
        statsJson: stats,
      },
    });
    return { ok: true as const, runId: run.id, stats };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    await prisma.seoGrowthSyncRun.update({
      where: { id: run.id },
      data: {
        status: "ERROR",
        finishedAt: new Date(),
        error: message,
        statsJson: stats,
      },
    });
    return { ok: false as const, runId: run.id, error: message, stats };
  }
}

export async function latestSyncRuns(take = 10) {
  return prisma.seoGrowthSyncRun.findMany({
    orderBy: { startedAt: "desc" },
    take,
  });
}
