# Phase 1 — Stop internal cannibalisation (2026-12-07)

**America/Los_Angeles:** 2026-12-06 evening / 2026-12-07 deploy  
**Rule:** one money page per intent, per language. Arabic = root path; English = `/en/...`. Canonical = self locale; hreflang reciprocal AR↔EN; `x-default` = Arabic (Arabic-first).

## Keepers (do not 301)

| Intent | AR owner | EN twin |
|--------|----------|---------|
| Bare head formation | `/` | `/en` |
| Packages / pricing compare | `/packages` | `/en/packages` |
| Process / Companies House | `/uk-company-formation` | `/en/uk-company-formation` |
| Cost | `/uk-company-formation-cost` | `/en/uk-company-formation-cost` |
| Pan-Arab / non-resident | `/uk-ltd-for-arabs` | `/en/uk-ltd-for-arabs` |
| Geo (EG/SA/UAE/…) | `/egypt` etc. | `/en/egypt` etc. |
| Company types | `/company-types` | `/en/company-types` |
| Ready-made | `/ready-made-companies` | `/en/ready-made-companies` |
| Business banking (WorldFirst) | `/business-banking` | `/en/business-banking` |
| UK vs Dubai compare | `/uk-vs-dubai` | `/en/uk-vs-dubai` |

## 301 sources (same PR removes from sitemaps)

| Source | → Keeper |
|--------|----------|
| `/compare-packages` (+ EN) | `/packages` |
| `/service/formation`, `/service/formation-ltd` (+ EN) | `/packages` |
| `/store/uk-company-formation` (+ EN) | `/packages` |
| `/uk-banking` (+ EN) | `/business-banking` |
| `/guide/types-of-uk-companies-ltd-llp-plc`, `uk-company-types-arabs-2026`, LLP twins | `/company-types` |
| `/guide/buy-ready-uk-company-arabs-2026` | `/ready-made-companies` |
| `/guide/benefits-uk-company-formation-arabs-2026`, holding-arabs guides | `/uk-ltd-for-arabs` |
| `/guide/uk-company-registration-checklist-arabs-2026`, `15-common-mistakes…` | `/uk-company-formation` |

## Sitemap hygiene (same change)

Dropped from `pages.xml` core list: `/compare-packages`, `/uk-banking`, `/order`, `/activities` (activities already robots-Disallow).  
Added keepers if missing: `/ready-made-companies`, `/uk-vs-dubai`.  
`/service/formation` excluded via catalog redirect policy.

## Acceptance

```bash
# 301 sources
for u in /compare-packages /uk-banking /service/formation /store/uk-company-formation \
  /guide/types-of-uk-companies-ltd-llp-plc /guide/buy-ready-uk-company-arabs-2026; do
  curl -sI "https://eteform.com$u" | awk 'BEGIN{IGNORECASE=1} /^HTTP|^location:/{print}'
done

# Keepers: self-canonical + reciprocal hreflang + x-default AR
curl -sL https://eteform.com/packages | rg -o 'rel="canonical"[^>]+|hreflang="[^"]+" href="[^"]+"'

# Sitemap must not list redirected URLs
curl -s https://eteform.com/sitemaps/pages.xml | rg 'compare-packages|/uk-banking|/order|/activities' || echo 'pages: clean'
curl -s https://eteform.com/sitemaps/catalog.xml | rg '/service/formation<' || echo 'catalog: clean'
```

## Notes

- Money-page AR↔EN pairing was already healthy before Phase 1; the “~78 duplicate slugs” in `pages.xml` are intentional bilingual pairs, not collisions.
- `/order` stays 200 (checkout UX) but leaves the sitemap.
- `/activities` stays 200 for UX; robots Disallow + removed from sitemap.
- Do not start Phase 2 content until Phase 1 acceptance passes.
