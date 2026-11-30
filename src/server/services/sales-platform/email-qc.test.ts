import assert from "node:assert/strict";
import test from "node:test";
import {
  contentFingerprint,
  gateOutboundSend,
  validateOutreachEmail,
} from "./email-qc";
import { assembleOutreachDraft } from "./copywriter";

test("rejects stale £226 and missing opt-out", () => {
  const bad = validateOutreachEmail({
    pipeline: "DIRECT_CUSTOMER",
    entity: "UK",
    locale: "en",
    messageObjective: "direct_sale",
    toEmail: "founder@acme.example",
    subject: "UK company",
    bodyText:
      "Hi, we form UK companies for £226 only. Guaranteed Stripe approval for everyone.",
    signatureText: "ETEFORM\nhttps://eteform.com\n09613257",
    recommendedServiceKey: "uk_company_formation",
  });
  assert.equal(bad.passed, false);
  assert.ok(bad.failures.some((f) => /226|Banned stale/i.test(f)));
  assert.ok(bad.failures.some((f) => /opt-out|STOP|unsubscribe/i.test(f)));
  assert.ok(bad.failures.some((f) => /guarantee|Banned promise/i.test(f)));
});

test("rejects UK credentials on UAE entity copy", () => {
  const bad = validateOutreachEmail({
    pipeline: "DIRECT_CUSTOMER",
    entity: "UAE",
    locale: "en",
    messageObjective: "direct_sale",
    toEmail: "a@example.com",
    subject: "UAE setup",
    bodyText:
      "We can help with your Dubai free zone. Reply STOP if not relevant.",
    signatureText: "Eteform.com Ltd 09613257 VAT GB389288918\nhttps://eteform.com",
    complianceFooter: "reply STOP",
    recommendedServiceKey: "uae_company_formation",
  });
  assert.equal(bad.passed, false);
  assert.ok(bad.failures.some((f) => /UAE outreach must not cite UK/i.test(f)));
});

test("assembled draft with formation facts passes QC in dry-run gate", () => {
  const draft = assembleOutreachDraft({
    pipeline: "DIRECT_CUSTOMER",
    entity: "UK",
    locale: "en",
    messageObjective: "direct_sale",
    toEmail: "founder@acme.example",
    fullName: "Ada Lovelace",
    companyName: "Acme Trading",
    recommendedServiceKey: "uk_company_formation",
    buyingIntentEvidence:
      "Acme announced plans to incorporate a UK Ltd for European clients.",
    contactReason:
      "Saw your UK expansion note and thought registered formation support may help.",
  });
  assert.equal(draft.qc.passed, true, draft.qc.failures.join("; "));

  const fp = contentFingerprint({
    toEmail: draft.asOutreachInput.toEmail,
    subject: draft.subject,
    bodyText: draft.bodyText,
  });
  const gate = gateOutboundSend({
    ...draft.asOutreachInput,
    approved: true,
    contentFingerprintAtApproval: fp,
    currentContentFingerprint: fp,
    suppressed: false,
    dryRun: true,
    emergencyPause: false,
  });
  assert.equal(gate.allowed, false);
  assert.deepEqual(gate.failures, ["dry_run"]);
});

test("content change after approval requires re-approval", () => {
  const base = assembleOutreachDraft({
    pipeline: "DIRECT_CUSTOMER",
    entity: "UK",
    locale: "en",
    messageObjective: "direct_sale",
    toEmail: "founder@acme.example",
    fullName: "Ada",
    companyName: "Acme",
    recommendedServiceKey: "uk_registered_office",
    buyingIntentEvidence: "Need a UK registered office address for an existing Ltd.",
    contactReason: "Existing UK company needing statutory address support.",
  });
  assert.equal(base.qc.passed, true, base.qc.failures.join("; "));
  const fp1 = contentFingerprint({
    toEmail: base.asOutreachInput.toEmail,
    subject: base.subject,
    bodyText: base.bodyText,
  });
  const gate = gateOutboundSend({
    ...base.asOutreachInput,
    bodyText: base.bodyText + "\nP.S. extra",
    approved: true,
    contentFingerprintAtApproval: fp1,
    currentContentFingerprint: contentFingerprint({
      toEmail: base.asOutreachInput.toEmail,
      subject: base.subject,
      bodyText: base.bodyText + "\nP.S. extra",
    }),
    suppressed: false,
    dryRun: false,
    emergencyPause: false,
  });
  assert.equal(gate.allowed, false);
  assert.ok(gate.failures.some((f) => /re-approval/i.test(f)));
});
