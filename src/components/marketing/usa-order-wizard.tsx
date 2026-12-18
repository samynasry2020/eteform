"use client";

import { recaptchaErrorMessage } from "@/lib/recaptcha";
import {
  executeRecaptcha,
  isRecaptchaReady,
} from "@/components/site/recaptcha-client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { SiteLocale } from "@/lib/locale";
import { withLocalePrefix } from "@/lib/locale";
import type {
  UsaCorpTaxElection,
  UsaEntityType,
  UsaLlcStructure,
  UsaPackageKind,
  UsaStateQuote,
} from "@/lib/entitymachine/pricing";

type PaymentMethod = { id: string; name: string };

type Props = {
  locale: SiteLocale;
  llcStates: UsaStateQuote[];
  corpStates: UsaStateQuote[];
  paymentMethods: PaymentMethod[];
  isAuthenticated: boolean;
  prefill?: {
    state?: string;
    entity?: UsaEntityType;
    packageKind?: UsaPackageKind;
    structure?: UsaLlcStructure;
    tax?: UsaCorpTaxElection;
  };
};

type PartnerDraft = {
  fullName: string;
  email: string;
  phone: string;
  nationality: string;
  country: string;
  address: string;
  dob: string;
  sharePct: string;
  role: "member" | "manager" | "shareholder" | "director";
};

type Draft = {
  entityType: UsaEntityType;
  structureType: UsaLlcStructure;
  taxElection: UsaCorpTaxElection;
  stateCode: string;
  packageKind: UsaPackageKind;
  companyName: string;
  activity: string;
  partners: PartnerDraft[];
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  contactAddress: string;
  contactCity: string;
  contactCountry: string;
  password: string;
  passwordConfirm: string;
  paymentMethod: "stripe" | "paypal" | "";
  registeredAgentAddressConfirmed: boolean;
};

function money(n: number, locale: SiteLocale) {
  const rounded = Math.round(n * 100) / 100;
  return locale === "en" ? `$${rounded}` : `${rounded}$`;
}

function emptyPartner(
  entityType: UsaEntityType,
  sharePct = "100",
): PartnerDraft {
  return {
    fullName: "",
    email: "",
    phone: "",
    nationality: "",
    country: "",
    address: "",
    dob: "",
    sharePct,
    role: entityType === "LLC" ? "member" : "shareholder",
  };
}

function paymentLabel(id: string, name: string, isEn: boolean) {
  if (id === "stripe") return isEn ? "Card via Stripe" : "بطاقة عبر سترايب";
  if (id === "paypal") return isEn ? "PayPal" : "PayPal";
  return name;
}

export function UsaOrderWizard({
  locale,
  llcStates,
  corpStates,
  paymentMethods,
  isAuthenticated,
  prefill,
}: Props) {
  const router = useRouter();
  const isEn = locale === "en";
  const L = (path: string) => withLocalePrefix(path, locale);
  const stripeWord = isEn ? "Stripe" : "سترايب";

  const initialEntity: UsaEntityType =
    prefill?.entity === "CORP" ? "CORP" : "LLC";
  const initialStates = initialEntity === "LLC" ? llcStates : corpStates;
  const initialState =
    initialStates.find((s) => s.code === prefill?.state)?.code ||
    initialStates.find((s) => s.code === "WY")?.code ||
    initialStates[0]?.code ||
    "WY";

  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<Draft>({
    entityType: initialEntity,
    structureType: prefill?.structure || "MEMBER",
    taxElection: prefill?.tax || "C",
    stateCode: initialState,
    packageKind: prefill?.packageKind || "full",
    companyName: "",
    activity: "",
    partners: [emptyPartner(initialEntity)],
    contactName: "",
    contactEmail: "",
    contactPhone: "",
    contactAddress: "",
    contactCity: "",
    contactCountry: "",
    password: "",
    passwordConfirm: "",
    paymentMethod: "",
    registeredAgentAddressConfirmed: false,
  });
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const states = draft.entityType === "LLC" ? llcStates : corpStates;
  const selected = useMemo(
    () => states.find((s) => s.code === draft.stateCode) || states[0],
    [states, draft.stateCode],
  );
  const raAddress = selected?.registeredAgentAddress || null;

  const sharesTotal = useMemo(
    () =>
      Math.round(
        draft.partners.reduce(
          (sum, p) => sum + (Number.parseFloat(p.sharePct) || 0),
          0,
        ) * 100,
      ) / 100,
    [draft.partners],
  );

  const steps = isEn
    ? ["Entity & state", "Company", "Partners", "Account", "Pay"]
    : ["الكيان والولاية", "الشركة", "الشركاء", "الحساب", "الدفع"];

  function patch(partial: Partial<Draft>) {
    setDraft((prev) => {
      const next = { ...prev, ...partial };
      // Changing state / package requires re-confirming the RA address.
      if (
        partial.stateCode != null ||
        partial.packageKind != null ||
        partial.entityType != null
      ) {
        next.registeredAgentAddressConfirmed = false;
      }
      return next;
    });
    setError(null);
  }

  function onEntityChange(entityType: UsaEntityType) {
    const list = entityType === "LLC" ? llcStates : corpStates;
    const keep = list.some((s) => s.code === draft.stateCode)
      ? draft.stateCode
      : list[0]?.code || "WY";
    patch({
      entityType,
      stateCode: keep,
      partners: draft.partners.map((p) => ({
        ...p,
        role:
          entityType === "LLC"
            ? p.role === "shareholder" || p.role === "director"
              ? "member"
              : p.role
            : p.role === "member" || p.role === "manager"
              ? "shareholder"
              : p.role,
      })),
    });
  }

  function updatePartner(index: number, partial: Partial<PartnerDraft>) {
    patch({
      partners: draft.partners.map((p, i) =>
        i === index ? { ...p, ...partial } : p,
      ),
    });
  }

  function addPartner() {
    if (draft.partners.length >= 20) return;
    const equal = String(
      Math.round((100 / (draft.partners.length + 1)) * 100) / 100,
    );
    const next = [
      ...draft.partners.map((p) => ({ ...p, sharePct: equal })),
      emptyPartner(draft.entityType, equal),
    ];
    patch({ partners: next });
  }

  function removePartner(index: number) {
    if (draft.partners.length <= 1) return;
    const remaining = draft.partners.filter((_, i) => i !== index);
    const equal = String(Math.round((100 / remaining.length) * 100) / 100);
    patch({
      partners: remaining.map((p) => ({ ...p, sharePct: equal })),
    });
  }

  function fillContactFromFirstPartner() {
    const first = draft.partners[0];
    if (!first) return;
    patch({
      contactName: first.fullName || draft.contactName,
      contactEmail: first.email || draft.contactEmail,
      contactPhone: first.phone || draft.contactPhone,
      contactAddress: first.address || draft.contactAddress,
      contactCountry: first.country || draft.contactCountry,
    });
  }

  function validateStep(index: number): string | null {
    if (index === 0 && !selected) {
      return isEn ? "Choose a state." : "اختر ولاية.";
    }
    if (index === 0 && draft.packageKind === "full") {
      if (!selected?.registeredAgentAddress) {
        return isEn
          ? "Registered agent street address for this state is not loaded yet. Contact support or pick another state."
          : "عنوان الوكيل المسجّل لهذه الولاية غير متوفر بعد. تواصل مع الدعم أو اختر ولاية أخرى.";
      }
      if (!draft.registeredAgentAddressConfirmed) {
        return isEn
          ? "Confirm the registered agent address for this state to continue."
          : "أكّد عنوان الوكيل المسجّل لهذه الولاية للمتابعة.";
      }
    }
    if (index === 1) {
      if (draft.companyName.trim().length < 2) {
        return isEn
          ? "Enter the proposed company name."
          : "أدخل الاسم المقترح للشركة.";
      }
      if (draft.activity.trim().length < 2) {
        return isEn ? "Enter the activity." : "أدخل النشاط.";
      }
    }
    if (index === 2) {
      for (let i = 0; i < draft.partners.length; i++) {
        const p = draft.partners[i]!;
        const n = i + 1;
        if (p.fullName.trim().length < 2) {
          return isEn
            ? `Partner #${n}: enter full name.`
            : `الشريك #${n}: أدخل الاسم الكامل.`;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email.trim())) {
          return isEn
            ? `Partner #${n}: enter a valid email.`
            : `الشريك #${n}: أدخل بريداً صالحاً.`;
        }
        if (p.phone.trim().length < 6) {
          return isEn
            ? `Partner #${n}: enter a phone number.`
            : `الشريك #${n}: أدخل رقم الهاتف.`;
        }
        if (p.nationality.trim().length < 2) {
          return isEn
            ? `Partner #${n}: enter nationality.`
            : `الشريك #${n}: أدخل الجنسية.`;
        }
        if (p.country.trim().length < 2) {
          return isEn
            ? `Partner #${n}: enter country of residence.`
            : `الشريك #${n}: أدخل بلد الإقامة.`;
        }
        if (p.address.trim().length < 5) {
          return isEn
            ? `Partner #${n}: enter residential address.`
            : `الشريك #${n}: أدخل العنوان السكني.`;
        }
        if (!/^\d{4}-\d{2}-\d{2}$/.test(p.dob.trim())) {
          return isEn
            ? `Partner #${n}: enter date of birth.`
            : `الشريك #${n}: أدخل تاريخ الميلاد.`;
        }
        const pct = Number.parseFloat(p.sharePct);
        if (!Number.isFinite(pct) || pct <= 0) {
          return isEn
            ? `Partner #${n}: enter ownership %.`
            : `الشريك #${n}: أدخل نسبة الملكية %.`;
        }
      }
      if (Math.abs(sharesTotal - 100) > 0.05) {
        return isEn
          ? `Ownership percentages must total 100% (now ${sharesTotal}%).`
          : `يجب أن يساوي مجموع نسب الملكية 100% (حالياً ${sharesTotal}%).`;
      }
    }
    if (index === 3) {
      if (draft.contactName.trim().length < 2) {
        return isEn ? "Enter your full name." : "أدخل اسمك الكامل.";
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.contactEmail.trim())) {
        return isEn ? "Enter a valid email." : "أدخل بريداً صالحاً.";
      }
      if (draft.contactPhone.trim().length < 6) {
        return isEn ? "Enter a phone number." : "أدخل رقم الهاتف.";
      }
      if (draft.contactAddress.trim().length < 5) {
        return isEn ? "Enter your street address." : "أدخل عنوان الشارع.";
      }
      if (draft.contactCity.trim().length < 2) {
        return isEn ? "Enter your city." : "أدخل المدينة.";
      }
      if (draft.contactCountry.trim().length < 2) {
        return isEn ? "Enter your country." : "أدخل البلد.";
      }
      if (!isAuthenticated) {
        if (draft.password.length < 8) {
          return isEn
            ? "Password must be at least 8 characters."
            : "كلمة المرور 8 أحرف على الأقل.";
        }
        if (draft.password !== draft.passwordConfirm) {
          return isEn
            ? "Password confirmation does not match."
            : "تأكيد كلمة المرور غير متطابق.";
        }
      }
    }
    if (index === 4 && !draft.paymentMethod) {
      return isEn ? "Choose a payment method." : "اختر طريقة الدفع.";
    }
    return null;
  }

  function next() {
    const err = validateStep(step);
    if (err) {
      setError(err);
      return;
    }
    if (step === 2) fillContactFromFirstPartner();
    setStep((s) => Math.min(s + 1, steps.length - 1));
  }

  async function submit() {
    const err = validateStep(4);
    if (err) {
      setError(err);
      return;
    }
    if (!selected) return;
    setSubmitting(true);
    setError(null);
    try {
      let recaptchaToken: string | undefined;
      if (await isRecaptchaReady()) {
        const token = await executeRecaptcha("usa_order");
        if (!token) throw new Error("recaptcha");
        recaptchaToken = token;
      }
      const res = await fetch("/api/usa/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ recaptchaToken, stateCode: selected.code,
          entityType: draft.entityType,
          structureType:
            draft.entityType === "LLC" ? draft.structureType : undefined,
          taxElection:
            draft.entityType === "CORP" ? draft.taxElection : undefined,
          packageKind: draft.packageKind,
          companyName: draft.companyName,
          activity: draft.activity,
          partners: draft.partners.map((p) => ({
            ...p,
            sharePct: Number.parseFloat(p.sharePct),
          })),
          contactName: draft.contactName,
          contactEmail: draft.contactEmail,
          contactPhone: draft.contactPhone,
          contactAddress: draft.contactAddress,
          contactCity: draft.contactCity,
          contactCountry: draft.contactCountry,
          registeredAgentAddress: raAddress,
          registeredAgentAddressConfirmed:
            draft.packageKind === "full"
              ? draft.registeredAgentAddressConfirmed
              : undefined,
          paymentMethod: draft.paymentMethod,
          password: isAuthenticated ? undefined : draft.password,
          locale,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data?.code === "ACCOUNT_EXISTS") {
          setError(
            isEn
              ? "An account already exists for this email. Log in, then continue."
              : "يوجد حساب بهذا البريد. سجّل الدخول ثم أكمل الطلب.",
          );
          return;
        }
        setError(
          typeof data?.error === "string"
            ? data.error
            : isEn
              ? "Could not create the order."
              : "تعذّر إنشاء الطلب.",
        );
        return;
      }
      if (data?.payPath) {
        router.push(L(data.payPath));
        return;
      }
      setError(isEn ? "Missing payment path." : "مسار الدفع غير متوفر.");
    } catch {
      setError(isEn ? "Network error." : "خطأ في الشبكة.");
    } finally {
      setSubmitting(false);
    }
  }

  if (!selected) return null;

  const entityLabel =
    draft.entityType === "LLC"
      ? "LLC"
      : draft.taxElection === "S"
        ? "S-Corporation"
        : "C-Corporation";

  const partnerRoleOptions =
    draft.entityType === "LLC"
      ? ([
          ["member", isEn ? "Member" : "عضو"],
          ["manager", isEn ? "Manager" : "مدير"],
        ] as const)
      : ([
          ["shareholder", isEn ? "Shareholder" : "مساهم"],
          ["director", isEn ? "Director" : "مدير"],
        ] as const);

  return (
    <div className="lt-order-wizard eteform-usa-order">
      <ol className="lt-progress-steps" aria-label={isEn ? "Steps" : "الخطوات"}>
        {steps.map((label, i) => (
          <li
            key={label}
            className={
              i === step ? "is-active" : i < step ? "is-done" : undefined
            }
          >
            <button type="button" onClick={() => i < step && setStep(i)}>
              <span>{i + 1}</span>
              {label}
            </button>
          </li>
        ))}
      </ol>

      {error ? (
        <p className="lt-form-error" role="alert">
          {error}
        </p>
      ) : null}

      {step === 0 ? (
        <div className="lt-order-step">
          <h2>{isEn ? "Entity type" : "نوع الكيان"}</h2>
          <div className="eteform-usa-order-segment" role="radiogroup">
            <button
              type="button"
              className={
                draft.entityType === "LLC"
                  ? "eteform-usa-order-seg is-active"
                  : "eteform-usa-order-seg"
              }
              onClick={() => onEntityChange("LLC")}
            >
              <strong>LLC</strong>
              <span>
                {isEn
                  ? "Limited Liability Company"
                  : "شركة ذات مسؤولية محدودة"}
              </span>
            </button>
            <button
              type="button"
              className={
                draft.entityType === "CORP"
                  ? "eteform-usa-order-seg is-active"
                  : "eteform-usa-order-seg"
              }
              onClick={() => onEntityChange("CORP")}
            >
              <strong>Corporation</strong>
              <span>
                {isEn ? "C-Corp or S-Corp" : "C-Corp أو S-Corp"}
              </span>
            </button>
          </div>

          {draft.entityType === "LLC" ? (
            <>
              <h3 className="eteform-usa-order-subh">
                {isEn ? "LLC management" : "إدارة الـ LLC"}
              </h3>
              <div className="eteform-usa-order-chips">
                {(
                  [
                    ["MEMBER", isEn ? "Member-managed" : "إدارة الأعضاء"],
                    ["MANAGER", isEn ? "Manager-managed" : "إدارة المديرين"],
                  ] as const
                ).map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    className={
                      draft.structureType === value
                        ? "eteform-usa-order-chip is-active"
                        : "eteform-usa-order-chip"
                    }
                    onClick={() => patch({ structureType: value })}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <>
              <h3 className="eteform-usa-order-subh">
                {isEn ? "Tax election" : "الانتخاب الضريبي"}
              </h3>
              <div className="eteform-usa-order-chips">
                {(
                  [
                    ["C", "C-Corporation"],
                    ["S", "S-Corporation"],
                  ] as const
                ).map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    className={
                      draft.taxElection === value
                        ? "eteform-usa-order-chip is-active"
                        : "eteform-usa-order-chip"
                    }
                    onClick={() => patch({ taxElection: value })}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </>
          )}

          <label className="lt-field">
            <span>{isEn ? "Formation state" : "ولاية التأسيس"}</span>
            <select
              className="input"
              value={selected.code}
              onChange={(e) => patch({ stateCode: e.target.value })}
            >
              {states.map((s) => (
                <option key={s.code} value={s.code}>
                  {(isEn ? s.nameEn : s.nameAr) +
                    ` (${s.code}) — ` +
                    money(s.totalUsd, locale)}
                  {s.recommended
                    ? isEn
                      ? " · popular"
                      : " · شائعة"
                    : ""}
                </option>
              ))}
            </select>
          </label>

          <div className="eteform-usa-order-quote">
            <div>
              <strong>
                {entityLabel} · {isEn ? selected.nameEn : selected.nameAr}
              </strong>
              <p>
                {isEn
                  ? "Formation + EIN + registered agent (year 1) + state fee"
                  : "تأسيس + EIN + وكيل مسجّل (سنة 1) + رسوم الولاية"}
              </p>
            </div>
            <strong className="eteform-usa-order-total">
              {money(selected.totalUsd, locale)}
            </strong>
          </div>

          {draft.packageKind === "full" ? (
            <div className="eteform-usa-ra-address" aria-live="polite">
              <h3 className="eteform-usa-order-subh">
                {isEn
                  ? "Registered agent address (required)"
                  : "عنوان الوكيل المسجّل (مطلوب)"}
              </h3>
              {raAddress ? (
                <>
                  <p className="lt-order-note">
                    {isEn
                      ? "This registered-agent address is filed with the state as your official agent office."
                      : "هذا عنوان الوكيل المسجّل يُدرج في ملف الولاية كمكتب الوكيل الرسمي."}
                  </p>
                  <address className="eteform-usa-ra-address-card" dir="ltr">
                    <strong>{raAddress.agentName}</strong>
                    <span>{raAddress.line1}</span>
                    {raAddress.line2 ? <span>{raAddress.line2}</span> : null}
                    <span>
                      {raAddress.city}, {raAddress.state} {raAddress.postalCode}
                    </span>
                    <span>{raAddress.country}</span>
                  </address>
                  <label className="eteform-usa-ra-confirm">
                    <input
                      type="checkbox"
                      checked={draft.registeredAgentAddressConfirmed}
                      onChange={(e) =>
                        patch({
                          registeredAgentAddressConfirmed: e.target.checked,
                        })
                      }
                    />
                    <span>
                      {isEn
                        ? "I confirm this registered agent address for the selected state."
                        : "أؤكّد عنوان الوكيل المسجّل هذا للولاية المختارة."}
                    </span>
                  </label>
                </>
              ) : (
                <p className="lt-order-note eteform-usa-ra-missing">
                  {isEn
                    ? "Street address for this state is not in our registered-agent catalog yet — we cannot complete a full package here until it is loaded."
                    : "عنوان الشارع لهذه الولاية غير موجود بعد في كتالوج الوكيل المسجّل — لا يمكن إكمال باقة كاملة هنا حتى يُحمَّل العنوان."}
                </p>
              )}
            </div>
          ) : null}
        </div>
      ) : null}

      {step === 1 ? (
        <div className="lt-order-step">
          <h2>{isEn ? "Company details" : "بيانات الشركة"}</h2>
          <p className="lt-order-note">
            {isEn
              ? "Enter the proposed legal name in Latin characters. We review availability before filing."
              : "أدخل الاسم القانوني المقترح بالحروف اللاتينية. نراجع التوفر قبل التقديم."}
          </p>
          <label className="lt-field">
            <span>
              {isEn
                ? "Proposed company name (Latin)"
                : "الاسم المقترح (لاتيني)"}
            </span>
            <input
              className="input"
              value={draft.companyName}
              onChange={(e) => patch({ companyName: e.target.value })}
              placeholder={
                draft.entityType === "LLC"
                  ? "Gulf Digital LLC"
                  : "Gulf Digital Inc"
              }
            />
          </label>
          <label className="lt-field">
            <span>{isEn ? "Main business activity" : "النشاط الرئيسي"}</span>
            <input
              className="input"
              value={draft.activity}
              onChange={(e) => patch({ activity: e.target.value })}
              placeholder={
                isEn
                  ? "e.g. software, e-commerce, consulting"
                  : "مثال: برمجيات، تجارة إلكترونية، استشارات"
              }
            />
          </label>
        </div>
      ) : null}

      {step === 2 ? (
        <div className="lt-order-step">
          <h2>
            {isEn
              ? draft.entityType === "LLC"
                ? "Members / managers"
                : "Shareholders / directors"
              : draft.entityType === "LLC"
                ? "الأعضاء / المديرون"
                : "المساهمون / المديرون"}
          </h2>
          <p className="lt-order-note">
            {isEn
              ? "Add every owner. Ownership percentages must total exactly 100%."
              : "أضف كل المالكين. يجب أن يساوي مجموع نسب الملكية 100% بالضبط."}
          </p>

          <div className="eteform-usa-partners">
            {draft.partners.map((partner, i) => (
              <article key={i} className="eteform-usa-partner-card">
                <header className="eteform-usa-partner-head">
                  <strong>
                    {isEn ? `Partner #${i + 1}` : `شريك #${i + 1}`}
                  </strong>
                  {draft.partners.length > 1 ? (
                    <button
                      type="button"
                      className="eteform-usa-partner-remove"
                      onClick={() => removePartner(i)}
                    >
                      {isEn ? "Remove" : "حذف"}
                    </button>
                  ) : null}
                </header>

                <div className="eteform-usa-partner-grid">
                  <label className="lt-field">
                    <span>{isEn ? "Full name" : "الاسم الكامل"}</span>
                    <input
                      className="input"
                      value={partner.fullName}
                      onChange={(e) =>
                        updatePartner(i, { fullName: e.target.value })
                      }
                    />
                  </label>
                  <label className="lt-field">
                    <span>{isEn ? "Ownership %" : "نسبة الملكية %"}</span>
                    <input
                      className="input"
                      type="number"
                      min={0.01}
                      max={100}
                      step={0.01}
                      value={partner.sharePct}
                      onChange={(e) =>
                        updatePartner(i, { sharePct: e.target.value })
                      }
                    />
                  </label>
                  <label className="lt-field">
                    <span>{isEn ? "Role" : "الدور"}</span>
                    <select
                      className="input"
                      value={partner.role}
                      onChange={(e) =>
                        updatePartner(i, {
                          role: e.target.value as PartnerDraft["role"],
                        })
                      }
                    >
                      {partnerRoleOptions.map(([value, label]) => (
                        <option key={value} value={value}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="lt-field">
                    <span>{isEn ? "Email" : "البريد الإلكتروني"}</span>
                    <input
                      className="input"
                      type="email"
                      value={partner.email}
                      onChange={(e) =>
                        updatePartner(i, { email: e.target.value })
                      }
                    />
                  </label>
                  <label className="lt-field">
                    <span>{isEn ? "Phone / WhatsApp" : "الهاتف / واتساب"}</span>
                    <input
                      className="input"
                      value={partner.phone}
                      onChange={(e) =>
                        updatePartner(i, { phone: e.target.value })
                      }
                    />
                  </label>
                  <label className="lt-field">
                    <span>{isEn ? "Nationality" : "الجنسية"}</span>
                    <input
                      className="input"
                      value={partner.nationality}
                      onChange={(e) =>
                        updatePartner(i, { nationality: e.target.value })
                      }
                    />
                  </label>
                  <label className="lt-field">
                    <span>
                      {isEn ? "Country of residence" : "بلد الإقامة"}
                    </span>
                    <input
                      className="input"
                      value={partner.country}
                      onChange={(e) =>
                        updatePartner(i, { country: e.target.value })
                      }
                    />
                  </label>
                  <label className="lt-field">
                    <span>{isEn ? "Date of birth" : "تاريخ الميلاد"}</span>
                    <input
                      className="input"
                      type="date"
                      value={partner.dob}
                      onChange={(e) =>
                        updatePartner(i, { dob: e.target.value })
                      }
                    />
                  </label>
                  <label className="lt-field eteform-usa-partner-wide">
                    <span>
                      {isEn ? "Residential address" : "العنوان السكني الكامل"}
                    </span>
                    <input
                      className="input"
                      value={partner.address}
                      onChange={(e) =>
                        updatePartner(i, { address: e.target.value })
                      }
                    />
                  </label>
                </div>
              </article>
            ))}
          </div>

          <div className="eteform-usa-partners-toolbar">
            <button
              type="button"
              className="btn btn-ghost"
              onClick={addPartner}
              disabled={draft.partners.length >= 20}
            >
              {isEn ? "+ Add partner" : "+ إضافة شريك"}
            </button>
            <span
              className={
                Math.abs(sharesTotal - 100) <= 0.05
                  ? "eteform-usa-shares-ok"
                  : "eteform-usa-shares-bad"
              }
            >
              {isEn ? "Total ownership:" : "مجموع الملكية:"}{" "}
              <strong>{sharesTotal}%</strong>
            </span>
          </div>
        </div>
      ) : null}

      {step === 3 ? (
        <div className="lt-order-step">
          <h2>
            {isEn
              ? isAuthenticated
                ? "Contact details"
                : "Create your Eteform account"
              : isAuthenticated
                ? "بيانات التواصل"
                : "إنشاء حسابك على Eteform"}
          </h2>
          <p className="lt-order-note">
            {isAuthenticated
              ? isEn
                ? "Confirm the contact person for this order. You are already signed in."
                : "أكّد بيانات المسؤول عن هذا الطلب. أنت مسجّل الدخول بالفعل."
              : isEn
                ? "Create a client account to pay, upload documents, and track your USA order in the dashboard."
                : "أنشئ حساب عميل للدفع ورفع المستندات ومتابعة طلب أمريكا من لوحة التحكم."}
          </p>

          {!isAuthenticated ? (
            <p className="lt-order-note">
              {isEn ? (
                <>
                  Already have an account?{" "}
                  <Link
                    href={`${L("/login")}?callbackUrl=${encodeURIComponent(L("/usa"))}`}
                    className="link-gold"
                  >
                    Log in
                  </Link>{" "}
                  then return to this form.
                </>
              ) : (
                <>
                  لديك حساب؟{" "}
                  <Link
                    href={`${L("/login")}?callbackUrl=${encodeURIComponent(L("/usa"))}`}
                    className="link-gold"
                  >
                    سجّل الدخول
                  </Link>{" "}
                  ثم ارجع لهذا النموذج.
                </>
              )}
            </p>
          ) : null}

          <div className="eteform-usa-partner-grid">
            <label className="lt-field">
              <span>{isEn ? "Full name" : "الاسم الكامل"}</span>
              <input
                className="input"
                value={draft.contactName}
                onChange={(e) => patch({ contactName: e.target.value })}
              />
            </label>
            <label className="lt-field">
              <span>{isEn ? "Email" : "البريد الإلكتروني"}</span>
              <input
                className="input"
                type="email"
                autoComplete="email"
                value={draft.contactEmail}
                onChange={(e) => patch({ contactEmail: e.target.value })}
              />
            </label>
            <label className="lt-field">
              <span>{isEn ? "Phone / WhatsApp" : "الهاتف / واتساب"}</span>
              <input
                className="input"
                autoComplete="tel"
                value={draft.contactPhone}
                onChange={(e) => patch({ contactPhone: e.target.value })}
              />
            </label>
            <label className="lt-field">
              <span>{isEn ? "Country" : "البلد"}</span>
              <input
                className="input"
                value={draft.contactCountry}
                onChange={(e) => patch({ contactCountry: e.target.value })}
              />
            </label>
            <label className="lt-field">
              <span>{isEn ? "City" : "المدينة"}</span>
              <input
                className="input"
                value={draft.contactCity}
                onChange={(e) => patch({ contactCity: e.target.value })}
              />
            </label>
            <label className="lt-field eteform-usa-partner-wide">
              <span>{isEn ? "Street address" : "عنوان الشارع"}</span>
              <input
                className="input"
                value={draft.contactAddress}
                onChange={(e) => patch({ contactAddress: e.target.value })}
              />
            </label>
            {!isAuthenticated ? (
              <>
                <label className="lt-field">
                  <span>
                    {isEn
                      ? "Account password (8+ characters)"
                      : "كلمة مرور الحساب (8 أحرف فأكثر)"}
                  </span>
                  <input
                    className="input"
                    type="password"
                    autoComplete="new-password"
                    value={draft.password}
                    onChange={(e) => patch({ password: e.target.value })}
                  />
                </label>
                <label className="lt-field">
                  <span>
                    {isEn ? "Confirm password" : "تأكيد كلمة المرور"}
                  </span>
                  <input
                    className="input"
                    type="password"
                    autoComplete="new-password"
                    value={draft.passwordConfirm}
                    onChange={(e) =>
                      patch({ passwordConfirm: e.target.value })
                    }
                  />
                </label>
              </>
            ) : null}
          </div>
        </div>
      ) : null}

      {step === 4 ? (
        <div className="lt-order-step">
          <h2>{isEn ? "Summary & payment" : "الملخص والدفع"}</h2>
          <ul className="eteform-usa-order-summary">
            <li>
              <span>{isEn ? "Entity" : "الكيان"}</span>
              <strong>{entityLabel}</strong>
            </li>
            <li>
              <span>{isEn ? "State" : "الولاية"}</span>
              <strong>
                {isEn ? selected.nameEn : selected.nameAr} ({selected.code})
              </strong>
            </li>
            <li>
              <span>{isEn ? "Company" : "الشركة"}</span>
              <strong>{draft.companyName}</strong>
            </li>
            <li>
              <span>{isEn ? "Partners" : "الشركاء"}</span>
              <strong>{draft.partners.length}</strong>
            </li>
            {draft.partners.map((p, i) => (
              <li key={`p-${i}`}>
                <span>
                  {isEn ? `Partner #${i + 1}` : `شريك #${i + 1}`}
                </span>
                <strong>
                  {p.fullName.trim() || "—"} · {p.sharePct || "0"}%
                </strong>
              </li>
            ))}
            <li>
              <span>{isEn ? "Account email" : "بريد الحساب"}</span>
              <strong dir="ltr">{draft.contactEmail}</strong>
            </li>
            <li>
              <span>{isEn ? "Eteform service" : "أتعاب Eteform"}</span>
              <strong>{money(selected.serviceRetailUsd, locale)}</strong>
            </li>
            {selected.registeredAgentRetailUsd > 0 ? (
              <li>
                <span>{isEn ? "Registered agent" : "الوكيل المسجّل"}</span>
                <strong>
                  {money(selected.registeredAgentRetailUsd, locale)}
                </strong>
              </li>
            ) : null}
            {raAddress ? (
              <li className="eteform-usa-order-summary-ra">
                <span>
                  {isEn ? "RA address" : "عنوان الوكيل"}
                </span>
                <strong dir="ltr">
                  {raAddress.agentName}
                  <br />
                  {raAddress.line1}
                  {raAddress.line2 ? (
                    <>
                      <br />
                      {raAddress.line2}
                    </>
                  ) : null}
                  <br />
                  {raAddress.city}, {raAddress.state} {raAddress.postalCode}
                </strong>
              </li>
            ) : null}
            <li>
              <span>{isEn ? "State fee" : "رسوم الولاية"}</span>
              <strong>{money(selected.stateFeeUsd, locale)}</strong>
            </li>
            <li className="is-total">
              <span>{isEn ? "Total due now" : "الإجمالي المستحق الآن"}</span>
              <strong>{money(selected.totalUsd, locale)}</strong>
            </li>
          </ul>

          <div className="lt-order-pay-methods">
            <p className="lt-order-note">
              {isEn ? "Payment method" : "طريقة الدفع"}
            </p>
            {paymentMethods
              .filter((m) => m.id === "stripe" || m.id === "paypal")
              .map((m) => (
                <label key={m.id} className="lt-order-pay-option">
                  <input
                    type="radio"
                    name="usa-pay"
                    checked={draft.paymentMethod === m.id}
                    onChange={() =>
                      patch({
                        paymentMethod: m.id as "stripe" | "paypal",
                      })
                    }
                  />
                  <span>{paymentLabel(m.id, m.name, isEn)}</span>
                </label>
              ))}
          </div>
          <p className="lt-order-note">
            {isEn
              ? `After payment you upload ID documents from your dashboard. Banking and ${stripeWord} follow as a later track once the company is formed.`
              : `بعد الدفع ترفع مستندات الهوية من لوحة التحكم. البنك و${stripeWord} مسار لاحق بعد تأسيس الشركة.`}
          </p>
        </div>
      ) : null}

      <div className="lt-order-nav">
        {step > 0 ? (
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={submitting}
          >
            {isEn ? "Back" : "رجوع"}
          </button>
        ) : (
          <Link href={L("/services/usa")} className="btn btn-ghost">
            {isEn ? "US services" : "خدمات أمريكا"}
          </Link>
        )}
        {step < steps.length - 1 ? (
          <button type="button" className="btn btn-gold" onClick={next}>
            {isEn ? "Next" : "التالي"}
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-gold"
            onClick={submit}
            disabled={submitting}
          >
            {submitting
              ? isEn
                ? "Creating account & order…"
                : "جارٍ إنشاء الحساب والطلب…"
              : isEn
                ? "Create account, order & pay"
                : "إنشاء الحساب والطلب والدفع"}
          </button>
        )}
      </div>
    </div>
  );
}
