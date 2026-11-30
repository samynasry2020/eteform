import { NextResponse } from "next/server";
import { requireSalesPlatformApi } from "@/server/services/sales-platform/access";
import { getSalesFunnelMetrics } from "@/server/services/sales-platform/metrics";
import type { SalesPipelineId } from "@/server/services/sales-platform/pipelines";

export async function GET(request: Request) {
  const guard = await requireSalesPlatformApi("sales_platform_view");
  if (!guard.ok) return guard.response;
  const url = new URL(request.url);
  const pipeline = url.searchParams.get("pipeline") as SalesPipelineId | null;
  const metrics = await getSalesFunnelMetrics({
    pipeline: pipeline === "DIRECT_CUSTOMER" || pipeline === "BUSINESS_PARTNER"
      ? pipeline
      : undefined,
  });
  return NextResponse.json(metrics);
}
