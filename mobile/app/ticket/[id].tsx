import React, { useState } from "react";
import { FlatList, Text, View } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { Button, Card, ErrorText, Field, Loading, Muted, Screen } from "@/components/ui";
import { colors, spacing } from "@/constants/theme";

export default function TicketDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const qc = useQueryClient();
  const [body, setBody] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const q = useQuery({
    queryKey: ["ticket", id],
    queryFn: async () => {
      const res = await api<{
        ticket?: { subject?: string; status?: string };
        replies?: Array<{ id: string; body?: string; isStaff?: boolean; createdAt?: string }>;
      }>(`/api/mobile/tickets/${id}`);
      if (!res.ok) throw new Error(res.error);
      return res.data;
    },
  });

  async function reply() {
    setSaving(true);
    setError(null);
    const res = await api(`/api/mobile/tickets/${id}`, {
      method: "POST",
      body: JSON.stringify({ body }),
    });
    setSaving(false);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    setBody("");
    qc.invalidateQueries({ queryKey: ["ticket", id] });
  }

  if (q.isLoading) return <Loading />;
  const ticket = q.data?.ticket;
  const replies = q.data?.replies || [];

  return (
    <Screen>
      <FlatList
        data={replies}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <View style={{ marginBottom: spacing.md }}>
            <Text style={{ color: colors.goldLight, fontWeight: "800", textAlign: "right", fontSize: 18 }}>
              {ticket?.subject || "تذكرة"}
            </Text>
            <Muted>{ticket?.status}</Muted>
            <View style={{ height: spacing.md }} />
            <ErrorText>{error}</ErrorText>
            <Field label="ردك" value={body} onChangeText={setBody} multiline style={{ minHeight: 80 }} />
            <Button title="إرسال الرد" onPress={reply} loading={saving} />
          </View>
        }
        ListEmptyComponent={<Muted>لا ردود بعد</Muted>}
        renderItem={({ item }) => (
          <Card>
            <Muted>{item.isStaff ? "فريق Eteform" : "أنت"}</Muted>
            <Text style={{ color: colors.text, textAlign: "right", marginTop: 4 }}>{item.body}</Text>
          </Card>
        )}
      />
    </Screen>
  );
}
