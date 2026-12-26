import test from "node:test";
import assert from "node:assert/strict";
import {
  shouldIncludeActivityTemplatesInSitemap,
  shouldIncludeCountryInSitemap,
  shouldIncludeExtraPageInSitemap,
  shouldIncludeFaqInSitemap,
  shouldIncludeGlossaryInSitemap,
  shouldIncludePublishedFromLangInSitemap,
  shouldIncludeStoreGroupInSitemap,
} from "./sitemap-seo-policy";

test("redirecting extra pages are excluded from the sitemap", () => {
  assert.equal(shouldIncludeExtraPageInSitemap("uk-visas"), false);
  assert.equal(shouldIncludeExtraPageInSitemap("visa-medical"), false);
  assert.equal(shouldIncludeExtraPageInSitemap("uae-banking"), false);
  assert.equal(shouldIncludeExtraPageInSitemap("us-banking"), false);
  assert.equal(shouldIncludeExtraPageInSitemap("business-banking"), true);
  assert.equal(shouldIncludeExtraPageInSitemap("uk-company-formation"), true);
});

test("glossary stays out of sitemaps; FAQ hub/categories are included", () => {
  assert.equal(shouldIncludeGlossaryInSitemap(), false);
  assert.equal(shouldIncludeFaqInSitemap(), true);
});

test("redirecting country slugs stay out of sitemaps", () => {
  assert.equal(shouldIncludeCountryInSitemap("libya"), false);
  assert.equal(shouldIncludeCountryInSitemap("egypt"), true);
});

test("the uk-company-formation store group is omitted from the sitemap", () => {
  assert.equal(shouldIncludeStoreGroupInSitemap("uk-company-formation"), false);
  assert.equal(shouldIncludeStoreGroupInSitemap("uk-annual-compliance"), true);
});

test("thin /from /lang templates stay live but out of sitemaps", () => {
  assert.equal(shouldIncludePublishedFromLangInSitemap(), false);
});

test("bulk /activity templates stay reachable but out of sitemaps", () => {
  assert.equal(shouldIncludeActivityTemplatesInSitemap(), false);
});
