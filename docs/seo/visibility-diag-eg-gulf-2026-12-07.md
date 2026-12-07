# Visibility diagnosis + Egypt/Gulf commercial campaign

**Date (America/Los_Angeles):** 2026-12-06  
**Sources:** GSC `sc-domain:eteform.com` (through 2026-12-04), GA4 `properties/359836966`, URL Inspection, live titles, prior beat-exporya week 11.

## 1) Diagnosis — why average position fell ~19 → ~52

### Not a money-page indexing outage
URL Inspection (2026-12-06/07): `/`, `/egypt`, `/packages`, `/saudi`, `/uk-ltd-for-arabs` are **Submitted and indexed**, robots allowed, fetch OK.  
GSC sitemap “indexed: 0” counters are a known incomplete report — do not treat as deindex.

### Real causes (ranked)

1. **Head-term cannibalization** on «تاسيس شركة بريطانية / شركه بريطانيه»  
   Impressions split across `/guide`, `/saudi`, `/egypt`, `/kuwait`, `/oman`, `/uk-company-formation*`, while `/` only got a handful at ~pos 71.  
   Country titles already use `من …:` but Google still attributes the **bare** query to many URLs → average position collapses as deep URLs gain impressions at 70–100.

2. **Homepage SERP string mismatch**  
   Live title used «تأسيس شركة **في** بريطانيا» while the volume query spelling is «تأسيس شركة **بريطانية**». Exporya owns the commercial head URL; we under-matched the query form.

3. **Competitor ownership (Exporya)**  
   Single money URL + Arabic distribution still owns EG/SA head SERP (see `docs/seo/beat-exporya-week11/…`). Indexing API quota is not the gap.

4. **Empty activities sitemap error**  
   Policy intentionally omits `/activity/*` from sitemaps (`shouldIncludeActivityTemplatesInSitemap = false`), but `activities.xml` still shipped as empty `<urlset>` → GSC sitemap **errors: 1**. Fixed: omit empty segments from index, 404 empty child, drop from robots/submit lists.

5. **Brand-only clicks**  
   Almost all GSC clicks in EG+Gulf are the query `eteform`. Commercial Arabic head terms: impressions yes, **0 clicks**.

### Period metrics (GSC, property-level)

| Window | Clicks | Impressions | Avg position |
|--------|-------:|------------:|-------------:|
| 2026-09-07 → 10-06 | 16 | 288 | 18.9 |
| 2026-10-07 → 11-03 | 15 | 211 | 21.5 |
| 2026-11-07 → 12-04 | 12 | 401 | 51.6 |

GA4 Organic Search sessions: 53 → 50 over the same 28-day windows (flat).

## 2) Commercial keyword campaign (Egypt + Gulf)

### URL ownership map (do not break)

| Intent | Owner URL | Must not steal |
|--------|-----------|----------------|
| Bare head «تأسيس شركة بريطانية / في بريطانيا» | `/` | `/guide`, country pages, activities |
| Process / Companies House steps | `/uk-company-formation` | `/` |
| Non-resident / pan-Arab | `/uk-ltd-for-arabs` | `/` |
| Cost | `/uk-company-formation-cost` + `/packages` | bare head |
| Egypt modifiers («من مصر», Stripe من مصر, محافظات) | `/egypt` | bare head in title lead |
| Saudi | `/saudi` | bare head |
| UAE / Dubai | `/uae` | bare head |
| Kuwait / Qatar / Bahrain / Oman | matching country slug | bare head |

### Priority keyword clusters (Arabic commercial)

**Tier A — head (owner `/`)**  
- تأسيس شركة بريطانية  
- تأسيس شركة في بريطانيا  
- تاسيس شركة بريطانية / تاسيس شركه بريطانيه (spelling variants Google already shows)

**Tier B — geo money (country pages)**  
- تأسيس شركة بريطانية من مصر / من السعودية / من الإمارات / من دبي / من الكويت / من قطر / من البحرين / من عُمان  
- فتح شركة في بريطانيا من [بلد]  
- شركة بريطانية للمصريين / للسعوديين / للمقيمين في دبي  

**Tier C — commercial modifiers (attach to `/` FAQ + country FAQ, not new thin URLs)**  
- تكلفة تأسيس شركة بريطانية  
- تأسيس شركة بريطانية دون سفر  
- تأسيس شركة بريطانية لغير المقيمين  
- شركة بريطانية و Stripe / Shopify / أمازون (country-qualified)

### 30-day execution checklist

1. **Shipped this PR:** homepage title/H1 → «تأسيس شركة بريطانية…»; empty activities sitemap removed from discovery.  
2. After deploy: GSC **Request indexing** on `/`, `/packages`, `/egypt`, `/saudi`, `/uae` only.  
3. Weekly SERP check (EG + SA) for Tier A vs Exporya; log position.  
4. Internal links: country pages already link home as commercial owner — keep; do not let `/guide` hub or posts reclaim bare head in `<title>`.  
5. Distribution (highest leverage vs Exporya): Arabic YouTube/shorts pointing **one** primary URL per video (`/` or country).  
6. Do **not** burn Indexing API on `/activity/*` before money + country hubs.

### Success criteria (90 days)

- Tier A: `/` appears in GSC for the query with position trending toward top 20 (then top 10).  
- Cannibalization: share of Tier A impressions on non-`/` URLs falls.  
- EG+SA organic sessions (GA4) rising vs Dec 2026 baseline (~50 / 28d).  
- Country pages: clicks on geo-qualified queries (not bare head).
