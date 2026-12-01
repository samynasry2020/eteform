import { z } from "zod";

export const uzbekistanInquirySchema = z.object({
  name: z.string().trim().min(1).max(255),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().min(5).max(64),
  nationality: z.string().trim().min(1).max(120),
  residenceCountry: z.string().trim().min(1).max(120),
  businessActivity: z.string().trim().min(1).max(500),
  existingCompany: z.string().trim().max(500).optional().default(""),
  foundersCount: z.string().trim().max(32).optional().default(""),
  employeesExpected: z.string().trim().max(32).optional().default(""),
  interestItVisa: z.enum(["yes", "no", "unsure"]).optional().default("unsure"),
  interestFamily: z.enum(["yes", "no", "unsure"]).optional().default("unsure"),
  expectedBudget: z.string().trim().max(120).optional().default(""),
  packageInterest: z
    .enum([
      "business-setup",
      "founder-it-visa",
      "family-relocation",
      "unsure",
    ])
    .optional()
    .default("unsure"),
  additionalRequirements: z.string().trim().max(4000).optional().default(""),
  locale: z.enum(["ar", "en"]).optional(),
  consent: z.literal(true, {
    errorMap: () => ({ message: "Consent required" }),
  }),
  /** Honeypot — must stay empty. */
  companyWebsite: z.string().max(200).optional(),
});

export type UzbekistanInquiryInput = z.infer<typeof uzbekistanInquirySchema>;
