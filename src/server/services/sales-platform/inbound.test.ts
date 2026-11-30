import assert from "node:assert/strict";
import test from "node:test";
import {
  authenticationResultsPass,
  domainsAligned,
  evaluateInboundTrust,
  extractMessageIds,
  isRegistrableDomain,
  isValidEmailAddress,
} from "./inbound-trust";

test("rejects invalid from emails", () => {
  assert.equal(isValidEmailAddress("not-an-email"), false);
  assert.equal(isValidEmailAddress("a@b.co"), true);
});

test("extracts message-ids from reply headers", () => {
  assert.deepEqual(extractMessageIds("<abc@x>; <def@y>"), ["abc@x", "def@y"]);
});

test("domainsAligned rejects public-suffix parents", () => {
  assert.equal(isRegistrableDomain("com"), false);
  assert.equal(isRegistrableDomain("co.uk"), false);
  assert.equal(isRegistrableDomain("example.com"), true);
  assert.equal(isRegistrableDomain("firm.co.uk"), true);
  assert.equal(domainsAligned("com", "example.com"), false);
  assert.equal(domainsAligned("co.uk", "firm.co.uk"), false);
  assert.equal(domainsAligned("example.com", "example.com"), true);
  assert.equal(domainsAligned("mail.example.com", "example.com"), true);
});

test("Authentication-Results require From alignment; SPF alone is insufficient", () => {
  assert.equal(authenticationResultsPass(null, "a@example.com"), false);
  assert.equal(
    authenticationResultsPass(
      "mx.example; spf=pass smtp.mailfrom=other@x.com",
      "victim@example.com",
    ),
    false,
  );
  assert.equal(
    authenticationResultsPass(
      "mx.example; spf=pass; dmarc=fail; dkim=pass header.d=attacker.test",
      "victim@example.com",
    ),
    false,
  );
  // Bare dmarc=pass without header.from
  assert.equal(
    authenticationResultsPass("mx.example; dmarc=pass", "victim@example.com"),
    false,
  );
  // Public-suffix DKIM parent
  assert.equal(
    authenticationResultsPass(
      "mx.example; dkim=pass header.d=com",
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

test("lead mutation vs global suppression trust split", () => {
  const spoofAfterSend = evaluateInboundTrust({
    fromEmail: "victim@example.com",
    draftBound: false,
    authVerified: false,
    hasPriorOutbound: true,
  });
  assert.equal(spoofAfterSend.allowLeadMutation, false);
  assert.equal(spoofAfterSend.allowGlobalSuppression, false);

  const draftBound = evaluateInboundTrust({
    fromEmail: "victim@example.com",
    draftBound: true,
    authVerified: false,
    hasPriorOutbound: true,
  });
  assert.equal(draftBound.allowLeadMutation, true);
  assert.equal(draftBound.allowGlobalSuppression, true);

  const authOnly = evaluateInboundTrust({
    fromEmail: "victim@example.com",
    draftBound: false,
    authVerified: true,
    hasPriorOutbound: true,
  });
  assert.equal(authOnly.allowLeadMutation, true);
  // Auth alone must not write shared ProspectSuppression
  assert.equal(authOnly.allowGlobalSuppression, false);
});
