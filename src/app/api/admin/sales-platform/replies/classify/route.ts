import { NextResponse } from "next/server";
import { z } from "zod";
import { requireSalesPlatformApi } from "@/server/services/sales-platform/access";
import { classifyInboundReply } from "@/server/services/sales-platform/reply-classifier";

const schema = z.object({
  subject: z.string().optional(),
  bodyText: z.string().min(1),
  fromEmail: z.string().email().optional(),
});

export async function POST(request: Request) {
  const guard = await requireSalesPlatformApi("sales_platform_manage");
  if (!guard.ok) return guard.response;
  const body = schema.parse(await request.json());
  return NextResponse.json(classifyInboundReply(body));
}
