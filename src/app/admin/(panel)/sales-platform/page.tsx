import { SalesPlatformSubnav } from "@/components/admin/sales-platform-subnav";
import { requireSalesPlatformAccess } from "@/server/services/sales-platform/access";
import { getSalesFunnelMetrics } from "@/server/services/sales-platform/metrics";

export default async function SalesPlatformDashboardPage() {
  await requireSalesPlatformAccess("sales_platform_view");
  const metrics = await getSalesFunnelMetrics();

  const cards = [
    { label: "مكتشفون", value: metrics.totals.discovered },
    { label: "مؤهلون", value: metrics.totals.qualified },
    { label: "مرفوضون", value: metrics.totals.rejected },
    { label: "بانتظار الاعتماد", value: metrics.totals.pendingApproval },
    { label: "مُرسل", value: metrics.totals.sent },
    { label: "ردود", value: metrics.totals.replied },
    { label: "مهتمون", value: metrics.totals.interested },
    { label: "اجتماعات", value: metrics.totals.meetings },
    { label: "عروض أسعار", value: metrics.totals.quotations },
    { label: "طلبات", value: metrics.totals.orders },
    { label: "مدفوع", value: metrics.totals.paid },
    { label: "محوّل", value: metrics.totals.converted },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">منصة المبيعات BD</h1>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          قمع مباشر مقابل شركاء — إيراد مدفوع منفصل عن تقدير خط الأنابيب.
        </p>
      </div>
      <SalesPlatformSubnav current="/admin/sales-platform" />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <div
            key={c.label}
            className="rounded-lg border border-[var(--border)] p-4"
          >
            <div className="text-2xl font-bold">{c.value}</div>
            <div className="text-sm text-[var(--text-muted)]">{c.label}</div>
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-lg border border-[var(--border)] p-4 text-sm">
          <div className="font-semibold">معدلات</div>
          <ul className="mt-2 space-y-1 text-[var(--text-muted)]">
            <li>ردود: {metrics.rates.replyRate ?? "—"}</li>
            <li>ردود إيجابية: {metrics.rates.positiveReplyRate ?? "—"}</li>
            <li>تحويل: {metrics.rates.conversionRate ?? "—"}</li>
          </ul>
        </div>
        <div className="rounded-lg border border-[var(--border)] p-4 text-sm">
          <div className="font-semibold">إيراد مدفوع (مرتبط بطلب)</div>
          <div className="mt-2 text-2xl font-bold">
            £{Math.round(metrics.revenue.paidGbp)}
          </div>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            {metrics.revenue.note}
          </p>
        </div>
        <div className="rounded-lg border border-[var(--border)] p-4 text-sm">
          <div className="font-semibold">قيمة خط أنابيب تقديرية</div>
          <div className="mt-2 text-2xl font-bold">
            £{Math.round(metrics.revenue.estimatedPipelineGbp)}
          </div>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            ليست حجوزات — مجموع رسوم الخدمة الحية للعملاء المفتوحين.
          </p>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {(
          [
            ["حسب الدولة", metrics.breakdowns.byCountry],
            ["حسب الخدمة", metrics.breakdowns.byService],
            ["حسب المسار", metrics.breakdowns.byPipeline],
            ["حسب الكيان", metrics.breakdowns.byEntity],
          ] as const
        ).map(([title, rows]) => (
          <div
            key={title}
            className="rounded-lg border border-[var(--border)] p-4 text-sm"
          >
            <div className="font-semibold">{title}</div>
            <ul className="mt-2 space-y-1 text-[var(--text-muted)]">
              {rows.length === 0 ? (
                <li>لا بيانات بعد</li>
              ) : (
                rows.map((r) => (
                  <li key={r.key} className="flex justify-between gap-4">
                    <span>{r.key}</span>
                    <span className="font-medium text-[var(--text)]">
                      {r.count}
                    </span>
                  </li>
                ))
              )}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
