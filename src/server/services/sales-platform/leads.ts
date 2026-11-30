/**
 * Persistence helpers for SalesLead (intent BD).
 * Additive — does not touch ProspectBusiness / ProspectCampaign.
 */

import { createHash } from "node:crypto";
import { prisma } from "@/server/db/prisma";
import type { SalesEntityId } from "./identities";
import type { SalesPipelineId } from "./pipelines";
import {
  qualifyLead,
  type QualificationInput,
  type QualificationThresholds,
} from "./qualification";

export function buildLeadIdempotencyKey(parts: {
  email?: string | null;
  linkedinPublicId?: string | null;
  pipeline: SalesPipelineId;
}): string {
  const raw = [
    parts.pipeline,
    (parts.email || "").trim().toLowerCase(),
    (parts.linkedinPublicId || "").trim().toLowerCase(),
  ].join("|");
  return createHash("sha256").update(raw).digest("hex").slice(0, 32);
}

export async function upsertQualifiedSalesLead(input: {
  qualification: QualificationInput;
  thresholds?: QualificationThresholds;
  fullName?: string | null;
  jobTitle?: string | null;
  companyName?: string | null;
  companyDomain?: string | null;
  websiteUrl?: string | null;
  linkedinUrl?: string | null;
  linkedinPublicId?: string | null;
  createdByUserId?: string | null;
}) {
  const q = qualifyLead(input.qualification, input.thresholds);
  const emailNormalized = input.qualification.email?.trim().toLowerCase() || null;
  const idempotencyKey = buildLeadIdempotencyKey({
    email: emailNormalized,
    linkedinPublicId: input.linkedinPublicId,
    pipeline: input.qualification.pipeline,
  });

  const status =
    q.status === "QUALIFIED"
      ? "QUALIFIED"
      : q.status === "VERIFICATION_REQUIRED"
        ? "VERIFICATION_REQUIRED"
        : "DISQUALIFIED";

  const lead = await prisma.salesLead.upsert({
    where: { idempotencyKey },
    create: {
      pipeline: input.qualification.pipeline,
      entity: input.qualification.entity as SalesEntityId,
      status,
      fullName: input.fullName ?? null,
      jobTitle: input.jobTitle ?? input.qualification.jobTitle ?? null,
      companyName: input.companyName ?? input.qualification.companyName ?? null,
      companyDomain: input.companyDomain ?? null,
      countryCode: input.qualification.countryCode ?? null,
      websiteUrl: input.websiteUrl ?? input.qualification.websiteUrl ?? null,
      linkedinUrl: input.linkedinUrl ?? input.qualification.linkedinUrl ?? null,
      linkedinPublicId: input.linkedinPublicId ?? null,
      email: input.qualification.email ?? null,
      emailNormalized,
      emailSource: input.qualification.emailSource ?? null,
      emailVerifiedAt: input.qualification.emailVerifiedAt
        ? new Date(input.qualification.emailVerifiedAt)
        : null,
      researchSourcesJson: input.qualification.researchSourceUrls ?? [],
      buyingIntentEvidence: input.qualification.buyingIntentEvidence ?? null,
      contactReason: input.qualification.contactReason ?? null,
      recommendedServiceKey: q.recommendedServiceKey,
      outreachEligible: q.eligible,
      leadScore: q.leadScore,
      confidence: q.confidence,
      disqualifyReason: q.disqualifyReason,
      idempotencyKey,
      createdByUserId: input.createdByUserId ?? null,
      activities: {
        create: {
          kind: "qualified",
          summary: q.eligible
            ? `Qualified score=${q.leadScore}`
            : `Not eligible: ${q.disqualifyReason}`,
          metaJson: { reasons: q.reasons, status: q.status },
        },
      },
    },
    update: {
      status,
      fullName: input.fullName ?? undefined,
      jobTitle: input.jobTitle ?? input.qualification.jobTitle ?? undefined,
      companyName: input.companyName ?? input.qualification.companyName ?? undefined,
      outreachEligible: q.eligible,
      leadScore: q.leadScore,
      confidence: q.confidence,
      disqualifyReason: q.disqualifyReason,
      recommendedServiceKey: q.recommendedServiceKey,
      buyingIntentEvidence: input.qualification.buyingIntentEvidence ?? undefined,
      contactReason: input.qualification.contactReason ?? undefined,
      researchSourcesJson: input.qualification.researchSourceUrls ?? undefined,
    },
  });

  return { lead, qualification: q };
}
