import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import type { Prisma } from "@prisma/client";
import { requirePermission } from "@/server/auth/guards";
import {
  createInvoiceForOrder,
  getAdminOrder,
  isOrderStatus,
  ORDER_STATUSES,
  ORDER_STATUS_AR,
  adminOrderStatusLabel,
  updateOrderStatus,
  type AdminOrderDocument,
  type AdminOrderHistory,
  type AdminOrderItem,
} from "@/server/services/admin";
import {
  attachOrderDocument,
  cancelDocumentRequest,
  createDocumentRequest,
  deleteDocument,
  DOCUMENT_REQUEST_STATUS_AR,
  DOCUMENT_TYPE_AR,
  DOCUMENT_TYPES,
  documentDownloadHref,
  isDocumentType,
  listDocumentRequestsForOrder,
} from "@/server/services/documents";
import { verifyOrderKyc, rejectOrderKyc } from "@/server/services/kyc";
import { getLegalTransitions } from "@/server/services/order-transitions";
import { checkOrderDeleteEligibility } from "@/server/services/order-delete";
import { isFullAdmin } from "@/server/auth/permissions";
import { KYC_STATUS_AR } from "@/lib/status-labels";
import { OrderDetailClient } from "./order-detail-client";
import { ChOnlineFilingPanel } from "@/components/admin/ch-online-filing-panel";
import { UsaEntityMachineSubmitButton } from "@/components/admin/usa-entitymachine-submit-button";
import {
  PersonaIdvCell,
  type PersonaIdvState,
} from "@/components/admin/persona-idv-cell";
import { formatDate } from "@/lib/dates";
import { siteConfig } from "@/lib/site";
import { prisma } from "@/server/db/prisma";
import { isNextRedirect } from "@/lib/is-next-redirect";
import { formatCurrency } from "@/lib/format";
import { getCompaniesHouseFilingPublicStatus } from "@/server/services/companies-house-filing";
import {
  TRADEMARK_CERTIFICATE_SLOTS,
  TRADEMARK_FINAL_CERT_SLOT,
  isTrademarkCertificateSlot,
} from "@/lib/trademark-execution-path";

const PAYMENT_METHOD_OPTIONS = [
  { value: "stripe", label: "بطاقة (سترايب)" },
  { value: "paypal", label: "PayPal" },
  { value: "manual", label: "يدوي / أخرى" },
];

type PageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string; ok?: string }>;
};

function banner(message: string, tone: "error" | "ok" = "error") {
  const cls =
    tone === "ok"
      ? "platform-kpi text-sm text-[var(--success)]"
      : "platform-kpi text-sm text-[var(--danger)]";
  return <div className={cls}>{message}</div>;
}

export default async function AdminOrderDetailPage({
  params,
  searchParams,
}: PageProps) {
  await requirePermission("orders");
  const { id } = await params;
  const sp = await searchParams;
  const order = await getAdminOrder(id);
  if (!order) notFound();

  const linkedPhones = await prisma.phoneNumber.findMany({
    where: {
      OR: [{ orderId: id }, { pendingRenewalOrderId: id }],
    },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      e164: true,
      status: true,
      routingStatus: true,
      countryName: true,
      countryIso: true,
      nextBillingAt: true,
      cancelRequestedAt: true,
    },
  });

  const [packageCustomFieldDefs, serviceCustomFieldDefs, serviceAgreement, tenancyAgreement] =
    await Promise.all([
    order.package
      ? prisma.packageCustomField.findMany({
          where: { packageId: order.package.id },
        })
      : Promise.resolve([]),
    prisma.serviceCustomField.findMany({
      where: { serviceId: { in: order.items.map((i) => i.service.id) } },
    }),
    order.notes?.includes("[wallet-topup]")
      ? Promise.resolve(null)
      : prisma.serviceAgreement.findUnique({
          where: { orderId: order.id },
          include: { document: { select: { id: true, fileUrl: true } } },
        }),
    order.notes?.includes("[wallet-topup]")
      ? Promise.resolve(null)
      : prisma.tenancyAgreement.findUnique({
          where: { orderId: order.id },
          include: {
            documentEn: { select: { id: true, fileUrl: true } },
            documentAr: { select: { id: true, fileUrl: true } },
          },
        }),
  ]);
  const customFieldLabelById = new Map([
    ...packageCustomFieldDefs.map((f): [string, string] => [f.id, f.labelAr]),
    ...serviceCustomFieldDefs.map((f): [string, string] => [f.id, f.labelAr]),
  ]);

  async function ensureContractAction() {
    "use server";
    const s = await requirePermission("orders");
    const { adminCreateAgreementForOrder } = await import(
      "@/server/services/service-agreement"
    );
    try {
      const a = await adminCreateAgreementForOrder(id, s.user.id);
      revalidatePath(`/admin/orders/${id}`);
      revalidatePath("/admin/contracts");
      redirect(
        `/admin/contracts/${a.id}?ok=${encodeURIComponent("تم تجهيز العقد")}`,
      );
    } catch (error) {
      if (isNextRedirect(error)) throw error;
      const message =
        error instanceof Error ? error.message : "تعذّر إنشاء العقد";
      redirect(`/admin/orders/${id}?error=${encodeURIComponent(message)}`);
    }
  }

  async function issueTenancyAction() {
    "use server";
    const s = await requirePermission("orders");
    const { issueTenancyAgreement } = await import(
      "@/server/services/tenancy-agreement"
    );
    try {
      const a = await issueTenancyAgreement(id, s.user.id);
      revalidatePath(`/admin/orders/${id}`);
      revalidatePath("/admin/tenancies");
      redirect(
        `/admin/tenancies/${a.id}?ok=${encodeURIComponent("تم إصدار عقد الإيجار EN+AR")}`,
      );
    } catch (error) {
      if (isNextRedirect(error)) throw error;
      const message =
        error instanceof Error ? error.message : "تعذّر إصدار عقد الإيجار";
      redirect(`/admin/orders/${id}?error=${encodeURIComponent(message)}`);
    }
  }

  async function saveDirectorPersonalCodes(formData: FormData) {
    "use server";
    const s = await requirePermission("orders");
    const current = await prisma.order.findUnique({
      where: { id },
      select: { directors: true },
    });
    const currentDirectors = Array.isArray(current?.directors)
      ? (current!.directors as Array<Record<string, unknown>>)
      : [];
    if (!currentDirectors.length) {
      redirect(
        `/admin/orders/${id}?error=${encodeURIComponent("لا يوجد مديرون لتحديث Personal Code")}`,
      );
    }
    const acspConfigured = Boolean(
      (process.env.CH_ACSP_NUMBER || "").trim() &&
        (process.env.CH_ACSP_NAME || "").trim(),
    );
    const now = new Date().toISOString();
    const updated = currentDirectors.map((d, i) => {
      const raw = String(formData.get(`director_personal_code_${i}`) || "")
        .trim()
        .toUpperCase();
      const cleaned = raw.replace(/[^A-Z0-9-]/g, "");
      const sourceRaw = String(
        formData.get(`director_verification_source_${i}`) || "",
      );
      const source: "gov_uk_one_login" | "acsp_eteform" =
        sourceRaw === "acsp_eteform" && acspConfigured
          ? "acsp_eteform"
          : "gov_uk_one_login";
      const prev = d as Record<string, unknown>;
      const wasAcsp = prev.verification_source === "acsp_eteform";
      const acspTs =
        source === "acsp_eteform" && !wasAcsp ? now : prev.acsp_verified_at;
      const acspBy =
        source === "acsp_eteform" && !wasAcsp ? s.user.id : prev.acsp_verified_by;
      return {
        ...prev,
        personal_code: cleaned,
        verification_source: source,
        acsp_verified_at: source === "acsp_eteform" ? acspTs : undefined,
        acsp_verified_by: source === "acsp_eteform" ? acspBy : undefined,
      };
    });
    await prisma.order.update({
      where: { id },
      data: { directors: updated as unknown as Prisma.InputJsonValue },
    });
    revalidatePath(`/admin/orders/${id}`);
    redirect(
      `/admin/orders/${id}?ok=${encodeURIComponent("تم حفظ Personal Code وبيانات التحقق")}#directors`,
    );
  }

  async function saveStatus(formData: FormData) {
    "use server";
    const s = await requirePermission("orders");
    const statusRaw = String(formData.get("status") || "");
    if (!isOrderStatus(statusRaw)) {
      redirect(`/admin/orders/${id}?error=${encodeURIComponent("حالة غير صالحة")}`);
    }

    const updated = await updateOrderStatus({
      orderId: id,
      status: statusRaw,
      note: String(formData.get("note") || "").trim() || undefined,
      adminId: s.user.id,
      companiesHouseRef: String(formData.get("companiesHouseRef") || ""),
      externalFilingRef: String(formData.get("externalFilingRef") || ""),
      adminNotes: String(formData.get("adminNotes") || ""),
      incorporationDate: String(formData.get("incorporationDate") || ""),
      registeredAddress: String(formData.get("registeredAddress") || ""),
      certificateUrl: String(formData.get("certificateUrl") || ""),
    });

    if (!updated) {
      redirect(
        `/admin/orders/${id}?error=${encodeURIComponent("تعذّر تحديث الطلب")}`,
      );
    }

    revalidatePath(`/admin/orders/${id}`);
    revalidatePath("/admin/orders");
    revalidatePath("/admin");
    redirect(`/admin/orders/${id}?ok=${encodeURIComponent("تم حفظ التحديث")}`);
  }

  async function saveTrademarkNumber(formData: FormData) {
    "use server";
    const s = await requirePermission("orders");
    const raw = String(formData.get("tradeMarkNumber") || "")
      .trim()
      .toUpperCase()
      .replace(/\s+/g, "");
    const existing = await prisma.order.findUnique({
      where: { id },
      select: { status: true, externalFilingRef: true },
    });
    if (!existing) {
      redirect(`/admin/orders/${id}?error=${encodeURIComponent("الطلب غير موجود")}`);
    }
    const updated = await updateOrderStatus({
      orderId: id,
      status: existing.status,
      adminId: s.user.id,
      externalFilingRef: raw || "",
      note: raw
        ? `UKIPO trade mark number ${raw}`
        : "Cleared UKIPO trade mark number",
    });
    if (!updated) {
      redirect(
        `/admin/orders/${id}?error=${encodeURIComponent("تعذّر حفظ رقم العلامة")}`,
      );
    }
    revalidatePath(`/admin/orders/${id}`);
    revalidatePath(`/dashboard/orders/${id}`);
    redirect(
      `/admin/orders/${id}?ok=${encodeURIComponent(
        raw ? `تم حفظ رقم العلامة ${raw}` : "تم مسح رقم العلامة",
      )}`,
    );
  }

  async function issueInvoice() {
    "use server";
    const s = await requirePermission("orders");
    try {
      const invoice = await createInvoiceForOrder(id, s.user.id);
      revalidatePath(`/admin/orders/${id}`);
      revalidatePath("/admin/invoices");
      redirect(`/admin/invoices/${invoice.id}`);
    } catch (error) {
      if (isNextRedirect(error)) throw error;
      console.error("issueInvoice", error);
      redirect(
        `/admin/orders/${id}?error=${encodeURIComponent("تعذّر إصدار الفاتورة")}`,
      );
    }
  }

  async function addDocument(formData: FormData) {
    "use server";
    await requirePermission("orders");
    const typeRaw = String(formData.get("type") || "OTHER");
    if (!isDocumentType(typeRaw)) {
      redirect(
        `/admin/orders/${id}?error=${encodeURIComponent("نوع مستند غير صالح")}`,
      );
    }

    const file = formData.get("file");
    const externalUrl = String(formData.get("externalUrl") || "").trim();
    const hasFile = file instanceof File && file.size > 0;
    if (!hasFile && !externalUrl) {
      redirect(
        `/admin/orders/${id}?error=${encodeURIComponent("ارفع ملفاً أو أدخل رابطاً خارجياً")}`,
      );
    }

    const slotRaw = String(formData.get("slotKey") || "").trim();
    const slotKey = isTrademarkCertificateSlot(slotRaw) ? slotRaw : null;
    const slotMeta = slotKey
      ? TRADEMARK_CERTIFICATE_SLOTS.find((s) => s.key === slotKey)
      : null;

    try {
      // Replace previous admin upload for the same trademark certificate slot
      if (slotKey) {
        const previous = await prisma.document.findMany({
          where: { orderId: id, source: "ADMIN", slotKey },
          select: { id: true },
        });
        for (const prev of previous) {
          await deleteDocument({ documentId: prev.id, orderId: id });
        }
      }

      await attachOrderDocument({
        orderId: id,
        type: typeRaw,
        nameAr:
          String(formData.get("nameAr") || "").trim() ||
          slotMeta?.labelAr ||
          "",
        nameEn:
          String(formData.get("nameEn") || "").trim() ||
          slotMeta?.labelEn ||
          "",
        externalUrl: externalUrl || null,
        file: hasFile ? file : null,
        notify: formData.get("notify") === "on",
        slotKey,
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "تعذّر حفظ المستند";
      redirect(`/admin/orders/${id}?error=${encodeURIComponent(message)}`);
    }

    revalidatePath(`/admin/orders/${id}`);
    revalidatePath("/dashboard/documents");
    revalidatePath(`/dashboard/orders/${id}`);
    redirect(`/admin/orders/${id}?ok=${encodeURIComponent("تم حفظ المستند")}`);
  }

  async function removeDocument(formData: FormData) {
    "use server";
    await requirePermission("orders");
    const documentId = String(formData.get("documentId") || "");
    if (!documentId) {
      redirect(
        `/admin/orders/${id}?error=${encodeURIComponent("مستند غير محدد")}`,
      );
    }

    const deleted = await deleteDocument({ documentId, orderId: id });
    if (!deleted) {
      redirect(
        `/admin/orders/${id}?error=${encodeURIComponent("المستند غير موجود في هذا الطلب")}`,
      );
    }

    revalidatePath(`/admin/orders/${id}`);
    revalidatePath("/dashboard/documents");
    redirect(`/admin/orders/${id}?ok=${encodeURIComponent("تم حذف المستند")}`);
  }

  async function updatePaymentMethod(formData: FormData) {
    "use server";
    await requirePermission("orders");
    const method = String(formData.get("preferredPaymentMethod") || "").trim();
    await prisma.order.update({
      where: { id },
      data: { preferredPaymentMethod: method || null },
    });
    revalidatePath(`/admin/orders/${id}`);
    redirect(`/admin/orders/${id}?ok=${encodeURIComponent("تم تحديث طريقة الدفع")}`);
  }

  async function requestDocument(formData: FormData) {
    "use server";
    const s = await requirePermission("orders");
    try {
      await createDocumentRequest({
        userId: String(formData.get("userId") || ""),
        orderId: id,
        nameAr: String(formData.get("nameAr") || "").trim(),
        nameEn: String(formData.get("nameEn") || "").trim(),
        note: String(formData.get("note") || "").trim() || undefined,
        requestedBy: s.user.id,
      });
    } catch (error) {
      if (isNextRedirect(error)) throw error;
      const message =
        error instanceof Error ? error.message : "تعذّر إرسال الطلب";
      redirect(`/admin/orders/${id}?error=${encodeURIComponent(message)}#kyc`);
    }
    revalidatePath(`/admin/orders/${id}`);
    revalidatePath("/dashboard/documents");
    redirect(`/admin/orders/${id}?ok=${encodeURIComponent("تم إرسال طلب المستند للعميل")}#kyc`);
  }

  async function cancelRequest(formData: FormData) {
    "use server";
    await requirePermission("orders");
    const requestId = String(formData.get("requestId") || "");
    await cancelDocumentRequest(requestId);
    revalidatePath(`/admin/orders/${id}`);
    revalidatePath("/dashboard/documents");
    redirect(`/admin/orders/${id}?ok=${encodeURIComponent("تم إلغاء الطلب")}#kyc`);
  }

  async function verifyKyc() {
    "use server";
    const s = await requirePermission("orders");
    try {
      await verifyOrderKyc({ orderId: id, adminId: s.user.id });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "تعذّر تأكيد الهوية";
      redirect(`/admin/orders/${id}?error=${encodeURIComponent(message)}`);
    }
    revalidatePath(`/admin/orders/${id}`);
    revalidatePath(`/dashboard/orders/${id}/documents`);
    revalidatePath("/dashboard/notifications");
    revalidatePath("/admin/documents");
    revalidatePath("/admin/orders");
    revalidatePath("/admin");
    redirect(`/admin/orders/${id}?ok=${encodeURIComponent("تم تأكيد الهوية")}`);
  }

  async function rejectKyc(formData: FormData) {
    "use server";
    const s = await requirePermission("orders");
    const notes = String(formData.get("kycNotes") || "").trim();
    const slotKeys = formData
      .getAll("slotKeys")
      .map((v) => String(v))
      .filter((v) => v === "passport" || v === "selfie");
    try {
      await rejectOrderKyc({
        orderId: id,
        adminId: s.user.id,
        notes,
        slotKeys: slotKeys.length > 0 ? slotKeys : undefined,
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "تعذّر إرسال الملاحظات";
      redirect(`/admin/orders/${id}?error=${encodeURIComponent(message)}`);
    }
    revalidatePath(`/admin/orders/${id}`);
    revalidatePath(`/dashboard/orders/${id}/documents`);
    revalidatePath("/dashboard/notifications");
    revalidatePath("/admin/documents");
    revalidatePath("/admin/orders");
    revalidatePath("/admin");
    redirect(
      `/admin/orders/${id}?ok=${encodeURIComponent("تم إرسال ملاحظات النقص للعميل")}`,
    );
  }

  const waText = encodeURIComponent(
    `مرحباً ${order.clientName}، بخصوص طلب ${order.orderNumber} (${order.companyName})`,
  );
  const waHref = `https://wa.me/${siteConfig.whatsappPhone}?text=${waText}`;

  const directors = Array.isArray(order.directors)
    ? (order.directors as Array<Record<string, string>>)
    : [];

  const chFilingStatus = await getCompaniesHouseFilingPublicStatus();

  const statusLabel = adminOrderStatusLabel(order.status, order.jurisdiction);
  const isUsaOrder = order.jurisdiction === "USA";
  const isServiceOnly = order.orderType === "SERVICE_ONLY";
  const isTrademarkOrder =
    isServiceOnly &&
    order.items.some((item) => {
      const kind = item.customFieldValues?.kind;
      const slug = item.service.slug || "";
      const name = `${item.service.nameEn || ""} ${item.service.nameAr || ""} ${item.description || ""}`;
      return (
        kind === "uk_trademark" ||
        /trademark|علام/i.test(slug) ||
        /trademark|علام/i.test(name)
      );
    });
  const isPhoneOrder =
    isServiceOnly &&
    (linkedPhones.length > 0 ||
      order.items.some((item) => {
        const kind = item.customFieldValues?.kind;
        const text = `${item.service.nameEn || ""} ${item.service.nameAr || ""} ${item.description || ""}`;
        return kind === "did_flat_rate" || /\bDID\b|virtual number|رقم هاتف/i.test(text);
      }));
  const rating = await prisma.orderRating.findUnique({
    where: { orderId: id },
  });
  const documentRequests = await listDocumentRequestsForOrder(id);

  const [staffMembers, allServices] = await Promise.all([
    prisma.user.findMany({
      where: { role: { in: ["SUPER_ADMIN", "ADMIN", "SUPPORT"] }, status: "ACTIVE" },
      select: { id: true, name: true },
      orderBy: { name: "asc" },
    }),
    prisma.service.findMany({
      where: { isActive: true },
      select: { id: true, nameAr: true, price: true, category: true },
      orderBy: [{ sortOrder: "asc" }, { nameAr: "asc" }],
    }),
  ]);

  const s = await requirePermission("orders");
  const legalTransitions = getLegalTransitions(order.status);
  const deleteEligibility = await checkOrderDeleteEligibility(id);
  const canDelete = isFullAdmin(s) && deleteEligibility.eligible;

  const effectivePermissions: string[] =
    s.user.role === "SUPER_ADMIN" || s.user.role === "ADMIN"
      ? ["*"]
      : (s.user.permissions as string[]) || [];

  return (
    <div className="space-y-6">
      {sp.error ? banner(sp.error) : null}
      {sp.ok ? banner(sp.ok, "ok") : null}

      <OrderDetailClient
        order={{
          id: order.id,
          orderNumber: order.orderNumber,
          status: order.status,
          totalAmount: order.totalAmount,
          currency: order.currency,
          companyName: order.companyName,
          clientName: order.clientName,
          clientEmail: order.clientEmail,
          kycStatus: order.kycStatus,
          assignedStaffId: order.assignedStaffId,
          items: order.items.map((i) => ({
            id: i.id,
            serviceId: i.service.id,
            serviceNameAr: i.service.nameAr,
            price: i.price,
            locked:
              ["SUBMITTED_TO_CH", "APPROVED", "COMPLETED"].includes(
                order.status,
              ) && i.service.category === "FORMATION",
          })),
          invoice: order.invoice,
          payments: order.payments.map((p) => ({
            id: p.id,
            gateway: p.gateway,
            amount: p.amount,
            status: p.status,
          })),
          notes: order.notes,
          adminNotes: order.adminNotes,
        }}
        services={allServices}
        staff={staffMembers}
        legalTransitions={legalTransitions}
        userRole={s.user.role}
        userPermissions={effectivePermissions}
        canDelete={canDelete}
      />

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Link href="/admin/orders" className="text-sm text-[var(--primary)]">
            ← الطلبات
          </Link>
          <h1 className="mt-2 text-3xl font-bold">{order.companyName}</h1>
          {order.companyId ? (
            <p className="mt-1">
              <Link
                href={`/admin/companies/${order.companyId}`}
                className="text-sm text-[var(--primary)]"
              >
                عرض سجل الشركة
              </Link>
            </p>
          ) : null}
          <p className="mt-1 text-[var(--text-secondary)]">
            {order.orderNumber} · {statusLabel}
            {rating ? (
              <span className="ms-2 text-[var(--primary)]">
                {"★".repeat(rating.stars)}
                {"☆".repeat(5 - rating.stars)}
                {rating.comment ? ` — ${rating.comment}` : ""}
              </span>
            ) : null}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {order.invoice ? (
            <Link
              href={`/admin/invoices/${order.invoice.id}`}
              className="btn btn-ghost px-3 py-2 text-sm"
            >
              الفاتورة {order.invoice.invoiceNumber}
            </Link>
          ) : (
            <form action={issueInvoice}>
              <button className="btn btn-gold px-3 py-2 text-sm" type="submit">
                إصدار فاتورة
              </button>
            </form>
          )}
          <a
            href={waHref}
            className="btn btn-ghost px-3 py-2 text-sm"
            target="_blank"
            rel="noreferrer"
          >
            واتساب العميل
          </a>
          {linkedPhones[0] ? (
            <Link
              href={`/admin/phone-numbers/${linkedPhones[0].id}`}
              className="btn btn-ghost px-3 py-2 text-sm"
            >
              الرقم الهاتفي
            </Link>
          ) : null}
          <a
            href={`mailto:${order.clientEmail}?subject=${encodeURIComponent(
              `Eteform — ${order.orderNumber}`,
            )}`}
            className="btn btn-ghost px-3 py-2 text-sm"
          >
            إيميل
          </a>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Meta
          label="المبلغ"
          value={formatCurrency(order.totalAmount, order.currency)}
        />
        <Meta
          label="الباقة"
          value={
            order.activity?.packageNameAr ||
            order.package?.nameAr ||
            order.items[0]?.description ||
            order.items[0]?.service.nameAr ||
            "—"
          }
        />
        <Meta label="العملة" value={order.currency || "GBP"} />
        {isServiceOnly ? (
          <Meta
            label="النوع"
            value={
              isTrademarkOrder
                ? "علامة تجارية"
                : isPhoneOrder
                  ? "خدمة هاتفية"
                  : "خدمة فقط"
            }
          />
        ) : (
          <Meta
            label="KYC"
            value={KYC_STATUS_AR[order.kycStatus] || order.kycStatus}
          />
        )}
      </div>

      {linkedPhones.length > 0 ? (
        <section className="platform-kpi space-y-3">
          <h2 className="text-xl font-bold">الخدمات الهاتفية</h2>
          <ul className="space-y-2 text-sm">
            {linkedPhones.map((phone) => (
              <li
                key={phone.id}
                className="flex flex-wrap items-center justify-between gap-2"
              >
                <div>
                  <span dir="ltr" className="font-medium">
                    {phone.e164 || "—"}
                  </span>
                  <span className="ms-2 text-[var(--text-secondary)]">
                    {phone.countryName || phone.countryIso} · {phone.status}
                    {phone.routingStatus ? ` · توجيه ${phone.routingStatus}` : ""}
                    {phone.cancelRequestedAt ? " · طلب إلغاء" : ""}
                  </span>
                </div>
                <Link
                  href={`/admin/phone-numbers/${phone.id}`}
                  className="text-[var(--primary-light)]"
                >
                  فتح
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {(() => {
        const invoicePaid = order.invoice?.status === "PAID";
        const invoiceExists = Boolean(order.invoice);
        const kycDone = order.kycStatus === "VERIFIED";
        const kycWaiting =
          order.kycStatus === "UNDER_REVIEW" ||
          order.kycStatus === "AWAITING_UPLOAD" ||
          order.kycStatus === "NEEDS_REVISION";
        const submitted =
          order.status === "SUBMITTED_TO_CH" ||
          order.status === "APPROVED" ||
          order.status === "COMPLETED";
        const inProgress =
          order.status === "IN_PROGRESS" ||
          order.status === "SUBMITTED_TO_CH" ||
          order.status === "APPROVED";
        const completed = order.status === "COMPLETED";
        const hasCert =
          Boolean(order.certificateUrl) ||
          order.documents.some(
            (d) =>
              d.source === "ADMIN" &&
              d.type === "CERTIFICATE_OF_INCORPORATION",
          );
        const invoiceStep = {
          key: "invoice",
          done: invoicePaid,
          active: !invoicePaid,
          label: invoiceExists
            ? invoicePaid
              ? "الدفع مؤكد"
              : "تأكيد الدفع / التحويل"
            : "إصدار فاتورة",
          href: invoiceExists
            ? `/admin/invoices/${order.invoice!.id}`
            : undefined,
        };
        const steps = isServiceOnly
          ? [
              invoiceStep,
              {
                key: "process",
                // Trademark: auto-filed right after payment → step 2 green immediately.
                done: isTrademarkOrder
                  ? invoicePaid || completed
                  : inProgress || completed,
                active: isTrademarkOrder
                  ? false
                  : invoicePaid && !inProgress && !completed,
                label: isTrademarkOrder
                  ? invoicePaid || completed
                    ? "تم تقديم العلامة لدى UKIPO"
                    : "تقديم العلامة لدى UKIPO"
                  : isPhoneOrder
                    ? inProgress || completed
                      ? "تفعيل DID / التوجيه"
                      : "تفعيل الرقم وتوجيه SIP"
                    : inProgress || completed
                      ? "قيد تنفيذ الخدمة"
                      : "تنفيذ الخدمة",
                href: undefined as string | undefined,
              },
              {
                key: "done",
                done: completed,
                active: (inProgress || invoicePaid) && !completed,
                label: completed
                  ? isTrademarkOrder
                    ? "التأكيد جاهز للعميل"
                    : isPhoneOrder
                      ? "الرقم جاهز للعميل"
                      : "الخدمة مكتملة"
                  : isTrademarkOrder
                    ? "إرسال تأكيد UKIPO للعميل"
                    : isPhoneOrder
                      ? "تأكيد جاهزية الرقم"
                      : "إغلاق الطلب كمكتمل",
                href: undefined as string | undefined,
              },
            ]
          : [
              invoiceStep,
              {
                key: "kyc",
                done: kycDone,
                active: invoicePaid && !kycDone,
                label: kycDone
                  ? "الهوية مؤكدة"
                  : kycWaiting
                    ? `KYC: ${KYC_STATUS_AR[order.kycStatus] || order.kycStatus}`
                    : "انتظار مستندات الهوية",
                href: "#kyc",
              },
              {
                key: "ch",
                done: submitted,
                active: kycDone && !submitted,
                label: submitted
                  ? "مُقدَّم / مكتمل لدى Companies House"
                  : "تقديم لـ Companies House",
                href: undefined as string | undefined,
              },
              {
                key: "cert",
                done: hasCert || order.status === "COMPLETED",
                active: submitted && !hasCert,
                label:
                  hasCert || order.status === "COMPLETED"
                    ? "الشهادة جاهزة للعميل"
                    : "رفع شهادة التأسيس",
                href: undefined as string | undefined,
              },
            ];
        const next = steps.find((s) => s.active) || steps.find((s) => !s.done);
        return (
          <section className="platform-kpi space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-bold">مسار التنفيذ</h2>
              {next ? (
                <span className="text-sm text-[var(--primary-light)]">
                  الخطوة التالية: {next.label}
                </span>
              ) : null}
            </div>
            <ol
              className={`grid gap-2 sm:grid-cols-2 ${
                isServiceOnly ? "xl:grid-cols-3" : "xl:grid-cols-4"
              }`}
            >
              {steps.map((step, i) => (
                <li
                  key={step.key}
                  className={`rounded-lg border px-3 py-2 text-sm ${
                    step.done
                      ? "border-[var(--success)]/40 text-[var(--success)]"
                      : step.active
                        ? "border-[var(--primary)] bg-[var(--bg-surface)] text-[var(--primary-light)]"
                        : "border-[var(--border)] text-[var(--text-muted)]"
                  }`}
                >
                  <div className="text-xs opacity-80">{i + 1}</div>
                  {step.href ? (
                    <Link href={step.href} className="font-semibold underline-offset-2 hover:underline">
                      {step.label}
                    </Link>
                  ) : (
                    <div className="font-semibold">{step.label}</div>
                  )}
                </li>
              ))}
            </ol>
          </section>
        );
      })()}

      <div className={`grid gap-6 ${isServiceOnly ? "" : "xl:grid-cols-2"}`}>
        <section className="platform-kpi space-y-3">
          <h2 className="text-xl font-bold">بيانات العميل</h2>
          <p>
            <Link
              href={`/admin/clients/${order.userId}`}
              className="text-[var(--primary-light)]"
            >
              {order.clientName}
            </Link>
          </p>
          <p dir="ltr" className="text-sm text-[var(--text-secondary)]">
            {order.clientEmail}
          </p>
          <p className="text-sm text-[var(--text-secondary)]">
            {order.clientPhone || "—"} · {order.clientCountry || "—"}
          </p>
        </section>

        {!isServiceOnly ? (
        <section className="platform-kpi space-y-3">
          <h2 className="text-xl font-bold">
            {isUsaOrder ? "بيانات التأسيس الأمريكي" : "بيانات Companies House"}
          </h2>
          {isUsaOrder ? (
            <div className="mb-3 grid gap-1 text-sm text-[var(--text-secondary)]">
              <p>
                الولاية:{" "}
                <strong dir="ltr">
                  {order.usaStateCode || "—"} · {order.usaEntityType || "—"}
                </strong>
              </p>
              {order.usaStructureType ? (
                <p>
                  هيكل LLC: <strong dir="ltr">{order.usaStructureType}</strong>
                </p>
              ) : null}
              {order.usaTaxElection ? (
                <p>
                  انتخاب ضريبي:{" "}
                  <strong dir="ltr">{order.usaTaxElection}-Corp</strong>
                </p>
              ) : null}
            </div>
          ) : null}
          <form action={saveStatus} className="grid gap-3">
            {isUsaOrder ? (
              <label className="text-sm">
                مرجع التقديم الخارجي (EntityMachine / الولاية)
                <input
                  className="input mt-2"
                  name="externalFilingRef"
                  defaultValue={order.externalFilingRef || ""}
                  dir="ltr"
                  placeholder="اتركه فارغاً للمسح"
                />
              </label>
            ) : (
              <label className="text-sm">
                مرجع Companies House
                <input
                  className="input mt-2"
                  name="companiesHouseRef"
                  defaultValue={order.companiesHouseRef || ""}
                  dir="ltr"
                  placeholder="اتركه فارغاً للمسح"
                />
              </label>
            )}
            {isUsaOrder ? (
              <UsaEntityMachineSubmitButton
                orderId={order.id}
                hasExternalRef={Boolean(order.externalFilingRef)}
              />
            ) : null}
            {!isUsaOrder ? (
              <input type="hidden" name="externalFilingRef" value={order.externalFilingRef || ""} />
            ) : (
              <input type="hidden" name="companiesHouseRef" value={order.companiesHouseRef || ""} />
            )}
            <label className="text-sm">
              تاريخ التأسيس
              <input
                className="input mt-2"
                type="date"
                name="incorporationDate"
                defaultValue={
                  order.incorporationDate
                    ? order.incorporationDate.toISOString().slice(0, 10)
                    : ""
                }
                dir="ltr"
              />
            </label>
            <label className="text-sm">
              العنوان المسجّل
              <textarea
                className="input mt-2 min-h-20"
                name="registeredAddress"
                defaultValue={order.registeredAddress || ""}
                dir="ltr"
              />
            </label>
            <label className="text-sm">
              رابط شهادة التأسيس
              <input
                className="input mt-2"
                name="certificateUrl"
                defaultValue={order.certificateUrl || ""}
                dir="ltr"
                placeholder="https://..."
              />
            </label>
            <label className="text-sm">
              الحالة
              <input type="hidden" name="status" value={order.status} />
            </label>
            <button className="btn btn-gold" type="submit">
              حفظ البيانات
            </button>
          </form>
          {!isUsaOrder ? (
            <ChOnlineFilingPanel
              orderId={order.id}
              filing={chFilingStatus}
            />
          ) : (
            <p className="mt-3 text-sm text-[var(--text-muted)]">
              مسار أمريكا: الدفع → مستندات KYC → تقديم الولاية → موافقة → اكتمال.
              استخدم انتقالات الحالة من أعلى الصفحة (قيد المعالجة / مُقدَّم لسجل
              الولاية / موافق / مكتمل).
            </p>
          )}
        </section>
        ) : (
          <section className="platform-kpi space-y-3 text-sm text-[var(--text-secondary)]">
            <h2 className="text-xl font-bold text-[var(--text-primary)]">
              {isTrademarkOrder
                ? "طلب علامة تجارية (UKIPO)"
                : isPhoneOrder
                  ? "طلب خدمة هاتفية (DID)"
                  : "طلب خدمة — بدون تأسيس شركة"}
            </h2>
            <p>
              هذا الطلب من نوع خدمة مستقلة وليس تأسيس شركة — لا تظهر حقول
              Companies House أو الشركاء هنا. استخدم مسار التنفيذ أعلاه وانتقالات
              الحالة لإكمال الخدمة.
            </p>
            {isTrademarkOrder ? (
              <>
              <form action={saveTrademarkNumber} className="mt-3 grid gap-3 rounded-lg border border-[var(--border)] p-4">
                <label className="text-sm text-[var(--text-primary)]">
                  رقم العلامة التجارية (Trade mark number)
                  <input
                    className="input mt-2"
                    name="tradeMarkNumber"
                    defaultValue={order.externalFilingRef || ""}
                    dir="ltr"
                    placeholder="UK00004454195"
                  />
                </label>
                <p className="text-xs text-[var(--text-muted)]">
                  يُعرض للعميل في لوحة التحكم. عند الحفظ مع طلب غير مكتمل يُحدَّث
                  المرجع فقط؛ استخدم انتقال الحالة «مكتمل» بعد التسجيل.
                </p>
                {order.externalFilingRef ? (
                  <p className="text-sm" dir="ltr">
                    <a
                      className="text-[var(--primary-light)] underline-offset-2 hover:underline"
                      href={`https://trademarks.ipo.gov.uk/ipo-tmcase/page/Results/1/${encodeURIComponent(order.externalFilingRef)}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      فتح في UKIPO → {order.externalFilingRef}
                    </a>
                  </p>
                ) : null}
                <button type="submit" className="btn btn-gold w-fit px-4 py-2 text-sm">
                  حفظ رقم العلامة
                </button>
              </form>

              <div className="mt-3 grid gap-3 rounded-lg border border-[var(--border)] p-4">
                <h3 className="font-semibold text-[var(--text-primary)]">
                  شهادات UKIPO
                </h3>
                <p className="text-xs text-[var(--text-muted)]">
                  الشهادة المؤقتة لحين صدور النهائية. ارفع الشهادة النهائية هنا
                  عند وصولها من UKIPO.
                </p>
                <ul className="space-y-3">
                  {TRADEMARK_CERTIFICATE_SLOTS.map((slot) => {
                    const doc = order.documents.find(
                      (d) =>
                        d.source === "ADMIN" && d.slotKey === slot.key,
                    );
                    return (
                      <li
                        key={slot.key}
                        className="rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] px-3 py-3"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <div className="font-semibold text-[var(--text-primary)]">
                              {slot.labelAr}
                              <span className="ms-2 text-xs font-normal text-[var(--text-muted)]">
                                ({slot.labelEn})
                              </span>
                            </div>
                            <p className="mt-1 text-xs text-[var(--text-muted)]">
                              {slot.hintAr}
                            </p>
                            {doc ? (
                              <a
                                href={documentDownloadHref(doc)}
                                className="mt-2 inline-flex text-sm font-semibold text-[var(--primary-light)] underline-offset-2 hover:underline"
                                target="_blank"
                                rel="noreferrer"
                              >
                                {doc.nameAr || slot.labelAr} — تحميل
                              </a>
                            ) : (
                              <p className="mt-2 text-sm text-amber-700">
                                {slot.key === TRADEMARK_FINAL_CERT_SLOT
                                  ? "بانتظار الشهادة النهائية"
                                  : "لم تُرفع بعد"}
                              </p>
                            )}
                          </div>
                          <form
                            action={addDocument}
                            encType="multipart/form-data"
                            className="flex min-w-[220px] flex-1 flex-col gap-2 sm:max-w-sm"
                          >
                            <input type="hidden" name="slotKey" value={slot.key} />
                            <input type="hidden" name="type" value="OTHER" />
                            <input
                              type="hidden"
                              name="nameAr"
                              value={slot.labelAr}
                            />
                            <input
                              type="hidden"
                              name="nameEn"
                              value={slot.labelEn}
                            />
                            <input
                              className="input text-sm"
                              type="file"
                              name="file"
                              accept=".pdf,.png,.jpg,.jpeg,.webp"
                              required
                            />
                            <label className="flex items-center gap-2 text-xs">
                              <input
                                type="checkbox"
                                name="notify"
                                defaultChecked={
                                  slot.key === TRADEMARK_FINAL_CERT_SLOT
                                }
                              />
                              إشعار العميل
                            </label>
                            <button
                              type="submit"
                              className="btn btn-ghost w-fit px-3 py-1.5 text-xs"
                            >
                              {doc ? "استبدال الملف" : "رفع الملف"}
                            </button>
                          </form>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
              </>
            ) : null}
          </section>
        )}
      </div>

      {!isServiceOnly ? (
      <section id="directors" className="platform-kpi scroll-mt-6">
        <h2 className="mb-3 text-xl font-bold">الشركاء / المديرون</h2>
        {directors.length === 0 ? (
          <p className="text-sm text-[var(--text-muted)]">لا توجد بيانات.</p>
        ) : (
          <form action={saveDirectorPersonalCodes} className="space-y-3">
            <div className="overflow-x-auto">
              <table className="platform-table">
                <thead>
                  <tr>
                    <th>الاسم</th>
                    <th>الحصة</th>
                    <th>الجنسية</th>
                    <th>مسار التحقق</th>
                    <th>Persona IDV (وايت ليبل)</th>
                    <th>Personal Code (CH)</th>
                  </tr>
                </thead>
                <tbody>
                  {directors.map((d, i) => {
                    const source =
                      d.verification_source === "acsp_eteform"
                        ? "acsp_eteform"
                        : "gov_uk_one_login";
                    const personaInitial: PersonaIdvState = {
                      configured: Boolean(
                        chFilingStatus.persona?.configured,
                      ),
                      environment:
                        (d.persona_environment as
                          | "sandbox"
                          | "production"
                          | undefined) ||
                        chFilingStatus.persona?.environment ||
                        null,
                      inquiryId: d.persona_inquiry_id
                        ? String(d.persona_inquiry_id)
                        : null,
                      status: d.persona_status
                        ? String(d.persona_status)
                        : null,
                      verifyUrl: d.persona_verify_url
                        ? String(d.persona_verify_url)
                        : null,
                      createdAt: (d.persona_created_at as string) || null,
                      completedAt: (d.persona_completed_at as string) || null,
                      decisionedAt: (d.persona_decisioned_at as string) || null,
                      lastEvent: (d.persona_last_event as string) || null,
                      lastEventAt: (d.persona_last_event_at as string) || null,
                      lastSyncedAt: (d.persona_last_synced_at as string) || null,
                    };
                    return (
                      <tr key={`${d.name || "d"}-${d.share_pct || i}-${i}`}>
                        <td>{d.name || "—"}</td>
                        <td>{d.share_pct ? `${d.share_pct}%` : "—"}</td>
                        <td>{d.nationality || "—"}</td>
                        <td>
                          <select
                            name={`director_verification_source_${i}`}
                            defaultValue={source}
                            className="input w-44"
                            disabled={!chFilingStatus.acspConfigured}
                            title={
                              chFilingStatus.acspConfigured
                                ? "اختر مسار التحقق"
                                : "ACSP غير مفعّل — CH_ACSP_NUMBER مفقود"
                            }
                          >
                            <option value="gov_uk_one_login">
                              GOV.UK One Login (تحقق ذاتي)
                            </option>
                            <option value="acsp_eteform">
                              Eteform ACSP (نحن نتحقق)
                            </option>
                          </select>
                        </td>
                        <td>
                          <PersonaIdvCell
                            orderId={order.id}
                            directorIndex={i}
                            initial={personaInitial}
                          />
                        </td>
                        <td dir="ltr">
                          <input
                            type="text"
                            name={`director_personal_code_${i}`}
                            defaultValue={String(d.personal_code || "").toUpperCase()}
                            placeholder="A12-B3C-D4E5"
                            maxLength={11}
                            pattern="[A-Za-z0-9-]{11}"
                            title="Companies House Personal Code — 11 حرفًا/رقمًا مع شرطات"
                            className="input w-40 font-mono uppercase"
                            autoComplete="off"
                            spellCheck={false}
                          />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[var(--text-muted)]">
              Personal Code من Companies House — 11 حرفًا (مثال: A12-B3C-D4E5).
              مسار التحقق:
              <br />
              — <strong>GOV.UK One Login</strong>: العميل يتحقق بنفسه على{" "}
              <a
                href="https://www.gov.uk/register-as-director"
                target="_blank"
                rel="noreferrer"
                className="underline"
                dir="ltr"
              >
                gov.uk/register-as-director
              </a>{" "}
              ويرسل الكود لنا.
              <br />
              — <strong>Eteform ACSP</strong>: نحن نتحقق بجواز/سيلفي، نُبلّغ CH،
              يُصدر الكود لنا.{" "}
              {chFilingStatus.acspConfigured
                ? "متاح — Eteform مسجّلة كـ ACSP."
                : "معطّل حاليًا حتى يُضاف CH_ACSP_NUMBER."}
              <br />
              — <strong>Persona IDV</strong>: من عمود Persona أعلاه، اضغط
              «إنشاء رابط» ثم انسخ رابط{" "}
              <code dir="ltr">eteform.com/verify/persona/…</code> وأرسله
              للعميل. الرابط يفتح داخل موقعنا (وايت ليبل).{" "}
              {chFilingStatus.persona?.configured ? (
                <span className="text-[var(--success)]" dir="ltr">
                  Persona {chFilingStatus.persona.environment} configured.
                </span>
              ) : (
                <span className="text-[var(--warning)]" dir="ltr">
                  {chFilingStatus.persona?.message || "Persona not configured."}
                </span>
              )}
            </p>
            <button type="submit" className="btn btn-gold">
              حفظ Personal Code وبيانات التحقق
            </button>
          </form>
        )}
      </section>
      ) : null}

      {order.items.length > 0 ? (
        <section className="platform-table-wrap">
          <div className="border-b border-[var(--border)] px-4 py-3 font-bold">
            بنود الطلب
          </div>
          <table className="platform-table">
            <thead>
              <tr>
                <th>الخدمة</th>
                <th>السعر</th>
              </tr>
            </thead>
            <tbody>
              {order.items.map((item: AdminOrderItem) => (
                <tr key={item.id}>
                  <td>
                    {item.service.nameAr}
                    {item.customFieldValues &&
                    Object.keys(item.customFieldValues).length > 0 ? (
                      <div className="mt-1 space-y-0.5 text-xs text-[var(--text-muted)]">
                        {Object.entries(item.customFieldValues).map(
                          ([fieldId, value]) => {
                            const display =
                              value == null
                                ? ""
                                : typeof value === "string" ||
                                    typeof value === "number" ||
                                    typeof value === "boolean"
                                  ? String(value)
                                  : Array.isArray(value)
                                    ? value
                                        .map((entry) =>
                                          entry == null
                                            ? ""
                                            : typeof entry === "object"
                                              ? JSON.stringify(entry)
                                              : String(entry),
                                        )
                                        .filter(Boolean)
                                        .join(", ")
                                    : JSON.stringify(value);
                            return (
                              <div key={fieldId}>
                                {customFieldLabelById.get(fieldId) || fieldId}:{" "}
                                {display}
                              </div>
                            );
                          },
                        )}
                      </div>
                    ) : null}
                  </td>
                  <td>{formatCurrency(item.price, order.currency)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ) : null}

      <section id="kyc" className="platform-kpi space-y-4 scroll-mt-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-bold">
            {isServiceOnly
              ? "المستندات وطريقة الدفع"
              : "التحقق من الهوية (KYC)"}
          </h2>
          <Link
            href={`/admin/documents?q=${encodeURIComponent(order.orderNumber)}`}
            className="text-sm text-[var(--primary)]"
          >
            كل مستندات هذا الطلب →
          </Link>
        </div>
        {!isServiceOnly ? (
          <p className="text-sm text-[var(--text-secondary)]">
            الحالة:{" "}
            <strong>{KYC_STATUS_AR[order.kycStatus] || order.kycStatus}</strong>
          </p>
        ) : null}
        <form
          action={updatePaymentMethod}
          className="flex flex-wrap items-center gap-2 text-sm"
        >
          <span className="text-[var(--text-secondary)]">طريقة الدفع:</span>
          <select
            className="input max-w-[200px]"
            name="preferredPaymentMethod"
            defaultValue={order.preferredPaymentMethod || ""}
          >
            <option value="">— غير محددة —</option>
            {PAYMENT_METHOD_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <button className="btn btn-ghost px-3 py-1.5 text-xs" type="submit">
            حفظ
          </button>
        </form>
        {!isServiceOnly && order.kycNotes ? (
          <p className="whitespace-pre-wrap rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] px-3 py-2 text-sm">
            آخر ملاحظات للعميل: {order.kycNotes}
          </p>
        ) : null}

        {!isServiceOnly ? (
        <>
        <div className="grid gap-3 sm:grid-cols-2">
          {(["passport", "selfie"] as const).map((slot) => {
            const doc = order.documents.find(
              (d) => d.source === "CLIENT" && d.slotKey === slot,
            );
            const fulfilledReq = !doc
              ? documentRequests.find(
                  (r) =>
                    r.status === "FULFILLED" &&
                    r.fulfilledDocument,
                )
              : null;
            const displayDoc = doc || fulfilledReq?.fulfilledDocument || null;
            const label =
              slot === "passport"
                ? "جواز السفر / بطاقة الهوية"
                : "سيلفي مع الهوية";
            return (
              <div
                key={slot}
                className="rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] p-3"
              >
                <div className="text-xs font-bold text-[var(--text-muted)]">
                  {label}
                </div>
                {displayDoc ? (
                  <div className="mt-2 space-y-2 text-sm">
                    {displayDoc.mimeType?.startsWith("image/") ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={documentDownloadHref(displayDoc)}
                        alt={displayDoc.nameAr}
                        className="max-h-48 w-full rounded-lg border border-[var(--border)] object-contain bg-[var(--bg-dark)]"
                      />
                    ) : null}
                    <a
                      href={documentDownloadHref(displayDoc)}
                      className="font-semibold text-[var(--primary-light)]"
                      target="_blank"
                      rel="noreferrer"
                    >
                      {displayDoc.nameAr}
                    </a>
                    <div className="text-xs text-[var(--text-muted)]">
                      {displayDoc.status} · {formatDate(displayDoc.createdAt)}
                      {displayDoc.fileSize
                        ? ` · ${(displayDoc.fileSize / 1024).toFixed(0)} KB`
                        : ""}
                    </div>
                    {displayDoc.reviewNote ? (
                      <div className="text-xs text-[var(--danger)]">
                        {displayDoc.reviewNote}
                      </div>
                    ) : null}
                  </div>
                ) : (
                  <p className="mt-2 text-sm text-[var(--text-muted)]">
                    لم يُرفع بعد
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {(() => {
          if (order.kycStatus === "NOT_STARTED" || order.kycStatus === "VERIFIED") return null;
          const clientDocs = order.documents.filter((d) => d.source === "CLIENT");
          const hasPassport = clientDocs.some((d) => d.slotKey === "passport");
          const hasSelfie = clientDocs.some((d) => d.slotKey === "selfie");
          const canVerify = hasPassport && hasSelfie;

          return (
            <div className="grid gap-3 border-t border-[var(--border)] pt-4 sm:grid-cols-2">
              <form action={verifyKyc}>
                <button
                  className="btn btn-gold w-full disabled:opacity-50"
                  type="submit"
                  disabled={!canVerify}
                  title={
                    canVerify
                      ? undefined
                      : "يلزم رفع الجواز والسيلفي قبل التأكيد"
                  }
                >
                  Verified — تأكيد الهوية
                </button>
                {!canVerify ? (
                  <p className="mt-2 text-xs text-[var(--text-muted)]">
                    {!hasPassport && !hasSelfie
                      ? "لم تُرفع المستندات بعد"
                      : !hasPassport
                        ? "ينقص جواز/هوية"
                        : "ينقص السيلفي"}
                  </p>
                ) : null}
              </form>
              <form action={rejectKyc} className="grid gap-2">
                <div className="flex flex-wrap gap-3 text-sm">
                  <label className="inline-flex items-center gap-2">
                    <input
                      type="checkbox"
                      name="slotKeys"
                      value="passport"
                      defaultChecked
                    />
                    جواز / هوية
                  </label>
                  <label className="inline-flex items-center gap-2">
                    <input
                      type="checkbox"
                      name="slotKeys"
                      value="selfie"
                      defaultChecked
                    />
                    سيلفي
                  </label>
                </div>
                <textarea
                  className="input min-h-20"
                  name="kycNotes"
                  required
                  placeholder="اكتب ما الناقص أو المطلوب تصحيحه…"
                />
                <button className="btn btn-ghost" type="submit">
                  إرسال ملاحظات نقص للعميل
                </button>
              </form>
            </div>
          );
        })()}
        </>
        ) : null}

        {(() => {
          const pendingRequests = documentRequests.filter((r) => r.status === "PENDING");
          const showSection = isServiceOnly
            ? true
            : order.kycStatus !== "NOT_STARTED" &&
              order.kycStatus !== "VERIFIED";
          if (!showSection && pendingRequests.length === 0) return null;
          return (
        <div className="space-y-3 border-t border-[var(--border)] pt-4">
          <h3 className="font-semibold">طلب مستند إضافي من العميل</h3>
          {pendingRequests.length > 0 ? (
            <ul className="space-y-2 text-sm">
              {pendingRequests.map((r) => (
                <li
                  key={r.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] px-3 py-2"
                >
                  <div>
                    <div className="font-medium">{r.nameAr}</div>
                    {r.note ? (
                      <div className="text-xs text-[var(--text-muted)]">
                        {r.note}
                      </div>
                    ) : null}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="platform-badge platform-badge--warn">
                      {DOCUMENT_REQUEST_STATUS_AR[r.status]}
                    </span>
                    <form action={cancelRequest}>
                      <input type="hidden" name="requestId" value={r.id} />
                      <button
                        className="btn btn-ghost px-2 py-1 text-xs"
                        type="submit"
                      >
                        إلغاء
                      </button>
                    </form>
                  </div>
                </li>
              ))}
            </ul>
          ) : null}
          {showSection ? (
          <form action={requestDocument} className="grid gap-2 sm:grid-cols-2">
            <input type="hidden" name="userId" value={order.userId} />
            <label className="text-sm">
              اسم المستند (عربي)
              <input
                className="input mt-1"
                name="nameAr"
                required
                placeholder="مثال: إثبات عنوان"
              />
            </label>
            <label className="text-sm">
              اسم المستند (EN)
              <input className="input mt-1" name="nameEn" dir="ltr" />
            </label>
            <label className="text-sm sm:col-span-2">
              ملاحظة للعميل (اختياري)
              <input className="input mt-1" name="note" />
            </label>
            <div className="sm:col-span-2">
              <button className="btn btn-ghost" type="submit">
                إرسال الطلب للعميل
              </button>
            </div>
          </form>
          ) : null}
        </div>
          );
        })()}
      </section>

      <section className="platform-kpi space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold">عقد تنفيذ الخدمة</h2>
          <Link href="/admin/contracts" className="text-sm text-[var(--primary)]">
            كل العقود →
          </Link>
        </div>
        {!serviceAgreement ? (
          <div className="space-y-3 text-sm">
            <p className="text-[var(--text-muted)]">
              لا يوجد عقد مرتبط بهذا الطلب بعد.
            </p>
            <form action={ensureContractAction}>
              <button type="submit" className="btn btn-gold">
                إنشاء عقد التنفيذ
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-2 text-sm">
            <p>
              <strong>رقم العقد:</strong>{" "}
              <Link
                href={`/admin/contracts/${serviceAgreement.id}`}
                className="text-[var(--primary)]"
                dir="ltr"
              >
                {serviceAgreement.contractNumber}
              </Link>
            </p>
            <p>
              <strong>الحالة:</strong>{" "}
              {serviceAgreement.status === "SIGNED"
                ? "موقع"
                : serviceAgreement.status === "AWAITING_CLIENT"
                  ? "بانتظار توقيع العميل"
                  : serviceAgreement.status === "VOID"
                    ? "ملغى"
                    : serviceAgreement.status}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <Link
                href={`/admin/contracts/${serviceAgreement.id}`}
                className="btn btn-ghost px-3 py-2 text-sm"
              >
                فتح العقد في الأدمن
              </Link>
              {serviceAgreement.document ? (
                <a
                  href={documentDownloadHref(serviceAgreement.document)}
                  className="btn btn-ghost px-3 py-2 text-sm"
                >
                  تحميل PDF
                </a>
              ) : null}
            </div>
          </div>
        )}
      </section>

      <section className="platform-kpi space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold">عقد الإيجار التجاري (Tenancy)</h2>
          <Link href="/admin/tenancies" className="text-sm text-[var(--primary)]">
            كل عقود الإيجار →
          </Link>
        </div>
        {!tenancyAgreement ? (
          <div className="space-y-3 text-sm">
            <p className="text-[var(--text-muted)]">
              لم يُصدر عقد إيجار لهذا الطلب. للمكتب البريميوم: يُصدر تلقائياً بعد
              الدفع، أو يدوياً من هنا.
            </p>
            <form action={issueTenancyAction}>
              <button type="submit" className="btn btn-gold">
                إصدار عقد إيجار EN + AR (12 شهراً)
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-2 text-sm">
            <p>
              <strong>رقم العقد:</strong>{" "}
              <Link
                href={`/admin/tenancies/${tenancyAgreement.id}`}
                className="text-[var(--primary)]"
                dir="ltr"
              >
                {tenancyAgreement.agreementNumber}
              </Link>
            </p>
            <p>
              <strong>الحالة:</strong>{" "}
              {tenancyAgreement.status === "ISSUED"
                ? "صادر"
                : tenancyAgreement.status === "VOID"
                  ? "ملغى"
                  : tenancyAgreement.status}
            </p>
            <p dir="ltr" className="text-xs text-[var(--text-muted)]">
              {formatDate(tenancyAgreement.startDate)} →{" "}
              {formatDate(tenancyAgreement.endDate)}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <Link
                href={`/admin/tenancies/${tenancyAgreement.id}`}
                className="btn btn-ghost px-3 py-2 text-sm"
              >
                فتح في الأدمن
              </Link>
              {tenancyAgreement.documentEn ? (
                <a
                  href={documentDownloadHref(tenancyAgreement.documentEn)}
                  className="btn btn-ghost px-3 py-2 text-sm"
                >
                  PDF EN
                </a>
              ) : null}
              {tenancyAgreement.documentAr ? (
                <a
                  href={documentDownloadHref(tenancyAgreement.documentAr)}
                  className="btn btn-ghost px-3 py-2 text-sm"
                >
                  PDF AR
                </a>
              ) : null}
            </div>
          </div>
        )}
      </section>

      <section className="platform-kpi space-y-4">
        <h2 className="text-xl font-bold">مستندات صادرة للعميل</h2>
        {order.documents.filter((d) => d.source === "ADMIN").length === 0 ? (
          <p className="text-sm text-[var(--text-muted)]">لا مستندات صادرة بعد.</p>
        ) : (
          <ul className="space-y-2 text-sm">
            {order.documents
              .filter((d) => d.source === "ADMIN")
              .map((doc: AdminOrderDocument) => (
              <li
                key={doc.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] px-3 py-2"
              >
                <div>
                  <a
                    href={documentDownloadHref(doc)}
                    className="font-semibold text-[var(--primary-light)]"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {doc.nameAr}
                    {isTrademarkCertificateSlot(doc.slotKey)
                      ? ` · ${
                          TRADEMARK_CERTIFICATE_SLOTS.find(
                            (s) => s.key === doc.slotKey,
                          )?.labelAr || ""
                        }`
                      : ""}
                  </a>
                  <div className="text-xs text-[var(--text-muted)]">
                    {DOCUMENT_TYPE_AR[doc.type] || doc.type} ·{" "}
                    {formatDate(doc.createdAt)}
                  </div>
                </div>
                <form action={removeDocument}>
                  <input type="hidden" name="documentId" value={doc.id} />
                  <button
                    className="btn btn-ghost px-2 py-1 text-xs"
                    type="submit"
                  >
                    حذف
                  </button>
                </form>
              </li>
            ))}
          </ul>
        )}

        <form
          action={addDocument}
          encType="multipart/form-data"
          className="grid gap-3 border-t border-[var(--border)] pt-4 sm:grid-cols-2"
        >
          <h3 className="sm:col-span-2 font-semibold">إضافة مستند صادر</h3>
          <label className="text-sm">
            الاسم (عربي)
            <input className="input mt-2" name="nameAr" required />
          </label>
          <label className="text-sm">
            الاسم (EN)
            <input className="input mt-2" name="nameEn" dir="ltr" />
          </label>
          <label className="text-sm">
            النوع
            <select
              className="input mt-2"
              name="type"
              defaultValue={
                isServiceOnly ? "OTHER" : "CERTIFICATE_OF_INCORPORATION"
              }
            >
              {DOCUMENT_TYPES.map((t) => (
                <option key={t} value={t}>
                  {DOCUMENT_TYPE_AR[t]}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm">
            رابط خارجي (اختياري)
            <input
              className="input mt-2"
              name="externalUrl"
              dir="ltr"
              placeholder="https://…"
            />
          </label>
          <label className="text-sm sm:col-span-2">
            رفع ملف (أو رابط خارجي أعلاه)
            <input
              className="input mt-2"
              type="file"
              name="file"
              accept=".pdf,.png,.jpg,.jpeg,.webp,.doc,.docx,.zip"
            />
          </label>
          <label className="flex items-center gap-2 text-sm sm:col-span-2">
            <input type="checkbox" name="notify" defaultChecked />
            إشعار العميل بالبريد
          </label>
          <div className="sm:col-span-2">
            <button className="btn btn-gold" type="submit">
              حفظ المستند
            </button>
          </div>
        </form>
      </section>

      <section className="platform-kpi">
        <h2 className="mb-3 text-xl font-bold">مسار الحالة</h2>
        <ol className="space-y-2 text-sm text-[var(--text-secondary)]">
          {order.statusHistory.map((h: AdminOrderHistory) => (
            <li key={h.id}>
              <span className="text-[var(--primary-light)]">
                {adminOrderStatusLabel(h.status, order.jurisdiction)}
              </span>
              {" · "}
              {formatDate(h.createdAt)}
              {h.note ? ` — ${h.note}` : ""}
            </li>
          ))}
        </ol>
      </section>

      {order.notes ? (
        <section className="platform-kpi">
          <h2 className="mb-2 text-xl font-bold">ملاحظات الطلب</h2>
          <p className="whitespace-pre-wrap text-sm text-[var(--text-secondary)]">
            {order.notes}
          </p>
        </section>
      ) : null}
    </div>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div className="platform-kpi">
      <div className="platform-kpi__label">{label}</div>
      <div className="mt-1 font-semibold">{value}</div>
    </div>
  );
}
