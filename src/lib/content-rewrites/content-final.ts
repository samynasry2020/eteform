/**
 * CONTENT-FINAL.md (12 Nov 2026), items C1–C8 + the four review deletions, for
 * WordPress guides. Applied at render time on the raw post (before the other
 * content rewriters) so the shared DB stays untouched; ships and rolls back
 * with the code. Ops come from content-final-data.ts (generated from
 * work/cf/edits.py). Old strings are matched on visible text, tag-aware.
 */
import type { GuidePost } from "@/lib/guide-types";
import { CONTENT_FINAL_WP_OPS, CONTENT_FINAL_SEO_TITLES, type ContentFinalOp } from "./content-final-data";

const NOTE_HTML =
  '<p class="eteform-compare-note">اختر من <a href="/packages">الباقات</a> أو ابدأ <a href="/order">طلب التأسيس</a>. اقرأ عن مسار التحقق في <a href="/acsp">صفحة ACSP</a>.</p>';

const ENTITIES: Record<string, string> = {
  nbsp: " ", amp: "&", quot: '"', apos: "'", lt: "<", gt: ">", laquo: "«", raquo: "»",
  ndash: "–", mdash: "—", rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“", hellip: "…",
};

type VisMap = { text: string; start: number[]; end: number[] };

/** Visible text of an HTML string, whitespace-collapsed, <br> = " ⏎ ", with source offsets. */
function visibleMap(html: string): VisMap {
  const chars: string[] = [];
  const start: number[] = [];
  const end: number[] = [];
  const push = (c: string, s: number, e: number) => {
    const ws = /\s/.test(c);
    if (ws) {
      if (!chars.length || chars[chars.length - 1] === " ") return;
      chars.push(" "); start.push(s); end.push(e);
      return;
    }
    chars.push(c); start.push(s); end.push(e);
  };
  let i = 0;
  while (i < html.length) {
    const c = html[i];
    if (c === "<") {
      const j = html.indexOf(">", i);
      if (j < 0) { push(c, i, i + 1); i++; continue; }
      const tag = html.slice(i + 1, j).trim().toLowerCase();
      if (/^br\b/.test(tag)) {
        push(" ", i, j + 1); push("⏎", i, j + 1); push(" ", i, j + 1);
      } else if (/^\/?(p|h[1-6]|li|ul|ol|div|table|tr|td|th|blockquote)\b/.test(tag)) {
        push(" ", i, i);
      }
      i = j + 1;
      continue;
    }
    if (c === "&") {
      const m = /^&(#x[0-9a-f]+|#\d+|[a-z]+);/i.exec(html.slice(i, i + 12));
      if (m) {
        const k = m[1];
        let d = ENTITIES[k.toLowerCase()];
        if (k[0] === "#") d = String.fromCodePoint(k[1] === "x" || k[1] === "X" ? parseInt(k.slice(2), 16) : parseInt(k.slice(1), 10));
        if (d !== undefined) { push(d, i, i + m[0].length); i += m[0].length; continue; }
      }
    }
    push(c, i, i + 1);
    i++;
  }
  return { text: chars.join(""), start, end };
}

export function normVis(s: string): string {
  return s.replace(/\s+/g, " ").replace(/ ?⏎ ?/g, " ⏎ ").trim();
}

function plain(html: string): string {
  return normVis(visibleMap(html).text);
}

/** Keep tags that are not closed inside the removed segment, so the HTML stays balanced. */
function unbalancedTags(seg: string): { opens: string; closes: string } {
  const re = /<\/?([a-z0-9]+)\b[^>]*>/gi;
  const stack: Array<{ name: string; raw: string }> = [];
  const closes: string[] = [];
  let m: RegExpExecArray | null;
  while ((m = re.exec(seg))) {
    const raw = m[0];
    const name = m[1].toLowerCase();
    if (/^(br|img|hr|wbr)$/.test(name) || raw.endsWith("/>")) continue;
    if (raw[1] === "/") {
      const k = stack.map((x) => x.name).lastIndexOf(name);
      if (k >= 0) stack.splice(k, 1);
      else closes.push(raw);
    } else stack.push({ name, raw });
  }
  return { opens: stack.map((x) => x.raw).join(""), closes: closes.join("") };
}

function commonPrefix(a: string, b: string): number {
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  return i;
}
function commonSuffix(a: string, b: string, max: number): number {
  let i = 0;
  while (i < max && a[a.length - 1 - i] === b[b.length - 1 - i]) i++;
  return i;
}

function newToHtml(s: string): string {
  return s.replace(/ ?⏎ ?/g, "<br/>");
}

/** Replace visible `old` by `next` inside HTML. Returns null when not found. */
export function replaceVisible(html: string, old: string, next: string, all = true): { html: string; n: number } | null {
  const o = normVis(old);
  if (!o) return null;
  // `next` that contains `old` (an insertion) would match again: replace once.
  if (normVis(next.replace(/<[^>]+>/g, "")).includes(o)) all = false;
  let out = html;
  let n = 0;
  for (let guard = 0; guard < 20; guard++) {
    const map = visibleMap(out);
    const at = map.text.indexOf(o);
    if (at < 0) break;
    const nv = normVis(next.replace(/<[^>]+>/g, (t) => t)); // keep tags in new
    const nvPlain = normVis(next.replace(/<[^>]+>/g, ""));
    // shrink to the differing middle (on plain text) so untouched links survive
    let p = commonPrefix(o, nvPlain);
    let sfx = commonSuffix(o, nvPlain, Math.min(o.length - p, nvPlain.length - p));
    if (nv !== nvPlain) { p = 0; sfx = 0; } // new carries HTML: replace the whole span
    // keep word boundaries tidy: don't split inside a token
    const midOld = [at + p, at + o.length - sfx];
    const midNew = nv !== nvPlain ? nv : nvPlain.slice(p, nvPlain.length - sfx);
    let s: number;
    let e: number;
    if (midOld[0] >= midOld[1]) {
      // pure insertion
      s = e = midOld[0] < map.text.length ? map.start[midOld[0]] : out.length;
    } else {
      s = map.start[midOld[0]];
      e = map.end[midOld[1] - 1];
    }
    const seg = out.slice(s, e);
    const { opens, closes } = unbalancedTags(seg);
    out = out.slice(0, s) + closes + newToHtml(midNew) + opens + out.slice(e);
    n++;
    if (!all) break;
  }
  return n ? { html: out, n } : null;
}


/** Table-row edit: `old`/`new` are cell texts joined by " | " (a run of consecutive cells). */
function replaceTableRow(html: string, old: string, next: string): { html: string; n: number } | null {
  const oc = normVis(old).split(" | ");
  const nc = next === "" ? null : normVis(next).split(" | ");
  if (nc && nc.length !== oc.length) return null;
  let n = 0;
  const out = html.replace(/<tr\b[^>]*>[\s\S]*?<\/tr>\s*/gi, (row) => {
    const cellRe = /(<t[hd]\b[^>]*>)([\s\S]*?)(<\/t[hd]>)/gi;
    const cells = [...row.matchAll(cellRe)];
    const texts = cells.map((m) => plain(m[2]));
    for (let k = 0; k + oc.length <= texts.length; k++) {
      if (oc.every((c, j) => texts[k + j] === c)) {
        n++;
        if (!nc) return "";
        let idx = -1;
        return row.replace(cellRe, (whole, a: string, _b: string, c: string) => {
          idx++;
          return idx >= k && idx < k + oc.length ? `${a}${nc[idx - k]}${c}` : whole;
        });
      }
    }
    return row;
  });
  return n ? { html: out, n } : null;
}

const BLOCK_RE = (tag: string) => new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)</${tag}>\\s*`, "gi");

function deleteBlock(html: string, tag: string, text: string): { html: string; n: number } {
  const t = tag.replace("*", "");
  const want = normVis(text);
  let n = 0;
  const out = html.replace(BLOCK_RE(t), (whole, inner: string) => {
    if (n === 0 && plain(inner) === want) { n++; return ""; }
    return whole;
  });
  if (n) return { html: out, n };
  // fallback: block text wrapped differently (e.g. a <p> inside <li>) → remove the text span
  const r = replaceVisible(html, text, "", false);
  return r ? { html: r.html.replace(/<(p|li|h[1-6])\b[^>]*>\s*<\/\1>\s*/gi, ""), n: r.n } : { html, n: 0 };
}

function deleteTable(html: string, firstRow: string): { html: string; n: number } {
  let n = 0;
  const want = normVis(firstRow).replace(/\s*\|\s*/g, "|");
  const out = html.replace(/(<div\b[^>]*class="[^"]*table-scroll[^"]*"[^>]*>\s*)?<table\b[\s\S]*?<\/table>(\s*<\/div>)?\s*/gi, (whole) => {
    if (n) return whole;
    const tr = /<tr\b[\s\S]*?<\/tr>/i.exec(whole);
    if (!tr) return whole;
    const cells = [...tr[0].matchAll(/<t[hd]\b[^>]*>([\s\S]*?)<\/t[hd]>/gi)].map((m) => plain(m[1]));
    if (cells.join("|") === want) { n++; return ""; }
    return whole;
  });
  return { html: out, n };
}

function deleteSharedTables(html: string): { html: string; n: number } {
  let n = 0;
  let out = html.replace(
    /<div\b[^>]*class="[^"]*eteform-compare-wrap[^"]*"[^>]*>[\s\S]*?<\/table>\s*(<p\b[^>]*class="[^"]*eteform-compare-note[^"]*"[^>]*>[\s\S]*?<\/p>)?\s*<\/div>\s*(<p\b[^>]*class="[^"]*eteform-compare-note[^"]*"[^>]*>[\s\S]*?<\/p>)?/gi,
    (_w, inner: string | undefined, after: string | undefined) => {
      n++;
      return inner || after ? `${NOTE_HTML}\n` : "";
    },
  );
  // a note left without its table (older copies)
  out = out.replace(/<p\b[^>]*class="[^"]*eteform-compare-note[^"]*"[^>]*>(?:(?!<\/p>)[\s\S])*eteform-vs-[\s\S]*?<\/p>/gi, () => NOTE_HTML);
  return { html: out, n };
}

export type ContentFinalReport = { slug: string; applied: number; missed: Array<{ item: string; op: string; text: string }> };

const sameQ = (a: string, b: string) => a.replace(/\s+/g, "") === b.replace(/\s+/g, "");

export function applyContentFinalToPost(post: GuidePost, report?: ContentFinalReport[]): GuidePost {
  const ops = post.locale === "en" ? CONTENT_FINAL_WP_OPS[`en:${post.slug}`] : CONTENT_FINAL_WP_OPS[post.slug];
  if (!ops) return post;
  let content = post.content || "";
  let title = post.title || "";
  let excerpt = post.excerpt || "";
  let faqs = post.faqs ? post.faqs.map((f) => ({ ...f })) : undefined;
  const missed: ContentFinalReport["missed"] = [];
  let applied = 0;
  const deletedFaqText: string[] = [];
  for (const op of ops as ContentFinalOp[]) {
    if (op.op === "faqdel" && faqs) {
      const before = faqs.length;
      faqs = faqs.filter((f) => {
        const hit = sameQ(normVis(f.question), normVis(op.q || ""));
        if (hit) deletedFaqText.push(normVis(`${f.question} ${f.answer}`));
        return !hit;
      });
      if (faqs.length < before) applied++;
      else missed.push({ item: op.item, op: op.op, text: op.q || "" });
    }
  }
  for (const op of ops as ContentFinalOp[]) {
    let ok = 0;
    if (op.op === "faqdel") continue;
    if (op.op === "rawsub") {
      const o = op.old || "";
      if (o && content.includes(o)) { content = content.split(o).join(op.new || ""); ok = 1; }
    } else if (op.op === "tables") {
      const r = deleteSharedTables(content); content = r.html; ok = r.n;
    } else if (op.op === "deltable") {
      const r = deleteTable(content, (op.rows || [""])[0]); content = r.html; ok = r.n;
      // already gone with the shared-table op (same wrapper class)
      if (!ok && !plain(content).includes(normVis((op.rows || [""])[0]).split(" | ").slice(0, 3).join(" "))) ok = 1;
    } else if (op.op === "delblock") {
      const r = deleteBlock(content, op.tag || "p", op.text || ""); content = r.html; ok = r.n;
      if (!ok) {
        // text that lives in an FAQ answer (deleted FAQ, or a paragraph of a kept one)
        const t = normVis(op.text || "");
        if (faqs && faqs.some((f) => sameQ(normVis(f.question), t))) {
          faqs = faqs.filter((f) => {
            const hit = sameQ(normVis(f.question), t);
            if (hit) deletedFaqText.push(normVis(`${f.question} ${f.answer}`));
            return !hit;
          });
          ok = 1;
        } else if (deletedFaqText.some((d) => d.includes(t))) ok = 1;
        else if (faqs) {
          for (const f of faqs) {
            if (normVis(f.answer).includes(t)) { f.answer = normVis(f.answer).replace(t, "").trim(); ok++; }
          }
        }
      }
    } else if (op.op === "sub") {
      const where = op.where || "";
      const old = op.old || "";
      const nxt = op.new || "";
      if (where.startsWith("meta:")) {
        ok = 1; // handled by contentFinalSeoTitle()
      } else {
        if (where === "LD" && nxt === "" && faqs && faqs.some((f) => sameQ(normVis(f.question), normVis(old)))) {
          faqs = faqs.filter((f) => {
            const hit = sameQ(normVis(f.question), normVis(old));
            if (hit) deletedFaqText.push(normVis(`${f.question} ${f.answer}`));
            return !hit;
          });
          ok = 1;
        } else if (where !== "LD" && old.includes(" | ")) {
          const r = replaceTableRow(content, old, nxt); if (r) { content = r.html; ok += r.n; }
        } else if (where !== "LD") {
          const r = replaceVisible(content, old, nxt); if (r) { content = r.html; ok += r.n; }
          const tr = replaceVisible(title, old, nxt.replace(/<[^>]+>/g, "")); if (tr) { title = plain(tr.html); ok += tr.n; }
          const er = replaceVisible(excerpt, old, nxt.replace(/<[^>]+>/g, "")); if (er) { excerpt = plain(er.html); ok += er.n; }
        }
        if (faqs) {
          const o = normVis(old);
          const nn = normVis(nxt.replace(/<[^>]+>/g, ""));
          for (const f of faqs) {
            for (const k of ["question", "answer"] as const) {
              const v = normVis(f[k]);
              if (o && v.includes(o)) { f[k] = v.split(o).join(nn).replace(/\s+([.،])/g, "$1").trim(); ok++; }
            }
          }
        }
        if (!ok && deletedFaqText.some((d) => d.includes(normVis(old)))) ok = 1;
      }
    }
    if (ok) applied++;
    else missed.push({ item: op.item, op: op.op, text: (op.text || op.old || (op.rows || [])[0] || "").slice(0, 160) });
  }
  // Inline tags emptied by a replacement (e.g. a removed comparison link) go too.
  content = content.replace(/<(a|strong|em|b)\b[^>]*>\s*<\/\1>/g, "");
  report?.push({ slug: post.slug, applied, missed });
  return contentFinalImageAlt({ ...post, content, title, excerpt, faqs }, ops as ContentFinalOp[]);
}

/** Image alt that repeats a retitled post's old visible title follows the new title. */
function contentFinalImageAlt<T extends { imageAlt?: string | null }>(post: T, ops: ContentFinalOp[]): T {
  if (!post.imageAlt) return post;
  const alt = normVis(post.imageAlt);
  for (const op of ops) {
    if (op.op === "sub" && op.old && op.new && (op.where || "").includes("visible") && normVis(op.old) === alt) {
      return { ...post, imageAlt: op.new };
    }
  }
  return post;
}

/**
 * Guide list title (hub cards, hub ItemList, llms.txt / llms-full.txt): the
 * same CONTENT-FINAL visible-title substitution the guide page applies, so a
 * retitled post never shows its old WordPress title in a list.
 */
export function contentFinalListTitle<T extends { slug: string; locale?: string; title: string; imageAlt?: string | null }>(post: T): T {
  const ops = post.locale === "en" ? CONTENT_FINAL_WP_OPS[`en:${post.slug}`] : CONTENT_FINAL_WP_OPS[post.slug];
  if (!ops || !post.title) return post;
  let out = post;
  const current = normVis(post.title);
  for (const op of ops as ContentFinalOp[]) {
    if (op.op === "sub" && op.old && op.new && (op.where || "").includes("visible") && normVis(op.old) === current) {
      out = { ...post, title: op.new };
      break;
    }
  }
  return contentFinalImageAlt(out, ops as ContentFinalOp[]);
}

/** <title> override from CONTENT-FINAL (without the " | Eteform" suffix the layout adds). */
export function contentFinalSeoTitle(slug: string): string | null {
  return CONTENT_FINAL_SEO_TITLES[slug] ?? null;
}
