import { NextResponse } from "next/server";
import { requireSalesPlatformApi } from "@/server/services/sales-platform/access";
import { getSalesKnowledge } from "@/server/services/sales-platform/knowledge-base";

export async function GET() {
  const guard = await requireSalesPlatformApi("sales_platform_view");
  if (!guard.ok) return guard.response;
  const kb = await getSalesKnowledge();
  return NextResponse.json(kb);
}
