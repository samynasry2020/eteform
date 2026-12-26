import type { Prisma } from "@prisma/client";
import {
  normalizePage,
  normalizePageSize,
  paginationMeta,
  type PaginatedResult,
} from "@/lib/pagination";
import type {
  CancellationRequestStatus,
  SubscriptionStatus,
} from "@/lib/platform-types";
import { absoluteUrl } from "@/lib/site";
import { logAudit } from "@/server/audit/log";
import { prisma } from "@/server/db/prisma";
import { createInvoiceForOrder } from "@/server/services/admin";
import {
  sendRenewalReminderEmail,
  sendSubscriptionRenewedEmail,
} from "@/server/services/email";
import { nextOrderNumber } from "@/server/services/order-numbers";
import { notifyWhatsApp } from "@/server/services/whatsapp-notify";

const RENEWAL_LOOKAHEAD_DAYS = 14;
const REMINDER_30_DAYS = 30;

type SubscriptionForRenewal = {
  id: string;
  userId: string;
  serviceId: string;
  nextDueDate: Date;
  service: { price: number; nameEn: string; nameAr: string };
  user: {
    name: string;
    nameAr: string | null;
    email: string;
    phone: string | null;
    country: string | null;
  };
  originatingOrder: {
    currency: string;
    companyName: string;
    directors: unknown;
    shareholders: unknown;
  };
};

async function createRenewalOrder(sub: SubscriptionForRenewal) {
  const orderNumber = await nextOrderNumber("REN", 4);
  const order = await prisma.order.create({
    data: {
      orderNumber,
      userId: sub.userId,
      status: "PENDING",
      totalAmount: sub.service.price,
      currency: sub.originatingOrder.currency,
      companyName: sub.originatingOrder.companyName,
      directors: (sub.originatingOrder.directors as object) ?? [],
      shareholders: (sub.originatingOrder.shareholders as object) ?? [],
      clientName: sub.user.nameAr || sub.user.name,
      clientEmail: sub.user.email,
      clientPhone: sub.user.phone,
      clientCountry: sub.user.country,
      notes: `Renewal: ${sub.service.nameEn} (subscription ${sub.id})`,
      statusHistory: {
        create: { status: "PENDING", note: "Renewal order created" },
      },
      items: {
        create: [{ serviceId: sub.serviceId, price: sub.service.price }],
      },
    },
  });

  await createInvoiceForOrder(order.id, "system:cron", {
    dueDate: sub.nextDueDate,
  });

  await prisma.subscription.update({
    where: { id: sub.id },
    data: { pendingRenewalOrderId: order.id },
  });

  return order;
}

/** Called by the daily cron sweep — creates renewal orders/invoices for subscriptions due soon. */
export async function runRenewalSweep() {
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() + RENEWAL_LOOKAHEAD_DAYS);

  const due = await prisma.subscription.findMany({
    where: {
      status: "ACTIVE",
      nextDueDate: { lte: cutoff },
      pendingRenewalOrderId: null,
    },
    include: {
      service: { select: { price: true, nameEn: true, nameAr: true } },
      user: {
        select: { name: true, nameAr: true, email: true, phone: true, country: true },
      },
      originatingOrder: {
        select: { currency: true, companyName: true, directors: true, shareholders: true },
      },
    },
  });

  let created = 0;
  for (const sub of due) {
    await createRenewalOrder(sub);
    created += 1;
  }

  return { created };
}

/** 30-day advance reminder (notification only, no invoice). */
export async function runRenewal30DayReminders() {
  const now = new Date();
  const windowStart = new Date(now);
  windowStart.setDate(windowStart.getDate() + 14);
  const windowEnd = new Date(now);
  windowEnd.setDate(windowEnd.getDate() + REMINDER_30_DAYS);

  const due = await prisma.subscription.findMany({
    where: {
      status: "ACTIVE",
      reminder30SentAt: null,
      nextDueDate: { gt: windowStart, lte: windowEnd },
    },
    include: {
      service: { select: { nameAr: true, nameEn: true } },
      originatingOrder: { select: { companyName: true, id: true } },
      user: {
        select: {
          email: true,
          name: true,
          nameAr: true,
          notifyEmail: true,
          locale: true,
        },
      },
    },
  });

  let sent = 0;
  for (const sub of due) {
    const name = sub.user.nameAr || sub.user.name;
    const company = sub.originatingOrder.companyName;
    const dueLabel = sub.nextDueDate.toISOString().slice(0, 10);
    const subscriptionsUrl = absoluteUrl("/dashboard/subscriptions");

    try {
      if (sub.user.notifyEmail !== false) {
        await sendRenewalReminderEmail({
          to: sub.user.email,
          name,
          serviceName: sub.service.nameAr,
          companyName: company,
          dueDateLabel: dueLabel,
          subscriptionsUrl,
        });
      }
      await notifyWhatsApp({
        userId: sub.userId,
        messageAr: `تذكير: خدمة ${sub.service.nameAr} لـ ${company} تستحق التجديد حوالي ${dueLabel}.`,
        messageEn: `Reminder: ${sub.service.nameEn} for ${company} renews around ${dueLabel}.`,
        link: "/dashboard/subscriptions",
      });
    } catch (error) {
      console.error("runRenewal30DayReminders notify", sub.id, error);
      continue;
    }

    await prisma.$transaction(async (tx) => {
      await tx.subscription.update({
        where: { id: sub.id },
        data: { reminder30SentAt: new Date() },
      });
      await tx.notification.create({
        data: {
          userId: sub.userId,
          type: "ACTION_REQUIRED",
          titleAr: "تذكير بتجديد خدمة سنوية",
          titleEn: "Annual service renewal reminder",
          messageAr: `خدمة ${sub.service.nameAr} لـ ${company} تستحق التجديد خلال حوالي 30 يوماً`,
          messageEn: `${sub.service.nameEn} for ${company} renews in about 30 days`,
          link: `/dashboard/subscriptions`,
        },
      });
    });
    sent += 1;
  }

  return { sent };
}

  /** Called from every payment-confirmation path once an order flips to PAYMENT_RECEIVED. */
export async function handleOrderPaymentConfirmed(orderId: string) {
  try {
    // Grok Bot routine — same ROUTINE_URL auth as WhatsApp relay. Fire-and-forget
    // so payment fulfillment never blocks on the automation webhook.
    void import("@/server/services/grok-bot-routine")
      .then(({ notifyGrokBotPaymentConfirmed }) =>
        notifyGrokBotPaymentConfirmed(orderId),
      )
      .catch((err) =>
        console.error("notifyGrokBotPaymentConfirmed", orderId, err),
      );

    const { isWalletTopUpOrder, fulfillWalletTopUp } = await import(
      "@/server/services/wallet"
    );
    const orderPeek = await prisma.order.findUnique({
      where: { id: orderId },
      select: { notes: true },
    });
    if (orderPeek && isWalletTopUpOrder(orderPeek.notes)) {
      await fulfillWalletTopUp(orderId);
      return;
    }
    const { fulfillAgentPayment, creditCountryRepLeadCommission } = await import(
      "@/server/services/partners/billing"
    );
    if (orderPeek && (await fulfillAgentPayment(orderId))) {
      return;
    }
    await creditCountryRepLeadCommission(orderId);

    const pendingSub = await prisma.subscription.findFirst({
      where: { pendingRenewalOrderId: orderId },
      include: {
        service: { select: { nameAr: true } },
        user: { select: { email: true, name: true, nameAr: true, notifyEmail: true } },
      },
    });

    if (pendingSub) {
      const nextDueDate = new Date(pendingSub.nextDueDate);
      nextDueDate.setMonth(nextDueDate.getMonth() + pendingSub.cycleMonths);

      await prisma.subscription.update({
        where: { id: pendingSub.id },
        data: {
          nextDueDate,
          lastRenewalOrderId: orderId,
          pendingRenewalOrderId: null,
          reminder30SentAt: null,
          status: "ACTIVE",
        },
      });

      const invoice = await prisma.invoice.findUnique({ where: { orderId } });
      if (invoice && pendingSub.user.notifyEmail !== false) {
        await sendSubscriptionRenewedEmail({
          to: pendingSub.user.email,
          name: pendingSub.user.nameAr || pendingSub.user.name,
          serviceName: pendingSub.service.nameAr,
          invoiceNumber: invoice.invoiceNumber,
          total: Number(invoice.total),
          invoiceUrl: absoluteUrl(`/dashboard/invoices/${invoice.id}`),
        });
      }
      return;
    }

    const items = await prisma.orderItem.findMany({
      where: { orderId },
      include: { service: { select: { billingCycle: true } } },
    });

    for (const item of items) {
      if (item.service.billingCycle !== "ANNUAL") continue;

      const existing = await prisma.subscription.findUnique({
        where: {
          originatingOrderId_serviceId: {
            originatingOrderId: orderId,
            serviceId: item.serviceId,
          },
        },
      });
      if (existing) continue;

      const order = await prisma.order.findUnique({ where: { id: orderId } });
      if (!order) continue;

      // Addon orders: attach subscription to parent formation order when present
      const originatingOrderId = order.parentOrderId || orderId;

      const nextDueDate = new Date();
      nextDueDate.setFullYear(nextDueDate.getFullYear() + 1);

      const dup = await prisma.subscription.findUnique({
        where: {
          originatingOrderId_serviceId: {
            originatingOrderId,
            serviceId: item.serviceId,
          },
        },
      });
      if (dup) continue;

      await prisma.subscription.create({
        data: {
          userId: order.userId,
          serviceId: item.serviceId,
          originatingOrderId,
          nextDueDate,
        },
      });
    }

    const { fulfillIdentityVerificationAfterPayment } = await import(
      "@/server/services/identity-verification-fulfillment"
    );
    await fulfillIdentityVerificationAfterPayment(orderId).catch((error) => {
      console.error("fulfillIdentityVerificationAfterPayment", orderId, error);
    });

    const { requestKycIfNeeded } = await import("@/server/services/kyc");
    await requestKycIfNeeded(orderId);

    const { maybeGrantReferralReward } = await import(
      "@/server/services/referral"
    );
    await maybeGrantReferralReward(orderId);

    const {
      fulfillPhoneNumberRenewalAfterPayment,
      provisionPhoneNumberAfterPayment,
    } = await import("@/server/services/phone-numbers");
    const { fulfillPhoneCapacityAfterPayment } = await import(
      "@/server/services/phone-advanced"
    );
    const capacity = await fulfillPhoneCapacityAfterPayment(orderId);
    if (!capacity) {
      const phoneRenewal = await fulfillPhoneNumberRenewalAfterPayment(orderId);
      if (!phoneRenewal) {
        const provisioned = await provisionPhoneNumberAfterPayment(orderId);
        if (provisioned?.id) {
          const { markPhoneKycRequiredIfNeeded } = await import(
            "@/server/services/phone-advanced"
          );
          await markPhoneKycRequiredIfNeeded(provisioned.id).catch(() => null);
        }
      }
    }

    const advisoryOrder = await prisma.order.findUnique({
      where: { id: orderId },
      select: { jurisdiction: true },
    });
    if (advisoryOrder?.jurisdiction !== "ADVISORY") {
      const { createAgreementAfterPayment } = await import(
        "@/server/services/service-agreement"
      );
      void createAgreementAfterPayment(orderId);

      const { maybeIssueTenancyAfterPayment } = await import(
        "@/server/services/tenancy-agreement"
      );
      void maybeIssueTenancyAfterPayment(orderId);
    }

    // USA-only: submit formation to EntityMachine (never touches UK CH flows).
    if (advisoryOrder?.jurisdiction === "USA") {
      const { maybeFulfillUsaEntityMachineAfterPayment } = await import(
        "@/server/services/entitymachine-fulfill"
      );
      void maybeFulfillUsaEntityMachineAfterPayment(orderId);
    }

    // UK trademark: WhatsApp + in-app notice that UKIPO filing is underway.
    const { notifyTrademarkFiledAfterPayment } = await import(
      "@/server/services/trademark-notify"
    );
    void notifyTrademarkFiledAfterPayment(orderId).catch((err) =>
      console.error("notifyTrademarkFiledAfterPayment", orderId, err),
    );
  } catch (error) {
    console.error("handleOrderPaymentConfirmed", orderId, error);
  }
}

export function buildAdminSubscriptionsWhere(filters?: {
  status?: SubscriptionStatus;
  q?: string;
}): Prisma.SubscriptionWhereInput {
  return {
    ...(filters?.status ? { status: filters.status } : {}),
    ...(filters?.q?.trim()
      ? {
          OR: [
            { user: { email: { contains: filters.q.trim() } } },
            { user: { name: { contains: filters.q.trim() } } },
            { service: { nameAr: { contains: filters.q.trim() } } },
          ],
        }
      : {}),
  };
}

export async function listAdminSubscriptions(filters?: {
  status?: SubscriptionStatus;
  q?: string;
  page?: number;
  pageSize?: number;
}): Promise<
  PaginatedResult<
    Prisma.SubscriptionGetPayload<{
      include: {
        user: { select: { id: true; name: true; nameAr: true; email: true } };
        service: {
          select: { id: true; nameAr: true; nameEn: true; price: true };
        };
        originatingOrder: {
          select: { id: true; orderNumber: true; companyName: true };
        };
      };
    }>
  >
> {
  const where = buildAdminSubscriptionsWhere(filters);
  const page = normalizePage(filters?.page);
  const pageSize = normalizePageSize(filters?.pageSize);

  const [rows, total] = await Promise.all([
    prisma.subscription.findMany({
      where,
      include: {
        user: { select: { id: true, name: true, nameAr: true, email: true } },
        service: {
          select: { id: true, nameAr: true, nameEn: true, price: true },
        },
        originatingOrder: {
          select: { id: true, orderNumber: true, companyName: true },
        },
      },
      orderBy: { nextDueDate: "asc" },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.subscription.count({ where }),
  ]);

  return { rows, ...paginationMeta(total, page, pageSize) };
}

/** Admin attaches a subscription directly to an existing order — e.g. a phone-sold renewal, or an order that predates the subscription system. */
export async function createAdminSubscription(input: {
  userId: string;
  serviceId: string;
  originatingOrderId: string;
  nextDueDate: Date;
  cycleMonths?: number;
  adminId: string;
}) {
  const order = await prisma.order.findFirst({
    where: { id: input.originatingOrderId, userId: input.userId },
  });
  if (!order) throw new Error("Order not found for this client");

  const service = await prisma.service.findUnique({
    where: { id: input.serviceId },
  });
  if (!service) throw new Error("Service not found");

  const existing = await prisma.subscription.findUnique({
    where: {
      originatingOrderId_serviceId: {
        originatingOrderId: input.originatingOrderId,
        serviceId: input.serviceId,
      },
    },
  });
  if (existing) throw new Error("Subscription already exists for this order/service");

  const sub = await prisma.subscription.create({
    data: {
      userId: input.userId,
      serviceId: input.serviceId,
      originatingOrderId: input.originatingOrderId,
      nextDueDate: input.nextDueDate,
      cycleMonths: input.cycleMonths || 12,
    },
  });

  await logAudit({
    actor: input.adminId,
    action: "subscription.created_by_admin",
    entityType: "Subscription",
    entityId: sub.id,
    metadata: { userId: input.userId, serviceId: input.serviceId, originatingOrderId: input.originatingOrderId },
  });

  return sub;
}

export async function manualRenewNow(subscriptionId: string, adminId: string) {
  const sub = await prisma.subscription.findUnique({
    where: { id: subscriptionId },
    include: {
      service: { select: { price: true, nameEn: true, nameAr: true } },
      user: {
        select: { name: true, nameAr: true, email: true, phone: true, country: true },
      },
      originatingOrder: {
        select: { currency: true, companyName: true, directors: true, shareholders: true },
      },
    },
  });
  if (!sub) throw new Error("Subscription not found");
  if (sub.status !== "ACTIVE") throw new Error("Subscription is not active");
  if (sub.pendingRenewalOrderId) throw new Error("A renewal is already pending");

  const order = await createRenewalOrder(sub);

  await logAudit({
    actor: adminId,
    action: "subscription.manual_renew",
    entityType: "Subscription",
    entityId: subscriptionId,
    metadata: { orderId: order.id },
  });

  return order;
}

export async function markSubscriptionExpired(subscriptionId: string, adminId: string) {
  const updated = await prisma.subscription.update({
    where: { id: subscriptionId },
    data: { status: "EXPIRED" },
  });

  await logAudit({
    actor: adminId,
    action: "subscription.marked_expired",
    entityType: "Subscription",
    entityId: subscriptionId,
  });

  return updated;
}

export async function listClientSubscriptions(userId: string | string[]) {
  const ids = Array.isArray(userId) ? userId : [userId];
  return prisma.subscription.findMany({
    where: { userId: { in: ids } },
    include: {
      service: { select: { id: true, nameAr: true, nameEn: true, price: true } },
      cancellationRequests: {
        orderBy: { requestedAt: "desc" },
        take: 1,
      },
    },
    orderBy: { nextDueDate: "asc" },
  });
}

export async function requestCancellation(
  subscriptionId: string,
  userId: string,
  reason?: string,
) {
  const sub = await prisma.subscription.findFirst({
    where: { id: subscriptionId, userId },
    include: { cancellationRequests: { where: { status: "PENDING" } } },
  });
  if (!sub) throw new Error("Subscription not found");
  if (sub.status !== "ACTIVE") throw new Error("Subscription is not active");
  if (sub.cancellationRequests.length > 0) {
    throw new Error("A cancellation request is already pending");
  }

  const request = await prisma.cancellationRequest.create({
    data: {
      subscriptionId,
      userId,
      reason: reason?.trim() || null,
    },
  });

  await logAudit({
    actor: userId,
    action: "cancellation.requested",
    entityType: "CancellationRequest",
    entityId: request.id,
    metadata: { subscriptionId },
  });

  return request;
}

export async function listAdminCancellationRequests(filters?: {
  status?: CancellationRequestStatus | "ALL";
}) {
  const status =
    filters?.status && filters.status !== "ALL" ? filters.status : undefined;
  return prisma.cancellationRequest.findMany({
    where: status ? { status } : {},
    include: {
      user: { select: { id: true, name: true, nameAr: true, email: true } },
      subscription: {
        include: {
          service: { select: { nameAr: true, nameEn: true } },
        },
      },
    },
    orderBy: { requestedAt: "desc" },
    take: 100,
  });
}

export async function resolveCancellationRequest(
  requestId: string,
  decision: "APPROVED" | "REJECTED",
  adminId: string,
  note?: string,
) {
  const request = await prisma.cancellationRequest.findUnique({
    where: { id: requestId },
    include: { subscription: { include: { service: true } } },
  });
  if (!request) throw new Error("Cancellation request not found");
  if (request.status !== "PENDING") {
    throw new Error("Cancellation request already resolved");
  }

  await prisma.$transaction(async (tx) => {
    await tx.cancellationRequest.update({
      where: { id: requestId },
      data: {
        status: decision,
        resolvedAt: new Date(),
        resolvedBy: adminId,
        adminNote: note?.trim() || null,
      },
    });

    if (decision === "APPROVED") {
      await tx.subscription.update({
        where: { id: request.subscriptionId },
        data: { status: "CANCELLED", cancelledAt: new Date() },
      });
    }

    await tx.notification.create({
      data: {
        userId: request.userId,
        type: "GENERAL",
        titleAr:
          decision === "APPROVED" ? "تم إلغاء الاشتراك" : "تم رفض طلب الإلغاء",
        titleEn:
          decision === "APPROVED"
            ? "Subscription cancelled"
            : "Cancellation request rejected",
        messageAr:
          decision === "APPROVED"
            ? `تم إلغاء خدمة ${request.subscription.service.nameAr} ولن يتم تجديدها.`
            : `تم رفض طلب إلغاء خدمة ${request.subscription.service.nameAr}.`,
        messageEn:
          decision === "APPROVED"
            ? `Your ${request.subscription.service.nameEn} subscription was cancelled and will not renew.`
            : `Your cancellation request for ${request.subscription.service.nameEn} was rejected.`,
        link: `/dashboard/subscriptions`,
      },
    });
  });

  await logAudit({
    actor: adminId,
    action: "cancellation.resolved",
    entityType: "CancellationRequest",
    entityId: requestId,
    metadata: { decision, note },
  });
}
