import Link from "next/link";
import type { SiteLocale } from "@/lib/locale";
import { withLocalePrefix } from "@/lib/locale";

export const ETEFORM_PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.eteform.app";

function AndroidIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="22"
      height="22"
      aria-hidden
      fill="currentColor"
    >
      <path d="M17.6 9.48l1.84-3.18a.5.5 0 0 0-.87-.5l-1.86 3.22A7.9 7.9 0 0 0 12 8c-1.7 0-3.26.53-4.71 1.52L5.43 5.8a.5.5 0 1 0-.87.5L6.4 9.48C3.77 11.23 2 14.15 2 17.5h20c0-3.35-1.77-6.27-4.4-8.02zM8.5 14.25a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm7 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2z" />
    </svg>
  );
}

function AppleIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="22"
      height="22"
      aria-hidden
      fill="currentColor"
    >
      <path d="M16.37 12.28c.03 3.05 2.67 4.06 2.7 4.07-.02.07-.42 1.44-1.39 2.85-.84 1.22-1.71 2.43-3.08 2.46-1.35.03-1.78-.8-3.32-.8-1.54 0-2.02.78-3.3.83-1.32.05-2.33-1.32-3.18-2.53-1.74-2.5-3.07-7.07-1.28-10.15.89-1.53 2.48-2.5 4.2-2.53 1.31-.03 2.55.88 3.32.88.77 0 2.24-1.09 3.78-.93.64.03 2.45.26 3.61 1.96-.09.06-2.15 1.26-2.06 3.89zM14.6 4.6c.69-.84 1.16-2 1.03-3.16-1 .04-2.21.67-2.93 1.51-.64.74-1.2 1.93-1.05 3.06 1.11.09 2.25-.56 2.95-1.41z" />
    </svg>
  );
}

export function FooterAppDownloadBadges({
  locale,
  compact = false,
}: {
  locale: SiteLocale;
  compact?: boolean;
}) {
  const isEn = locale === "en";
  const L = (href: string) => withLocalePrefix(href, locale);

  return (
    <div
      className={
        compact
          ? "footer-app-download footer-app-download--compact"
          : "footer-app-download"
      }
    >
      {compact ? null : (
        <p className="footer-app-download-label">
          {isEn ? "Get the Eteform app" : "حمّل تطبيق Eteform"}
        </p>
      )}
      <div className="footer-app-download-badges">
        <a
          href={ETEFORM_PLAY_STORE_URL}
          className="footer-app-badge"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={
            isEn
              ? "Get the Eteform app on Google Play"
              : "حمّل تطبيق Eteform من Google Play"
          }
        >
          <AndroidIcon className="footer-app-badge-icon" />
          <span className="footer-app-badge-text">
            <span className="footer-app-badge-kicker">
              {isEn ? "Get it on" : "احصل عليه من"}
            </span>
            <span className="footer-app-badge-title">Google Play</span>
          </span>
        </a>
        <Link
          href={L("/download-app#iphone")}
          className="footer-app-badge"
          aria-label={
            isEn
              ? "Install Eteform on iPhone Home Screen"
              : "تثبيت Eteform على الشاشة الرئيسية للآيفون iPhone"
          }
        >
          <AppleIcon className="footer-app-badge-icon" />
          <span className="footer-app-badge-text">
            <span className="footer-app-badge-kicker">
              {isEn ? "Add to Home Screen" : "إضافة للشاشة"}
            </span>
            <span className="footer-app-badge-title">iPhone</span>
          </span>
        </Link>
      </div>
    </div>
  );
}
