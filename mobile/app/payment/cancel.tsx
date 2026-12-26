import React, { useEffect } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Loading } from "@/components/ui";

export default function PaymentCancelScreen() {
  const router = useRouter();
  const { invoiceId } = useLocalSearchParams<{ invoiceId?: string }>();
  useEffect(() => {
    if (invoiceId) router.replace(`/invoice/${invoiceId}`);
    else router.replace("/(tabs)/orders");
  }, [invoiceId, router]);
  return <Loading />;
}
