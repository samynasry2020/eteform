/**
 * Lightweight checkout spam heuristics for public forms.
 * Used to reject promo/URL floods without blocking real clients.
 */

const SPAM_RE =
  /https?:\/\/|www\.|share\.google|promo\s*code|free\s*code|bonus|claim\s*bonus|grab\s*--|3000\s*\$|\$3[,.]?0{2,3}|usecode|promocode|🎁|🚀|➜|▶|→|🔗/i;

export function looksLikeCheckoutSpamText(
  raw: string | null | undefined,
): boolean {
  const text = String(raw ?? "").trim();
  if (!text) return false;
  if (SPAM_RE.test(text)) return true;
  // Dense symbol / emoji promo lines
  const nonLetters = (text.match(/[^A-Za-z0-9\s.,'\-]/g) || []).length;
  if (text.length >= 20 && nonLetters / text.length > 0.25) return true;
  return false;
}

export function looksLikeCheckoutSpamName(
  name: string | null | undefined,
): boolean {
  return looksLikeCheckoutSpamText(name);
}
