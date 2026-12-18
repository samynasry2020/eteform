/**
 * Fast disposable / throwaway mailbox domain checks for public forms.
 * Sync only — no DNS. Keep list short and high-signal.
 */

const DISPOSABLE_DOMAINS = new Set(
  [
    "mailinator.com",
    "guerrillamail.com",
    "guerrillamailblock.com",
    "sharklasers.com",
    "grr.la",
    "guerrillamail.info",
    "10minutemail.com",
    "10minutemail.net",
    "tempmail.com",
    "temp-mail.org",
    "temp-mail.io",
    "yopmail.com",
    "yopmail.fr",
    "trashmail.com",
    "trashmail.me",
    "discard.email",
    "discardmail.com",
    "mailnesia.com",
    "maildrop.cc",
    "getnada.com",
    "emailondeck.com",
    "fakeinbox.com",
    "mailnull.com",
    "spam4.me",
    "mailcatch.com",
    "moakt.com",
    "tempr.email",
    "tmpmail.org",
    "tmpmail.net",
    "throwawaymail.com",
    "getairmail.com",
    "mintemail.com",
    "mytemp.email",
    "tempail.com",
    "emailtemporario.com.br",
    "euploading.com",
  ].map((d) => d.toLowerCase()),
);

export function emailDomain(raw: string): string {
  const email = String(raw || "").trim().toLowerCase();
  const at = email.lastIndexOf("@");
  if (at <= 0) return "";
  return email.slice(at + 1);
}

export function isDisposableEmail(raw: string | null | undefined): boolean {
  const domain = emailDomain(String(raw || ""));
  if (!domain) return false;
  if (DISPOSABLE_DOMAINS.has(domain)) return true;
  // Common disposable patterns
  if (/^(temp|tmp|trash|fake|spam|discard|throwaway)/i.test(domain)) return true;
  return false;
}
