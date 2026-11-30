import { KEYWORD_URL_MAP } from "@/lib/seo-keyword-url-map";
import { prisma } from "@/server/db/prisma";
import { auditPath } from "./audit";

/**
 * Content Optimization Studio — proposals are drafts requiring human validation.
 * Never invents CH fees, HMRC rules, bank eligibility, or reviews.
 */

export type ContentProposal = {
  path: string;
  primaryKeyword: string | null;
  secondaryKeywords: string[];
  titleProposal: string;
  metaProposal: string;
  h1Proposal: string;
  faqIdeas: Array<{ q: string; aHint: string }>;
  internalLinkIdeas: string[];
  caveats: string[];
  current: {
    title: string | null;
    meta: string | null;
    h1: string | null;
    score: number | null;
  };
};

export async function buildContentProposal(pathName: string): Promise<ContentProposal> {
  const cluster = KEYWORD_URL_MAP.find((c) => c.ownerPath === pathName);
  const related = KEYWORD_URL_MAP.filter(
    (c) => c.supportingPaths.includes(pathName) || c.ownerPath === pathName,
  );
  const audit = await auditPath(pathName);

  const primary = cluster?.primaryQuery ?? null;
  const locale = cluster?.locale ?? (pathName.startsWith("/en") ? "en" : "ar");

  const titleProposal =
    locale === "ar" && primary
      ? `${primary} | Eteform — وكيل ACSP منذ 2015`
      : primary
        ? `${primary} | Eteform ACSP since 2015`
        : locale === "ar"
          ? "تسجيل شركة Ltd | Eteform"
          : "UK Company Formation | Eteform";

  const metaProposal =
    locale === "ar"
      ? "قدّم طلب تسجيل شركة Ltd عبر وكيل ACSP مسجّل. رسوم Companies House منفصلة عن رسوم الخدمة. بدون وعود بنكية أو تأشيرة."
      : "Form a UK limited company via a registered ACSP. Companies House fees are separate from the service fee. No bank or visa guarantees.";

  const h1Proposal = primary ?? (audit.h1 || pathName);

  return {
    path: pathName,
    primaryKeyword: primary,
    secondaryKeywords: related
      .map((r) => r.primaryQuery)
      .filter((q) => q !== primary)
      .slice(0, 6),
    titleProposal,
    metaProposal,
    h1Proposal,
    faqIdeas: [
      {
        q:
          locale === "ar"
            ? "هل رسوم Companies House ضمن سعر الخدمة؟"
            : "Are Companies House fees included in the service price?",
        aHint:
          "Always state CH fee separately (£100 for incorporation when applicable). Do not invent other fee figures.",
      },
      {
        q:
          locale === "ar"
            ? "هل تضمنون فتح حساب بنكي أو Stripe؟"
            : "Do you guarantee a bank account or Stripe?",
        aHint:
          "Never guarantee. Decision rests with the financial institution when requirements are met.",
      },
    ],
    internalLinkIdeas: [
      ...(cluster?.supportingPaths ?? []),
      "/packages",
      "/uk-company-formation-cost",
      "/acsp",
    ].filter((p, i, arr) => arr.indexOf(p) === i && p !== pathName),
    caveats: [
      "AI draft only — human must validate legal/fee facts before publish.",
      "Do not invent Companies House fees, HMRC rules, bank eligibility, or customer reviews.",
      "Preserve Arabic RTL quality; EN titles must not be literal AR translations.",
    ],
    current: {
      title: audit.title,
      meta: audit.metaDescription,
      h1: audit.h1,
      score: audit.score,
    },
  };
}

export async function saveContentProposalAsTask(
  pathName: string,
  actor: string,
  proposal: ContentProposal,
) {
  const task = await prisma.seoGrowthTask.create({
    data: {
      type: "CONTENT",
      title: `Content draft: ${pathName}`,
      affectedUrl: pathName,
      priority: "P2",
      risk: "MEDIUM",
      proposedChange: JSON.stringify(proposal, null, 2),
      status: "AWAITING_APPROVAL",
      evidenceJson: {
        primaryKeyword: proposal.primaryKeyword,
        caveats: proposal.caveats,
      },
      beforeMetrics: {
        title: proposal.current.title,
        meta: proposal.current.meta,
        h1: proposal.current.h1,
        score: proposal.current.score,
        capturedAt: new Date().toISOString(),
      },
    },
  });
  await prisma.seoGrowthChangeLog.create({
    data: {
      taskId: task.id,
      actor,
      action: "CONTENT_PROPOSAL_CREATED",
      affectedUrl: pathName,
      afterJson: {
        titleProposal: proposal.titleProposal,
        metaProposal: proposal.metaProposal,
      },
      note: "Draft requires factual validation before implementation.",
    },
  });
  return task;
}
