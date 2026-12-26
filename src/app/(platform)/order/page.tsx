import { pilotMetadata } from "@/lib/i18n-ui/metadata";
import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { FormationWizard } from "@/components/formation/formation-wizard";
import {
  JsonLdScript,
  breadcrumbJsonLd,
  howToJsonLd,
} from "@/components/seo/json-ld";
import { getFormationStepLabels } from "@/lib/formation";
import { getRequestLocale, getUiLang, withLocalePrefix } from "@/lib/i18n";
import { getShellCopy } from "@/lib/ui-lang";
import { resolveOrderPrefillRedirect } from "@/lib/order-package-routing";
import { pageMedia } from "@/lib/page-media";
import { pageSocialMeta, ensureMetaDescription, localeAlternates } from "@/lib/seo";
import { auth } from "@/server/auth";
import { ContentHero } from "@/components/site/content-page";

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function firstParam(value: string | string[] | undefined) {
  return typeof value === "string" ? value : Array.isArray(value) ? value[0] : undefined;
}

/** Prefill query keys used by deep-links into the wizard — not unique pages. */
const ORDER_PREFILL_PARAMS = [
  "activity",
  "package",
  "product",
  "service",
  "pkg",
  "plan",
] as const;

/** Wizard UI-state keys (fire-pump tier, opening tab) — also not unique pages. */
const ORDER_STATE_PARAMS = ["tier", "tab"] as const;

async function generateMetadataPreUiLang({
  searchParams,
}: PageProps): Promise<Metadata> {
  const sp = await searchParams;
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  const title = isEn
    ? "Order UK Ltd formation — ACSP from \u2066£450\u2069"
    : "اطلب تأسيس UK Ltd — ACSP من £450";
  const description = ensureMetaDescription(
    isEn
      ? "Complete your UK Ltd formation order online with Eteform: two service packages from \u2066£450\u2069, a separate \u2066£100\u2069 Companies House fee, ACSP verification and secure payment."
      : "أكمل طلب تأسيس UK Ltd أونلاين مع Eteform: باقتا خدمة من £450، تحقق الهوية (\u2066£30\u2069 للشخص قياسي أو \u2066£60\u2069 للشخص مستعجل، منفصل عن سعر الباقة) ورسوم Companies House \u2066£100\u2069 منفصلة، تحقق ACSP ودفع آمن.", locale, { formation: true });
  const social = pageSocialMeta({
    title,
    description,
    url: "/order",
    locale,
    image: pageMedia.order.src,
  });

  // Crawl #10 (19 Nov 2026): prefill / wizard-state URLs (?activity=,
  // ?package=, ?tier=, ?tab= …) are transactional deep-links, not pages.
  // noindex,follow + self-canonical built ONLY from the known keys (tracking
  // params such as gclid/utm are dropped). No cross-URL canonical, so the
  // noindex can never be read as a signal for the clean /order URL; no
  // hreflang on the variant. Head meta only: the wizard prefill is untouched.
  const variantKeys = [...ORDER_PREFILL_PARAMS, ...ORDER_STATE_PARAMS].filter(
    (key) => Boolean(firstParam(sp[key])),
  );
  if (variantKeys.length > 0) {
    const query = new URLSearchParams();
    for (const key of variantKeys) query.set(key, firstParam(sp[key]) as string);
    return {
      title,
      description,
      robots: { index: false, follow: true },
      alternates: {
        canonical: localeAlternates("/order", locale, query.toString()).canonical,
      },
      openGraph: social.openGraph,
      twitter: social.twitter,
    };
  }

  return {
    title,
    description,
    robots: { index: false, follow: true },
    ...social,
  };
}

export default async function OrderPage({ searchParams }: PageProps) {
  const sp = await searchParams;
  const locale = await getRequestLocale(searchParams);
  const shell = getShellCopy(await getUiLang());
  const isEn = locale === "en";
  const L = (path: string) => withLocalePrefix(path, locale);

  // Non-formation catalog services must not open the UK Ltd wizard.
  const serviceDest = resolveOrderPrefillRedirect(sp);
  if (serviceDest) {
    redirect(L(serviceDest));
  }

  const stepLabels = shell?.steps ?? getFormationStepLabels(locale);
  const session = await auth();
  const howTo = howToJsonLd({
    name: isEn
      ? "How to form a UK Limited company with Eteform"
      : "كيف تؤسس شركة UK Limited مع Eteform",
    description: isEn
      ? "Eight clear steps from company name check to payment."
      : "ثماني خطوات واضحة من التحقق من اسم الشركة حتى الدفع.",
    url: L("/order"),
    steps: stepLabels.map((label, index) =>
      isEn
        ? `Step ${index + 1}: ${label}`
        : `الخطوة ${index + 1}: ${label}`,
    ),
  });

  return (
    <main className="eteform-page eteform-order-page">
      <JsonLdScript
        data={[
          breadcrumbJsonLd([
            { name: isEn ? "Home" : "الرئيسية", url: L("/") },
            { name: isEn ? "Order" : "الطلب", url: L("/order") },
          ]),
          ...(howTo ? [howTo] : []),
        ]}
      />
      <ContentHero
        eyebrow={shell?.start || (isEn ? "Order" : "الطلب")}
        title={
          shell?.ctaOrder ||
          (isEn
            ? "Form your UK company — step by step"
            : "تأسيس شركتك — خطوة بخطوة")
        }
        lead={
          shell?.homeLead ||
          (isEn
            ? "Complete your UK Ltd formation order online: two packages from \u2066£450\u2069, a separate \u2066£100\u2069 Companies House fee, ACSP verification and secure payment."
            : "أكمل طلب تأسيس UK Ltd أونلاين: باقتان من \u2066£450\u2069، تحقق الهوية (\u2066£30\u2069 للشخص قياسي أو \u2066£60\u2069 للشخص مستعجل، منفصل عن سعر الباقة) ورسوم Companies House \u2066£100\u2069 منفصلة، تحقق ACSP ودفع آمن.")
        }
        image={{
          src: pageMedia.order.src,
          alt: isEn
            ? "Completing a UK Ltd registration order on the Eteform platform"
            : pageMedia.order.alt,
        }}
      />
      <div className="eteform-page-body">
        <Suspense
          fallback={
            <p className="mt-2 text-center text-[var(--eteform-muted)]">
              {isEn ? "Loading…" : "جاري التحميل…"}
            </p>
          }
        >
          <FormationWizard
            locale={locale}
            user={
              session?.user
                ? {
                    id: session.user.id,
                    name: session.user.name || "",
                    email: session.user.email || "",
                  }
                : null
            }
          />
        </Suspense>
      </div>
    </main>
  );
}

// Site UI languages (cookie, /en pages only): translated title/description/og/twitter
// for visitors with a UI language. Canonical/hreflang unchanged. See src/lib/i18n-ui/metadata.ts.
export async function generateMetadata(
  ...args: Parameters<typeof generateMetadataPreUiLang>
): Promise<Metadata> {
  return pilotMetadata(await generateMetadataPreUiLang(...args), "/order");
}
