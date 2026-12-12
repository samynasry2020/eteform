/**
 * Mustafa Hamzah Abbas Al-Salman / HosteDay Ltd (+9647707309366 /
 * hosteday.com@gmail.com) — silent UK client + USD $350 invoice + WA KYC vault.
 *
 * HARD RULE: never send client email / WhatsApp / in-app notifications.
 * Password + Stripe URL printed for admin only — wait for owner approval to notify.
 *
 * Source: WhatsApp bridge inbound journal (9647707309366).
 * Agreed package from chat (owner discount):
 *   USD $350 all-in UK Ltd formation (sole director) — client could not exceed $350
 *   Stripe card fees grossed up on checkout (pass-through on top of $350)
 *
 * Usage: npx tsx --env-file=.env scripts/create-hosteday-silent-client.ts
 */
import { randomBytes, randomUUID } from "crypto";
import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import { absoluteUrl } from "@/lib/site";
import { sanitizeUploadFileName } from "@/lib/safe-filename";
import {
  assertPathInsideRoot,
  assertSafeStorageSegment,
} from "@/lib/safe-storage-path";
import { hashPassword } from "@/server/auth/password";
import { logAudit } from "@/server/audit/log";
import { prisma } from "@/server/db/prisma";
import { nextInvoiceNumber, nextOrderNumber } from "@/server/services/order-numbers";
import { createStripeCheckoutForInvoice } from "@/server/services/stripe";
import {
  getStripeFeePassConfig,
  grossUpForStripeFees,
} from "@/server/services/stripe-fees";

const CLIENT_EMAIL = "hosteday.com@gmail.com";
const CLIENT_PHONE = "+9647707309366";
const CLIENT_NAME = "Mustafa Hamzah Abbas Al-Salman";
const CLIENT_NAME_AR = "مصطفى حمزة عباس السلمان";
const CLIENT_COUNTRY = "IQ";
const NATIONALITY = "IQ";
const LOCALE = "ar" as const;

const COMPANY_NAME = "HosteDay Ltd";
/** Data processing, hosting and related activities — HosteDay platform */
const SIC_CODE = "63110";

const IDEMPOTENCY = "HOSTEDAY_UK_SILENT_USD350_20261212";
const ADMIN_ACTOR = "script:hosteday-silent-client";

const PACKAGE_USD = 350;
const TOTAL_USD = PACKAGE_USD;

const REGISTERED_OFFICE =
  "5th Floor, 167-169 Great Portland Street, London, W1W 5PF, United Kingdom";

const RESIDENTIAL_ADDRESS_AR =
  "العراق / البصرة / الهوير (ناحية العز) / الخاص";
const RESIDENTIAL_ADDRESS_EN =
  "Al-Khass, Al-Huwayr (Al-Ezz district), Basra, Iraq";

/** Runtime-only temp password for admin handoff — never a fixed secret in source. */
function makeAdminTempPassword(): string {
  return randomBytes(12).toString("base64url");
}

const DOCS_DIR = "/tmp/hosteday-docs";
const FILES = {
  passport: path.join(DOCS_DIR, "passport.jpg"),
  residenceFront: path.join(DOCS_DIR, "residence-card-front.jpg"),
  residenceBack: path.join(DOCS_DIR, "residence-card-back.jpg"),
} as const;

const PASSPORT = {
  number: "B41877978",
  dateOfBirth: "1985-12-26",
  placeOfBirth: "Basra",
  sex: "M",
  issueDate: "2023-11-17",
  expiryDate: "2033-11-16",
  issuingAuthority: "Al Basrah",
  chip: true,
  motherName: "Sikna Azeez",
  surname: "Al-Salman",
  givenNames: "Mustafa Hamzah Abbas",
} as const;

const ACTIVITY_NOTE =
  "HosteDay — early-stage digital platform (no sales yet). Sole director & shareholder. Iraqi resident in Basra. Agreed founder discount USD $350 all-in (chat requested ceiling). Stripe gateway fees added on top at checkout.";

const STORAGE_ROOT = path.join(process.cwd(), "storage", "documents");

async function storeFile(opts: {
  userId: string;
  absPath: string;
  originalName: string;
  mimeType: string;
}) {
  const buf = await readFile(opts.absPath);
  const ext =
    path.extname(opts.originalName).toLowerCase() ||
    path.extname(opts.absPath).toLowerCase() ||
    ".jpg";
  const safeUserId = assertSafeStorageSegment(opts.userId, "userId");
  const dir = path.join(STORAGE_ROOT, safeUserId);
  assertPathInsideRoot(STORAGE_ROOT, dir);
  await mkdir(dir, { recursive: true });
  const base =
    sanitizeUploadFileName(path.basename(opts.originalName, ext)) || "document";
  const filename = `${randomUUID()}-${base}${ext}`;
  const storedRel = path.join(safeUserId, filename).replace(/\\/g, "/");
  const diskPath = path.join(STORAGE_ROOT, storedRel);
  assertPathInsideRoot(STORAGE_ROOT, diskPath);
  await writeFile(diskPath, buf);
  return { fileUrl: storedRel, fileSize: buf.length, mimeType: opts.mimeType };
}

async function ensureClient(passwordPlain: string) {
  const existing = await prisma.user.findUnique({
    where: { email: CLIENT_EMAIL },
  });
  const password = await hashPassword(passwordPlain);
  if (existing) {
    return {
      user: await prisma.user.update({
        where: { id: existing.id },
        data: {
          password,
          name: CLIENT_NAME,
          nameAr: CLIENT_NAME_AR,
          phone: CLIENT_PHONE,
          country: CLIENT_COUNTRY,
          role: "CLIENT",
          status: "ACTIVE",
          emailVerified: existing.emailVerified || new Date(),
          emailVerifyToken: null,
          emailVerifyTokenExpiry: null,
          resetToken: null,
          resetTokenExpiry: null,
          notifyEmail: false,
          notifyWhatsapp: false,
          locale: LOCALE,
        },
      }),
      created: false,
      passwordPlain,
    };
  }
  return {
    user: await prisma.user.create({
      data: {
        email: CLIENT_EMAIL,
        password,
        name: CLIENT_NAME,
        nameAr: CLIENT_NAME_AR,
        phone: CLIENT_PHONE,
        country: CLIENT_COUNTRY,
        role: "CLIENT",
        status: "ACTIVE",
        emailVerified: new Date(),
        notifyEmail: false,
        notifyWhatsapp: false,
        locale: LOCALE,
      },
    }),
    created: true,
    passwordPlain,
  };
}

async function ensureServices() {
  const formation = await prisma.service.findUnique({
    where: { slug: "formation_ltd" },
  });
  if (!formation) throw new Error("formation_ltd service missing");
  return { formation };
}

async function main() {
  const feeCfg = getStripeFeePassConfig("usd", { email: CLIENT_EMAIL });
  const feePreview = grossUpForStripeFees(PACKAGE_USD * 100, "usd", feeCfg);

  const beforeNotices = await prisma.notification.count({
    where: { user: { email: CLIENT_EMAIL } },
  });

  const { user, created, passwordPlain } = await ensureClient(
    makeAdminTempPassword(),
  );
  if (user.notifyEmail || user.notifyWhatsapp) {
    throw new Error("Client notify flags must stay false");
  }

  const existing = await prisma.order.findFirst({
    where: { userId: user.id, notes: { contains: IDEMPOTENCY } },
    include: {
      invoice: true,
      items: true,
      documents: {
        select: {
          id: true,
          nameAr: true,
          nameEn: true,
          type: true,
          slotKey: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  const { formation } = await ensureServices();
  const pkg = await prisma.package.findFirst({
    where: { OR: [{ slug: "uk-starter" }, { nameEn: "Starter" }] },
    select: { id: true, slug: true, nameEn: true, price: true },
  });

  const due = new Date();
  due.setDate(due.getDate() + 14);

  const director = {
    fullName: CLIENT_NAME,
    dateOfBirth: PASSPORT.dateOfBirth,
    nationality: NATIONALITY,
    passportNumber: PASSPORT.number,
    placeOfBirth: PASSPORT.placeOfBirth,
    sex: PASSPORT.sex,
    passportChip: true,
    passportIssueDate: PASSPORT.issueDate,
    passportExpiryDate: PASSPORT.expiryDate,
    motherName: PASSPORT.motherName,
    surname: PASSPORT.surname,
    givenNames: PASSPORT.givenNames,
    addressLine: RESIDENTIAL_ADDRESS_EN,
    addressLineAr: RESIDENTIAL_ADDRESS_AR,
    city: "Basra",
    country: CLIENT_COUNTRY,
    role: "sole_director",
    email: CLIENT_EMAIL,
    phone: CLIENT_PHONE,
  };
  const shareholder = {
    ...director,
    shares: 100,
    role: "sole_shareholder",
  };

  let order = existing;
  let orderNumber = existing?.orderNumber || "";
  let alreadyExisted = Boolean(existing?.invoice);

  if (!order) {
    orderNumber = await nextOrderNumber("ORD", 4);
    order = await prisma.order.create({
      data: {
        orderNumber,
        userId: user.id,
        packageId: pkg?.id || null,
        orderType: "FORMATION",
        status: "PENDING",
        totalAmount: TOTAL_USD,
        currency: "USD",
        companyName: COMPANY_NAME,
        sicCode: SIC_CODE,
        directors: [director],
        shareholders: [shareholder],
        clientName: CLIENT_NAME,
        clientEmail: CLIENT_EMAIL,
        clientPhone: CLIENT_PHONE,
        clientCountry: CLIENT_COUNTRY,
        preferredPaymentMethod: "stripe",
        kycStatus: "UNDER_REVIEW",
        jurisdiction: "UK",
        registeredAddress: REGISTERED_OFFICE,
        notes: [
          IDEMPOTENCY,
          "Package: UK Ltd founder discount — USD $350 all-in (chat ceiling)",
          `WhatsApp: ${CLIENT_PHONE}`,
          ACTIVITY_NOTE,
          `Passport ${PASSPORT.number} · DOB ${PASSPORT.dateOfBirth} · chip e-passport · issued ${PASSPORT.issueDate} Basrah · expires ${PASSPORT.expiryDate}`,
          `Residential: ${RESIDENTIAL_ADDRESS_AR}`,
          `SIC ${SIC_CODE} — data processing / hosting (HosteDay platform)`,
          "Silent create: notifyEmail=false notifyWhatsapp=false — DO NOT email/WhatsApp until admin approves",
          "VAT: $0 on this invoice",
          "Stripe card processing fee: pass-through on top of $350 at checkout",
          "Year-1 London registered office + mail handling included in discounted package; renewal from year 2 separately",
        ].join("\n"),
        adminNotes: [
          "Source: WhatsApp +9647707309366 (bridge journal inbound)",
          "Client confirmed email hosteday.com@gmail.com + company HosteDay on chat",
          "Uploaded: Iraqi passport biodata + Iraqi information card front/back from WA media",
          "Chat: requested max $350 USD; quoted Starter £580 was too high; owner agreed $350 + Stripe fees on top",
          "Proof of address: Iraqi Form 3 / information card (Al-Ezz, Basra) — form #7403 / serial 5151563",
        ].join("\n"),
        statusHistory: {
          create: {
            status: "PENDING",
            note: "HosteDay silent onboarding — account + $350 USD invoice + KYC vaulted (not notified)",
            createdBy: ADMIN_ACTOR,
          },
        },
        items: {
          create: [
            {
              serviceId: formation.id,
              price: PACKAGE_USD,
              description:
                "UK Ltd formation (founder discount) — company incorporation + London registered office (year 1) + mail handling + ACSP IDV + Companies House filing. All-in USD $350 as agreed on WhatsApp.",
              customFieldValues: {
                kind: "uk_formation_package",
                packageSlug: "uk-starter-founder-usd350",
                packageNameEn: "Founder discount (USD)",
                packageNameAr: "خصم مؤسس (دولار)",
                includesRegisteredOfficeYear1: true,
                includesMailHandlingYear1: true,
                includesChipIdvPeople: 1,
                includesCompaniesHouseFee: true,
                passportChip: true,
                proposedCompany: COMPANY_NAME,
                sicCode: SIC_CODE,
                agreedUsd: PACKAGE_USD,
                currency: "USD",
                sourceChat: CLIENT_PHONE,
              },
            },
          ],
        },
      },
      include: {
        invoice: true,
        items: true,
        documents: {
          select: {
            id: true,
            nameAr: true,
            nameEn: true,
            type: true,
            slotKey: true,
          },
        },
      },
    });
  }

  const docSpecs: Array<{
    absPath: string;
    originalName: string;
    mimeType: string;
    type: "ID_DOCUMENT" | "OTHER";
    nameAr: string;
    nameEn: string;
    slotKey: string;
  }> = [
    {
      absPath: FILES.passport,
      originalName: "mustafa-hamzah-abbas-iraqi-passport.jpg",
      mimeType: "image/jpeg",
      type: "ID_DOCUMENT",
      nameAr: "جواز سفر مصطفى حمزة عباس السلمان (المدير)",
      nameEn: "Mustafa Hamzah Abbas Al-Salman passport (Director)",
      slotKey: "uk-director-passport-0",
    },
    {
      absPath: FILES.residenceFront,
      originalName: "mustafa-iraq-information-card-front.jpg",
      mimeType: "image/jpeg",
      type: "OTHER",
      nameAr: "بطاقة معلومات سكن — وجه (البصرة / الهوير / الخاص)",
      nameEn: "Iraqi information card — front (Basra / Huwayr / Al-Khass)",
      slotKey: "uk-director-proof-address-0",
    },
    {
      absPath: FILES.residenceBack,
      originalName: "mustafa-iraq-information-card-back.jpg",
      mimeType: "image/jpeg",
      type: "OTHER",
      nameAr: "بطاقة معلومات سكن — ظهر (نموذج ٣ / مكتب العز)",
      nameEn: "Iraqi information card — back (Form 3 / Al-Ezz office)",
      slotKey: "uk-director-proof-address-back-0",
    },
  ];

  const createdDocs: Array<{
    id: string;
    nameAr: string | null;
    nameEn: string | null;
    type: string;
    slotKey: string | null;
  }> = [];

  for (const spec of docSpecs) {
    const already = order.documents?.find((d) => d.slotKey === spec.slotKey);
    if (already) {
      createdDocs.push(already);
      continue;
    }
    const stored = await storeFile({
      userId: user.id,
      absPath: spec.absPath,
      originalName: spec.originalName,
      mimeType: spec.mimeType,
    });
    const doc = await prisma.document.create({
      data: {
        userId: user.id,
        orderId: order.id,
        type: spec.type,
        nameAr: spec.nameAr,
        nameEn: spec.nameEn,
        fileUrl: stored.fileUrl,
        fileSize: stored.fileSize,
        mimeType: stored.mimeType,
        isPublic: false,
        source: "ADMIN",
        status: "PENDING",
        slotKey: spec.slotKey,
      },
      select: {
        id: true,
        nameAr: true,
        nameEn: true,
        type: true,
        slotKey: true,
      },
    });
    createdDocs.push(doc);
  }

  let invoice = order.invoice;
  let invoiceNumber = invoice?.invoiceNumber || "";
  if (!invoice) {
    invoiceNumber = await nextInvoiceNumber();
    invoice = await prisma.invoice.create({
      data: {
        invoiceNumber,
        orderId: order.id,
        userId: user.id,
        status: "SENT",
        subtotal: TOTAL_USD,
        tax: 0,
        discount: 0,
        total: TOTAL_USD,
        currency: "USD",
        dueDate: due,
        notes: [
          "Payable to Eteform.com Ltd",
          "UK Ltd formation — HosteDay Ltd — founder discount:",
          `1) All-in package USD $${PACKAGE_USD}`,
          `Total USD $${TOTAL_USD} · VAT $0`,
          "Stripe card processing fee added on top at checkout (not included in invoice total)",
          "Silent — not emailed / not WhatsApped",
          `WhatsApp source ${CLIENT_PHONE}`,
        ].join("\n"),
      },
    });
  }

  async function resolveCheckout(): Promise<{
    url: string | null;
    error: string | null;
  }> {
    const payment = await prisma.payment.findFirst({
      where: {
        invoiceId: invoice!.id,
        gateway: "STRIPE",
        status: "PENDING",
      },
      orderBy: { createdAt: "desc" },
    });
    const meta = (payment?.metadata || {}) as {
      checkoutUrl?: string;
      shareUrl?: string;
    };
    const existingUrl = meta.shareUrl || meta.checkoutUrl || null;
    if (existingUrl) return { url: existingUrl, error: null };
    const createdCheckout = await createStripeCheckoutForInvoice({
      invoiceId: invoice!.id,
      userId: user.id,
    });
    if (createdCheckout.ok) return { url: createdCheckout.url, error: null };
    return { url: null, error: createdCheckout.error || "checkout_failed" };
  }

  if (alreadyExisted) {
    const checkout = await resolveCheckout();
    console.log(
      JSON.stringify(
        {
          alreadyExists: true,
          notified: false,
          emailed: false,
          whatsapp: false,
          userId: user.id,
          email: CLIENT_EMAIL,
          phone: CLIENT_PHONE,
          temporaryPassword: passwordPlain,
          orderNumber,
          invoiceNumber: invoice.invoiceNumber,
          totalUsd: invoice.total,
          stripeFeePreviewUsd: (feePreview.feeMinor / 100).toFixed(2),
          stripeChargePreviewUsd: (feePreview.chargeMinor / 100).toFixed(2),
          documents: createdDocs,
          adminClientUrl: absoluteUrl(`/admin/clients/${user.id}`),
          adminOrderUrl: absoluteUrl(`/admin/orders/${order.id}`),
          adminInvoiceUrl: absoluteUrl(`/admin/invoices/${invoice.id}`),
          clientInvoiceUrl: absoluteUrl(`/dashboard/invoices/${invoice.id}`),
          stripeCheckoutUrl: checkout.url,
          checkoutError: checkout.error,
        },
        null,
        2,
      ),
    );
    return;
  }

  await logAudit({
    actor: ADMIN_ACTOR,
    action: "invoice.created_silently",
    entityType: "Invoice",
    entityId: invoice.id,
    metadata: {
      orderId: order.id,
      orderNumber,
      invoiceNumber,
      total: TOTAL_USD,
      currency: "USD",
      notify: false,
      emailed: false,
      whatsapp: false,
      clientCreated: created,
      companyName: COMPANY_NAME,
      documents: createdDocs.map((d) => d.id),
      stripeFeePreviewMinor: feePreview.feeMinor,
      stripeChargePreviewMinor: feePreview.chargeMinor,
    },
  });

  await prisma.crmActivity.create({
    data: {
      type: "SYSTEM",
      clientId: user.id,
      title: "Silent UK HosteDay account + USD $350 invoice created",
      body: [
        `Order ${orderNumber} · Invoice ${invoiceNumber} · USD $${TOTAL_USD}`,
        ACTIVITY_NOTE,
        `Stripe fee preview ~$${(feePreview.feeMinor / 100).toFixed(2)} → charge ~$${(feePreview.chargeMinor / 100).toFixed(2)}`,
        "No email/WhatsApp/in-app notification sent.",
      ].join("\n"),
    },
  });

  const checkout = await resolveCheckout();

  const afterNotices = await prisma.notification.count({
    where: { userId: user.id },
  });
  if (afterNotices !== beforeNotices) {
    throw new Error(
      `Unexpected in-app notifications created (${beforeNotices} → ${afterNotices})`,
    );
  }

  console.log(
    JSON.stringify(
      {
        ok: true,
        notified: false,
        emailed: false,
        whatsapp: false,
        inAppNotifications: afterNotices - beforeNotices,
        user: {
          id: user.id,
          email: CLIENT_EMAIL,
          phone: CLIENT_PHONE,
          name: CLIENT_NAME,
          nameAr: CLIENT_NAME_AR,
          country: CLIENT_COUNTRY,
          temporaryPassword: passwordPlain,
          notifyEmail: false,
          notifyWhatsapp: false,
          status: "ACTIVE",
          accountCreated: created,
        },
        company: {
          name: COMPANY_NAME,
          sicCode: SIC_CODE,
          activity: "HosteDay digital platform / hosting (SIC 63110)",
        },
        director: {
          fullName: CLIENT_NAME,
          passportNumber: PASSPORT.number,
          dateOfBirth: PASSPORT.dateOfBirth,
          nationality: NATIONALITY,
          chipPassport: true,
          addressLine: RESIDENTIAL_ADDRESS_EN,
          addressLineAr: RESIDENTIAL_ADDRESS_AR,
        },
        quote: {
          package: "UK Ltd founder discount (USD)",
          lines: [
            {
              item: "All-in formation package (agreed WhatsApp ceiling)",
              usd: PACKAGE_USD,
            },
          ],
          vatUsd: 0,
          totalUsd: TOTAL_USD,
          stripeFeePassThrough: true,
          stripeFeePreviewUsd: Number((feePreview.feeMinor / 100).toFixed(2)),
          stripeChargePreviewUsd: Number(
            (feePreview.chargeMinor / 100).toFixed(2),
          ),
        },
        orderId: order.id,
        orderNumber,
        invoiceId: invoice.id,
        invoiceNumber,
        packageId: pkg?.id || null,
        documents: createdDocs,
        adminClientUrl: absoluteUrl(`/admin/clients/${user.id}`),
        adminOrderUrl: absoluteUrl(`/admin/orders/${order.id}`),
        adminInvoiceUrl: absoluteUrl(`/admin/invoices/${invoice.id}`),
        clientInvoiceUrl: absoluteUrl(`/dashboard/invoices/${invoice.id}`),
        loginUrl: absoluteUrl("/login"),
        stripeCheckoutUrl: checkout.url,
        checkoutError: checkout.error,
      },
      null,
      2,
    ),
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
