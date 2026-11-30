import Link from "next/link";
import { SalesPlatformSubnav } from "@/components/admin/sales-platform-subnav";
import { requireSalesPlatformAccess } from "@/server/services/sales-platform/access";
import { prisma } from "@/server/db/prisma";

export default async function SalesPlatformLeadsPage({
  searchParams,
}: {
  searchParams: Promise<{ pipeline?: string }>;
}) {
  await requireSalesPlatformAccess("sales_platform_view");
  const sp = await searchParams;
  const pipeline =
    sp.pipeline === "BUSINESS_PARTNER" || sp.pipeline === "DIRECT_CUSTOMER"
      ? sp.pipeline
      : undefined;

  const leads = await prisma.salesLead.findMany({
    where: pipeline ? { pipeline } : undefined,
    orderBy: [{ updatedAt: "desc" }],
    take: 100,
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">عملاء منصة المبيعات</h1>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          سجلات SalesLead (نية شراء) — منفصلة عن ProspectBusiness العمودي.
        </p>
      </div>
      <SalesPlatformSubnav current="/admin/sales-platform/leads" />
      <div className="flex flex-wrap gap-2 text-sm">
        <Link
          href="/admin/sales-platform/leads"
          className="rounded border border-[var(--border)] px-3 py-1"
        >
          الكل
        </Link>
        <Link
          href="/admin/sales-platform/leads?pipeline=DIRECT_CUSTOMER"
          className="rounded border border-[var(--border)] px-3 py-1"
        >
          مباشر
        </Link>
        <Link
          href="/admin/sales-platform/leads?pipeline=BUSINESS_PARTNER"
          className="rounded border border-[var(--border)] px-3 py-1"
        >
          شركاء
        </Link>
      </div>
      <div className="overflow-x-auto rounded-lg border border-[var(--border)]">
        <table className="min-w-full text-sm">
          <thead className="bg-[var(--muted)] text-left">
            <tr>
              <th className="px-3 py-2">الاسم</th>
              <th className="px-3 py-2">الشركة</th>
              <th className="px-3 py-2">المسار</th>
              <th className="px-3 py-2">الحالة</th>
              <th className="px-3 py-2">الخدمة</th>
              <th className="px-3 py-2">النقاط</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((l) => (
              <tr key={l.id} className="border-t border-[var(--border)]">
                <td className="px-3 py-2">{l.fullName || "—"}</td>
                <td className="px-3 py-2">{l.companyName || "—"}</td>
                <td className="px-3 py-2">{l.pipeline}</td>
                <td className="px-3 py-2">{l.status}</td>
                <td className="px-3 py-2">
                  {l.recommendedServiceKey || "—"}
                </td>
                <td className="px-3 py-2">
                  {l.leadScore}/{l.confidence}
                </td>
              </tr>
            ))}
            {leads.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="px-3 py-6 text-center text-[var(--text-muted)]"
                >
                  لا سجلات بعد
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
