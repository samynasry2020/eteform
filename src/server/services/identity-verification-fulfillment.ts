/**
 * After payment, start Persona identity verification for the people on the
 * order. Used by formation orders and the standalone identity-verification SKU.
 * The customer opens the white-label flow on eteform.com/verify/persona.
 */

import type { Prisma } from "@prisma/client";
import { absoluteUrl } from "@/lib/site";
import { escapeHtml } from "@/lib/html-helpers";
import { prisma } from "@/server/db/prisma";
import { notifyAdmin, sendTransactionalEmail } from "@/server/services/email";
import { splitPersonName } from "@/server/services/companies-house/person";
import {
  NON_BIOMETRIC_IDV_NOTE_MARKER,
  EXPRESS_IDV_SERVICE_SLUG,
  NON_BIOMETRIC_PASSPORT_SERVICE_SLUG,
} from "@/lib/identity-verification-products";
import {
  buildEmbeddedFlowUrl,
  createInquiry,
  getPersonaConfig,
} from "@/server/services/persona";

export const IDENTITY_VERIFICATION_SERVICE_SLUG = "acsp-identity-verification";

type DirectorRecord = Record<string, unknown>;

function referenceIdFor(orderId: string, directorIndex: number): string {
  return `order:${orderId}:dir:${directorIndex}`;
}

/** Keep verification links on eteform.com and drop any session token query. */
function publicVerifyUrl(raw: string): string | null {
  const value = raw.trim();
  if (!value) return null;
  try {
    const url = new URL(value, "https://eteform.com");
    if (url.protocol !== "https:") return null;
    if (url.hostname !== "eteform.com" && url.hostname !== "www.eteform.com") return null;
    if (!/^\/verify\/persona\/inq_[A-Za-z0-9]+$/.test(url.pathname)) return null;
    return `https://eteform.com${url.pathname}`;
  } catch {
    return null;
  }
}

function countryToIso(raw: string | null | undefined): string {
  const v = String(raw || "").trim().toUpperCase();
  if (/^[A-Z]{2}$/.test(v)) return v;
  const map: Record<string, string> = {
    EGYPT: "EG",
    EG: "EG",
    "SAUDI ARABIA": "SA",
    SAUDI: "SA",
    KSA: "SA",
    SA: "SA",
    UAE: "AE",
    "UNITED ARAB EMIRATES": "AE",
    AE: "AE",
    DUBAI: "AE",
    KUWAIT: "KW",
    KW: "KW",
    QATAR: "QA",
    QA: "QA",
    BAHRAIN: "BH",
    BH: "BH",
    OMAN: "OM",
    OM: "OM",
    JORDAN: "JO",
    JO: "JO",
    LEBANON: "LB",
    LB: "LB",
    MOROCCO: "MA",
    MA: "MA",
    TUNISIA: "TN",
    TN: "TN",
    ALGERIA: "DZ",
    DZ: "DZ",
    IRAQ: "IQ",
    IQ: "IQ",
    SYRIA: "SY",
    SY: "SY",
    YEMEN: "YE",
    YE: "YE",
    LIBYA: "LY",
    LY: "LY",
    SUDAN: "SD",
    SD: "SD",
    UK: "GB",
    "UNITED KINGDOM": "GB",
    GB: "GB",
    USA: "US",
    US: "US",
  };
  return map[v] || "EG";
}


const DONE = new Set(["completed", "approved", "needs_review", "declined"]);

export type IdentityPerson = {
  index: number;
  name: string;
  status: string | null;
  verifyUrl: string | null;
  done: boolean;
  skipped: boolean;
};

function directorList(order: {
  directors: unknown;
  clientName: string;
  clientEmail: string;
  clientPhone: string | null;
  clientCountry: string | null;
}): DirectorRecord[] {
  const directors = Array.isArray(order.directors)
    ? ([...order.directors] as DirectorRecord[])
    : [];
  if (directors.length === 0) {
    directors.push({
      name: order.clientName,
      email: order.clientEmail,
      phone: order.clientPhone,
      nationality: order.clientCountry || "",
      role: "identity_subject",
    });
  }
  return directors;
}

function hasPersonalCode(director: DirectorRecord): boolean {
  const code = String(director.personal_code || director.personalCode || "")
    .replace(/\s+/g, "")
    .toUpperCase();
  return /^[A-Z0-9]{11}$/.test(code);
}

function personDone(director: DirectorRecord): boolean {
  if (hasPersonalCode(director)) return true;
  return DONE.has(String(director.persona_status || ""));
}

function orderNeedsPersona(order: {
  notes: string | null;
  packageId: string | null;
  activityId: string | null;
  jurisdiction: string | null;
  items: { service: { slug: string } }[];
}): boolean {
  if (order.jurisdiction === "ADVISORY" || order.jurisdiction === "USA") return false;
  const notes = String(order.notes || "");
  const manual =
    notes.includes(NON_BIOMETRIC_IDV_NOTE_MARKER) ||
    order.items.some((item) => item.service.slug === NON_BIOMETRIC_PASSPORT_SERVICE_SLUG);
  if (manual) return false;
  if (order.packageId || order.activityId) return true;
  return (
    order.items.some(
      (item) =>
        item.service.slug === IDENTITY_VERIFICATION_SERVICE_SLUG ||
        item.service.slug === EXPRESS_IDV_SERVICE_SLUG,
    ) || notes.includes("identity_verification:persona")
  );
}

async function loadIdentityOrder(orderId: string) {
  return prisma.order.findUnique({
    where: { id: orderId },
    select: {
      id: true,
      orderNumber: true,
      clientName: true,
      clientEmail: true,
      clientPhone: true,
      clientCountry: true,
      notes: true,
      directors: true,
      userId: true,
      status: true,
      kycStatus: true,
      packageId: true,
      activityId: true,
      jurisdiction: true,
      invoice: { select: { status: true } },
      items: { select: { service: { select: { slug: true } } } },
    },
  });
}

export async function getOrderIdentityState(orderId: string): Promise<{
  paid: boolean;
  needed: boolean;
  people: IdentityPerson[];
  nextVerifyUrl: string | null;
} | null> {
  const order = await loadIdentityOrder(orderId);
  if (!order) return null;
  const paid = order.invoice?.status === "PAID";
  const needed = orderNeedsPersona(order) && order.kycStatus !== "VERIFIED";
  const people = directorList(order).map((director, index) => {
    const status = String(director.persona_status || "") || null;
    const verifyUrl = publicVerifyUrl(String(director.persona_verify_url || ""));
    const skipped = hasPersonalCode(director);
    return {
      index,
      name: String(director.name || order.clientName || "Client"),
      status,
      verifyUrl,
      done: personDone(director),
      skipped,
    };
  });
  const next = people.find((person) => !person.done && person.verifyUrl);
  return {
    paid,
    needed,
    people,
    nextVerifyUrl: needed ? next?.verifyUrl || null : null,
  };
}

/**
 * Idempotent. Creates a Persona inquiry for each person who still needs
 * verification, after the invoice is paid. Returns the first open verify URL.
 */
export async function fulfillIdentityVerificationAfterPayment(
  orderId: string,
): Promise<{ inquiryId: string; verifyUrl: string } | null> {
  const order = await loadIdentityOrder(orderId);
  if (!order) return null;
  if (order.invoice?.status !== "PAID") return null;
  if (!orderNeedsPersona(order)) return null;
  if (order.kycStatus === "VERIFIED") return null;

  const directors = directorList(order);
  const pending = directors
    .map((director, index) => ({ director, index }))
    .filter(({ director }) => !personDone(director));
  if (pending.length === 0) return null;

  const existing = pending.find(({ director }) => publicVerifyUrl(String(director.persona_verify_url || "")));
  const missing = pending.filter(({ director }) => !String(director.persona_inquiry_id || "").trim());

  if (missing.length > 0) {
    const cfg = await getPersonaConfig();
    if (!cfg.configured) {
      console.error(
        "[identity-verification] Persona not configured — cannot fulfill",
        order.orderNumber,
      );
      void notifyAdmin(
        `⚠️ تحقق هوية مدفوع بدون Persona #${order.orderNumber}`,
        `<p style="line-height:1.8;color:#9CA3AF;">الطلب مدفوع لكن Persona غير مهيأ. أنشئ inquiry يدوياً من لوحة الطلب.</p>`,
      );
      return existing
        ? {
            inquiryId: String(existing.director.persona_inquiry_id),
            verifyUrl: publicVerifyUrl(String(existing.director.persona_verify_url)) || "",
          }
        : null;
    }

    for (const { director, index } of missing) {
      const rawName = String(director.name || order.clientName || "Client");
      const { forename, surname } = splitPersonName(rawName);
      const referenceId = referenceIdFor(order.id, index);
      const iso = countryToIso(
        String(director.nationality_code || director.nationality || "") ||
          order.clientCountry ||
          "EG",
      );
      const inquiry = await createInquiry({
        referenceId,
        nameFirst: forename || null,
        nameLast: surname || null,
        emailAddress: String(director.email || order.clientEmail || "") || null,
        phoneNumber: String(director.phone || order.clientPhone || "") || null,
        countryCode: iso,
        birthdate: /^\d{4}-\d{2}-\d{2}$/.test(String(director.dob || director.date_of_birth || ""))
          ? String(director.dob || director.date_of_birth)
          : null,
        note: `Eteform ACSP IDV · order ${order.orderNumber} · person ${index + 1}`,
        autoCreateSession: true,
        autoCreateOneTimeLink: false,
      });
      const verifyUrl = inquiry.id
        ? buildEmbeddedFlowUrl(
            cfg.publicOrigin || "https://eteform.com",
            inquiry.id,
            inquiry.sessionToken,
          )
        : null;
      if (!verifyUrl) {
        console.error("[identity-verification] inquiry created without verify URL", inquiry.id);
        continue;
      }
      directors[index] = {
        ...director,
        persona_inquiry_id: inquiry.id,
        persona_status: inquiry.status,
        persona_created_at: inquiry.createdAt,
        persona_completed_at: inquiry.completedAt,
        persona_decisioned_at: inquiry.decisionedAt,
        persona_reference_id: referenceId,
        persona_environment: cfg.environment,
        persona_verify_url: verifyUrl,
        persona_last_synced_at: new Date().toISOString(),
      };
    }

    const createdIds = directors
      .map((director) => String(director.persona_inquiry_id || "").trim())
      .filter(Boolean);
    const nextStatus = order.status === "PAYMENT_RECEIVED" ? "IN_PROGRESS" : order.status;
    await prisma.order.update({
      where: { id: order.id },
      data: {
        directors: directors as unknown as Prisma.InputJsonValue,
        notes: `${order.notes || ""}\npersona_inquiry:${createdIds.join(",")}`.trim(),
        status: nextStatus,
        statusHistory: {
          create: {
            status: nextStatus,
            note: `Persona inquiries created: ${createdIds.join(", ")}`,
          },
        },
      },
    });
  }

  const ready = directors
    .map((director, index) => ({ director, index }))
    .find(({ director }) => !personDone(director) && publicVerifyUrl(String(director.persona_verify_url || "")));
  if (!ready) return null;

  const verifyUrl = publicVerifyUrl(String(ready.director.persona_verify_url));
  if (!verifyUrl) return null;
  const inquiryId = String(ready.director.persona_inquiry_id);
  const firstCreate = missing.length > 0;
  if (firstCreate) {
    const links = directors
      .filter((director) => !personDone(director) && publicVerifyUrl(String(director.persona_verify_url || "")))
      .map((director) => {
        const href = publicVerifyUrl(String(director.persona_verify_url || "")) || "";
        const name = escapeHtml(String(director.name || ""));
        return `<p style="line-height:1.8;"><strong style="color:#E8D49A;">${name}</strong><br/><a href="${escapeHtml(href)}" style="color:#E8D49A;word-break:break-all;">${escapeHtml(href)}</a></p>`;
      })
      .join("");
    await prisma.notification.create({
      data: {
        userId: order.userId,
        type: "ACTION_REQUIRED",
        titleAr: "ابدأ تحقق الهوية",
        titleEn: "Start identity verification",
        messageAr: "تم استلام الدفع — أكمل تحقق الهوية الآن عبر Persona.",
        messageEn: "Payment received — complete identity verification now with Persona.",
        link: verifyUrl.replace(/^https?:\/\/[^/]+/, "") || verifyUrl,
      },
    });
    void sendTransactionalEmail({
      to: order.clientEmail,
      subject: `تحقق الهوية — ${order.orderNumber}`,
      title: "تحقق الهوية",
      htmlBody: `
        <p style="line-height:1.8;color:#9CA3AF;">مرحباً ${escapeHtml(order.clientName)}،</p>
        <p style="line-height:1.8;color:#9CA3AF;">
          تم استلام الدفع لطلب <strong style="color:#E8D49A;">#${escapeHtml(order.orderNumber)}</strong>.
          الخطوة التالية مباشرة هي تحقق الهوية عبر Persona على موقع Eteform:
        </p>
        ${links}
        <p style="line-height:1.8;color:#9CA3AF;">
          جهّز جواز سفر ساري وصورة واضحة، وأكمل الخطوات في جلسة واحدة.
        </p>
      `,
    });
    void notifyAdmin(
      `✅ Persona IDV جاهز #${order.orderNumber}`,
      `<p style="line-height:1.8;color:#9CA3AF;"><a href="${absoluteUrl(`/admin/orders/${order.id}`)}" style="color:#E8D49A;">فتح الطلب</a></p>${links}`,
    );
  }

  return { inquiryId, verifyUrl };
}
