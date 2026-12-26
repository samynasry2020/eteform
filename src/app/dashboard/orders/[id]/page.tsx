import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireClientSession } from "@/server/auth/guards";
import { prisma } from "@/server/db/prisma";
import { formatDate } from "@/lib/dates";
import { formatCurrency } from "@/lib/format";
import { whatsappHref } from "@/lib/site";
import { BusinessBankingCompact } from "@/components/marketing/business-banking/section";
import { OrderTimeline } from "@/components/client/order-timeline";
import { TrademarkExecutionPath } from "@/components/client/trademark-execution-path";
import {
  TRADEMARK_CERTIFICATE_SLOTS,
  TRADEMARK_FINAL_CERT_SLOT,
  buildTrademarkExecutionSteps,
  isTrademarkCertificateSlot,
  isUkTrademarkServiceSlug,
} from "@/lib/trademark-execution-path";
import { getClientDashboardLocale } from "@/server/auth/dashboard-locale";
import { dashboardT, ORDER_STATUS_LABEL, SERVICE_TIMELINE_STEPS, orderStatusLabel } from "@/lib/dashboard-i18n";
import { createClientTicket } from "@/server/services/tickets";
import {
  addServiceToOrder,
  listAddableServices,
} from "@/server/services/order-addons";
import { documentDownloadHref } from "@/server/services/documents";
import { isWalletTopUpOrder } from "@/server/services/wallet";
import {
  buildFilingReminders,
  fetchCompanyProfileLive,
} from "@/server/services/companies-house-profile";
import {
  createPackageUpgradeOrder,
  listPackageUpgrades,
} from "@/server/services/package-upgrade";
import {
  getOrderRating,
  submitOrderRating,
} from "@/server/services/order-rating";
import { accessibleUserIds, canManageBilling } from "@/server/services/account-team";
import { isNextRedirect } from "@/lib/is-next-redirect";

function companiesHouseUrl(ref: string) {
  const crn = ref.replace(/\s+/g, "").toUpperCase();
  return `https://find-and-update.company-information.service.gov.uk/company/${crn}`;
}

export default async function DashboardOrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await requireClientSession();
  const { id } = await params;
  const locale = await getClientDashboardLocale(session.user.id);
  const t = (key: Parameters<typeof dashboardT>[1]) => dashboardT(locale, key);
  const ownerIds = await accessibleUserIds(session.user.id);

  const order = await prisma.order.findFirst({
    where: { id, userId: { in: ownerIds } },
    include: {
      statusHistory: { orderBy: { createdAt: "asc" } },
      documents: { orderBy: { createdAt: "desc" } },
      invoice: { select: { id: true, status: true, invoiceNumber: true } },
      items: { include: { service: true } },
      rating: true,
      phoneNumbers: {
        select: {
          id: true,
          e164: true,
          status: true,
          countryName: true,
          countryIso: true,
          retailMonthly: true,
          currency: true,
          nextBillingAt: true,
        },
      },
      childOrders: {
        include: {
          invoice: { select: { id: true, status: true, invoiceNumber: true } },
          items: { include: { service: true } },
        },
      },
    },
  });
  if (!order) notFound();
  if (isWalletTopUpOrder(order.notes)) {
    redirect(
      order.invoice
        ? `/dashboard/invoices/${order.invoice.id}`
        : "/dashboard/wallet",
    );
  }

  const linkedPhones =
    order.phoneNumbers.length > 0
      ? order.phoneNumbers
      : await prisma.phoneNumber.findMany({
          where: {
            pendingRenewalOrderId: order.id,
            userId: { in: ownerIds },
          },
          select: {
            id: true,
            e164: true,
            status: true,
            countryName: true,
            countryIso: true,
            retailMonthly: true,
            currency: true,
            nextBillingAt: true,
          },
        });

  const isOwner = order.userId === session.user.id;
  const canBill = await canManageBilling(order.userId, session.user.id);

  const [addable, upgrades, existingRating, chLive] = await Promise.all([
    listAddableServices(order.id, order.userId),
    listPackageUpgrades(order.id, order.userId),
    getOrderRating(order.id, order.userId),
    order.companiesHouseRef
      ? fetchCompanyProfileLive(order.companiesHouseRef)
      : Promise.resolve(null),
  ]);

  const filings = buildFilingReminders({
    incorporationDate: order.incorporationDate,
    completedAt: order.completedAt,
    accountsNextDue: chLive?.accountsNextDue,
    confirmationNextDue: chLive?.confirmationNextDue,
  });

  const directors = Array.isArray(order.directors)
    ? (order.directors as Array<Record<string, string>>)
    : [];
  const shareholders = Array.isArray(order.shareholders)
    ? (order.shareholders as Array<Record<string, string>>)
    : [];

  // Company-formation sections (SIC, CH lookup, partners, filing reminders)
  // only make sense for orders tied to a real company — true for FORMATION
  // orders and for PVO (which looks up an existing company), false for
  // standalone services with no company involved (translation, legalisation).
  const isUsaOrder = order.jurisdiction === "USA";
  const isAdvisoryOrder = order.jurisdiction === "ADVISORY";
  const hasCompany = Boolean(order.companiesHouseRef) && !isUsaOrder;
  const isTrademarkOrder =
    order.orderType === "SERVICE_ONLY" &&
    order.items.some((item) => {
      const meta = (item.customFieldValues || {}) as { kind?: string };
      return (
        meta.kind === "uk_trademark" ||
        isUkTrademarkServiceSlug(item.service?.slug)
      );
    });
  const trademarkPaid =
    order.invoice?.status === "PAID" ||
    ["PAYMENT_RECEIVED", "IN_PROGRESS", "SUBMITTED_TO_CH", "APPROVED", "COMPLETED"].includes(
      order.status,
    );
  const trademarkSteps = isTrademarkOrder
    ? buildTrademarkExecutionSteps({
        paid: trademarkPaid,
        completed: order.status === "COMPLETED",
      })
    : null;

  const companyDocs = order.documents.filter(
    (d) =>
      !isTrademarkCertificateSlot(d.slotKey) &&
      (d.source === "ADMIN" ||
        d.type === "CERTIFICATE_OF_INCORPORATION" ||
        d.slotKey === "source_document" ||
        !d.slotKey),
  );

  const canRate = isOwner && ["COMPLETED", "APPROVED"].includes(order.status);
  const rating = existingRating || order.rating;

  async function requestAmendment() {
    "use server";
    const s = await requireClientSession();
    const o = await prisma.order.findFirst({
      where: { id, userId: s.user.id },
      select: { id: true, orderNumber: true, companyName: true },
    });
    if (!o) return;
    const loc = await getClientDashboardLocale(s.user.id);
    const ticket = await createClientTicket({
      userId: s.user.id,
      subject: `Partner amendment · ${o.orderNumber}`,
      body:
        loc === "en"
          ? `Please update partner/director details for ${o.companyName} (${o.orderNumber}).`
          : `يرجى تعديل بيانات الشركاء/المديرين لشركة ${o.companyName} (${o.orderNumber}).`,
      department: "FORMATION",
      orderId: o.id,
      authorName: s.user.name || s.user.email || "Client",
    });
    revalidatePath("/dashboard/support");
    redirect(`/dashboard/support/${ticket.id}`);
  }

  async function addServiceAction(formData: FormData) {
    "use server";
    const s = await requireClientSession();
    const serviceId = String(formData.get("serviceId") || "");
    if (!serviceId) return;
    try {
      const o = await prisma.order.findFirst({
        where: { id },
        select: { userId: true },
      });
      if (!o || !(await canManageBilling(o.userId, s.user.id))) {
        redirect(`/dashboard/orders/${id}?addonError=1`);
      }
      const result = await addServiceToOrder({
        parentOrderId: id,
        userId: o.userId,
        serviceId,
      });
      revalidatePath(`/dashboard/orders/${id}`);
      redirect(`/dashboard/invoices/${result.invoice.id}`);
    } catch (error) {
      if (isNextRedirect(error)) throw error;
      console.error("addServiceAction", error);
      redirect(`/dashboard/orders/${id}?addonError=1`);
    }
  }

  async function upgradeAction(formData: FormData) {
    "use server";
    const s = await requireClientSession();
    const packageSlug = String(formData.get("packageSlug") || "");
    if (!packageSlug) return;
    try {
      const o = await prisma.order.findFirst({
        where: { id },
        select: { userId: true },
      });
      if (!o || !(await canManageBilling(o.userId, s.user.id))) {
        redirect(`/dashboard/orders/${id}?upgradeError=1`);
      }
      const result = await createPackageUpgradeOrder({
        parentOrderId: id,
        userId: o.userId,
        packageSlug,
      });
      revalidatePath(`/dashboard/orders/${id}`);
      redirect(`/dashboard/invoices/${result.invoice.id}`);
    } catch (error) {
      if (isNextRedirect(error)) throw error;
      console.error("upgradeAction", error);
      redirect(`/dashboard/orders/${id}?upgradeError=1`);
    }
  }

  async function rateAction(formData: FormData) {
    "use server";
    const s = await requireClientSession();
    const stars = Number(formData.get("stars") || 0);
    const comment = String(formData.get("comment") || "") || null;
    try {
      await submitOrderRating({
        orderId: id,
        userId: s.user.id,
        stars,
        comment,
      });
      revalidatePath(`/dashboard/orders/${id}`);
      redirect(`/dashboard/orders/${id}?rated=1`);
    } catch (error) {
      if (isNextRedirect(error)) throw error;
      console.error("rateAction", error);
      redirect(`/dashboard/orders/${id}?rateError=1`);
    }
  }

  const waMsg =
    locale === "en"
      ? `Hello, regarding order ${order.orderNumber} (${order.companyName}).`
      : `مرحباً، بخصوص الطلب ${order.orderNumber} (${order.companyName}).`;

  return (
    <div className="space-y-6">
      <div>
        <Link href="/dashboard/orders" className="text-sm text-[var(--primary)]">
          ← {t("orders")}
        </Link>
        <h1 className="mt-2 text-3xl font-bold">{order.companyName}</h1>
        <p className="mt-1 text-[var(--text-secondary)]">
          {order.orderNumber} ·{" "}
          {orderStatusLabel(order.status, locale, order.jurisdiction)}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <a
            href={whatsappHref(waMsg, locale)}
            className="btn btn-ghost px-3 py-2 text-sm"
            target="_blank"
            rel="noreferrer"
          >
            {t("whatsappOrder")}
          </a>
          {order.invoice &&
          ["SENT", "OVERDUE", "DRAFT"].includes(order.invoice.status) ? (
            <Link
              href={`/dashboard/invoices/${order.invoice.id}`}
              className="btn btn-gold px-3 py-2 text-sm"
            >
              {t("payNow")}
            </Link>
          ) : null}
          {order.invoice?.status === "PAID" &&
          ["AWAITING_UPLOAD", "NEEDS_REVISION", "UNDER_REVIEW"].includes(order.kycStatus) ? (
            <Link
              href={`/dashboard/orders/${order.id}/identity`}
              className="btn btn-gold px-3 py-2 text-sm"
            >
              {locale === "en" ? "Verify identity" : "تحقق الهوية"}
            </Link>
          ) : null}
          {["AWAITING_UPLOAD", "UNDER_REVIEW", "NEEDS_REVISION", "VERIFIED"].includes(
            order.kycStatus,
          ) ? (
            <Link
              href={`/dashboard/orders/${order.id}/documents`}
              className="btn btn-ghost px-3 py-2 text-sm"
            >
              {order.kycStatus === "VERIFIED"
                ? t("documents")
                : order.kycStatus === "NEEDS_REVISION"
                  ? t("fixDocs")
                  : t("uploadDocs")}
            </Link>
          ) : null}
          <Link
            href={`/dashboard/orders/${order.id}/contract`}
            className="btn btn-gold px-3 py-2 text-sm"
          >
            {locale === "en" ? "Service contract" : "عقد تنفيذ الخدمة"}
          </Link>
          <Link
            href="/dashboard/companies"
            className="btn btn-ghost px-3 py-2 text-sm"
          >
            {t("companiesHub")}
          </Link>
        </div>
      </div>

      <BusinessBankingCompact locale={locale} />

      {linkedPhones.length > 0 ? (
        <div className="rounded-xl border border-[var(--border)] p-4">
          <h2 className="text-lg font-semibold">
            {locale === "en" ? "Phone services" : "الخدمات الهاتفية"}
          </h2>
          <ul className="mt-3 space-y-2">
            {linkedPhones.map((phone) => (
              <li
                key={phone.id}
                className="flex flex-wrap items-center justify-between gap-2 text-sm"
              >
                <div>
                  <span dir="ltr" className="font-medium">
                    {phone.e164 || "—"}
                  </span>
                  <span className="ms-2 text-[var(--text-secondary)]">
                    {phone.countryName || phone.countryIso} · {phone.status}
                  </span>
                </div>
                <Link
                  href={`/dashboard/phone-numbers/${phone.id}`}
                  className="text-[var(--primary-light)]"
                >
                  {locale === "en" ? "Manage" : "إدارة"}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="platform-kpi">
          <div className="platform-kpi__label">
            {locale === "en" ? "Amount" : "المبلغ"}
          </div>
          <div className="platform-kpi__value">
            {formatCurrency(order.totalAmount, order.currency)}
          </div>
        </div>
        <div className="platform-kpi">
          <div className="platform-kpi__label">
            {locale === "en" ? "Created" : "تاريخ الإنشاء"}
          </div>
          <div className="mt-2 font-semibold">{formatDate(order.createdAt)}</div>
        </div>
        {isUsaOrder ? (
          <div className="platform-kpi">
            <div className="platform-kpi__label">
              {locale === "en" ? "US entity" : "الكيان الأمريكي"}
            </div>
            <div className="mt-2 font-semibold" dir="ltr">
              {order.usaEntityType || "—"} · {order.usaStateCode || "—"}
            </div>
          </div>
        ) : hasCompany ? (
          <div className="platform-kpi">
            <div className="platform-kpi__label">SIC</div>
            <div className="mt-2 font-semibold">{order.sicCode || "—"}</div>
          </div>
        ) : (
          <div className="platform-kpi">
            <div className="platform-kpi__label">
              {locale === "en" ? "Service" : "الخدمة"}
            </div>
            <div className="mt-2 font-semibold">
              {locale === "en"
                ? order.items[0]?.service.nameEn
                : order.items[0]?.service.nameAr || "—"}
            </div>
          </div>
        )}
      </div>

      {isUsaOrder ? (
        <div className="platform-kpi space-y-2 text-sm">
          <h2 className="text-lg font-bold">
            {locale === "en" ? "USA formation details" : "تفاصيل التأسيس الأمريكي"}
          </h2>
          <p>
            {locale === "en" ? "State" : "الولاية"}:{" "}
            <strong dir="ltr">{order.usaStateCode || "—"}</strong>
          </p>
          <p>
            {locale === "en" ? "Entity" : "النوع"}:{" "}
            <strong dir="ltr">
              {order.usaEntityType === "CORP"
                ? order.usaTaxElection === "S"
                  ? "S-Corporation"
                  : "C-Corporation"
                : "LLC"}
            </strong>
          </p>
          {order.usaStructureType ? (
            <p>
              {locale === "en" ? "Management" : "الإدارة"}:{" "}
              <strong dir="ltr">{order.usaStructureType}</strong>
            </p>
          ) : null}
          <p className="text-[var(--text-muted)]">
            {locale === "en"
              ? "After payment, upload identity documents from this order. Staff then files with the state register."
              : "بعد الدفع ارفع مستندات الهوية من هذا الطلب. بعدها يقدّم الفريق الملف لسجل الولاية."}
          </p>
        </div>
      ) : null}

      {isAdvisoryOrder ? (
        <div className="platform-kpi space-y-2 text-sm">
          <h2 className="text-lg font-bold">
            {locale === "en" ? "Consultation details" : "تفاصيل الاستشارة"}
          </h2>
          <p>
            {locale === "en"
              ? "Pay the invoice, then upload any supporting files from order documents. Our team delivers a written report and marks the order complete."
              : "ادفع الفاتورة ثم ارفع أي ملفات داعمة من مستندات الطلب. يسلّم الفريق تقريراً مكتوباً ثم يُغلق الطلب كمكتمل."}
          </p>
          <p>
            <Link href="/dashboard/consultations" className="text-[var(--primary-light)]">
              {locale === "en" ? "All consultations →" : "كل الاستشارات ←"}
            </Link>
          </p>
        </div>
      ) : null}

      <div className="grid gap-6 xl:grid-cols-2">
        {trademarkSteps ? (
          <TrademarkExecutionPath
            steps={trademarkSteps}
            isEn={locale === "en"}
            variant="panel"
          />
        ) : (
          <OrderTimeline
            currentStatus={order.status}
            history={order.statusHistory}
            locale={locale}
            jurisdiction={order.jurisdiction}
            steps={isUsaOrder || hasCompany ? undefined : SERVICE_TIMELINE_STEPS}
          />
        )}

        {hasCompany ? (
          <div className="platform-kpi space-y-3">
            <h2 className="font-bold">{t("companyData")}</h2>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-[var(--text-muted)]">
                  {locale === "en" ? "Company number" : "رقم الشركة"}
                </dt>
                <dd dir="ltr" className="font-semibold">
                  {order.companiesHouseRef || "—"}
                </dd>
              </div>
              {chLive ? (
                <div className="flex justify-between gap-4">
                  <dt className="text-[var(--text-muted)]">{t("chStatus")}</dt>
                  <dd className="font-semibold capitalize">
                    {chLive.status || "—"}
                    {chLive.source === "companies_house" ? (
                      <span className="ms-1 text-xs text-[var(--text-muted)]">
                        (live)
                      </span>
                    ) : null}
                  </dd>
                </div>
              ) : null}
              <div className="flex justify-between gap-4">
                <dt className="text-[var(--text-muted)]">
                  {locale === "en" ? "Incorporated" : "تاريخ التأسيس"}
                </dt>
                <dd className="font-semibold">
                  {chLive?.incorporatedOn ||
                    (order.incorporationDate
                      ? formatDate(order.incorporationDate)
                      : order.completedAt
                        ? formatDate(order.completedAt)
                        : "—")}
                </dd>
              </div>
              <div>
                <dt className="text-[var(--text-muted)]">
                  {locale === "en" ? "Registered address" : "العنوان المسجّل"}
                </dt>
                <dd className="mt-1 font-semibold" dir="ltr">
                  {chLive?.registeredOffice || order.registeredAddress || "—"}
                </dd>
              </div>
            </dl>
            {order.companiesHouseRef ? (
              <a
                href={companiesHouseUrl(order.companiesHouseRef)}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost inline-flex px-3 py-2 text-sm"
              >
                {t("viewOnCH")}
              </a>
            ) : null}
          </div>
        ) : (
          <div className="platform-kpi space-y-3">
            <h2 className="font-bold">
              {isTrademarkOrder
                ? locale === "en"
                  ? "Trademark details"
                  : "تفاصيل العلامة التجارية"
                : locale === "en"
                  ? "Service details"
                  : "تفاصيل الخدمة"}
            </h2>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-[var(--text-muted)]">
                  {locale === "en" ? "Service" : "الخدمة"}
                </dt>
                <dd className="font-semibold">
                  {locale === "en"
                    ? order.items[0]?.service.nameEn
                    : order.items[0]?.service.nameAr || "—"}
                </dd>
              </div>
              {isTrademarkOrder && order.externalFilingRef ? (
                <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-3">
                  <dt className="text-xs font-medium uppercase tracking-wide text-[var(--text-muted)]">
                    {locale === "en"
                      ? "Trade mark number"
                      : "رقم العلامة التجارية"}
                  </dt>
                  <dd
                    className="mt-1 text-xl font-bold tracking-wide text-emerald-700"
                    dir="ltr"
                  >
                    {order.externalFilingRef}
                  </dd>
                  <a
                    href={`https://trademarks.ipo.gov.uk/ipo-tmcase/page/Results/1/${encodeURIComponent(order.externalFilingRef)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex text-sm text-[var(--primary-light)] underline-offset-2 hover:underline"
                  >
                    {locale === "en" ? "View on UKIPO →" : "عرض على UKIPO ←"}
                  </a>
                </div>
              ) : null}
              {isTrademarkOrder ? (
                <div className="space-y-2 pt-1">
                  <dt className="text-xs font-medium uppercase tracking-wide text-[var(--text-muted)]">
                    {locale === "en"
                      ? "UKIPO certificates"
                      : "شهادات UKIPO"}
                  </dt>
                  <dd className="space-y-2">
                    {TRADEMARK_CERTIFICATE_SLOTS.map((slot) => {
                      const doc = order.documents.find(
                        (d) => d.slotKey === slot.key,
                      );
                      return (
                        <div
                          key={slot.key}
                          className="rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] px-3 py-2.5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-semibold">
                              {locale === "en" ? slot.labelEn : slot.labelAr}
                            </span>
                            {doc ? (
                              <a
                                href={documentDownloadHref(doc)}
                                className="text-sm text-[var(--primary)] underline-offset-2 hover:underline"
                                target="_blank"
                                rel="noreferrer"
                              >
                                {locale === "en" ? "Download" : "تحميل"}
                              </a>
                            ) : (
                              <span className="text-sm text-amber-700">
                                {slot.key === TRADEMARK_FINAL_CERT_SLOT
                                  ? locale === "en"
                                    ? "Awaiting final certificate"
                                    : "بانتظار الشهادة النهائية"
                                  : locale === "en"
                                    ? "Not uploaded yet"
                                    : "لم تُرفع بعد"}
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-xs text-[var(--text-muted)]">
                            {locale === "en" ? slot.hintEn : slot.hintAr}
                          </p>
                        </div>
                      );
                    })}
                  </dd>
                </div>
              ) : null}
              <div>
                <dt className="text-[var(--text-muted)]">
                  {locale === "en" ? "Details" : "التفاصيل"}
                </dt>
                <dd className="mt-1 font-semibold">
                  {order.items[0]?.description || order.notes || "—"}
                </dd>
              </div>
            </dl>
          </div>
        )}
      </div>

      {hasCompany && filings.length > 0 ? (
        <div className="platform-kpi">
          <h2 className="mb-3 font-bold">{t("filingCabinet")}</h2>
          <ul className="space-y-2 text-sm">
            {filings.map((f) => (
              <li
                key={f.key}
                className="flex justify-between gap-4 border-b border-[var(--border)] py-2"
              >
                <span>{locale === "en" ? f.labelEn : f.labelAr}</span>
                <span dir="ltr">{f.due}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {hasCompany ? (
        <div className="platform-kpi">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-bold">{t("partners")}</h2>
            {isOwner ? (
              <form action={requestAmendment}>
                <button type="submit" className="btn btn-ghost px-3 py-2 text-sm">
                  {t("requestAmendment")}
                </button>
              </form>
            ) : null}
          </div>
          {directors.length === 0 && shareholders.length === 0 ? (
            <p className="text-sm text-[var(--text-secondary)]">—</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="platform-table text-sm">
                <thead>
                  <tr>
                    <th>{locale === "en" ? "Role" : "الدور"}</th>
                    <th>{locale === "en" ? "Name" : "الاسم"}</th>
                    <th>{locale === "en" ? "Nationality" : "الجنسية"}</th>
                    <th>{locale === "en" ? "Shares" : "الأسهم"}</th>
                  </tr>
                </thead>
                <tbody>
                  {directors.map((d, i) => (
                    <tr key={`d-${i}`}>
                      <td>{locale === "en" ? "Director" : "مدير"}</td>
                      <td>{d.name || d.fullName || "—"}</td>
                      <td>{d.nationality || "—"}</td>
                      <td>—</td>
                    </tr>
                  ))}
                  {shareholders.map((s, i) => (
                    <tr key={`s-${i}`}>
                      <td>{locale === "en" ? "Shareholder" : "شريك"}</td>
                      <td>{s.name || s.fullName || "—"}</td>
                      <td>{s.nationality || "—"}</td>
                      <td>{s.shares || s.percentage || "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ) : null}

      {(companyDocs.length > 0 || order.certificateUrl) && (
        <div className="platform-kpi">
          <h2 className="mb-3 font-bold">{t("companyDocs")}</h2>
          <ul className="space-y-2 text-sm">
            {order.certificateUrl ? (
              <li>
                <a
                  href={order.certificateUrl}
                  className="text-[var(--primary)]"
                  target="_blank"
                  rel="noreferrer"
                >
                  Certificate of Incorporation
                </a>
              </li>
            ) : null}
            {companyDocs.map((doc) => (
              <li key={doc.id}>
                <a
                  href={documentDownloadHref(doc)}
                  className="text-[var(--primary)]"
                >
                  {locale === "en"
                    ? doc.nameEn || doc.nameAr
                    : doc.nameAr || doc.nameEn}
                </a>
                <span className="text-[var(--text-muted)]">
                  {" "}
                  · {formatDate(doc.createdAt)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {hasCompany && canBill && upgrades.upgrades.length > 0 ? (
        <div className="platform-kpi">
          <h2 className="mb-3 font-bold">{t("upgradePackage")}</h2>
          {upgrades.current ? (
            <p className="mb-3 text-sm text-[var(--text-secondary)]">
              {locale === "en" ? "Current:" : "الحالية:"}{" "}
              {locale === "en"
                ? upgrades.current.nameEn
                : upgrades.current.nameAr}
            </p>
          ) : null}
          <form action={upgradeAction} className="flex flex-wrap gap-2">
            <select name="packageSlug" className="input max-w-md" required>
              <option value="">
                {locale === "en" ? "Select upgrade…" : "اختر الترقية…"}
              </option>
              {upgrades.upgrades.map((pkg) => {
                const diff =
                  Number(pkg.price) -
                  Number(upgrades.currentPrice || upgrades.current?.price || 0);
                return (
                  <option key={pkg.id} value={pkg.slug}>
                    {locale === "en" ? pkg.nameEn : pkg.nameAr} — +£
                    {diff.toFixed(2)}
                  </option>
                );
              })}
            </select>
            <button type="submit" className="btn btn-gold px-3 py-2 text-sm">
              {t("upgradePackage")}
            </button>
          </form>
        </div>
      ) : null}

      {hasCompany && canBill && addable.length > 0 ? (
        <div className="platform-kpi">
          <h2 className="mb-3 font-bold">{t("addService")}</h2>
          <form action={addServiceAction} className="flex flex-wrap gap-2">
            <select name="serviceId" className="input max-w-md" required>
              <option value="">
                {locale === "en" ? "Select a service…" : "اختر خدمة…"}
              </option>
              {addable.map((svc) => (
                <option key={svc.id} value={svc.id}>
                  {locale === "en" ? svc.nameEn : svc.nameAr} — £
                  {Number(svc.price).toFixed(2)}
                </option>
              ))}
            </select>
            <button type="submit" className="btn btn-gold px-3 py-2 text-sm">
              {t("addService")}
            </button>
          </form>
          {order.childOrders.length > 0 ? (
            <ul className="mt-4 space-y-2 text-sm text-[var(--text-secondary)]">
              {order.childOrders.map((child) => (
                <li key={child.id}>
                  {child.items.map((i) => i.service.nameAr).join(", ")} ·{" "}
                  {child.invoice ? (
                    <Link
                      href={`/dashboard/invoices/${child.invoice.id}`}
                      className="text-[var(--primary)]"
                    >
                      {child.invoice.invoiceNumber}
                    </Link>
                  ) : (
                    child.orderNumber
                  )}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}

      {canRate ? (
        <div className="platform-kpi max-w-xl space-y-3">
          <h2 className="font-bold">{t("rateOrder")}</h2>
          {rating ? (
            <p className="text-sm">
              {"★".repeat(rating.stars)}
              {"☆".repeat(5 - rating.stars)}
              {rating.comment ? (
                <span className="ms-2 text-[var(--text-secondary)]">
                  {rating.comment}
                </span>
              ) : null}
            </p>
          ) : (
            <form action={rateAction} className="grid gap-3">
              <label className="text-sm">
                {locale === "en" ? "Stars" : "التقييم"}
                <select className="input mt-2" name="stars" defaultValue="5">
                  {[5, 4, 3, 2, 1].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </label>
              <label className="text-sm">
                {locale === "en" ? "Comment (optional)" : "تعليق (اختياري)"}
                <textarea className="input mt-2" name="comment" rows={3} />
              </label>
              <button type="submit" className="btn btn-gold px-4 py-2">
                {t("rateOrder")}
              </button>
            </form>
          )}
        </div>
      ) : null}
    </div>
  );
}
