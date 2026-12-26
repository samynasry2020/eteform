import React, { useEffect, useState } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import { api } from "@/lib/api";
import { ErrorText, Loading, Screen } from "@/components/ui";

export default function PaymentReturnScreen() {
  const router = useRouter();
  const { invoiceId, status } = useLocalSearchParams<{ invoiceId?: string; status?: string }>();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function finish() {
      if (!invoiceId) {
        router.replace("/(tabs)/orders");
        return;
      }
      if (status === "cancelled") {
        router.replace(`/invoice/${invoiceId}`);
        return;
      }
      for (let attempt = 0; attempt < 10 && !cancelled; attempt += 1) {
        const invoice = await api<{ invoice?: { status?: string; orderId?: string }; status?: string; orderId?: string }>(
          `/api/mobile/invoices/${invoiceId}`,
        );
        const data = invoice.ok ? invoice.data : null;
        const paid = (data?.invoice?.status || data?.status) === "PAID";
        const orderId = data?.invoice?.orderId || data?.orderId;
        if (paid && orderId) {
          router.replace(`/identity/${orderId}`);
          return;
        }
        await new Promise((resolve) => setTimeout(resolve, 1500));
      }
      if (!cancelled) router.replace(`/invoice/${invoiceId}`);
    }
    void finish().catch(() => setError("تعذّر متابعة الطلب بعد الدفع"));
    return () => {
      cancelled = true;
    };
  }, [invoiceId, status, router]);

  if (error) {
    return (
      <Screen>
        <ErrorText>{error}</ErrorText>
      </Screen>
    );
  }
  return <Loading />;
}
