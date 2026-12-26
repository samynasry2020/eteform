import { accessibleUserIds } from "@/server/services/account-team";
import {
  mobileErr,
  mobileOk,
  requireMobileAuth,
} from "@/server/services/mobile-http";
import { prisma } from "@/server/db/prisma";
import {
  fulfillIdentityVerificationAfterPayment,
  getOrderIdentityState,
} from "@/server/services/identity-verification-fulfillment";

type Ctx = { params: Promise<{ id: string }> };

async function owned(orderId: string, userId: string) {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    select: { id: true, userId: true },
  });
  if (!order) return false;
  const allowed = await accessibleUserIds(userId);
  return allowed.includes(order.userId);
}

export async function GET(req: Request, ctx: Ctx) {
  const auth = await requireMobileAuth(req);
  if (!auth.ok) return auth.response;
  const { id } = await ctx.params;
  if (!(await owned(id, auth.ctx.userId))) return mobileErr("Not found", 404);
  const state = await getOrderIdentityState(id);
  if (!state) return mobileErr("Not found", 404);
  return mobileOk(state);
}

export async function POST(req: Request, ctx: Ctx) {
  const auth = await requireMobileAuth(req);
  if (!auth.ok) return auth.response;
  const { id } = await ctx.params;
  if (!(await owned(id, auth.ctx.userId))) return mobileErr("Not found", 404);
  await fulfillIdentityVerificationAfterPayment(id);
  const state = await getOrderIdentityState(id);
  if (!state) return mobileErr("Not found", 404);
  return mobileOk(state);
}
