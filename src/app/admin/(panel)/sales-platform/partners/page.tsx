import { SalesPlatformSubnav } from "@/components/admin/sales-platform-subnav";
import { SalesPlatformApprovalClient } from "@/components/admin/sales-platform-approval-client";
import { hasPermission } from "@/server/auth/permissions";
import { requireSalesPlatformAccess } from "@/server/services/sales-platform/access";
import { listPendingApprovalDrafts } from "@/server/services/sales-platform/approval";
import { prisma } from "@/server/db/prisma";

export default async function SalesPlatformPartnersPage() {
  const { session } = await requireSalesPlatformAccess("sales_platform_view");
  const canApprove = hasPermission(session, "sales_platform_approve");

  const leadCount = await prisma.salesLead.count({
    where: { pipeline: "BUSINESS_PARTNER" },
  });

  // Draft bodies / prospect emails are approver-only (matches /approval + drafts API).
  const drafts = canApprove
    ? await listPendingApprovalDrafts({ pipeline: "BUSINESS_PARTNER" })
    : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">اكتساب شركاء الأعمال</h1>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          مسار منفصل عن البيع المباشر: مستشارون ومحاسبون ووكالات للإحالة أو إعادة البيع
          المعتمدة. لا تُخلط رسائل البيع النهائي هنا.
        </p>
      </div>
      <SalesPlatformSubnav current="/admin/sales-platform/partners" />
      <div className="rounded-lg border border-[var(--border)] p-4 text-sm">
        إجمالي سجلات الشركاء: <strong>{leadCount}</strong>
      </div>
      <h2 className="text-lg font-semibold">مسودات بانتظار الاعتماد (شركاء)</h2>
      {canApprove ? (
        <SalesPlatformApprovalClient
          drafts={drafts.map((d) => ({
            id: d.id,
            subject: d.subject,
            bodyText: d.bodyText,
            locale: d.locale,
            qcPassed: d.qcPassed,
            lead: {
              id: d.lead.id,
              fullName: d.lead.fullName,
              companyName: d.lead.companyName,
              email: d.lead.email,
              pipeline: d.lead.pipeline,
              recommendedServiceKey: d.lead.recommendedServiceKey,
              buyingIntentEvidence: d.lead.buyingIntentEvidence,
            },
          }))}
        />
      ) : (
        <p className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 text-sm text-[var(--text-muted)]">
          عرض نصوص الإرسال وقائمة الاعتماد يتطلب صلاحية اعتماد منصة المبيعات
          (sales_platform_approve). يمكنك رؤية عدد السجلات فقط بصلاحية العرض.
        </p>
      )}
    </div>
  );
}
