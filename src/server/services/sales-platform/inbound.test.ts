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

test("Authentication-Results require From alignment; SPF alone is insufficient", () => {
  assert.equal(authenticationResultsPass(null, "a@example.com"), false);
  assert.equal(
    authenticationResultsPass("mx.example; spf=pass smtp.mailfrom=other@x.com", "victim@example.com"),
    false,
  );
  assert.equal(
    authenticationResultsPass(
      "mx.example; spf=pass; dmarc=fail; dkim=pass header.d=attacker.test",
      "victim@example.com",
    ),
    false,
  );
  assert.equal(
    authenticationResultsPass(
      "mx.example; dkim=pass header.d=example.com",
      "victim@example.com",
    ),
    true,
  );
  assert.equal(
    authenticationResultsPass(
      "mx.example; dmarc=pass header.from=example.com",
      "victim@example.com",
    ),
    true,
  );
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
