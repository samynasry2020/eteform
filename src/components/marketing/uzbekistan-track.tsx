"use client";

import { useEffect, useRef, type ReactNode, type MouseEvent } from "react";
import { pushDataLayer } from "@/lib/analytics";
import type { SiteLocale } from "@/lib/locale";

function track(event: string, extra: Record<string, unknown> = {}) {
  pushDataLayer(event, { page: "uzbekistan-company-formation", ...extra });
}

export function UzbekistanPageView({ locale }: { locale: SiteLocale }) {
  const once = useRef(false);
  useEffect(() => {
    if (once.current) return;
    once.current = true;
    track("uzbekistan_page_view", { locale });
  }, [locale]);
  return null;
}

export function UzbekistanTrackLink({
  href,
  event,
  locale,
  placement,
  className,
  children,
  target,
  rel,
  packageId,
}: {
  href: string;
  event: string;
  locale: SiteLocale;
  placement: string;
  className?: string;
  children: ReactNode;
  target?: string;
  rel?: string;
  packageId?: string;
}) {
  function onClick(_e: MouseEvent<HTMLAnchorElement>) {
    track(event, {
      locale,
      placement,
      ...(packageId ? { package: packageId } : {}),
    });
  }

  return (
    <a
      href={href}
      className={className}
      target={target}
      rel={rel}
      onClick={onClick}
    >
      {children}
    </a>
  );
}
