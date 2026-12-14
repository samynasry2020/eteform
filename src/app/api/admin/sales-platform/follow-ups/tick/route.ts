import { NextResponse } from "next/server";
import { z } from "zod";
import { logAudit } from "@/server/audit/log";
import { requireSalesPlatformApi } from "@/server/services/sales-platform/access";
import { processDueFollowUps } from "@/server/services/sales-platform/follow-ups";

const schema = z.object({
  dryRun: z.boolean().optional(),
  limit: z.number().int().min(1).max(100).optional(),
});

export async function POST(request: Request) {
  const guard = await requireSalesPlatformApi("sales_platform_manage");
  if (!guard.ok) return guard.response;
  const body = schema.parse(await request.json().catch(() => ({})));
  const result = await processDueFollowUps({
    dryRun: body.dryRun ?? true,
    limit: body.limit,
  });
  await logAudit({
    actor: guard.session.user,
    action: "sales_platform.followups.tick",
    entityType: "SalesLead",
    entityId: "batch",
    metadata: result,
  });
  return NextResponse.json(result);
}
