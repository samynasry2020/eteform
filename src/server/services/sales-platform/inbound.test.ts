import assert from "node:assert/strict";
import test from "node:test";
import {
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

test("global suppression requires draft bind or authPass", () => {
  const spoof = evaluateInboundTrust({
    fromEmail: "victim@example.com",
    draftBound: false,
    authPass: false,
    hasPriorOutbound: true,
  });
  assert.equal(spoof.allowLeadMutation, true);
  assert.equal(spoof.allowGlobalSuppression, false);

  const trusted = evaluateInboundTrust({
    fromEmail: "victim@example.com",
    draftBound: true,
    authPass: false,
    hasPriorOutbound: true,
  });
  assert.equal(trusted.allowGlobalSuppression, true);

  const auth = evaluateInboundTrust({
    fromEmail: "victim@example.com",
    draftBound: false,
    authPass: true,
    hasPriorOutbound: true,
  });
  assert.equal(auth.allowGlobalSuppression, true);

  const cold = evaluateInboundTrust({
    fromEmail: "stranger@example.com",
    draftBound: false,
    authPass: false,
    hasPriorOutbound: false,
  });
  assert.equal(cold.allowLeadMutation, false);
});
