import { Fragment } from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireClientSession } from "@/server/auth/guards";
import { StartIdentityAfterPayment } from "@/components/client/start-identity-after-payment";
import { prisma } from "@/server/db/prisma";
import { formatDate } from "@/lib/dates";
import { formatCurrency } from "@/lib/format";
import { INVOICE_STATUS_AR } from "@/server/services/admin";
import {
  isStripeGatewayActive,
  stripeCheckoutCurrency,
} from "@/server/services/stripe";
import {
  formatStripeFeeMinor,
  getStripeFeePassConfig,
  grossUpForStripeFees,
} from "@/server/services/stripe-fees";
import {
  formatPayPalFeeMinor,
  getPayPalFeePassConfig,
  grossUpForPayPalFees,
} from "@/server/services/paypal-fees";
import { isPayPalGatewayActive } from "@/server/services/paypal";
import { applyCreditToInvoice } from "@/server/services/credit";
import { quoteCoupon, redeemCoupon } from "@/server/services/coupons";
import { siteConfig } from "@/lib/site";
import { splitOrderLines } from "@/lib/order-lines";
import { hostedStripeInvoiceUrl } from "@/lib/external-stripe-invoice";
import { InvoicePayFocus } from "@/components/client/invoice-pay-focus";
import { InvoicePaymentMethods } from "@/components/client/invoice-payment-methods";
import {
  accessibleUserIds,
  canManageBilling,
} from "@/server/services/account-team";
import { getClientDashboardLocale } from "@/server/auth/dashboard-locale";
import { dashboardT } from "@/lib/dashboard-i18n";
import { MetaPurchaseBeacon } from "@/components/seo/meta-purchase-beacon";
import { catalogRetailerId, packageRetailerId } from "@/lib/meta-catalog";
import { TrademarkExecutionPath } from "@/components/client/trademark-execution-path";
import {
  buildTrademarkExecutionSteps,
  isUkTrademarkServiceSlug,
} from "@/lib/trademark-execution-path";

const INVOICE_STATUS_EN: Record<string, string> = {
  DRAFT: "Draft",
  SENT: "Sent",
  PAID: "Paid",
  OVERDUE: "Overdue",
  CANCELLED: "Cancelled",
  REFUNDED: "Refunded",
};

type PageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{
    paid?: string;
    cancelled?: string;
    pay?: string;
    ok?: string;
    error?: string;
  }>;
};

export default async function DashboardInvoiceDetailPage({
  params,
  searchParams,
}: PageProps) {
  const session = await requireClientSession();
  const locale = await getClientDashboardLocale(session.user.id);
  const t = (key: Parameters<typeof dashboardT>[1]) => dashboardT(locale, key);
  const isEn = locale === "en";
  const { id } = await params;
  const sp = await searchParams;
  const ownerIds = await accessibleUserIds(session.user.id);

  const invoice = await prisma.invoice.findFirst({
    where: { id, userId: { in: ownerIds } },
    include: {
      order: {
        include: {
          package: true,
          activity: true,
          items: {
            include: {
              service: true,
              selectedOptions: { include: { option: true } },
            },
          },
          documents: {
            orderBy: { createdAt: "asc" },
            select: {
              id: true,
              nameAr: true,
              nameEn: true,
              mimeType: true,
              slotKey: true,
              source: true,
            },
          },
        },
      },
      payments: { orderBy: { createdAt: "desc" } },
    },
  });
  if (!invoice) notFound();

  const proofDocs = invoice.order.documents.filter(
    (d) =>
      d.slotKey === "trademark_logo" ||
      d.slotKey === "trademark_prior_certificate" ||
      (d.mimeType || "").startsWith("image/"),
  );
  const proofImageMeta = invoice.order.items
    .map((item) => {
      const meta = (item.customFieldValues || {}) as { proofImageUrl?: string };
      return typeof meta.proofImageUrl === "string" ? meta.proofImageUrl : "";
    })
    .find((url) => /^https?:\/\//i.test(url));

  const linkedPhone = await prisma.phoneNumber.findFirst({
    where: {
      userId: { in: ownerIds },
      OR: [{ invoiceId: invoice.id }, { orderId: invoice.orderId }, { pendingRenewalOrderId: invoice.orderId }],
    },
    select: { id: true, e164: true, status: true },
  });

  const unpaid = !["PAID", "CANCELLED", "REFUNDED"].includes(invoice.status);
  const canPay = await canManageBilling(invoice.userId, session.user.id);
  const stripeOnly = invoice.order.items.some((item) => {
    const meta = (item.customFieldValues || {}) as { stripeOnly?: boolean };
    return meta.stripeOnly === true;
  });
  const aedEquivalent = (() => {
    for (const item of invoice.order.items) {
      const meta = (item.customFieldValues || {}) as {
        packagePriceAed?: number;
        aedEquivalent?: number;
      };
      const n = Number(meta.packagePriceAed ?? meta.aedEquivalent);
      if (Number.isFinite(n) && n > 0) return n;
    }
    return null;
  })();
  /** Show AED as the customer-facing amount; Stripe still charges invoice.currency (GBP). */
  const displayAedPrimary =
    aedEquivalent != null &&
    String(invoice.currency || "").toUpperCase() === "GBP";
  const hostedPayUrl = hostedStripeInvoiceUrl(invoice.notes);
  const stripeReady =
    unpaid && canPay && (Boolean(hostedPayUrl) || (await isStripeGatewayActive()));
  const paypalReady =
    unpaid &&
    canPay &&
    !stripeOnly &&
    !hostedPayUrl &&
    (await isPayPalGatewayActive());
  const preferred = sp.pay || invoice.order.preferredPaymentMethod || "";
  const money = (n: number) => formatCurrency(n, invoice.currency);
  const formatAedDisplay = (n: number) =>
    `AED ${n.toLocaleString("en-AE", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  const aedForGbpShare = (gbpAmount: number) => {
    if (!displayAedPrimary || aedEquivalent == null) return null;
    const total = Number(invoice.total);
    if (!(total > 0)) return aedEquivalent;
    return (aedEquivalent * gbpAmount) / total;
  };
  const displayMoney = (gbpAmount: number) => {
    const aed = aedForGbpShare(gbpAmount);
    return aed != null ? formatAedDisplay(aed) : money(gbpAmount);
  };

  const payableMajor = Number(invoice.total) - Number(invoice.creditApplied);
  const netMinor = Math.round(payableMajor * 100);
  const feeLocale = locale === "en" ? "en" : "ar";

  let stripeFeeEstimateLabel: string | null = null;
  if (stripeReady) {
    const currency = stripeCheckoutCurrency(invoice.currency);
    const feeCfg = getStripeFeePassConfig(currency, {
      userId: invoice.userId,
      email: session.user.email,
    });
    const gross = grossUpForStripeFees(netMinor, currency, feeCfg);
    if (gross.feeMinor > 0) {
      stripeFeeEstimateLabel = formatStripeFeeMinor(
        gross.feeMinor,
        currency,
        feeLocale,
      );
    }
  }

  let paypalFeeEstimateLabel: string | null = null;
  if (paypalReady) {
    const currency = (invoice.currency || "GBP").toUpperCase();
    const feeCfg = getPayPalFeePassConfig(currency);
    const gross = grossUpForPayPalFees(netMinor, currency, feeCfg);
    if (gross.feeMinor > 0) {
      paypalFeeEstimateLabel = formatPayPalFeeMinor(
        gross.feeMinor,
        currency,
        feeLocale,
      );
    }
  }
  const isServiceOnly = invoice.order.orderType === "SERVICE_ONLY";
  const isTrademarkService =
    isServiceOnly &&
    (Boolean(proofImageMeta) ||
      proofDocs.some(
        (d) =>
          d.slotKey === "trademark_logo" ||
          d.slotKey === "trademark_prior_certificate",
      ) ||
      invoice.order.items.some((item) => {
        const meta = (item.customFieldValues || {}) as { kind?: string };
        return (
          meta.kind === "uk_trademark" ||
          isUkTrademarkServiceSlug(item.service.slug)
        );
      }));
  const trademarkSteps = isTrademarkService
    ? buildTrademarkExecutionSteps({
        paid: !unpaid,
        completed: invoice.order.status === "COMPLETED",
      })
    : null;
  const isPhoneService =
    isServiceOnly &&
    (Boolean(linkedPhone) ||
      invoice.order.items.some((item) => {
        const meta = (item.customFieldValues || {}) as { kind?: string };
        const text = `${item.description || ""} ${item.service.nameEn || ""} ${item.service.nameAr || ""}`;
        return meta.kind === "did_flat_rate" || /\bDID\b|virtual number|رقم/i.test(text);
      }));
  const needsKyc =
    !isServiceOnly &&
    ["AWAITING_UPLOAD", "NEEDS_REVISION"].includes(invoice.order.kycStatus);
  const { formationItems, otherItems } = splitOrderLines(invoice.order.items);
  const otherItemsSum = otherItems.reduce(
    (sum, item) => sum + Number(item.price),
    0,
  );

  const payable = Number(invoice.total) - Number(invoice.creditApplied);
  const owner = canPay
    ? await prisma.user.findUnique({
        where: { id: invoice.userId },
        select: { creditBalance: true },
      })
    : null;
  const creditAvailable =
    canPay && unpaid && Number(owner?.creditBalance || 0) > 0;

  const statusLabel = isEn
    ? INVOICE_STATUS_EN[invoice.status] || invoice.status
    : INVOICE_STATUS_AR[invoice.status];

  async function applyCredit() {
    "use server";
    const s = await requireClientSession();
    await applyCreditToInvoice(id, s.user.id);
    revalidatePath(`/dashboard/invoices/${id}`);
  }

  async function applyCoupon(formData: FormData) {
    "use server";
    const s = await requireClientSession();
    const current = await prisma.invoice.findFirst({
      where: { id, userId: { in: await accessibleUserIds(s.user.id) } },
    });
    if (!current) notFound();
    if (!(await canManageBilling(current.userId, s.user.id))) {
      redirect(`/dashboard/invoices/${id}?error=${encodeURIComponent("صلاحية غير كافية")}`);
    }
    if (["PAID", "CANCELLED", "REFUNDED"].includes(current.status)) {
      redirect(`/dashboard/invoices/${id}`);
    }
    if (Number(current.discount) > 0) {
      redirect(
        `/dashboard/invoices/${id}?error=${encodeURIComponent("يوجد خصم مطبّق بالفعل على هذه الفاتورة")}`,
      );
    }

    const code = String(formData.get("code") || "");
    const result = await quoteCoupon(code, Number(current.subtotal));
    if (!result.ok) {
      redirect(`/dashboard/invoices/${id}?error=${encodeURIComponent(result.error)}`);
    }

    const newTotal = Math.max(
      0,
      Number(current.subtotal) +
        Number(current.tax) -
        result.quote.discount -
        Number(current.creditApplied),
    );
    await prisma.invoice.update({
      where: { id },
      data: {
        discount: result.quote.discount,
        total: newTotal,
        notes: `${current.notes ? `${current.notes}\n` : ""}[coupon:${result.quote.code}] ${new Date().toISOString()}`,
      },
    });
    await redeemCoupon(result.quote.couponId);

    revalidatePath(`/dashboard/invoices/${id}`);
    redirect(
      `/dashboard/invoices/${id}?ok=${encodeURIComponent("تم تطبيق كود الخصم")}`,
    );
  }

  const waText = encodeURIComponent(
    isEn
      ? `Hello, I'd like to confirm payment of invoice ${invoice.invoiceNumber} for ${formatCurrency(payable)} — ref ${invoice.invoiceNumber}`
      : `مرحباً، أود تأكيد دفع الفاتورة ${invoice.invoiceNumber} بمبلغ ${formatCurrency(payable)} — المرجع ${invoice.invoiceNumber}`,
  );

  const statusTone = invoiceStatusTone(invoice.status);
  const showPayFocus = Boolean(sp.pay && unpaid);

  const purchaseValue = Number(invoice.total) || 0;
  const purchaseEnabled = invoice.status === "PAID" || sp.paid === "1";
  const purchaseContentIds: string[] = [];
  let purchaseContentName = "";
  if (invoice.order.activity?.slug) {
    purchaseContentIds.push(catalogRetailerId(invoice.order.activity.slug));
    const act = invoice.order.activity;
    purchaseContentName =
      act.packageNameEn ||
      act.packageNameAr ||
      act.navLabelEn ||
      act.navLabelAr ||
      invoice.order.companyName;
  } else if (invoice.order.package?.slug || invoice.order.package?.id) {
    const pkg = invoice.order.package;
    purchaseContentIds.push(
      packageRetailerId(String(pkg.slug || pkg.id)),
    );
    purchaseContentName =
      pkg.nameEn || pkg.nameAr || invoice.order.companyName;
  }

  return (
    <div className="invoice-page">
      <InvoicePayFocus active={showPayFocus} />
      <MetaPurchaseBeacon
        invoiceId={invoice.id}
        orderId={invoice.orderId}
        value={purchaseValue}
        currency={(invoice.currency || "GBP").toUpperCase()}
        contentIds={purchaseContentIds}
        contentName={purchaseContentName}
        orderNumber={invoice.order.orderNumber}
        enabled={purchaseEnabled}
      />

      <StartIdentityAfterPayment
        orderId={invoice.orderId}
        enabled={sp.paid === "1" || (!unpaid && needsKyc)}
        autoStart={sp.paid === "1"}
      />

      {sp.paid === "1" ? (
        <div className="invoice-alert invoice-alert--success" role="status">
          {isEn
            ? "Thank you — once payment is confirmed, identity verification with Persona starts immediately."
            : "شكراً — بعد تأكيد الدفع يبدأ تحقق الهوية عبر Persona مباشرة."}
        </div>
      ) : null}
      {sp.cancelled === "1" ? (
        <div className="invoice-alert invoice-alert--warning" role="status">
          {isEn
            ? "Payment session cancelled. You can try again below."
            : "تم إلغاء جلسة الدفع. يمكنك المحاولة مرة أخرى من الأسفل."}
        </div>
      ) : null}
      {sp.ok ? (
        <div className="invoice-alert invoice-alert--success" role="status">
          {sp.ok}
        </div>
      ) : null}
      {sp.error ? (
        <div className="invoice-alert invoice-alert--danger" role="alert">
          {sp.error === "forbidden"
            ? isEn
              ? "Insufficient permission"
              : "صلاحية غير كافية"
            : sp.error}
        </div>
      ) : null}

      <header className="invoice-hero">
        <div className="invoice-hero__main">
          <Link href="/dashboard/invoices" className="invoice-back">
            ← {t("backToInvoices")}
          </Link>
          <h1 className="invoice-hero__title">{invoice.invoiceNumber}</h1>
          <p className="invoice-hero__meta">
            <span>{invoice.order.companyName}</span>
            <span className={`invoice-status ${statusTone}`}>{statusLabel}</span>
          </p>
          {linkedPhone ? (
            <p className="mt-2 text-sm">
              <Link
                href={`/dashboard/phone-numbers/${linkedPhone.id}`}
                className="text-[var(--primary-light)]"
              >
                {isEn ? "Related phone number" : "الرقم الهاتفي المرتبط"}
                {linkedPhone.e164 ? ` · ${linkedPhone.e164}` : ""}
              </Link>
            </p>
          ) : null}
        </div>
        <div className="invoice-hero__amount">
          <span className="invoice-hero__amount-label">
            {unpaid
              ? isEn
                ? "Amount due"
                : "المبلغ المستحق"
              : isEn
                ? "Total paid"
                : "إجمالي الفاتورة"}
          </span>
          <span className="invoice-hero__amount-value" dir="ltr">
            {displayMoney(unpaid ? payable : Number(invoice.total))}
          </span>
          {displayAedPrimary ? (
            <span className="invoice-hero__due" dir="ltr">
              {isEn
                ? `Card charged in GBP: ${money(unpaid ? payable : Number(invoice.total))}`
                : `الخصم على البطاقة بالجنيه: ${money(unpaid ? payable : Number(invoice.total))}`}
            </span>
          ) : null}
          {unpaid ? (
            <span className="invoice-hero__due">
              {t("due")} {formatDate(invoice.dueDate)}
            </span>
          ) : invoice.paidAt ? (
            <span className="invoice-hero__due">
              {isEn ? "Paid on" : "دُفعت في"} {formatDate(invoice.paidAt)}
            </span>
          ) : null}
          <a
            href={`/api/invoices/${invoice.id}/pdf`}
            className="btn btn-outline-gold invoice-hero__pdf"
          >
            {t("downloadPdf")}
          </a>
        </div>
      </header>

      <div className="invoice-layout">
        <div className="invoice-layout__main">
          {trademarkSteps ? (
            <TrademarkExecutionPath
              steps={trademarkSteps}
              isEn={isEn}
              variant="card"
            />
          ) : null}

          {!trademarkSteps ? (
          <section className="invoice-card" aria-labelledby="home-whats-next">
            <h2 id="home-whats-next" className="invoice-card__title">
              {t("whatsNext")}
            </h2>
            <ol className="invoice-steps">
              <li
                className={
                  unpaid ? "invoice-steps__item invoice-steps__item--current" : "invoice-steps__item invoice-steps__item--done"
                }
              >
                <span className="invoice-steps__num">{unpaid ? "1" : "✓"}</span>
                <span className="invoice-steps__text">
                  {unpaid
                    ? isEn
                      ? "Pay the invoice (card / Apple Pay / PayPal)"
                      : "ادفع الفاتورة (بطاقة / Apple Pay / PayPal)"
                    : isEn
                      ? "Payment confirmed"
                      : "الدفع مؤكد"}
                </span>
              </li>
              {isServiceOnly ? (
                <>
                  <li
                    className={
                      !unpaid
                        ? "invoice-steps__item invoice-steps__item--current"
                        : "invoice-steps__item"
                    }
                  >
                    <span className="invoice-steps__num">2</span>
                    <span className="invoice-steps__text">
                      {isPhoneService
                        ? isEn
                          ? "We activate SIP routing for your DID"
                          : "نفعّل توجيه SIP للرقم (DID)"
                        : isEn
                          ? "Our team processes your service order"
                          : "فريقنا ينفّذ طلب الخدمة"}
                    </span>
                  </li>
                  <li className="invoice-steps__item">
                    <span className="invoice-steps__num">3</span>
                    <span className="invoice-steps__text">
                      {isPhoneService
                        ? isEn
                          ? "Your number goes live in Phone numbers"
                          : "الرقم يظهر جاهزاً في أرقام الهاتف"
                        : isEn
                          ? "You receive delivery / confirmation in the client area"
                          : "تستلم التسليم أو التأكيد في لوحة العميل"}
                      {isPhoneService && linkedPhone && !unpaid ? (
                        <>
                          {" "}
                          <Link
                            href={`/dashboard/phone-numbers/${linkedPhone.id}`}
                            className="invoice-inline-link"
                          >
                            {isEn ? "Open number →" : "فتح الرقم ←"}
                          </Link>
                        </>
                      ) : null}
                    </span>
                  </li>
                </>
              ) : (
                <>
                  <li
                    className={
                      !unpaid && needsKyc
                        ? "invoice-steps__item invoice-steps__item--current"
                        : !unpaid
                          ? "invoice-steps__item invoice-steps__item--done"
                          : "invoice-steps__item"
                    }
                  >
                    <span className="invoice-steps__num">2</span>
                    <span className="invoice-steps__text">
                      {isEn
                        ? "Verify identity with Persona"
                        : "تحقق الهوية عبر Persona"}
                      {!unpaid ? (
                        <>
                          {" "}
                          <Link
                            href={`/dashboard/orders/${invoice.orderId}/identity`}
                            className="invoice-inline-link"
                          >
                            {isEn ? "Start verification →" : "ابدأ التحقق ←"}
                          </Link>
                        </>
                      ) : null}
                    </span>
                  </li>
                  <li className="invoice-steps__item">
                    <span className="invoice-steps__num">3</span>
                    <span className="invoice-steps__text">
                      {isEn
                        ? "We review docs and file with Companies House"
                        : "نراجع المستندات ونقدّم لـ Companies House"}
                    </span>
                  </li>
                  <li className="invoice-steps__item">
                    <span className="invoice-steps__num">4</span>
                    <span className="invoice-steps__text">
                      {isEn
                        ? "You receive the certificate in the client area"
                        : "تستلم شهادة التأسيس في لوحة العميل"}
                    </span>
                  </li>
                </>
              )}
            </ol>
          </section>
          ) : null}

          <section className="invoice-card invoice-line-items" aria-labelledby="invoice-lines-heading">
            <h2 id="invoice-lines-heading" className="invoice-card__title">
              {t("lineItems")}
            </h2>
            <div className="platform-table-wrap invoice-table-wrap">
              <table className="platform-table invoice-table">
                <thead>
                  <tr>
                    <th>{isEn ? "Description" : "الوصف"}</th>
                    <th>{isEn ? "Amount" : "المبلغ"}</th>
                  </tr>
                </thead>
                <tbody>
                  {formationItems.length > 0
                    ? formationItems.map((item) => (
                        <Fragment key={item.id}>
                          <tr>
                            <td>
                              {item.description ||
                                (isEn
                                  ? item.service.nameEn || item.service.nameAr
                                  : item.service.nameAr)}
                            </td>
                            <td dir="ltr">{displayMoney(Number(item.price))}</td>
                          </tr>
                          {item.selectedOptions.map((sel) => (
                            <tr key={sel.id} className="invoice-table__sub">
                              <td className="ps-6">
                                — {isEn ? sel.option.nameEn : sel.option.nameAr}
                              </td>
                              <td dir="ltr">
                                {sel.priceDelta > 0 ? "+" : ""}
                                {displayMoney(Number(sel.priceDelta))}
                              </td>
                            </tr>
                          ))}
                        </Fragment>
                      ))
                    : (() => {
                        const baseAmount = Math.max(
                          0,
                          Number(invoice.subtotal) - otherItemsSum,
                        );
                        if (baseAmount <= 0) return null;
                        const label = invoice.order.activity
                          ? isEn
                            ? `Activity package: ${invoice.order.activity.packageNameEn || invoice.order.activity.packageNameAr}`
                            : `باقة نشاط: ${invoice.order.activity.packageNameAr}`
                          : invoice.order.package
                            ? isEn
                              ? `Package: ${invoice.order.package.nameEn || invoice.order.package.nameAr}`
                              : `باقة: ${invoice.order.package.nameAr}`
                            : isServiceOnly
                              ? isEn
                                ? "Service"
                                : "خدمة"
                              : isEn
                                ? "Company formation"
                                : "تأسيس شركة";
                        return (
                          <tr>
                            <td>{label}</td>
                            <td dir="ltr">{displayMoney(baseAmount)}</td>
                          </tr>
                        );
                      })()}
                  {otherItems
                    .filter((item) => Number(item.price) > 0)
                    .map((item) => (
                      <tr key={item.id}>
                        <td>
                          {item.description ||
                            (isEn
                              ? item.service.nameEn || item.service.nameAr
                              : item.service.nameAr)}
                        </td>
                        <td dir="ltr">{displayMoney(Number(item.price))}</td>
                      </tr>
                    ))}
                  {Number(invoice.discount) > 0 ? (
                    <tr className="invoice-table__discount">
                      <td>{isEn ? "Discount" : "خصم"}</td>
                      <td dir="ltr">−{displayMoney(Number(invoice.discount))}</td>
                    </tr>
                  ) : null}
                  {Number(invoice.creditApplied) > 0 ? (
                    <tr className="invoice-table__discount">
                      <td>{isEn ? "Account credit" : "رصيد الحساب"}</td>
                      <td dir="ltr">
                        −{displayMoney(Number(invoice.creditApplied))}
                      </td>
                    </tr>
                  ) : null}
                  {Number(invoice.tax) > 0 ? (
                    <tr>
                      <td>{isEn ? "Tax" : "ضريبة"}</td>
                      <td dir="ltr">{displayMoney(Number(invoice.tax))}</td>
                    </tr>
                  ) : null}
                  {displayAedPrimary ? (
                    <tr>
                      <td>
                        {isEn
                          ? "Card charge (GBP via Stripe)"
                          : "خصم البطاقة (جنيه عبر Stripe)"}
                      </td>
                      <td dir="ltr">{money(Number(invoice.total))}</td>
                    </tr>
                  ) : null}
                  <tr className="invoice-table__total">
                    <td>{isEn ? "Total" : "الإجمالي"}</td>
                    <td dir="ltr">{displayMoney(Number(invoice.total))}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {proofDocs.length > 0 || proofImageMeta ? (
            <section
              className="invoice-card"
              aria-labelledby="invoice-proof-heading"
            >
              <h2 id="invoice-proof-heading" className="invoice-card__title">
                {isEn
                  ? "Trademark filing proof"
                  : "إثبات تسجيل العلامة التجارية"}
              </h2>
              {proofImageMeta ? (
                <figure className="mt-3 overflow-hidden rounded-lg border border-[var(--eteform-border)] bg-white p-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={proofImageMeta}
                    alt={
                      isEn
                        ? "Trademark mark submitted for UKIPO filing"
                        : "شعار العلامة المقدَّم لتسجيل UKIPO"
                    }
                    className="mx-auto max-h-56 w-auto object-contain"
                  />
                  <figcaption className="mt-2 text-center text-sm text-[var(--eteform-muted)]">
                    {isEn
                      ? "Mark image attached as filing proof"
                      : "صورة العلامة مرفقة كإثبات للتقديم"}
                  </figcaption>
                </figure>
              ) : null}
              {proofDocs.length > 0 ? (
                <ul className="mt-3 space-y-2 text-sm">
                  {proofDocs.map((doc) => (
                    <li key={doc.id}>
                      <a
                        className="invoice-inline-link"
                        href={`/api/documents/${doc.id}/file`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {isEn ? doc.nameEn || doc.nameAr : doc.nameAr}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ) : null}

          <div className="invoice-meta-grid">
            <Meta label={isEn ? "Order" : "الطلب"} value={invoice.order.orderNumber} />
            <Meta label={isEn ? "Issue date" : "تاريخ الإصدار"} value={formatDate(invoice.createdAt)} />
            <Meta label={isEn ? "Status" : "الحالة"} value={statusLabel} />
          </div>
        </div>

        <aside
          id="invoice-payment"
          className={`invoice-layout__aside invoice-pay-card${
            showPayFocus ? " invoice-pay-card--focus" : ""
          }`}
        >
          {unpaid ? (
            <>
              <h2 className="invoice-pay-card__title">{t("payment")}</h2>
              <p className="invoice-pay-card__amount">
                <span className="invoice-pay-card__amount-label">
                  {isEn ? "Pay now" : "ادفع الآن"}
                </span>
                <span className="invoice-pay-card__amount-value" dir="ltr">
                  {displayMoney(payable)}
                </span>
                {displayAedPrimary ? (
                  <span className="invoice-pay-card__amount-label" dir="ltr">
                    {isEn
                      ? `Card charged in GBP: ${money(payable)}`
                      : `الخصم على البطاقة بالجنيه: ${money(payable)}`}
                  </span>
                ) : null}
              </p>

              {!canPay ? (
                <p className="invoice-pay-card__note">
                  {isEn
                    ? "View-only access — ask the owner or account manager to complete payment."
                    : "صلاحية العرض فقط — اطلب من المالك أو مدير الحساب إتمام الدفع."}
                </p>
              ) : null}

              {Number(invoice.creditApplied) > 0 ? (
                <p className="invoice-pay-card__credit">
                  {isEn ? (
                    <>
                      {formatCurrency(invoice.creditApplied)} applied from account
                      credit.
                    </>
                  ) : (
                    <>
                      تم خصم {formatCurrency(invoice.creditApplied)} من رصيد
                      الحساب.
                    </>
                  )}
                </p>
              ) : null}

              {canPay && Number(invoice.discount) === 0 ? (
                <form action={applyCoupon} className="invoice-coupon-form">
                  <label className="invoice-coupon-form__label">
                    {isEn ? "Discount code" : "كود الخصم"}
                    <input
                      className="input invoice-coupon-form__input"
                      type="text"
                      name="code"
                      dir="ltr"
                      placeholder={isEn ? "CODE" : "الكود"}
                      required
                    />
                  </label>
                  <button className="btn btn-ghost invoice-coupon-form__btn" type="submit">
                    {isEn ? "Apply" : "تطبيق"}
                  </button>
                </form>
              ) : null}

              {creditAvailable ? (
                <form action={applyCredit} className="invoice-credit-form">
                  <button className="btn btn-ghost w-full justify-center" type="submit">
                    {isEn
                      ? `Use account credit (${formatCurrency(owner?.creditBalance)} available)`
                      : `استخدام رصيد الحساب (${formatCurrency(owner?.creditBalance)} متاح)`}
                  </button>
                </form>
              ) : null}

              {canPay ? (
                stripeReady || paypalReady ? (
                  <InvoicePaymentMethods
                    invoiceId={invoice.id}
                    preferred={preferred}
                    stripeReady={stripeReady}
                    paypalReady={paypalReady}
                    locale={locale}
                    hostedPayUrl={hostedPayUrl}
                    stripeFeeEstimateLabel={stripeFeeEstimateLabel}
                    paypalFeeEstimateLabel={paypalFeeEstimateLabel}
                  />
                ) : (
                  <p className="invoice-pay-card__note">
                    {isEn
                      ? "Online payment is not enabled right now. Please contact us."
                      : "الدفع الإلكتروني غير مفعّل حالياً. تواصل معنا."}
                  </p>
                )
              ) : null}

              <a
                href={`https://wa.me/${siteConfig.whatsappPhone}?text=${waText}`}
                className="btn btn-ghost invoice-pay-card__wa w-full justify-center"
                target="_blank"
                rel="noreferrer"
              >
                {isEn ? "Send receipt via WhatsApp" : "إرسال إيصال عبر واتساب"}
              </a>

              <p className="invoice-pay-card__secure">
                {displayAedPrimary
                  ? isEn
                    ? "Package priced in AED; your card is charged in GBP via Stripe. We never store your card details."
                    : "سعر الباقة بالدرهم؛ الخصم على البطاقة بالجنيه الإسترليني عبر Stripe. لا نخزّن بيانات بطاقتك."
                  : stripeOnly
                    ? isEn
                      ? "Secure checkout via Stripe. We never store your card details."
                      : "دفع آمن عبر Stripe. لا نخزّن بيانات بطاقتك."
                    : isEn
                      ? "Secure checkout via Stripe or PayPal. We never store your card details."
                      : "دفع آمن عبر Stripe أو PayPal. لا نخزّن بيانات بطاقتك."}
              </p>
            </>
          ) : (
            <div className="invoice-paid-panel">
              <div className="invoice-paid-panel__icon" aria-hidden>
                ✓
              </div>
              <h2 className="invoice-paid-panel__title">{t("paymentReceived")}</h2>
              <p className="invoice-paid-panel__text">
                {invoice.paidAt
                  ? isEn
                    ? `Confirmed on ${formatDate(invoice.paidAt)}.`
                    : `تم التأكيد في ${formatDate(invoice.paidAt)}.`
                  : isEn
                    ? "Thank you for your payment."
                    : "شكراً لإتمام الدفع."}
              </p>
              {needsKyc ? (
                <Link
                  href={`/dashboard/orders/${invoice.orderId}/documents`}
                  className="btn btn-gold w-full justify-center"
                >
                  {t("uploadIdNow")}
                </Link>
              ) : (
                <Link
                  href={`/dashboard/orders/${invoice.orderId}`}
                  className="btn btn-outline-gold w-full justify-center"
                >
                  {t("continueOrder")}
                </Link>
              )}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

function invoiceStatusTone(status: string): string {
  switch (status) {
    case "PAID":
      return "invoice-status--paid";
    case "OVERDUE":
      return "invoice-status--overdue";
    case "SENT":
      return "invoice-status--sent";
    case "CANCELLED":
    case "REFUNDED":
      return "invoice-status--muted";
    default:
      return "invoice-status--draft";
  }
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div className="invoice-meta">
      <div className="invoice-meta__label">{label}</div>
      <div className="invoice-meta__value">{value}</div>
    </div>
  );
}
