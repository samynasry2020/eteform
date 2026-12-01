# Homepage commercial rewrite — internal report (2026-12-01)

**URL:** `/` and `/en`  
**Branch:** `cursor/homepage-commercial-rewrite-e18f`

## Modified files

- `src/lib/home-final-copy.ts` — AR/EN marketing copy (search* strings frozen)
- `src/app/(marketing)/page.tsx` — section structure, CTAs, Ltd body checklist class
- `docs/seo/homepage-rewrite-report-2026-12-01.md` — this report

## Follow-up fix (2026-12-01)

Ltd facts checklist used `eteform-hero-checks` (white text for the photo hero) on a light body section. Switched to `eteform-body-checks` with dark ink + green marks. Live via `safe-deploy.sh`.

## Protected

- `company-name-search.tsx` / `formation-wizard.tsx` untouched
- Search mount, placeholders, and locked `search*` copy strings unchanged

## Deploy

Live. Verified AR Ltd list uses `eteform-body-checks` and CSS sets dark text.
