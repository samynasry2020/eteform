import assert from "node:assert/strict";
import test from "node:test";
import { htmlCacheHeaders } from "./public-cache-policy";

const base = {
  method: "GET",
  status: 200,
  pathname: "/nigeria",
  isRsc: false,
  isPrivate: false,
  setsCookie: false,
  allowPublicCdn: true,
};

test("anonymous public HTML may advertise a shared CDN TTL", () => {
  for (const pathname of ["/", "/nigeria", "/en/guide/example", "/en"]) {
    const headers = htmlCacheHeaders({ ...base, pathname });
    assert.match(headers.cacheControl, /public/);
    assert.match(headers.cacheControl, /s-maxage=3600/);
    assert.match(headers.cdnCacheControl, /public/);
    assert.match(headers.cdnCacheControl, /s-maxage=3600/);
    assert.doesNotMatch(headers.cacheControl, /no-store/);
    assert.doesNotMatch(headers.cdnCacheControl, /no-store/);
  }
});

test("a guide path is eligible for the same public HTML policy", () => {
  const headers = htmlCacheHeaders({ ...base, pathname: "/guide/example" });
  assert.match(headers.cdnCacheControl, /s-maxage=3600/);
});

test("HEAD is eligible for the same public HTML policy as GET", () => {
  const headers = htmlCacheHeaders({ ...base, method: "HEAD", pathname: "/" });
  assert.match(headers.cacheControl, /s-maxage=3600/);
  assert.doesNotMatch(headers.cacheControl, /no-store/);
});

test("cookies, auth paths, redirects, and RSC flights are not stored", () => {
  for (const input of [
    { ...base, setsCookie: true },
    { ...base, isPrivate: true, pathname: "/order" },
    { ...base, pathname: "/api/webhooks/stripe", isPrivate: true },
    { ...base, status: 301 },
    { ...base, isRsc: true },
    { ...base, pathname: "/login", isPrivate: true },
    { ...base, pathname: "/dashboard", isPrivate: true },
    { ...base, method: "POST" },
  ]) {
    const headers = htmlCacheHeaders(input);
    assert.equal(headers.cacheControl, "private, no-store");
    assert.equal(headers.cdnCacheControl, "no-store");
  }
});
