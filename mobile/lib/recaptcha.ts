import { Platform } from "react-native";
import * as Linking from "expo-linking";
import * as WebBrowser from "expo-web-browser";
import { apiBaseUrl } from "@/lib/api";

WebBrowser.maybeCompleteAuthSession();

type MobileCaptchaAction =
  | "mobile_login"
  | "mobile_register"
  | "mobile_forgot_password";

async function executeWebRecaptcha(action: MobileCaptchaAction): Promise<string | null> {
  if (typeof window === "undefined") return null;
  const cfgRes = await fetch(`${apiBaseUrl()}/api/recaptcha/config`);
  if (!cfgRes.ok) return null;
  const cfg = (await cfgRes.json()) as { siteKey?: string; enabled?: boolean };
  const siteKey = (cfg.siteKey || "").trim();
  if (!siteKey || !cfg.enabled) return null;

  await new Promise<void>((resolve, reject) => {
    const existing = document.getElementById("eteform-recaptcha-v3");
    if (existing && (window as unknown as { grecaptcha?: unknown }).grecaptcha) {
      resolve();
      return;
    }
    const script = document.createElement("script");
    script.id = "eteform-recaptcha-v3";
    script.async = true;
    script.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(siteKey)}`;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("recaptcha-script"));
    document.head.appendChild(script);
  });

  const grecaptcha = (
    window as unknown as {
      grecaptcha?: {
        ready: (cb: () => void) => void;
        execute: (key: string, opts: { action: string }) => Promise<string>;
      };
    }
  ).grecaptcha;
  if (!grecaptcha?.execute) return null;

  await new Promise<void>((resolve) => grecaptcha.ready(() => resolve()));
  const token = await grecaptcha.execute(siteKey, { action });
  return token || null;
}

/**
 * Obtain a reCAPTCHA v3 token for mobile auth.
 * Web: runs grecaptcha in-page. Native: opens a short auth session page.
 */
export async function getMobileRecaptchaToken(
  action: MobileCaptchaAction,
): Promise<string | null> {
  if (Platform.OS === "web") {
    try {
      return await executeWebRecaptcha(action);
    } catch {
      return null;
    }
  }

  const returnUrl = Linking.createURL("recaptcha");
  const startUrl = `${apiBaseUrl()}/mobile-recaptcha?action=${encodeURIComponent(action)}&return=${encodeURIComponent(returnUrl)}`;
  const result = await WebBrowser.openAuthSessionAsync(startUrl, returnUrl);
  if (result.type !== "success" || !result.url) return null;
  try {
    const parsed = Linking.parse(result.url);
    const fromQuery =
      (parsed.queryParams?.recaptcha as string | undefined) ||
      new URL(result.url).searchParams.get("recaptcha");
    let fromHash: string | null = null;
    const hash = new URL(result.url).hash.replace(/^#/, "");
    if (hash) {
      const hp = new URLSearchParams(hash);
      fromHash = hp.get("recaptcha");
      if (!fromHash && hash.startsWith("recaptcha=")) {
        fromHash = decodeURIComponent(hash.slice("recaptcha=".length));
      }
    }
    const token = fromHash || fromQuery;
    if (!token || token === "skip") return token === "skip" ? "" : null;
    return token;
  } catch {
    return null;
  }
}
