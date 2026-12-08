/**
 * Head-term merge (25 Nov 2026, MERGE-301.csv): links inside WordPress / DB / local-guide copy that
 * point at a merged duplicate guide are repointed to the country page it 301s to (same language),
 * so readers and crawlers never take the redirect hop. Anchor text is left exactly as written.
 * Held Gulf guides (Oman, Kuwait, Qatar, Bahrain) are not touched while their 301s are held.
 * Render-time only: no WordPress DB write. Remove the line in ./index.ts to revert.
 */
import { headTermMergeHref } from "@/lib/head-term-merge-301-2026-11-25";

const HTML_HREF = /(href=["'])((?:https:\/\/eteform\.com)?\/(?:en\/)?guide\/[^"'?#]+\/?)(["'])/gi;
const MD_LINK = /(\]\()((?:https:\/\/eteform\.com)?\/(?:en\/)?guide\/[^)\s?#]+\/?)(\))/gi;

export function repointHeadTermMergedGuideLinks(s: string): string {
  if (!s || !s.includes("/guide/")) return s;
  return s
    .replace(HTML_HREF, (whole, a: string, href: string, b: string) => {
      const next = headTermMergeHref(href);
      return next === href ? whole : `${a}${next}${b}`;
    })
    .replace(MD_LINK, (whole, a: string, href: string, b: string) => {
      const next = headTermMergeHref(href);
      return next === href ? whole : `${a}${next}${b}`;
    });
}
