import test from "node:test";
import assert from "node:assert/strict";
import {
  canonicalizeInternalPath,
  guidePublicHref,
  shouldLeaveHrefUnchanged,
} from "./canonicalize-internal-path";

test("maps /services and international-services to /services/uk", () => {
  assert.equal(canonicalizeInternalPath("/services"), "/services/uk");
  assert.equal(canonicalizeInternalPath("/en/services"), "/en/services/uk");
  assert.equal(
    canonicalizeInternalPath("/international-services"),
    "/services/uk",
  );
  assert.equal(
    canonicalizeInternalPath("/en/international-services"),
    "/en/services/uk",
  );
});

test("maps glossary aliases", () => {
  assert.equal(
    canonicalizeInternalPath("/glossary/limited-company"),
    "/glossary/uk-ltd",
  );
  assert.equal(
    canonicalizeInternalPath("/en/glossary/limited-company"),
    "/en/glossary/uk-ltd",
  );
  assert.equal(
    canonicalizeInternalPath("/glossary/confirmation-statement"),
    "/glossary/confirmation-statement-cs01",
  );
  assert.equal(
    canonicalizeInternalPath("/en/glossary/confirmation-statement"),
    "/en/glossary/confirmation-statement-cs01",
  );
});

test("forces /en for EN-only guides from AR paths", () => {
  assert.equal(
    canonicalizeInternalPath("/guide/uk-expansion-worker-visa-guide-2026"),
    "/en/guide/uk-expansion-worker-visa-guide-2026",
  );
  assert.equal(
    canonicalizeInternalPath("/guide/is-company-secretary-mandatory-uk-2026"),
    "/en/guide/is-company-secretary-mandatory-uk-2026",
  );
  assert.equal(
    canonicalizeInternalPath("/guide/uk-sic-codes-selection-guide-2026"),
    "/en/guide/uk-sic-codes-selection-guide-2026",
  );
  assert.equal(
    canonicalizeInternalPath("/guide/how-to-change-uk-company-name-2026"),
    "/en/guide/how-to-change-uk-company-name-2026",
  );
  assert.equal(
    canonicalizeInternalPath("/guide/uk-education-company-guide-2026"),
    "/en/guide/uk-education-company-guide-2026",
  );
});

test("applies guide cannibalization then locale", () => {
  assert.equal(
    canonicalizeInternalPath(
      "/guide/wise-business-guide-for-uk-companies-2026",
    ),
    "/guide/open-wise-revolut-business-uk-guide-2026",
  );
  assert.equal(
    canonicalizeInternalPath(
      "/guide/real-cost-of-uk-company-formation-for-arabs-2026",
    ),
    "/uk-company-formation-cost",
  );
});

test("guidePublicHref respects mono-locale keepers", () => {
  assert.equal(
    guidePublicHref("uk-expansion-worker-visa-guide-2026", "ar"),
    "/en/guide/uk-expansion-worker-visa-guide-2026",
  );
  assert.equal(
    guidePublicHref("uk-expansion-worker-visa-guide-2026", "en"),
    "/en/guide/uk-expansion-worker-visa-guide-2026",
  );
  // AR-only must not gain /en even when the viewing locale is English.
  assert.equal(
    guidePublicHref("uk-ltd-vs-us-llc-for-arab-founders-2026", "en"),
    "/guide/uk-ltd-vs-us-llc-for-arab-founders-2026",
  );
});

test("maps retired comparison/visa extras to formation", () => {
  assert.equal(
    canonicalizeInternalPath("/uk-visas"),
    "/uk-company-formation",
  );
  assert.equal(
    canonicalizeInternalPath("/visa-medical"),
    "/uk-company-formation",
  );
  assert.equal(
    canonicalizeInternalPath("/uk-vs-us-llc"),
    "/uk-company-formation",
  );
  assert.equal(
    canonicalizeInternalPath("/en/uk-vs-us-llc"),
    "/en/uk-company-formation",
  );
  assert.equal(
    canonicalizeInternalPath("/compare-uk-uae-usa"),
    "/uk-company-formation",
  );
});

test("strips trailing slash on /en/", () => {
  assert.equal(canonicalizeInternalPath("/en/"), "/en");
});

test("leaves language switch and wa track links alone", () => {
  assert.equal(
    shouldLeaveHrefUnchanged("/guide/foo?language=ar"),
    true,
  );
  assert.equal(
    shouldLeaveHrefUnchanged("/api/track/wa?to=x"),
    true,
  );
  assert.equal(shouldLeaveHrefUnchanged("/services"), false);
});

test("Phase 1 money-intent duplicates canonicalize to keepers", () => {
  assert.equal(canonicalizeInternalPath("/compare-packages"), "/packages");
  assert.equal(canonicalizeInternalPath("/en/compare-packages"), "/en/packages");
  assert.equal(canonicalizeInternalPath("/uk-banking"), "/business-banking");
  assert.equal(canonicalizeInternalPath("/en/uk-banking"), "/en/business-banking");
  assert.equal(canonicalizeInternalPath("/service/formation"), "/packages");
  assert.equal(canonicalizeInternalPath("/store/uk-company-formation"), "/packages");
  assert.equal(
    canonicalizeInternalPath("/guide/types-of-uk-companies-ltd-llp-plc"),
    "/company-types",
  );
  assert.equal(
    canonicalizeInternalPath("/guide/buy-ready-uk-company-arabs-2026"),
    "/ready-made-companies",
  );
  assert.equal(
    canonicalizeInternalPath("/guide/15-common-mistakes-uk-company-formation-2026"),
    "/uk-company-formation",
  );
});
