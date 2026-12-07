/**
 * HTML cache headers for middleware.
 *
 * Locale is path-based (`/` = AR, `/en` = EN), so the Cloudflare URL-only key
 * does not mix languages. We still refuse shared CDN TTLs when middleware is
 * about to Set-Cookie, when the request is an RSC flight, on private/auth
 * routes, or on redirects — those responses must not be shared.
 *
 * Public, cookieless document GETs may advertise a short shared TTL so
 * Cloudflare can serve HIT for crawlers and anonymous visitors (Phase 0.1).
 */
export type HtmlCacheHeaders = {
  cacheControl: string;
  cdnCacheControl: string;
};

const NO_STORE: HtmlCacheHeaders = {
  cacheControl: "private, no-store",
  cdnCacheControl: "no-store",
};

/** Brief Ticket 0.1 defaults — developer discretion within public caching. */
const PUBLIC_HTML: HtmlCacheHeaders = {
  cacheControl: "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400",
  cdnCacheControl:
    "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400",
};

export function htmlCacheHeaders(input: {
  method: string;
  status: number;
  pathname: string;
  isRsc: boolean;
  isPrivate: boolean;
  setsCookie: boolean;
  allowPublicCdn: boolean;
}): HtmlCacheHeaders {
  const method = input.method.toUpperCase();
  // HEAD must match GET — acceptance and many crawlers probe with curl -I.
  const isDocumentMethod = method === "GET" || method === "HEAD";

  if (
    input.isRsc ||
    input.isPrivate ||
    input.setsCookie ||
    (input.status >= 300 && input.status < 400) ||
    !isDocumentMethod
  ) {
    return NO_STORE;
  }

  // Only finished 200s. Middleware cannot see a later notFound(); keep TTL
  // modest so a rare sticky 404 ages out within an hour at the edge.
  if (input.status !== 200) {
    return NO_STORE;
  }

  void input.pathname;
  void input.allowPublicCdn;
  return PUBLIC_HTML;
}
