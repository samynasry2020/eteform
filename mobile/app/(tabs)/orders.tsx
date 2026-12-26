import React from "react";
import { FlatList, RefreshControl, Text } from "react-native";
import { useRouter } from "expo-router";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { Card, Loading, Muted, Screen } from "@/components/ui";
import { colors } from "@/constants/theme";

type OrderRow = {
  id: string;
  orderNumber?: string;
  status?: string;
  companyName?: string | null;
  total?: number;
  createdAt?: string;
};

export default function OrdersScreen() {
  const router = useRouter();
  const q = useQuery({
    queryKey: ["orders"],
    queryFn: async () => {
      const res = await api<{ orders: OrderRow[] } | OrderRow[]>("/api/mobile/orders");
      if (!res.ok) throw new Error(res.error);
      const d = res.data as { orders?: OrderRow[] } | OrderRow[];
      return Array.isArray(d) ? d : d.orders || [];
    },
  });

  if (q.isLoading) return <Loading />;
  if (q.isError) {
    return (
      <Screen>
        <Muted>{q.error instanceof Error ? q.error.message : "تعذّر تحميل الطلبات"}</Muted>
      </Screen>
    );
  }

  return (
    <Screen>
      <FlatList
        data={q.data || []}
        keyExtractor={(item) => item.id}
        refreshControl={<RefreshControl refreshing={q.isRefetching} onRefresh={() => q.refetch()} tintColor={colors.gold} />}
        ListEmptyComponent={<Muted>لا توجد طلبات بعد</Muted>}
        renderItem={({ item }) => (
          <Card onPress={() => router.push(`/order/${item.id}`)}>
            <Text style={{ color: colors.text, fontWeight: "700", textAlign: "right" }}>
              {item.orderNumber || item.id.slice(0, 10)}
            </Text>
            <Muted>
              {item.companyName || "—"} · {item.status}
              {item.total != null ? ` · £${item.total}` : ""}
            </Muted>
          </Card>
        )}
      />
    </Screen>
  );
}
