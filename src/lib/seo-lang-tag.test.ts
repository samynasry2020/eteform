import test from "node:test";
import assert from "node:assert/strict";
import { seoLangTag } from "./seo-lang-tag";

test("seoLangTag maps Montenegrin cnr to sr-ME for validators", () => {
  assert.equal(seoLangTag("cnr"), "sr-ME");
  assert.equal(seoLangTag("CNR"), "sr-ME");
});

test("seoLangTag leaves standard codes unchanged", () => {
  assert.equal(seoLangTag("ar"), "ar");
  assert.equal(seoLangTag("en"), "en");
  assert.equal(seoLangTag("hi"), "hi");
  assert.equal(seoLangTag("sr"), "sr");
});
