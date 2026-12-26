import test from "node:test";
import assert from "node:assert/strict";
import { getHomeFinalCopy } from "./home-final-copy";
import { readFileSync } from "node:fs";
import { join } from "node:path";

test("homepage stays a services hub and does not own the formation head term", () => {
  const ar = getHomeFinalCopy("ar");
  const en = getHomeFinalCopy("en");
  assert.equal(ar.seoTitle.includes("تأسيس شركة في بريطانيا"), false);
  assert.equal(ar.h1.includes("تأسيس شركة في بريطانيا"), false);
  assert.equal(ar.h1.includes("تأسيس شركة بريطانية"), false);
  assert.equal(/uk company formation/i.test(en.seoTitle), false);
  assert.equal(/uk company formation/i.test(en.h1), false);
});

test("homepage page.tsx metadata uses content seoTitle", () => {
  const src = readFileSync(
    join(process.cwd(), "src/app/(marketing)/page.tsx"),
    "utf8",
  );
  assert.equal(src.includes("const title = c.seoTitle"), true);
});
