/**
 * Read-only DNS / mail auth audit helpers.
 * Never modifies DNS. Callers run dig and pass stdout here, or use the script.
 */

export type DnsAuditFinding = {
  check: string;
  status: "pass" | "warn" | "fail" | "info";
  detail: string;
};

export type DnsAuditReport = {
  generatedAt: string;
  domain: string;
  findings: DnsAuditFinding[];
  summary: string;
  /** Explicit ops gate — agents must not change production DNS from this report. */
  dnsChangesAllowed: false;
};

export function analyzeSpfRecord(txt: string | null): DnsAuditFinding {
  if (!txt) {
    return {
      check: "SPF",
      status: "fail",
      detail: "No SPF TXT record found for domain",
    };
  }
  if (!/v=spf1/i.test(txt)) {
    return { check: "SPF", status: "fail", detail: `Unexpected SPF text: ${txt}` };
  }
  if (/\+all\b/i.test(txt)) {
    return {
      check: "SPF",
      status: "fail",
      detail: "SPF uses +all (too permissive)",
    };
  }
  if (/~all\b/i.test(txt) || /-all\b/i.test(txt)) {
    return { check: "SPF", status: "pass", detail: txt };
  }
  return {
    check: "SPF",
    status: "warn",
    detail: `SPF present but soft policy unclear: ${txt}`,
  };
}

export function analyzeDmarcRecord(txt: string | null): DnsAuditFinding {
  if (!txt) {
    return {
      check: "DMARC",
      status: "fail",
      detail: "No _dmarc TXT record found",
    };
  }
  if (!/v=DMARC1/i.test(txt)) {
    return { check: "DMARC", status: "fail", detail: txt };
  }
  if (/p=none/i.test(txt)) {
    return {
      check: "DMARC",
      status: "warn",
      detail: `DMARC monitor-only (p=none): ${txt}`,
    };
  }
  if (/p=quarantine/i.test(txt) || /p=reject/i.test(txt)) {
    return { check: "DMARC", status: "pass", detail: txt };
  }
  return { check: "DMARC", status: "warn", detail: txt };
}

export function analyzeDkimRecord(
  selector: string,
  txt: string | null,
): DnsAuditFinding {
  if (!txt) {
    return {
      check: `DKIM:${selector}`,
      status: "warn",
      detail: `No DKIM TXT at ${selector}._domainkey`,
    };
  }
  if (/v=DKIM1/i.test(txt) || /p=/i.test(txt)) {
    return { check: `DKIM:${selector}`, status: "pass", detail: txt.slice(0, 180) };
  }
  return {
    check: `DKIM:${selector}`,
    status: "warn",
    detail: `Unexpected DKIM payload for ${selector}`,
  };
}

export function buildDnsAuditReport(input: {
  domain: string;
  spfTxt: string | null;
  dmarcTxt: string | null;
  dkim: Array<{ selector: string; txt: string | null }>;
  mx?: string | null;
  notes?: string[];
}): DnsAuditReport {
  const findings: DnsAuditFinding[] = [
    analyzeSpfRecord(input.spfTxt),
    analyzeDmarcRecord(input.dmarcTxt),
    ...input.dkim.map((d) => analyzeDkimRecord(d.selector, d.txt)),
  ];
  if (input.mx) {
    findings.push({
      check: "MX",
      status: "info",
      detail: input.mx,
    });
  }
  for (const n of input.notes ?? []) {
    findings.push({ check: "NOTE", status: "info", detail: n });
  }
  findings.push({
    check: "POLICY",
    status: "info",
    detail:
      "DNS/DMARC changes require explicit ops approval — this audit is read-only.",
  });

  const fails = findings.filter((f) => f.status === "fail").length;
  const warns = findings.filter((f) => f.status === "warn").length;
  return {
    generatedAt: new Date().toISOString(),
    domain: input.domain,
    findings,
    summary: `${fails} fail · ${warns} warn · read-only audit`,
    dnsChangesAllowed: false,
  };
}
