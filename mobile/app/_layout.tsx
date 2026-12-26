import React, { useEffect } from "react";
import { Stack, useRouter, useSegments } from "expo-router";
import { I18nManager, StatusBar } from "react-native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthProvider, useAuth } from "@/lib/auth";
import { Loading } from "@/components/ui";
import { colors } from "@/constants/theme";

try {
  if (!I18nManager.isRTL) {
    I18nManager.allowRTL(true);
    I18nManager.forceRTL(true);
  }
} catch {
  /* web / unsupported */
}

const queryClient = new QueryClient();

function AuthGate({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    const inAuth = segments[0] === "(auth)";
    if (!user && !inAuth) {
      router.replace("/(auth)/login");
    } else if (user && inAuth) {
      router.replace("/(tabs)");
    }
  }, [user, loading, segments, router]);

  if (loading) return <Loading />;
  return <>{children}</>;
}

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <StatusBar barStyle="light-content" backgroundColor={colors.bg} />
        <AuthGate>
          <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg } }}>
            <Stack.Screen name="(auth)" />
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="order/[id]" options={{ headerShown: true, title: "الطلب", headerStyle: { backgroundColor: colors.surface }, headerTintColor: colors.goldLight }} />
            <Stack.Screen name="invoice/[id]" options={{ headerShown: true, title: "الفاتورة", headerStyle: { backgroundColor: colors.surface }, headerTintColor: colors.goldLight }} />
            <Stack.Screen name="ticket/[id]" options={{ headerShown: true, title: "التذكرة", headerStyle: { backgroundColor: colors.surface }, headerTintColor: colors.goldLight }} />
            <Stack.Screen name="formation/index" options={{ headerShown: true, title: "تأسيس شركة", headerStyle: { backgroundColor: colors.surface }, headerTintColor: colors.goldLight }} />
            <Stack.Screen name="identity/[orderId]" options={{ headerShown: true, title: "تحقق الهوية", headerStyle: { backgroundColor: colors.surface }, headerTintColor: colors.goldLight }} />
            <Stack.Screen name="payment/return" />
            <Stack.Screen name="payment/cancel" />
            <Stack.Screen name="more/[section]" options={{ headerShown: true, headerStyle: { backgroundColor: colors.surface }, headerTintColor: colors.goldLight }} />
          </Stack>
        </AuthGate>
      </AuthProvider>
    </QueryClientProvider>
  );
}
