import React, { useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, View } from "react-native";
import { Link } from "expo-router";
import { useAuth } from "@/lib/auth";
import { Button, ErrorText, Field, Muted, Screen, Title } from "@/components/ui";
import { colors, spacing } from "@/constants/theme";

export default function LoginScreen() {
  const { login, verifyTotp } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [totpCode, setTotpCode] = useState("");
  const [challenge, setChallenge] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit() {
    setError(null);
    setLoading(true);
    try {
      if (challenge) {
        const r = await verifyTotp(challenge, totpCode);
        if (!r.ok) setError(r.error || "رمز غير صحيح");
        return;
      }
      const r = await login(email.trim(), password);
      if (r.ok === false) setError(r.error);
      else if (r.ok === "totp") setChallenge(r.challenge);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Screen>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: "center" }}>
          <Title>Eteform</Title>
          <Muted>سجّل الدخول لمتابعة طلباتك وشركتك البريطانية</Muted>
          <View style={{ height: spacing.lg }} />
          <ErrorText>{error}</ErrorText>
          {!challenge ? (
            <>
              <Field
                label="البريد الإلكتروني"
                autoCapitalize="none"
                keyboardType="email-address"
                value={email}
                onChangeText={setEmail}
              />
              <Field
                label="كلمة المرور"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
              />
            </>
          ) : (
            <Field
              label="رمز التحقق الثنائي"
              keyboardType="number-pad"
              value={totpCode}
              onChangeText={setTotpCode}
            />
          )}
          <Button title={challenge ? "تأكيد الرمز" : "دخول"} onPress={onSubmit} loading={loading} />
          <View style={{ height: spacing.md }} />
          <Link href="/(auth)/register" style={{ color: colors.gold, textAlign: "center", marginBottom: 12 }}>
            إنشاء حساب جديد
          </Link>
          <Link href="/(auth)/forgot" style={{ color: colors.muted, textAlign: "center" }}>
            نسيت كلمة المرور؟
          </Link>
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}
