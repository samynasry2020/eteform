import React, { useState } from "react";
import { ScrollView, Text } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useQuery } from "@tanstack/react-query";
import * as WebBrowser from "expo-web-browser";
import { api } from "@/lib/api";
import { Button, Card, ErrorText, Field, Loading, Row, Screen } from "@/components/ui";
import { colors, spacing } from "@/constants/theme";

export default function InvoiceDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [coupon, setCoupon] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const q = useQuery({
    queryKey: ["invoice", id],
    queryFn: async () => {
      const res = await api<Record<string, unknown>>(`/api/mobile/invoices/${id}`);
      if (!res.ok) throw new Error(res.error);
      return res.data;
    },
  });

  if (q.isLoading) return <Loading />;
  const inv = (q.data?.invoice || q.data) as Record<string, unknown>;

  async function action(action: "apply_credit" | "apply_coupon") {
    setBusy(true);
    setMsg(null);
    const res = await api(`/api/mobile/invoices/${id}`, {
      method: "POST",
      body: JSON.stringify({ action, couponCode: coupon }),
    });
    setBusy(false);
    if (!res.ok) setMsg(res.error);
    else {
      setMsg("تم التحديث");
      q.refetch();
    }
  }

  async function pay(gateway: "stripe" | "paypal") {
    setBusy(true);
    const res = await api<{ url?: string; checkoutUrl?: string; approveUrl?: string }>(
      "/api/mobile/payments",
      {
        method: "POST",
        body: JSON.stringify({
          invoiceId: id,
          gateway,
          returnUrl: "eteform://payment/return",
          cancelUrl: "eteform://payment/cancel",
        }),
      },
    );
    setBusy(false);
    if (!res.ok) {
      setMsg(res.error);
      return;
    }
    const url = res.data.url || res.data.checkoutUrl || res.data.approveUrl;
    if (url) await WebBrowser.openBrowserAsync(url);
    const refreshed = await q.refetch();
    const next = (refreshed.data?.invoice || refreshed.data) as Record<string, unknown> | undefined;
    const orderId = String(next?.orderId || "");
    if (String(next?.status || "") === "PAID" && orderId) {
      router.replace(`/identity/${orderId}`);
      return;
    }
  }

  return (
    <Screen>
      <ScrollView>
        <ErrorText>{msg && msg !== "تم التحديث" ? msg : null}</ErrorText>
        {msg === "تم التحديث" ? (
          <Text style={{ color: colors.success, textAlign: "right", marginBottom: 8 }}>{msg}</Text>
        ) : null}
        <Card>
          <Text style={{ color: colors.goldLight, fontWeight: "800", textAlign: "right", fontSize: 18 }}>
            {String(inv?.invoiceNumber || id)}
          </Text>
          <Row label="الحالة" value={String(inv?.status || "—")} />
          <Row label="الإجمالي" value={`£${inv?.total ?? "—"}`} />
          <Row label="المتبقي" value={inv?.amountDue != null ? `£${inv.amountDue}` : "—"} />
        </Card>
        <Field label="كود خصم" value={coupon} onChangeText={setCoupon} autoCapitalize="characters" />
        <Button title="تطبيق كوبون" variant="outline" onPress={() => action("apply_coupon")} loading={busy} />
        <Button title="استخدام رصيد المحفظة" variant="outline" onPress={() => action("apply_credit")} loading={busy} />
        <Button title="دفع Stripe" onPress={() => pay("stripe")} loading={busy} />
        <Button title="دفع PayPal" variant="outline" onPress={() => pay("paypal")} loading={busy} />
        {String(inv?.status || "") === "PAID" && inv?.orderId ? (
          <Button title="تحقق الهوية عبر Persona" onPress={() => router.push(`/identity/${String(inv.orderId)}`)} />
        ) : null}
      </ScrollView>
    </Screen>
  );
}
