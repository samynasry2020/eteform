# ETEFORM Sales Platform — Gap Analysis

Audit date: 2026-11-30 (America/Los_Angeles). Scope: upgrade existing sales tooling without touching marketing frontend pages/content/slugs.

## Already implemented (reuse)

| Area | Location | Notes |
|------|----------|--------|
| Prospect discovery (CSV/manual/Places) | `src/server/services/prospects/*` | Verticals: LAW/TRAVEL/ACCOUNTING/MEDICAL/PHARMACY |
| Website crawl + email extract + MX | `email-extract.ts`, `email-validate.ts`, `crawler/` | Operational |
| Suppressions (shared) | `suppressions.ts` + `ProspectSuppression` | Operational |
| Campaigns + preview + confirm + worker | `campaigns.ts`, admin `/admin/prospects/*` | Human confirm before live send |
| Package map from live Activity | `package-map.ts` | Prices from DB at send time |
| Unsubscribe + Resend webhooks | API routes | Operational |
| Idempotent recipient keys | Prisma unique + worker | Operational |
| Local Postfix lead script | `scripts/send-lead-outreach-local.mts` | Loads gitignored JSON; CC start@ |
| Cursor BD rules | `.cursor/rules/eteform-*-*.mdc` | Documentation / agent behaviour only |
| UK site identity | `packages/shared/src/site.ts` | legalName, CH, address, VAT |
| UAE office display | `siteOffices` + eteform.ae | Separate site; do not mix credentials |

## Documented / partial only

| Area | Gap |
|------|-----|
| LinkedIn/Needle intent pipeline | Rules + Needle drafts exist; not persisted as first-class CRM leads in DB |
| Partner vs direct pipelines | Prospects module is **direct purchase** only (partners cancelled in IMPLEMENTATION.md); partner outreach was ad-hoc |
| Buying-intent scoring | Agent rules only; no DB fields / engine wired to campaigns |
| Deterministic email QC for freeform BD copy | Template campaigns exist; freeform LinkedIn/email QC was missing |
| Central commercial knowledge base | Prices live in Package/Activity; no single sales-platform retrieve API |
| UK vs UAE legal identity guardrails | Easy to mix in freeform copy; no automated identity check |
| Reply classification → order | Manual via start@; no automated reply pipeline |
| Sales dashboard (reply→revenue) | Admin prospects exists; not full funnel metrics |
| DMARC/DKIM path proof for Postfix | DNS present; Postfix loopback send path needs ongoing monitoring — no auto DNS changes |

## P0 status (see IMPLEMENTATION-STATUS.md)

1. ~~Sales identities module~~ → `sales-platform/identities.ts`  
2. ~~Sales knowledge base reader~~ → `knowledge-base.ts` (static; live Package merge = P1)  
3. ~~Pipeline enum + qualification scoring~~ → `pipelines.ts`, `qualification.ts`, `leads.ts`  
4. ~~Deterministic outbound email QC~~ → `email-qc.ts`  
5. ~~Wire local outreach through suppressions + QC~~ → `scripts/send-lead-outreach-local.mts`  
6. ~~Additive `SalesLead` tables~~ → Prisma migration `20261130110000_sales_platform_leads`  
7. ~~Unit tests~~ → 13 passing under `sales-platform/*.test.ts`  

### P1 — next (admin APIs / worker hooks)

8. Approval queue API for freeform BD drafts  
9. Follow-up scheduler tied to SalesLead statuses  
10. Funnel metrics endpoint (no marketing page changes)  
11. Live Package/Activity merge into knowledge base  

### P2 — later (needs product/ops approval)

12. Reply mailbox classifier  
13. Continuous improvement / experiments  
14. DMARC tighten + Postfix DKIM alignment (ops approval)  
15. Partner pipeline full campaign UI  

## Constraints honored

- Do **not** change marketing frontend pages, content, or URL names.  
- Do **not** remove or break existing `/admin/prospects` flows.  
- Do **not** send live prospect email during development (dry-run / QC only).  
- Do **not** modify production DNS without explicit approval.  
