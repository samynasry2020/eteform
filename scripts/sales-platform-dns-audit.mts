#!/usr/bin/env npx tsx
/**
 * Read-only DNS/mail authentication audit for eteform.com.
 * NEVER modifies DNS. Writes JSON under storage/sales-platform/.
 *
 * Usage:
 *   npx tsx scripts/sales-platform-dns-audit.mts
 *   npx tsx scripts/sales-platform-dns-audit.mts --domain=eteform.com
 */
import { execFile } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { promisify } from "node:util";
import { buildDnsAuditReport } from "../src/server/services/sales-platform/dns-audit.ts";

const execFileAsync = promisify(execFile);

async function digTxt(name: string): Promise<string | null> {
  try {
    const { stdout } = await execFileAsync("dig", ["+short", "TXT", name], {
      timeout: 15000,
    });
    const line = stdout
      .split("\n")
      .map((l) => l.trim().replace(/^"|"$/g, "").replace(/" "/g, ""))
      .filter(Boolean)
      .join(" ");
    return line || null;
  } catch {
    return null;
  }
}

async function digMx(domain: string): Promise<string | null> {
  try {
    const { stdout } = await execFileAsync("dig", ["+short", "MX", domain], {
      timeout: 15000,
    });
    return stdout.trim() || null;
  } catch {
    return null;
  }
}

async function main() {
  const arg = process.argv.find((a) => a.startsWith("--domain="));
  const domain = arg?.slice("--domain=".length) || "eteform.com";
  const selectors = ["default", "zoho", "s1", "s2", "google", "selector1", "selector2"];

  const spfTxt = await digTxt(domain);
  const dmarcTxt = await digTxt(`_dmarc.${domain}`);
  const mx = await digMx(domain);
  const dkim: Array<{ selector: string; txt: string | null }> = [];
  for (const selector of selectors) {
    dkim.push({
      selector,
      txt: await digTxt(`${selector}._domainkey.${domain}`),
    });
  }

  const report = buildDnsAuditReport({
    domain,
    spfTxt,
    dmarcTxt,
    dkim,
    mx,
    notes: [
      "Outbound lead path uses local Postfix (127.0.0.1:25) — SPF/DKIM alignment must be verified on actual Received headers, not DNS alone.",
      "Do not change production DNS without explicit ops approval.",
    ],
  });

  const dir = resolve(process.cwd(), "storage/sales-platform");
  mkdirSync(dir, { recursive: true });
  const out = resolve(dir, "dns-audit-latest.json");
  writeFileSync(out, JSON.stringify(report, null, 2));
  console.log(JSON.stringify({ wrote: out, summary: report.summary, dnsChangesAllowed: false }, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
