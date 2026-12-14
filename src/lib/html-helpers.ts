/** Escape plain text for HTML email / table templates. */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export type HtmlToPlainTextOptions = {
  /** Remove `<!-- ... -->` before tags (default true). */
  stripComments?: boolean;
  /** Collapse runs of whitespace and trim (default true). */
  collapseWhitespace?: boolean;
};

/**
 * Convert HTML markup to plain text by stripping tags (and optionally comments).
 * Does not decode entities or remove script/style *contents* beyond the tags themselves.
 */
export function htmlToPlainText(
  html: string,
  options: HtmlToPlainTextOptions = {},
): string {
  const stripComments = options.stripComments !== false;
  const collapseWhitespace = options.collapseWhitespace !== false;
  let out = html;
  if (stripComments) {
    out = out.replace(/<!--[\s\S]*?-->/g, "");
  }
  out = out.replace(/<[^>]+>/g, " ");
  if (collapseWhitespace) {
    out = out.replace(/\s+/g, " ").trim();
  }
  return out;
}

/** Escape text for XML / sitemap attributes (uses &apos; for apostrophe). */
export function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/** Currency label for contract HTML tables (GBP uses £). */
export function formatContractMoney(n: number, currency: string): string {
  const symbol = currency === "GBP" ? "£" : `${currency} `;
  return `${symbol}${Number(n).toFixed(2)}`;
}
