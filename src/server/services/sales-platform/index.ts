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
// leads.ts imports Prisma — import from "./leads" directly, not this barrel,
// so dry-run scripts and unit tests stay DB-free.
