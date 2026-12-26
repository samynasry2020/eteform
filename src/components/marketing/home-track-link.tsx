"use client";

import Link from "next/link";
import type { ReactNode } from "react";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function trackHomeEvent(event: string, params?: Record<string, string>) {
  if (typeof window === "undefined") return;
  const payload = params ?? {};
  if (typeof window.gtag === "function") {
    window.gtag("event", event, payload);
    return;
  }
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...payload });
}

export function HomeTrackLink({
  href,
  className,
  event,
  eventParams,
  children,
}: {
  href: string;
  className?: string;
  event: string;
  eventParams?: Record<string, string>;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className={className}
      onClick={() => trackHomeEvent(event, eventParams)}
    >
      {children}
    </Link>
  );
}
