import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { api, clearTokens, setTokens, getAccessToken } from "@/lib/api";

export type MobileUser = {
  id: string;
  email: string;
  name: string;
  phone: string | null;
  country: string | null;
  emailVerified: boolean;
  creditBalance: number;
  locale: string | null;
  totpEnabled: boolean;
};

type AuthState = {
  user: MobileUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<
    | { ok: true }
    | { ok: false; error: string }
    | { ok: "totp"; challenge: string; email: string }
  >;
  verifyTotp: (challenge: string, code: string) => Promise<{ ok: boolean; error?: string }>;
  register: (input: {
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
    country?: string;
    password: string;
    password2: string;
  }) => Promise<{ ok: boolean; error?: string }>;
  logout: () => Promise<void>;
  refreshMe: () => Promise<void>;
};

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<MobileUser | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshMe = useCallback(async () => {
    const token = await getAccessToken();
    if (!token) {
      setUser(null);
      return;
    }
    const res = await api<{ user: MobileUser }>("/api/mobile/auth/me");
    if (res.ok) setUser(res.data.user);
    else {
      setUser(null);
      await clearTokens();
    }
  }, []);

  useEffect(() => {
    refreshMe().finally(() => setLoading(false));
  }, [refreshMe]);

  useEffect(() => {
    if (!user) return;
    import("@/lib/push")
      .then((m) => m.registerForPushNotifications())
      .catch(() => {});
  }, [user?.id]);

  const login = useCallback(async (email: string, password: string) => {
    const { getMobileRecaptchaToken } = await import("@/lib/recaptcha");
    const recaptchaToken = await getMobileRecaptchaToken("mobile_login");
    if (recaptchaToken === null) {
      return {
        ok: false as const,
        error: "فشل التحقق الأمني — حدّث التطبيق أو حاول من المتصفح",
      };
    }
    const res = await api<{
      needsTotp?: boolean;
      challenge?: string;
      email?: string;
      tokens?: { accessToken: string; refreshToken: string };
      user?: MobileUser;
    }>("/api/mobile/auth/login", {
      method: "POST",
      auth: false,
      body: JSON.stringify({ email, password, recaptchaToken }),
    });
    if (!res.ok) return { ok: false as const, error: res.error };
    if (res.data.needsTotp && res.data.challenge) {
      return {
        ok: "totp" as const,
        challenge: res.data.challenge,
        email: res.data.email || email,
      };
    }
    if (res.data.tokens) {
      await setTokens(res.data.tokens.accessToken, res.data.tokens.refreshToken);
      setUser(res.data.user || null);
      return { ok: true as const };
    }
    return { ok: false as const, error: "فشل تسجيل الدخول" };
  }, []);

  const verifyTotp = useCallback(async (challenge: string, code: string) => {
    const res = await api<{
      tokens: { accessToken: string; refreshToken: string };
      user: MobileUser;
    }>("/api/mobile/auth/totp", {
      method: "POST",
      auth: false,
      body: JSON.stringify({ challenge, code }),
    });
    if (!res.ok) return { ok: false, error: res.error };
    await setTokens(res.data.tokens.accessToken, res.data.tokens.refreshToken);
    setUser(res.data.user);
    return { ok: true };
  }, []);

  const register = useCallback(
    async (input: {
      firstName: string;
      lastName: string;
      email: string;
      phone?: string;
      country?: string;
      password: string;
      password2: string;
    }) => {
      const { getMobileRecaptchaToken } = await import("@/lib/recaptcha");
      const recaptchaToken = await getMobileRecaptchaToken("mobile_register");
      if (recaptchaToken === null) {
        return {
          ok: false,
          error: "فشل التحقق الأمني — حدّث التطبيق أو حاول من المتصفح",
        };
      }
      const res = await api<{
        tokens: { accessToken: string; refreshToken: string };
        user: MobileUser;
      }>("/api/mobile/auth/register", {
        method: "POST",
        auth: false,
        body: JSON.stringify({
          ...input,
          accept: true,
          locale: "ar",
          recaptchaToken,
        }),
      });
      if (!res.ok) return { ok: false, error: res.error };
      await setTokens(res.data.tokens.accessToken, res.data.tokens.refreshToken);
      setUser(res.data.user);
      return { ok: true };
    },
    [],
  );

  const logout = useCallback(async () => {
    await api("/api/mobile/auth/logout", { method: "POST" }).catch(() => {});
    await clearTokens();
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ user, loading, login, verifyTotp, register, logout, refreshMe }),
    [user, loading, login, verifyTotp, register, logout, refreshMe],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth outside AuthProvider");
  return ctx;
}
