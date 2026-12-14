import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import {
  localBusinessJsonLd,
  organizationJsonLd,
  professionalServiceJsonLd,
} from "./json-ld";

test("machine-readable business nodes are not a walk-in LocalBusiness", () => {
  for (const locale of ["ar", "en"] as const) {
    for (const node of [
      localBusinessJsonLd(locale),
      professionalServiceJsonLd(locale),
      organizationJsonLd(locale),
    ]) {
      const raw = JSON.stringify(node);
      assert.equal(raw.includes("LocalBusiness"), false);
      assert.equal(raw.includes("OpeningHoursSpecification"), false);
      assert.equal(raw.includes("GeoCoordinates"), false);
    }
    // Registered office address lives on the Organization / localBusiness nodes.
    for (const node of [localBusinessJsonLd(locale), organizationJsonLd(locale)]) {
      assert.equal(
        JSON.stringify(node).includes("5th Floor, 167-169 Great Portland Street"),
        true,
      );
    }
  }
  const address = organizationJsonLd("en").address as { description?: string };
  assert.equal(address.description, "Registered office");
});

test("package offer amounts stay on the organization catalog", () => {
  const catalog = professionalServiceJsonLd("en").hasOfferCatalog as {
    itemListElement: Array<{ price: string }>;
  };
  assert.deepEqual(
    catalog.itemListElement.map((item) => item.price),
    ["450", "650", "850", "1600"],
  );
});

test("tag manager load does not grant storage", () => {
  const src = readFileSync(new URL("./deferred-gtm.tsx", import.meta.url), "utf8");
  assert.equal(src.includes('gtag("consent"'), false);
  assert.equal(src.includes("ad_storage"), false);
});
