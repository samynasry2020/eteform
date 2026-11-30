# Sales Platform — Implementation Status

Updated: 2026-11-30 (America/Los_Angeles)

## Implemented in this upgrade (P0)

| Requirement | Status | Location |
|-------------|--------|----------|
| Repo audit + gap analysis | Done | `docs/sales-platform/GAP-ANALYSIS.md` |
| UK / UAE identity separation | Done | `src/server/services/sales-platform/identities.ts` |
| Central sales knowledge base | Done (static approved facts; Package live merge = P1) | `knowledge-base.ts` |
| DIRECT vs PARTNER pipelines | Done (logic + separation asserts) | `pipelines.ts` |
| Qualification + intent scoring | Done | `qualification.ts` |
| Service matching (formation vs RO/CS01/CT/UAE) | Done | `matchPrimaryService` |
| Copy assembler (EN/AR scaffolds) | Done | `copywriter.ts` |
| Deterministic email QC + send gate | Done | `email-qc.ts` |
| Emergency pause + send caps config | Done | `config.ts` |
| Local outreach: QC + suppressions + no default live | Done | `scripts/send-lead-outreach-local.mts` |
| Additive CRM tables (SalesLead*) | Done (schema + migration) | `prisma/schema.prisma`, migration `20261130110000_sales_platform_leads` |
| Lead upsert + idempotency | Done | `leads.ts` |
| Unit tests | Done (13) | `src/server/services/sales-platform/*.test.ts` |

## Explicitly unchanged

- Marketing frontend pages, content, and URL/slugs
- Existing `Prospect*` vertical campaign system (still the production sender for LAW/TRAVEL/…)
- Production DNS / Postfix / Zoho configuration

## Deferred (P1 / P2)

| Item | Why deferred |
|------|----------------|
| Admin approval queue UI/API for freeform BD | Needs admin route design; existing `/admin/prospects` remains |
| Live Package DB merge into KB | Requires Prisma Package query wiring in API context |
| Follow-up scheduler (4–5 / +7 business days) | Depends on approval queue + status worker |
| Reply mailbox classifier | Needs mailbox IMAP/API access design + ops approval |
| Funnel dashboard (reply→revenue CAC) | Admin metrics API not started |
| Partner campaign UI | Logic ready; UI not built |
| DMARC/DKIM path hardening | Ops approval required — audit only |

## How to test (no live prospect sends)

```bash
node --import tsx --test src/server/services/sales-platform/*.test.ts
npx tsx scripts/send-lead-outreach-local.mts --dry-run --no-db
```

Live send remains blocked unless `--i-approve-live` is passed **and** QC + suppressions pass **and** `SALES_PLATFORM_EMERGENCY_PAUSE` is unset.
