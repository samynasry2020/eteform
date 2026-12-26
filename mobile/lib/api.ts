import * as SecureStore from "expo-secure-store";
import Constants from "expo-constants";

const ACCESS_KEY = "eteform_access";
const REFRESH_KEY = "eteform_refresh";

export function apiBaseUrl() {
  const extra = Constants.expoConfig?.extra as { apiUrl?: string } | undefined;
  return (extra?.apiUrl || process.env.EXPO_PUBLIC_API_URL || "https://eteform.com").replace(
    /\/$/,
    "",
  );
}

async function readStored(key: string) {
  if (typeof localStorage !== "undefined") return localStorage.getItem(key);
  return SecureStore.getItemAsync(key);
}

async function writeStored(key: string, value: string) {
  if (typeof localStorage !== "undefined") {
    localStorage.setItem(key, value);
    return;
  }
  await SecureStore.setItemAsync(key, value);
}

async function deleteStored(key: string) {
  if (typeof localStorage !== "undefined") {
    localStorage.removeItem(key);
    return;
  }
  await SecureStore.deleteItemAsync(key);
}

export async function getAccessToken() {
  return readStored(ACCESS_KEY);
}

export async function getRefreshToken() {
  return readStored(REFRESH_KEY);
}

export async function setTokens(access: string, refresh: string) {
  await writeStored(ACCESS_KEY, access);
  await writeStored(REFRESH_KEY, refresh);
}

export async function clearTokens() {
  await deleteStored(ACCESS_KEY);
  await deleteStored(REFRESH_KEY);
}

export type ApiResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string; status: number; code?: string };

async function tryRefresh(): Promise<boolean> {
  const refreshToken = await getRefreshToken();
  if (!refreshToken) return false;
  try {
    const res = await fetch(`${apiBaseUrl()}/api/mobile/auth/refresh`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ refreshToken }),
    });
    const json = await res.json();
    if (!json?.ok || !json?.data?.tokens) return false;
    await setTokens(json.data.tokens.accessToken, json.data.tokens.refreshToken);
    return true;
  } catch {
    return false;
  }
}

export async function api<T = unknown>(
  path: string,
  options: RequestInit & { auth?: boolean; retry?: boolean } = {},
): Promise<ApiResult<T>> {
  const { auth = true, retry = true, headers, ...rest } = options;
  const hdrs = new Headers(headers || {});
  hdrs.set("Accept", "application/json");
  if (rest.body && !(rest.body instanceof FormData) && !hdrs.has("Content-Type")) {
    hdrs.set("Content-Type", "application/json");
  }
  if (auth) {
    const token = await getAccessToken();
    if (token) hdrs.set("Authorization", `Bearer ${token}`);
  }

  let res: Response;
  try {
    res = await fetch(`${apiBaseUrl()}${path}`, { ...rest, headers: hdrs });
  } catch {
    return { ok: false, error: "تعذّر الاتصال بالخادم", status: 0 };
  }

  if (res.status === 401 && auth && retry) {
    const refreshed = await tryRefresh();
    if (refreshed) return api(path, { ...options, retry: false });
    await clearTokens();
  }

  let json: { ok?: boolean; data?: T; error?: string; code?: string } = {};
  try {
    json = await res.json();
  } catch {
    return { ok: false, error: "رد غير صالح من الخادم", status: res.status };
  }

  if (!res.ok || json.ok === false) {
    return {
      ok: false,
      error: json.error || `خطأ ${res.status}`,
      status: res.status,
      code: json.code,
    };
  }

  return { ok: true, data: (json.data ?? json) as T };
}
