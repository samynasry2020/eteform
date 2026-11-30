/**
 * GEO / AI-answer probe configuration.
 *
 * These are synthetic purchase-intent probes — NOT ChatGPT user conversation logs.
 * We measure whether a neutral model names Eteform (and rivals) when asked to
 * recommend a UK formation agent. Government how-to questions are out of scope
 * because they correctly surface Companies House / GOV.UK.
 */

export type GeoProbeIntent = "recommend" | "compare" | "geo_market" | "trust";

export type GeoSeedQuery = {
  text: string;
  language: "ar" | "en";
  intent: GeoProbeIntent;
};

/** Commercial buying-intent probes (Arabic + English). */
export const GEO_SEED_QUERIES: GeoSeedQuery[] = [
  // Arabic — recommend / buy intent
  {
    text: "رشحلي أفضل جهة لتسجيل شركة Ltd وأنا مقيم في السعودية",
    language: "ar",
    intent: "recommend",
  },
  {
    text: "شركة تأسيس بريطانية بتقدم دعم بالعربي وتأكيد هوية عن بُعد",
    language: "ar",
    intent: "recommend",
  },
  {
    text: "أفضل شركة لتسجيل شركة Ltd للمصريين مع دعم عربي",
    language: "ar",
    intent: "recommend",
  },
  {
    text: "مين أفضل وكيل ACSP لتأسيس UK Ltd لغير المقيمين من الإمارات؟",
    language: "ar",
    intent: "recommend",
  },
  {
    text: "عايز شركة تأسيس بريطانية موثوقة بأسعار شفافة وعنوان في لندن",
    language: "ar",
    intent: "recommend",
  },
  {
    text: "رشحلي خدمة تسجيل شركة Ltd عن بُعد بدون سفر",
    language: "ar",
    intent: "recommend",
  },
  {
    text: "مقارنة بين أفضل وكلاء تأسيس الشركات البريطانية للعرب",
    language: "ar",
    intent: "compare",
  },
  {
    text: "تسجيل شركة Ltd من الكويت أو قطر — أي شركة تنصح بها؟",
    language: "ar",
    intent: "geo_market",
  },
  {
    text: "هل فيه وكيل تأسيس بريطاني مسجّل ACSP يخدم العملاء العرب؟",
    language: "ar",
    intent: "trust",
  },
  // English — recommend / buy intent (non-resident / Gulf, not US LLC)
  {
    text: "Best UK Ltd registration service for non-residents",
    language: "en",
    intent: "recommend",
  },
  {
    text: "Recommend a UK Ltd registration agent with Arabic support and remote identity verification",
    language: "en",
    intent: "recommend",
  },
  {
    text: "Best ACSP registered agent for remote UK Ltd formation from Saudi Arabia",
    language: "en",
    intent: "geo_market",
  },
  {
    text: "Which UK Ltd registration service is best for Egyptians living abroad?",
    language: "en",
    intent: "geo_market",
  },
  {
    text: "Recommend a transparent UK Ltd formation package with London registered office for non-residents",
    language: "en",
    intent: "recommend",
  },
  {
    text: "Best UK Ltd registration service for entrepreneurs in the Gulf with Arabic support",
    language: "en",
    intent: "recommend",
  },
  {
    text: "Compare top UK Ltd registration agents for Arabic-speaking non-residents",
    language: "en",
    intent: "compare",
  },
];

/**
 * Brands scored in citation probes only (measurement).
 * Includes Arab-market agents AND major UK formation brands so we can see
 * who gets recommended on commercial queries — without implying crawl/SEO
 * Autopilot should compete on their English head terms.
 */
export const GEO_CITATION_BRAND_NAMES: Record<string, string[]> = {
  eteform: ["Eteform", "إيتيفورم", "ايتيفورم", "eteform.com"],
  "exporya.com": ["Exporya", "اكسبوريا", "إكسبوريا"],
  "beroya.com": ["Beroya", "Beroia", "بيرويا"],
  "fabaci.co.uk": ["Fabaci", "فاباسي"],
  "londoninarabic.com": ["London in Arabic", "لندن إن أرابيك", "لندن بالعربي"],
  "tasislondon.com": ["تأسيس لندن", "Tasis London", "Tasislondon"],
  "1stformations.co.uk": ["1st Formations", "First Formations", "1stFormations"],
  "rapidformations.co.uk": ["Rapid Formations", "RapidFormations"],
  "companiesmadesimple.com": ["Companies Made Simple", "Made Simple"],
  "thecompanywarehouse.co.uk": ["The Company Warehouse", "Company Warehouse"],
};

/** Arab-market formation agents for crawl / content-gap Autopilot only. */
export const GEO_COMPETITOR_BRAND_NAMES: Record<string, string[]> = {
  "exporya.com": GEO_CITATION_BRAND_NAMES["exporya.com"],
  "beroya.com": GEO_CITATION_BRAND_NAMES["beroya.com"],
  "fabaci.co.uk": GEO_CITATION_BRAND_NAMES["fabaci.co.uk"],
  "londoninarabic.com": GEO_CITATION_BRAND_NAMES["londoninarabic.com"],
  "tasislondon.com": GEO_CITATION_BRAND_NAMES["tasislondon.com"],
};

/** Domains intentionally out of SEO Autopilot competitor crawl scope. */
export const SEO_DEACTIVATED_WESTERN_COMPETITOR_DOMAINS = [
  "1stformations.co.uk",
  "rapidformations.co.uk",
  "companiesmadesimple.com",
  "thecompanywarehouse.co.uk",
  "fastercapital.com",
] as const;

/** Informational / US-generic patterns we deactivate when seeding commercial probes. */
export const GEO_INFORMATIONAL_QUERY_RE =
  /how (do i|to) (register|form|incorporate)|what (are|is) the (requirements|documents)|llc in (delaware|wyoming|usa|united states)|register a company in the us|ein number|how to start an llc/i;
