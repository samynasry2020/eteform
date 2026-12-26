import React, { useLayoutEffect, useState } from "react";
import {
  FlatList,
  RefreshControl,
  ScrollView,
  Text,
  View,
} from "react-native";
import { useLocalSearchParams, useNavigation, useRouter } from "expo-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import * as DocumentPicker from "expo-document-picker";
import * as WebBrowser from "expo-web-browser";
import { api, apiBaseUrl, getAccessToken } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import {
  Button,
  Card,
  ErrorText,
  Field,
  Loading,
  Muted,
  Row,
  Screen,
} from "@/components/ui";
import { colors, spacing } from "@/constants/theme";

const TITLES: Record<string, string> = {
  invoices: "الفواتير",
  wallet: "المحفظة",
  subscriptions: "الاشتراكات",
  team: "الفريق",
  notifications: "الإشعارات",
  documents: "المستندات / KYC",
  services: "الخدمات",
  profile: "الملف الشخصي",
};

export default function MoreSectionScreen() {
  const { section } = useLocalSearchParams<{ section: string }>();
  const navigation = useNavigation();
  const key = String(section || "profile");

  useLayoutEffect(() => {
    navigation.setOptions({ title: TITLES[key] || key });
  }, [navigation, key]);

  if (key === "invoices") return <InvoicesSection />;
  if (key === "wallet") return <WalletSection />;
  if (key === "subscriptions") return <SubscriptionsSection />;
  if (key === "team") return <TeamSection />;
  if (key === "notifications") return <NotificationsSection />;
  if (key === "documents") return <DocumentsSection />;
  if (key === "services") return <ServicesSection />;
  return <ProfileSection />;
}

function InvoicesSection() {
  const router = useRouter();
  const q = useQuery({
    queryKey: ["invoices"],
    queryFn: async () => {
      const res = await api<{ invoices: Array<Record<string, unknown>> } | Array<Record<string, unknown>>>(
        "/api/mobile/invoices",
      );
      if (!res.ok) throw new Error(res.error);
      const d = res.data as { invoices?: Array<Record<string, unknown>> } | Array<Record<string, unknown>>;
      return Array.isArray(d) ? d : d.invoices || [];
    },
  });
  if (q.isLoading) return <Loading />;
  return (
    <Screen>
      <FlatList
        data={q.data || []}
        keyExtractor={(i) => String(i.id)}
        refreshControl={<RefreshControl refreshing={q.isRefetching} onRefresh={() => q.refetch()} tintColor={colors.gold} />}
        ListEmptyComponent={<Muted>لا فواتير</Muted>}
        renderItem={({ item }) => (
          <Card onPress={() => router.push(`/invoice/${item.id}`)}>
            <Text style={{ color: colors.text, fontWeight: "700", textAlign: "right" }}>
              {String(item.invoiceNumber || item.id)}
            </Text>
            <Muted>
              {String(item.status)} · £{String(item.total ?? "—")}
            </Muted>
          </Card>
        )}
      />
    </Screen>
  );
}

function WalletSection() {
  const { refreshMe, user } = useAuth();
  const [amount, setAmount] = useState("50");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const q = useQuery({
    queryKey: ["wallet"],
    queryFn: async () => {
      const res = await api<Record<string, unknown>>("/api/mobile/wallet");
      if (!res.ok) throw new Error(res.error);
      return res.data;
    },
  });

  async function topUp() {
    setBusy(true);
    setError(null);
    const res = await api<{ url?: string; checkoutUrl?: string }>("/api/mobile/wallet", {
      method: "POST",
      body: JSON.stringify({
        amount: Number(amount),
        returnUrl: "eteform://payment/return",
        cancelUrl: "eteform://payment/cancel",
      }),
    });
    setBusy(false);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    const url = res.data.url || res.data.checkoutUrl;
    if (url) await WebBrowser.openBrowserAsync(url);
    await refreshMe();
    q.refetch();
  }

  if (q.isLoading) return <Loading />;
  return (
    <Screen>
      <ScrollView>
        <Card>
          <Text style={{ color: colors.goldLight, fontSize: 28, fontWeight: "800", textAlign: "center" }}>
            £{(user?.creditBalance ?? Number(q.data?.balance ?? 0)).toFixed(2)}
          </Text>
          <Muted>رصيد المحفظة</Muted>
        </Card>
        <ErrorText>{error}</ErrorText>
        <Field label="مبلغ الشحن (£)" keyboardType="decimal-pad" value={amount} onChangeText={setAmount} />
        <Button title="شحن الرصيد" onPress={topUp} loading={busy} />
      </ScrollView>
    </Screen>
  );
}

function SubscriptionsSection() {
  const qc = useQueryClient();
  const q = useQuery({
    queryKey: ["subscriptions"],
    queryFn: async () => {
      const res = await api<{ subscriptions: Array<Record<string, unknown>> } | Array<Record<string, unknown>>>(
        "/api/mobile/subscriptions",
      );
      if (!res.ok) throw new Error(res.error);
      const d = res.data as { subscriptions?: Array<Record<string, unknown>> } | Array<Record<string, unknown>>;
      return Array.isArray(d) ? d : d.subscriptions || [];
    },
  });

  async function cancel(id: string) {
    await api("/api/mobile/subscriptions", {
      method: "POST",
      body: JSON.stringify({ id, action: "cancel" }),
    });
    qc.invalidateQueries({ queryKey: ["subscriptions"] });
  }

  if (q.isLoading) return <Loading />;
  return (
    <Screen>
      <FlatList
        data={q.data || []}
        keyExtractor={(i) => String(i.id)}
        ListEmptyComponent={<Muted>لا اشتراكات</Muted>}
        renderItem={({ item }) => (
          <Card>
            <Text style={{ color: colors.text, fontWeight: "700", textAlign: "right" }}>
              {String(item.name || item.serviceName || item.id)}
            </Text>
            <Muted>{String(item.status)}</Muted>
            {String(item.status) === "ACTIVE" ? (
              <Button title="إلغاء" variant="danger" onPress={() => cancel(String(item.id))} />
            ) : null}
          </Card>
        )}
      />
    </Screen>
  );
}

function TeamSection() {
  const qc = useQueryClient();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const q = useQuery({
    queryKey: ["team"],
    queryFn: async () => {
      const res = await api<{ members: Array<Record<string, unknown>> } | Array<Record<string, unknown>>>(
        "/api/mobile/team",
      );
      if (!res.ok) throw new Error(res.error);
      const d = res.data as { members?: Array<Record<string, unknown>> } | Array<Record<string, unknown>>;
      return Array.isArray(d) ? d : d.members || [];
    },
  });

  async function invite() {
    setError(null);
    const res = await api("/api/mobile/team", {
      method: "POST",
      body: JSON.stringify({ action: "invite", email }),
    });
    if (!res.ok) setError(res.error);
    else {
      setEmail("");
      qc.invalidateQueries({ queryKey: ["team"] });
    }
  }

  async function revoke(id: string) {
    await api("/api/mobile/team", {
      method: "POST",
      body: JSON.stringify({ action: "revoke", id }),
    });
    qc.invalidateQueries({ queryKey: ["team"] });
  }

  if (q.isLoading) return <Loading />;
  return (
    <Screen>
      <FlatList
        data={q.data || []}
        keyExtractor={(i, idx) => String(i.id || idx)}
        ListHeaderComponent={
          <View style={{ marginBottom: spacing.md }}>
            <ErrorText>{error}</ErrorText>
            <Field label="دعوة بالبريد" autoCapitalize="none" value={email} onChangeText={setEmail} />
            <Button title="إرسال دعوة" onPress={invite} />
          </View>
        }
        ListEmptyComponent={<Muted>لا أعضاء بعد</Muted>}
        renderItem={({ item }) => (
          <Card>
            <Text style={{ color: colors.text, textAlign: "right", fontWeight: "700" }}>
              {String(item.email || item.name || item.id)}
            </Text>
            <Muted>{String(item.role || item.status || "")}</Muted>
            <Button title="إزالة" variant="outline" onPress={() => revoke(String(item.id))} />
          </Card>
        )}
      />
    </Screen>
  );
}

function NotificationsSection() {
  const qc = useQueryClient();
  const q = useQuery({
    queryKey: ["notifications"],
    queryFn: async () => {
      const res = await api<{ notifications: Array<Record<string, unknown>> } | Array<Record<string, unknown>>>(
        "/api/mobile/notifications",
      );
      if (!res.ok) throw new Error(res.error);
      const d = res.data as { notifications?: Array<Record<string, unknown>> } | Array<Record<string, unknown>>;
      return Array.isArray(d) ? d : d.notifications || [];
    },
  });

  async function readAll() {
    await api("/api/mobile/notifications", {
      method: "POST",
      body: JSON.stringify({ action: "read_all" }),
    });
    qc.invalidateQueries({ queryKey: ["notifications"] });
  }

  if (q.isLoading) return <Loading />;
  return (
    <Screen>
      <Button title="تعليم الكل كمقروء" variant="outline" onPress={readAll} />
      <FlatList
        data={q.data || []}
        keyExtractor={(i) => String(i.id)}
        ListEmptyComponent={<Muted>لا إشعارات</Muted>}
        renderItem={({ item }) => (
          <Card>
            <Text style={{ color: item.isRead ? colors.muted : colors.text, textAlign: "right", fontWeight: "700" }}>
              {String(item.title || "إشعار")}
            </Text>
            <Muted>{String(item.body || "")}</Muted>
          </Card>
        )}
      />
    </Screen>
  );
}

function DocumentsSection() {
  const q = useQuery({
    queryKey: ["documents"],
    queryFn: async () => {
      const res = await api<Record<string, unknown>>("/api/mobile/documents");
      if (!res.ok) throw new Error(res.error);
      return res.data;
    },
  });
  const kycQ = useQuery({
    queryKey: ["kyc"],
    queryFn: async () => {
      const res = await api<Record<string, unknown>>("/api/mobile/documents/kyc");
      if (!res.ok) throw new Error(res.error);
      return res.data;
    },
  });
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function upload(orderId: string) {
    const picked = await DocumentPicker.getDocumentAsync({
      copyToCacheDirectory: true,
      type: ["image/*", "application/pdf"],
    });
    if (picked.canceled || !picked.assets?.[0]) return;
    const asset = picked.assets[0];
    setBusy(true);
    setError(null);
    const token = await getAccessToken();
    const form = new FormData();
    form.append("orderId", orderId);
    form.append("file", {
      uri: asset.uri,
      name: asset.name || "document.pdf",
      type: asset.mimeType || "application/octet-stream",
    } as unknown as Blob);
    try {
      const res = await fetch(`${apiBaseUrl()}/api/mobile/documents/kyc`, {
        method: "POST",
        headers: token ? { Authorization: `Bearer ${token}` } : undefined,
        body: form,
      });
      const json = await res.json();
      if (!json.ok) setError(json.error || "فشل الرفع");
      else {
        q.refetch();
        kycQ.refetch();
      }
    } catch {
      setError("فشل الرفع");
    } finally {
      setBusy(false);
    }
  }

  if (q.isLoading || kycQ.isLoading) return <Loading />;
  const docs = (Array.isArray(q.data) ? q.data : (q.data as { documents?: unknown[] })?.documents) || [];
  const kycOrders =
    (Array.isArray(kycQ.data) ? kycQ.data : (kycQ.data as { orders?: Array<{ id: string; orderNumber?: string }> })?.orders) ||
    [];

  return (
    <Screen>
      <ScrollView>
        <ErrorText>{error}</ErrorText>
        <Text style={{ color: colors.goldLight, fontWeight: "700", textAlign: "right", marginBottom: 8 }}>
          طلبات تحتاج KYC
        </Text>
        {kycOrders.length === 0 ? <Muted>لا شيء معلّق</Muted> : null}
        {kycOrders.map((o) => (
          <Card key={o.id}>
            <Text style={{ color: colors.text, textAlign: "right", fontWeight: "700" }}>
              {o.orderNumber || o.id}
            </Text>
            <Button title="رفع مستند" onPress={() => upload(o.id)} loading={busy} />
          </Card>
        ))}
        <View style={{ height: spacing.md }} />
        <Text style={{ color: colors.goldLight, fontWeight: "700", textAlign: "right", marginBottom: 8 }}>
          مستنداتك
        </Text>
        {(docs as Array<Record<string, unknown>>).map((d) => (
          <Card key={String(d.id)}>
            <Text style={{ color: colors.text, textAlign: "right" }}>{String(d.name || d.fileName || d.id)}</Text>
            <Muted>{String(d.type || d.status || "")}</Muted>
          </Card>
        ))}
      </ScrollView>
    </Screen>
  );
}

function ServicesSection() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const q = useQuery({
    queryKey: ["catalog"],
    queryFn: async () => {
      const res = await api<Record<string, unknown>>("/api/mobile/services/catalog");
      if (!res.ok) throw new Error(res.error);
      return res.data;
    },
  });

  async function orderService(slug: string) {
    setBusy(true);
    setError(null);
    const res = await api<{ orderId?: string; invoiceId?: string }>("/api/mobile/services/order", {
      method: "POST",
      body: JSON.stringify({ serviceSlug: slug }),
    });
    setBusy(false);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    if (res.data.invoiceId) router.push(`/invoice/${res.data.invoiceId}`);
    else if (res.data.orderId) router.push(`/order/${res.data.orderId}`);
  }

  if (q.isLoading) return <Loading />;
  const services =
    (Array.isArray(q.data) ? q.data : (q.data as { services?: Array<Record<string, unknown>> })?.services) ||
    [];

  return (
    <Screen>
      <FlatList
        data={services as Array<Record<string, unknown>>}
        keyExtractor={(i) => String(i.slug || i.id)}
        ListHeaderComponent={<ErrorText>{error}</ErrorText>}
        ListEmptyComponent={<Muted>لا خدمات</Muted>}
        renderItem={({ item }) => (
          <Card>
            <Text style={{ color: colors.text, fontWeight: "700", textAlign: "right" }}>
              {String(item.nameAr || item.name || item.slug)}
            </Text>
            <Muted>£{String(item.price ?? "—")}</Muted>
            <Button title="اطلب الخدمة" onPress={() => orderService(String(item.slug))} loading={busy} />
          </Card>
        )}
      />
    </Screen>
  );
}

function ProfileSection() {
  const { user, refreshMe, logout } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function save() {
    setBusy(true);
    setError(null);
    const res = await api("/api/mobile/profile", {
      method: "PATCH",
      body: JSON.stringify({ name, phone }),
    });
    setBusy(false);
    if (!res.ok) setError(res.error);
    else {
      setMsg("تم الحفظ");
      refreshMe();
    }
  }

  async function changePassword() {
    setBusy(true);
    setError(null);
    const res = await api("/api/mobile/profile", {
      method: "POST",
      body: JSON.stringify({ action: "change_password", currentPassword, newPassword }),
    });
    setBusy(false);
    if (!res.ok) setError(res.error);
    else {
      setMsg("تم تغيير كلمة المرور");
      setCurrentPassword("");
      setNewPassword("");
    }
  }

  return (
    <Screen>
      <ScrollView>
        <ErrorText>{error}</ErrorText>
        {msg ? <Text style={{ color: colors.success, textAlign: "right" }}>{msg}</Text> : null}
        <Row label="البريد" value={user?.email} />
        <Field label="الاسم" value={name} onChangeText={setName} />
        <Field label="الجوال" value={phone} onChangeText={setPhone} />
        <Button title="حفظ الملف" onPress={save} loading={busy} />
        <View style={{ height: spacing.lg }} />
        <Field label="كلمة المرور الحالية" secureTextEntry value={currentPassword} onChangeText={setCurrentPassword} />
        <Field label="كلمة المرور الجديدة" secureTextEntry value={newPassword} onChangeText={setNewPassword} />
        <Button title="تغيير كلمة المرور" variant="outline" onPress={changePassword} loading={busy} />
        <Button title="تسجيل الخروج" variant="danger" onPress={() => logout()} />
      </ScrollView>
    </Screen>
  );
}
