# Prisma models added for sales-platform

Applied on production DB via `prisma/migrations/20261130110000_sales_platform_leads/migration.sql`.

These enums/models were appended to the server’s `prisma/schema.prisma` (additive; does not alter `Prospect*`).

- `SalesPipeline` — `DIRECT_CUSTOMER` | `BUSINESS_PARTNER`
- `SalesEntity` — `UK` | `UAE`
- `SalesLeadStatus` — full funnel statuses from `DISCOVERED` … `BOUNCED`
- `SalesLead` — intent BD lead record (dedupe via `idempotencyKey`)
- `SalesLeadActivity` — activity history
- `SalesOutreachDraft` — draft + QC + approval + send timestamps

See `IMPLEMENTATION-STATUS.md` for what is wired in application code.
