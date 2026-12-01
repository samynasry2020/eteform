import test from "node:test";
import assert from "node:assert/strict";
import {
  isFormationHeadTermOwnerPath,
  sanitizeOwnedFormationHeadDescription,
  sanitizeOwnedFormationHeadTitle,
} from "./head-term-sanitize";
import { getHomeFinalCopy } from "./home-final-copy";
import { activities } from "./activities";
import { countries } from "./countries";
import { ensureMetaDescription } from "./seo";

test("homepage owns the bare commercial head term", () => {
  assert.equal(isFormationHeadTermOwnerPath("/"), true);
  assert.equal(isFormationHeadTermOwnerPath("/en"), true);
  assert.equal(isFormationHeadTermOwnerPath("/egypt"), false);
  assert.equal(isFormationHeadTermOwnerPath("/activity/amazon-ecommerce"), false);

  const ar = getHomeFinalCopy("ar");
  const en = getHomeFinalCopy("en");
  assert.equal(ar.seoTitle.includes("تأسيس شركة في بريطانيا"), true);
  assert.equal(/uk company formation/i.test(en.seoTitle), true);
  assert.equal(
    sanitizeOwnedFormationHeadTitle(ar.seoTitle, "/", "ar"),
    ar.seoTitle,
  );
});

test("activity titles do not keep the bare Arabic or English head term", () => {
  assert.ok(activities.length > 40, "expected the local activity catalog");
  for (const page of activities) {
    const title = sanitizeOwnedFormationHeadTitle(
      page.seoTitle,
      `/activity/${page.slug}`,
      "ar",
    );
    const h1 = sanitizeOwnedFormationHeadTitle(
      page.h1,
      `/activity/${page.slug}`,
      "ar",
    );
    assert.equal(title.includes("تأسيس شركة في بريطانيا"), false, page.slug);
    assert.equal(title.includes("تأسيس شركة بريطانية"), false, page.slug);
    assert.equal(h1.includes("تأسيس شركة في بريطانيا"), false, page.slug);
    assert.equal(h1.includes("تأسيس شركة بريطانية"), false, page.slug);
  }
});

test("country titles stay geo-led and sanitizer keeps من-prefix or من-suffix forms", () => {
  for (const country of countries.slice(0, 40)) {
    const title = sanitizeOwnedFormationHeadTitle(
      country.title,
      `/${country.slug}`,
      "ar",
    );
    if (title.includes("تأسيس شركة بريطانية") || title.includes("تأسيس شركة في بريطانيا")) {
      assert.match(
        title,
        /(^من\s+)|(\sمن\s+)/,
        `${country.slug}: ${title}`,
      );
    }
  }
});

test("egypt UK-from-Egypt commercial title keeps the geo head term", () => {
  assert.equal(
    sanitizeOwnedFormationHeadTitle(
      "تأسيس شركة بريطانية من مصر عن بعد | ETEFORM",
      "/egypt",
      "ar",
    ),
    "تأسيس شركة بريطانية من مصر عن بعد | ETEFORM",
  );
  assert.equal(
    sanitizeOwnedFormationHeadTitle(
      "UK Company Formation from Egypt | ETEFORM",
      "/egypt",
      "en",
    ),
    "UK Company Formation from Egypt | ETEFORM",
  );
});

test("meta padding no longer injects the commercial head term", () => {
  const padded = ensureMetaDescription("عنوان لندن للسنة الأولى.", "ar");
  assert.equal(padded.includes("تأسيس شركة بريطانية"), false);
  assert.equal(padded.includes("تأسيس شركة في بريطانيا"), false);
});

test("bare activity-style titles are rewritten", () => {
  assert.equal(
    sanitizeOwnedFormationHeadTitle(
      "تأسيس شركة بريطانية لليوتيوبرز | باقة £450",
      "/activity/youtube-creators",
      "ar",
    ).includes("تأسيس شركة بريطانية"),
    false,
  );
  assert.equal(
    sanitizeOwnedFormationHeadTitle(
      "UK company formation for Amazon sellers",
      "/activity/amazon-ecommerce",
      "en",
    ).toLowerCase().includes("uk company formation"),
    false,
  );
});

test("non-owner descriptions drop bare head stuffing", () => {
  const out = sanitizeOwnedFormationHeadDescription(
    "تأسيس شركة في بريطانيا عن بُعد مع دعم عربي.",
    "/guide/some-slug",
    "ar",
  );
  assert.equal(out.includes("تأسيس شركة في بريطانيا"), false);
});
