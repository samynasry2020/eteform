import React from "react";
import { RefreshControl, ScrollView, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { Button, Card, Loading, Muted, Screen, Title } from "@/components/ui";
import { colors, spacing } from "@/constants/theme";

type Summary = {
  counts: {
    orders: number;
    invoices: number;
    documents: number;
    unpaidInvoices: number;
    openTickets: number;
    unreadNotifications: number;
  };
  recentOrders?: Array<{ id: string; orderNumber?: string; status?: string; companyName?: string | null }>;
  recentInvoices?: Array<{ id: string; invoiceNumber?: string; status?: string; total?: number }>;
  user?: { creditBalance?: number };
};

export default function HomeScreen() {
  const { user } = useAuth();
  const router = useRouter();
  const q = useQuery({
    queryKey: ["summary"],
    queryFn: async () => {
      const res = await api<Summary>("/api/mobile/summary");
      if (!res.ok) throw new Error(res.error);
      return res.data;
    },
  });

  if (q.isLoading) return <Loading />;
  if (q.isError) {
    return (
      <Screen>
        <Title>تعذّر تحميل الحساب</Title>
        <Muted>{q.error instanceof Error ? q.error.message : "حاول مرة أخرى"}</Muted>
        <Button title="إعادة المحاولة" onPress={() => q.refetch()} />
      </Screen>
    );
  }
  const data = q.data;
  const c = data?.counts;

  return (
    <Screen style={{ paddingTop: spacing.md }}>
      <ScrollView
        refreshControl={<RefreshControl refreshing={q.isRefetching} onRefresh={() => q.refetch()} tintColor={colors.gold} />}
      >
        <Title>مرحبًا {user?.name?.split(" ")[0] || ""}</Title>
        <Muted>حسابك على Eteform — تابع التأسيس والدفع والمستندات من هنا</Muted>
        {!user?.emailVerified ? (
          <Card>
            <Text style={{ color: colors.goldLight, textAlign: "right", fontWeight: "700" }}>
              فعّل بريدك الإلكتروني لإتمام الطلبات والدفع
            </Text>
          </Card>
        ) : null}

        <View style={{ flexDirection: "row-reverse", flexWrap: "wrap", gap: 10, marginVertical: 16 }}>
          {[
            ["طلبات", c?.orders],
            ["فواتير", c?.invoices],
            ["غير مدفوعة", c?.unpaidInvoices],
            ["تذاكر", c?.openTickets],
            ["إشعارات", c?.unreadNotifications],
            ["رصيد", `£${(user?.creditBalance ?? data?.user?.creditBalance ?? 0).toFixed(0)}`],
          ].map(([label, value]) => (
            <Card key={String(label)}>
              <Text style={{ color: colors.muted, textAlign: "center", fontSize: 12 }}>{label}</Text>
              <Text style={{ color: colors.goldLight, textAlign: "center", fontSize: 22, fontWeight: "800" }}>
                {value ?? "—"}
              </Text>
            </Card>
          ))}
        </View>

        <Button title="ابدأ تأسيس شركة UK" onPress={() => router.push("/formation")} />
        <Button title="طلباتي" variant="outline" onPress={() => router.push("/(tabs)/orders")} />

        <View style={{ height: spacing.md }} />
        <Text style={{ color: colors.goldLight, fontWeight: "700", textAlign: "right", marginBottom: 8 }}>
          أحدث الطلبات
        </Text>
        {(data?.recentOrders || []).map((o) => (
          <Card key={o.id} onPress={() => router.push(`/order/${o.id}`)}>
            <Text style={{ color: colors.text, textAlign: "right", fontWeight: "700" }}>
              {o.orderNumber || o.id.slice(0, 8)}
            </Text>
            <Muted>{o.companyName || o.status}</Muted>
          </Card>
        ))}
      </ScrollView>
    </Screen>
  );
}
