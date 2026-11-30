import { NextResponse } from "next/server";
import type { Session } from "next-auth";
import {
  requireAdminApiSession,
  requirePermission,
} from "@/server/auth/guards";
import type { PermissionKey } from "@/server/auth/permissions";

export async function requireSalesPlatformAccess(
  permission: PermissionKey = "sales_platform_view",
) {
  const session = await requirePermission(permission);
  return { session };
}

export async function requireSalesPlatformApi(
  permission: PermissionKey,
): Promise<
  { ok: true; session: Session } | { ok: false; response: NextResponse }
> {
  return requireAdminApiSession(permission);
}
