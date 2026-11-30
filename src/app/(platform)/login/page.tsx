import { pilotMetadata } from "@/lib/i18n-ui/metadata";
import "@/styles/pages/auth.css";
import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginForm } from "@/components/auth/login-form";
import { getRequestLocale } from "@/lib/i18n";
import { noindexSelfCanonical } from "@/lib/seo";
import { absoluteUrl, siteConfig } from "@/lib/site";

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

async function generateMetadataPreUiLang({
  searchParams,
}: PageProps): Promise<Metadata> {
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  return {
    title: isEn ? "Log in" : "تسجيل الدخول",
    description: isEn
      ? "Log in to the Eteform client area to track UK Ltd registration orders, invoices and support."
      : "سجّل الدخول إلى منطقة عملاء Eteform لمتابعة طلبات تأسيس الشركة البريطانية، الفواتير، والدعم.",
    ...noindexSelfCanonical("/login", locale),
    ...(isEn
      ? {
          // GA-ADDENDUM-1345: neutral page-level og:title (EN only). All other og fields reproduce the root layout values unchanged; site.ts tagline untouched.
          openGraph: {
            type: "website",
            locale: "ar_SA",
            url: absoluteUrl("/"),
            siteName: siteConfig.name,
            title: "Eteform | Client login",
            description: siteConfig.description,
            images: [
              {
                url: siteConfig.ogImage,
                width: 1200,
                height: 630,
                alt: `${siteConfig.name} — ${siteConfig.tagline}`,
              },
            ],
          },
        }
      : {}),
  };
}

export default async function LoginPage({ searchParams }: PageProps) {
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  return (
    <Suspense
      fallback={
        <main className="eteform-auth-page">
          <div className="eteform-auth-panel mx-auto max-w-md p-8">
            {isEn ? "Loading…" : "جارٍ التحميل…"}
          </div>
        </main>
      }
    >
      <LoginForm locale={locale} />
    </Suspense>
  );
}

// Site UI languages (cookie, /en pages only): translated title/description/og/twitter
// for visitors with a UI language. Canonical/hreflang unchanged. See src/lib/i18n-ui/metadata.ts.
export async function generateMetadata(
  ...args: Parameters<typeof generateMetadataPreUiLang>
): Promise<Metadata> {
  return pilotMetadata(await generateMetadataPreUiLang(...args), "/login");
}
