import React, { useCallback, useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { useFocusEffect, useLocalSearchParams } from "expo-router";
import * as WebBrowser from "expo-web-browser";
import { api } from "@/lib/api";
import { Button, Card, ErrorText, Loading, Muted, Screen, Title } from "@/components/ui";
import { colors, spacing } from "@/constants/theme";

type Person = {
  index: number;
  name: string;
  status: string | null;
  verifyUrl: string | null;
  done: boolean;
  skipped: boolean;
};

type IdentityState = {
  paid: boolean;
  needed: boolean;
  people: Person[];
  nextVerifyUrl: string | null;
};

export default function IdentityScreen() {
  const { orderId } = useLocalSearchParams<{ orderId: string }>();
  const [state, setState] = useState<IdentityState | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    if (!orderId) return;
    setError(null);
    const res = await api<IdentityState>(`/api/mobile/orders/${orderId}/identity`, {
      method: "POST",
    });
    if (!res.ok) {
      setError(res.error);
      return;
    }
    setState(res.data);
  }, [orderId]);

  useFocusEffect(
    useCallback(() => {
      void load();
    }, [load]),
  );

  async function openVerify(url: string) {
    setBusy(true);
    await WebBrowser.openBrowserAsync(url);
    setBusy(false);
    await load();
  }

  if (!state && !error) return <Loading />;

  return (
    <Screen>
      <ScrollView>
        <Title>تحقق الهوية</Title>
        <Muted>بعد تأكيد الدفع، هذه هي الخطوة الأخيرة عبر Persona.</Muted>
        <View style={{ height: spacing.md }} />
        <ErrorText>{error}</ErrorText>
        {state && !state.paid ? <Muted>بانتظار تأكيد الدفع. حدّث الصفحة بعد إتمام الدفع.</Muted> : null}
        {state?.paid && !state.needed ? <Muted>تحقق الهوية مكتمل لهذا الطلب.</Muted> : null}
        {state?.people.map((person) => (
          <Card key={person.index}>
            <Text style={{ color: colors.text, textAlign: "right", fontWeight: "700" }}>{person.name}</Text>
            <Muted>
              {person.skipped
                ? "الرمز الشخصي مسجّل"
                : person.done
                  ? "تم إرسال التحقق"
                  : "يلزم تحقق Persona"}
            </Muted>
            {!person.done && person.verifyUrl ? (
              <Button
                title="ابدأ تحقق Persona"
                onPress={() => openVerify(person.verifyUrl!)}
                loading={busy}
              />
            ) : null}
          </Card>
        ))}
        <Button title="تحديث الحالة" variant="outline" onPress={() => load()} />
      </ScrollView>
    </Screen>
  );
}
