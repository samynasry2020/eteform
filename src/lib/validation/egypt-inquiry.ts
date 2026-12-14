import { z } from "zod";

export const EGYPT_COMPANY_TYPE_OPTIONS = [
  "sole",
  "one-person",
  "llc",
  "general-partnership",
  "limited-partnership",
  "joint-stock",
  "help-choose",
] as const;

export type EgyptCompanyTypeOption =
  (typeof EGYPT_COMPANY_TYPE_OPTIONS)[number];

export const egyptInquirySchema = z.object({
  name: z.string().trim().min(1).max(255),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().min(5).max(64),
  nationality: z.string().trim().min(1).max(120),
  residenceCountry: z.string().trim().min(1).max(120),
  businessActivity: z.string().trim().min(1).max(500),
  foundersCount: z.string().trim().min(1).max(40),
  companyType: z.enum(EGYPT_COMPANY_TYPE_OPTIONS),
  projectNotes: z.string().trim().max(4000).optional().default(""),
  locale: z.enum(["ar", "en"]).optional(),
  consent: z.literal(true, {
    errorMap: () => ({ message: "Consent required" }),
  }),
  /** Honeypot — must stay empty. */
  companyWebsite: z.string().max(200).optional(),
});

export type EgyptInquiryInput = z.infer<typeof egyptInquirySchema>;
