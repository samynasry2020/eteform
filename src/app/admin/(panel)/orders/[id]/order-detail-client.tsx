"use client";

import { useState, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import type { OrderStatus } from "@/lib/platform-types";
import { ORDER_STATUS_AR } from "@/lib/status-labels";
import { formatCurrency } from "@/lib/format";
import {
  parseBankIntro,
  BANK_INTRO_STATUS_AR,
  type BankIntroData,
} from "@/lib/bank-intro";

/* ── Types ──────────────────────────────────────────────────────── */

type OrderItem = {
  id: string;
  serviceId: string;
  serviceNameAr: string;
  price: number;
  locked?: boolean;
};

type OrderData = {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  totalAmount: number;
  currency: string;
  companyName: string;
  clientName: string;
  clientEmail: string;
  kycStatus: string;
  assignedStaffId: string | null;
  items: OrderItem[];
  invoice: { id: string; invoiceNumber: string; status: string } | null;
  payments: { id: string; gateway: string; amount: number; status: string }[];
  notes: string | null;
  adminNotes: string | null;
};

type Service = { id: string; nameAr: string; price: number; category: string };
type StaffMember = { id: string; name: string };

export type OrderDetailClientProps = {
  order: OrderData;
  services: Service[];
  staff: StaffMember[];
  legalTransitions: string[];
  userRole: string;
  userPermissions: string[];
  canDelete: boolean;
};

/* ── Constants ──────────────────────────────────────────────────── */

const CANCEL_REASONS = [
  "لا أحتاج الخدمة",
  "تغيّر الخطة",
  "خطأ في الطلب",
  "أخرى",
] as const;

const RESEND_OPTIONS = [
  { value: "invoice", label: "إرسال الفاتورة بالبريد" },
  { value: "payment_link", label: "رابط الدفع" },
  { value: "status_update", label: "تحديث حالة الطلب" },
] as const;

const PAYMENT_METHODS = [
  { value: "manual", label: "يدوي" },
] as const;

/* ── Helpers ────────────────────────────────────────────────────── */

function hasPermission(permissions: string[], perm: string): boolean {
  return permissions.includes(perm) || permissions.includes("*");
}

/* ── Component ──────────────────────────────────────────────────── */

export function OrderDetailClient({
  order,
  services,
  staff,
  legalTransitions,
  userRole,
  userPermissions,
  canDelete,
}: OrderDetailClientProps) {
  const router = useRouter();
  const [loading, setLoading] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  /* ── Toolbar visibility ──────────────────────────────────────── */

  const isTerminal = order.status === "CANCELLED" || order.status === "REFUNDED";
  const isEditable =
    order.status !== "CANCELLED" &&
    order.status !== "REFUNDED" &&
    order.status !== "COMPLETED";
  const isPrePayment =
    order.status === "PENDING" || order.status === "ON_HOLD";
  const isPaid =
    order.payments.some((p) => p.status === "COMPLETED") ||
    order.invoice?.status === "PAID";

  const canCancel = isPrePayment && legalTransitions.includes("CANCELLED");
  const canRefund =
    isPaid && hasPermission(userPermissions, "refunds");
  const canEdit = isEditable;

  /* ── API helper ──────────────────────────────────────────────── */

  const apiCall = useCallback(
    async (url: string, method: string, body?: unknown) => {
      setError(null);
      try {
        const res = await fetch(url, {
          method,
          headers: { "Content-Type": "application/json" },
          body: body ? JSON.stringify(body) : undefined,
        });
        const data = await res.json().catch(() => null);
        if (!res.ok || (data && !data.ok)) {
          throw new Error(
            data?.error || `خطأ في الخادم (${res.status})`,
          );
        }
        return data;
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "خطأ غير متوقع";
        setError(message);
        throw err;
      }
    },
    [],
  );

  const doTransition = useCallback(
    async (to: OrderStatus) => {
      setLoading("transition");
      try {
        await apiCall(
          `/api/admin/orders/${order.id}/cancel`,
          "POST",
          { reason: `حالة → ${ORDER_STATUS_AR[to]}`, to },
        );
        router.refresh();
      } catch {
        /* error set by apiCall */
      } finally {
        setLoading(null);
      }
    },
    [apiCall, order.id, router],
  );

  /* ── State ────────────────────────────────────────────────────── */

  const [showEdit, setShowEdit] = useState(false);
  const [showCancel, setShowCancel] = useState(false);
  const [showRefund, setShowRefund] = useState(false);
  const [showManualPay, setShowManualPay] = useState(false);
  const [confirmAction, setConfirmAction] = useState<{
    title: string;
    message: string;
    onConfirm: () => Promise<void>;
  } | null>(null);

  /* ── Section A: Action Toolbar ──────────────────────────────── */

  return (
    <div className="space-y-4" dir="rtl">
      {error ? (
        <div className="platform-kpi text-sm text-[var(--danger)]">
          {error}
        </div>
      ) : null}

      <div className="flex flex-wrap items-center gap-2">
        {/* 1. تغيير الحالة */}
        {legalTransitions.length > 0 && (
          <div className="relative">
            <select
              className="input max-w-[220px] text-sm"
              value=""
              onChange={(e) => {
                if (e.target.value) {
                  doTransition(e.target.value as OrderStatus);
                }
              }}
              disabled={loading === "transition"}
            >
              <option value="">تغيير الحالة…</option>
              {legalTransitions.map((s) => (
                <option key={s} value={s}>
                  {ORDER_STATUS_AR[s as OrderStatus] || s}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* 2. تعديل الطلب */}
        {canEdit && (
          <button
            className="btn btn-ghost px-3 py-2 text-sm"
            onClick={() => setShowEdit(!showEdit)}
          >
            {showEdit ? "إغلاق التعديل" : "تعديل الطلب"}
          </button>
        )}

        {/* 3. إلغاء الطلب */}
        {canCancel && (
          <button
            className="btn btn-danger px-3 py-2 text-sm"
            onClick={() => setShowCancel(true)}
          >
            إلغاء الطلب
          </button>
        )}

        {/* 3b. حذف الطلب */}
        {canDelete && (
          <button
            className="btn btn-danger px-3 py-2 text-sm"
            onClick={() =>
              setConfirmAction({
                title: "حذف الطلب نهائياً",
                message: `سيتم حذف الطلب ${order.orderNumber} نهائياً — لا يمكن التراجع عن هذا الإجراء.`,
                onConfirm: async () => {
                  await apiCall(`/api/admin/orders/${order.id}/delete`, "DELETE");
                  router.push("/admin/orders");
                },
              })
            }
          >
            حذف الطلب
          </button>
        )}

        {/* 4. تسجيل دفعة يدوية */}
        {order.invoice && order.invoice.status !== "PAID" && (
          <button
            className="btn btn-gold px-3 py-2 text-sm"
            onClick={() => setShowManualPay(true)}
          >
            تسجيل دفعة يدوية
          </button>
        )}

        {/* 5. استرداد */}
        {canRefund && (
          <button
            className="btn btn-outline-gold px-3 py-2 text-sm"
            onClick={() => setShowRefund(true)}
          >
            استرداد
          </button>
        )}

        {/* 6. إعادة إرسال */}
        <ResendDropdown
          orderId={order.id}
          loading={loading}
          setLoading={setLoading}
          setError={setError}
          router={router}
        />

        {/* 7. تعيين موظف */}
        <AssignDropdown
          orderId={order.id}
          staff={staff}
          currentStaffId={order.assignedStaffId}
          loading={loading}
          setLoading={setLoading}
          setError={setError}
          router={router}
        />
      </div>

      {/* 8. ملاحظة داخلية */}
      <NoteSection
        orderId={order.id}
        existingNotes={order.adminNotes}
        loading={loading}
        setLoading={setLoading}
        setError={setError}
        router={router}
      />

      {/* 9. تعريف بنكي */}
      <BankIntroSection
        orderId={order.id}
        adminNotes={order.adminNotes}
        loading={loading}
        setLoading={setLoading}
        setError={setError}
        router={router}
      />

      {/* ── Section B: Edit Panel ────────────────────────────────── */}
      {showEdit && (
        <EditPanel
          orderId={order.id}
          items={order.items}
          services={services}
          totalAmount={order.totalAmount}
          loading={loading}
          setLoading={setLoading}
          setError={setError}
          router={router}
        />
      )}

      {/* ── Section C: Dialogs ────────────────────────────────────── */}
      {showCancel && (
        <CancelDialog
          orderId={order.id}
          onClose={() => setShowCancel(false)}
          onSuccess={() => {
            setShowCancel(false);
            router.refresh();
          }}
          apiCall={apiCall}
          setLoading={setLoading}
        />
      )}

      {showRefund && (
        <RefundDialog
          orderId={order.id}
          totalAmount={order.totalAmount}
          onClose={() => setShowRefund(false)}
          onSuccess={() => {
            setShowRefund(false);
            router.refresh();
          }}
          apiCall={apiCall}
          setLoading={setLoading}
        />
      )}

      {showManualPay && (
        <ManualPaymentDialog
          orderId={order.id}
          invoiceTotal={order.totalAmount}
          onClose={() => setShowManualPay(false)}
          onSuccess={() => {
            setShowManualPay(false);
            router.refresh();
          }}
          apiCall={apiCall}
          setLoading={setLoading}
        />
      )}

      {confirmAction && (
        <ConfirmDialog
          title={confirmAction.title}
          message={confirmAction.message}
          onConfirm={confirmAction.onConfirm}
          onClose={() => setConfirmAction(null)}
        />
      )}
    </div>
  );
}

/* ── Sub-components ───────────────────────────────────────────── */

/* Resend dropdown */
function ResendDropdown({
  orderId,
  loading,
  setLoading,
  setError,
  router,
}: {
  orderId: string;
  loading: string | null;
  setLoading: (v: string | null) => void;
  setError: (v: string | null) => void;
  router: ReturnType<typeof useRouter>;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const handleResend = async (type: string) => {
    setOpen(false);
    setLoading("resend");
    setError(null);
    try {
      const res = await fetch(`/api/admin/orders/${orderId}/resend`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || (data && !data.ok)) {
        throw new Error(data?.error || "خطأ في إعادة الإرسال");
      }
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "خطأ غير متوقع");
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="relative" ref={ref}>
      <button
        className="btn btn-ghost px-3 py-2 text-sm"
        onClick={() => setOpen(!open)}
        disabled={loading !== null}
      >
        إعادة إرسال ▾
      </button>
      {open && (
        <div className="absolute top-full z-50 mt-1 w-56 rounded-lg border border-[var(--border)] bg-[var(--bg-card)] shadow-lg">
          {RESEND_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              className="block w-full px-4 py-2 text-right text-sm hover:bg-[var(--bg-surface)]"
              onClick={() => handleResend(opt.value)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* Assign dropdown */
function AssignDropdown({
  orderId,
  staff,
  currentStaffId,
  loading,
  setLoading,
  setError,
  router,
}: {
  orderId: string;
  staff: StaffMember[];
  currentStaffId: string | null;
  loading: string | null;
  setLoading: (v: string | null) => void;
  setError: (v: string | null) => void;
  router: ReturnType<typeof useRouter>;
}) {
  const handleAssign = async (staffId: string) => {
    setLoading("assign");
    setError(null);
    try {
      const res = await fetch(`/api/admin/orders/${orderId}/assign`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ staffId: staffId || null }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || (data && !data.ok)) {
        throw new Error(data?.error || "خطأ في التعيين");
      }
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "خطأ غير متوقع");
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <select
        className="input max-w-[200px] text-sm"
        value={currentStaffId || ""}
        onChange={(e) => handleAssign(e.target.value)}
        disabled={loading === "assign"}
      >
        <option value="">تعيين موظف…</option>
        {staff.map((s) => (
          <option key={s.id} value={s.id}>
            {s.name}
          </option>
        ))}
      </select>
    </div>
  );
}

/* Note section */
function NoteSection({
  orderId,
  existingNotes,
  loading,
  setLoading,
  setError,
  router,
}: {
  orderId: string;
  existingNotes: string | null;
  loading: string | null;
  setLoading: (v: string | null) => void;
  setError: (v: string | null) => void;
  router: ReturnType<typeof useRouter>;
}) {
  const [content, setContent] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (!content.trim()) return;
    setSaving(true);
    setError(null);
    try {
      const res = await fetch(`/api/admin/orders/${orderId}/note`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: content.trim() }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || (data && !data.ok)) {
        throw new Error(data?.error || "خطأ في حفظ الملاحظة");
      }
      setContent("");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "خطأ غير متوقع");
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="platform-kpi space-y-3">
      <h2 className="text-lg font-bold">ملاحظة داخلية</h2>
      {existingNotes ? (
        <pre className="whitespace-pre-wrap rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] px-3 py-2 text-xs text-[var(--text-secondary)]">
          {existingNotes
            .replace(/<<<BANK_INTRO>>>[\s\S]*?<<<END_BANK_INTRO>>>/g, "")
            .trim() || "—"}
        </pre>
      ) : null}
      <div className="flex gap-2">
        <textarea
          className="input min-h-16 flex-1 text-sm"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="اكتب ملاحظة داخلية…"
          dir="rtl"
        />
      </div>
      <button
        className="btn btn-ghost px-3 py-1.5 text-sm"
        onClick={handleSave}
        disabled={saving || !content.trim()}
      >
        {saving ? "جاري الحفظ…" : "حفظ الملاحظة"}
      </button>
    </section>
  );
}

function BankIntroSection({
  orderId,
  adminNotes,
  loading,
  setLoading,
  setError,
  router,
}: {
  orderId: string;
  adminNotes: string | null;
  loading: string | null;
  setLoading: (v: string | null) => void;
  setError: (v: string | null) => void;
  router: ReturnType<typeof useRouter>;
}) {
  const existing = parseBankIntro(adminNotes);
  const [provider, setProvider] = useState<BankIntroData["provider"]>(
    existing?.provider || "None",
  );
  const [status, setStatus] = useState<BankIntroData["status"]>(
    existing?.status || "NOT_STARTED",
  );
  const [ref, setRef] = useState(existing?.ref || "");
  const [notes, setNotes] = useState(existing?.notes || "");
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    setLoading("bank-intro");
    setError(null);
    try {
      const res = await fetch(`/api/admin/orders/${orderId}/bank-intro`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ provider, status, ref, notes }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || (data && !data.ok)) {
        throw new Error(data?.error || "تعذّر حفظ تعريف البنك");
      }
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "خطأ غير متوقع");
    } finally {
      setSaving(false);
      setLoading(null);
    }
  };

  return (
    <section className="platform-kpi space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-bold">تعريف بنكي (Wise Business أو Revolut Business)</h2>
        {existing ? (
          <span className="platform-badge platform-badge--ok text-xs">
            {BANK_INTRO_STATUS_AR[existing.status]} · {existing.provider}
          </span>
        ) : (
          <span className="platform-badge text-xs">غير محدّث</span>
        )}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-sm">
          المزوّد
          <select
            className="input mt-1"
            value={provider}
            onChange={(e) =>
              setProvider(e.target.value as BankIntroData["provider"])
            }
          >
            <option value="None">لم يُحدَّد</option>
            <option value="Wise">Wise</option>
            <option value="Revolut">Revolut</option>
            <option value="Other">أخرى</option>
          </select>
        </label>
        <label className="text-sm">
          الحالة
          <select
            className="input mt-1"
            value={status}
            onChange={(e) =>
              setStatus(e.target.value as BankIntroData["status"])
            }
          >
            {(Object.keys(BANK_INTRO_STATUS_AR) as BankIntroData["status"][]).map(
              (k) => (
                <option key={k} value={k}>
                  {BANK_INTRO_STATUS_AR[k]}
                </option>
              ),
            )}
          </select>
        </label>
        <label className="text-sm">
          مرجع / رقم الحالة
          <input
            className="input mt-1"
            dir="ltr"
            value={ref}
            onChange={(e) => setRef(e.target.value)}
            placeholder="اختياري"
          />
        </label>
        <label className="text-sm">
          ملاحظات
          <input
            className="input mt-1"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="تفاصيل قصيرة"
          />
        </label>
      </div>
      <button
        className="btn btn-outline-gold px-3 py-1.5 text-sm"
        onClick={handleSave}
        disabled={saving || loading === "bank-intro"}
      >
        {saving ? "جاري الحفظ…" : "حفظ تعريف البنك"}
      </button>
    </section>
  );
}

/* ── Edit Panel ────────────────────────────────────────────────── */

function EditPanel({
  orderId,
  items: initialItems,
  services,
  totalAmount: initialTotal,
  loading,
  setLoading,
  setError,
  router,
}: {
  orderId: string;
  items: OrderItem[];
  services: Service[];
  totalAmount: number;
  loading: string | null;
  setLoading: (v: string | null) => void;
  setError: (v: string | null) => void;
  router: ReturnType<typeof useRouter>;
}) {
  const [items, setItems] = useState<OrderItem[]>(initialItems);
  const [toRemove, setToRemove] = useState<string[]>([]);
  const [toAdjust, setToAdjust] = useState<
    Record<string, number>
  >({});
  const [addServiceId, setAddServiceId] = useState("");
  const [addPrice, setAddPrice] = useState("");
  const [toAdd, setToAdd] = useState<
    { serviceId: string; serviceNameAr: string; price: number }[]
  >([]);

  const originalTotal = initialTotal;

  const currentTotal =
    items
      .filter((i) => !toRemove.includes(i.id))
      .reduce(
        (sum, i) => sum + (toAdjust[i.id] ?? i.price),
        0,
      ) +
    toAdd.reduce((sum, a) => sum + a.price, 0);

  const diff = currentTotal - originalTotal;

  const handleAdd = () => {
    if (!addServiceId) return;
    const svc = services.find((s) => s.id === addServiceId);
    if (!svc) return;
    setToAdd((prev) => [
      ...prev,
      {
        serviceId: svc.id,
        serviceNameAr: svc.nameAr,
        price: Number(addPrice) || svc.price,
      },
    ]);
    setAddServiceId("");
    setAddPrice("");
  };

  const handleRemoveAdded = (idx: number) => {
    setToAdd((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSave = async () => {
    setLoading("edit");
    setError(null);
    try {
      const body = {
        items: {
          add: toAdd.map((a) => ({
            serviceId: a.serviceId,
            price: a.price,
          })),
          remove: toRemove,
          adjustPrices: Object.entries(toAdjust).map(
            ([itemId, newPrice]) => ({
              itemId,
              newPrice,
            }),
          ),
        },
      };

      if (
        body.items.add.length === 0 &&
        body.items.remove.length === 0 &&
        body.items.adjustPrices.length === 0
      ) {
        return;
      }

      const res = await fetch(`/api/admin/orders/${orderId}/edit`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || (data && !data.ok)) {
        throw new Error(data?.error || "خطأ في تعديل الطلب");
      }
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "خطأ غير متوقع");
    } finally {
      setLoading(null);
    }
  };

  return (
    <section className="platform-kpi space-y-4">
      <h2 className="text-xl font-bold">تعديل الطلب</h2>

      {/* Current items */}
      <div className="overflow-x-auto">
        <table className="platform-table">
          <thead>
            <tr>
              <th>الخدمة</th>
              <th>السعر</th>
              <th>السعر الجديد</th>
              <th>إجراء</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => {
              const removed = toRemove.includes(item.id);
              return (
                <tr
                  key={item.id}
                  className={
                    removed
                      ? "opacity-40 line-through"
                      : ""
                  }
                >
                  <td>
                    {item.serviceNameAr}
                    {item.locked ? (
                      <span className="me-2 platform-badge platform-badge--info text-xs">
                        🔒 مقفل — تأسيس مُسلّم لـ CH
                      </span>
                    ) : null}
                  </td>
                  <td>{formatCurrency(item.price)}</td>
                  <td>
                    {!removed && !item.locked ? (
                      <input
                        className="input w-28 text-sm"
                        type="number"
                        min="0"
                        step="0.01"
                        dir="ltr"
                        value={
                          toAdjust[item.id] !== undefined
                            ? toAdjust[item.id]
                            : item.price
                        }
                        onChange={(e) => {
                          const v = parseFloat(e.target.value);
                          if (!isNaN(v) && v >= 0) {
                            setToAdjust((prev) => ({
                              ...prev,
                              [item.id]: v,
                            }));
                          }
                        }}
                      />
                    ) : (
                      formatCurrency(
                        toAdjust[item.id] ?? item.price,
                      )
                    )}
                  </td>
                  <td>
                    {!removed && !item.locked ? (
                      <button
                        className="btn btn-ghost px-2 py-1 text-xs text-[var(--danger)]"
                        onClick={() =>
                          setToRemove((prev) => [
                            ...prev,
                            item.id,
                          ])
                        }
                      >
                        حذف
                      </button>
                    ) : removed ? (
                      <button
                        className="btn btn-ghost px-2 py-1 text-xs"
                        onClick={() =>
                          setToRemove((prev) =>
                            prev.filter((id) => id !== item.id),
                          )
                        }
                      >
                        استعادة
                      </button>
                    ) : null}
                  </td>
                </tr>
              );
            })}

            {/* Newly added items */}
            {toAdd.map((a, idx) => (
              <tr
                key={`add-${idx}`}
                className="border-t border-[var(--border)]"
              >
                <td className="text-[var(--success)]">
                  {a.serviceNameAr}{" "}
                  <span className="platform-badge platform-badge--ok text-xs">
                    جديد
                  </span>
                </td>
                <td>{formatCurrency(a.price)}</td>
                <td>—</td>
                <td>
                  <button
                    className="btn btn-ghost px-2 py-1 text-xs text-[var(--danger)]"
                    onClick={() => handleRemoveAdded(idx)}
                  >
                    حذف
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add service */}
      <div className="flex flex-wrap items-end gap-3 border-t border-[var(--border)] pt-4">
        <label className="text-sm">
          إضافة خدمة
          <select
            className="input mt-2"
            value={addServiceId}
            onChange={(e) => {
              setAddServiceId(e.target.value);
              const svc = services.find(
                (s) => s.id === e.target.value,
              );
              if (svc) setAddPrice(String(svc.price));
            }}
          >
            <option value="">— اختر خدمة —</option>
            {services.map((s) => (
              <option key={s.id} value={s.id}>
                {s.nameAr} — {formatCurrency(s.price)}
              </option>
            ))}
          </select>
        </label>
        {addServiceId && (
          <label className="text-sm">
            السعر
            <input
              className="input mt-2 w-28"
              type="number"
              min="0"
              step="0.01"
              dir="ltr"
              value={addPrice}
              onChange={(e) => setAddPrice(e.target.value)}
            />
          </label>
        )}
        {addServiceId && (
          <button
            className="btn btn-ghost px-3 py-2 text-sm"
            onClick={handleAdd}
          >
            إضافة
          </button>
        )}
      </div>

      {/* Total summary */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
        <div className="text-sm">
          <span className="text-[var(--text-secondary)]">
            المجموع الأصلي:{" "}
          </span>
          <span className="font-semibold">
            {formatCurrency(originalTotal)}
          </span>
          <span className="mx-3 text-[var(--text-muted)]">→</span>
          <span className="text-[var(--text-secondary)]">
            المجموع الجديد:{" "}
          </span>
          <span className="font-semibold">
            {formatCurrency(currentTotal)}
          </span>
          {diff !== 0 && (
            <span
              className={`me-3 text-sm font-bold ${
                diff > 0
                  ? "text-[var(--warning)]"
                  : "text-[var(--success)]"
              }`}
            >
              {diff > 0 ? "+" : ""}
              {formatCurrency(diff)}
            </span>
          )}
          {diff > 0 && (
            <span className="text-xs text-[var(--text-muted)]">
              (فاتورة مكملة)
            </span>
          )}
          {diff < 0 && (
            <span className="text-xs text-[var(--text-muted)]">
              (إشعار دائن)
            </span>
          )}
        </div>

        <button
          className="btn btn-gold px-4 py-2 text-sm"
          onClick={handleSave}
          disabled={loading === "edit"}
        >
          {loading === "edit" ? "جاري الحفظ…" : "حفظ التعديلات"}
        </button>
      </div>
    </section>
  );
}

/* ── Cancel Dialog ─────────────────────────────────────────────── */

function CancelDialog({
  orderId,
  onClose,
  onSuccess,
  apiCall,
  setLoading,
}: {
  orderId: string;
  onClose: () => void;
  onSuccess: () => void;
  apiCall: (url: string, method: string, body?: unknown) => Promise<unknown>;
  setLoading: (v: string | null) => void;
}) {
  const [reason, setReason] = useState<string>(CANCEL_REASONS[0]);
  const [detail, setDetail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      await apiCall(`/api/admin/orders/${orderId}/cancel`, "POST", {
        reason,
        reasonDetail: detail.trim() || undefined,
      });
      onSuccess();
    } catch {
      /* error handled by apiCall */
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      open
      className="fixed inset-0 z-50 m-auto h-auto w-full max-w-lg rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-0 shadow-2xl backdrop:bg-black/50"
    >
      <div className="p-6 space-y-4">
        <h2 className="text-xl font-bold text-[var(--danger)]">
          إلغاء الطلب
        </h2>
        <p className="text-sm text-[var(--text-secondary)]">
          هل أنت متأكد من إلغاء الطلب؟ هذا الإجراء لا يمكن التراجع عنه.
        </p>

        <label className="text-sm">
          سبب الإلغاء
          <select
            className="input mt-2"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          >
            {CANCEL_REASONS.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </label>

        <label className="text-sm">
          تفاصيل إضافية (اختياري)
          <textarea
            className="input mt-2 min-h-20"
            value={detail}
            onChange={(e) => setDetail(e.target.value)}
            placeholder="أي تفاصيل إضافية…"
            dir="rtl"
          />
        </label>

        <div className="flex justify-end gap-2 pt-2">
          <button
            className="btn btn-ghost px-4 py-2 text-sm"
            onClick={onClose}
            disabled={submitting}
          >
            إلغاء
          </button>
          <button
            className="btn btn-danger px-4 py-2 text-sm"
            onClick={handleSubmit}
            disabled={submitting}
          >
            {submitting ? "جاري الإلغاء…" : "تأكيد الإلغاء"}
          </button>
        </div>
      </div>
    </dialog>
  );
}

/* ── Refund Dialog ─────────────────────────────────────────────── */

function RefundDialog({
  orderId,
  totalAmount,
  onClose,
  onSuccess,
  apiCall,
  setLoading,
}: {
  orderId: string;
  totalAmount: number;
  onClose: () => void;
  onSuccess: () => void;
  apiCall: (url: string, method: string, body?: unknown) => Promise<unknown>;
  setLoading: (v: string | null) => void;
}) {
  const [isPartial, setIsPartial] = useState(false);
  const [amount, setAmount] = useState("");
  const [reason, setReason] = useState("");
  const [toCredit, setToCredit] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!reason.trim()) return;
    setSubmitting(true);
    try {
      const body: Record<string, unknown> = {
        reason: reason.trim(),
        toCredit,
      };
      if (isPartial && amount) {
        body.amount = parseFloat(amount);
      }
      await apiCall(
        `/api/admin/orders/${orderId}/refund`,
        "POST",
        body,
      );
      onSuccess();
    } catch {
      /* error handled */
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <dialog
      open
      className="fixed inset-0 z-50 m-auto h-auto w-full max-w-lg rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-0 shadow-2xl backdrop:bg-black/50"
    >
      <div className="p-6 space-y-4">
        <h2 className="text-xl font-bold">استرداد الأموال</h2>

        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm">
            <input
              type="radio"
              name="refundType"
              checked={!isPartial}
              onChange={() => setIsPartial(false)}
            />
            استرداد كامل ({formatCurrency(totalAmount)})
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="radio"
              name="refundType"
              checked={isPartial}
              onChange={() => setIsPartial(true)}
            />
            استرداد جزئي
          </label>
        </div>

        {isPartial && (
          <label className="text-sm">
            المبلغ
            <input
              className="input mt-2 w-full"
              type="number"
              min="0.01"
              step="0.01"
              dir="ltr"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder={`الحد الأقصى: ${formatCurrency(totalAmount)}`}
            />
          </label>
        )}

        <label className="text-sm">
          السبب
          <input
            className="input mt-2 w-full"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="سبب الاسترداد…"
            dir="rtl"
          />
        </label>

        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={toCredit}
            onChange={(e) => setToCredit(e.target.checked)}
          />
          تحويل للمحفظة (دائن) بدلاً من استرداد نقدي
        </label>

        <div className="flex justify-end gap-2 pt-2">
          <button
            className="btn btn-ghost px-4 py-2 text-sm"
            onClick={onClose}
            disabled={submitting}
          >
            إلغاء
          </button>
          <button
            className="btn btn-danger px-4 py-2 text-sm"
            onClick={handleSubmit}
            disabled={submitting || !reason.trim()}
          >
            {submitting ? "جاري المعالجة…" : "تأكيد الاسترداد"}
          </button>
        </div>
      </div>
    </dialog>
  );
}

/* ── Manual Payment Dialog ─────────────────────────────────────── */

function ManualPaymentDialog({
  orderId,
  invoiceTotal,
  onClose,
  onSuccess,
  apiCall,
  setLoading,
}: {
  orderId: string;
  invoiceTotal: number;
  onClose: () => void;
  onSuccess: () => void;
  apiCall: (url: string, method: string, body?: unknown) => Promise<unknown>;
  setLoading: (v: string | null) => void;
}) {
  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState("manual");
  const [reference, setReference] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    const num = parseFloat(amount);
    if (!num || num <= 0) return;
    setSubmitting(true);
    try {
      await apiCall(
        `/api/admin/orders/${orderId}/manual-payment`,
        "POST",
        {
          amount: num,
          method,
          reference: reference.trim() || undefined,
        },
      );
      onSuccess();
    } catch {
      /* error handled */
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <dialog
      open
      className="fixed inset-0 z-50 m-auto h-auto w-full max-w-lg rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-0 shadow-2xl backdrop:bg-black/50"
    >
      <div className="p-6 space-y-4">
        <h2 className="text-xl font-bold">تسجيل دفعة يدوية</h2>

        <label className="text-sm">
          المبلغ (£)
          <input
            className="input mt-2 w-full"
            type="number"
            min="0.01"
            step="0.01"
            dir="ltr"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </label>

        <label className="text-sm">
          طريقة الدفع
          <select
            className="input mt-2 w-full"
            value={method}
            onChange={(e) => setMethod(e.target.value)}
          >
            {PAYMENT_METHODS.map((m) => (
              <option key={m.value} value={m.value}>
                {m.label}
              </option>
            ))}
          </select>
        </label>

        <label className="text-sm">
          المرجع (اختياري)
          <input
            className="input mt-2 w-full"
            value={reference}
            onChange={(e) => setReference(e.target.value)}
            placeholder="رقم المرجع أو البيان…"
            dir="ltr"
          />
        </label>

        <div className="flex justify-end gap-2 pt-2">
          <button
            className="btn btn-ghost px-4 py-2 text-sm"
            onClick={onClose}
            disabled={submitting}
          >
            إلغاء
          </button>
          <button
            className="btn btn-gold px-4 py-2 text-sm"
            onClick={handleSubmit}
            disabled={submitting || !amount || parseFloat(amount) <= 0}
          >
            {submitting ? "جاري الحفظ…" : "تأكيد الدفع"}
          </button>
        </div>
      </div>
    </dialog>
  );
}

/* ── Confirm Dialog (generic destructive) ──────────────────────── */

function ConfirmDialog({
  title,
  message,
  onConfirm,
  onClose,
}: {
  title: string;
  message: string;
  onConfirm: () => Promise<void>;
  onClose: () => void;
}) {
  const [input, setInput] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleConfirm = async () => {
    setSubmitting(true);
    try {
      await onConfirm();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <dialog
      open
      className="fixed inset-0 z-50 m-auto h-auto w-full max-w-md rounded-xl border border-[var(--danger)] bg-[var(--bg-card)] p-0 shadow-2xl backdrop:bg-black/50"
    >
      <div className="p-6 space-y-4">
        <h2 className="text-xl font-bold text-[var(--danger)]">
          {title}
        </h2>
        <p className="text-sm text-[var(--text-secondary)]">
          {message}
        </p>
        <label className="text-sm">
          اكتب &quot;تأكيد&quot; للمتابعة
          <input
            className="input mt-2 w-full"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            dir="rtl"
            placeholder="تأكيد"
          />
        </label>
        <div className="flex justify-end gap-2 pt-2">
          <button
            className="btn btn-ghost px-4 py-2 text-sm"
            onClick={onClose}
            disabled={submitting}
          >
            إلغاء
          </button>
          <button
            className="btn btn-danger px-4 py-2 text-sm"
            onClick={handleConfirm}
            disabled={submitting || input !== "تأكيد"}
          >
            {submitting ? "جاري…" : "تأكيد"}
          </button>
        </div>
      </div>
    </dialog>
  );
}
