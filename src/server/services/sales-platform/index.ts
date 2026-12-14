/**
 * ETEFORM Sales Platform — additive layer over existing prospects/*.
 * Does not replace vertical ProspectCampaign flows.
 */

export * from "./identities";
export * from "./knowledge-base";
export * from "./pipelines";
export * from "./qualification";
export * from "./email-qc";
export * from "./copywriter";
export * from "./config";
export * from "./business-days";
export * from "./reply-classifier";
export * from "./dns-audit";
// Prisma-backed modules — import directly to keep this barrel DB-free for scripts/tests:
// ./leads ./approval ./follow-ups ./inbound ./metrics ./knowledge-base-live ./access
