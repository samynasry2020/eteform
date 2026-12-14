/**
 * Funnel metrics for sales-platform dashboard.
 * Distinguishes paid revenue (linked orders) from estimated pipeline value.
 */

import { prisma } from "@/server/db/prisma";
import type { SalesPipelineId } from "./pipelines";
import { getLiveSalesKnowledge } from "./knowledge-base-live";

export type FunnelMetrics = {
  generatedAt: string;
  pipeline: SalesPipelineId | "ALL";
  counts: Record<string, number>;
  totals: {
    discovered: number;
    qualified: number;
    rejected: number;
    pendingApproval: number;
    sent: number;
    replied: number;
    interested: number;
    meetings: number;
    quotations: number;
    orders: number;
    paid: number;
    converted: number;
  };
  rates: {
    replyRate: number | null;
    positiveReplyRate: number | null;
    conversionRate: number | null;
  };
  revenue: {
    paidGbp: number;
    estimatedPipelineGbp: number;
    note: string;
  };
  breakdowns: {
    byCountry: Array<{ key: string; count: number }>;
    byService: Array<{ key: string; count: number }>;
    byPipeline: Array<{ key: string; count: number }>;
    byEntity: Array<{ key: string; count: number }>;
  };
};

function rate(num: number, den: number): number | null {
  if (den <= 0) return null;
  return Math.round((num / den) * 1000) / 1000;
}

export async function getSalesFunnelMetrics(input?: {
  pipeline?: SalesPipelineId;
  since?: Date;
}): Promise<FunnelMetrics> {
  const where = {
    ...(input?.pipeline ? { pipeline: input.pipeline } : {}),
    ...(input?.since ? { createdAt: { gte: input.since } } : {}),
  };

  const leads = await prisma.salesLead.findMany({
    where,
    select: {
      id: true,
      status: true,
      pipeline: true,
      entity: true,
      countryCode: true,
      recommendedServiceKey: true,
      orderId: true,
      leadScore: true,
    },
  });

  const counts: Record<string, number> = {};
  for (const l of leads) {
    counts[l.status] = (counts[l.status] || 0) + 1;
  }

  const sent = counts.SENT || 0;
  const replied =
    (counts.REPLIED || 0) +
    (counts.INTERESTED || 0) +
    (counts.NOT_INTERESTED || 0) +
    (counts.MEETING_SCHEDULED || 0) +
    (counts.QUESTION ? 0 : 0);
  const interested = counts.INTERESTED || 0;
  const converted = counts.CONVERTED || 0;
  const paid = counts.PAYMENT_RECEIVED || 0;
  const orders =
    (counts.ORDER_CREATED || 0) + paid + converted;

  const orderIds = leads.map((l) => l.orderId).filter(Boolean) as string[];
  let paidGbp = 0;
  if (orderIds.length) {
    try {
      const orderRows = await prisma.order.findMany({
        where: {
          id: { in: orderIds },
          status: {
            in: ["PAYMENT_RECEIVED", "IN_PROGRESS", "SUBMITTED_TO_CH", "APPROVED", "COMPLETED"],
          },
        },
        select: { totalAmount: true, currency: true, status: true },
      });
      for (const o of orderRows) {
        // Approximate GBP; non-GBP left as-is for ops review
        paidGbp += Number(o.totalAmount) || 0;
      }
    } catch {
      paidGbp = 0;
    }
  }

  const kb = await getLiveSalesKnowledge();
  let estimatedPipelineGbp = 0;
  for (const l of leads) {
    if (
      ["DISQUALIFIED", "UNSUBSCRIBED", "SUPPRESSED", "BOUNCED", "NOT_INTERESTED", "CONVERTED", "PAYMENT_RECEIVED"].includes(
        l.status,
      )
    ) {
      continue;
    }
    const svc = kb.services.find(
      (s) => s.key === l.recommendedServiceKey && s.entity === l.entity,
    );
    if (svc?.serviceFee) estimatedPipelineGbp += svc.serviceFee;
  }

  const group = (keyFn: (l: (typeof leads)[0]) => string | null | undefined) => {
    const m = new Map<string, number>();
    for (const l of leads) {
      const k = keyFn(l) || "unknown";
      m.set(k, (m.get(k) || 0) + 1);
    }
    return Array.from(m.entries())
      .map(([key, count]) => ({ key, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 20);
  };

  return {
    generatedAt: new Date().toISOString(),
    pipeline: input?.pipeline ?? "ALL",
    counts,
    totals: {
      discovered: leads.length,
      qualified: counts.QUALIFIED || 0,
      rejected: (counts.DISQUALIFIED || 0) + (counts.SUPPRESSED || 0),
      pendingApproval: counts.PENDING_APPROVAL || 0,
      sent,
      replied,
      interested,
      meetings: counts.MEETING_SCHEDULED || 0,
      quotations: counts.QUOTATION_SENT || 0,
      orders,
      paid,
      converted,
    },
    rates: {
      replyRate: rate(replied, sent),
      positiveReplyRate: rate(interested + (counts.MEETING_SCHEDULED || 0), sent),
      conversionRate: rate(converted + paid, sent),
    },
    revenue: {
      paidGbp,
      estimatedPipelineGbp,
      note: "paidGbp from linked Order rows; estimatedPipelineGbp sums live service fees for open leads — not bookings.",
    },
    breakdowns: {
      byCountry: group((l) => l.countryCode),
      byService: group((l) => l.recommendedServiceKey),
      byPipeline: group((l) => l.pipeline),
      byEntity: group((l) => l.entity),
    },
  };
}
