import type { Metadata } from "next";
import { applyCrawl10Meta } from "@/lib/seo-crawl10-2026-11-19";

/**
 * Crawl #8 metadata (19 Nov 2026) — Content Writer bundle content-drafts/METADATA-BEFORE-AFTER.csv,
 * status=draft_ready_for_review rows only, minus /lang/*, /hi/* (GM native-language hold).
 * Exact wording; do not edit here. Each row applies ONLY when the page's current rendered
 * title/description still equals the reviewed OLD string (otherwise the live value is kept),
 * so a later price/content change can never be masked by a stale override.
 * <title>/meta description change; since the og/twitter deploy (GM approved 19 Nov 2026) the page's
 * existing openGraph/twitter title/description get the SAME new string, only for the field(s) whose
 * OLD guard matched. og:image, og:url, canonical, hreflang etc. are untouched; no object is created
 * when the page did not define one (inherited layout values stay as they are).
 */
type Pair = { old: string; new: string };
export type Crawl8Meta = { title?: Pair; description?: Pair };

export const CRAWL8_META_2026_11_19: Record<string, Crawl8Meta> = {
  "/": { description: { old: "تأسيس شركة في بريطانيا عن بعد من £450 مع إيتيفورم، مزوّد ACSP مسجّل منذ 2015. رسم Companies House £100 منفصل، وتحقق هوية مدير واحد مشمول. قارن الباقات أو ابدأ الطلب الآن.", new: "تأسيس شركة في بريطانيا عن بعد من £450 مع إيتيفورم، مزوّد ACSP مسجّل منذ 2015. رسم Companies House £100 منفصل، وتحقق هوية مدير واحد مشمول." } },
  "/activity/accounting-bookkeeping": { title: { old: "باقة مكتب محاسبة ومسك دفاتر بشركة بريطانية | £1100 شامل رسم السجل", new: "باقة شركة محاسبة ومسك دفاتر | £1100 شامل رسم السجل" } },
  "/activity/ad-media-buying": { title: { old: "باقة ميديا باينج وإعلانات Meta وGoogle بشركة بريطانية | £820 شامل رسم السجل", new: "باقة شركة إعلانات وميديا باينج | £820 شامل رسم السجل" } },
  "/activity/affiliate-marketing": { title: { old: "باقة شركة تسويق بالعمولة Affiliate في بريطانيا | £450 شامل رسم السجل", new: "باقة Ltd للتسويق بالعمولة | £450 شامل رسم السجل" } },
  "/activity/amazon-ecommerce": { title: { old: "باقة شركة أمازون FBA وبائعي Amazon في بريطانيا | £1250 شامل رسم السجل", new: "باقة Ltd لبائعي أمازون | £1250 شامل رسم السجل" } },
  "/activity/auto-parts-trading": { title: { old: "باقة تجارة قطع غيار سيارات بشركة بريطانية | £1058 شامل رسم السجل", new: "باقة شركة تجارة قطع غيار سيارات | £1058 شامل رسم السجل" } },
  "/activity/cosmetics-white-label": { title: { old: "باقة تصنيع تجميل وايت ليبل بشركة بريطانية | £2500 شامل رسم السجل", new: "باقة شركة تصنيع مستحضرات تجميل | £2500 شامل رسم السجل" } },
  "/activity/cybersecurity-consulting": { title: { old: "باقة استشارات أمن سيبراني بشركة بريطانية | £831 شامل رسم السجل", new: "باقة شركة استشارات أمن سيبراني | £831 شامل رسم السجل" } },
  "/activity/design-creative": { title: { old: "باقة شركة تصميم واستوديو إبداعي في بريطانيا | £500 شامل رسم السجل", new: "باقة شركة تصميم واستوديو إبداعي | £500 شامل رسم السجل" } },
  "/activity/events-management": { title: { old: "باقة شركة تنظيم فعاليات ومؤتمرات في بريطانيا | £800 شامل رسم السجل", new: "باقة شركة تنظيم فعاليات ومؤتمرات | £800 شامل رسم السجل" } },
  "/activity/food-restaurants": { title: { old: "باقة شركة أغذية ومطاعم وكلاود كيتشن في بريطانيا | £950 شامل رسم السجل", new: "باقة شركة أغذية ومطاعم ومطابخ سحابية | £950 شامل رسم السجل" } },
  "/activity/freelancers-consultants": { title: { old: "باقة شركة فريلانسر واستشارات في بريطانيا | £450 شامل رسم السجل", new: "باقة شركة للفريلانسر والاستشارات | £450 شامل رسم السجل" } },
  "/activity/gold-jewelry-trading": { title: { old: "باقة تجارة ذهب ومجوهرات بشركة بريطانية | £1663 شامل رسم السجل", new: "باقة شركة تجارة ذهب ومجوهرات | £1663 شامل رسم السجل" } },
  "/activity/halal-certification-consulting": { title: { old: "باقة استشارات اعتماد حلال بشركة بريطانية | £1050 شامل رسم السجل", new: "باقة شركة استشارات اعتماد حلال | £1050 شامل رسم السجل" } },
  "/activity/london-property-management": { title: { old: "باقة إدارة عقارات لندن لملاك الخليج بشركة بريطانية | £1400 شامل رسم السجل", new: "باقة إدارة عقارات لندن للملاك | £1400 شامل رسم السجل" }, description: { old: "باقة Ltd لإدارة شقق لندن لملاك الخليج — تراخيص الوساطة إن لزم منفصلة. السعر £1400 شامل رسم Companies House (£100) وتحقق الهوية. يشمل تسجيل", new: "باقة Ltd لإدارة شقق لندن للملاك من داخل بريطانيا وخارجها. تراخيص الوساطة إن لزم منفصلة. £1400 شامل رسم Companies House (£100) وتحقق الهوية." } },
  "/activity/media-production": { title: { old: "باقة إنتاج إعلامي وفيديو بشركة بريطانية | £780 شامل رسم السجل", new: "باقة شركة إنتاج إعلامي وفيديو | £780 شامل رسم السجل" } },
  "/activity/medical-consulting": { title: { old: "باقة استشارات صحية وطبية بشركة بريطانية | £1150 شامل رسم السجل", new: "باقة شركة استشارات صحية وطبية | £1150 شامل رسم السجل" } },
  "/activity/medical-tourism-coordination": { title: { old: "باقة تنسيق سياحة علاجية بشركة بريطانية | £1250 شامل رسم السجل", new: "باقة شركة تنسيق سياحة علاجية | £1250 شامل رسم السجل" } },
  "/activity/mobile-app-publishers": { title: { old: "باقة نشر تطبيقات Google Play وApp Store بشركة بريطانية | £780 شامل رسم السجل", new: "باقة شركة لنشر تطبيقات المتاجر | £780 شامل رسم السجل" } },
  "/activity/online-courses": { title: { old: "باقة شركة دورات ومنتجات رقمية في بريطانيا | £550 شامل رسم السجل", new: "باقة شركة دورات ومنتجات رقمية | £550 شامل رسم السجل" } },
  "/activity/online-nutrition": { title: { old: "باقة برامج تغذية ومتابعة أونلاين بشركة بريطانية | £850 شامل رسم السجل", new: "باقة شركة برامج تغذية أونلاين | £850 شامل رسم السجل" } },
  "/activity/quranic-online-education": { title: { old: "باقة تعليم قرآن وتجويد عن بُعد بشركة بريطانية | £900 شامل رسم السجل", new: "باقة شركة تعليم قرآن عن بُعد | £900 شامل رسم السجل" } },
  "/activity/real-estate": { title: { old: "باقة شركة عقارات واستثمار عقاري في بريطانيا | £1500 شامل رسم السجل", new: "باقة شركة عقارات واستثمار عقاري | £1500 شامل رسم السجل" } },
  "/activity/recruitment-hr": { title: { old: "باقة مكتب توظيف وموارد بشرية في بريطانيا | £900 شامل رسم السجل", new: "باقة شركة توظيف وموارد بشرية | £900 شامل رسم السجل" } },
  "/activity/saas-apps": { title: { old: "باقة شركة SaaS وتطبيقات اشتراك في بريطانيا | £950 شامل رسم السجل", new: "باقة شركة برمجيات باشتراك SaaS | £950 شامل رسم السجل" } },
  "/activity/shopify-stores": { title: { old: "شركة بريطانية لمتجر Shopify لغير المقيمين | £850 شامل رسم السجل", new: "شركة بريطانية لـShopify لغير المقيمين | £850 شامل رسم السجل" } },
  "/activity/solar-energy-trading": { title: { old: "باقة تجارة معدات طاقة شمسية بشركة بريطانية | £1020 شامل رسم السجل", new: "باقة شركة تجارة معدات طاقة شمسية | £1020 شامل رسم السجل" } },
  "/activity/stripe-payment-gateways": { title: { old: "باقة فتح Stripe وPayPal بشركة بريطانية من الدول العربية | £907 شامل رسم السجل", new: "باقة Ltd لـStripe وPayPal | £907 شامل رسم السجل" } },
  "/activity/study-abroad-consulting": { title: { old: "باقة استشارات دراسة بالخارج وقبول جامعي بشركة بريطانية | £831 شامل رسم السجل", new: "باقة شركة استشارات دراسة بالخارج | £831 شامل رسم السجل" } },
  "/activity/supplements-nutrition": { title: { old: "باقة علامة مكملات غذائية وفيتامينات بشركة بريطانية | £1800 شامل رسم السجل", new: "باقة شركة علامة مكملات غذائية | £1800 شامل رسم السجل" } },
  "/activity/training-centers": { title: { old: "باقة مركز تدريب وتعليم مهني في بريطانيا | £700 شامل رسم السجل", new: "باقة شركة مركز تدريب وتعليم مهني | £700 شامل رسم السجل" } },
  "/activity/youtube-creators": { title: { old: "باقة شركة يوتيوب وصناع محتوى في بريطانيا | £450 شامل رسم السجل", new: "باقة شركة يوتيوب وصناع محتوى | £450 شامل رسم السجل" } },
  "/algeria": { title: { old: "من الجزائر: تأسيس شركة بريطانية — دليل المؤسس الجزائري | Eteform", new: "من الجزائر: تأسيس شركة بريطانية | Eteform" } },
  "/argentina": { title: { old: "من الأرجنتين: تأسيس شركة بريطانية — CUIT وIGJ وسوق الصرف | Eteform", new: "من الأرجنتين: تأسيس شركة بريطانية | CUIT | Eteform" } },
  "/australia": { title: { old: "من أستراليا: تأسيس شركة بريطانية — ABN وASIC والإقامة الضريبية | Eteform", new: "من أستراليا: تأسيس شركة بريطانية | ABN | Eteform" } },
  "/brazil": { title: { old: "من البرازيل: تأسيس شركة بريطانية — CPF وCNPJ والواقع المحلي | Eteform", new: "من البرازيل: تأسيس شركة بريطانية | CPF | Eteform" } },
  "/canada": { title: { old: "من كندا: تأسيس شركة بريطانية — اتحادي مقابل إقليمي وCRA | Eteform", new: "من كندا: تأسيس شركة بريطانية | Eteform" } },
  "/chile": { title: { old: "من تشيلي: تأسيس شركة بريطانية — RUT وRES والأبوستيل | Eteform", new: "من تشيلي: تأسيس شركة بريطانية | RUT | Eteform" } },
  "/colombia": { title: { old: "من كولومبيا: تأسيس شركة بريطانية — RUT وNIT والغرفة التجارية | Eteform", new: "من كولومبيا: تأسيس شركة بريطانية | NIT | Eteform" } },
  "/company-types": { title: { old: "أنواع الشركات في بريطانيا — Ltd وLLP وSole Trader وPLC | Eteform", new: "أنواع الشركات البريطانية: Ltd وLLP والفردية | Eteform" } },
  "/egypt": { title: { old: "من مصر: تأسيس شركة بريطانية عن بُعد — المستندات والخطوات | Eteform", new: "من مصر: تأسيس شركة بريطانية عن بُعد | Eteform" }, description: { old: "من مصر عن بُعد: جواز مصري، إثبات عنوان، تحقق هوية ACSP، وعنوان مسجّل في لندن. الباقات من £450 (تحقق هوية مدير واحد بجواز ذي شريحة مشمول)، ورسم Companies House £100 منفصل.", new: "من مصر: جواز مصري، إثبات عنوان، تحقق هوية ACSP. الباقات من £450 (تحقق هوية مدير واحد بجواز ذي شريحة مشمول)، ورسم Companies House £100 منفصل." } },
  "/en": { description: { old: "Form a UK limited company remotely from £450 with Eteform, a registered ACSP since 2015. Companies House £100 separate; one director's ID check included. Compare packages or start your order now.", new: "Form a UK limited company remotely from £450 with Eteform, a registered ACSP since 2015. Companies House £100 separate; one director's ID check included." } },
  "/en/acsp": { title: { old: "What is an ACSP? Registered agent role at Companies House | Eteform", new: "ACSP: how to verify a formation agent | Eteform" } },
  "/en/activities": { title: { old: "UK activity packages — ready-made by business field | Eteform", new: "UK company packages by business activity | Eteform" } },
  "/en/activity/ad-media-buying": { title: { old: "UK media buying and paid ads company package | £820 CH fee included", new: "UK media buying and paid ads package | £820 CH fee included" } },
  "/en/activity/beauty-cosmetics": { title: { old: "UK beauty and fragrance brand company package | £1050 CH fee included", new: "UK beauty and fragrance package | £1050 CH fee included" } },
  "/en/activity/call-center-bpo": { title: { old: "UK call centre and BPO company package | £642 CH fee included", new: "UK call centre and BPO package | £642 CH fee included" } },
  "/en/activity/cosmetics-white-label": { title: { old: "UK white-label cosmetics company package | £2500 CH fee included", new: "UK white-label cosmetics package | £2500 CH fee included" } },
  "/en/activity/digital-agencies": { title: { old: "UK digital marketing agency company package | £750 CH fee included", new: "UK digital marketing agency package | £750 CH fee included" } },
  "/en/activity/fashion-clothing-brand": { title: { old: "UK fashion and clothing brand company package | £718 CH fee included", new: "UK fashion and clothing brand package | £718 CH fee included" } },
  "/en/activity/food-restaurants": { title: { old: "UK food, restaurant and cloud kitchen company package | £950 CH fee included", new: "UK food and cloud kitchen package | £950 CH fee included" } },
  "/en/activity/freelancers-consultants": { title: { old: "UK freelancer and consultant company package | £450 CH fee included", new: "UK freelancer and consultant package | £450 CH fee included" } },
  "/en/activity/gold-jewelry-trading": { title: { old: "UK gold and jewellery trading company package | £1663 CH fee included", new: "UK gold and jewellery package | £1663 CH fee included" } },
  "/en/activity/import-export": { title: { old: "UK import-export trading company package | £1400 CH fee included", new: "UK import-export trading package | £1400 CH fee included" } },
  "/en/activity/mobile-app-publishers": { title: { old: "UK mobile app publisher company package | £780 CH fee included", new: "UK mobile app publisher package | £780 CH fee included" } },
  "/en/activity/online-nutrition": { title: { old: "UK online nutrition coaching company package | £850 CH fee included", new: "UK online nutrition coaching package | £850 CH fee included" } },
  "/en/activity/recruitment-hr": { title: { old: "UK recruitment and HR agency company package | £900 CH fee included", new: "UK recruitment and HR agency package | £900 CH fee included" } },
  "/en/activity/saas-apps": { title: { old: "UK SaaS and software subscription company package | £950 CH fee included", new: "UK SaaS and software package | £950 CH fee included" } },
  "/en/activity/shopify-stores": { title: { old: "Shopify company formation for non-residents | £850 CH fee included", new: "Shopify UK company for non-residents | £850 CH fee included" } },
  "/en/activity/stripe-payment-gateways": { title: { old: "UK company package for Stripe and PayPal Business | £907 CH fee included", new: "UK package for Stripe and PayPal | £907 CH fee included" } },
  "/en/activity/study-abroad-consulting": { title: { old: "UK study-abroad and university admissions company package | £831 CH fee included", new: "UK study-abroad admissions package | £831 CH fee included" } },
  "/en/activity/tourism-travel": { title: { old: "UK travel and tourism company package | £1650 CH fee included", new: "UK travel and tourism package | £1650 CH fee included" } },
  "/en/activity/youtube-creators": { title: { old: "UK YouTuber and creator company package | £450 CH fee included", new: "UK YouTuber and creator package | £450 CH fee included" } },
  "/en/argentina": { title: { old: "UK Company Formation from Argentina | CUIT, IGJ & FX Reality | Eteform", new: "UK Company Formation from Argentina | CUIT | Eteform" } },
  "/en/australia": { title: { old: "UK Company Formation from Australia | ABN, ASIC & Tax Residence | Eteform", new: "UK Company Formation from Australia | ABN | Eteform" } },
  "/en/brazil": { title: { old: "UK Company Formation from Brazil | CPF, CNPJ & Local Reality | Eteform", new: "UK Company Formation from Brazil | CPF | Eteform" } },
  "/en/canada": { title: { old: "UK Company Formation from Canada | Federal vs Provincial & CRA | Eteform", new: "UK Company Formation from Canada | Eteform" } },
  "/en/chile": { title: { old: "UK Company Formation from Chile | RUT, RES & Apostille | Eteform", new: "UK Company Formation from Chile | RUT | Eteform" } },
  "/en/colombia": { title: { old: "UK Company Formation from Colombia | RUT, NIT & Cámara | Eteform", new: "UK Company Formation from Colombia | NIT | Eteform" } },
  "/en/editorial-team": { title: { old: "Eteform Editorial Team — how our guides are written | Eteform", new: "How our editorial team writes guides | Eteform" } },
  "/en/egypt": { description: { old: "From Egypt remotely: Egyptian passport, proof of address, ACSP identity check, London registered office. Packages from £450 (identity verification for one director with a chip passport included), £100 Companies House fee separate.", new: "From Egypt: Egyptian passport. Packages from £450 (identity verification for one director with a chip passport included), £100 Companies House fee separate." } },
  "/en/france": { title: { old: "UK Company Formation from France | SIREN, Tax & Apostille | Eteform", new: "UK Company Formation from France | SIREN | Eteform" } },
  "/en/germany": { title: { old: "UK Company Formation from Germany | Tax Residence & Apostille | Eteform", new: "UK Company Formation from Germany | Eteform" } },
  "/en/guide": { title: { old: "Tax, banking and compliance articles for UK Ltd owners | Eteform", new: "Tax, banking and compliance articles for UK Ltd | Eteform" } },
  "/en/guide/egyptian-vs-uk-travel-agency-comparison-2026": { title: { old: "Comparison: Egyptian Travel Agency vs. UK Travel Branch in Egypt (2026)", new: "Egyptian Travel Agency or UK Company Branch in Egypt?" } },
  "/en/guide/london-registered-office-benefits-2026": { title: { old: "London Registered Office: Why It Matters for Your UK Company in 2026", new: "London Registered Office: Why It Matters for Your UK Company" } },
  "/en/guide/uk-company-compliance-deadlines-2026": { title: { old: "UK Company Compliance 2026: CS01 and Annual Account Deadlines", new: "UK Company Deadlines: CS01 and Annual Accounts" } },
  "/en/guide/uk-dividend-tax-guide-2026": { title: { old: "Dividend Tax in the UK — How to Withdraw Profits Legally 2026", new: "UK Dividend Tax: Withdrawing Company Profits" } },
  "/en/international-credentials": { title: { old: "International Credentials | Registered Supplier with UN Agencies | Eteform", new: "International Credentials | Eteform" } },
  "/en/italy": { title: { old: "UK Company Formation from Italy | Codice Fiscale, p.IVA & Apostille | Eteform", new: "UK Company Formation from Italy | Codice Fiscale | Eteform" } },
  "/en/jobs/sales-marketing-commission": { title: { old: "Sales & Marketing Associate (Remote — Commission) | Eteform | Eteform", new: "Sales and Marketing Role: Remote, Commission | Eteform" } },
  "/en/kenya": { title: { old: "UK Company Formation from Kenya | BRS, KRA PIN & Legalisation | Eteform", new: "UK Company Formation from Kenya | BRS | Eteform" } },
  "/en/malaysia": { title: { old: "UK Company Formation from Malaysia | Malaysian Founders | Eteform", new: "UK Company Formation from Malaysia | Eteform" } },
  "/en/mexico": { title: { old: "UK Company Formation from Mexico | RFC, SIEM & Foreign Investment | Eteform", new: "UK Company Formation from Mexico | RFC | Eteform" } },
  "/en/netherlands": { title: { old: "UK Company Formation from the Netherlands | KVK, BTW & Apostille | Eteform", new: "UK Company Formation from the Netherlands | KVK | Eteform" } },
  "/en/nigeria": { title: { old: "UK Company Formation from Nigeria | Lagos & Abuja Founders | Eteform", new: "UK Company Formation from Nigeria | Eteform" } },
  "/en/packages": { title: { old: "UK Ltd registration packages from £450 — compare tiers | Eteform", new: "Compare UK company packages from £450 | Eteform" } },
  "/en/pakistan": { title: { old: "UK Company Formation from Pakistan | IT Exporters & Agencies | Eteform", new: "UK Company Formation from Pakistan | Eteform" } },
  "/en/peru": { title: { old: "UK Company Formation from Peru | RUC, SUNARP & Apostille | Eteform", new: "UK Company Formation from Peru | RUC | Eteform" } },
  "/en/philippines": { title: { old: "UK Company Formation from the Philippines | Filipino Founders | Eteform", new: "UK Company Formation from the Philippines | Eteform" } },
  "/en/portugal": { title: { old: "UK Company Formation from Portugal | NIF, Lda & Apostille | Eteform", new: "UK Company Formation from Portugal | NIF | Eteform" } },
  "/en/saudi": { description: { old: "From Saudi Arabia remotely: passport, Kingdom proof of address, ACSP identity check, London registered office. Packages from £450 (identity verification for one director with a chip passport included), £100 Companies House fee separate.", new: "From Saudi Arabia: Packages from £450 (identity verification for one director with a chip passport included), £100 Companies House fee separate." } },
  "/en/service/confirmation-statement": { description: { old: "File the annual CS01 confirmation statement with Companies House for £89 a year plus the £50 Companies House fee, including a reminder and a review of changes. It is not a tax return.", new: "File the annual CS01 confirmation statement with Companies House for £89 a year plus the £50 Companies House fee, including a reminder and a review of changes." } },
  "/en/service/ct600-filing": { description: { old: "Prepare and file a Corporation Tax return (CT600) with HMRC for a dormant or non-trading UK company for £120; trading companies: accounts + CT600 from £449 a year. This is a tax filing, not company formation.", new: "File a Corporation Tax return (CT600) with HMRC: £120 for a dormant or non-trading UK company; trading companies: accounts + CT600 from £449 a year." } },
  "/en/service/formation": { description: { old: "Companies House filing product: IN01, ACSP identity checks, the certificate and a CRN. For package comparison see /packages; for the process see /uk-company-formation.", new: "Companies House filing product: IN01, ACSP identity checks, the certificate and a CRN (company number). Compare /packages; process: /uk-company-formation." } },
  "/en/service/formation-llp": { description: { old: "Register a limited liability partnership at Companies House from £450 plus an identity check for each member, with a comparison to a Ltd, partner requirements and annual compliance.", new: "Register an LLP at Companies House from £450 plus an ID check per member, with Ltd comparison, partner rules and annual compliance." } },
  "/en/service/phone-answering-silver": { description: { old: "UK-based phone answering in your company’s name for £900 a year, with 60 inbound minutes a month, a dedicated UK number, a personalised script and UK forwarding.", new: "UK-based phone answering in your company's name: £900 a year, 60 inbound minutes a month, dedicated UK number, personalised script and UK forwarding." } },
  "/en/service/same-day": { description: { old: "Same-day incorporation filing at Companies House for £156 on a business day, for a complete file before the usual 3pm UK cut-off. Optional add-on; certificate time is set by Companies House.", new: "Same-day filing at Companies House for £156 on a business day, for a complete file before the usual 3pm UK cut-off. Certificate time is set by Companies House." } },
  "/en/singapore": { title: { old: "UK Company Formation from Singapore | Singapore Founders | Eteform", new: "UK Company Formation from Singapore | Eteform" } },
  "/en/south-africa": { title: { old: "UK Company Formation from South Africa | CIPC, SARS & Apostille | Eteform", new: "UK Company Formation from South Africa | CIPC | Eteform" } },
  "/en/stripe-path": { title: { old: "Stripe via WorldFirst — UK Ltd path for non-residents | Eteform", new: "Stripe via WorldFirst: UK Ltd for non-residents | Eteform" }, description: { old: "After you Form a UK Ltd, Founder, Business and Premium include help with a WorldFirst application, then you can apply to Stripe. WorldFirst and Stripe each decide approval, and neither is guaranteed.", new: "Founder, Business and Premium include WorldFirst application help after UK formation. WorldFirst and Stripe decide approval; neither is guaranteed." } },
  "/en/turkey": { title: { old: "UK Company Formation from Türkiye | Documents, Tax & Apostille | Eteform", new: "UK Company Formation from Türkiye | Eteform" } },
  "/en/uk-banking": { description: { old: "After incorporation, compare account options for founders abroad: WorldFirst help, digital providers and the Stripe path — each provider decides. WorldFirst detail stays on /business-banking.", new: "After incorporation, compare WorldFirst help, digital providers and Stripe for founders abroad. Each provider decides. WorldFirst: /business-banking." } },
  "/en/uk-business-immigration": { description: { old: "Expand into the UK with ETEFORM: company setup, sponsor-licence preparation, and work-visa files for business owners and qualifying family, after an eligibility review.", new: "Expand into the UK with ETEFORM: company setup, sponsor-licence prep, and work-visa files for owners and qualifying family, after an eligibility review." } },
  "/en/uk-company-formation": { description: { old: "How Ltd registration works at Companies House: name, SIC, directors, identity checks, registered office and when the certificate arrives. Fees and packages stay on the home and packages pages.", new: "Ltd registration at Companies House: name, SIC, directors, ID checks, registered office, certificate. Fees and packages stay on the home and packages pages." } },
  "/en/uk-company-formation-cost": { title: { old: "UK Ltd registration cost 2026 — £450 + £100 Companies House | Eteform", new: "UK formation cost: £450 + £100 Companies House | Eteform" }, description: { old: "What you pay in year one: packages from £450 to £1,600 with one director's ID check included, Companies House £100 separate. No buried government fee. Compare tiers, then start.", new: "What you pay in year one: packages from £450 to £1,600 with one director's ID check included, Companies House £100 separate. No buried government fee." } },
  "/en/uk-ltd-for-arabs": { title: { old: "Arab Founder's Guide to Running a UK Ltd from Abroad | Eteform", new: "Arab Founder's Guide to a UK Ltd Abroad | Eteform" } },
  "/en/uk-trademark-application": { description: { old: "File a UK trademark with UKIPO. Packages from £449 service + the £205 UKIPO fee (£654 in total), with the government fee paid in full to the office. Non-residents welcome — London address for service included.", new: "File a UK trademark with UKIPO: packages from £449 service + £205 UKIPO fee (£654 in total), paid in full to the office. London address for service included." } },
  "/en/verify-identity": { title: { old: "Companies House Personal Code — verify identity guide | Eteform", new: "Companies House Personal Code: verify identity | Eteform" } },
  "/en/why-eteform": { title: { old: "Why Eteform | ACSP UK formation for Arabic non-residents | Eteform", new: "Why Eteform: ACSP formation for founders | Eteform" } },
  "/france": { title: { old: "من فرنسا: تأسيس شركة بريطانية — SIREN والضرائب والأبوستيل | Eteform", new: "من فرنسا: تأسيس شركة بريطانية | SIREN | Eteform" } },
  "/from/albania": { description: { old: "Form a UK Ltd from Albania remotely via Eteform, a registered ACSP. Packages from £450, a £100 Companies House fee, and one director's ID check included (£30 per extra person).", new: "UK Ltd from Albania: the UK–Albania treaty was signed in Tirana in 2013. Packages from £450, Companies House fee £100, one director's ID check included." } },
  "/from/andorra": { description: { old: "Form a UK Ltd from Andorra remotely via Eteform, a registered ACSP. Packages from £450, a £100 Companies House fee, and one director's ID check included (£30 per extra person).", new: "UK Ltd from Andorra: the UK–Andorra convention takes effect from January 2026. Packages from £450, Companies House fee £100, one director's ID check included." } },
  "/from/botswana": { description: { old: "Form a UK Ltd from Botswana remotely via Eteform, a registered ACSP. Packages from £450, a £100 Companies House fee, and one director's ID check included (£30 per extra person).", new: "UK Ltd from Botswana: Omang, BURS and the 2005 UK–Botswana convention explained. Packages from £450, Companies House fee £100, one director's ID check included." } },
  "/from/brunei": { description: { old: "Form a UK Ltd from Brunei remotely via Eteform, a registered ACSP. Packages from £450, a £100 Companies House fee, and one director's ID check included (£30 per extra person).", new: "UK Ltd from Brunei: one Brunei tax in the 1950 UK arrangement. Packages from £450, Companies House fee £100, one director's ID check included." } },
  "/from/cameroon": { description: { old: "Form a UK Ltd from Cameroon remotely via Eteform, a registered ACSP. Packages from £450, a £100 Companies House fee, and one director's ID check included (£30 per extra person).", new: "UK Ltd from Cameroon: Cameroon address proof and legalisation questions. Packages from £450, Companies House fee £100, one director's ID check included." } },
  "/from/cyprus": { description: { old: "Form a UK Ltd from Cyprus remotely via Eteform, a registered ACSP. Packages from £450, a £100 Companies House fee, and one director's ID check included (£30 per extra person).", new: "UK Ltd from Cyprus: defence contribution and the 2018 UK–Cyprus convention. Packages from £450, Companies House fee £100, one director's ID check included." } },
  "/from/estonia": { description: { old: "Form a UK Ltd from Estonia remotely via Eteform, a registered ACSP. Packages from £450, a £100 Companies House fee, and one director's ID check included (£30 per extra person).", new: "UK Ltd from Estonia: an e-resident card is not a residence document. Packages from £450, Companies House fee £100, one director's ID check included." } },
  "/from/fiji": { description: { old: "Form a UK Ltd from Fiji remotely via Eteform, a registered ACSP. Packages from £450, a £100 Companies House fee, and one director's ID check included (£30 per extra person).", new: "UK Ltd from Fiji: land sales tax in the 1975 UK–Fiji convention. Packages from £450, Companies House fee £100, one director's ID check included." } },
  "/from/finland": { description: { old: "Form a UK Ltd from Finland remotely via Eteform, a registered ACSP. Packages from £450, a £100 Companies House fee, and one director's ID check included (£30 per extra person).", new: "UK Ltd from Finland: how Vero treats residence and worldwide income. Packages from £450, Companies House fee £100, one director's ID check included." } },
  "/from/kazakhstan": { description: { old: "Form a UK Ltd from Kazakhstan remotely via Eteform, a registered ACSP. Packages from £450, a £100 Companies House fee, and one director's ID check included (£30 per extra person).", new: "UK Ltd from Kazakhstan: the 1994 UK–Kazakhstan convention and your IIN. Packages from £450, Companies House fee £100, one director's ID check included." } },
  "/from/latvia": { description: { old: "Form a UK Ltd from Latvia remotely via Eteform, a registered ACSP. Packages from £450, a £100 Companies House fee, and one director's ID check included (£30 per extra person).", new: "UK Ltd from Latvia: two Latvian taxes assessed by VID under the 1996 text. Packages from £450, Companies House fee £100, one director's ID check included." } },
  "/from/lithuania": { description: { old: "Form a UK Ltd from Lithuania remotely via Eteform, a registered ACSP. Packages from £450, a £100 Companies House fee, and one director's ID check included (£30 per extra person).", new: "UK Ltd from Lithuania: two Lithuanian taxes in the 2001 Vilnius convention. Packages from £450, Companies House fee £100, one director's ID check included." } },
  "/from/luxembourg": { description: { old: "Form a UK Ltd from Luxembourg remotely via Eteform, a registered ACSP. Packages from £450, a £100 Companies House fee, and one director's ID check included (£30 per extra person).", new: "UK Ltd from Luxembourg: the four Luxembourg taxes in the 2022 convention. Packages from £450, Companies House fee £100, one director's ID check included." } },
  "/from/malta": { description: { old: "Form a UK Ltd from Malta remotely via Eteform, a registered ACSP. Packages from £450, a £100 Companies House fee, and one director's ID check included (£30 per extra person).", new: "UK Ltd from Malta: Maltese income tax and the petroleum carve-out. Packages from £450, Companies House fee £100, one director's ID check included." } },
  "/from/mauritius": { description: { old: "Form a UK Ltd from Mauritius remotely via Eteform, a registered ACSP. Packages from £450, a £100 Companies House fee, and one director's ID check included (£30 per extra person).", new: "UK Ltd from Mauritius: morcellement tax in the 1981 UK–Mauritius convention. Packages from £450, Companies House fee £100, one director's ID check included." } },
  "/from/moldova": { description: { old: "Form a UK Ltd from Moldova remotely via Eteform, a registered ACSP. Packages from £450, a £100 Companies House fee, and one director's ID check included (£30 per extra person).", new: "UK Ltd from Moldova: the 2007 UK–Moldova convention, not the Soviet treaty. Packages from £450, Companies House fee £100, one director's ID check included." } },
  "/from/namibia": { description: { old: "Form a UK Ltd from Namibia remotely via Eteform, a registered ACSP. Packages from £450, a £100 Companies House fee, and one director's ID check included (£30 per extra person).", new: "UK Ltd from Namibia: the 1962 arrangement, including diamond profits tax. Packages from £450, Companies House fee £100, one director's ID check included." } },
  "/from/rwanda": { description: { old: "Form a UK Ltd from Rwanda remotely via Eteform, a registered ACSP. Packages from £450, a £100 Companies House fee, and one director's ID check included (£30 per extra person).", new: "UK Ltd from Rwanda: HMRC lists no UK–Rwanda double taxation agreement. Packages from £450, Companies House fee £100, one director's ID check included." } },
  "/from/senegal": { description: { old: "Form a UK Ltd from Senegal remotely via Eteform, a registered ACSP. Packages from £450, a £100 Companies House fee, and one director's ID check included (£30 per extra person).", new: "UK Ltd from Senegal: CEDEAO identity card, Senelec bill and the DGID. Packages from £450, Companies House fee £100, one director's ID check included." } },
  "/from/serbia": { description: { old: "Form a UK Ltd from Serbia remotely via Eteform, a registered ACSP. Packages from £450, a £100 Companies House fee, and one director's ID check included (£30 per extra person).", new: "UK Ltd from Serbia: the 1981 Yugoslav convention HMRC still applies to Serbia. Packages from £450, Companies House fee £100, one director's ID check included." } },
  "/from/slovakia": { description: { old: "Form a UK Ltd from Slovakia remotely via Eteform, a registered ACSP. Packages from £450, a £100 Companies House fee, and one director's ID check included (£30 per extra person).", new: "UK Ltd from Slovakia: the 1990 Czech and Slovak convention Slovakia honours. Packages from £450, Companies House fee £100, one director's ID check included." } },
  "/from/slovenia": { description: { old: "Form a UK Ltd from Slovenia remotely via Eteform, a registered ACSP. Packages from £450, a £100 Companies House fee, and one director's ID check included (£30 per extra person).", new: "UK Ltd from Slovenia: three Slovenian taxes and the bank-assets tax. Packages from £450, Companies House fee £100, one director's ID check included." } },
  "/from/tanzania": { description: { old: "Form a UK Ltd from Tanzania remotely via Eteform, a registered ACSP. Packages from £450, a £100 Companies House fee, and one director's ID check included (£30 per extra person).", new: "UK Ltd from Tanzania: no UK treaty, and the TRA still assesses income tax. Packages from £450, Companies House fee £100, one director's ID check included." } },
  "/from/uganda": { description: { old: "Form a UK Ltd from Uganda remotely via Eteform, a registered ACSP. Packages from £450, a £100 Companies House fee, and one director's ID check included (£30 per extra person).", new: "UK Ltd from Uganda: SI 1993/1802 and the Uganda Revenue Authority. Packages from £450, Companies House fee £100, one director's ID check included." } },
  "/from/zambia": { description: { old: "Form a UK Ltd from Zambia remotely via Eteform, a registered ACSP. Packages from £450, a £100 Companies House fee, and one director's ID check included (£30 per extra person).", new: "UK Ltd from Zambia: the 2014 UK–Zambia agreement replaced the 1972 text. Packages from £450, Companies House fee £100, one director's ID check included." } },
  "/from/zimbabwe": { description: { old: "Form a UK Ltd from Zimbabwe remotely via Eteform, a registered ACSP. Packages from £450, a £100 Companies House fee, and one director's ID check included (£30 per extra person).", new: "UK Ltd from Zimbabwe: the UK–Zimbabwe agreement and ZIMRA explained. Packages from £450, Companies House fee £100, one director's ID check included." } },
  "/germany": { title: { old: "من ألمانيا: تأسيس شركة بريطانية — الإقامة الضريبية والأبوستيل | Eteform", new: "من ألمانيا: تأسيس شركة بريطانية | Eteform" } },
  "/guide/authenticate-uk-business-documents-2026": { title: { old: "دليل تصديق الوثائق الخارجية البريطانية للأعمال والاستثمار ٢٠٢٦", new: "دليل تصديق الوثائق الخارجية البريطانية للأعمال والاستثمار" } },
  "/guide/full-uk-sic-codes-list-for-arabs-2026": { title: { old: "القائمة الكاملة لأكواد النشاط (SIC Codes) للشركات البريطانية للعرب 2026", new: "قائمة أكواد النشاط (SIC Codes) للشركات البريطانية للعرب" } },
  "/guide/global-talent-visa-uk-guide-for-tech-founders-2026": { title: { old: "تأشيرة المواهب العالمية (Global Talent Visa) لرواد التقنية العرب 2026", new: "تأشيرة المواهب العالمية (Global Talent Visa) للعرب" } },
  "/guide/kayf-tasis-sharika-britania-min-al-bahrain": { description: { old: "تأسيس شركة بريطانية من المنامة عن بُعد: الخدمة من £450 شاملة تحقق هوية مدير واحد بجواز ذي شريحة (£30 لكل شخص إضافي، و£120 بدون شريحة)، ورسم Companies House £100 منفصل.", new: "شركة بريطانية من المنامة: الخدمة من £450 شاملة تحقق هوية مدير واحد بجواز ذي شريحة (£30 لكل شخص إضافي، و£120 بدون شريحة)، ورسم Companies House £100 منفصل." } },
  "/guide/tax-residency-central-management-uk-ltd": { title: { old: "الإقامة الضريبية وCentral Management لمديري الشركات من الخليج ومصر", new: "الإقامة الضريبية والإدارة المركزية للشركة البريطانية" } },
  "/guide/uae-trademarks-uk-company-2026": { title: { old: "تسجيل العلامات التجارية في الإمارات وربطها بشركتك البريطانية 2026", new: "تسجيل العلامات التجارية في الإمارات وربطها بشركتك البريطانية" } },
  "/guide/uk-company-registration-checklist-arabs-2026": { title: { old: "فتح سجل تجاري في بريطانيا: الإجراءات والمستندات المطلوبة للمؤسسين", new: "فتح سجل تجاري في بريطانيا: المستندات" } },
  "/guide/uk-company-secretarial-services": { title: { old: "دليل خدمات السكرتارية للشركات البريطانية 2026 (Company Secretarial)", new: "خدمات سكرتارية الشركات البريطانية: دليل عملي" } },
  "/guide/uk-self-assessment-tax-guide-arabs-2026": { title: { old: "دليل التقييم الضريبي الذاتي في بريطانيا للأفراد وأصحاب الشركات 2026", new: "التقييم الضريبي الذاتي البريطاني للأفراد وأصحاب الشركات" } },
  "/india": { title: { old: "من الهند: تأسيس شركة بريطانية — البرمجيات وODI والهوية | Eteform", new: "من الهند: تأسيس شركة بريطانية | Eteform" } },
  "/international-credentials": { title: { old: "اعتماداتنا الدولية | مورد معتمد لدى وكالات الأمم المتحدة | Eteform", new: "اعتمادات إيتيفورم الدولية | Eteform" } },
  "/iraq": { title: { old: "من العراق: تأسيس شركة بريطانية — لرواد الأعمال في بغداد والبصرة وأربيل | Eteform", new: "من العراق: تأسيس شركة بريطانية | Eteform" } },
  "/italy": { title: { old: "من إيطاليا: تأسيس شركة بريطانية — Codice Fiscale وp.IVA والأبوستيل | Eteform", new: "من إيطاليا: تأسيس شركة بريطانية | Codice Fiscale | Eteform" } },
  "/jobs/sales-marketing-commission": { title: { old: "مسؤول مبيعات وتسويق (عن بُعد — بنظام العمولة) | Eteform | Eteform", new: "مسؤول مبيعات وتسويق عن بُعد بنظام العمولة | Eteform" } },
  "/kenya": { title: { old: "من كينيا: تأسيس شركة بريطانية — BRS ورقم PIN والتوثيق | Eteform", new: "من كينيا: تأسيس شركة بريطانية | BRS | Eteform" } },
  "/lebanon": { title: { old: "من لبنان: تأسيس شركة بريطانية — أهلية ومستندات ومسار الأموال | Eteform", new: "من لبنان: تأسيس شركة بريطانية | Eteform" } },
  "/malaysia": { title: { old: "من ماليزيا: تأسيس شركة بريطانية — للمؤسسين الماليزيين | Eteform", new: "من ماليزيا: تأسيس شركة بريطانية | Eteform" } },
  "/mexico": { title: { old: "من المكسيك: تأسيس شركة بريطانية — RFC وSIEM والاستثمار الأجنبي | Eteform", new: "من المكسيك: تأسيس شركة بريطانية | RFC | Eteform" } },
  "/morocco": { title: { old: "من المغرب: تأسيس شركة بريطانية عن بُعد | للمستقلين ومصدّري الخدمات | Eteform", new: "من المغرب: تأسيس شركة بريطانية عن بُعد | Eteform" } },
  "/netherlands": { title: { old: "من هولندا: تأسيس شركة بريطانية — KVK وBTW والأبوستيل | Eteform", new: "من هولندا: تأسيس شركة بريطانية | KVK | Eteform" } },
  "/nigeria": { title: { old: "من نيجيريا: تأسيس شركة بريطانية — لرواد الأعمال في لاغوس وأبوجا | Eteform", new: "من نيجيريا: تأسيس شركة بريطانية | Eteform" } },
  "/pakistan": { title: { old: "من باكستان: تأسيس شركة بريطانية — مستقلون ومصدّرو تقنية | Eteform", new: "من باكستان: تأسيس شركة بريطانية | Eteform" } },
  "/palestine": { title: { old: "من فلسطين: تأسيس شركة بريطانية — للمؤسسين الفلسطينيين | الضفة وغزة والقدس والشتات | Eteform", new: "من فلسطين: تأسيس شركة بريطانية | Eteform" } },
  "/peru": { title: { old: "من بيرو: تأسيس شركة بريطانية — RUC وSUNARP والأبوستيل | Eteform", new: "من بيرو: تأسيس شركة بريطانية | RUC | Eteform" } },
  "/philippines": { title: { old: "من الفلبين: تأسيس شركة بريطانية — للمؤسسين المقيمين في الفلبين | Eteform", new: "من الفلبين: تأسيس شركة بريطانية | Eteform" } },
  "/portugal": { title: { old: "من البرتغال: تأسيس شركة بريطانية — NIF وLda والأبوستيل | Eteform", new: "من البرتغال: تأسيس شركة بريطانية | NIF | Eteform" } },
  "/saudi": { title: { old: "من السعودية: تأسيس شركة بريطانية عن بُعد — المستندات والخطوات | Eteform", new: "من السعودية: تأسيس شركة بريطانية عن بُعد | Eteform" }, description: { old: "من السعودية عن بُعد: جواز، إثبات عنوان في المملكة، تحقق هوية ACSP، وعنوان مسجّل في لندن. الباقات من £450 (تحقق هوية مدير واحد بجواز ذي شريحة مشمول)، ورسم Companies House £100 منفصل.", new: "من السعودية: جواز، إثبات عنوان في المملكة، تحقق هوية ACSP. الباقات من £450 (تحقق هوية مدير واحد بجواز ذي شريحة مشمول)، ورسم Companies House £100 منفصل." } },
  "/service/confirmation-statement": { description: { old: "تقديم التصريح السنوي CS01 لدى Companies House مقابل £89 في السنة + رسم Companies House £50، مع تذكير ومراجعة التغييرات. هذا التصريح مختلف عن إقرار ضريبة الشركات.", new: "تقديم التصريح السنوي CS01 لدى Companies House مقابل £89 في السنة + رسم Companies House £50، مع تذكير ومراجعة التغييرات. وهو مختلف عن إقرار ضريبة الشركات." } },
  "/service/ct600-filing": { description: { old: "إعداد وتقديم إقرار ضريبة الشركات (CT600) عبر HMRC للشركة الخاملة أو بلا نشاط بـ £120؛ وللشركة الشغالة: حسابات + CT600 من £449 سنوياً. هذه خدمة إقرار ضريبي لا باقة تأسيس.", new: "إعداد وتقديم إقرار ضريبة الشركات (CT600) عبر HMRC للشركة الخاملة أو بلا نشاط بـ £120؛ وللشركة الشغالة: حسابات + CT600 من £449 سنوياً." } },
  "/singapore": { title: { old: "من سنغافورة: تأسيس شركة بريطانية — للمؤسسين في سنغافورة | Eteform", new: "من سنغافورة: تأسيس شركة بريطانية | Eteform" } },
  "/south-africa": { title: { old: "من جنوب أفريقيا: تأسيس شركة بريطانية — CIPC وSARS والأبوستيل | Eteform", new: "من جنوب أفريقيا: تأسيس شركة بريطانية | CIPC | Eteform" } },
  "/store/uk-additional-services": { description: { old: "خدمات ما بعد التأسيس في هذه المجموعة: التحقق من الهوية (£30 لجواز بشريحة و£120 بدونه للخدمة المنفصلة؛ وتحقق مدير واحد مشمول في كل باقة)، وإرشاد الحساب البنكي، والرد على الهاتف، ودراسات المشروع.", new: "ما بعد التأسيس: التحقق من الهوية (£30 لجواز بشريحة و£120 بدونه للخدمة المنفصلة؛ وتحقق مدير واحد مشمول في كل باقة)، وإرشاد بنكي، ورد هاتفي، ودراسات مشروع." } },
  "/stripe-path": { title: { old: "Stripe عبر WorldFirst — مسار للمؤسسين من مصر والخليج | Eteform", new: "مسار Stripe وWorldFirst للمؤسسين من مصر | Eteform" }, description: { old: "بعد تأسيس الشركة البريطانية، باقات المؤسس والأعمال وبريميوم تشمل مساعدة في طلب WorldFirst، ثم يمكن التقديم على Stripe. كل من WorldFirst وStripe يقرر القبول، وهو غير مضمون.", new: "بعد التأسيس، باقات المؤسس والأعمال وبريميوم تشمل مساعدة في طلب WorldFirst. التقديم على Stripe منفصل، والقبول عند كل جهة وهو غير مضمون." } },
  "/turkey": { title: { old: "من تركيا: تأسيس شركة بريطانية — المستندات والضرائب والأبوستيل | Eteform", new: "من تركيا: تأسيس شركة بريطانية | Eteform" } },
  "/uae": { description: { old: "تأسيس شركة بريطانية من الإمارات عن بُعد: الباقات من £450 مع عنوان مسجّل في لندن للسنة الأولى، وتحقق هوية مدير واحد بجواز ذي شريحة مشمول، ورسم Companies House £100 منفصل.", new: "شركة بريطانية من الإمارات: الباقات من £450 مع عنوان مسجّل في لندن للسنة الأولى، وتحقق هوية مدير واحد بجواز ذي شريحة مشمول، ورسم Companies House £100 منفصل." } },
  "/uk-banking": { description: { old: "بعد التأسيس، قارن خيارات الحساب للمؤسسين في الخارج: مساعدة WorldFirst، والمزوّدون الرقميون، ومسار Stripe — القرار لكل جهة. تفاصيل WorldFirst على /business-banking.", new: "بعد التأسيس، قارن مساعدة WorldFirst والمزوّدين الرقميين ومسار Stripe للمؤسسين بالخارج. القرار لكل جهة. تفاصيل WorldFirst: /business-banking." } },
  "/uk-company-formation": { description: { old: "كيف يعمل تسجيل Ltd لدى Companies House: الاسم، ورمز SIC، والمديرون، والتحقق من الهوية، والعنوان المسجّل، ومتى تصل الشهادة. الرسوم والباقات على الصفحة الرئيسية وصفحة الباقات.", new: "كيف يعمل تسجيل Ltd لدى Companies House: الاسم، ورمز SIC، والمديرون، والتحقق، والعنوان المسجّل، والشهادة. الرسوم والباقات على الصفحة الرئيسية وصفحة الباقات." } },
  "/uk-ltd-for-arabs": { title: { old: "تأسيس شركة بريطانية مع دعم باللغة العربية، من أي بلد | Eteform", new: "دليل إدارة شركة بريطانية من أي بلد | Eteform" } },
  "/uk-trademark-application": { description: { old: "قدّم علامة تجارية بريطانية لدى UKIPO. باقات من £449 للخدمة + رسم UKIPO £205 (الإجمالي £654)، ورسم الحكومة يُدفع كاملاً للمكتب. لغير المقيمين — عنوان مراسلة لندن مشمول.", new: "قدّم علامة تجارية بريطانية: باقات من £449 للخدمة + رسم UKIPO £205 (الإجمالي £654)، ورسم الحكومة يُدفع كاملاً للمكتب. عنوان مراسلة لندن مشمول لغير المقيمين." } },
  "/verify-identity": { title: { old: "رمز شخصي Personal Code من Companies House — دليل عربي | Eteform", new: "الرمز الشخصي لدى Companies House: دليل التحقق | Eteform" } },
  "/why-eteform": { title: { old: "لماذا Eteform | وكيل ACSP لتأسيس UK لغير المقيمين | Eteform", new: "لماذا إيتيفورم؟ وكيل ACSP للمؤسسين | Eteform" } },
};

function pathFromCanonical(meta: Metadata): string | undefined {
  const raw = meta.alternates?.canonical;
  const s = typeof raw === "string" ? raw : raw instanceof URL ? raw.toString() : (raw as { url?: string | URL } | null | undefined)?.url?.toString();
  if (!s) return undefined;
  try {
    const p = new URL(s, "https://eteform.com").pathname.replace(/\/+$/, "");
    return p || "/";
  } catch {
    return undefined;
  }
}

const norm = (s: string) => s.replace(/\s+/g, " ").trim();

function renderedTitleCandidates(t: Metadata["title"]): string[] {
  if (!t) return [];
  if (typeof t === "string") return [t, `${t} | Eteform`];
  const o = t as { absolute?: string; default?: string };
  if (o.absolute) return [o.absolute];
  if (o.default) return [o.default, `${o.default} | Eteform`];
  return [];
}

/**
 * `fallbackPaths`: for routes whose canonical is emitted manually (home page), the
 * candidate public paths to try; the OLD-string guard decides which one (if any) applies.
 */
export function applyCrawl8Meta(meta: Metadata, fallbackPaths: string[] = []): Metadata {
  const canonicalKey = pathFromCanonical(meta);
  const keys = canonicalKey ? [canonicalKey] : fallbackPaths;
  const matchesOld = (x: Crawl8Meta) =>
    (x.description && typeof meta.description === "string" && norm(meta.description) === norm(x.description.old)) ||
    (x.title && renderedTitleCandidates(meta.title).map(norm).includes(norm(x.title.old)));
  const key = keys.find((k) => CRAWL8_META_2026_11_19[k] && matchesOld(CRAWL8_META_2026_11_19[k]));
  const r = key ? CRAWL8_META_2026_11_19[key] : undefined;
  if (!r) return applyCrawl10Meta(meta, fallbackPaths);
  const out: Metadata = { ...meta };
  const og: Record<string, unknown> | undefined =
    meta.openGraph && typeof meta.openGraph === "object" ? { ...(meta.openGraph as Record<string, unknown>) } : undefined;
  const tw: Record<string, unknown> | undefined =
    meta.twitter && typeof meta.twitter === "object" ? { ...(meta.twitter as Record<string, unknown>) } : undefined;
  if (r.title && renderedTitleCandidates(meta.title).map(norm).includes(norm(r.title.old))) {
    out.title = { absolute: r.title.new };
    if (og) og.title = r.title.new;
    if (tw) tw.title = r.title.new;
  }
  if (r.description && typeof meta.description === "string" && norm(meta.description) === norm(r.description.old)) {
    out.description = r.description.new;
    if (og) og.description = r.description.new;
    if (tw) tw.description = r.description.new;
  }
  if (og) out.openGraph = og as Metadata["openGraph"];
  if (tw) out.twitter = tw as Metadata["twitter"];
  return applyCrawl10Meta(out, fallbackPaths);
}
