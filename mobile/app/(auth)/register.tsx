import React, { useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, View } from "react-native";
import { Link } from "expo-router";
import { useAuth } from "@/lib/auth";
import { Button, ErrorText, Field, Muted, Screen, Title } from "@/components/ui";
import { colors, spacing } from "@/constants/theme";

export default function RegisterScreen() {
  const { register } = useAuth();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit() {
    setError(null);
    setLoading(true);
    try {
      const r = await register({
        firstName,
        lastName,
        email: email.trim(),
        phone,
        password,
        password2,
        country: country.trim(),
      });
      if (!r.ok) setError(r.error || "تعذّر إنشاء الحساب");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Screen>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1 }}>
        <ScrollView>
          <Title>حساب جديد</Title>
          <Muted>أنشئ حسابك وابدأ تأسيس شركتك البريطانية</Muted>
          <View style={{ height: spacing.lg }} />
          <ErrorText>{error}</ErrorText>
          <Field label="الاسم الأول" value={firstName} onChangeText={setFirstName} />
          <Field label="اسم العائلة" value={lastName} onChangeText={setLastName} />
          <Field label="البريد" autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} />
          <Field label="الجوال" keyboardType="phone-pad" value={phone} onChangeText={setPhone} />
          <Field label="بلد الإقامة" value={country} onChangeText={setCountry} placeholder="مثال: مصر" />
          <Field label="كلمة المرور" secureTextEntry value={password} onChangeText={setPassword} />
          <Field label="تأكيد كلمة المرور" secureTextEntry value={password2} onChangeText={setPassword2} />
          <Button title="إنشاء الحساب" onPress={onSubmit} loading={loading} />
          <Link href="/(auth)/login" style={{ color: colors.gold, textAlign: "center", marginTop: 16 }}>
            لديك حساب؟ سجّل الدخول
          </Link>
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}
