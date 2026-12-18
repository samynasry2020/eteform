import { z } from "zod";
import { looksLikeCheckoutSpamName } from "@/lib/checkout-spam";
import {
  documentTypes,
  embassies,
  deliveryOptions,
  ukApostilleServices,
  embassyServiceIds,
} from "@/lib/document-legalisation-data";

export const ticketCreateSchema = z.object({
  subject: z.string().trim().min(1).max(200),
  message: z.string().trim().min(1).max(5000).optional(),
  body: z.string().trim().min(1).max(5000).optional(),
  department: z
    .enum(["GENERAL", "BILLING", "TECHNICAL", "FORMATION"])
    .optional(),
  priority: z.enum(["LOW", "NORMAL", "HIGH", "URGENT"]).optional(),
  orderId: z.string().max(100).optional(),
});

export const couponValidateSchema = z.object({
  code: z.string().trim().min(1).max(50),
  subtotal: z.number().finite().min(0).max(1_000_000),
  packageSlug: z.string().trim().max(120).optional(),
  clientCountry: z.string().trim().max(8).optional(),
  formCountryCodes: z.array(z.string().trim().max(8)).max(20).optional(),
  locale: z.enum(["ar", "en"]).optional(),
});

export const companyNameCheckSchema = z.object({
  q: z.string().trim().min(2).max(160),
});

export const companyNumberLookupSchema = z.object({
  number: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[A-Z0-9]{6,8}$/, "Invalid UK company number"),
});

export const guestServiceOrderSchema = z.object({
  companyNumber: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[A-Z0-9]{6,8}$/, "Invalid UK company number"),
  clientName: z.string().trim().min(1).max(255),
  clientEmail: z.string().trim().email().max(255),
  clientPhone: z.string().trim().min(5).max(64),
  clientCountry: z.string().trim().max(8).optional(),
  password: z.string().min(8).max(200).optional(),
  paymentMethod: z.string().trim().min(1).max(64),
  locale: z.enum(["ar", "en"]).optional(),
});

export const certifiedTranslationOrderSchema = z.object({
  fromLanguage: z.string().trim().min(1).max(64),
  toLanguage: z.string().trim().min(1).max(64),
  pages: z.coerce.number().int().min(1).max(30),
  express: z.coerce.boolean().optional().default(false),
  clientName: z.string().trim().min(1).max(255),
  clientEmail: z.string().trim().email().max(255),
  clientPhone: z.string().trim().min(5).max(64),
  clientCountry: z.string().trim().max(8).optional(),
  locale: z.enum(["ar", "en"]).optional(),
});

const validServiceIds = new Set<string>([
  ...ukApostilleServices.map((s) => s.id),
  ...embassyServiceIds,
]);

export const documentLegalisationOrderSchema = z
  .object({
    docOrigin: z.enum(["uk", "foreign"]),
    documentType: z
      .string()
      .refine((v) => documentTypes.some((d) => d.id === v), "Invalid document type"),
    embassyId: z
      .string()
      .refine((v) => v === "" || embassies.some((e) => e.id === v), "Invalid embassy")
      .optional()
      .default(""),
    serviceId: z.string().refine((v) => validServiceIds.has(v), "Invalid service"),
    express: z.coerce.boolean().optional().default(false),
    deliveryMethod: z
      .string()
      .refine((v) => deliveryOptions.some((d) => d.id === v), "Invalid delivery method"),
    clientName: z.string().trim().min(1).max(255),
    clientEmail: z.string().trim().email().max(255),
    clientPhone: z.string().trim().min(5).max(64),
    clientCountry: z.string().trim().max(8).optional(),
    locale: z.enum(["ar", "en"]).optional(),
  })
  .refine(
    (v) => v.docOrigin === "uk" || v.embassyId !== "",
    { message: "Embassy is required for foreign documents", path: ["embassyId"] },
  );

export const adminCreateClientSchema = z.object({
  name: z.string().trim().min(1).max(255),
  nameAr: z.string().trim().max(255).optional().or(z.literal("")),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().max(64).optional().or(z.literal("")),
  country: z.string().trim().max(8).optional(),
  note: z.string().trim().max(2000).optional().or(z.literal("")),
  locale: z.enum(["ar", "en"]).optional(),
});

export const leadContactSchema = z.object({
  name: z.string().trim().min(1).max(255),
  phone: z.string().trim().min(5).max(64),
  email: z.string().trim().email().max(255),
  country: z.string().trim().max(8).optional(),
  interestedService: z.string().trim().max(255).optional(),
  message: z.string().trim().min(1).max(5000),
  locale: z.enum(["ar", "en"]).optional(),
  // Honeypot — must stay empty. Real users never see or fill this field.
  companyWebsite: z.string().max(200).optional(),
});

export const identityVerificationOrderSchema = z
  .object({
    clientName: z.string().trim().min(2).max(255),
    clientEmail: z.string().trim().email().max(255),
    clientPhone: z.string().trim().min(5).max(64),
    clientCountry: z.string().trim().max(64).optional(),
    locale: z.enum(["ar", "en"]).optional(),
    variant: z.enum(["biometric", "express", "non_biometric"]).optional(),
  })
  .superRefine((data, ctx) => {
    if (looksLikeCheckoutSpamName(data.clientName)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["clientName"],
        message: "Invalid name",
      });
    }
  });

export const ukTrademarkOrderSchema = z.object({
  packageId: z.enum(["fast", "precheck"]),
  markKind: z.enum(["word", "logo", "combined"]),
  markText: z.string().trim().min(1).max(255),
  classesDescription: z.string().trim().min(3).max(2000),
  clientName: z.string().trim().min(1).max(255),
  clientEmail: z.string().trim().email().max(255),
  clientPhone: z.string().trim().min(5).max(64),
  clientCountry: z.string().trim().max(8).optional(),
  locale: z.enum(["ar", "en"]).optional(),
});

