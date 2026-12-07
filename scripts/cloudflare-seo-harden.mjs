#!/usr/bin/env node
/**
 * Cloudflare SEO / performance / GEO harden for eteform.com
 *
 * Requires API token with at least:
 *   Zone → Zone Settings → Edit
 *   Zone → Zone → Read
 *   Zone → Cache Purge → Purge (optional)
 *   Zone → Cache Rules / Config Rules → Edit (optional, for rulesets)
 *   Zone → DNS → Edit (already have)
 *
 * Usage:
 *   CLOUDFLARE_API_TOKEN=... node scripts/cloudflare-seo-harden.mjs
 *   # or reads /root/secrets/cloudflare-api-token.txt
 *
 * Intentionally left alone:
 *   - DNS / nameservers
 *   - www → apex host redirect (see scripts/cloudflare-host-redirects.mjs:
 *     www is DNS-only; Apache 301s to https://apex. Apex keeps Always Use HTTPS.)
 *   - Polish / Mirage / WebP polish (Next already serves AVIF/WebP; CF rewrite can break)
 *   - Full cache purge (selective only after rule changes)
 */
import fs from "node:fs";

const TOKEN =
  process.env.CLOUDFLARE_API_TOKEN ||
  fs.readFileSync("/root/secrets/cloudflare-api-token.txt", "utf8").trim();
const ZONE =
  process.env.CLOUDFLARE_ZONE_ID ||
  fs.readFileSync("/root/secrets/cloudflare-zone-eteform.txt", "utf8").trim();

async function api(method, path, body) {
  const res = await fetch(`https://api.cloudflare.com/client/v4${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      "Content-Type": "application/json",
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const json = await res.json();
  return json;
}

async function setSetting(id, value) {
  const res = await api("PATCH", `/zones/${ZONE}/settings/${id}`, { value });
  const ok = !!res.success;
  const err = res.errors?.[0]?.message || "";
  console.log(
    ok ? "OK " : "FAIL",
    id,
    "=",
    typeof value === "object" ? JSON.stringify(value) : value,
    err ? `(${err})` : "",
  );
  return ok;
}

/** Long-cache hashed static assets; never poison the edge with HTML/JSON 4xx/5xx. */
const STATIC_ASSET_EXPRESSION = [
  'starts_with(http.request.uri.path, "/_next/static/")',
  'starts_with(http.request.uri.path, "/_astro/")',
  'starts_with(http.request.uri.path, "/generated/")',
  'starts_with(http.request.uri.path, "/brand/")',
  'starts_with(http.request.uri.path, "/hero/")',
  'starts_with(http.request.uri.path, "/styles/")',
  'starts_with(http.request.uri.path, "/seo/")',
].join(" or ");

const STATIC_CACHE_RULE = {
  description: "eteform-static-assets",
  expression: `(${STATIC_ASSET_EXPRESSION})`,
  action: "set_cache_settings",
  enabled: true,
  action_parameters: {
    cache: true,
    // Origin sends max-age=31536000 for versioned statics; HTML stays short elsewhere
    browser_ttl: { mode: "respect_origin" },
    edge_ttl: {
      mode: "override_origin",
      default: 31536000, // 1 year (aligned with origin immutable statics)
      status_code_ttl: [
        // Do not cache error bodies as if they were CSS/JS
        { status_code_range: { from: 400, to: 599 }, value: 0 },
      ],
    },
  },
};

/**
 * Public marketing HTML. Origin now advertises CDN-Cache-Control with
 * s-maxage for cookieless document responses (Phase 0.1); respect that TTL.
 * Eligible for all cookieless GET/HEAD (not bot-only) so curl -I acceptance
 * and anonymous crawlers can HIT. Split across rules for Free-plan limits.
 */
const HTML_ELIGIBLE_GUARD = [
  '(http.request.method eq "GET" or http.request.method eq "HEAD")',
  'not any(http.request.headers["cookie"][*] contains "=")',
  'not any(http.request.headers["rsc"][*] eq "1")',
  'not any(http.request.headers["accept"][*] contains "text/x-component")',
  'not any(http.request.headers["accept"][*] contains "text/markdown")',
].join(" and ");

const HTML_HUB_EXPRESSION = [
  'http.request.uri.path eq "/"',
  'http.request.uri.path eq "/en"',
  'starts_with(http.request.uri.path, "/packages")',
  'starts_with(http.request.uri.path, "/en/packages")',
  'starts_with(http.request.uri.path, "/store")',
  'starts_with(http.request.uri.path, "/en/store")',
  'starts_with(http.request.uri.path, "/guide")',
  'starts_with(http.request.uri.path, "/en/guide")',
  'starts_with(http.request.uri.path, "/service/")',
  'starts_with(http.request.uri.path, "/en/service/")',
  'starts_with(http.request.uri.path, "/activity/")',
  'starts_with(http.request.uri.path, "/en/activity/")',
  'starts_with(http.request.uri.path, "/about")',
  'starts_with(http.request.uri.path, "/en/about")',
  'starts_with(http.request.uri.path, "/contact")',
  'starts_with(http.request.uri.path, "/en/contact")',
  'starts_with(http.request.uri.path, "/faq")',
  'starts_with(http.request.uri.path, "/en/faq")',
].join(" or ");

const HTML_MONEY_EXPRESSION = [
  'starts_with(http.request.uri.path, "/uk-company-formation")',
  'starts_with(http.request.uri.path, "/en/uk-company-formation")',
  'starts_with(http.request.uri.path, "/stripe-path")',
  'starts_with(http.request.uri.path, "/en/stripe-path")',
  'starts_with(http.request.uri.path, "/uk-company-formation-cost")',
  'starts_with(http.request.uri.path, "/en/uk-company-formation-cost")',
  'starts_with(http.request.uri.path, "/uk-ltd-for-arabs")',
  'starts_with(http.request.uri.path, "/en/uk-ltd-for-arabs")',
  'starts_with(http.request.uri.path, "/compare-packages")',
  'starts_with(http.request.uri.path, "/en/compare-packages")',
  'starts_with(http.request.uri.path, "/compare-uk-packages")',
  'starts_with(http.request.uri.path, "/en/compare-uk-packages")',
  'starts_with(http.request.uri.path, "/annual-compliance")',
  'starts_with(http.request.uri.path, "/en/annual-compliance")',
  'starts_with(http.request.uri.path, "/uk-banking")',
  'starts_with(http.request.uri.path, "/en/uk-banking")',
  'starts_with(http.request.uri.path, "/egypt")',
  'starts_with(http.request.uri.path, "/en/egypt")',
  'starts_with(http.request.uri.path, "/uae")',
  'starts_with(http.request.uri.path, "/en/uae")',
  'starts_with(http.request.uri.path, "/saudi")',
  'starts_with(http.request.uri.path, "/en/saudi")',
  'starts_with(http.request.uri.path, "/bahrain")',
  'starts_with(http.request.uri.path, "/en/bahrain")',
].join(" or ");

/** Content hubs / secondary money pages (Next + Astro). */
const HTML_CONTENT_EXPRESSION = [
  'starts_with(http.request.uri.path, "/after-formation")',
  'starts_with(http.request.uri.path, "/en/after-formation")',
  'starts_with(http.request.uri.path, "/amazon-seller")',
  'starts_with(http.request.uri.path, "/en/amazon-seller")',
  'starts_with(http.request.uri.path, "/international-credentials")',
  'starts_with(http.request.uri.path, "/en/international-credentials")',
  'starts_with(http.request.uri.path, "/glossary")',
  'starts_with(http.request.uri.path, "/en/glossary")',
  'starts_with(http.request.uri.path, "/acsp")',
  'starts_with(http.request.uri.path, "/en/acsp")',
  'starts_with(http.request.uri.path, "/why-eteform")',
  'starts_with(http.request.uri.path, "/en/why-eteform")',
  'starts_with(http.request.uri.path, "/services/")',
  'starts_with(http.request.uri.path, "/en/services/")',
  'starts_with(http.request.uri.path, "/verify-identity")',
  'starts_with(http.request.uri.path, "/en/verify-identity")',
  'http.request.uri.path eq "/llms.txt"',
  'http.request.uri.path eq "/.well-known/llms.txt"',
  'http.request.uri.path eq "/llms-full.txt"',
  'http.request.uri.path eq "/robots.txt"',
  'http.request.uri.path eq "/sitemap.xml"',
  // Do not edge-cache /sitemaps/* — empty or retired children must 404 at origin
  // without a sticky HIT of an old empty <urlset>.
].join(" or ");

const HTML_CACHE_ACTION = {
  cache: true,
  // Respect origin CDN-Cache-Control / Cache-Control (public s-maxage=3600).
  // bypass browser_ttl was appending ", no-store" on HITs and failing Ticket 0.1.
  browser_ttl: { mode: "respect_origin" },
  edge_ttl: {
    mode: "respect_origin",
    status_code_ttl: [
      { status_code_range: { from: 400, to: 599 }, value: 0 },
    ],
  },
};

const HTML_CACHE_RULE = {
  description: "eteform-html-marketing",
  expression: `((${HTML_HUB_EXPRESSION})) and ${HTML_ELIGIBLE_GUARD}`,
  action: "set_cache_settings",
  enabled: true,
  action_parameters: { ...HTML_CACHE_ACTION },
};

const HTML_MONEY_CACHE_RULE = {
  description: "eteform-html-money",
  expression: `((${HTML_MONEY_EXPRESSION})) and ${HTML_ELIGIBLE_GUARD}`,
  action: "set_cache_settings",
  enabled: true,
  action_parameters: { ...HTML_CACHE_ACTION },
};

const HTML_CONTENT_CACHE_RULE = {
  description: "eteform-html-content",
  expression: `((${HTML_CONTENT_EXPRESSION})) and ${HTML_ELIGIBLE_GUARD}`,
  action: "set_cache_settings",
  enabled: true,
  action_parameters: { ...HTML_CACHE_ACTION },
};

function upsertRule(rules, rule) {
  const idx = rules.findIndex((r) => {
    if (r.description === rule.description) return true;
    if (
      rule.description === "eteform-static-assets" &&
      (r.expression || "").includes("/_next/static/")
    ) {
      return true;
    }
    if (
      rule.description === "eteform-html-marketing" &&
      (r.expression || "").includes("/store") &&
      !(r.expression || "").includes("/stripe-path")
    ) {
      return true;
    }
    if (
      rule.description === "eteform-html-money" &&
      (r.expression || "").includes("/stripe-path") &&
      !(r.expression || "").includes("/glossary")
    ) {
      return true;
    }
    if (
      rule.description === "eteform-html-content" &&
      (r.expression || "").includes("/glossary")
    ) {
      return true;
    }
    return false;
  });
  if (idx >= 0) {
    const prev = rules[idx];
    rules[idx] = { ...rule, id: prev.id, ref: prev.ref };
  } else {
    rules.push(rule);
  }
}

async function upsertCacheRules() {
  const list = await api("GET", `/zones/${ZONE}/rulesets`);
  if (!list.success) {
    console.log("FAIL list rulesets", list.errors?.[0]?.message || "");
    return false;
  }

  const existing = (list.result || []).find(
    (r) => r.phase === "http_request_cache_settings" && r.kind === "zone",
  );

  if (!existing) {
    const created = await api("POST", `/zones/${ZONE}/rulesets`, {
      name: "default",
      kind: "zone",
      phase: "http_request_cache_settings",
      rules: [
        STATIC_CACHE_RULE,
        HTML_CACHE_RULE,
        HTML_MONEY_CACHE_RULE,
        HTML_CONTENT_CACHE_RULE,
      ],
    });
    console.log(
      created.success ? "OK " : "FAIL",
      "cache_rules create",
      created.errors?.[0]?.message || "static+html+money+content",
    );
    return !!created.success;
  }

  const detail = await api("GET", `/zones/${ZONE}/rulesets/${existing.id}`);
  if (!detail.success) {
    console.log("FAIL get cache ruleset", detail.errors?.[0]?.message || "");
    return false;
  }

  const rules = [...(detail.result.rules || [])];
  upsertRule(rules, STATIC_CACHE_RULE);
  upsertRule(rules, HTML_CACHE_RULE);
  upsertRule(rules, HTML_MONEY_CACHE_RULE);
  upsertRule(rules, HTML_CONTENT_CACHE_RULE);

  const updated = await api("PUT", `/zones/${ZONE}/rulesets/${existing.id}`, {
    rules,
  });
  console.log(
    updated.success ? "OK " : "FAIL",
    "cache_rules upsert",
    updated.errors?.[0]?.message ||
      `rules=${(updated.result?.rules || []).length} static+html+money+content`,
  );
  return !!updated.success;
}

async function main() {
  console.log("Zone", ZONE);

  // Core HTTPS / transport (SEO + CWV)
  await setSetting("ssl", "strict");
  await setSetting("always_use_https", "on");
  await setSetting("automatic_https_rewrites", "on");
  await setSetting("tls_1_3", "on");
  await setSetting("0rtt", "on");
  await setSetting("http3", "on");
  await setSetting("brotli", "on");
  await setSetting("early_hints", "on");
  await setSetting("opportunistic_encryption", "on");
  await setSetting("ipv6", "on");
  await setSetting("websockets", "on"); // needed for some admin/realtime
  await setSetting("ip_geolocation", "on"); // useful for GEO/locale

  // HSTS (origin already sends HSTS; CF can reinforce)
  await setSetting("security_header", {
    strict_transport_security: {
      enabled: true,
      max_age: 63072000,
      include_subdomains: true,
      preload: true,
      nosniff: true,
    },
  });

  // Next/Astro: NEVER enable Rocket Loader (breaks hydration)
  await setSetting("rocket_loader", "off");
  // Email obfuscation can break mailto / structured data scrapers — keep off
  await setSetting("email_obfuscation", "off");
  // Minify can fight framework hashing / hydration — keep all off
  await setSetting("minify", { css: "off", html: "off", js: "off" });
  // Mirage rewrites images and can hurt CLS / CWV on modern stacks
  await setSetting("mirage", "off");

  // Cache defaults: respect origin Cache-Control (HTML uses short s-maxage)
  await setSetting("browser_cache_ttl", 0);
  await setSetting("security_level", "medium");

  // Hotlink: keep current protection (images still served to first-party + crawlers)
  // Do not toggle unless it starts breaking OG/social embeds.

  // Polish/WebP: leave off — Next Image already emits AVIF/WebP; CF polish can conflict.
  // (Previously script tried webp=on; free/plan + Next stack → skip intentionally.)

  console.log("\n--- Cache rules ---");
  await upsertCacheRules();

  console.log("\nLeft alone (intentional):");
  console.log("- DNS / nameservers / full purge");
  console.log("- www→apex: DNS-only www + Apache 301 (cloudflare-host-redirects.mjs)");
  console.log("- Polish / Mirage / CF WebP");
  console.log("- Hotlink protection (already on)");
  console.log("\nManual if needed:");
  console.log("- Security → Bots: allow Googlebot / Bingbot / GPTBot / ClaudeBot");
  console.log("- Do NOT enable Bot Fight Mode challenges for search/AI crawlers");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
