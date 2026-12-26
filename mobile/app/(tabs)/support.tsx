import React, { useState } from "react";
import { FlatList, RefreshControl, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { Button, Card, ErrorText, Field, Loading, Muted, Screen } from "@/components/ui";
import { colors, spacing } from "@/constants/theme";

type Ticket = {
  id: string;
  subject?: string;
  status?: string;
  updatedAt?: string;
};

export default function SupportScreen() {
  const router = useRouter();
  const qc = useQueryClient();
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const q = useQuery({
    queryKey: ["tickets"],
    queryFn: async () => {
      const res = await api<{ tickets: Ticket[] } | Ticket[]>("/api/mobile/tickets");
      if (!res.ok) throw new Error(res.error);
      const d = res.data as { tickets?: Ticket[] } | Ticket[];
      return Array.isArray(d) ? d : d.tickets || [];
    },
  });

  async function createTicket() {
    setError(null);
    setSaving(true);
    const res = await api("/api/mobile/tickets", {
      method: "POST",
      body: JSON.stringify({
        subject,
        message: body,
        department: "GENERAL",
      }),
    });
    setSaving(false);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    setSubject("");
    setBody("");
    qc.invalidateQueries({ queryKey: ["tickets"] });
  }

  if (q.isLoading) return <Loading />;

  return (
    <Screen>
      <FlatList
        data={q.data || []}
        keyExtractor={(item) => item.id}
        refreshControl={
          <RefreshControl refreshing={q.isRefetching} onRefresh={() => q.refetch()} tintColor={colors.gold} />
        }
        ListHeaderComponent={
          <View style={{ marginBottom: spacing.lg }}>
            <Text style={{ color: colors.goldLight, fontWeight: "700", textAlign: "right", marginBottom: 8 }}>
              تذكرة جديدة
            </Text>
            <ErrorText>{error}</ErrorText>
            <Field label="الموضوع" value={subject} onChangeText={setSubject} />
            <Field label="الرسالة" value={body} onChangeText={setBody} multiline style={{ minHeight: 90 }} />
            <Button title="إرسال" onPress={createTicket} loading={saving} />
            <View style={{ height: spacing.md }} />
            <Text style={{ color: colors.goldLight, fontWeight: "700", textAlign: "right" }}>تذاكرك</Text>
          </View>
        }
        ListEmptyComponent={<Muted>لا تذاكر بعد</Muted>}
        renderItem={({ item }) => (
          <Card onPress={() => router.push(`/ticket/${item.id}`)}>
            <Text style={{ color: colors.text, fontWeight: "700", textAlign: "right" }}>{item.subject}</Text>
            <Muted>{item.status}</Muted>
          </Card>
        )}
      />
    </Screen>
  );
}
