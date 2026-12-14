"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type DraftRow = {
  id: string;
  subject: string;
  bodyText: string;
  locale: string;
  qcPassed: boolean;
  lead: {
    id: string;
    fullName: string | null;
    companyName: string | null;
    email: string | null;
    pipeline: string;
    recommendedServiceKey: string | null;
    buyingIntentEvidence: string | null;
  };
};

export function SalesPlatformApprovalClient({
  drafts,
}: {
  drafts: DraftRow[];
}) {
  const router = useRouter();
  const [busy, setBusy] = useState<string | null>(null);
  const [edits, setEdits] = useState<
    Record<string, { subject: string; bodyText: string }>
  >({});
  const [error, setError] = useState<string | null>(null);

  function edit(id: string, draft: DraftRow) {
    return (
      edits[id] ?? { subject: draft.subject, bodyText: draft.bodyText }
    );
  }

  async function act(
    draftId: string,
    action: "approve" | "reject",
    draft: DraftRow,
  ) {
    setBusy(draftId);
    setError(null);
    try {
      const e = edit(draftId, draft);
      const res = await fetch(
        `/api/admin/sales-platform/drafts/${draftId}/${action}`,
        {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(
            action === "approve"
              ? { subject: e.subject, bodyText: e.bodyText }
              : { reason: "Rejected from approval queue" },
          ),
        },
      );
      const json = await res.json();
      if (!res.ok || json.ok === false) {
        setError(json.error || json.qc?.failures?.join("; ") || "فشل الطلب");
      } else {
        router.refresh();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "network error");
    } finally {
      setBusy(null);
    }
  }

  if (!drafts.length) {
    return (
      <p className="text-sm text-[var(--text-muted)]">
        لا توجد مسودات بانتظار الاعتماد حاليًا.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {error ? (
        <div className="rounded border border-red-300 bg-red-50 p-3 text-sm text-red-800">
          {error}
        </div>
      ) : null}
      {drafts.map((d) => {
        const e = edit(d.id, d);
        return (
          <div
            key={d.id}
            className="space-y-3 rounded-lg border border-[var(--border)] p-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <div className="font-semibold">
                  {d.lead.fullName || "—"} · {d.lead.companyName || "—"}
                </div>
                <div className="text-sm text-[var(--text-muted)]">
                  {d.lead.email} · {d.lead.pipeline} ·{" "}
                  {d.lead.recommendedServiceKey || "no-service"}
                </div>
              </div>
              <div className="text-xs text-[var(--text-muted)]">
                QC {d.qcPassed ? "✓" : "✗"} · {d.locale}
              </div>
            </div>
            {d.lead.buyingIntentEvidence ? (
              <p className="text-sm text-[var(--text-muted)]">
                دليل النية: {d.lead.buyingIntentEvidence.slice(0, 280)}
              </p>
            ) : null}
            <label className="block text-sm">
              الموضوع
              <input
                className="mt-1 w-full rounded border border-[var(--border)] px-3 py-2"
                value={e.subject}
                onChange={(ev) =>
                  setEdits((prev) => ({
                    ...prev,
                    [d.id]: { ...e, subject: ev.target.value },
                  }))
                }
              />
            </label>
            <label className="block text-sm">
              نص الرسالة
              <textarea
                className="mt-1 min-h-[160px] w-full rounded border border-[var(--border)] px-3 py-2 font-mono text-xs"
                value={e.bodyText}
                onChange={(ev) =>
                  setEdits((prev) => ({
                    ...prev,
                    [d.id]: { ...e, bodyText: ev.target.value },
                  }))
                }
              />
            </label>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className="btn btn-primary"
                disabled={busy === d.id}
                onClick={() => void act(d.id, "approve", d)}
              >
                اعتماد
              </button>
              <button
                type="button"
                className="btn btn-ghost"
                disabled={busy === d.id}
                onClick={() => void act(d.id, "reject", d)}
              >
                رفض
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
