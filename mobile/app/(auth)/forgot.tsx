import React, { useState } from "react";
import { View } from "react-native";
import { Link } from "expo-router";
import { api } from "@/lib/api";
import { Button, ErrorText, Field, Muted, Screen, Title } from "@/components/ui";
import { colors, spacing } from "@/constants/theme";

export default function ForgotScreen() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit() {
    setLoading(true);
    setError(null);
    try {
      const { getMobileRecaptchaToken } = await import("@/lib/recaptcha");
      const recaptchaToken = await getMobileRecaptchaToken("mobile_forgot_password");
      if (recaptchaToken === null) {
        setError("فشل التحقق الأمني — حدّث التطبيق أو حاول من المتصفح");
        setLoading(false);
        return;
      }
      const res = await api("/api/mobile/auth/forgot-password", {
        method: "POST",
        auth: false,
        body: JSON.stringify({ email: email.trim(), recaptchaToken }),
      });
      if (!res.ok) setError(res.error);
      else setDone(true);
    } catch {
      setError("تعذّر إتمام الطلب");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Screen>
      <Title>استعادة كلمة المرور</Title>
      <Muted>سنرسل رابط إعادة التعيين إلى بريدك إن كان مسجّلًا</Muted>
      <View style={{ height: spacing.lg }} />
      {done ? (
        <Muted>تم إرسال التعليمات إن وُجد الحساب.</Muted>
      ) : (
        <>
          <ErrorText>{error}</ErrorText>
          <Field label="البريد" autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} />
          <Button title="إرسال" onPress={onSubmit} loading={loading} />
        </>
      )}
      <Link href="/(auth)/login" style={{ color: colors.gold, textAlign: "center", marginTop: 16 }}>
        العودة لتسجيل الدخول
      </Link>
    </Screen>
  );
}
