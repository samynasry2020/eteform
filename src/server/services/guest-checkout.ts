import { randomBytes, randomUUID } from "crypto";
import { isDisposableEmail } from "@/lib/disposable-email";
import { PVO_PROMO_FIRST_YEAR_GBP } from "@/lib/contracts/company-party";
import {
  computeLegalisationTotal,
  deliveryOptions,
  documentTypes,
  getEmbassyById,
  type ComputeLegalisationInput,
} from "@/lib/document-legalisation-data";
import { withLocalePrefix, type SiteLocale } from "@/lib/locale";
import { absoluteUrl } from "@/lib/site";
import { hashPassword } from "@/server/auth/password";
import { prisma } from "@/server/db/prisma";
import { createInvoiceForOrder } from "@/server/services/admin";
import { getCompanyProfile } from "@/server/services/companies-house";
import { attachOrderDocument } from "@/server/services/documents";
import { sendEmailVerificationEmail } from "@/server/services/email";
import { nextOrderNumber } from "@/server/services/order-numbers";
import { IDENTITY_VERIFICATION_FEE_GBP } from "@/lib/pricing";
import {
  identityVerificationUnitPriceGbp,
  NON_BIOMETRIC_IDV_NOTE_MARKER,
  EXPRESS_IDV_SERVICE_SLUG,
  NON_BIOMETRIC_PASSPORT_SERVICE_SLUG,
  type IdentityVerificationVariant,
} from "@/lib/identity-verification-products";
import { looksLikeCheckoutSpamName } from "@/lib/checkout-spam";
import {
  getUkTrademarkPackage,
  UK_TRADEMARK_SERVICE_SLUG,
  ukTrademarkTotalGbp,
  type UkTrademarkMarkKind,
  type UkTrademarkPackageId,
} from "@/lib/uk-trademark-data";
import {
  getReadyMadeCompany,
  readyMadeSellPriceGbp,
  READY_MADE_MARKUP_GBP,
} from "@/lib/ready-made-companies";


const PVO_SERVICE_SLUG = "premium_virtual_office";
/** Checkout price = first-year promo; tenancy deed still reserves £3,600. */
const PVO_PRICE_GBP = PVO_PROMO_FIRST_YEAR_GBP;

const TRANSLATION_SERVICE_SLUG = "certified_translation";
const TRANSLATION_PRICE_PER_PAGE_GBP = 25;
const TRANSLATION_EXPRESS_FEE_GBP = 15;

const LEGALISATION_SERVICE_SLUG = "document_legalisation";

const IDENTITY_VERIFICATION_SERVICE_SLUG = "acsp-identity-verification";
export const IDENTITY_VERIFICATION_PRICE_GBP = IDENTITY_VERIFICATION_FEE_GBP;


const RESET_TTL_MS = 60 * 60 * 1000;

async function ensureCertifiedTranslationService() {
  return prisma.service.upsert({
    where: { slug: TRANSLATION_SERVICE_SLUG },
    create: {
      slug: TRANSLATION_SERVICE_SLUG,
      nameAr: "ترجمة معتمدة",
      nameEn: "Certified Translation",
      descriptionAr: "ترجمة معتمدة مقبولة من UKVI والجامعات والسفارات، مسعّرة بالصفحة.",
      descriptionEn: "Certified translation accepted by UKVI, universities and embassies, priced per page.",
      category: "DOCUMENTATION",
      price: TRANSLATION_PRICE_PER_PAGE_GBP,
      currency: "GBP",
      billingCycle: "ONE_TIME",
      isActive: true,
    },
    update: {},
  });
}

async function ensureDocumentLegalisationService() {
  return prisma.service.upsert({
    where: { slug: LEGALISATION_SERVICE_SLUG },
    create: {
      slug: LEGALISATION_SERVICE_SLUG,
      nameAr: "توثيق المستندات",
      nameEn: "Document Legalisation",
      descriptionAr: "أبوستيل FCDO وتصديق السفارات العربية في لندن.",
      descriptionEn: "FCDO Apostille and Arab embassy attestation in London.",
      category: "DOCUMENTATION",
      price: 89,
      currency: "GBP",
      billingCycle: "ONE_TIME",
      isActive: true,
    },
    update: {},
  });
}

/** Direct-purchase services live outside the normal catalog seed, so the
 * Service row is created on first order rather than via a migration seed.
 * Uses a single atomic upsert — two concurrent guest checkouts must not
 * both try to `create` the same unique slug. */
async function ensurePvoService() {
  return prisma.service.upsert({
    where: { slug: PVO_SERVICE_SLUG },
    create: {
      slug: PVO_SERVICE_SLUG,
      nameAr: "عنوان تجاري حقيقي — عقد إيجار في لندن",
      nameEn: "Commercial Business Address — London Tenancy",
      descriptionAr:
        "عنوان تجاري حقيقي في وسط لندن مع عقد إيجار تجاري رسمي باسم شركتك — لإثبات العنوان أمام البنوك وبوابات الدفع.",
      descriptionEn:
        "Real commercial business address in Central London with an official Tenancy Agreement in your company name — for bank and payment-gateway KYC.",
      category: "ADDRESSES",
      price: PVO_PRICE_GBP,
      currency: "GBP",
      billingCycle: "ANNUAL",
      isActive: true,
    },
    update: {
      nameAr: "عنوان تجاري حقيقي — عقد إيجار في لندن",
      nameEn: "Commercial Business Address — London Tenancy",
      descriptionAr:
        "عنوان تجاري حقيقي في وسط لندن مع عقد إيجار تجاري رسمي باسم شركتك — لإثبات العنوان أمام البنوك وبوابات الدفع.",
      descriptionEn:
        "Real commercial business address in Central London with an official Tenancy Agreement in your company name — for bank and payment-gateway KYC.",
      price: PVO_PRICE_GBP,
      billingCycle: "ANNUAL",
      isActive: true,
    },
  });
}

export class GuestCheckoutError extends Error {
  code: "ACCOUNT_EXISTS" | "COMPANY_NOT_FOUND" | "PASSWORD_REQUIRED";
  constructor(
    code: "ACCOUNT_EXISTS" | "COMPANY_NOT_FOUND" | "PASSWORD_REQUIRED",
    message: string,
  ) {
    super(message);
    this.code = code;
  }
}

/**
 * Direct-purchase checkout for a standalone service (currently just PVO)
 * tied to a company looked up by number rather than a prior formation
 * order. Creates the Company + User (if new) + Order(SERVICE_ONLY) +
 * Invoice. Returns the plaintext password only when a new account was
 * created, so the caller can sign the session in immediately.
 */
export async function createGuestServiceOrder(input: {
  companyNumber: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  clientCountry?: string;
  password?: string;
  preferredPaymentMethod: string;
  locale?: SiteLocale;
  /** Pass the current session's user id to skip account creation entirely
   * (an already-logged-in customer buying a standalone service). */
  authenticatedUserId?: string;
}) {
  const email = input.clientEmail.trim().toLowerCase();
  const locale: SiteLocale = input.locale || "ar";

  if (
    looksLikeCheckoutSpamName(input.clientName)
  ) {
    throw new GuestCheckoutError(
      "SPAM_REJECTED",
      "Check the form fields",
    );
  }

  if (isDisposableEmail(email)) {
    throw new GuestCheckoutError(
      "SPAM_REJECTED",
      "Use a permanent email address",
    );
  }

  const profile = await getCompanyProfile(input.companyNumber);
  if (!profile) {
    throw new GuestCheckoutError(
      "COMPANY_NOT_FOUND",
      "Company not found — check the number",
    );
  }

  let userId: string;
  let newAccountPassword: string | null = null;
  let isNewUser = false;

  if (input.authenticatedUserId) {
    const sessionUser = await prisma.user.findUnique({
      where: { id: input.authenticatedUserId },
    });
    if (!sessionUser) throw new Error("Session user not found");
    userId = sessionUser.id;
  } else {
    // Never silently attach a guest order to someone else's existing
    // account — send them to log in instead.
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      throw new GuestCheckoutError(
        "ACCOUNT_EXISTS",
        "An account already exists for this email — log in to continue",
      );
    }
    if (!input.password || input.password.length < 8) {
      throw new GuestCheckoutError(
        "PASSWORD_REQUIRED",
        "Set a password (8+ characters) to create your account",
      );
    }
    const verifyToken =
      randomUUID().replace(/-/g, "") + randomUUID().replace(/-/g, "");
    const created = await prisma.user.create({
      data: {
        email,
        password: await hashPassword(input.password),
        name: input.clientName,
        nameAr: input.clientName,
        phone: input.clientPhone,
        country: input.clientCountry || null,
        role: "CLIENT",
        status: "PENDING_VERIFICATION",
        emailVerified: null,
        emailVerifyToken: verifyToken,
        emailVerifyTokenExpiry: new Date(Date.now() + 24 * 60 * 60 * 1000),
        locale,
      },
    });
    userId = created.id;
    newAccountPassword = input.password;
    isNewUser = true;

    const verifyUrl = absoluteUrl(
      withLocalePrefix(`/verify-email?token=${encodeURIComponent(verifyToken)}`, locale),
    );
    await sendEmailVerificationEmail({
      to: email,
      name: input.clientName,
      verifyUrl,
      isEn: locale === "en",
    });
  }

  const company = await prisma.company.upsert({
    where: { companyNumber: profile.companyNumber },
    update: {
      companyName: profile.companyName,
      status: profile.status,
      registeredOffice: profile.registeredOffice,
      incorporationDate: profile.incorporationDate
        ? new Date(profile.incorporationDate)
        : null,
      chProfileCache: profile as unknown as object,
      chLastSyncedAt: new Date(),
    },
    create: {
      companyNumber: profile.companyNumber,
      companyName: profile.companyName,
      status: profile.status,
      source: "IMPORTED_CH",
      registeredOffice: profile.registeredOffice,
      incorporationDate: profile.incorporationDate
        ? new Date(profile.incorporationDate)
        : null,
      chProfileCache: profile as unknown as object,
      chLastSyncedAt: new Date(),
    },
  });

  const service = await ensurePvoService();
  const orderNumber = await nextOrderNumber("SVC", 4);

  const order = await prisma.order.create({
    data: {
      orderNumber,
      userId,
      orderType: "SERVICE_ONLY",
      companyId: company.id,
      status: "PENDING",
      totalAmount: service.price,
      currency: service.currency,
      companyName: company.companyName,
      companiesHouseRef: company.companyNumber,
      directors: [],
      shareholders: [],
      clientName: input.clientName,
      clientEmail: email,
      clientPhone: input.clientPhone,
      clientCountry: input.clientCountry || null,
      preferredPaymentMethod: input.preferredPaymentMethod,
      kycStatus: "NOT_STARTED",
      notes: `Direct purchase: ${service.nameEn} for ${company.companyName} (${company.companyNumber})`,
      statusHistory: {
        create: {
          status: "PENDING",
          note: `Guest direct purchase: ${service.nameEn}`,
        },
      },
      items: {
        create: [{ serviceId: service.id, price: service.price }],
      },
    },
  });

  const invoice = await createInvoiceForOrder(order.id, userId);

  await prisma.notification.create({
    data: {
      userId,
      type: "ACTION_REQUIRED",
      titleAr: "فاتورة خدمة",
      titleEn: "Service invoice",
      messageAr: `تم إنشاء فاتورة لـ ${service.nameAr}`,
      messageEn: `Invoice created for ${service.nameEn}`,
      link: `/dashboard/invoices/${invoice.id}`,
    },
  });

  const { notifyAdmin } = await import("@/server/services/email");
  void notifyAdmin(
    `🛒 طلب شراء مباشر جديد #${order.orderNumber}`,
    `<p style="line-height:1.8;color:#9CA3AF;">العميل: ${input.clientName} (${email})</p>
     <p style="line-height:1.8;color:#9CA3AF;">الخدمة: ${service.nameAr}</p>
     <p style="line-height:1.8;color:#9CA3AF;">الشركة: ${company.companyName} (${company.companyNumber})</p>
     <p style="line-height:1.8;color:#9CA3AF;">الإجمالي: <strong style="color:#E8D49A;">£${Number(service.price).toFixed(2)}</strong></p>`,
  );

  return { order, invoice, company, newAccountPassword, isNewUser };
}

/**
 * Direct-purchase checkout for certified translation — no UK company
 * involved (unlike PVO), so no Companies House lookup. Account is created
 * silently with a system-generated password so the guest can be signed in
 * and reach the (dashboard-gated) invoice/payment page without ever seeing
 * a password field; a `resetToken` is issued at the same time so
 * `sendPaymentReceivedEmail()` can invite them to set a real password
 * once they've paid — see src/server/services/email.ts.
 */
export async function createGuestTranslationOrder(input: {
  fromLanguage: string;
  toLanguage: string;
  pages: number;
  express: boolean;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  clientCountry?: string;
  document: File;
  locale?: SiteLocale;
  authenticatedUserId?: string;
}) {
  const email = input.clientEmail.trim().toLowerCase();
  const locale: SiteLocale = input.locale || "ar";

  if (
    looksLikeCheckoutSpamName(input.clientName)
  ) {
    throw new GuestCheckoutError(
      "SPAM_REJECTED",
      "Check the form fields",
    );
  }

  if (isDisposableEmail(email)) {
    throw new GuestCheckoutError(
      "SPAM_REJECTED",
      "Use a permanent email address",
    );
  }

  let userId: string;
  /** Held only in-memory for the immediate signIn() call the caller makes
   * right after this returns — never emailed, never displayed, never
   * persisted in plaintext. The customer sets their real password later via
   * the resetToken link in the payment-received email. */
  let systemPassword: string | null = null;

  if (input.authenticatedUserId) {
    const sessionUser = await prisma.user.findUnique({
      where: { id: input.authenticatedUserId },
    });
    if (!sessionUser) throw new Error("Session user not found");
    userId = sessionUser.id;
  } else {
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      throw new GuestCheckoutError(
        "ACCOUNT_EXISTS",
        "An account already exists for this email — log in to continue",
      );
    }

    systemPassword = randomBytes(24).toString("hex");
    const resetToken =
      randomUUID().replace(/-/g, "") + randomUUID().replace(/-/g, "");
    const verifyToken =
      randomUUID().replace(/-/g, "") + randomUUID().replace(/-/g, "");

    const created = await prisma.user.create({
      data: {
        email,
        password: await hashPassword(systemPassword),
        name: input.clientName,
        nameAr: input.clientName,
        phone: input.clientPhone,
        country: input.clientCountry || null,
        role: "CLIENT",
        status: "PENDING_VERIFICATION",
        emailVerified: null,
        emailVerifyToken: verifyToken,
        emailVerifyTokenExpiry: new Date(Date.now() + 24 * 60 * 60 * 1000),
        resetToken,
        resetTokenExpiry: new Date(Date.now() + RESET_TTL_MS),
        locale,
      },
    });
    userId = created.id;

    const verifyUrl = absoluteUrl(
      withLocalePrefix(`/verify-email?token=${encodeURIComponent(verifyToken)}`, locale),
    );
    await sendEmailVerificationEmail({
      to: email,
      name: input.clientName,
      verifyUrl,
      isEn: locale === "en",
    });
  }

  const service = await ensureCertifiedTranslationService();
  const orderNumber = await nextOrderNumber("SVC", 4);
  const totalAmount =
    input.pages * TRANSLATION_PRICE_PER_PAGE_GBP +
    (input.express ? TRANSLATION_EXPRESS_FEE_GBP : 0);
  const lineDescription = `Certified Translation — ${input.pages} page(s) (${input.fromLanguage} → ${input.toLanguage})${
    input.express ? " — Express" : ""
  }`;

  const order = await prisma.order.create({
    data: {
      orderNumber,
      userId,
      orderType: "SERVICE_ONLY",
      status: "PENDING",
      totalAmount,
      currency: "GBP",
      companyName: input.clientName,
      directors: [],
      shareholders: [],
      clientName: input.clientName,
      clientEmail: email,
      clientPhone: input.clientPhone,
      clientCountry: input.clientCountry || null,
      preferredPaymentMethod: "stripe",
      kycStatus: "NOT_STARTED",
      notes: `Certified translation: ${input.pages} page(s), ${input.fromLanguage} → ${input.toLanguage}${
        input.express ? ", express" : ""
      }`,
      statusHistory: {
        create: {
          status: "PENDING",
          note: "Guest direct purchase: Certified Translation",
        },
      },
      items: {
        create: [
          { serviceId: service.id, price: totalAmount, description: lineDescription },
        ],
      },
    },
  });

  await attachOrderDocument({
    orderId: order.id,
    type: "OTHER",
    nameAr: "المستند المطلوب ترجمته",
    nameEn: "Source document for translation",
    file: input.document,
    source: "CLIENT",
    slotKey: "source_document",
    notify: false,
  });

  const invoice = await createInvoiceForOrder(order.id, userId);

  await prisma.notification.create({
    data: {
      userId,
      type: "ACTION_REQUIRED",
      titleAr: "فاتورة ترجمة معتمدة",
      titleEn: "Certified translation invoice",
      messageAr: `تم إنشاء فاتورة لترجمة ${input.pages} صفحة`,
      messageEn: `Invoice created for ${input.pages}-page translation`,
      link: `/dashboard/invoices/${invoice.id}`,
    },
  });

  const { notifyAdmin } = await import("@/server/services/email");
  void notifyAdmin(
    `🛒 طلب ترجمة معتمدة جديد #${order.orderNumber}`,
    `<p style="line-height:1.8;color:#9CA3AF;">العميل: ${input.clientName} (${email})</p>
     <p style="line-height:1.8;color:#9CA3AF;">اللغات: ${input.fromLanguage} → ${input.toLanguage} — ${input.pages} صفحة${
       input.express ? " (مستعجل)" : ""
     }</p>
     <p style="line-height:1.8;color:#9CA3AF;">الإجمالي: <strong style="color:#E8D49A;">£${totalAmount.toFixed(2)}</strong></p>`,
  );

  return { order, invoice, newAccountPassword: systemPassword };
}

/**
 * Direct-purchase checkout for document legalisation (Apostille / Arab
 * embassy attestation) — third sibling of createGuestServiceOrder (PVO) and
 * createGuestTranslationOrder, same silent-account/pay-then-claim shape.
 * Kept separate rather than sharing a helper with the other two: each is
 * small enough to audit on its own, and PVO/translation are already live —
 * not worth the regression risk of refactoring working checkout code for
 * internal cleanliness alone.
 */
export async function createGuestDocumentLegalisationOrder(
  input: ComputeLegalisationInput & {
    documentType: string;
    clientName: string;
    clientEmail: string;
    clientPhone: string;
    clientCountry?: string;
    document: File;
    locale?: SiteLocale;
    authenticatedUserId?: string;
  },
) {
  const email = input.clientEmail.trim().toLowerCase();
  const locale: SiteLocale = input.locale || "ar";

  if (
    looksLikeCheckoutSpamName(input.clientName)
  ) {
    throw new GuestCheckoutError(
      "SPAM_REJECTED",
      "Check the form fields",
    );
  }

  if (isDisposableEmail(email)) {
    throw new GuestCheckoutError(
      "SPAM_REJECTED",
      "Use a permanent email address",
    );
  }

  let userId: string;
  let systemPassword: string | null = null;

  if (input.authenticatedUserId) {
    const sessionUser = await prisma.user.findUnique({
      where: { id: input.authenticatedUserId },
    });
    if (!sessionUser) throw new Error("Session user not found");
    userId = sessionUser.id;
  } else {
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      throw new GuestCheckoutError(
        "ACCOUNT_EXISTS",
        "An account already exists for this email — log in to continue",
      );
    }

    systemPassword = randomBytes(24).toString("hex");
    const resetToken =
      randomUUID().replace(/-/g, "") + randomUUID().replace(/-/g, "");
    const verifyToken =
      randomUUID().replace(/-/g, "") + randomUUID().replace(/-/g, "");

    const created = await prisma.user.create({
      data: {
        email,
        password: await hashPassword(systemPassword),
        name: input.clientName,
        nameAr: input.clientName,
        phone: input.clientPhone,
        country: input.clientCountry || null,
        role: "CLIENT",
        status: "PENDING_VERIFICATION",
        emailVerified: null,
        emailVerifyToken: verifyToken,
        emailVerifyTokenExpiry: new Date(Date.now() + 24 * 60 * 60 * 1000),
        resetToken,
        resetTokenExpiry: new Date(Date.now() + RESET_TTL_MS),
        locale,
      },
    });
    userId = created.id;

    const verifyUrl = absoluteUrl(
      withLocalePrefix(`/verify-email?token=${encodeURIComponent(verifyToken)}`, locale),
    );
    await sendEmailVerificationEmail({
      to: email,
      name: input.clientName,
      verifyUrl,
      isEn: locale === "en",
    });
  }

  const totalAmount = computeLegalisationTotal(input);
  if (totalAmount <= 0) {
    throw new Error("Invalid service selection — could not price this order");
  }

  const service = await ensureDocumentLegalisationService();
  const orderNumber = await nextOrderNumber("SVC", 4);

  const docLabel =
    documentTypes.find((d) => d.id === input.documentType)?.label.en || input.documentType;
  const embassy = input.embassyId ? getEmbassyById(input.embassyId) : undefined;
  const deliveryLabel =
    deliveryOptions.find((d) => d.id === input.deliveryMethod)?.label.en || input.deliveryMethod;
  const lineDescription = `Document Legalisation — ${docLabel}${
    embassy ? `, ${embassy.name.en} Embassy` : ""
  } (${input.serviceId})${input.express ? ", Express" : ""} — ${deliveryLabel} delivery`;

  const order = await prisma.order.create({
    data: {
      orderNumber,
      userId,
      orderType: "SERVICE_ONLY",
      status: "PENDING",
      totalAmount,
      currency: "GBP",
      companyName: input.clientName,
      directors: [],
      shareholders: [],
      clientName: input.clientName,
      clientEmail: email,
      clientPhone: input.clientPhone,
      clientCountry: input.clientCountry || null,
      preferredPaymentMethod: "stripe",
      kycStatus: "NOT_STARTED",
      notes: lineDescription,
      statusHistory: {
        create: {
          status: "PENDING",
          note: "Guest direct purchase: Document Legalisation",
        },
      },
      items: {
        create: [
          { serviceId: service.id, price: totalAmount, description: lineDescription },
        ],
      },
    },
  });

  await attachOrderDocument({
    orderId: order.id,
    type: "OTHER",
    nameAr: "المستند المطلوب توثيقه",
    nameEn: "Source document for legalisation",
    file: input.document,
    source: "CLIENT",
    slotKey: "source_document",
    notify: false,
  });

  const invoice = await createInvoiceForOrder(order.id, userId);

  await prisma.notification.create({
    data: {
      userId,
      type: "ACTION_REQUIRED",
      titleAr: "فاتورة توثيق مستندات",
      titleEn: "Document legalisation invoice",
      messageAr: `تم إنشاء فاتورة لتوثيق مستند`,
      messageEn: `Invoice created for document legalisation`,
      link: `/dashboard/invoices/${invoice.id}`,
    },
  });

  const { notifyAdmin } = await import("@/server/services/email");
  void notifyAdmin(
    `🛒 طلب توثيق مستندات جديد #${order.orderNumber}`,
    `<p style="line-height:1.8;color:#9CA3AF;">العميل: ${input.clientName} (${email})</p>
     <p style="line-height:1.8;color:#9CA3AF;">${lineDescription}</p>
     <p style="line-height:1.8;color:#9CA3AF;">الإجمالي: <strong style="color:#E8D49A;">£${totalAmount.toFixed(2)}</strong></p>`,
  );

  return { order, invoice, newAccountPassword: systemPassword };
}


async function ensureIdentityVerificationService() {
  return prisma.service.upsert({
    where: { slug: IDENTITY_VERIFICATION_SERVICE_SLUG },
    create: {
      slug: IDENTITY_VERIFICATION_SERVICE_SLUG,
      nameAr: "التحقق من الهوية (ACSP)",
      nameEn: "Identity verification (ACSP)",
      descriptionAr:
        "تحقق هوية إلكتروني لملفات Companies House وACSP — رسوم ثابتة £30.",
      descriptionEn:
        "Electronic identity verification for Companies House / ACSP filings — fixed £30 fee.",
      category: "ADDITIONAL",
      price: IDENTITY_VERIFICATION_PRICE_GBP,
      currency: "GBP",
      billingCycle: "ONE_TIME",
      isActive: true,
    },
    update: {
      nameAr: "التحقق من الهوية (ACSP)",
      nameEn: "Identity verification (ACSP)",
      descriptionAr:
        "تحقق هوية إلكتروني لملفات Companies House وACSP — رسوم ثابتة £30.",
      descriptionEn:
        "Electronic identity verification for Companies House / ACSP filings — fixed £30 fee.",
      price: IDENTITY_VERIFICATION_PRICE_GBP,
      currency: "GBP",
      billingCycle: "ONE_TIME",
      isActive: true,
      category: "ADDITIONAL",
    },
  });
}

function coerceIdentityVerificationVariant(
  raw: IdentityVerificationVariant | undefined,
): IdentityVerificationVariant {
  // "non_biometric" (£120) is retired: it can no longer be ordered.
  return raw === "express" ? "express" : "biometric";
}

async function ensureNonBiometricPassportVerificationService() {
  const price = identityVerificationUnitPriceGbp("non_biometric");
  return prisma.service.upsert({
    where: { slug: NON_BIOMETRIC_PASSPORT_SERVICE_SLUG },
    create: {
      slug: NON_BIOMETRIC_PASSPORT_SERVICE_SLUG,
      nameAr: "تحقق جواز سفر غير بيومتري",
      nameEn: "Non-biometric passport verification",
      descriptionAr:
        "تحقق يدوي لجواز سفر مقروء آلياً بدون شريحة إلكترونية — £120 للشخص. يراجع الملف مختص، ويُقبل إثبات العنوان مثل شهادة العنوان الوطني.",
      descriptionEn:
        "Manual verification of a machine-readable passport without an electronic chip — £120 per person. A specialist reviews the file and can accept proof of address such as a national address certificate.",
      category: "ADDITIONAL",
      price,
      currency: "GBP",
      billingCycle: "ONE_TIME",
      // Retired 11 Dec 2026 (D-2026-12-11-05): never create it live again.
      isActive: false,
    },
    update: {
      nameAr: "تحقق جواز سفر غير بيومتري",
      nameEn: "Non-biometric passport verification",
      descriptionAr:
        "تحقق يدوي لجواز سفر مقروء آلياً بدون شريحة إلكترونية — £120 للشخص. يراجع الملف مختص، ويُقبل إثبات العنوان مثل شهادة العنوان الوطني.",
      descriptionEn:
        "Manual verification of a machine-readable passport without an electronic chip — £120 per person. A specialist reviews the file and can accept proof of address such as a national address certificate.",
      price,
      currency: "GBP",
      billingCycle: "ONE_TIME",
      // No isActive here: the retired row must stay inactive (it used to be forced
      // back to true on every call, which would undo the 11 Dec 2026 retirement).
      category: "ADDITIONAL",
    },
  });
}

async function ensureExpressIdentityVerificationService() {
  const price = identityVerificationUnitPriceGbp("express");
  return prisma.service.upsert({
    where: { slug: EXPRESS_IDV_SERVICE_SLUG },
    create: {
      slug: EXPRESS_IDV_SERVICE_SLUG,
      nameAr: "التحقق من الهوية المستعجل (ACSP)",
      nameEn: "Express identity verification (ACSP)",
      descriptionAr:
        "تحقق هوية إلكتروني مستعجل لملفات Companies House وACSP — £60 للشخص، خلال 30 دقيقة.",
      descriptionEn:
        "Express electronic identity verification for Companies House / ACSP filings — £60 per person, completed within 30 minutes.",
      category: "ADDITIONAL",
      price,
      currency: "GBP",
      billingCycle: "ONE_TIME",
      isActive: true,
    },
    // Only the price is kept in sync; isActive is left to the admin.
    update: { price, currency: "GBP", billingCycle: "ONE_TIME" },
  });
}

/**
 * Guest checkout for standalone identity verification.
 * Standard is £30 per person (3 working days), Express is £60 per person
 * (within 30 minutes). The retired £120 non-biometric option is coerced to Standard.
 * After Stripe payment, fulfillIdentityVerificationAfterPayment() creates the
 * identity inquiry and emails the verify link for both Standard and Express.
 */
export async function createGuestIdentityVerificationOrder(input: {
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  clientCountry?: string;
  locale?: SiteLocale;
  authenticatedUserId?: string;
  variant?: IdentityVerificationVariant;
  /** Named people when the billing contact is not the only subject. */
  subjects?: { name: string }[];
  companyName?: string;
  companiesHouseNumber?: string;
  /**
   * Staff orders pass false: no verification email, no invoice email,
   * no in-app notice. Public checkout omits this and notifies as usual.
   */
  notifyCustomer?: boolean;
  /** Attach the order to an existing account. Does not reset the password. */
  reuseExistingAccount?: boolean;
  /** When set, a second call returns the existing order instead of duplicating it. */
  idempotencyNote?: string;
}) {
  const email = input.clientEmail.trim().toLowerCase();
  const locale: SiteLocale = input.locale || "ar";
  const variant = coerceIdentityVerificationVariant(input.variant);
  if (
    looksLikeCheckoutSpamName(input.clientName) ||
    looksLikeCheckoutSpamName(input.companyName) ||
    (input.subjects || []).some((s) => looksLikeCheckoutSpamName(s.name))
  ) {
    throw new GuestCheckoutError(
      "SPAM_REJECTED",
      "Check the form fields",
    );
  }

  if (isDisposableEmail(email)) {
    throw new GuestCheckoutError(
      "SPAM_REJECTED",
      "Use a permanent email address",
    );
  }
  const notifyCustomer = input.notifyCustomer !== false;
  const unitPrice = identityVerificationUnitPriceGbp(variant);
  if (variant === "biometric" && unitPrice !== IDENTITY_VERIFICATION_PRICE_GBP) {
    throw new Error("Standard identity verification price must stay £30");
  }
  if (variant === "express" && unitPrice !== 60) {
    throw new Error("Express identity verification price must stay £60");
  }

  if (input.idempotencyNote) {
    const existing = await prisma.order.findFirst({
      where: {
        clientEmail: email,
        notes: { contains: input.idempotencyNote },
      },
      include: { invoice: true },
      orderBy: { createdAt: "desc" },
    });
    if (existing?.invoice) {
      return {
        order: existing,
        invoice: existing.invoice,
        newAccountPassword: null,
        alreadyExists: true as const,
      };
    }
  }

  let userId: string;
  let systemPassword: string | null = null;

  if (input.authenticatedUserId) {
    const sessionUser = await prisma.user.findUnique({
      where: { id: input.authenticatedUserId },
    });
    if (!sessionUser) throw new Error("Session user not found");
    userId = sessionUser.id;
  } else {
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      if (!input.reuseExistingAccount) {
        throw new GuestCheckoutError(
          "ACCOUNT_EXISTS",
          "An account already exists for this email — log in to continue",
        );
      }
      if (existingUser.role !== "CLIENT") {
        throw new Error("Email belongs to a non-client account");
      }
      userId = existingUser.id;
    } else if (!notifyCustomer) {
      const created = await prisma.user.create({
        data: {
          email,
          password: await hashPassword(randomBytes(24).toString("hex")),
          name: input.clientName,
          nameAr: input.clientName,
          phone: input.clientPhone.trim() || null,
          country: input.clientCountry || null,
          role: "CLIENT",
          status: "ACTIVE",
          emailVerified: new Date(),
          notifyEmail: false,
          notifyWhatsapp: false,
          locale,
        },
      });
      userId = created.id;
    } else {
      systemPassword = randomBytes(24).toString("hex");
      const resetToken =
        randomUUID().replace(/-/g, "") + randomUUID().replace(/-/g, "");
      const verifyToken =
        randomUUID().replace(/-/g, "") + randomUUID().replace(/-/g, "");

      const created = await prisma.user.create({
        data: {
          email,
          password: await hashPassword(systemPassword),
          name: input.clientName,
          nameAr: input.clientName,
          phone: input.clientPhone,
          country: input.clientCountry || null,
          role: "CLIENT",
          status: "PENDING_VERIFICATION",
          emailVerified: null,
          emailVerifyToken: verifyToken,
          emailVerifyTokenExpiry: new Date(Date.now() + 24 * 60 * 60 * 1000),
          resetToken,
          resetTokenExpiry: new Date(Date.now() + RESET_TTL_MS),
          locale,
        },
      });
      userId = created.id;

      const verifyUrl = absoluteUrl(
        withLocalePrefix(`/verify-email?token=${encodeURIComponent(verifyToken)}`, locale),
      );
      await sendEmailVerificationEmail({
        to: email,
        name: input.clientName,
        verifyUrl,
        isEn: locale === "en",
      });
    }
  }

  const isManual = variant === "non_biometric";
  const subjectNames = isManual
    ? (input.subjects || [])
        .map((subject) => subject.name.trim())
        .filter((name) => name.length >= 2)
    : [];
  const people = subjectNames.length > 0 ? subjectNames : [input.clientName.trim()];
  const totalAmount = unitPrice * (isManual ? people.length : 1);
  const isExpress = variant === "express";
  const service = isManual
    ? await ensureNonBiometricPassportVerificationService()
    : isExpress
      ? await ensureExpressIdentityVerificationService()
      : await ensureIdentityVerificationService();
  const orderNumber = await nextOrderNumber("SVC", 4);
  const lineDescription = isExpress
    ? "Express identity verification — £60 per person (target 30 minutes, subject to eligibility) — 1 person"
    : "ACSP identity verification — 1 person";
  const companyNumber = (input.companiesHouseNumber || "").replace(/\s+/g, "");
  const companyName = input.companyName?.trim() || input.clientName;
  const phoneStored = isManual
    ? input.clientPhone.trim() || null
    : input.clientPhone;

  const order = await prisma.order.create({
    data: {
      orderNumber,
      userId,
      orderType: "SERVICE_ONLY",
      status: "PENDING",
      totalAmount,
      currency: "GBP",
      companyName: isManual ? companyName : input.clientName,
      companiesHouseRef: isManual && companyNumber ? companyNumber : null,
      directors: isManual
        ? people.map((name) => ({
            name,
            role: "identity_subject",
            passportType: "non_biometric",
          }))
        : [
            {
              name: input.clientName,
              email,
              phone: input.clientPhone,
              nationality: input.clientCountry || "",
              role: "identity_subject",
            },
          ],
      shareholders: [],
      clientName: input.clientName,
      clientEmail: email,
      clientPhone: phoneStored,
      clientCountry: input.clientCountry || null,
      preferredPaymentMethod: "stripe",
      kycStatus: "NOT_STARTED",
      notes: isManual
        ? [
            input.idempotencyNote || "",
            `${NON_BIOMETRIC_IDV_NOTE_MARKER} £${unitPrice} manual specialist review`,
            `People (${people.length}): ${people.join("; ")}`,
            input.companyName?.trim()
              ? `Company: ${input.companyName.trim()}${companyNumber ? ` (${companyNumber})` : ""}`
              : "",
            notifyCustomer ? "" : "Staff order — customer not emailed",
          ]
            .filter(Boolean)
            .join("\n")
        : isExpress
          ? "identity_verification £60 ACSP IDV Express"
          : "identity_verification £30 ACSP IDV",
      statusHistory: {
        create: {
          status: "PENDING",
          note: isManual
            ? "Non-biometric passport verification — manual specialist review"
            : isExpress
              ? "Guest direct purchase: ACSP identity verification (Express)"
              : "Guest direct purchase: ACSP identity verification",
        },
      },
      items: {
        create: isManual
          ? people.map((name) => ({
              serviceId: service.id,
              price: unitPrice,
              description: `Non-biometric passport identity verification / تحقق جواز سفر غير بيومتري — ${name}`,
            }))
          : [
              {
                serviceId: service.id,
                price: totalAmount,
                description: lineDescription,
              },
            ],
      },
    },
  });

  const invoice = await createInvoiceForOrder(order.id, userId, {
    skipCustomerNotify: !notifyCustomer,
  });

  if (notifyCustomer) {
    await prisma.notification.create({
      data: {
        userId,
        type: "ACTION_REQUIRED",
        titleAr: "فاتورة تحقق الهوية",
        titleEn: "Identity verification invoice",
        messageAr: isManual
          ? "ادفع الفاتورة. بعد الدفع يراجع مختص جواز السفر غير البيومتري ومستندات العنوان."
          : "ادفع الفاتورة ثم ستصلك رابط التحقق الإلكتروني.",
        messageEn: isManual
          ? "Pay the invoice. After payment a specialist reviews the non-biometric passport and address documents."
          : "Pay the invoice — you will then receive the electronic verification link.",
        link: `/dashboard/invoices/${invoice.id}`,
      },
    });

    const { notifyAdmin } = await import("@/server/services/email");
    void notifyAdmin(
      isManual
        ? `🛒 طلب تحقق جواز غير بيومتري #${order.orderNumber}`
        : `🛒 طلب تحقق هوية جديد #${order.orderNumber}`,
      isManual
        ? `<p style="line-height:1.8;color:#9CA3AF;">العميل: ${input.clientName} (${email})</p>
     <p style="line-height:1.8;color:#9CA3AF;">الخدمة: تحقق جواز سفر غير بيومتري — إجراء يدوي</p>
     <p style="line-height:1.8;color:#9CA3AF;">الأشخاص: ${people.join("؛ ")}</p>
     <p style="line-height:1.8;color:#9CA3AF;">الإجمالي: <strong style="color:#E8D49A;">£${totalAmount.toFixed(2)}</strong></p>`
        : `<p style="line-height:1.8;color:#9CA3AF;">العميل: ${input.clientName} (${email})</p>
     <p style="line-height:1.8;color:#9CA3AF;">الخدمة: تحقق هوية ACSP</p>
     <p style="line-height:1.8;color:#9CA3AF;">الإجمالي: <strong style="color:#E8D49A;">£${totalAmount.toFixed(2)}</strong></p>`,
    );
  }

  return { order, invoice, newAccountPassword: systemPassword, alreadyExists: false as const };
}

async function ensureUkTrademarkService() {
  return prisma.service.upsert({
    where: { slug: UK_TRADEMARK_SERVICE_SLUG },
    create: {
      slug: UK_TRADEMARK_SERVICE_SLUG,
      nameAr: "تسجيل علامة تجارية بريطانية (UKIPO)",
      nameEn: "UK trademark application (UKIPO)",
      descriptionAr:
        "تقديم علامة تجارية لدى مكتب الملكية الفكرية البريطاني — رسوم الخدمة منفصلة عن رسوم الحكومة.",
      descriptionEn:
        "UKIPO trademark filing — service fee separate from government fees.",
      category: "DOCUMENTATION",
      price: 449,
      currency: "GBP",
      billingCycle: "ONE_TIME",
      isActive: true,
    },
    update: {
      nameAr: "تسجيل علامة تجارية بريطانية (UKIPO)",
      nameEn: "UK trademark application (UKIPO)",
      isActive: true,
    },
  });
}

export async function createGuestUkTrademarkOrder(input: {
  packageId: UkTrademarkPackageId;
  markKind: UkTrademarkMarkKind;
  markText: string;
  classesDescription: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  clientCountry?: string;
  logo?: File | null;
  locale?: SiteLocale;
  authenticatedUserId?: string;
}) {
  const pkg = getUkTrademarkPackage(input.packageId);
  if (!pkg) throw new Error("Unknown trademark package");

  const email = input.clientEmail.trim().toLowerCase();
  const locale: SiteLocale = input.locale || "ar";

  if (
    looksLikeCheckoutSpamName(input.clientName)
  ) {
    throw new GuestCheckoutError(
      "SPAM_REJECTED",
      "Check the form fields",
    );
  }

  if (isDisposableEmail(email)) {
    throw new GuestCheckoutError(
      "SPAM_REJECTED",
      "Use a permanent email address",
    );
  }
  const totalAmount = ukTrademarkTotalGbp(pkg);

  let userId: string;
  let systemPassword: string | null = null;

  if (input.authenticatedUserId) {
    const sessionUser = await prisma.user.findUnique({
      where: { id: input.authenticatedUserId },
    });
    if (!sessionUser) throw new Error("Session user not found");
    userId = sessionUser.id;
  } else {
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      throw new GuestCheckoutError(
        "ACCOUNT_EXISTS",
        "An account already exists for this email — log in to continue",
      );
    }

    systemPassword = randomBytes(24).toString("hex");
    const resetToken =
      randomUUID().replace(/-/g, "") + randomUUID().replace(/-/g, "");
    const verifyToken =
      randomUUID().replace(/-/g, "") + randomUUID().replace(/-/g, "");

    const created = await prisma.user.create({
      data: {
        email,
        password: await hashPassword(systemPassword),
        name: input.clientName,
        nameAr: input.clientName,
        phone: input.clientPhone,
        country: input.clientCountry || null,
        role: "CLIENT",
        status: "PENDING_VERIFICATION",
        emailVerified: null,
        emailVerifyToken: verifyToken,
        emailVerifyTokenExpiry: new Date(Date.now() + 24 * 60 * 60 * 1000),
        resetToken,
        resetTokenExpiry: new Date(Date.now() + RESET_TTL_MS),
        locale,
      },
    });
    userId = created.id;

    const verifyUrl = absoluteUrl(
      withLocalePrefix(`/verify-email?token=${encodeURIComponent(verifyToken)}`, locale),
    );
    await sendEmailVerificationEmail({
      to: email,
      name: input.clientName,
      verifyUrl,
      isEn: locale === "en",
    });
  }

  const service = await ensureUkTrademarkService();
  const orderNumber = await nextOrderNumber("SVC", 4);
  const pkgName = locale === "en" ? pkg.name.en : pkg.name.ar;
  const lineDescription = `UK trademark (${pkg.id}) — ${input.markKind}: ${input.markText}`;

  const order = await prisma.order.create({
    data: {
      orderNumber,
      userId,
      orderType: "SERVICE_ONLY",
      status: "PENDING",
      totalAmount,
      currency: "GBP",
      companyName: input.clientName,
      directors: [],
      shareholders: [],
      clientName: input.clientName,
      clientEmail: email,
      clientPhone: input.clientPhone,
      clientCountry: input.clientCountry || null,
      preferredPaymentMethod: "stripe",
      kycStatus: "NOT_STARTED",
      notes: [
        `UK trademark package: ${pkg.id} (${pkgName})`,
        `Service £${pkg.serviceFeeGbp} + processing £${pkg.processingFeeGbp} + government / UKIPO £${pkg.governmentFeeGbp} = £${totalAmount}`,
        `Mark: ${input.markKind} — ${input.markText}`,
        `Classes: ${input.classesDescription}`,
      ].join("\n"),
      statusHistory: {
        create: {
          status: "PENDING",
          note: "Guest direct purchase: UK trademark application",
        },
      },
      items: {
        create: [
          { serviceId: service.id, price: totalAmount, description: lineDescription },
        ],
      },
    },
  });

  if (input.logo && input.logo.size > 0) {
    await attachOrderDocument({
      orderId: order.id,
      type: "OTHER",
      nameAr: "شعار العلامة",
      nameEn: "Trademark logo",
      file: input.logo,
      source: "CLIENT",
      slotKey: "trademark_logo",
      notify: false,
    });
  }

  const invoice = await createInvoiceForOrder(order.id, userId);

  await prisma.notification.create({
    data: {
      userId,
      type: "ACTION_REQUIRED",
      titleAr: "فاتورة تسجيل علامة تجارية بريطانية",
      titleEn: "UK trademark invoice",
      messageAr: `تم إنشاء فاتورة لباقة ${pkgName} — الإجمالي £${totalAmount}`,
      messageEn: `Invoice created for ${pkgName} — total £${totalAmount}`,
      link: `/dashboard/invoices/${invoice.id}`,
    },
  });

  const { notifyAdmin: notifyAdminTm } = await import("@/server/services/email");
  void notifyAdminTm(
    `🛒 طلب علامة تجارية بريطانية #${order.orderNumber}`,
    `<p style="line-height:1.8;color:#9CA3AF;">العميل: ${input.clientName} (${email})</p>
     <p style="line-height:1.8;color:#9CA3AF;">الباقة: ${pkgName} (${input.packageId})</p>
     <p style="line-height:1.8;color:#9CA3AF;">العلامة: ${input.markKind} — ${input.markText}</p>
     <p style="line-height:1.8;color:#9CA3AF;">الإجمالي: <strong style="color:#E8D49A;">£${totalAmount.toFixed(2)}</strong> (خدمة £${pkg.serviceFeeGbp} + معالجة £${pkg.processingFeeGbp} + حكومة / UKIPO £${pkg.governmentFeeGbp})</p>`,
  );

  return { order, invoice, newAccountPassword: systemPassword };
}


const READY_MADE_SERVICE_SLUG = "ready_made_uk_company";

async function ensureReadyMadeCompanyService() {
  return prisma.service.upsert({
    where: { slug: READY_MADE_SERVICE_SLUG },
    create: {
      slug: READY_MADE_SERVICE_SLUG,
      nameAr: "استحواذ على شركة بريطانية جاهزة",
      nameEn: "Ready-made UK company acquisition",
      descriptionAr:
        "شراء شركة بريطانية جاهزة مباشرة — السعر يشمل الأبوستيل والعنوان وشحن DHL وتأكيد الهوية.",
      descriptionEn:
        "Direct purchase of a ready-made UK company — price includes apostille, address, DHL shipping, and identity verification.",
      category: "FORMATION",
      price: 999,
      currency: "GBP",
      billingCycle: "ONE_TIME",
      isActive: true,
    },
    update: {
      nameAr: "استحواذ على شركة بريطانية جاهزة",
      nameEn: "Ready-made UK company acquisition",
      isActive: true,
    },
  });
}

/** Direct buy of a listed ready-made UK company (no auction). */
export async function createGuestReadyMadeCompanyOrder(input: {
  companyNumber: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  clientCountry?: string;
  password?: string;
  preferredPaymentMethod: string;
  locale?: SiteLocale;
  authenticatedUserId?: string;
}) {
  const email = input.clientEmail.trim().toLowerCase();
  const locale: SiteLocale = input.locale || "ar";

  if (
    looksLikeCheckoutSpamName(input.clientName)
  ) {
    throw new GuestCheckoutError(
      "SPAM_REJECTED",
      "Check the form fields",
    );
  }

  if (isDisposableEmail(email)) {
    throw new GuestCheckoutError(
      "SPAM_REJECTED",
      "Use a permanent email address",
    );
  }
  const listed = getReadyMadeCompany(input.companyNumber);
  if (!listed) {
    throw new GuestCheckoutError(
      "COMPANY_NOT_FOUND",
      "This ready-made company is not available",
    );
  }
  const totalAmount = readyMadeSellPriceGbp(listed.supplierPriceGbp);

  let userId: string;
  let newAccountPassword: string | null = null;

  if (input.authenticatedUserId) {
    const sessionUser = await prisma.user.findUnique({
      where: { id: input.authenticatedUserId },
    });
    if (!sessionUser) throw new Error("Session user not found");
    userId = sessionUser.id;
  } else {
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      throw new GuestCheckoutError(
        "ACCOUNT_EXISTS",
        "An account already exists for this email — log in to continue",
      );
    }
    if (!input.password || input.password.length < 8) {
      throw new GuestCheckoutError(
        "PASSWORD_REQUIRED",
        "Set a password (8+ characters) to create your account",
      );
    }
    const verifyToken =
      randomUUID().replace(/-/g, "") + randomUUID().replace(/-/g, "");
    const created = await prisma.user.create({
      data: {
        email,
        password: await hashPassword(input.password),
        name: input.clientName,
        nameAr: input.clientName,
        phone: input.clientPhone,
        country: input.clientCountry || null,
        role: "CLIENT",
        status: "PENDING_VERIFICATION",
        emailVerified: null,
        emailVerifyToken: verifyToken,
        emailVerifyTokenExpiry: new Date(Date.now() + 24 * 60 * 60 * 1000),
        locale,
      },
    });
    userId = created.id;
    newAccountPassword = input.password;

    const verifyUrl = absoluteUrl(
      withLocalePrefix(`/verify-email?token=${encodeURIComponent(verifyToken)}`, locale),
    );
    await sendEmailVerificationEmail({
      to: email,
      name: input.clientName,
      verifyUrl,
      isEn: locale === "en",
    });
  }

  const service = await ensureReadyMadeCompanyService();
  const orderNumber = await nextOrderNumber("RMC", 4);
  const lineDescription = `Ready-made UK company — ${listed.name} (${listed.number}) — includes apostille, address, DHL, identity`;

  const order = await prisma.order.create({
    data: {
      orderNumber,
      userId,
      orderType: "SERVICE_ONLY",
      status: "PENDING",
      totalAmount,
      currency: "GBP",
      companyName: listed.name,
      companiesHouseRef: listed.number,
      directors: [],
      shareholders: [],
      clientName: input.clientName,
      clientEmail: email,
      clientPhone: input.clientPhone,
      clientCountry: input.clientCountry || null,
      preferredPaymentMethod: input.preferredPaymentMethod,
      kycStatus: "NOT_STARTED",
      notes: `Ready-made purchase ${listed.name} (${listed.number}); supplier £${listed.supplierPriceGbp}; markup £${READY_MADE_MARKUP_GBP}; sell £${totalAmount}; includes apostille+address+DHL+IDV`,
      statusHistory: {
        create: {
          status: "PENDING",
          note: `Guest ready-made purchase: ${listed.name}`,
        },
      },
      items: {
        create: [
          {
            serviceId: service.id,
            price: totalAmount,
            description: lineDescription,
            customFieldValues: {
              readyMadeNumber: listed.number,
              readyMadeName: listed.name,
              supplierPriceGbp: listed.supplierPriceGbp,
              markupGbp: READY_MADE_MARKUP_GBP,
              incorporationDate: listed.incorporationDate,
              jurisdiction: listed.jurisdiction,
            },
          },
        ],
      },
    },
  });

  const invoice = await createInvoiceForOrder(order.id, userId);

  await prisma.notification.create({
    data: {
      userId,
      type: "ACTION_REQUIRED",
      titleAr: "فاتورة شركة جاهزة",
      titleEn: "Ready-made company invoice",
      messageAr: `تم إنشاء فاتورة لشراء ${listed.name}`,
      messageEn: `Invoice created for ${listed.name}`,
      link: `/dashboard/invoices/${invoice.id}`,
    },
  });

  const { notifyAdmin } = await import("@/server/services/email");
  void notifyAdmin(
    `🛒 طلب شركة جاهزة #${order.orderNumber}`,
    `<p style="line-height:1.8;color:#9CA3AF;">العميل: ${input.clientName} (${email})</p>
     <p style="line-height:1.8;color:#9CA3AF;">الشركة: ${listed.name} (${listed.number})</p>
     <p style="line-height:1.8;color:#9CA3AF;">مورد £${listed.supplierPriceGbp} + هامش £${READY_MADE_MARKUP_GBP}</p>
     <p style="line-height:1.8;color:#9CA3AF;">الإجمالي: <strong style="color:#E8D49A;">£${totalAmount.toFixed(2)}</strong></p>`,
  );

  return { order, invoice, company: listed, newAccountPassword };
}
