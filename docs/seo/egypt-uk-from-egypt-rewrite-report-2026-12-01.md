# Internal report — `/egypt` UK-from-Egypt commercial rewrite (2026-12-01)

Never publish this file on the customer site.

## Modified files

- `src/lib/egypt-uk-formation.ts` — AR/EN commercial content foundation
- `src/components/marketing/egypt-uk-formation-page.tsx` — landing UI (hero, packages, FAQ, CTAs)
- `src/app/(marketing)/[slug]/page.tsx` — route `/egypt` to dedicated page + SEO metadata
- `src/lib/countries.ts` — Egypt title/H1/lead/price/meta seeds
- `src/lib/country-priority-copy.ts` — Egypt priority copy/FAQs cleaned of operational phrasing
- `docs/seo/egypt-uk-from-egypt-rewrite-report-2026-12-01.md` — this report

## Removed operational / editorial content

- “لمن هذه الصفحة؟” and similar meta framing
- “هذه الصفحة تشرح ما يخص مصر”
- “هذه أمثلة للتوضيح وليست قصص عملاء”
- “الترتيب ثابت” / payment-sequence coaching
- Repeated WhatsApp-before-pay / “نحن لا نقدم الطلب إلا بعد الدفع” style ops copy
- Generic RemoteUkFormationProse “نظرة عملية” block for `/egypt` (bypassed via dedicated page)

## New commercial content

- Egypt-specific UK Ltd hero from £550 eligible base total
- Package cards (Starter / Founder / Business / Premium) with CH £100 noted separately
- Ecommerce, freelancer, tech, Stripe (no guarantees), WorldFirst, eligibility, docs, IDV, process, timing, documents, address, tax, aftercare, legalisation, UK vs Egyptian company compare (links to `/egypt-company-formation`)
- FAQ set aligned to the brief
- Country procedure picker preserved
- WhatsApp + `/order` + `/packages` CTAs preserved

## SEO / GEO

- AR title: تأسيس شركة بريطانية من مصر عن بعد | ETEFORM
- EN title: UK Company Formation from Egypt | ETEFORM
- One H1 per locale; canonical `/egypt` and `/en/egypt` unchanged
- JSON-LD: WebPage, BreadcrumbList, Service, OfferCatalog, FAQPage
- Intent split preserved vs `/egypt-company-formation` (Egyptian entity) and homepage (broad UK formation)
- Official source links (Companies House, fees, IDV, CH company record, UK–Egypt tax treaties, legalisation)

## Pricing consistency

- Displayed package fees: £450 / £595 / £850 / £1,600
- Government fee: £100 separate
- Eligible base totals: £550 / £695 / £950 / £1,700
- Extra IDV: £30 chip / £120 non-chip
- Checkout / package IDs / wizard untouched; package CTAs use `/order?package=…` and `/packages`

## Regulatory notes

- Company registered since 2015 (09613257) — not claimed as “ACSP since 2015”
- No Egyptian office / law-firm claims
- No Stripe / WorldFirst / bank approval guarantees
- Same-day path described without inventing an extra £156 government fee on top of £100

## Functional protections

- Homepage company-name search not modified
- Multi-step registration / checkout / payment not modified
- Country picker retained on `/egypt`
- Domestic Egypt formation page `/egypt-company-formation` unchanged by this rewrite

## Tests

- Deploy + live HTML checks for H1, packages, forbidden phrases, form/CTAs
- Confirm `/egypt-company-formation` still domestic
- Confirm homepage search box untouched

## Remaining issues

- `leadWithCountry()` still rewrites some priority title shapes; dedicated page supplies the customer H1
- Seed package marketing copy elsewhere may still use outdated “guaranteed bank” language (out of scope)
- Supporting article roadmap from the brief not built in this pass (audit before creating new URLs)
