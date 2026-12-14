import Link from "next/link";
import type { SiteLocale } from "@/lib/locale";
import { withLocalePrefix } from "@/lib/locale";
import {
  STANDARD_FEATURE_KEYS,
  SERVICE_SLUG_TO_FEATURE,
  featureLabel,
  packageBankingLines,
  packageExtraInclusionLines,
  type StandardFeatureKey,
} from "@/lib/package-compare";
import { packageTierAnchorId } from "@/lib/company-formation-nav";
import { formationPackageOrderUrl } from "@/lib/order-package-routing";
import {
  isStarterWeekPromoActive,
  starterWeekCopy,
  starterWeekOrderPath,
  STARTER_WEEK_PACKAGE_SLUG,
  type StarterWeekLocale,
} from "@/lib/starter-week-promo";
import { whatsappHref } from "@/lib/site";
import { WhatsAppClickLink } from "@/components/site/whatsapp-click-link";
import { PackagesCompareTableLazy } from "@/components/site/packages-compare-table-lazy";
import { getPackages } from "@/server/services/catalog";
import { unstable_noStore as noStore } from "next/cache";

type Props = {
  locale?: SiteLocale;
  /** Hide the outer H2/lead when embedded under an existing heading */
  embedded?: boolean;
};

export async function PackageGrid({
  locale = "ar",
  embedded = false,
}: Props) {
  const isEn = locale === "en";
  const L = (path: string) => withLocalePrefix(path, locale);
  const packages = await getPackages(locale);

  if (packages.length === 0) {
    noStore();
    return null;
  }

  const promoActive = isStarterWeekPromoActive();
  const promoLang: StarterWeekLocale = isEn ? "en" : "ar";
  const promoCopy = promoActive ? starterWeekCopy(promoLang) : null;

  const pkgFeatures = packages.map((pkg) => {
    const set = new Set<StandardFeatureKey>();
    for (const s of pkg.services) {
      const key = SERVICE_SLUG_TO_FEATURE[s.slug];
      if (key) set.add(key);
    }
    // Mandatory on all four UK formation packages.
    set.add("identity_verification");
    return { pkg, set };
  });

  return (
    <div>
      {embedded ? null : (
        <>
          <h2 className="text-3xl font-extrabold">
            {isEn
              ? "UK Ltd packages"
              : "باقات شركة Ltd"}
          </h2>
          <p className="mt-3 max-w-3xl text-[var(--eteform-muted)]">
            {isEn
              ? "Two packages — Essential (formation + London Registered Office + director service address) and Complete (adds a full trading address, WorldFirst application help, the first confirmation statement and Corporation Tax registration). Prices below are Eteform service fees; identity verification is required on every plan (identity verification: £30 per person Standard or £60 per person Express, charged separately); the £100 Companies House fee is separate."
              : "باقتان — Essential (تأسيس + عنوان مسجّل بلندن + عنوان مراسلات للمدير) وComplete (تضيف عنواناً تجارياً كاملاً ومساعدة طلب WorldFirst وأول Confirmation Statement وتسجيل Corporation Tax). الأسعار أدناه أتعاب Eteform؛ تحقق الهوية إجباري في كل باقة (تحقق الهوية: £30 للشخص قياسي أو £60 للشخص مستعجل، منفصل عن سعر الباقة)؛ رسوم Companies House £100 منفصلة."}
          </p>
        </>
      )}

      <div className="eteform-pkg-anchors">
        {packages.map((pkg) => {
          const tierId = packageTierAnchorId(pkg.slug);
          return tierId ? (
            <span key={tierId} id={tierId} className="eteform-pkg-anchor" />
          ) : null;
        })}
      </div>

      <ul className="eteform-pkg-cards">
        {pkgFeatures.map(({ pkg, set }) => {
          const included = STANDARD_FEATURE_KEYS.filter((key) => set.has(key));
          const bank = packageBankingLines(pkg.slug, locale);
          const isStarterPromo =
            promoActive && pkg.slug === STARTER_WEEK_PACKAGE_SLUG;
          const orderHref = isStarterPromo
            ? starterWeekOrderPath(promoLang)
            : L(formationPackageOrderUrl(pkg.slug));
          return (
            <li
              key={pkg.id}
              className={`eteform-pkg-card${pkg.isFeatured ? " is-featured" : ""}${isStarterPromo ? " is-starter-week" : ""}`}
            >
              {isStarterPromo && promoCopy ? (
                <span className="eteform-pkg-card-badge is-starter-week">
                  {promoCopy.badge}
                </span>
              ) : pkg.isFeatured ? (
                <span className="eteform-pkg-card-badge">
                  {isEn ? "Most popular" : "الأكثر طلباً"}
                </span>
              ) : null}
              <h3>{pkg.name}</h3>
              {isStarterPromo && promoCopy ? (
                <div className="eteform-pkg-card-price-promo">
                  <span className="promo-kicker">{promoCopy.kicker}</span>
                  <p className="eteform-pkg-card-price">{promoCopy.priceLabel}</p>
                </div>
              ) : (
                <p className="eteform-pkg-card-price">{pkg.priceLabel}</p>
              )}
              <p className="eteform-pkg-card-detail">
                {isEn
                  ? "+ each additional person: identity verification £30 Standard / £60 Express per person · + £100 Companies House fee (separate)"
                  : "+ كل شخص إضافي: تحقق هوية £30 (تحقق الهوية: £30 للشخص قياسي أو £60 للشخص مستعجل، منفصل عن سعر الباقة) · + £100 رسم Companies House (منفصل)"}
              </p>
              <ul>
                {included.map((key) => (
                  <li key={key}>{featureLabel(key, locale)}</li>
                ))}
                {packageExtraInclusionLines(pkg.slug, locale).map((line) => (
                  <li key={line}>{line}</li>
                ))}
                {bank.map((line) => (
                  <li key={line}>{line}</li>
                ))}
                <li>
                  {isEn
                    ? `Identity verification required (identity verification: £30 per person Standard or £60 per person Express, charged separately)`
                    : `تحقق الهوية إجباري (تحقق الهوية: £30 للشخص قياسي أو £60 للشخص مستعجل، منفصل عن سعر الباقة)`}
                </li>
                <li>
                  {isEn
                    ? "Companies House £100 fee is separate"
                    : "رسوم Companies House £100 منفصلة"}
                </li>
              </ul>
              <Link
                href={orderHref}
                className="btn btn-gold"
              >
                {isEn ? "Start" : "ابدأ"}
              </Link>
              <WhatsAppClickLink
                href={whatsappHref(undefined, locale, "/packages")}
                className="btn btn-outline-gold"
                source="packages"
              >
                {isEn ? "WhatsApp" : "واتساب"}
              </WhatsAppClickLink>
            </li>
          );
        })}
      </ul>

      <PackagesCompareTableLazy locale={locale}>
        <div className="eteform-packages-table-wrap">
          <table className="eteform-packages-table">
            <thead>
              <tr>
                <th scope="col" className="eteform-packages-table-feature">
                  {isEn ? "What’s included" : "ما يشمله"}
                </th>
                {packages.map((pkg) => {
                  return (
                    <th
                      key={pkg.id}
                      scope="col"
                      className={pkg.isFeatured ? "is-featured" : undefined}
                    >
                      {pkg.isFeatured ? (
                        <span className="eteform-packages-table-badge">
                          {isEn ? "Most popular" : "الأكثر طلباً"}
                        </span>
                      ) : null}
                      <span className="eteform-packages-table-name">
                        {pkg.name}
                      </span>
                      <span className="eteform-packages-table-price">
                        {pkg.priceLabel}
                      </span>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {STANDARD_FEATURE_KEYS.map((key) => (
                <tr key={key}>
                  <th scope="row" className="eteform-packages-table-feature">
                    {featureLabel(key, locale)}
                  </th>
                  {pkgFeatures.map(({ pkg, set }) => (
                    <td
                      key={`${pkg.id}-${key}`}
                      className={pkg.isFeatured ? "is-featured" : undefined}
                    >
                      {set.has(key) ? (
                        <span
                          className="eteform-packages-table-yes"
                          aria-label="✓"
                        >
                          ✓
                        </span>
                      ) : (
                        <span className="eteform-packages-table-no" aria-hidden>
                          —
                        </span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <th scope="row" className="eteform-packages-table-feature">
                  {isEn ? "WorldFirst application help" : "مساعدة طلب WorldFirst"}
                </th>
                {packages.map((pkg) => {
                  const lines = packageBankingLines(pkg.slug, locale);
                  return (
                    <td
                      key={`${pkg.id}-bank`}
                      className={pkg.isFeatured ? "is-featured" : undefined}
                    >
                      {lines.length > 0 ? (
                        <span className="eteform-packages-table-bank">
                          {lines.map((line) => (
                            <span key={line}>{line}</span>
                          ))}
                        </span>
                      ) : (
                        <span className="eteform-packages-table-no" aria-hidden>
                          —
                        </span>
                      )}
                    </td>
                  );
                })}
              </tr>
              <tr className="eteform-packages-table-idv">
                <th scope="row" className="eteform-packages-table-feature">
                  {isEn
                    ? `Identity verification (£30 per person Standard or £60 per person Express, charged separately)`
                    : `تحقق الهوية (£30 للشخص قياسي أو £60 للشخص مستعجل، منفصل عن سعر الباقة)`}
                </th>
                {packages.map((pkg) => (
                  <td
                    key={`${pkg.id}-idv`}
                    className={pkg.isFeatured ? "is-featured" : undefined}
                  >
                    {isEn ? "Required" : "إجباري"}
                  </td>
                ))}
              </tr>
              <tr className="eteform-packages-table-ch">
                <th scope="row" className="eteform-packages-table-feature">
                  {isEn
                    ? "Companies House £100 fee"
                    : "رسوم Companies House £100"}
                </th>
                {packages.map((pkg) => (
                  <td
                    key={`${pkg.id}-ch`}
                    className={pkg.isFeatured ? "is-featured" : undefined}
                  >
                    {isEn ? "Separate" : "منفصلة"}
                  </td>
                ))}
              </tr>
              <tr className="eteform-packages-table-cta">
                <th scope="row" className="eteform-packages-table-feature">
                  <span className="sr-only">{isEn ? "Order" : "اطلب"}</span>
                </th>
                {packages.map((pkg) => (
                  <td
                    key={`${pkg.id}-cta`}
                    className={pkg.isFeatured ? "is-featured" : undefined}
                  >
                    <Link
                      href={L(formationPackageOrderUrl(pkg.slug))}
                      className="btn btn-gold eteform-packages-table-btn"
                    >
                      {isEn ? "Start" : "ابدأ"}
                    </Link>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </PackagesCompareTableLazy>

      <p className="eteform-pkg-bank-note">
        {isEn
          ? "Essential covers formation, a London registered office and a director service address, without WorldFirst application help. The Complete package includes help with a WorldFirst application. WorldFirst decides approval, and it is not guaranteed."
          : "باقة Essential تشمل التأسيس والعنوان المسجّل وعنوان مراسلات للمدير، بدون مساعدة طلب WorldFirst. باقة Complete تشمل مساعدة في طلب WorldFirst. قرار القبول يعود إلى WorldFirst، وهو غير مضمون."}
      </p>

      {embedded ? null : (
        <p className="mt-4 text-center text-sm text-[var(--eteform-muted)]">
          <Link
            href={L("/packages")}
            className="font-semibold text-[var(--eteform-gold-light)] underline-offset-2 hover:underline"
          >
            {isEn ? "Full comparison with activity packages →" : "مقارنة كاملة مع باقات الأنشطة ←"}
          </Link>
        </p>
      )}
    </div>
  );
}
