import { NextResponse } from "next/server";
import { z } from "zod";
import { logAudit } from "@/server/audit/log";
import { requireSalesPlatformApi } from "@/server/services/sales-platform/access";
import { approveDraft } from "@/server/services/sales-platform/approval";

const schema = z.object({
  subject: z.string().min(4).optional(),
  bodyText: z.string().min(40).optional(),
});

export async function POST(
  request: Request,
  ctx: { params: Promise<{ id: string }> },
) {
  const guard = await requireSalesPlatformApi("sales_platform_approve");
  if (!guard.ok) return guard.response;
  const { id } = await ctx.params;
  const body = schema.parse(await request.json().catch(() => ({})));
  const result = await approveDraft({
    draftId: id,
    approvedByUserId: guard.session.user!.id!,
    editedSubject: body.subject,
    editedBody: body.bodyText,
  });
  await logAudit({
    actor: guard.session.user,
    action: "sales_platform.draft.approve",
    entityType: "SalesOutreachDraft",
    entityId: id,
    metadata: result,
  });
  return NextResponse.json(result, { status: result.ok ? 200 : 400 });
}
