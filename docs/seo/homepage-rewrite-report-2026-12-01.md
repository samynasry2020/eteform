# Homepage commercial rewrite — internal report (2026-12-01)

**URL:** `/` and `/en`  
**Branch:** `cursor/homepage-commercial-rewrite-e18f`

## Modified files

- `src/lib/home-final-copy.ts` — full AR/EN marketing rewrite (metadata, hero, packages narrative, DIY, trust, IDV, why UK, steps, FAQs, final CTA)
- `src/app/(marketing)/page.tsx` — section order/content (Ltd explainer, cost teaser, why ETEFORM); hero CTAs add packages link
- `docs/seo/homepage-rewrite-report-2026-12-01.md` — this report

## Protected components (unchanged)

- `src/components/marketing/company-name-search.tsx` — SHA256 unchanged
- `src/components/formation/formation-wizard.tsx` — SHA256 unchanged
- Search mount in homepage remains: `<div className="eteform-hero-search fade-up-delay"><CompanyNameSearch variant="hero" /></div>`
- Locked search copy strings in `home-final-copy` (searchKicker/Label/Hint/Cta/Note) preserved byte-for-byte
- `HomeFromCountry` country/nationality selector retained

## SEO / GEO

- Homepage keeps primary commercial UK formation intent
- AR title/H1: remote + foreigners / from anywhere
- EN title/H1: international entrepreneurs / from anywhere
- Removed “ACSP since 2015” (incorporation year ≠ ACSP registration date); company since 2015 + ACSP stated separately
- FAQPage continues from homepage FAQs; Service JSON-LD from country sections unchanged wiring

## Pricing reconciliation

Live catalogue unchanged: Starter £450, Founder £595, Business £850, Premium £1,600; CH £100 separate; eligible base totals £550 / £695 / £950 / £1,700 shown in package narrative.

## Tests

- `home-intent.test.ts` + `intent-separation.test.ts` pass
- Protected file hashes verified before deploy
