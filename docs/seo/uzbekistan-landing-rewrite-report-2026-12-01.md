# Uzbekistan landing rewrite — implementation report (internal)

**Date:** 2026-12-01 (America/Los_Angeles)  
**Route:** `/uzbekistan-company-formation` (+ `/en/uzbekistan-company-formation`)  
**Scope:** Full public content rewrite; remove internal ops language; SEO/GEO/AEO; simplified lead form; analytics.

## Modified files

- `src/lib/uzbekistan-company-formation.ts` — full AR/EN commercial content (19 sections)
- `src/components/marketing/uzbekistan-company-formation-page.tsx` — rebuilt sections, breadcrumbs, sticky CTA, tracking
- `src/components/marketing/uzbekistan-inquiry-form.tsx` — short conversion form + analytics
- `src/lib/validation/uzbekistan-inquiry.ts` — simplified schema + service options
- `src/app/api/uzbekistan-inquiry/route.ts` — CRM/email payload for new fields
- `src/styles/pages/uzbekistan-company-formation.css` — highlights, pathways, sticky bar, steps-6
- `src/app/(marketing)/uzbekistan-company-formation/page.tsx` — metadata (unchanged path)
- `docs/seo/uzbekistan-content-cluster-roadmap.md` — supporting article roadmap
- Nav / sitemap / middleware / footer links (already live from prior PR)

## Routes

- Preserved indexed URL: `/uzbekistan-company-formation`
- English: `/en/uzbekistan-company-formation`
- No URL change → no 301 required

## Content sections implemented

01 Hero · 02 Intro · 03 Benefits · 04 IT Park · 05 IT Visa · 06 Pathways · 07 Activities · 08 Services · 09 Process · 10 Documents · 11 Taxation · 12 Family · 13 Packages (quote CTAs, no prices) · 14 Cost · 15 Why ETEFORM · 16 FAQ · 17 Final CTA · 18 Lead form · 19 Sources + legal notice

## SEO / GEO / AEO

- Primary AR keyword in title/H1; natural secondary coverage in body/FAQ
- Direct-answer block under IT Visa H2
- Official source links; last-reviewed date `2026-12-01`
- FAQPage + Service + BreadcrumbList JSON-LD (Organization/WebSite in root layout)
- Canonical + hreflang via `pageSocialMeta` / `localeAlternates`
- Crawlable HTML; no prices/ratings in schema

## Form & analytics

Events: `uzbekistan_page_view`, `uzbekistan_consultation_click`, `uzbekistan_whatsapp_click`, `uzbekistan_quote_request`, `uzbekistan_form_start` (once), `uzbekistan_form_submit`  
No PII sent to analytics. Honeypot + rate limit retained. CRM tag from service interest.

## Navigation

Uzbekistan remains under Company Formation / تأسيس الشركات dropdown (AR/EN). Breadcrumbs: Home → Formation → Uzbekistan.

## Unverified / conservative facts

- Exact corporate tax rates and post–1 Apr 2026 incentive numbers: not published as fixed %; copy uses qualified incentive language pending ongoing official confirmation.
- No claim of IT Park authorized partnership or government affiliation.
- No package prices displayed until commercially confirmed.
- Export incentive horizon (commonly cited to 2040 for some IT Park tracks) not advertised as a blanket 0% tax for all companies.

## Other country pages

Scan for public internal-ops phrases (`باقات قيد الإعداد`, `Proposed services`, etc.): none found in marketing `src/lib` content. Admin-only strings left untouched.
