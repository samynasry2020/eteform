import test from "node:test";
import assert from "node:assert/strict";
import { pageSocialMeta } from "./seo";

test("pageSocialMeta keeps og:url aligned with canonical when query is set", () => {
  const meta = pageSocialMeta({
    title: "Guide hub",
    description:
      "Practical articles for UK company owners abroad covering tax banking and compliance.",
    url: "/guide",
    locale: "ar",
    query: "page=2",
  });
  const ogUrl =
    meta.openGraph && typeof meta.openGraph === "object"
      ? String((meta.openGraph as { url?: string }).url || "")
      : "";
  assert.equal(ogUrl, String(meta.alternates?.canonical || ""));
  assert.match(ogUrl, /\/guide\?page=2$/);
});

test("pageSocialMeta EN pagination keeps og:url with /en prefix and query", () => {
  const meta = pageSocialMeta({
    title: "Guide hub",
    description:
      "Practical articles for UK company owners abroad covering tax banking and compliance.",
    url: "/guide",
    locale: "en",
    query: "page=3",
  });
  const ogUrl =
    meta.openGraph && typeof meta.openGraph === "object"
      ? String((meta.openGraph as { url?: string }).url || "")
      : "";
  assert.equal(ogUrl, String(meta.alternates?.canonical || ""));
  assert.match(ogUrl, /\/en\/guide\?page=3$/);
});
