"use client";

import { useEffect, useState } from "react";

export function StartIdentityAfterPayment({
  orderId,
  enabled,
  autoStart,
}: {
  orderId: string;
  enabled: boolean;
  autoStart: boolean;
}) {
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled || !autoStart) return;
    let cancelled = false;

    async function start() {
      for (let attempt = 0; attempt < 12 && !cancelled; attempt += 1) {
        try {
          const res = await fetch(`/api/orders/${orderId}/identity`, {
            method: "POST",
            credentials: "same-origin",
          });
          const data = (await res.json()) as {
            paid?: boolean;
            nextVerifyUrl?: string | null;
            needed?: boolean;
          };
          if (data.nextVerifyUrl) {
            window.location.href = data.nextVerifyUrl;
            return;
          }
          if (data.paid && data.needed === false) return;
          if (data.paid && !data.nextVerifyUrl) {
            setMessage("تعذّر فتح تحقق الهوية الآن. افتح صفحة الطلب وحاول مرة أخرى.");
            return;
          }
        } catch {
          /* payment confirmation can lag the return URL */
        }
        await new Promise((resolve) => setTimeout(resolve, 1500));
      }
      if (!cancelled) {
        setMessage("الدفع قيد التأكيد. تحقق الهوية يبدأ فور تأكيد البوابة.");
      }
    }

    void start();
    return () => {
      cancelled = true;
    };
  }, [orderId, enabled, autoStart]);

  if (!message) return null;
  return (
    <div className="invoice-alert invoice-alert--warning" role="status">
      {message}
    </div>
  );
}
