import { SalesPlatformSubnav } from "@/components/admin/sales-platform-subnav";
import { SalesPlatformApprovalClient } from "@/components/admin/sales-platform-approval-client";
import { requireSalesPlatformAccess } from "@/server/services/sales-platform/access";
import { listPendingApprovalDrafts } from "@/server/services/sales-platform/approval";
import { prisma } from "@/server/db/prisma";

export default async function SalesPlatformPartnersPage() {
  await requireSalesPlatformAccess("sales_platform_view");
  const [drafts, leadCount] = await Promise.all([
    listPendingApprovalDrafts({ pipeline: "BUSINESS_PARTNER" }),
    prisma.salesLead.count({ where: { pipeline: "BUSINESS_PARTNER" } }),
  ]);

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
    </div>
  );
}
