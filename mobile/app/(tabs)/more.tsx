import React from "react";
import { ScrollView, Text } from "react-native";
import { useRouter } from "expo-router";
import { useAuth } from "@/lib/auth";
import { Button, Card, Screen, Title } from "@/components/ui";
import { colors, spacing } from "@/constants/theme";

const LINKS: Array<{ title: string; href: string }> = [
  { title: "الفواتير", href: "/more/invoices" },
  { title: "المحفظة", href: "/more/wallet" },
  { title: "الاشتراكات", href: "/more/subscriptions" },
  { title: "الفريق", href: "/more/team" },
  { title: "الإشعارات", href: "/more/notifications" },
  { title: "المستندات / KYC", href: "/more/documents" },
  { title: "الخدمات", href: "/more/services" },
  { title: "الملف الشخصي", href: "/more/profile" },
];

export default function MoreScreen() {
  const router = useRouter();
  const { user, logout } = useAuth();

  return (
    <Screen>
      <ScrollView>
        <Title>المزيد</Title>
        <Card>
          <Text style={{ color: colors.text, textAlign: "right", fontWeight: "700" }}>{user?.name}</Text>
          <Text style={{ color: colors.muted, textAlign: "right" }}>{user?.email}</Text>
        </Card>
        {LINKS.map((l) => (
          <Card key={l.href} onPress={() => router.push(l.href as never)}>
            <Text style={{ color: colors.goldLight, textAlign: "right", fontWeight: "700", fontSize: 16 }}>
              {l.title}
            </Text>
          </Card>
        ))}
        <Button title="تسجيل الخروج" variant="danger" onPress={() => logout()} />
        <Text style={{ color: colors.muted, textAlign: "center", marginTop: spacing.lg }}>Eteform v1.0.0</Text>
      </ScrollView>
    </Screen>
  );
}
