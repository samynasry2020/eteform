import { NextResponse } from "next/server";
import { z } from "zod";
import { logAudit } from "@/server/audit/log";
import { requireSalesPlatformApi } from "@/server/services/sales-platform/access";
import { rejectDraft } from "@/server/services/sales-platform/approval";

const schema = z.object({
  reason: z.string().min(3).max(500),
});

export async function POST(
  request: Request,
  ctx: { params: Promise<{ id: string }> },
) {
  const guard = await requireSalesPlatformApi("sales_platform_approve");
  if (!guard.ok) return guard.response;
  const { id } = await ctx.params;
  const body = schema.parse(await request.json());
  const result = await rejectDraft({
    draftId: id,
    reason: body.reason,
    rejectedByUserId: guard.session.user!.id!,
  });
  await logAudit({
    actor: guard.session.user,
    action: "sales_platform.draft.reject",
    entityType: "SalesOutreachDraft",
    entityId: id,
    metadata: result,
  });
  return NextResponse.json(result, { status: result.ok ? 200 : 400 });
}
