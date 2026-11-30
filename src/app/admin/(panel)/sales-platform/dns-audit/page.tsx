import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { SalesPlatformSubnav } from "@/components/admin/sales-platform-subnav";
import { requireSalesPlatformAccess } from "@/server/services/sales-platform/access";
import type { DnsAuditReport } from "@/server/services/sales-platform/dns-audit";

async function loadLatestReport(): Promise<DnsAuditReport | null> {
  try {
    const path = resolve(
      process.cwd(),
      "storage/sales-platform/dns-audit-latest.json",
    );
    const raw = await readFile(path, "utf8");
    return JSON.parse(raw) as DnsAuditReport;
  } catch {
    return null;
  }
}

export default async function SalesPlatformDnsAuditPage() {
  await requireSalesPlatformAccess("sales_platform_manage");
  const report = await loadLatestReport();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">تدقيق DNS / البريد</h1>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          قراءة فقط. لا يغيّر سجلات DNS. شغّل{" "}
          <code>npx tsx scripts/sales-platform-dns-audit.mts</code> لتحديث التقرير.
        </p>
      </div>
      <SalesPlatformSubnav current="/admin/sales-platform/dns-audit" />
      {!report ? (
        <div className="rounded-lg border border-[var(--border)] p-4 text-sm">
          لا يوجد تقرير محفوظ بعد. بعد تشغيل السكربت سيظهر هنا من{" "}
          <code>storage/sales-platform/dns-audit-latest.json</code>.
        </div>
      ) : (
        <div className="space-y-3">
          <div className="rounded-lg border border-[var(--border)] p-4 text-sm">
            النطاق: <strong>{report.domain}</strong> · {report.generatedAt}
            <div className="mt-1 text-[var(--text-muted)]">{report.summary}</div>
            <div className="mt-2 text-xs text-amber-700">
              dnsChangesAllowed = {String(report.dnsChangesAllowed)} — يلزم موافقة
              ops لأي تعديل إنتاج.
            </div>
          </div>
          {report.findings.map((f, i) => (
            <div
              key={`${f.check}-${i}`}
              className="rounded-lg border border-[var(--border)] p-3 text-sm"
            >
              <div className="font-semibold">
                [{f.status}] {f.check}
              </div>
              <pre className="mt-1 whitespace-pre-wrap text-xs text-[var(--text-muted)]">
                {f.detail}
              </pre>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
