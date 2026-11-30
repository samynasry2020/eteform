import { pilotMetadata } from "@/lib/i18n-ui/metadata";
import "@/styles/pages/auth.css";
import type { Metadata } from "next";
import { Suspense } from "react";
import { RegisterForm } from "@/components/auth/register-form";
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
    title: isEn ? "Create an account" : "إنشاء حساب",
    description: isEn
      ? "Create a free Eteform client account to manage UK Ltd registration, invoices and Arabic support."
      : "أنشئ حساب عميل مجاني لدى Eteform لإدارة تأسيس شركتك البريطانية، الفواتير، والدعم بالعربية.",
    ...noindexSelfCanonical("/register", locale),
    ...(isEn
      ? {
          // GA-ADDENDUM-1345: neutral page-level og:title (EN only). All other og fields reproduce the root layout values unchanged; site.ts tagline untouched.
          openGraph: {
            type: "website",
            locale: "ar_SA",
            url: absoluteUrl("/"),
            siteName: siteConfig.name,
            title: "Eteform | Create account",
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

export default async function RegisterPage({ searchParams }: PageProps) {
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
      <RegisterForm locale={locale} />
    </Suspense>
  );
}

// Site UI languages (cookie, /en pages only): translated title/description/og/twitter
// for visitors with a UI language. Canonical/hreflang unchanged. See src/lib/i18n-ui/metadata.ts.
export async function generateMetadata(
  ...args: Parameters<typeof generateMetadataPreUiLang>
): Promise<Metadata> {
  return pilotMetadata(await generateMetadataPreUiLang(...args), "/register");
}
