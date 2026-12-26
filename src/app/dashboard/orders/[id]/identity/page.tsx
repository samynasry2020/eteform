import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { requireClientSession } from "@/server/auth/guards";
import { prisma } from "@/server/db/prisma";
import { accessibleUserIds } from "@/server/services/account-team";
import {
  fulfillIdentityVerificationAfterPayment,
  getOrderIdentityState,
} from "@/server/services/identity-verification-fulfillment";
import { getClientDashboardLocale } from "@/server/auth/dashboard-locale";

export default async function OrderIdentityPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await requireClientSession();
  const { id } = await params;
  const ownerIds = await accessibleUserIds(session.user.id);
  const order = await prisma.order.findFirst({
    where: { id, userId: { in: ownerIds } },
    select: { id: true, orderNumber: true, companyName: true },
  });
  if (!order) notFound();

  await fulfillIdentityVerificationAfterPayment(order.id);
  const state = await getOrderIdentityState(order.id);
  const locale = await getClientDashboardLocale(session.user.id);
  const isEn = locale === "en";

  if (state?.paid && state.nextVerifyUrl && state.people.filter((person) => !person.done).length === 1) {
    redirect(state.nextVerifyUrl);
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <Link href={`/dashboard/orders/${order.id}`} className="text-sm text-[var(--text-secondary)]">
        {isEn ? "Back to order" : "العودة إلى الطلب"}
      </Link>
      <h1 className="mt-3 text-2xl font-bold">
        {isEn ? "Identity verification" : "تحقق الهوية"}
      </h1>
      <p className="mt-2 text-[var(--text-secondary)]">
        {order.orderNumber} · {order.companyName}
      </p>
      {!state?.paid ? (
        <p className="mt-4">
          {isEn
            ? "Identity verification starts after the payment is confirmed."
            : "تحقق الهوية يبدأ بعد تأكيد الدفع."}
        </p>
      ) : !state.needed ? (
        <p className="mt-4">
          {isEn
            ? "Identity verification is already complete for this order."
            : "تحقق الهوية مكتمل لهذا الطلب."}
        </p>
      ) : (
        <ul className="mt-6 space-y-3">
          {state.people.map((person) => (
            <li
              key={person.index}
              className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4"
            >
              <p className="font-semibold">{person.name}</p>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                {person.skipped
                  ? isEn
                    ? "Personal Code already provided"
                    : "الرمز الشخصي مسجّل مسبقاً"
                  : person.done
                    ? isEn
                      ? "Verification submitted"
                      : "تم إرسال التحقق"
                    : isEn
                      ? "Ready to verify with Persona"
                      : "جاهز للتحقق عبر Persona"}
              </p>
              {!person.done && person.verifyUrl ? (
                <a href={person.verifyUrl} className="btn btn-gold mt-3 inline-block px-3 py-2 text-sm">
                  {isEn ? "Start Persona verification" : "ابدأ تحقق Persona"}
                </a>
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
