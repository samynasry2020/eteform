"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  CompanyNameSearch,
  loadWizardState,
  saveWizardState,
} from "@/components/marketing/company-name-search";
import {
  FORMATION_STORAGE_KEY,
  FORMATION_TOTAL_STEPS,
  emptyFormationState,
  mergeFormationDrafts,
  getFormationStepLabels,
  addonMeta,
  type FormationPartner,
  type FormationState,
} from "@/lib/formation";
import {
  quoteFormationWithPartners,
  quoteNewFormationOrder,
  holdingActivityPrice,
  HOLDING_ACTIVITY_SLUG,
  HOLDING_SINGLE_CLASS_GBP,
  HOLDING_SHARE_CLASSES_GBP,
} from "@/lib/pricing";
import {
  createEmptyPartner,
  normalizePartnerRoles,
  type FormationPersonRole,
} from "@/lib/formation-people";
import {
  formatSicCodesForStorage,
  normalizeSicCodes,
} from "@/lib/sic-codes";
import { type SiteLocale, withLocalePrefix } from "@/lib/locale";
import {
  isStarterWeekPromoActive,
  STARTER_WEEK_PACKAGE_SLUG,
  STARTER_WEEK_PROMO_ID,
} from "@/lib/starter-week-promo";
import {
  IRAQ_STARTUP_COUPON_CODE,
  IRAQ_STARTUP_PRICE_USD,
  isIraqStartupPackageSlug,
} from "@/lib/iraq-startup-promo";
import { getCountryOptions } from "@/lib/iso-countries";
import { isIdvAddonSlug, FORMATION_HIDDEN_ADDON_SLUGS } from "@/lib/package-included-addons";
import { getShellCopy } from "@/lib/ui-lang";
import { useUiLang } from "@/components/site/locale-provider";
import { WizardStepHeader } from "./wizard-step-header";
import { pushDataLayer } from "@/lib/analytics";

// Later steps: deferred into their own chunks so most users (who never get
// past Package/Add-ons) don't pay for this JS on initial /order load.
const PartnersStep = dynamic(() => import("./steps/partners-step"));
const ActivityStep = dynamic(() => import("./steps/activity-step"));
const AddressStep = dynamic(() => import("./steps/address-step"));
const PaymentStep = dynamic(() => import("./steps/payment-step"));

type OptionGroupOption = {
  id: string;
  name: string;
  priceDelta: number;
  isDefault: boolean;
};

type OptionGroup = {
  id: string;
  name: string;
  type: "SINGLE" | "MULTI" | "QUANTITY";
  isRequired: boolean;
  options: OptionGroupOption[];
};

type CustomFieldDef = {
  id: string;
  label: string;
  // Package custom fields don't support FILE in this wizard (no upload UI)
  // — the admin editor only offers TEXT/TEXTAREA/SELECT for packages — but
  // the type is shared with ServiceCustomField, so it's still in range.
  type: "TEXT" | "TEXTAREA" | "SELECT" | "FILE";
  isRequired: boolean;
  options: string[];
};

type Package = {
  id: string;
  slug?: string;
  name: string;
  subtitle: string;
  price: number;
  priceLabel: string;
  features: string[];
  featured: boolean;
  note: string;
  optionGroups?: OptionGroup[];
  customFields?: CustomFieldDef[];
  /** ORDER-2PKG-001: service slugs this package already includes (not sold again as add-ons). */
  includedAddonSlugs?: string[];
};

type ActivityCard = {
  id: string;
  slug: string;
  name: string;
  navLabel?: string;
  shortLabel: string;
  price: number;
  priceLabel: string;
  note: string;
  packageId?: string | null;
  navGroup?: string | null;
  featured?: boolean;
  optionGroups?: OptionGroup[];
  customFields?: CustomFieldDef[];
};

type Addon = {
  id: string;
  slug?: string;
  name: string;
  description: string;
  price: number;
  priceLabel: string;
  cycle: string;
};

type PayMethod = { id: string; name: string; icon: string };

type Schema = {
  packages: Package[];
  activities?: ActivityCard[];
  addons: Addon[];
  paymentMethods?: PayMethod[];
  fees?: { companiesHouse: number };
};

const addonIcons: Record<string, string> = {
  address: "📍",
  shield: "🛡",
  office: "🏢",
  tax: "%",
  paye: "👥",
  cs01: "✓",
  dormant: "📄",
  bolt: "⚡",
};

export function FormationWizard({
  locale = "ar",
  user = null,
}: {
  locale?: SiteLocale;
  user?: { id: string; name: string; email: string } | null;
}) {
  const isEn = locale === "en";
  const uiLang = useUiLang();
  const shell = getShellCopy(uiLang);
  const L = (path: string) => withLocalePrefix(path, locale);
  const stepLabels = shell?.steps ?? getFormationStepLabels(locale);
  const isLoggedIn = Boolean(user?.id);

  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const initialActivity = searchParams.get("activity") || "";
  const initialPackage = searchParams.get("package") || "";
  const initialCoupon = (searchParams.get("coupon") || "").trim().toUpperCase();
  const promoParam = searchParams.get("promo") || "";
  const initialTab = searchParams.get("tab") || "";
  const initialResidence = (searchParams.get("residence") || "").toUpperCase();
  const initialNationality = (searchParams.get("nationality") || "").toUpperCase();
  const resumeAfterAuth = searchParams.get("resume") === "1";

  const [schema, setSchema] = useState<Schema | null>(null);
  const [state, setState] = useState<FormationState>(emptyFormationState());
  const [, setPackageMode] = useState<"formation" | "activity">(
    initialActivity || initialTab === "activity" ? "activity" : "formation",
  );
  const [activityQuery, setActivityQuery] = useState("");
  const [launching, setLaunching] = useState(false);
  const [couponChecking, setCouponChecking] = useState(false);
  const [couponMsg, setCouponMsg] = useState("");
  const [couponDiscount, setCouponDiscount] = useState(0);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const saveAbortRef = useRef<AbortController | null>(null);
  const lastSentRef = useRef<string>("");

  useEffect(() => {
    pushDataLayer("begin_checkout", { currency: "USD" });
  }, []);

  // Bypasses debounce and any pending timer — used before navigation/checkout
  // so the latest snapshot is guaranteed to reach the server.
  const flushSave = useCallback(async (next: FormationState) => {
    if (saveTimerRef.current) {
      clearTimeout(saveTimerRef.current);
      saveTimerRef.current = null;
    }
    const payload = JSON.stringify(next);
    if (payload === lastSentRef.current) return;
    lastSentRef.current = payload;
    saveAbortRef.current?.abort();
    const controller = new AbortController();
    saveAbortRef.current = controller;
    try {
      await fetch("/api/formation/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload,
        signal: controller.signal,
      });
    } catch {
      /* offline / aborted — localStorage draft is enough */
    }
  }, []);

  const scheduleSave = useCallback(
    (next: FormationState) => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
      saveTimerRef.current = setTimeout(() => {
        void flushSave(next);
      }, 600);
    },
    [flushSave],
  );

  useEffect(() => {
    let cancelled = false;

    async function hydrate() {
      const saved = loadWizardState<FormationState>();
      let serverDraft: FormationState | null = null;

      try {
        const res = await fetch("/api/formation/save", { cache: "no-store" });
        if (res.ok) {
          const data = (await res.json()) as {
            draft?: FormationState | null;
          };
          if (data.draft && typeof data.draft === "object") {
            serverDraft = data.draft;
          }
        }
      } catch {
        // local draft is enough offline
      }

      let next = mergeFormationDrafts(saved, serverDraft);
      if (initialResidence || initialNationality) {
        const options = getCountryOptions(uiLang || locale, { includeOther: false });
        next = {
          ...next,
          partners: next.partners.map((partner, index) => {
            if (index !== 0) return partner;
            if (
              (partner.nationality || "").trim() ||
              partner.nationality_code ||
              partner.residence_country
            ) {
              return partner;
            }
            const nationality = options.find((country) => country.code === initialNationality);
            return {
              ...partner,
              nationality: nationality?.label || partner.nationality,
              nationality_code: initialNationality || undefined,
              residence_country: initialResidence || undefined,
            };
          }),
        };
      }

      let shouldResume = resumeAfterAuth;
      try {
        if (localStorage.getItem("eteform_wizard_resume_auth") === "1") {
          shouldResume = true;
          localStorage.removeItem("eteform_wizard_resume_auth");
        }
      } catch {
        /* ignore */
      }

      if (shouldResume) {
        // After login/register: skip account step if already authenticated
        next = {
          ...next,
          step: Math.max(
            Number(next.step) || 1,
            isLoggedIn ? 7 : 6,
          ),
        };
      } else if (isLoggedIn && Number(next.step) === 6) {
        // Already signed in — don't leave them stuck on the account gate
        next = { ...next, step: 7 };
      }

      if (initialQuery && !next.company_name) {
        next = {
          ...next,
          company_name: initialQuery,
          name_confirmed: false,
        };
      }

      // /order#wizard-activity-packages (and standard) → open package step
      try {
        const hash =
          typeof window !== "undefined"
            ? window.location.hash.replace(/^#/, "")
            : "";
        if (
          hash === "wizard-activity-packages" ||
          hash === "wizard-standard-packages" ||
          initialTab === "activity" ||
          Boolean(initialActivity)
        ) {
          next = { ...next, step: 2 };
          if (
            hash === "wizard-activity-packages" ||
            initialTab === "activity" ||
            Boolean(initialActivity)
          ) {
            if (!cancelled) setPackageMode("activity");
          }
        }
      } catch {
        /* ignore */
      }

      // Always apply draft first — never leave the UI on empty state if schema fails
      if (!cancelled) {
        setState(next);
        saveWizardState(next);
      }

      try {
        const schemaRes = await fetch(
          `/api/formation/schema?language=${locale}${initialPackage ? `&package=${encodeURIComponent(initialPackage)}` : ""}`,
        );
        const data = (await schemaRes.json()) as Schema & { error?: string };
        if (!schemaRes.ok) {
          if (!cancelled) {
            setError(
              data.error ||
                (isEn ? "Could not load packages" : "تعذّر تحميل الباقات"),
            );
          }
        } else {
          const packages = Array.isArray(data.packages) ? data.packages : [];
          const activities = Array.isArray(data.activities)
            ? data.activities
            : [];
          const addons = Array.isArray(data.addons) ? data.addons : [];
          if (!cancelled) {
            setSchema({
              ...data,
              packages,
              activities,
              addons,
            });
            if (packages.length === 0 && activities.length === 0) {
              setError(
                isEn
                  ? "No packages available right now — refresh the page"
                  : "لا توجد باقات حالياً — حدّث الصفحة",
              );
            }
          }

          let patched = next;
          if (initialActivity) {
            const act = activities.find(
              (a) => a.slug === initialActivity || a.id === initialActivity,
            );
            if (act) {
              patched = {
                ...patched,
                activity_id: act.id,
                activity_slug: act.slug,
                pid: "",
                business_activity:
                  patched.business_activity || act.shortLabel || act.name,
                step: Math.max(
                  Number(patched.step) || 1,
                  patched.company_name ? 2 : 1,
                ),
              };
              if (!cancelled) setPackageMode("activity");
            }
          } else if (initialPackage) {
            const pkg = packages.find(
              (p) => p.slug === initialPackage || p.id === initialPackage,
            );
            if (pkg) {
              patched = {
                ...patched,
                pid: pkg.id,
                activity_id: "",
                activity_slug: "",
                coupon_code: initialCoupon || patched.coupon_code || "",
                step: Math.max(
                  Number(patched.step) || 1,
                  patched.company_name ? 2 : 1,
                ),
              };
              if (!cancelled) setPackageMode("formation");
            }
          } else if (patched.activity_id) {
            if (!cancelled) setPackageMode("activity");
          }

          if (!cancelled && patched !== next) {
            setState(patched);
            saveWizardState(patched);
            // Push merged draft to server after login so it is not lost
            void flushSave(patched);
          } else if (!cancelled && resumeAfterAuth) {
            void flushSave(next);
          }
        }
      } catch {
        if (!cancelled) {
          setError(isEn ? "Could not load packages" : "تعذّر تحميل الباقات");
        }
      }
    }

    void hydrate();
    return () => {
      cancelled = true;
    };
  }, [
    isEn,
    locale,
    initialQuery,
    initialActivity,
    initialPackage,
    initialTab,
    initialResidence,
    initialNationality,
    uiLang,
    resumeAfterAuth,
    isLoggedIn,
    flushSave,
  ]);

  const persist = useCallback(
    (patch: Partial<FormationState>) => {
      setState((prev) => {
        let next = { ...prev, ...patch };
        if (patch.sic_codes) {
          const codes = normalizeSicCodes(patch.sic_codes);
          next = {
            ...next,
            sic_codes: codes,
            sic_code: formatSicCodesForStorage(codes),
          };
        }
        saveWizardState(next);
        scheduleSave(next);
        return next;
      });
    },
    [scheduleSave],
  );

  function goAuth(kind: "login" | "register") {
    const snapshot: FormationState = {
      ...state,
      step: Math.max(Number(state.step) || 1, 6),
    };
    saveWizardState(snapshot);
    try {
      localStorage.setItem("eteform_wizard_resume_auth", "1");
    } catch {
      /* ignore */
    }
    void flushSave(snapshot);
    const cb = encodeURIComponent(`${L("/order")}?resume=1`);
    window.location.href = `${L(`/${kind}`)}?callbackUrl=${cb}`;
  }

  const step = state.step;

  // Scroll to package section after deep-link opens step 2
  useEffect(() => {
    if (typeof window === "undefined" || step !== 2 || !schema) return;
    const hash = window.location.hash.replace(/^#/, "");
    if (
      hash !== "wizard-activity-packages" &&
      hash !== "wizard-standard-packages"
    ) {
      return;
    }
    const t = window.setTimeout(() => {
      document.getElementById(hash)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 180);
    return () => window.clearTimeout(t);
  }, [step, schema]);

  const selectedPackage = schema?.packages?.find((p) => p.id === state.pid);
  const selectedActivity = schema?.activities?.find(
    (a) => a.id === state.activity_id,
  );
  // ORDER-2PKG-001: add-ons already included in the selected formation package.
  const includedAddonIds = useMemo(() => {
    const slugs = new Set(
      selectedPackage && !selectedActivity
        ? selectedPackage.includedAddonSlugs || []
        : [],
    );
    return new Set(
      (schema?.addons || [])
        .filter((a) => a.slug && slugs.has(a.slug))
        .map((a) => a.id),
    );
  }, [schema?.addons, selectedPackage, selectedActivity]);
  // Samy 11:52 PM PT: £650 Commercial Business Address is not offered with either formation package.
  const hiddenAddonIds = useMemo(() => {
    const slug = selectedPackage && !selectedActivity ? selectedPackage.slug : "";
    // Iraq Startup is package-only at $350 — no chargeable catalog add-ons.
    if (isIraqStartupPackageSlug(slug)) {
      return new Set((schema?.addons || []).map((a) => a.id));
    }
    if (slug !== "uk-starter" && slug !== "uk-business") return new Set<string>();
    return new Set(
      (schema?.addons || [])
        .filter((a) => a.slug && FORMATION_HIDDEN_ADDON_SLUGS.has(a.slug))
        .map((a) => a.id),
    );
  }, [schema?.addons, selectedPackage, selectedActivity]);
  const chargeableAddonIds = useMemo(
    () =>
      Array.from(new Set(state.addon_ids)).filter(
        (id) => !includedAddonIds.has(id),
      ),
    [state.addon_ids, includedAddonIds],
  );
  useEffect(() => {
    if (state.addon_ids.some((id) => includedAddonIds.has(id))) {
      persist({
        addon_ids: state.addon_ids.filter((id) => !includedAddonIds.has(id)),
      });
    }
  }, [state.addon_ids, includedAddonIds, persist]);
  useEffect(() => {
    if (!isIraqStartupPackageSlug(selectedPackage?.slug)) return;
    if (state.addon_ids.length === 0 && state.selected_options.length === 0) return;
    persist({ addon_ids: [], selected_options: [] });
  }, [selectedPackage?.slug, state.addon_ids, state.selected_options, persist]);
  const activePaymentMethods = schema?.paymentMethods?.length
    ? schema.paymentMethods
    : [];

  const activeOptionGroups: OptionGroup[] = useMemo(
    () => selectedPackage?.optionGroups || selectedActivity?.optionGroups || [],
    [selectedPackage, selectedActivity],
  );

  const optionPriceById = useMemo(() => {
    const map = new Map<string, number>();
    for (const g of activeOptionGroups) {
      for (const o of g.options) map.set(o.id, o.priceDelta);
    }
    return map;
  }, [activeOptionGroups]);

  const optionsTotal = useMemo(
    () =>
      state.selected_options.reduce((sum, sel) => {
        const delta = optionPriceById.get(sel.optionId);
        return delta != null ? sum + delta * sel.quantity : sum;
      }, 0),
    [state.selected_options, optionPriceById],
  );

  function isOptionSelected(optionId: string) {
    return state.selected_options.some((o) => o.optionId === optionId);
  }
  function optionQuantity(optionId: string) {
    return (
      state.selected_options.find((o) => o.optionId === optionId)?.quantity ||
      0
    );
  }
  function pickSingleOption(group: OptionGroup, optionId: string) {
    const groupOptionIds = group.options.map((o) => o.id);
    const rest = state.selected_options.filter(
      (o) => !groupOptionIds.includes(o.optionId),
    );
    persist({ selected_options: [...rest, { optionId, quantity: 1 }] });
  }
  function toggleMultiOption(optionId: string, checked: boolean) {
    const next = checked
      ? [...state.selected_options, { optionId, quantity: 1 }]
      : state.selected_options.filter((o) => o.optionId !== optionId);
    persist({ selected_options: next });
  }
  function setOptionQuantity(optionId: string, quantity: number) {
    const rest = state.selected_options.filter((o) => o.optionId !== optionId);
    persist({
      selected_options: quantity > 0 ? [...rest, { optionId, quantity }] : rest,
    });
  }

  const activeCustomFields: CustomFieldDef[] = useMemo(
    () => selectedPackage?.customFields || selectedActivity?.customFields || [],
    [selectedPackage, selectedActivity],
  );

  function setCustomFieldValue(fieldId: string, value: string) {
    persist({
      custom_field_values: { ...state.custom_field_values, [fieldId]: value },
    });
  }

  const liveQuote = useMemo(() => {
    const addonPrices = (schema?.addons || [])
      .filter((a) => chargeableAddonIds.includes(a.id))
      .map((a) => Number(a.price) || 0);
    const input = {
      packagePrice: selectedPackage
        ? isIraqStartupPackageSlug(selectedPackage.slug)
          ? IRAQ_STARTUP_PRICE_USD
          : Number(selectedPackage.price) || 0
        : null,
      activityPrice: selectedActivity
        ? holdingActivityPrice(
            selectedActivity.slug,
            Number(selectedActivity.price) || 0,
            state.holding_single_share_class === true,
          )
        : null,
      activitySlug: selectedActivity ? selectedActivity.slug : null,
      addonPrices,
      optionsTotal,
      discount: couponDiscount,
      includeCompaniesHouseFee:
        Boolean(selectedPackage || selectedActivity) &&
        !isIraqStartupPackageSlug(selectedPackage?.slug),
      includeIdentityVerificationFee: !isIraqStartupPackageSlug(
        selectedPackage?.slug,
      ),
      partners: state.partners,
      // Display only: the server re-validates the offer before it prices the order.
      starterWeekOffer:
        promoParam === STARTER_WEEK_PROMO_ID &&
        selectedPackage?.slug === STARTER_WEEK_PACKAGE_SLUG &&
        isStarterWeekPromoActive(),
    };
    const strict = quoteNewFormationOrder(input);
    if (strict.ok) return strict.quote;
    // While typing incomplete names, still show person-v1 numbers (never legacy).
    return quoteFormationWithPartners(input);
  }, [
    schema?.addons,
    chargeableAddonIds,
    selectedPackage,
    selectedActivity,
    optionsTotal,
    couponDiscount,
    state.partners,
    state.holding_single_share_class,
    promoParam,
  ]);

  const activityGroups = useMemo(() => {
    const q = activityQuery.trim().toLowerCase();
    const list = (schema?.activities || []).filter((a) => {
      if (!q) return true;
      return (
        a.name.toLowerCase().includes(q) ||
        a.shortLabel.toLowerCase().includes(q) ||
        (a.navLabel || "").toLowerCase().includes(q) ||
        a.slug.toLowerCase().includes(q) ||
        (a.navGroup || "").toLowerCase().includes(q)
      );
    });
    const map = new Map<string, ActivityCard[]>();
    for (const a of list) {
      const group = a.navGroup || (isEn ? "Other" : "أخرى");
      const arr = map.get(group) || [];
      arr.push(a);
      map.set(group, arr);
    }
    return [...map.entries()];
  }, [schema?.activities, activityQuery, isEn]);

  function validate(n: number): boolean {
    const fail = (msg: string) => {
      setError(msg);
      return false;
    };
    if (n === 1) {
      if (!state.company_name || state.company_name.length < 2) {
        return fail(
          isEn
            ? "Enter your proposed company name"
            : "أدخل اسم الشركة المقترح",
        );
      }
      if (!state.name_confirmed) {
        return fail(
          isEn
            ? "Check company name availability before continuing"
            : "تحقق من توفر اسم الشركة قبل المتابعة",
        );
      }
    }
    if (n === 2 && !state.pid && !state.activity_id) {
      return fail(
        isEn
          ? "Select a formation or activity package"
          : "اختر باقة تأسيس أو باقة نشاط",
      );
    }
    if (n === 3) {
      for (const group of activeOptionGroups) {
        if (!group.isRequired) continue;
        const hasPick = group.options.some((o) => isOptionSelected(o.id));
        if (!hasPick) {
          return fail(
            isEn ? `Choose a value for "${group.name}"` : `اختر قيمة لـ "${group.name}"`,
          );
        }
      }
      for (const field of activeCustomFields) {
        if (!field.isRequired) continue;
        if (!state.custom_field_values[field.id]?.trim()) {
          return fail(
            isEn ? `Fill in "${field.label}"` : `أدخل قيمة لـ "${field.label}"`,
          );
        }
      }
    }
    if (n === 4) {
      if (!state.partners.length || !state.partners[0]?.name) {
        return fail(
          isEn ? "Add at least one partner" : "أضف شريكاً واحداً على الأقل",
        );
      }
      for (const p of state.partners) {
        const roles = p.roles?.length
          ? p.roles
          : (["director", "shareholder", "psc"] as FormationPersonRole[]);
        if (!roles.length) {
          return fail(
            isEn
              ? "Each person needs at least one role"
              : "كل شخص يحتاج دوراً واحداً على الأقل",
          );
        }
      }
      const hasDirector = state.partners.some((p) =>
        (p.roles || ["director"]).includes("director"),
      );
      if (!hasDirector) {
        return fail(
          isEn
            ? "At least one director is required"
            : "مطلوب مدير واحد على الأقل",
        );
      }
      const total = state.partners.reduce((s, p) => {
        const roles = p.roles;
        if (roles?.length && !roles.includes("shareholder")) return s;
        return s + (parseFloat(p.share_pct) || 0);
      }, 0);
      if (total !== 100) {
        return fail(
          isEn
            ? "Share percentages must total 100%"
            : "يجب أن يساوي مجموع نسب الأسهم 100%",
        );
      }
    }
    if (n === 5 && !state.sic_codes.length) {
      return fail(
        isEn
          ? "Select at least one SIC code (up to 4)"
          : "اختر رمز SIC واحداً على الأقل (حتى 4)",
      );
    }
    if (n === 7) {
      if (!state.registered_office) {
        return fail(
          isEn
            ? "Select or enter a registered office address"
            : "اختر أو أدخل العنوان المسجّل",
        );
      }
      if (
        state.registered_office.id === "own-address" &&
        !state.registered_office.address.trim()
      ) {
        return fail(
          isEn
            ? "Enter your full UK registered address"
            : "أدخل عنوانك المسجّل الكامل في UK",
        );
      }
    }
    if (n === 8 && !state.payment_method) {
      return fail(
        isEn
          ? "Select a payment method before continuing"
          : "اختر طريقة دفع قبل المتابعة",
      );
    }
    setError("");
    return true;
  }

  function goNext() {
    if (!validate(step)) return;
    persist({ step: Math.min(FORMATION_TOTAL_STEPS, step + 1) });
  }

  function goBack() {
    persist({ step: Math.max(1, step - 1) });
  }

  async function launch() {
    if (!validate(8)) return;
    setLaunching(true);
    setError("");
    setNotice("");
    try {
      // Persist latest wizard snapshot before checkout handoff
      await flushSave(state);

      const res = await fetch("/api/formation/launch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...state,
          addon_ids: chargeableAddonIds,
          locale,
          promo: promoParam || undefined,
        }),
      });
      const data = await res.json();
      if (data.loginRequired) {
        saveWizardState({ ...state, step: Math.max(state.step, 6) });
        window.location.href = `${L("/login")}?callbackUrl=${encodeURIComponent(`${L("/order")}?resume=1`)}`;
        return;
      }
      if (data.success && data.redirect) {
        if (data.notice) {
          saveWizardState(state);
          setNotice(String(data.notice));
          window.setTimeout(() => {
            localStorage.removeItem(FORMATION_STORAGE_KEY);
            window.location.href = data.redirect;
          }, 1200);
          return;
        }
        localStorage.removeItem(FORMATION_STORAGE_KEY);
        window.location.href = data.redirect;
        return;
      }
      setError(
        data.error ||
          (isEn
            ? "Could not create the order — please try again"
            : "تعذّر إنشاء الطلب — حاول مرة أخرى"),
      );
    } catch {
      setError(
        isEn ? "Could not connect to the server" : "تعذّر الاتصال بالخادم",
      );
    } finally {
      setLaunching(false);
    }
  }

  function updatePartner(i: number, patch: Partial<FormationPartner>) {
    const partners = state.partners.map((p, idx) =>
      idx === i ? { ...p, ...patch } : p,
    );
    persist({ partners });
  }

  function togglePartnerRole(i: number, role: FormationPersonRole) {
    const partner = state.partners[i];
    if (!partner) return;
    const current = normalizePartnerRoles(partner.roles);
    const next = current.includes(role)
      ? current.filter((r) => r !== role)
      : [...current, role];
    const roles = next.length ? next : ([role] as FormationPersonRole[]);
    const patch: Partial<FormationPartner> = { roles };
    if (!roles.includes("shareholder")) {
      patch.share_pct = "";
    } else if (!partner.share_pct && state.partners.length === 1) {
      patch.share_pct = "100";
    }
    updatePartner(i, patch);
  }

  function addPartner() {
    if (state.partners.length >= 8) return;
    persist({
      partners: [
        ...state.partners,
        createEmptyPartner({
          share_pct: "",
          roles: ["shareholder"],
        }),
      ],
    });
  }

  /** Prefer editing the existing personId row over inventing a duplicate person. */
  function addRoleToExistingPerson(
    personId: string,
    role: FormationPersonRole,
  ) {
    const idx = state.partners.findIndex(
      (p) => (p.personId || "").trim() === personId,
    );
    if (idx < 0) return;
    const partner = state.partners[idx]!;
    const roles = normalizePartnerRoles(partner.roles);
    if (roles.includes(role)) return;
    togglePartnerRole(idx, role);
  }

  function removePartner(i: number) {
    if (state.partners.length <= 1) return;
    persist({ partners: state.partners.filter((_, idx) => idx !== i) });
  }

  const sharesTotal = useMemo(
    () =>
      state.partners.reduce((s, p) => {
        const roles = p.roles;
        if (roles?.length && !roles.includes("shareholder")) return s;
        return s + (parseFloat(p.share_pct) || 0);
      }, 0),
    [state.partners],
  );

  const addonNames = schema?.addons
    .filter((a) => chargeableAddonIds.includes(a.id))
    .map((a) => a.name)
    .join(isEn ? ", " : "، ");

  async function validateCoupon() {
    setCouponMsg("");
    setCouponDiscount(0);
    setCouponChecking(true);
    try {
      const res = await fetch("/api/coupons/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: state.coupon_code,
          subtotal: Math.max(liveQuote.subtotal, 1),
          packageSlug: selectedPackage?.slug || undefined,
          formCountryCodes: (state.partners || [])
            .flatMap((p: any) => [p.nationality_code, p.residence_country, p.nationality])
            .filter(Boolean),
          locale: isEn ? "en" : "ar",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setCouponMsg(data.error || (isEn ? "Invalid" : "غير صالح"));
        return;
      }
      const discount = Number(data.quote.discount) || 0;
      setCouponDiscount(discount);
      setCouponMsg(
        isEn
          ? `Applied: −$${Math.round(discount)} (${data.quote.label})`
          : `تم التطبيق: −$${Math.round(discount)} (${data.quote.label})`,
      );
    } catch {
      setCouponMsg(isEn ? "Could not validate" : "تعذّر التحقق");
    } finally {
      setCouponChecking(false);
    }
  }

  return (
    <div className="eteform-wizard-page">
      <nav
        className="eteform-wizard-progress"
        aria-label={isEn ? "Order steps" : "مراحل الطلب"}
      >
        <ol className="eteform-wizard-progress-list">
          {stepLabels.map((label, i) => {
            const n = i + 1;
            return (
              <li
                key={label}
                className={`eteform-wizard-progress-item ${
                  n === step ? "is-active" : ""
                } ${n < step ? "is-complete" : ""}`}
                data-step={n}
              >
                <span className="eteform-wizard-progress-num">
                  {n < step ? "✓" : n}
                </span>
                <span className="eteform-wizard-progress-label">{label}</span>
              </li>
            );
          })}
        </ol>
      </nav>

      <div className="eteform-wizard-card card">
        <div className="card-body">
          {step === 1 ? (
            <div className="eteform-wizard-step eteform-wizard-step-name">
              <WizardStepHeader
                accent
                title={
                  isEn
                    ? "Step 1: Check your company name"
                    : "الخطوة 1: تحقق من اسم شركتك"
                }
                lead={
                  isEn
                    ? "Search for your proposed name — if available, you can continue"
                    : "ابحث عن الاسم المقترح — إذا كان متاحاً يمكنك المتابعة"
                }
              />
              <CompanyNameSearch
                variant="wizard"
                initialQuery={initialQuery || state.company_name}
                onConfirmed={(name) =>
                  persist({
                    company_name: name,
                    name_confirmed: !!name,
                  })
                }
              />
              <p className="eteform-wizard-name-hint">
                <small>
                  {isEn
                    ? "Use English letters only — e.g. Eteform Trading Ltd (at least 3 characters)"
                    : "استخدم الحروف الإنجليزية فقط — مثال: Eteform Trading Ltd (3 أحرف على الأقل)"}
                </small>
              </p>
              <p className="eteform-wizard-note">
                <small>
                  {isEn
                    ? "Result is indicative — final approval is at incorporation filing"
                    : "النتيجة إرشادية — الموافقة النهائية عند تقديم طلب التأسيس"}
                </small>
              </p>
            </div>
          ) : null}

          {step === 2 ? (
            <div className="eteform-wizard-step eteform-wizard-step-plan">
              <WizardStepHeader
                title={
                  isEn ? "Step 2: Choose a package" : "الخطوة 2: اختر الباقة"
                }
                lead={
                  isEn
                    ? "Pick one package only: a standard UK Ltd package, or a complete activity package (Amazon, Stripe, certified translation, and similar). Standard packages add Companies House and identity-check fees at checkout; activity package prices are final."
                    : "اختر باقة واحدة فقط: باقة تأسيس عامة لشركة بريطانية، أو باقة نشاط كاملة (مثل أمازون أو Stripe أو ترجمة معتمدة). في الباقات العادية يُضاف رسم Companies House وتحقق الهوية عند الدفع؛ أسعار باقات الأنشطة نهائية."
                }
              />

              <div className="eteform-wizard-package-mode" role="navigation" aria-label={isEn ? "Package type" : "نوع الباقة"}>
                <a
                  href="#wizard-standard-packages"
                  className={`eteform-wizard-package-mode__btn ${
                    state.pid && !state.activity_id ? "is-active" : ""
                  }`}
                >
                  <span className="eteform-wizard-package-mode__eyebrow">
                    {isEn ? "General formation" : "تأسيس عام"}
                  </span>
                  <span className="eteform-wizard-package-mode__title">
                    {isEn ? "1) Standard packages" : "١) الباقات العادية"}
                  </span>
                  <span className="eteform-wizard-package-mode__meta">
                    {isEn
                      ? `${schema?.packages?.length || 0} packages — prices shown on each card; Companies House fee separate`
                      : `${schema?.packages?.length || 0} باقات — السعر على كل بطاقة؛ رسم Companies House منفصل`}
                  </span>
                </a>
                <a
                  href="#wizard-activity-packages"
                  className={`eteform-wizard-package-mode__btn ${
                    state.activity_id ? "is-active" : ""
                  }`}
                >
                  <span className="eteform-wizard-package-mode__eyebrow">
                    {isEn ? "By business activity" : "حسب النشاط التجاري"}
                  </span>
                  <span className="eteform-wizard-package-mode__title">
                    {isEn
                      ? "2) Complete activity packages"
                      : "٢) باقات الأنشطة الكاملة"}
                  </span>
                  <span className="eteform-wizard-package-mode__meta">
                    {isEn
                      ? `${schema?.activities?.length || 0} full شركة في بريطانيا packages tailored to one activity (Amazon, YouTube, Stripe…)`
                      : `${schema?.activities?.length || 0} باقة تأسيس كاملة مخصّصة لنشاط واحد (أمازون، يوتيوب، Stripe…)`}
                  </span>
                </a>
              </div>

              <section
                id="wizard-standard-packages"
                className="eteform-wizard-package-section"
                aria-labelledby="wizard-standard-packages-title"
              >
                <div className="eteform-wizard-package-section__head">
                  <h3
                    id="wizard-standard-packages-title"
                    className="eteform-wizard-package-section__title"
                  >
                    {isEn
                      ? "Standard شركة في بريطانيا packages"
                      : "باقات شركة Ltd العادية"}
                  </h3>
                  <p className="eteform-wizard-note mb-0">
                    {isEn ? (
                      <>
                        Same catalogue as{" "}
                        <Link href={L("/packages")}>the packages page</Link>
                        . Suitable for general شركة محدودة في بريطانيا company formation. The
                        Companies House filing fee ($
                        {schema?.fees?.companiesHouse ?? 100}) is added at
                        checkout and shown separately from the service package
                        price.
                      </>
                    ) : (
                      <>
                        نفس قائمة{" "}
                        <Link href={L("/packages")}>صفحة الباقات</Link>. مناسبة
                        لتأسيس شركة شركة محدودة في بريطانيا عامة. رسم تقديم Companies House ($
                        {schema?.fees?.companiesHouse ?? 100}) يُضاف عند الدفع
                        ويُعرض منفصلاً عن سعر باقة الخدمة.
                      </>
                    )}
                  </p>
                </div>
                <div className="eteform-wizard-plan-grid">
                  {(schema?.packages || []).map((pkg) => (
                    <label
                      key={pkg.id}
                      className={`eteform-wizard-plan-card ${
                        pkg.featured ? "is-featured" : ""
                      } ${state.pid === pkg.id && !state.activity_id ? "is-selected" : ""}`}
                    >
                      <input
                        type="radio"
                        name="eteform_wizard_plan"
                        className="eteform-wizard-plan-radio"
                        checked={state.pid === pkg.id && !state.activity_id}
                        onChange={() => {
                          setPackageMode("formation");
                          persist({
                            pid: pkg.id,
                            activity_id: "",
                            activity_slug: "",
                            selected_options: [],
                            custom_field_values: {},
                          });
                          pushDataLayer("add_to_cart", {
                            currency: "USD",
                            value: Number(pkg.price) || 0,
                            item_id: pkg.id,
                            item_name: pkg.name,
                          });
                        }}
                      />
                      <div className="eteform-wizard-plan-inner">
                        {pkg.featured ? (
                          <span className="eteform-wizard-plan-badge">
                            {isEn ? "Most popular" : "الأكثر طلباً"}
                          </span>
                        ) : null}
                        <h3 className="eteform-wizard-plan-name">{pkg.name}</h3>
                        <p className="eteform-wizard-plan-subtitle">
                          {pkg.subtitle}
                        </p>
                        <p className="eteform-wizard-plan-price">
                          {pkg.priceLabel}
                          <small>{isEn ? "/ year" : "/ سنوياً"}</small>
                        </p>
                        <ul className="eteform-wizard-plan-features">
                          {pkg.features.map((f) => (
                            <li key={f}>✓ {f}</li>
                          ))}
                        </ul>
                        <p className="eteform-wizard-plan-note">{pkg.note}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </section>

              <section
                id="wizard-activity-packages"
                className="eteform-wizard-package-section"
                aria-labelledby="wizard-activity-packages-title"
              >
                <div className="eteform-wizard-package-section__head eteform-wizard-package-section__head--row">
                  <div>
                    <h3
                      id="wizard-activity-packages-title"
                      className="eteform-wizard-package-section__title"
                    >
                      {isEn
                        ? "Complete activity packages"
                        : "باقات الأنشطة الكاملة"}
                    </h3>
                    <p className="eteform-wizard-note mb-0">
                      {isEn ? (
                        <>
                          Same catalogue as{" "}
                          <Link href={L("/packages#activities")}>
                            activity packages
                          </Link>{" "}
                          ({schema?.activities?.length || 0}). The price on each
                          card is final for that activity (Companies House fee
                          and identity check included where the package says so)
                          — do not also select a standard package.
                        </>
                      ) : (
                        <>
                          نفس قائمة{" "}
                          <Link href={L("/packages#activities")}>
                            باقات الأنشطة
                          </Link>{" "}
                          ({schema?.activities?.length || 0} باقة). السعر على كل
                          بطاقة نهائي لهذا النشاط (يشمل رسم Companies House
                          وتحقق الهوية حيث تنص الباقة على ذلك) — لا تختار معه
                          باقة عادية.
                        </>
                      )}
                    </p>
                  </div>
                  <input
                    className="form-control"
                    style={{ maxWidth: 280 }}
                    value={activityQuery}
                    onChange={(e) => setActivityQuery(e.target.value)}
                    aria-label={
                      isEn
                        ? "Search activity packages"
                        : "البحث في باقات الأنشطة"
                    }
                    placeholder={
                      isEn
                        ? "Search activity (Amazon, Stripe…)"
                        : "ابحث عن نشاط (أمازون، Stripe…)"
                    }
                  />
                </div>

                {selectedActivity ? (
                  <div className="platform-kpi mb-4 border-[rgba(201,168,76,0.35)]">
                    <div className="d-flex flex-wrap justify-content-between gap-2">
                      <div>
                        <div className="text-xs text-[var(--text-muted)]">
                          {isEn
                            ? "Selected complete activity package"
                            : "باقة النشاط الكاملة المختارة"}
                        </div>
                        <strong>
                          {selectedActivity.navLabel ||
                            selectedActivity.shortLabel}
                        </strong>
                        <div className="text-sm text-[var(--text-secondary)]">
                          {selectedActivity.name} · {selectedActivity.priceLabel}
                        </div>
                      </div>
                      <Link
                        href={L(`/activity/${selectedActivity.slug}`)}
                        className="text-sm text-[var(--primary-light)]"
                        target="_blank"
                      >
                        {isEn ? "View full package" : "عرض الباقة الكاملة"}
                      </Link>
                    </div>
                  </div>
                ) : null}

                {!schema ? (
                  <p className="text-sm text-[var(--text-muted)]">
                    {isEn ? "Loading activity packages…" : "جاري تحميل باقات الأنشطة…"}
                  </p>
                ) : activityGroups.length === 0 ? (
                  <p className="text-sm text-[var(--danger)]">
                    {isEn
                      ? `No activity packages loaded (${schema.activities?.length || 0}). Refresh the page.`
                      : `لم تُحمَّل باقات الأنشطة (${schema.activities?.length || 0}). حدّث الصفحة.`}
                  </p>
                ) : (
                  activityGroups.map(([group, acts]) => (
                    <section key={group} className="mb-5">
                      <h4 className="mb-3 text-base font-bold text-[var(--text-secondary)]">
                        {group}
                      </h4>
                      <div className="eteform-wizard-plan-grid">
                        {acts.map((act) => (
                          <label
                            key={act.id}
                            className={`eteform-wizard-plan-card ${
                              act.featured ? "is-featured" : ""
                            } ${
                              state.activity_id === act.id ? "is-selected" : ""
                            }`}
                          >
                            <input
                              type="radio"
                              name="eteform_wizard_plan"
                              className="eteform-wizard-plan-radio"
                              checked={state.activity_id === act.id}
                              onChange={() => {
                                setPackageMode("activity");
                                persist({
                                  activity_id: act.id,
                                  activity_slug: act.slug,
                                  pid: "",
                                  business_activity:
                                    act.navLabel ||
                                    act.shortLabel ||
                                    act.name,
                                  selected_options: [],
                                  custom_field_values: {},
                                });
                                pushDataLayer("add_to_cart", {
                                  currency: "USD",
                                  value: Number(act.price) || 0,
                                  item_id: act.id,
                                  item_name: act.name,
                                });
                              }}
                            />
                            <div className="eteform-wizard-plan-inner">
                              <span className="eteform-wizard-plan-badge eteform-wizard-plan-badge--activity">
                                {isEn ? "Full formation" : "تأسيس كامل"}
                              </span>
                              <p className="eteform-wizard-plan-subtitle">
                                {act.shortLabel}
                              </p>
                              <h3 className="eteform-wizard-plan-name">
                                {act.navLabel || act.name}
                              </h3>
                              <p className="eteform-wizard-plan-price">
                                {act.priceLabel}
                              </p>
                              <p className="eteform-wizard-plan-note">
                                {act.note || act.name}
                              </p>
                              <Link
                                href={L(`/activity/${act.slug}`)}
                                className="eteform-wizard-plan-details-link"
                                target="_blank"
                                rel="noreferrer"
                                onClick={(e) => e.stopPropagation()}
                              >
                                {isEn
                                  ? "Full package details →"
                                  : "تفاصيل الباقة الكاملة ←"}
                              </Link>
                            </div>
                          </label>
                        ))}
                      </div>
                    </section>
                  ))
                )}
                {selectedActivity?.slug === HOLDING_ACTIVITY_SLUG ? (
                  <fieldset className="eteform-wizard-holding-tier mt-3">
                    <legend className="text-sm font-semibold">
                      {isEn ? "Holding package: share structure" : "باقة القابضة: هيكل الأسهم"}
                    </legend>
                    <label className="d-flex align-items-center gap-2 mb-1">
                      <input
                        type="radio"
                        name="eteform_holding_tier"
                        checked={state.holding_single_share_class === true}
                        onChange={() => persist({ holding_single_share_class: true })}
                      />
                      {isEn
                        ? `Without share classes — £${HOLDING_SINGLE_CLASS_GBP.toLocaleString("en-GB")}`
                        : `بدون فئات أسهم — £${HOLDING_SINGLE_CLASS_GBP.toLocaleString("en-GB")}`}
                    </label>
                    <label className="d-flex align-items-center gap-2 mb-0">
                      <input
                        type="radio"
                        name="eteform_holding_tier"
                        checked={state.holding_single_share_class !== true}
                        onChange={() => persist({ holding_single_share_class: false })}
                      />
                      {isEn
                        ? `With share classes — £${HOLDING_SHARE_CLASSES_GBP.toLocaleString("en-GB")}`
                        : `بفئات أسهم — £${HOLDING_SHARE_CLASSES_GBP.toLocaleString("en-GB")}`}
                    </label>
                  </fieldset>
                ) : null}
              </section>
            </div>
          ) : null}

          {step === 3 ? (
            <div className="eteform-wizard-step eteform-wizard-step-addons">
              <WizardStepHeader
                title={
                  isEn
                    ? "Step 3: Add-on services (optional)"
                    : "الخطوة 3: خدمات إضافية (اختياري)"
                }
                lead={
                  isEn
                    ? "Choose what you need — you can skip this step"
                    : "اختر ما يناسبك — يمكنك التخطي"
                }
              />

              {activeOptionGroups.length > 0 ? (
                <div className="eteform-wizard-options">
                  {activeOptionGroups.map((group) => (
                    <div key={group.id} className="eteform-wizard-option-group">
                      <h4 className="eteform-wizard-plan-name">
                        {group.name}
                        {group.isRequired ? (
                          <span className="text-xs text-[var(--danger)]">
                            {" "}
                            *
                          </span>
                        ) : null}
                      </h4>
                      <div className="eteform-wizard-addon-grid">
                        {group.options.map((option) => (
                          <label
                            key={option.id}
                            className="eteform-wizard-addon-card"
                          >
                            {group.type === "QUANTITY" ? (
                              <input
                                className="eteform-wizard-addon-check"
                                type="number"
                                min={0}
                                max={99}
                                value={optionQuantity(option.id)}
                                onChange={(e) =>
                                  setOptionQuantity(
                                    option.id,
                                    Math.max(
                                      0,
                                      Math.min(
                                        99,
                                        Number(e.target.value) || 0,
                                      ),
                                    ),
                                  )
                                }
                              />
                            ) : group.type === "SINGLE" ? (
                              <input
                                type="radio"
                                name={`eteform_option_group_${group.id}`}
                                className="eteform-wizard-addon-check"
                                checked={isOptionSelected(option.id)}
                                onChange={() =>
                                  pickSingleOption(group, option.id)
                                }
                              />
                            ) : (
                              <input
                                type="checkbox"
                                className="eteform-wizard-addon-check"
                                checked={isOptionSelected(option.id)}
                                onChange={(e) =>
                                  toggleMultiOption(
                                    option.id,
                                    e.target.checked,
                                  )
                                }
                              />
                            )}
                            <div className="eteform-wizard-addon-inner">
                              <h4 className="eteform-wizard-addon-name">
                                {option.name}
                              </h4>
                              <p className="eteform-wizard-addon-price">
                                {option.priceDelta > 0
                                  ? `+$${Math.round(option.priceDelta)}`
                                  : option.priceDelta < 0
                                    ? `−$${Math.round(Math.abs(option.priceDelta))}`
                                    : isEn
                                      ? "Included"
                                      : "مضمّن"}
                              </p>
                            </div>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : null}

              {activeCustomFields.length > 0 ? (
                <div className="eteform-wizard-options">
                  {activeCustomFields.map((field) => (
                    <label
                      key={field.id}
                      className="eteform-wizard-plan-name block"
                    >
                      {field.label}
                      {field.isRequired ? (
                        <span className="text-xs text-[var(--danger)]"> *</span>
                      ) : null}
                      {field.type === "TEXTAREA" ? (
                        <textarea
                          className="input mt-2 min-h-20"
                          value={state.custom_field_values[field.id] || ""}
                          onChange={(e) =>
                            setCustomFieldValue(field.id, e.target.value)
                          }
                        />
                      ) : field.type === "SELECT" ? (
                        <select
                          className="input mt-2"
                          value={state.custom_field_values[field.id] || ""}
                          onChange={(e) =>
                            setCustomFieldValue(field.id, e.target.value)
                          }
                        >
                          <option value="">
                            {isEn ? "Choose…" : "اختر…"}
                          </option>
                          {field.options.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <input
                          className="input mt-2"
                          type="text"
                          value={state.custom_field_values[field.id] || ""}
                          onChange={(e) =>
                            setCustomFieldValue(field.id, e.target.value)
                          }
                        />
                      )}
                    </label>
                  ))}
                </div>
              ) : null}

              <div className="eteform-wizard-addon-grid">
                {(schema?.addons || []).filter((addon) => !hiddenAddonIds.has(addon.id)).map((addon) => {
                  const meta =
                    addonMeta[(addon as { slug?: string }).slug || ""] ||
                    addonMeta[addon.id];
                  const included = includedAddonIds.has(addon.id);
                  return (
                    <label
                      key={addon.id}
                      className={
                        "eteform-wizard-addon-card" + (included ? " is-included" : "")
                      }
                      aria-disabled={included || undefined}
                      style={included ? { opacity: 0.75, cursor: "default" } : undefined}
                    >
                      <input
                        type="checkbox"
                        className="eteform-wizard-addon-check"
                        checked={included || state.addon_ids.includes(addon.id)}
                        disabled={included}
                        onChange={(e) => {
                          if (included) return;
                          const ids = e.target.checked
                            ? [...state.addon_ids, addon.id]
                            : state.addon_ids.filter((id) => id !== addon.id);
                          persist({ addon_ids: ids });
                        }}
                      />
                      <div className="eteform-wizard-addon-inner">
                        {meta ? (
                          <span className="eteform-wizard-addon-icon" aria-hidden>
                            {addonIcons[meta.icon] || "＋"}
                          </span>
                        ) : null}
                        <h4 className="eteform-wizard-addon-name">{addon.name}</h4>
                        <p className="eteform-wizard-addon-desc">
                          {addon.description}
                        </p>
                        <p className="eteform-wizard-addon-price">
                          {included ? (
                            isIdvAddonSlug(addon.slug)
                              ? isEn
                                ? "Charged per person in your order total — not added again here"
                                : "يُحتسب لكل شخص في إجمالي طلبك — دون إضافته مرة أخرى هنا"
                              : isEn
                                ? "Included in your package — no extra charge"
                                : "مشمولة في باقتك، بدون تكلفة إضافية"
                          ) : (
                            <>
                              {addon.priceLabel}{" "}
                              <small>{addon.cycle}</small>
                            </>
                          )}
                        </p>
                      </div>
                    </label>
                  );
                })}
              </div>
              <p className="eteform-wizard-note mt-2">
                <small>
                  {isEn
                    ? "You can add services later from the client area"
                    : "يمكنك إضافة خدمات لاحقاً من منطقة العميل"}
                </small>
              </p>
            </div>
          ) : null}

          {step === 4 ? (
            <PartnersStep
              isEn={isEn}
              uiLang={uiLang}
              partners={state.partners}
              sharesTotal={sharesTotal}
              updatePartner={updatePartner}
              addPartner={addPartner}
              addRoleToExistingPerson={addRoleToExistingPerson}
              removePartner={removePartner}
              togglePartnerRole={togglePartnerRole}
            />
          ) : null}

          {step === 5 ? (
            <ActivityStep
              isEn={isEn}
              sicCodes={state.sic_codes}
              businessActivity={state.business_activity}
              onSicCodesChange={(codes) => persist({ sic_codes: codes })}
              onBusinessActivityChange={(value) =>
                persist({ business_activity: value })
              }
            />
          ) : null}

          {step === 6 ? (
            <div className="eteform-wizard-step eteform-wizard-step-account">
              <WizardStepHeader
                title={isEn ? "Step 6: Your account" : "الخطوة 6: حسابك"}
                lead={
                  isLoggedIn
                    ? isEn
                      ? "You are signed in — continue to the next step"
                      : "أنت مسجّل الدخول — تابع للخطوة التالية"
                    : isEn
                      ? "Sign in or create an account to place the order — your progress is saved"
                      : "سجّل الدخول أو أنشئ حساباً لإتمام الطلب — تقدمك محفوظ"
                }
              />
              {isLoggedIn ? (
                <div className="platform-kpi space-y-3">
                  <p className="mb-0 text-sm text-[var(--text-secondary)]">
                    {isEn ? "Signed in as" : "مسجّل كـ"}{" "}
                    <strong>{user?.name || user?.email}</strong>
                    {user?.email ? (
                      <>
                        {" "}
                        <span dir="ltr">({user.email})</span>
                      </>
                    ) : null}
                  </p>
                  <button
                    type="button"
                    className="btn btn-gold"
                    onClick={() => persist({ step: 7 })}
                  >
                    {isEn ? "Continue" : "متابعة"}
                  </button>
                </div>
              ) : (
                <div className="eteform-wizard-account-options">
                  <button
                    type="button"
                    className="btn btn-gold btn-block mb-3"
                    onClick={() => goAuth("login")}
                  >
                    {isEn ? "Sign in" : "تسجيل الدخول"}
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline-gold btn-block"
                    onClick={() => goAuth("register")}
                  >
                    {isEn ? "Create an account" : "إنشاء حساب جديد"}
                  </button>
                  <p className="text-muted mt-3">
                    <small>
                      {isEn
                        ? "Your progress is saved — after sign-in you continue from the next step"
                        : "تقدمك محفوظ — بعد التسجيل/الدخول تكمل من الخطوة التالية"}
                    </small>
                  </p>
                </div>
              )}
            </div>
          ) : null}

          {step === 7 ? (
            <AddressStep
              isEn={isEn}
              registeredOffice={state.registered_office}
              persist={persist}
            />
          ) : null}

          {step === 8 ? (
            <PaymentStep
              isEn={isEn}
              state={state}
              persist={persist}
              packageOrActivityName={selectedActivity?.name || selectedPackage?.name || ""}
              addonNames={addonNames || ""}
              liveQuote={liveQuote}
              activePaymentMethods={activePaymentMethods}
              couponChecking={couponChecking}
              couponMsg={couponMsg}
              onCouponCodeChange={(value) => persist({ coupon_code: value })}
              onValidateCoupon={validateCoupon}
              notice={notice}
              error={error}
            />
          ) : null}

          <div className="eteform-wizard-nav mt-4 d-flex justify-content-between align-items-center">
            <button
              type="button"
              className="btn btn-outline-gold"
              disabled={step <= 1}
              onClick={goBack}
            >
              {isEn ? "Back" : "السابق"}
            </button>
            <span className="eteform-wizard-step-counter">
              {isEn
                ? `Step ${step} of ${FORMATION_TOTAL_STEPS}`
                : `الخطوة ${step} من ${FORMATION_TOTAL_STEPS}`}
            </span>
            {step < FORMATION_TOTAL_STEPS ? (
              <button type="button" className="btn btn-gold" onClick={goNext}>
                {isEn ? "Next" : "التالي"}
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-gold"
                disabled={launching}
                onClick={launch}
              >
                {launching
                  ? isEn
                    ? "Preparing cart…"
                    : "جاري إعداد السلة…"
                  : isEn
                    ? "Continue to payment"
                    : "المتابعة إلى الدفع"}
              </button>
            )}
          </div>
          {step < FORMATION_TOTAL_STEPS && error ? (
            <p className="mt-3 text-sm text-danger">{error}</p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
