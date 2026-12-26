import { NextResponse } from "next/server";
import { auth } from "@/server/auth";
import { prisma } from "@/server/db/prisma";
import { accessibleUserIds } from "@/server/services/account-team";
import {
  fulfillIdentityVerificationAfterPayment,
  getOrderIdentityState,
} from "@/server/services/identity-verification-fulfillment";

type Ctx = { params: Promise<{ id: string }> };

async function loadOwnedOrder(orderId: string, userId: string) {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    select: { id: true, userId: true },
  });
  if (!order) return null;
  const allowed = await accessibleUserIds(userId);
  if (!allowed.includes(order.userId)) return null;
  return order;
}

export async function GET(_request: Request, context: Ctx) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await context.params;
  const order = await loadOwnedOrder(id, session.user.id);
  if (!order) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const state = await getOrderIdentityState(order.id);
  return NextResponse.json(state);
}

export async function POST(_request: Request, context: Ctx) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await context.params;
  const order = await loadOwnedOrder(id, session.user.id);
  if (!order) return NextResponse.json({ error: "Not found" }, { status: 404 });
  await fulfillIdentityVerificationAfterPayment(order.id);
  const state = await getOrderIdentityState(order.id);
  return NextResponse.json(state);
}
