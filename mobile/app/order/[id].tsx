import React, { useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useQuery } from "@tanstack/react-query";
import * as WebBrowser from "expo-web-browser";
import { api } from "@/lib/api";
import { Button, Card, ErrorText, Loading, Muted, Row, Screen } from "@/components/ui";
import { colors, spacing } from "@/constants/theme";

export default function OrderDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const q = useQuery({
    queryKey: ["order", id],
    queryFn: async () => {
      const res = await api<Record<string, unknown>>(`/api/mobile/orders/${id}`);
      if (!res.ok) throw new Error(res.error);
      return res.data;
    },
  });

  if (q.isLoading) return <Loading />;
  const order = (q.data?.order || q.data) as Record<string, unknown>;
  const invoice = (q.data?.invoice || order?.invoice) as Record<string, unknown> | undefined;

  async function pay(gateway: "stripe" | "paypal") {
    if (!invoice?.id) return;
    setPaying(true);
    setError(null);
    const res = await api<{ url?: string; checkoutUrl?: string; approveUrl?: string }>(
      "/api/mobile/payments",
      {
        method: "POST",
        body: JSON.stringify({
          invoiceId: invoice.id,
          gateway,
          returnUrl: "eteform://payment/return",
          cancelUrl: "eteform://payment/cancel",
        }),
      },
    );
    setPaying(false);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    const url = res.data.url || res.data.checkoutUrl || res.data.approveUrl;
    if (url) await WebBrowser.openBrowserAsync(url);
    const refreshed = await q.refetch();
    const nextInvoice = (refreshed.data?.invoice || (refreshed.data?.order as Record<string, unknown> | undefined)?.invoice) as
      | Record<string, unknown>
      | undefined;
    if (String(nextInvoice?.status || "") === "PAID" && id) {
      router.replace(`/identity/${id}`);
      return;
    }
  }

  return (
    <Screen>
      <ScrollView>
        <ErrorText>{error}</ErrorText>
        <Card>
          <Text style={{ color: colors.goldLight, fontWeight: "800", textAlign: "right", fontSize: 18 }}>
            {String(order?.orderNumber || id)}
          </Text>
          <Row label="الحالة" value={String(order?.status || "—")} />
          <Row label="الشركة" value={String(order?.companyName || "—")} />
          <Row label="الإجمالي" value={order?.total != null ? `£${order.total}` : "—"} />
        </Card>

        {invoice ? (
          <Card>
            <Text style={{ color: colors.text, fontWeight: "700", textAlign: "right" }}>
              فاتورة {String(invoice.invoiceNumber || "")}
            </Text>
            <Row label="حالة الفاتورة" value={String(invoice.status || "—")} />
            <Row label="المبلغ" value={`£${invoice.total ?? "—"}`} />
            {["SENT", "OVERDUE", "DRAFT"].includes(String(invoice.status)) ? (
              <View style={{ marginTop: spacing.sm }}>
                <Button title="دفع Stripe" onPress={() => pay("stripe")} loading={paying} />
                <Button title="دفع PayPal" variant="outline" onPress={() => pay("paypal")} loading={paying} />
                <Button
                  title="تفاصيل الفاتورة"
                  variant="outline"
                  onPress={() => router.push(`/invoice/${invoice.id}`)}
                />
              </View>
            ) : null}
          </Card>
        ) : (
          <Muted>لا فاتورة مرتبطة</Muted>
        )}

        {String(invoice?.status || "") === "PAID" ? (
          <Button title="تحقق الهوية عبر Persona" onPress={() => router.push(`/identity/${id}`)} />
        ) : null}
        <Button
          title="مستندات KYC"
          variant="outline"
          onPress={() => router.push("/more/documents")}
        />
      </ScrollView>
    </Screen>
  );
}
