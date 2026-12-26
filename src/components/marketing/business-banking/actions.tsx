"use client";

import Link from "next/link";
import { pushDataLayer } from "@/lib/analytics";
import { withLocalePrefix, type SiteLocale } from "@/lib/locale";
import { LIMITED_PARTNER_URL } from "@/lib/business-banking-solutions";

export function LimitedPartnerLink({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  return (
    <a
      href={LIMITED_PARTNER_URL}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() =>
        pushDataLayer("limited_partner_click", {
          link_url: LIMITED_PARTNER_URL,
        })
      }
    >
      {label}
    </a>
  );
}

export function BusinessBankingContactLink({
  label,
  locale,
  eventName,
  className,
}: {
  label: string;
  locale: SiteLocale;
  eventName: "business_banking_contact_click" | "business_banking_assistance_click";
  className?: string;
}) {
  return (
    <Link
      href={withLocalePrefix("/contact", locale)}
      className={className}
      onClick={() =>
        pushDataLayer(eventName, {
          link_url: "/contact",
        })
      }
    >
      {label}
    </Link>
  );
}
