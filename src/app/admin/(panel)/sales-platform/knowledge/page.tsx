import { SalesPlatformSubnav } from "@/components/admin/sales-platform-subnav";
import { requireSalesPlatformAccess } from "@/server/services/sales-platform/access";
import { getSalesKnowledge } from "@/server/services/sales-platform/knowledge-base";
import { formatPriceClaim } from "@/server/services/sales-platform/knowledge-base";

export default async function SalesPlatformKnowledgePage() {
  await requireSalesPlatformAccess("sales_platform_view");
  const kb = await getSalesKnowledge();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">قاعدة معرفة المبيعات</h1>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          مصدر الحقيقة للأسعار والادعاءات المعتمدة — يدمج باقات Package الحية عند
          توفرها.
        </p>
      </div>
      <SalesPlatformSubnav current="/admin/sales-platform/knowledge" />
      <div className="rounded-lg border border-[var(--border)] p-4 text-sm">
        الإصدار: <code>{kb.version}</code> · {kb.generatedAt}
      </div>
      <div className="space-y-3">
        {kb.services.map((s) => (
          <div
            key={`${s.entity}:${s.key}`}
            className="rounded-lg border border-[var(--border)] p-4 text-sm"
          >
            <div className="font-semibold">
              [{s.entity}] {s.nameEn} / {s.nameAr}
            </div>
            <div className="mt-1 text-[var(--text-muted)]">
              مفتاح: <code>{s.key}</code> ·{" "}
              {formatPriceClaim(s) || "سعر يُحدَّد بعد النطاق"}
            </div>
            <div className="mt-2 text-xs text-[var(--text-muted)]">
              رابط الطلب: {s.orderPath}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
