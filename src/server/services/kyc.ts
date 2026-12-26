import type { DocumentType } from "@/lib/platform-types";
import { escapeHtml } from "@/lib/html-helpers";
import { absoluteUrl } from "@/lib/site";
import { logAudit } from "@/server/audit/log";
import { prisma } from "@/server/db/prisma";
import { sendTransactionalEmail } from "@/server/services/email";

export const KYC_SLOTS = [
  {
    key: "passport",
    type: "ID_DOCUMENT" as DocumentType,
    nameAr: "جواز السفر / بطاقة الهوية",
    nameEn: "Passport / National ID",
    hintAr: "صورة واضحة للصفحة الرئيسية أو الوجهين للهوية",
    hintEn: "Clear photo of the passport bio page or both sides of the ID",
    required: true,
  },
  {
    key: "selfie",
    type: "OTHER" as DocumentType,
    nameAr: "سيلفي مع الهوية",
    nameEn: "Selfie holding your ID",
    hintAr: "صورة لك وأنت تحمل جواز السفر أو الهوية بجانب وجهك",
    hintEn: "A selfie of you holding the passport/ID next to your face",
    required: true,
  },
  {
    key: "personal_code",
    type: "OTHER" as DocumentType,
    nameAr: "Personal Code من Companies House",
    nameEn: "Companies House Personal Code",
    hintAr:
      "صورة أو ملف يوضح الـ Personal Code (11 حرفاً) بعد تحقق الهوية على GOV.UK — راجع /verify-identity",
    hintEn:
      "Screenshot or file showing your 11-character Personal Code after GOV.UK verification — see /verify-identity",
    required: false,
  },
] as const;

export type KycSlotKey = (typeof KYC_SLOTS)[number]["key"];

/** After payment: ask the client to upload KYC documents. */
export async function requestKycIfNeeded(orderId: string) {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: {
      user: { select: { email: true, name: true, nameAr: true } },
    },
  });
  if (!order) return;
  if (order.kycStatus !== "NOT_STARTED") return;
  // Advisory consultations never need Companies House KYC.
  if (order.jurisdiction === "ADVISORY") return;
  // Formation orders (package or activity package) and standalone/direct-purchase
  // service orders (e.g. Premium Virtual Office) both need identity verification.
  // Addon orders under an existing company (parentOrderId set, no package/activity
  // of their own) don't — the parent formation order already covers KYC for them.
  const needsOwnKyc =
    Boolean(order.packageId || order.activityId) ||
    (order.orderType === "SERVICE_ONLY" && !order.parentOrderId);
  if (!needsOwnKyc) return;

  // Skip if this client already completed identity verification on another order.
  const alreadyVerified = await prisma.order.findFirst({
    where: { userId: order.userId, kycStatus: "VERIFIED" },
    select: { id: true },
  });
  if (alreadyVerified) return;

  await prisma.order.update({
    where: { id: orderId },
    data: { kycStatus: "AWAITING_UPLOAD" },
  });

  const link = `/dashboard/orders/${order.id}/identity`;

  await prisma.notification.create({
    data: {
      userId: order.userId,
      type: "ACTION_REQUIRED",
      titleAr: "أكمل تحقق الهوية",
      titleEn: "Complete identity verification",
      messageAr: `تم استلام دفع طلب ${order.orderNumber} (${order.companyName}). الخطوة التالية هي تحقق الهوية عبر Persona.`,
      messageEn: `Payment received for order ${order.orderNumber} (${order.companyName}). The next step is identity verification with Persona.`,
      link,
    },
  });

  try {
    const name = order.user.nameAr || order.user.name;
    await sendTransactionalEmail({
      to: order.user.email,
      subject: `تحقق الهوية — ${order.orderNumber}`,
      title: "أكمل تحقق الهوية",
      htmlBody: `
        <p style="line-height:1.8;color:#9CA3AF;">مرحباً ${escapeHtml(name)}،</p>
        <p style="line-height:1.8;color:#9CA3AF;">
          لاستكمال طلب <strong style="color:#E8D49A;">${escapeHtml(order.orderNumber)}</strong>
          لشركة <strong style="color:#E8D49A;" dir="ltr">${escapeHtml(order.companyName)}</strong>
          الخطوة التالية مباشرة هي تحقق الهوية عبر Persona. جهّز جواز سفر ساري وصورة واضحة.
        </p>
        <p style="margin:24px 0;">
          <a href="${absoluteUrl(link)}"
             style="display:inline-block;background:#C9A84C;color:#0A0E1A;padding:12px 20px;border-radius:10px;font-weight:700;text-decoration:none;">
            ابدأ تحقق الهوية
          </a>
        </p>
      `,
    });
  } catch (error) {
    console.error("requestKycIfNeeded email", error);
  }

  try {
    const { notifyWhatsApp } = await import(
      "@/server/services/whatsapp-notify"
    );
    await notifyWhatsApp({
      userId: order.userId,
      messageAr: `أكمل تحقق الهوية لطلب ${order.orderNumber} (${order.companyName}) عبر Persona بعد الدفع.`,
      messageEn: `Complete Persona identity verification for order ${order.orderNumber} (${order.companyName}) after payment.`,
      link,
    });
  } catch (error) {
    console.error("requestKycIfNeeded whatsapp", error);
  }
}

export async function getOrderKycState(orderId: string, userId?: string) {
  const order = await prisma.order.findFirst({
    where: {
      id: orderId,
      ...(userId ? { userId } : {}),
    },
    include: {
      documents: {
        where: { source: "CLIENT" },
        orderBy: { createdAt: "desc" },
      },
      activity: {
        select: { slug: true, packageNameAr: true, packageNameEn: true },
      },
      package: { select: { nameAr: true, nameEn: true, slug: true } },
      user: { select: { email: true, name: true, nameAr: true } },
    },
  });
  if (!order) return null;

  const bySlot = new Map(
    order.documents
      .filter((d) => d.slotKey)
      .map((d) => [d.slotKey as string, d]),
  );

  const isUsa = order.jurisdiction === "USA";
  const slots = KYC_SLOTS.filter((slot) =>
    isUsa ? slot.key !== "personal_code" : true,
  ).map((slot) => {
    const doc = bySlot.get(slot.key) || null;
    return { ...slot, document: doc };
  });

  const requiredUploaded = slots
    .filter((s) => s.required)
    .every((s) => s.document);
  const allVerified =
    requiredUploaded &&
    slots
      .filter((s) => s.required)
      .every((s) => s.document?.status === "VERIFIED");
  const anyRejected = slots.some((s) => s.document?.status === "REJECTED");

  return {
    order,
    slots,
    requiredUploaded,
    allVerified,
    anyRejected,
  };
}

export async function markKycUnderReview(orderId: string) {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: {
      user: { select: { name: true, nameAr: true, email: true } },
    },
  });
  if (!order) return;
  if (
    order.kycStatus !== "AWAITING_UPLOAD" &&
    order.kycStatus !== "NEEDS_REVISION"
  ) {
    return;
  }

  await prisma.order.update({
    where: { id: orderId },
    data: { kycStatus: "UNDER_REVIEW" },
  });

  // Alert staff that KYC docs are ready to review
  try {
    const staff = await prisma.user.findMany({
      where: {
        role: { in: ["SUPER_ADMIN", "ADMIN", "SUPPORT"] },
        status: "ACTIVE",
      },
      select: { id: true },
      take: 30,
    });
    if (staff.length > 0) {
      const clientName = order.user.nameAr || order.user.name;
      await prisma.notification.createMany({
        data: staff.map((s) => ({
          userId: s.id,
          type: "ACTION_REQUIRED",
          titleAr: "مستندات KYC جاهزة للمراجعة",
          titleEn: "KYC documents ready for review",
          messageAr: `${clientName} · ${order.orderNumber} (${order.companyName})`,
          messageEn: `${clientName} · ${order.orderNumber} (${order.companyName})`,
          link: `/admin/orders/${order.id}#kyc`,
        })),
      });
    }
  } catch (error) {
    console.error("notify staff of KYC upload", error);
  }
}

export async function verifyOrderKyc(input: {
  orderId: string;
  adminId: string;
}) {
  const state = await getOrderKycState(input.orderId);
  if (!state) throw new Error("Order not found");
  if (!state.requiredUploaded) {
    throw new Error("Client has not uploaded all required documents yet");
  }

  await prisma.$transaction(async (tx) => {
    await tx.document.updateMany({
      where: {
        orderId: input.orderId,
        source: "CLIENT",
        slotKey: { in: [...KYC_SLOTS.map((s) => s.key)] },
      },
      data: { status: "VERIFIED", reviewNote: null },
    });

    await tx.order.update({
      where: { id: input.orderId },
      data: {
        kycStatus: "VERIFIED",
        kycNotes: null,
      },
    });

    await tx.notification.create({
      data: {
        userId: state.order.userId,
        type: "ORDER_UPDATE",
        titleAr: "تم تأكيد الهوية",
        titleEn: "Identity verified",
        messageAr: `تم التحقق من مستنداتك لطلب ${state.order.orderNumber}. سنكمل إجراءات التأسيس.`,
        messageEn: `Your identity documents for order ${state.order.orderNumber} were verified. We will continue formation.`,
        link: `/dashboard/orders/${state.order.id}/documents`,
      },
    });
  });

  try {
    const { notifyWhatsApp } = await import(
      "@/server/services/whatsapp-notify"
    );
    await notifyWhatsApp({
      userId: state.order.userId,
      messageAr: `تم تأكيد هويتك لطلب ${state.order.orderNumber}. سنكمل إجراءات التأسيس.`,
      messageEn: `Your identity for order ${state.order.orderNumber} was verified. We will continue formation.`,
      link: `/dashboard/orders/${state.order.id}`,
    });
  } catch (error) {
    console.error("whatsapp notify on KYC verified", error);
  }

  try {
    const name = state.order.user.nameAr || state.order.user.name;
    await sendTransactionalEmail({
      to: state.order.user.email,
      subject: `تم تأكيد الهوية — ${state.order.orderNumber}`,
      title: "تم تأكيد الهوية",
      htmlBody: `
        <p style="line-height:1.8;color:#9CA3AF;">مرحباً ${escapeHtml(name)}،</p>
        <p style="line-height:1.8;color:#9CA3AF;">
          تم التحقق من مستنداتك لطلب <strong style="color:#E8D49A;">${escapeHtml(state.order.orderNumber)}</strong>
          لشركة <strong style="color:#E8D49A;" dir="ltr">${escapeHtml(state.order.companyName)}</strong>. سنكمل إجراءات التأسيس.
        </p>
        <p style="margin:24px 0;">
          <a href="${absoluteUrl(`/dashboard/orders/${state.order.id}`)}"
             style="display:inline-block;background:#C9A84C;color:#0A0E1A;padding:12px 20px;border-radius:10px;font-weight:700;text-decoration:none;">
            عرض الطلب
          </a>
        </p>
      `,
    });
  } catch (error) {
    console.error("email notify on KYC verified", error);
  }

  await logAudit({
    actor: input.adminId,
    action: "kyc.verified",
    entityType: "Order",
    entityId: input.orderId,
    metadata: {
      orderNumber: state.order.orderNumber,
      companyName: state.order.companyName,
    },
  });

  return { ok: true as const };
}

export async function rejectOrderKyc(input: {
  orderId: string;
  adminId: string;
  notes: string;
  slotKeys?: string[];
}) {
  const notes = input.notes.trim();
  if (!notes) throw new Error("Review notes are required");

  const order = await prisma.order.findUnique({
    where: { id: input.orderId },
    include: { user: { select: { email: true, name: true, nameAr: true } } },
  });
  if (!order) throw new Error("Order not found");

  const slots =
    input.slotKeys && input.slotKeys.length > 0
      ? input.slotKeys
      : KYC_SLOTS.map((s) => s.key);

  await prisma.$transaction(async (tx) => {
    await tx.document.updateMany({
      where: {
        orderId: input.orderId,
        source: "CLIENT",
        slotKey: { in: slots },
      },
      data: { status: "REJECTED", reviewNote: notes },
    });

    await tx.order.update({
      where: { id: input.orderId },
      data: {
        kycStatus: "NEEDS_REVISION",
        kycNotes: notes,
      },
    });

    await tx.notification.create({
      data: {
        userId: order.userId,
        type: "ACTION_REQUIRED",
        titleAr: "مستندات ناقصة أو تحتاج تصحيحاً",
        titleEn: "Documents need revision",
        messageAr: `بخصوص طلب ${order.orderNumber}: ${notes}`,
        messageEn: `Regarding order ${order.orderNumber}: ${notes}`,
        link: `/dashboard/orders/${order.id}/documents`,
      },
    });
  });

  try {
    const { notifyWhatsApp } = await import(
      "@/server/services/whatsapp-notify"
    );
    await notifyWhatsApp({
      userId: order.userId,
      messageAr: `مستندات طلب ${order.orderNumber} تحتاج تصحيحاً: ${notes}`,
      messageEn: `Documents for order ${order.orderNumber} need revision: ${notes}`,
      link: `/dashboard/orders/${order.id}/documents`,
    });
  } catch (error) {
    console.error("whatsapp notify on KYC revision", error);
  }

  try {
    const name = order.user.nameAr || order.user.name;
    await sendTransactionalEmail({
      to: order.user.email,
      subject: `مستندات تحتاج تصحيحاً — ${order.orderNumber}`,
      title: "مستندات ناقصة أو تحتاج تصحيحاً",
      htmlBody: `
        <p style="line-height:1.8;color:#9CA3AF;">مرحباً ${escapeHtml(name)}،</p>
        <p style="line-height:1.8;color:#9CA3AF;">
          بخصوص طلب <strong style="color:#E8D49A;">${escapeHtml(order.orderNumber)}</strong>: ${escapeHtml(notes)}
        </p>
        <p style="margin:24px 0;">
          <a href="${absoluteUrl(`/dashboard/orders/${order.id}/documents`)}"
             style="display:inline-block;background:#C9A84C;color:#0A0E1A;padding:12px 20px;border-radius:10px;font-weight:700;text-decoration:none;">
            إعادة رفع المستندات
          </a>
        </p>
      `,
    });
  } catch (error) {
    console.error("email notify on KYC revision", error);
  }

  await logAudit({
    actor: input.adminId,
    action: "kyc.rejected",
    entityType: "Order",
    entityId: input.orderId,
    metadata: {
      orderNumber: order.orderNumber,
      companyName: order.companyName,
      notes,
      slotKeys: slots,
    },
  });

  return { ok: true as const };
}
