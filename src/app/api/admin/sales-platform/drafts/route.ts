import { NextResponse } from "next/server";
import { requireSalesPlatformApi } from "@/server/services/sales-platform/access";
import { listPendingApprovalDrafts } from "@/server/services/sales-platform/approval";
import type { SalesPipelineId } from "@/server/services/sales-platform/pipelines";

export async function GET(request: Request) {
  const guard = await requireSalesPlatformApi("sales_platform_approve");
  if (!guard.ok) return guard.response;
  const url = new URL(request.url);
  const pipeline = url.searchParams.get("pipeline") as SalesPipelineId | null;
  const drafts = await listPendingApprovalDrafts({
    pipeline:
      pipeline === "DIRECT_CUSTOMER" || pipeline === "BUSINESS_PARTNER"
        ? pipeline
        : undefined,
  });
  return NextResponse.json({ drafts });
}
