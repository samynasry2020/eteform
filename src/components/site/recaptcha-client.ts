"use client";

import type { RecaptchaAction } from "@/lib/recaptcha";
import { getRecaptchaSiteKey } from "@/lib/recaptcha";

declare global {
  interface Window {
    grecaptcha?: {
      ready: (cb: () => void) => void;
      execute: (
        siteKey: string,
        options: { action: string },
      ) => Promise<string>;
    };
  }
}

const SCRIPT_ID = "eteform-recaptcha-v3";
let loadPromise: Promise<void> | null = null;
let resolvedSiteKey: string | null = null;
let resolvePromise: Promise<string> | null = null;

async function resolveSiteKey(): Promise<string> {
  if (resolvedSiteKey !== null) return resolvedSiteKey;
  if (resolvePromise) return resolvePromise;

  resolvePromise = (async () => {
    const fromEnv = getRecaptchaSiteKey();
    if (fromEnv) {
      resolvedSiteKey = fromEnv;
      return fromEnv;
    }
    try {
      const res = await fetch("/api/recaptcha/config", {
        credentials: "same-origin",
      });
      if (!res.ok) {
        resolvedSiteKey = "";
        return "";
      }
      const data = (await res.json()) as { siteKey?: string };
      resolvedSiteKey = (data.siteKey || "").trim();
      return resolvedSiteKey;
    } catch {
      resolvedSiteKey = "";
      return "";
    }
  })();

  return resolvePromise;
}

function loadRecaptchaScript(siteKey: string): Promise<void> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("no-window"));
  }
  if (window.grecaptcha?.execute) {
    return Promise.resolve();
  }
  if (loadPromise) return loadPromise;

  loadPromise = new Promise<void>((resolve, reject) => {
    const existing = document.getElementById(
      SCRIPT_ID,
    ) as HTMLScriptElement | null;
    if (existing) {
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener(
        "error",
        () => reject(new Error("recaptcha-script")),
        {
          once: true,
        },
      );
      if (window.grecaptcha?.execute) resolve();
      return;
    }

    const script = document.createElement("script");
    script.id = SCRIPT_ID;
    script.async = true;
    script.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(siteKey)}`;
    script.onload = () => resolve();
    script.onerror = () => {
      loadPromise = null;
      reject(new Error("recaptcha-script"));
    };
    document.head.appendChild(script);
  });

  return loadPromise;
}

/**
 * Load the reCAPTCHA v3 script (only when a site key is configured) and
 * return a token for the given action. Returns null when captcha is disabled.
 */
export async function executeRecaptcha(
  action: RecaptchaAction,
): Promise<string | null> {
  const siteKey = await resolveSiteKey();
  if (!siteKey) return null;

  await loadRecaptchaScript(siteKey);

  await new Promise<void>((resolve) => {
    if (!window.grecaptcha?.ready) {
      resolve();
      return;
    }
    window.grecaptcha.ready(() => resolve());
  });

  if (!window.grecaptcha?.execute) {
    throw new Error("recaptcha-unavailable");
  }

  const token = await window.grecaptcha.execute(siteKey, { action });
  return token || null;
}

/** Prefetch the script after user intent (focus/pointer) — never on mount.
 * Eager load causes third-party cookies + Lighthouse Best Practices regressions. */
export function prefetchRecaptcha(): void {
  if (typeof window === "undefined") return;
  void (async () => {
    const siteKey = await resolveSiteKey();
    if (!siteKey) return;
    await loadRecaptchaScript(siteKey);
  })().catch(() => {
    /* ignore prefetch failures — submit path will surface errors */
  });
}

export async function isRecaptchaReady(): Promise<boolean> {
  const siteKey = await resolveSiteKey();
  return siteKey.length > 0;
}
