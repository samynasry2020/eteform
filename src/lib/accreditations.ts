/**
 * Official accreditation / registration marks for the homepage trust strip.
 * Crests and logos are mirrored from the issuing authority’s public assets.
 */

export type AccreditationMark = {
  id: string;
  nameEn: string;
  nameAr: string;
  captionEn: string;
  captionAr: string;
  logoSrc: string;
  /** Page on the authority’s own domain (or GOV.UK). */
  sourceUrl: string;
  /** External authority page; omit to show the mark without a link. */
  href?: string;
  width: number;
  height: number;
};

/** Official ACSP public list (spreadsheet). Companies House does not publish a per-firm ACSP URL. */
export const ACSP_PUBLIC_LIST_URL =
  "https://www.gov.uk/government/publications/list-of-authorised-corporate-service-providers-acsps";

/** Eteform.com Ltd on the Companies House public register. */
export const COMPANIES_HOUSE_COMPANY_URL =
  "https://find-and-update.company-information.service.gov.uk/company/09613257";

/** Eteform.com Ltd ICO data protection registration number. */
export const ICO_REGISTRATION_NUMBER = "ZC284499";

/** Official ICO register entry for Eteform.com Ltd. */
export const ICO_REGISTER_ENTRY_URL =
  `https://ico.org.uk/ESDWebPages/Entry/${ICO_REGISTRATION_NUMBER}`;

/** @deprecated Prefer ICO_REGISTER_ENTRY_URL — kept for older imports. */
export const ICO_REGISTER_SEARCH_URL = ICO_REGISTER_ENTRY_URL;

export const YOUTUBE_CHANNEL_URL = "https://www.youtube.com/@eteform";

export const ACCREDITATION_MARKS: readonly AccreditationMark[] = [
  {
    id: "companies-house",
    nameEn: "Companies House",
    nameAr: "Companies House",
    captionEn: "Authorised formation agent (ACSP)",
    captionAr: "وكيل تأسيس معتمد (ACSP)",
    logoSrc: "/brand/accreditations/companies-house-crest.png",
    sourceUrl:
      "https://raw.githubusercontent.com/alphagov/govuk_publishing_components/main/app/assets/images/govuk_publishing_components/crests/org_crest_18px_x2.png",
    // Official ACSP list publication (Excel/ODS) — same pattern as peers; no firm-level ACSP deep link exists.
    href: ACSP_PUBLIC_LIST_URL,
    width: 72,
    height: 64,
  },
  {
    id: "hmrc",
    nameEn: "HM Revenue & Customs",
    nameAr: "HMRC",
    captionEn: "Tax, VAT and HMRC filings",
    captionAr: "الضرائب والضريبة المضافة وخدمات HMRC",
    logoSrc: "/brand/accreditations/hmrc-crest.png",
    sourceUrl:
      "https://raw.githubusercontent.com/alphagov/govuk_publishing_components/main/app/assets/images/govuk_publishing_components/crests/hmrc_crest_18px_x2.png",
    href: "https://www.gov.uk/government/organisations/hm-revenue-customs",
    width: 64,
    height: 64,
  },
  {
    id: "uk-aml",
    nameEn: "UK AML",
    nameAr: "AML بريطانيا",
    captionEn: "Money laundering supervision (UK)",
    captionAr: "إشراف مكافحة غسل الأموال في بريطانيا",
    logoSrc: "/brand/accreditations/govuk-logo.png",
    sourceUrl:
      "https://raw.githubusercontent.com/alphagov/govuk_publishing_components/main/app/assets/images/govuk_publishing_components/govuk-logo.png",
    href: "https://www.gov.uk/guidance/money-laundering-regulations-supervised-business-register",
    width: 64,
    height: 64,
  },
  {
    id: "ico",
    nameEn: "ICO",
    nameAr: "ICO",
    captionEn: ICO_REGISTRATION_NUMBER,
    captionAr: ICO_REGISTRATION_NUMBER,
    logoSrc: "/brand/accreditations/ico-logo.png",
    sourceUrl: "https://ico.org.uk/media2/scsl5g33/ico-logos-2026.zip",
    href: ICO_REGISTER_ENTRY_URL,
    width: 160,
    height: 94,
  },
] as const;
