import { z } from "zod";

export const UZBEKISTAN_SERVICE_OPTIONS = [
  "company-formation",
  "it-park-membership",
  "formation-and-it-visa",
  "tech-investment",
  "it-professional-visa",
  "family-relocation",
  "general-consultation",
] as const;

export type UzbekistanServiceOption =
  (typeof UZBEKISTAN_SERVICE_OPTIONS)[number];

export const uzbekistanInquirySchema = z.object({
  name: z.string().trim().min(1).max(255),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().min(5).max(64),
  nationality: z.string().trim().min(1).max(120),
  residenceCountry: z.string().trim().min(1).max(120),
  businessActivity: z.string().trim().min(1).max(500),
  serviceInterest: z.enum(UZBEKISTAN_SERVICE_OPTIONS),
  projectNotes: z.string().trim().max(4000).optional().default(""),
  locale: z.enum(["ar", "en"]).optional(),
  consent: z.literal(true, {
    errorMap: () => ({ message: "Consent required" }),
  }),
  /** Honeypot — must stay empty. */
  companyWebsite: z.string().max(200).optional(),
});

export type UzbekistanInquiryInput = z.infer<typeof uzbekistanInquirySchema>;
