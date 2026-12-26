# Egypt company formation — full commercial rewrite (internal)

**URL:** `/egypt-company-formation`  
**Branch:** `cursor/egypt-formation-commercial-rewrite-e18f`  
**Reviewed:** 2026-12-01

## Modified files
- `src/lib/egypt-company-formation.ts` — full AR/EN commercial content
- `src/components/marketing/egypt-company-formation-page.tsx` — section layout
- `src/styles/pages/egypt-company-formation.css` — presentation
- `src/components/marketing/egypt-inquiry-form.tsx` — quotation form
- `src/lib/validation/egypt-inquiry.ts` — schema
- `src/app/api/egypt-inquiry/route.ts` — lead + email

## Removed / replaced
- Operational “confirm WhatsApp before government fees” framing as primary narrative
- Thin checklist-only landing replaced with full commercial service page

## SEO
- AR title: تأسيس شركة في مصر للمصريين والأجانب | ETEFORM
- EN title: Company Formation in Egypt for Foreign Investors | ETEFORM
- Intent owned: Egyptian GAFI formation (not UK Ltd from Egypt → `/egypt`)

## GEO
- Entities: ETEFORM.COM LTD, GAFI, Egyptian Tax Authority, company types
- Direct FAQ answers for cost, capital, ownership, documents, online filing
- Official source links: gafi.gov.eg, portal.gafi.gov.eg, eta.gov.eg, digital.gov.eg

## Functional
- Homepage search untouched
- UK formation workflows untouched
- WhatsApp CTAs preserved
- New Egypt inquiry form posts to `/api/egypt-inquiry`

## Unconfirmed / careful claims
- No invented EGP fee tables
- No Egyptian law-firm or local office claim
- Bank account: no approval guarantee
- FZE legal name not asserted on-page beyond UK + UAE registered entities language
