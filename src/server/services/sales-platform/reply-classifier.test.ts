import assert from "node:assert/strict";
import test from "node:test";
import { classifyInboundReply } from "./reply-classifier";
import {
  analyzeDmarcRecord,
  analyzeSpfRecord,
  buildDnsAuditReport,
} from "./dns-audit";
import { addBusinessDays } from "./business-days";

test("classifies unsubscribe and stops follow-ups", () => {
  const r = classifyInboundReply({
    subject: "Re: UK company",
    bodyText: "Please unsubscribe me from this list.",
  });
  assert.equal(r.category, "UNSUBSCRIBE");
  assert.equal(r.stopFollowUps, true);
  assert.equal(r.leadStatus, "UNSUBSCRIBED");
});

test("standalone STOP unsubscribes", () => {
  const r = classifyInboundReply({ bodyText: "STOP" });
  assert.equal(r.category, "UNSUBSCRIBE");
});

test("please stop by is meeting language, not unsubscribe", () => {
  const r = classifyInboundReply({
    subject: "Re: UK company",
    bodyText: "Please stop by our office next week so we can talk.",
  });
  assert.notEqual(r.category, "UNSUBSCRIBE");
});

test("please stop emailing still unsubscribes", () => {
  const r = classifyInboundReply({
    bodyText: "Please stop emailing me.",
  });
  assert.equal(r.category, "UNSUBSCRIBE");
});

test("quoted compliance footer with interested reply is not unsubscribe", () => {
  const r = classifyInboundReply({
    subject: "Re: UK company formation — Acme",
    bodyText: [
      "Interested — please send pricing.",
      "",
      "On Mon, someone wrote:",
      "> Hi Ada,",
      "> If this is not relevant, reply STOP and we will not contact you again.",
      "> https://eteform.com",
    ].join("\n"),
  });
  assert.equal(r.category, "INTERESTED");
  assert.notEqual(r.category, "UNSUBSCRIBE");
});

test("classifies interested Arabic reply", () => {
  const r = classifyInboundReply({
    bodyText: "مهتم، أرسل عرض السعر من فضلك",
  });
  assert.equal(r.category, "INTERESTED");
  assert.equal(r.stopFollowUps, true);
});

test("business days skip weekends", () => {
  // Friday 2026-11-27 UTC
  const fri = new Date(Date.UTC(2026, 10, 27, 12, 0, 0));
  const next = addBusinessDays(fri, 1);
  assert.equal(next.getUTCDay(), 1); // Monday
});

test("SPF/DMARC analyzers are read-only and flag weak policy", () => {
  assert.equal(analyzeSpfRecord(null).status, "fail");
  assert.equal(analyzeDmarcRecord("v=DMARC1; p=none;").status, "warn");
  const report = buildDnsAuditReport({
    domain: "eteform.com",
    spfTxt: "v=spf1 include:_spf.example ~all",
    dmarcTxt: "v=DMARC1; p=quarantine;",
    dkim: [{ selector: "default", txt: null }],
  });
  assert.equal(report.dnsChangesAllowed, false);
  assert.ok(report.findings.some((f) => f.check === "POLICY"));
});
