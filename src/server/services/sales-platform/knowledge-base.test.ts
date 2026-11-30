import assert from "node:assert/strict";
import test from "node:test";
import {
  findUnapprovedPriceMentions,
  formatPriceClaim,
  getServiceFact,
  getStaticSalesKnowledge,
} from "./knowledge-base";

test("UK formation fact uses £450 service + £100 CH", () => {
  const s = getServiceFact("uk_company_formation", "UK");
  assert.ok(s);
  assert.equal(s!.serviceFee, 450);
  assert.equal(s!.governmentFee, 100);
  const claim = formatPriceClaim(s!);
  assert.ok(claim && claim.includes("450") && claim.includes("100"));
});

test("bannedPromises include guarantee language", () => {
  const kb = getStaticSalesKnowledge();
  assert.ok(kb.bannedPromises.some((p) => /stripe/i.test(p)));
});

test("findUnapprovedPriceMentions flags £226", () => {
  const s = getServiceFact("uk_company_formation", "UK");
  const fails = findUnapprovedPriceMentions("Our fee is only £226", s);
  assert.ok(fails.length > 0);
});
