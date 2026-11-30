import assert from "node:assert/strict";
import test from "node:test";
import {
  authenticationResultsPass,
  evaluateInboundTrust,
  extractMessageIds,
  isValidEmailAddress,
} from "./inbound-trust";

test("rejects invalid from emails", () => {
  assert.equal(isValidEmailAddress("not-an-email"), false);
  assert.equal(isValidEmailAddress("a@b.co"), true);
});

test("extracts message-ids from reply headers", () => {
  assert.deepEqual(extractMessageIds("<abc@x>; <def@y>"), ["abc@x", "def@y"]);
});

test("parses Authentication-Results instead of trusting a boolean", () => {
  assert.equal(authenticationResultsPass(null), false);
  assert.equal(authenticationResultsPass("mx.example; spf=pass smtp.mailfrom=a@b"), true);
  assert.equal(authenticationResultsPass("mx.example; dkim=pass header.d=b"), true);
  assert.equal(authenticationResultsPass("mx.example; spf=fail; dkim=fail"), false);
});

test("lead mutation requires draft bind or verified auth results", () => {
  const spoofAfterSend = evaluateInboundTrust({
    fromEmail: "victim@example.com",
    draftBound: false,
    authVerified: false,
    hasPriorOutbound: true,
  });
  assert.equal(spoofAfterSend.allowLeadMutation, false);
  assert.equal(spoofAfterSend.allowGlobalSuppression, false);
  assert.equal(spoofAfterSend.reason, "unauthenticated_after_outbound");

  const draftBound = evaluateInboundTrust({
    fromEmail: "victim@example.com",
    draftBound: true,
    authVerified: false,
    hasPriorOutbound: true,
  });
  assert.equal(draftBound.allowLeadMutation, true);
  assert.equal(draftBound.allowGlobalSuppression, true);

  const authOk = evaluateInboundTrust({
    fromEmail: "victim@example.com",
    draftBound: false,
    authVerified: true,
    hasPriorOutbound: true,
  });
  assert.equal(authOk.allowLeadMutation, true);
});
