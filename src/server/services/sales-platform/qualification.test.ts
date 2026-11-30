import assert from "node:assert/strict";
import test from "node:test";
import { matchPrimaryService, qualifyLead } from "./qualification";

test("disqualifies suppressed and unsubscribed leads regardless of score", () => {
  const suppressed = qualifyLead({
    pipeline: "DIRECT_CUSTOMER",
    entity: "UK",
    email: "a@example.com",
    buyingIntentEvidence: "Looking to incorporate a UK Ltd next month for Stripe",
    researchSourceUrls: ["https://example.com/news"],
    jobTitle: "Founder",
    suppressed: true,
    researchConfidence: 90,
  });
  assert.equal(suppressed.eligible, false);
  assert.equal(suppressed.disqualifyReason, "suppressed");

  const unsub = qualifyLead({
    pipeline: "DIRECT_CUSTOMER",
    entity: "UK",
    email: "a@example.com",
    buyingIntentEvidence: "Looking to incorporate a UK Ltd next month for Stripe",
    researchSourceUrls: ["https://example.com/news"],
    jobTitle: "Founder",
    unsubscribed: true,
    researchConfidence: 90,
  });
  assert.equal(unsub.disqualifyReason, "unsubscribed");
});

test("rejects competing formation providers without separate need evidence", () => {
  const r = qualifyLead({
    pipeline: "DIRECT_CUSTOMER",
    entity: "UK",
    email: "sales@rival-formation.example",
    jobTitle: "CEO",
    buyingIntentEvidence: "We offer company formation packages in the UK",
    researchSourceUrls: ["https://rival-formation.example"],
    isCompetingFormationProvider: true,
    researchConfidence: 80,
  });
  assert.equal(r.eligible, false);
  assert.equal(r.disqualifyReason, "competitor_without_need");
});

test("qualifies a founder with formation intent and sources", () => {
  const r = qualifyLead({
    pipeline: "DIRECT_CUSTOMER",
    entity: "UK",
    email: "founder@acme.example",
    emailVerifiedAt: new Date(),
    emailSource: "company website contact page",
    jobTitle: "Founder",
    companyName: "Acme Trading",
    buyingIntentEvidence:
      "Announced expanding into the UK market and seeking company formation support",
    contactReason: "Public expansion announcement into UK",
    researchSourceUrls: ["https://news.example/acme-uk"],
    recommendedServiceKey: "uk_company_formation",
    researchConfidence: 75,
  });
  assert.equal(r.status, "QUALIFIED");
  assert.equal(r.eligible, true);
  assert.ok(r.leadScore >= 55);
});

test("matchPrimaryService prefers admin services over generic formation", () => {
  assert.equal(
    matchPrimaryService("Need a UK registered office address renewal", "UK"),
    "uk_registered_office",
  );
  assert.equal(
    matchPrimaryService("CS01 confirmation statement overdue", "UK"),
    "uk_confirmation_statement",
  );
  assert.equal(
    matchPrimaryService("Want to incorporate a new Ltd at Companies House", "UK"),
    "uk_company_formation",
  );
});
