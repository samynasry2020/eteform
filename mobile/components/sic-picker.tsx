import React, { useEffect, useMemo, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { apiBaseUrl } from "@/lib/api";
import { Field, Muted } from "@/components/ui";
import { colors, spacing } from "@/constants/theme";

export type SicEntry = {
  code: string;
  description_en: string;
  description_ar: string;
};

const MAX_SIC = 4;

export function SicPicker({
  selected,
  onChange,
}: {
  selected: string[];
  onChange: (codes: string[]) => void;
}) {
  const [entries, setEntries] = useState<SicEntry[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(`${apiBaseUrl()}/api/sic-codes`);
        if (!res.ok) throw new Error("load failed");
        const data = (await res.json()) as SicEntry[];
        if (!cancelled) {
          setEntries(Array.isArray(data) ? data : []);
          setError(Array.isArray(data) && data.length ? null : "قائمة رموز SIC فارغة");
        }
      } catch {
        if (!cancelled) setError("تعذّر تحميل رموز SIC. أعد المحاولة.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const byCode = useMemo(() => {
    const map = new Map<string, SicEntry>();
    for (const entry of entries) map.set(entry.code, entry);
    return map;
  }, [entries]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const source = q
      ? entries.filter(
          (entry) =>
            entry.code.includes(q) ||
            entry.description_ar.includes(query.trim()) ||
            entry.description_en.toLowerCase().includes(q),
        )
      : entries;
    return source.slice(0, 40);
  }, [entries, query]);

  function toggle(code: string) {
    if (selected.includes(code)) {
      onChange(selected.filter((item) => item !== code));
      return;
    }
    if (selected.length >= MAX_SIC) return;
    onChange([...selected, code]);
    setQuery("");
  }

  return (
    <View>
      <Text style={{ color: colors.goldLight, textAlign: "right", fontWeight: "700", marginBottom: 8 }}>
        رمز النشاط SIC
      </Text>
      <Muted>اختر من رمز واحد إلى 4 رموز تصف نشاط الشركة. القائمة الرسمية فيها {entries.length || "—"} رمزاً.</Muted>
      {selected.map((code) => {
        const entry = byCode.get(code);
        return (
          <Pressable key={code} onPress={() => toggle(code)} style={{ marginTop: spacing.sm }}>
            <Text style={{ color: colors.gold, textAlign: "right", fontWeight: "700" }}>
              {code} — {entry?.description_ar || "رمز مختار"}  ×
            </Text>
          </Pressable>
        );
      })}
      <View style={{ height: spacing.sm }} />
      <Field
        label="ابحث بالرمز أو النشاط"
        value={query}
        onChangeText={setQuery}
        placeholder="مثال: 62012 أو برمجيات"
      />
      {loading ? <Muted>جاري تحميل رموز SIC…</Muted> : null}
      {error ? <Text style={{ color: colors.danger, textAlign: "right" }}>{error}</Text> : null}
      {!loading && !error && filtered.length === 0 ? <Muted>لا توجد نتائج لهذا البحث.</Muted> : null}
      {filtered.map((entry) => {
        const active = selected.includes(entry.code);
        return (
          <Pressable
            key={entry.code}
            onPress={() => toggle(entry.code)}
            style={{
              borderWidth: 1,
              borderColor: active ? colors.gold : colors.border,
              borderRadius: 12,
              padding: 12,
              marginBottom: 8,
              backgroundColor: colors.surface,
            }}
          >
            <Text style={{ color: colors.goldLight, textAlign: "right", fontWeight: "800" }}>{entry.code}</Text>
            <Text style={{ color: colors.text, textAlign: "right" }}>{entry.description_ar}</Text>
            <Text style={{ color: colors.muted, textAlign: "left" }}>{entry.description_en}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}
