import React, { useMemo, useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { SicPicker } from "@/components/sic-picker";
import { Button, Card, ErrorText, Field, Loading, Muted, Screen, Title } from "@/components/ui";
import { colors, spacing } from "@/constants/theme";

type Pkg = {
  id: string;
  slug: string;
  name?: string;
  price?: number;
  priceLabel?: string;
  note?: string;
};

type Activity = {
  id: string;
  slug: string;
  name?: string;
  price?: number;
  priceLabel?: string;
  note?: string;
};

type Partner = {
  name: string;
  share_pct: string;
  nationality: string;
  dob: string;
  address: string;
};

const emptyPartner = (name = ""): Partner => ({
  name,
  share_pct: "100",
  nationality: "",
  dob: "",
  address: "",
});

export default function FormationWizardScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const [step, setStep] = useState(0);
  const [companyName, setCompanyName] = useState("");
  const [nameStatus, setNameStatus] = useState<string | null>(null);
  const [nameConfirmed, setNameConfirmed] = useState(false);
  const [packageId, setPackageId] = useState<string | null>(null);
  const [activityId, setActivityId] = useState<string | null>(null);
  const [partners, setPartners] = useState<Partner[]>([emptyPartner(user?.name || "")]);
  const [sicCodes, setSicCodes] = useState<string[]>([]);
  const [activity, setActivity] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"stripe" | "paypal">("stripe");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const schemaQ = useQuery({
    queryKey: ["formation-schema"],
    queryFn: async () => {
      const res = await api<{ packages?: Pkg[]; activities?: Activity[] }>(
        "/api/mobile/formation/schema?language=ar",
      );
      if (!res.ok) throw new Error(res.error);
      return res.data;
    },
  });

  const packages = schemaQ.data?.packages || [];
  const activities = schemaQ.data?.activities || [];

  const shareTotal = useMemo(
    () => partners.reduce((sum, partner) => sum + (Number(partner.share_pct) || 0), 0),
    [partners],
  );

  const partnersReady = partners.every(
    (partner) =>
      partner.name.trim() &&
      partner.share_pct.trim() &&
      partner.nationality.trim() &&
      partner.dob.trim() &&
      partner.address.trim(),
  ) && Math.abs(shareTotal - 100) < 0.01;

  async function checkName() {
    setBusy(true);
    setNameStatus(null);
    setNameConfirmed(false);
    const res = await api<{ available?: boolean; matches?: Array<{ title?: string }> }>(
      `/api/companies-house/check-name?q=${encodeURIComponent(companyName.trim())}`,
      { auth: false },
    );
    setBusy(false);
    if (!res.ok) {
      setNameStatus("تعذّر الفحص الآن. يمكنك التأكيد والمتابعة وسنراجع الاسم قبل التقديم.");
      return;
    }
    const matches = res.data.matches || [];
    if (res.data.available && matches.length === 0) {
      setNameConfirmed(true);
      setNameStatus("لم يظهر اسم مطابق في سجل الشركات.");
      return;
    }
    const titles = matches.slice(0, 3).map((item) => item.title).filter(Boolean).join("، ");
    setNameStatus(titles ? `ظهرت أسماء قريبة: ${titles}` : "راجع الاسم قبل المتابعة.");
  }

  function updatePartner(index: number, patch: Partial<Partner>) {
    setPartners((current) => current.map((partner, i) => (i === index ? { ...partner, ...patch } : partner)));
  }

  function buildPayload() {
    return {
      locale: "ar",
      company_name: companyName.trim(),
      name_confirmed: nameConfirmed,
      pid: packageId || undefined,
      activity_id: activityId || undefined,
      business_activity: activity.trim(),
      payment_method: paymentMethod,
      sic_codes: sicCodes,
      sic_code: sicCodes.join(","),
      partners: partners.map((partner) => ({
        name: partner.name.trim(),
        share_pct: partner.share_pct.trim(),
        nationality: partner.nationality.trim(),
        dob: partner.dob.trim(),
        address: partner.address.trim(),
        roles: ["director", "shareholder"],
      })),
      addon_ids: [],
      selected_options: [],
      custom_field_values: {},
    };
  }

  async function launch() {
    setBusy(true);
    setError(null);
    const payload = buildPayload();
    const saved = await api("/api/mobile/formation/save", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    if (!saved.ok) {
      setBusy(false);
      setError(saved.error);
      return;
    }
    const res = await api<{ orderId?: string; invoiceId?: string }>(
      "/api/mobile/formation/launch",
      { method: "POST", body: JSON.stringify(payload) },
    );
    setBusy(false);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    if (res.data.orderId) router.replace(`/order/${res.data.orderId}`);
    else if (res.data.invoiceId) router.replace(`/invoice/${res.data.invoiceId}`);
    else router.replace("/(tabs)/orders");
  }

  if (schemaQ.isLoading) return <Loading />;

  return (
    <Screen>
      <ScrollView>
        <Title>تأسيس UK Ltd</Title>
        <Muted>خطوة {step + 1} من 5</Muted>
        <View style={{ height: spacing.md }} />
        <ErrorText>{error}</ErrorText>
        {schemaQ.isError ? (
          <ErrorText>{schemaQ.error instanceof Error ? schemaQ.error.message : "تعذّر تحميل الباقات"}</ErrorText>
        ) : null}

        {step === 0 ? (
          <>
            <Field
              label="اسم الشركة المقترح"
              value={companyName}
              onChangeText={(value) => {
                setCompanyName(value);
                setNameConfirmed(false);
                setNameStatus(null);
              }}
            />
            <Button title="فحص التوفر" variant="outline" onPress={checkName} loading={busy} />
            {nameStatus ? <Muted>{nameStatus}</Muted> : null}
            <Button
              title={nameConfirmed ? "الاسم مؤكد" : "أؤكد الاسم وأتابع"}
              variant="outline"
              onPress={() => setNameConfirmed(true)}
              disabled={!companyName.trim()}
            />
            <Button title="التالي" onPress={() => setStep(1)} disabled={!companyName.trim() || !nameConfirmed} />
          </>
        ) : null}

        {step === 1 ? (
          <>
            <Text style={{ color: colors.goldLight, textAlign: "right", fontWeight: "700", marginBottom: 8 }}>
              اختر باقة التأسيس
            </Text>
            {packages.length === 0 ? <Muted>لا توجد باقات تأسيس ظاهرة الآن.</Muted> : null}
            {packages.map((pkg) => (
              <Card
                key={pkg.id}
                onPress={() => {
                  setPackageId(pkg.id);
                  setActivityId(null);
                }}
              >
                <Text style={{ color: packageId === pkg.id ? colors.gold : colors.text, textAlign: "right", fontWeight: "700" }}>
                  {pkg.name || pkg.slug}
                </Text>
                <Muted>{pkg.priceLabel || `£${pkg.price ?? "—"}`}</Muted>
                {pkg.note ? <Muted>{pkg.note}</Muted> : null}
              </Card>
            ))}
            {activities.length ? (
              <Text style={{ color: colors.goldLight, textAlign: "right", fontWeight: "700", marginVertical: 8 }}>
                أو باقة نشاط
              </Text>
            ) : null}
            {activities.map((item) => (
              <Card
                key={item.id}
                onPress={() => {
                  setActivityId(item.id);
                  setPackageId(null);
                }}
              >
                <Text style={{ color: activityId === item.id ? colors.gold : colors.text, textAlign: "right", fontWeight: "700" }}>
                  {item.name || item.slug}
                </Text>
                <Muted>{item.priceLabel || `£${item.price ?? "—"}`}</Muted>
                {item.note ? <Muted>{item.note}</Muted> : null}
              </Card>
            ))}
            <Button title="رجوع" variant="outline" onPress={() => setStep(0)} />
            <Button title="التالي" onPress={() => setStep(2)} disabled={!packageId && !activityId} />
          </>
        ) : null}

        {step === 2 ? (
          <>
            <Text style={{ color: colors.goldLight, textAlign: "right", fontWeight: "700", marginBottom: 8 }}>
              المديرون والمساهمون
            </Text>
            <Muted>مجموع نسب الأسهم يجب أن يساوي 100.</Muted>
            {partners.map((partner, index) => (
              <Card key={index}>
                <Field label="الاسم الكامل" value={partner.name} onChangeText={(value) => updatePartner(index, { name: value })} />
                <Field label="نسبة الأسهم %" value={partner.share_pct} onChangeText={(value) => updatePartner(index, { share_pct: value })} keyboardType="numeric" />
                <Field label="الجنسية" value={partner.nationality} onChangeText={(value) => updatePartner(index, { nationality: value })} />
                <Field label="تاريخ الميلاد YYYY-MM-DD" value={partner.dob} onChangeText={(value) => updatePartner(index, { dob: value })} />
                <Field label="عنوان السكن" value={partner.address} onChangeText={(value) => updatePartner(index, { address: value })} />
                {partners.length > 1 ? (
                  <Button
                    title="حذف هذا الشخص"
                    variant="outline"
                    onPress={() => setPartners((current) => current.filter((_, i) => i !== index))}
                  />
                ) : null}
              </Card>
            ))}
            <Button
              title="إضافة شخص"
              variant="outline"
              onPress={() => setPartners((current) => [...current, { ...emptyPartner(), share_pct: "" }])}
            />
            {!partnersReady ? <Muted>أكمل بيانات كل شخص، واجعل مجموع الأسهم 100.</Muted> : null}
            <Button title="رجوع" variant="outline" onPress={() => setStep(1)} />
            <Button title="التالي" onPress={() => setStep(3)} disabled={!partnersReady} />
          </>
        ) : null}

        {step === 3 ? (
          <>
            <SicPicker selected={sicCodes} onChange={setSicCodes} />
            <Field
              label="وصف النشاط التجاري"
              value={activity}
              onChangeText={setActivity}
              placeholder="مثال: تطوير برمجيات لعملاء في بريطانيا"
            />
            <Button title="رجوع" variant="outline" onPress={() => setStep(2)} />
            <Button title="التالي" onPress={() => setStep(4)} disabled={sicCodes.length === 0 || !activity.trim()} />
          </>
        ) : null}

        {step === 4 ? (
          <>
            <Text style={{ color: colors.goldLight, textAlign: "right", fontWeight: "700", marginBottom: 8 }}>
              طريقة الدفع
            </Text>
            <Card onPress={() => setPaymentMethod("stripe")}>
              <Text style={{ color: paymentMethod === "stripe" ? colors.gold : colors.text, textAlign: "right" }}>بطاقة</Text>
            </Card>
            <Card onPress={() => setPaymentMethod("paypal")}>
              <Text style={{ color: paymentMethod === "paypal" ? colors.gold : colors.text, textAlign: "right" }}>PayPal</Text>
            </Card>
            <Card>
              <Muted>الملخص</Muted>
              <Text style={{ color: colors.text, textAlign: "right" }}>{companyName}</Text>
              <Text style={{ color: colors.muted, textAlign: "right" }}>
                {packages.find((pkg) => pkg.id === packageId)?.name ||
                  activities.find((item) => item.id === activityId)?.name ||
                  "—"}
              </Text>
              <Text style={{ color: colors.muted, textAlign: "right" }}>{sicCodes.join("، ")}</Text>
              <Text style={{ color: colors.muted, textAlign: "right" }}>{activity}</Text>
            </Card>
            <Button title="رجوع" variant="outline" onPress={() => setStep(3)} />
            <Button title="إنشاء الطلب" onPress={launch} loading={busy} />
          </>
        ) : null}
      </ScrollView>
    </Screen>
  );
}
