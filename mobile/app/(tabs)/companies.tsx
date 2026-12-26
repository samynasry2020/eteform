import React from "react";
import { FlatList, RefreshControl, Text } from "react-native";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { Card, Loading, Muted, Screen } from "@/components/ui";
import { colors } from "@/constants/theme";

type Company = {
  id?: string;
  name?: string;
  companyNumber?: string | null;
  status?: string | null;
  orderId?: string;
};

export default function CompaniesScreen() {
  const q = useQuery({
    queryKey: ["companies"],
    queryFn: async () => {
      const res = await api<{ companies: Company[] } | Company[]>("/api/mobile/companies");
      if (!res.ok) throw new Error(res.error);
      const d = res.data as { companies?: Company[] } | Company[];
      return Array.isArray(d) ? d : d.companies || [];
    },
  });

  if (q.isLoading) return <Loading />;
  if (q.isError) {
    return (
      <Screen>
        <Muted>{q.error instanceof Error ? q.error.message : "تعذّر تحميل الشركات"}</Muted>
      </Screen>
    );
  }

  return (
    <Screen>
      <FlatList
        data={q.data || []}
        keyExtractor={(item, i) => item.id || item.companyNumber || String(i)}
        refreshControl={<RefreshControl refreshing={q.isRefetching} onRefresh={() => q.refetch()} tintColor={colors.gold} />}
        ListEmptyComponent={<Muted>لا شركات مرتبطة بعد — ابدأ التأسيس من الرئيسية</Muted>}
        renderItem={({ item }) => (
          <Card>
            <Text style={{ color: colors.text, fontWeight: "700", textAlign: "right" }}>
              {item.name || "شركة"}
            </Text>
            <Muted>
              {item.companyNumber || "بانتظار رقم Companies House"} · {item.status || ""}
            </Muted>
          </Card>
        )}
      />
    </Screen>
  );
}
