import { SalesPlatformSubnav } from "@/components/admin/sales-platform-subnav";
import { SalesPlatformApprovalClient } from "@/components/admin/sales-platform-approval-client";
import { requireSalesPlatformAccess } from "@/server/services/sales-platform/access";
import { listPendingApprovalDrafts } from "@/server/services/sales-platform/approval";

export default async function SalesPlatformApprovalPage() {
  await requireSalesPlatformAccess("sales_platform_approve");
  const drafts = await listPendingApprovalDrafts({
    pipeline: "DIRECT_CUSTOMER",
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">طابور اعتماد الإرسال</h1>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          مسار العملاء المباشرين فقط. راجع الدليل والخدمة والنص قبل الاعتماد. لا إرسال
          تلقائي من هذه الصفحة.
        </p>
      </div>
      <SalesPlatformSubnav current="/admin/sales-platform/approval" />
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
