import test from "node:test";
import assert from "node:assert/strict";
import { getHomeFinalCopy } from "./home-final-copy";
import { getUkCompanyFormationLanding } from "./uk-company-formation-landing";
import { getEgyptUkFormationContent } from "./egypt-uk-formation";
import { getPriorityCountryCopy } from "./country-priority-copy";
import { sanitizeOwnedFormationHeadTitle } from "./head-term-sanitize";

test("money URL AR titles keep ownership rules and surface price for CTR", () => {
  const home = getHomeFinalCopy("ar");
  assert.match(home.seoTitle, /تأسيس شركة في بريطانيا/);
  assert.match(home.seoTitle, /£450/);
  assert.equal(
    sanitizeOwnedFormationHeadTitle(home.seoTitle, "/", "ar"),
    home.seoTitle,
  );

  const formation = getUkCompanyFormationLanding("ar");
  assert.match(formation.seoTitle, /لغير المقيمين/);
  assert.match(formation.seoTitle, /£450/);
  assert.equal(
    sanitizeOwnedFormationHeadTitle(
      formation.seoTitle,
      "/uk-company-formation",
      "ar",
    ),
    formation.seoTitle,
  );

  const egypt = getEgyptUkFormationContent("ar");
  assert.match(egypt.seoTitle, /^من مصر:/);
  assert.match(egypt.seoTitle, /£550/);

  const saudi = getPriorityCountryCopy("saudi");
  assert.ok(saudi);
  assert.match(saudi!.titleAr!, /^من السعودية:/);
  assert.match(saudi!.titleAr!, /£450/);
  assert.match(saudi!.titleAr!, /تأسيس شركة بريطانية/);
});

test("money URL EN titles include from-price CTR hooks", () => {
  const home = getHomeFinalCopy("en");
  assert.match(home.seoTitle, /UK Company Formation/i);
  assert.match(home.seoTitle, /£450/);

  const formation = getUkCompanyFormationLanding("en");
  assert.match(formation.seoTitle, /Non-Residents/i);
  assert.match(formation.seoTitle, /£450/);

  const egypt = getEgyptUkFormationContent("en");
  assert.match(egypt.seoTitle, /From Egypt/i);
  assert.match(egypt.seoTitle, /£550/);

  const saudi = getPriorityCountryCopy("saudi");
  assert.match(saudi!.titleEn!, /From Saudi/i);
  assert.match(saudi!.titleEn!, /£450/);
});
