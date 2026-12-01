# UK company formation landing rewrite — implementation report (internal)

**Date:** 2026-12-01 (America/Los_Angeles)  
**URL:** `/uk-company-formation` (preserved)  
**Branch:** `cursor/uk-formation-commercial-rewrite-e18f`

## Modified / added files

- `src/lib/uk-company-formation-landing.ts` — full AR/EN commercial content
- `src/components/marketing/uk-company-formation-page.tsx` — commercial layout (23 section architecture, visually grouped)
- `src/components/marketing/uk-formation-reviews.tsx` — unique Google reviews (no marquee HTML duplication)
- `src/app/(marketing)/uk-company-formation/page.tsx` — metadata + live package catalogue
- `src/styles/pages/uk-company-formation.css` — commercial UI extensions + sticky CTA
- `src/lib/sitemap-build.ts` — lastmod `2026-12-01`
- `docs/seo/uk-company-formation-rewrite-report-2026-12-01.md` — this report

Legacy unused layout (`uk-company-formation-layout.tsx`) and `formation-final-content.ts` left in repo but no longer rendered by the route.

## Content / SEO

- Primary intent: **non-resident / foreign founder** commercial formation (not bare homepage head term).
- AR H1 / title target «لغير المقيمين / للأجانب»; EN «for Non-Residents».
- Process, cost, IDV, compliance kept with natural links to `/packages`, `/uk-company-formation-cost`, `/verify-identity`, country GEO pages, activity pages.
- Direct-answer panels (legal facts, pricing, timing).
- FAQPage + Service + Breadcrumb JSON-LD; Organization/WebSite remain in root layout.
- Last reviewed: `2026-12-01`.

## Pricing reconciliation (live catalogue)

| Tier | Live package page |
|---|---|
| Starter | £450 |
| Founder | £595 |
| Business | £850 |
| Premium | £1,600 |

Mandatory CH fee £100 shown separately. Starter eligible total highlighted as **£550** (package + CH + included chip-passport IDV for one director).  
Package cards are populated from `getPackages()` — not hardcoded duplicate price tables.

Note: `pricing.ts` V1 map still lists Founder at £650 historically; marketing uses live catalogue (£595).

## Verified credentials shown

- Companies House 09613257 (since 2015)
- ACSP registered (site schema + public copy)
- HMRC AML supervision XTML00000224050

## Unverified / conservative

- Same-day availability presented as eligible-path option; details/pricing linked to `/service/same-day` (official CH same-day fee £156 total path as already documented on that service page).
- No bank/Stripe/visa guarantees.
- Confirmation statement electronic fee stated as £50 per current public GOV.UK fee tables — re-check if fees change.
- Google Maps review CTA uses a search query if a dedicated place URL is not injected by the reviews service.

## Tests / live verification (2026-12-01, America/Los_Angeles)

- `bash scripts/safe-deploy.sh` — succeeded (Next build + PM2 restart + CF purge)
- Live AR `https://eteform.com/uk-company-formation` → HTTP 200
  - Title: «تأسيس شركة في بريطانيا لغير المقيمين من £450 | ETEFORM»
  - H1: «تأسيس شركة في بريطانيا للأجانب وغير المقيمين»
  - Sticky CTA (`ukf-sticky-cta`), packages (£450 / £595 / £850 / £1,600), £550 starter total
  - JSON-LD: Organization + BreadcrumbList + Service + FAQPage (Question nodes present)
  - CTAs: `/order`, `/packages`, `/uk-company-formation-cost`, `/verify-identity`, WhatsApp
- Live EN `https://eteform.com/en/uk-company-formation` → HTTP 200
  - Title: «UK Company Formation for Non-Residents | ETEFORM»
  - H1: «UK Company Formation for Non-Residents»
  - Same commercial structure / ACSP + XTML00000224050
