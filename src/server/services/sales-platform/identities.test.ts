import assert from "node:assert/strict";
import test from "node:test";
import { detectIdentityMix, getSalesIdentity } from "./identities";

test("UK and UAE identities stay separate", () => {
  const uk = getSalesIdentity("UK");
  const uae = getSalesIdentity("UAE");
  assert.equal(uk.companiesHouseNumber, "09613257");
  assert.equal(uae.companiesHouseNumber, null);
  assert.equal(uk.primaryDomain, "eteform.com");
  assert.equal(uae.primaryDomain, "eteform.ae");
});

test("detectIdentityMix catches UK numbers on UAE copy", () => {
  const fails = detectIdentityMix("CH 09613257 VAT GB389288918", "UAE");
  assert.ok(fails.length > 0);
});
