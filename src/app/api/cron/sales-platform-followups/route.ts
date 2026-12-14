import { timingSafeEqual } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { recordHeartbeat } from "@/server/services/heartbeat";
import { processDueFollowUps } from "@/server/services/sales-platform/follow-ups";
import { getSalesPlatformConfig } from "@/server/services/sales-platform/config";

function secretsMatch(a: string, b: string) {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

async function run(request: NextRequest) {
  const secret = process.env.CRON_SECRET;
  const provided = request.headers.get("x-cron-secret");
  if (!secret || !provided || !secretsMatch(provided, secret)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const cfg = getSalesPlatformConfig();
  const startedAt = Date.now();
  // Cron only drafts follow-ups for approval; never live-sends.
  const result = await processDueFollowUps({
    dryRun: false,
    limit: 40,
  });

  await recordHeartbeat({
    jobName: "cron-sales-platform-followups",
    durationMs: Date.now() - startedAt,
    itemsProcessed: result.processed,
  }).catch((e) => console.error("[cron] sales followups heartbeat failed", e));

  return NextResponse.json({
    ok: true,
    emergencyPause: cfg.emergencyPause,
    ...result,
  });
}

export async function GET(request: NextRequest) {
  return run(request);
}

export async function POST(request: NextRequest) {
  return run(request);
}
