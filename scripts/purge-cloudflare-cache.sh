#!/usr/bin/env bash
# purge-cloudflare-cache.sh — Purge the eteform.com zone's CDN cache.
# Called at the end of a deploy so stale HTML can no longer reference
# hashed JS/CSS chunks that the new build just removed from disk.
set -euo pipefail

CF_TOKEN_FILE="${CF_TOKEN_FILE:-/root/secrets/cloudflare-api-token.txt}"
CF_ZONE_FILE="${CF_ZONE_FILE:-/root/secrets/cloudflare-zone-eteform.txt}"

if [[ ! -f "$CF_TOKEN_FILE" || ! -f "$CF_ZONE_FILE" ]]; then
  echo "⚠️  Cloudflare credentials not found — skipping cache purge" >&2
  exit 0
fi

CF_TOKEN="$(cat "$CF_TOKEN_FILE")"
CF_ZONE="$(cat "$CF_ZONE_FILE")"

RESPONSE=$(curl -s -X POST "https://api.cloudflare.com/client/v4/zones/$CF_ZONE/purge_cache" \
  -H "Authorization: Bearer $CF_TOKEN" \
  -H "Content-Type: application/json" \
  --data '{"purge_everything":true}')

if echo "$RESPONSE" | grep -Eq '"success"[[:space:]]*:[[:space:]]*true'; then
  echo "✅ Cloudflare cache purged"
else
  echo "⚠️  Cloudflare cache purge failed: $RESPONSE" >&2
fi
