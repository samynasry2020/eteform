"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState, Suspense } from "react";
import { siteConfig, whatsappHref } from "@/lib/site";
import {
  getFooterExplore,
  getFooterLegal,
} from "@/lib/content";
import { getChromeCopy } from "@/lib/chrome-copy";
import { getAcquisitionNav } from "@/lib/acquisition-nav";
import {
  getCompanyFormationNav,
  getUkPackagesNav,
} from "@/lib/company-formation-nav";
import { getFeaturedActivitiesNav } from "@/lib/featured-activities-nav";
import { LocaleSwitch } from "@/components/site/locale-switch";
import { useLocale, useUiLang } from "@/components/site/locale-provider";
import { getShellCopy } from "@/lib/ui-lang";
import { ObfuscatedEmail } from "@/components/site/obfuscated-email";
import { OfficesSection } from "@/components/site/offices-section";
import { FooterAppDownloadBadges } from "@/components/site/footer-app-badges";
import { DunsTrustMark } from "@/components/site/duns-trust-mark";
import { WhatsAppClickLink } from "@/components/site/whatsapp-click-link";
import { stripLocalePrefix, withLocalePrefix } from "@/lib/locale";

const APOSTILLE_URL = "https://apostille.eteform.com/";

function NavLabel({ full, short }: { full: string; short: string }) {
  if (full === short) return <>{full}</>;
  return (
    <>
      <span className="eteform-nav-text-full">{full}</span>
      <span className="eteform-nav-text-short">{short}</span>
    </>
  );
}

function canHoverFinePointer() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

function NavDropdown({
  id,
  label,
  wide,
  mega,
  children,
  mobileOpen,
  className = "",
}: {
  id: string;
  label: React.ReactNode;
  wide?: boolean;
  mega?: boolean;
  children: React.ReactNode;
  mobileOpen: boolean;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const menuId = `${id}-menu`;

  /** Click/tap always toggles — required for mobile + touch tablets.
   *  Desktop fine-pointer devices still open on hover as well. */
  const toggle = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setOpen((v) => !v);
  }, []);

  useEffect(() => {
    if (!mobileOpen) setOpen(false);
  }, [mobileOpen]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <li
      className={`nav-item dropdown ${mega ? "dropdown-mega-item" : ""} ${open ? "show is-open" : ""} ${className}`.trim()}
      onMouseEnter={() => {
        if (!mobileOpen && canHoverFinePointer()) setOpen(true);
      }}
      onMouseLeave={() => {
        if (!mobileOpen && canHoverFinePointer()) setOpen(false);
      }}
    >
      <button
        type="button"
        id={id}
        className="nav-link dropdown-toggle"
        aria-expanded={open}
        aria-controls={menuId}
        aria-haspopup="true"
        onClick={toggle}
      >
        {label}
      </button>
      <div
        id={menuId}
        className={`dropdown-menu ${wide ? "dropdown-menu-wide" : ""} ${mega ? "dropdown-menu-mega" : ""}`}
        aria-labelledby={id}
      >
        {children}
      </div>
    </li>
  );
}

function AcspBannerInner() {
  const locale = useLocale();
  const t = getChromeCopy(locale);
  return (
    <div className="eteform-acsp-banner">
      <div className="eteform-nav-container">
        <span className="eteform-acsp-check">✓</span>
        <strong>{t.acspStrong}</strong>
        <span className="eteform-acsp-sep">|</span>
        <span>{t.acspLegal}</span>
        <span className="eteform-acsp-sep">|</span>
        <Link href={withLocalePrefix("/why-eteform", locale)}>
          {locale === "en" ? "Why Eteform →" : "لماذا Eteform ←"}
        </Link>
        <span className="eteform-acsp-sep">|</span>
        <Link href={withLocalePrefix("/acsp", locale)}>{t.acspAbout}</Link>
      </div>
    </div>
  );
}

export function AcspBanner() {
  return <AcspBannerInner />;
}

/** Header/footer logo: 1× 220 + 2× 440 (display CSS ~180–220px).
 * Native img — Next/Image types omit density srcSet. */
function BrandLogo({
  className,
  width = 220,
  height = 38,
  priority,
}: {
  className?: string;
  width?: number;
  height?: number;
  priority?: boolean;
}) {
  const src2x = siteConfig.logo2x || "/brand/eteform-logo-440.webp";
  return (
    <img
      src={siteConfig.logo}
      srcSet={`${siteConfig.logo} 1x, ${src2x} 2x`}
      alt={siteConfig.name}
      width={width}
      height={height}
      className={className}
      decoding="async"
      {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
    />
  );
}

function SiteHeaderInner() {
  const pathname = usePathname();
  const locale = useLocale();
  const uiLang = useUiLang();
  const shell = getShellCopy(uiLang);
  const base = getChromeCopy(locale);
  const t = shell
    ? {
        ...base,
        companyFormation: shell.companyFormation,
        packages: shell.packages,
        activityPackages: shell.activities,
        services: shell.services,
        servicesHint: shell.servicesLead || base.servicesHint,
        about: shell.about,
        contact: shell.contact,
        login: shell.login,
        start: shell.start,
        identityNav: shell.identity,
        trademarkNav: shell.trademark,
        docsServices: shell.documents,
      }
    : base;
  const ukPackageTiers = getUkPackagesNav(locale);
  const formationNav = getCompanyFormationNav(locale);
  const featuredActivities = getFeaturedActivitiesNav(locale);
  const acquisitionNav = getAcquisitionNav(locale);
  const [mobileOpen, setMobileOpen] = useState(false);
  const path = stripLocalePrefix(pathname);
  const L = (href: string) => withLocalePrefix(href, locale);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  function isActive(href: string) {
    if (href === "/") return path === "/";
    return path === href || path.startsWith(`${href}/`);
  }

  const formationActive = formationNav.some(
    (item) => !item.external && isActive(item.href),
  );

  return (
    <header id="header" className="header">
      <nav className="navbar navbar-dark navbar-expand-lg eteform-main-nav">
        <div className="eteform-nav-container">
          <Link
            href={L("/")}
            className="navbar-brand"
            aria-label={locale === "en" ? "Eteform home" : "الصفحة الرئيسية — Eteform"}
          >
            <BrandLogo className="logo-img" priority={path !== "/"} />
          </Link>

          <button
            type="button"
            className="navbar-toggler eteform-nav-toggler"
            aria-controls="eteformMainNav"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.closeMenu : t.openMenu}
            onClick={() => setMobileOpen((v) => !v)}
          >
            ☰
          </button>

          <div
            id="eteformMainNav"
            className={`navbar-collapse ${mobileOpen ? "is-expanded" : ""}`}
          >
            <ul className="navbar-nav eteform-nav-links">
              <li className="nav-item">
                <Link
                  href={L("/")}
                  className={`nav-link ${isActive("/") ? "active" : ""}`}
                >
                  {t.home}
                </Link>
              </li>

              <NavDropdown
                id="navbarFormationDropdown"
                label={<NavLabel full={t.companyFormation} short={t.companyFormationShort} />}
                mobileOpen={mobileOpen}
                className={`eteform-formation-dd${formationActive ? " is-active-branch" : ""}`}
              >
                <div className="eteform-activities-dd eteform-formation-dd-panel">
                  <p className="eteform-activities-dd-label">
                    {t.companyFormationHint}
                  </p>
                  {formationNav.map((item) =>
                    item.external ? (
                      <a
                        key={item.id}
                        href={item.href}
                        className="dropdown-item eteform-cf-item"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span className="eteform-cf-item-main">
                          <span>
                            <strong>{item.label}</strong>
                            <span className="eteform-cf-sub">{item.sub}</span>
                          </span>
                        </span>
                        {item.badge ? (
                          <span className="eteform-cf-badge">{item.badge}</span>
                        ) : null}
                      </a>
                    ) : (
                      <Link
                        key={item.id}
                        href={L(item.href)}
                        className={`dropdown-item eteform-cf-item ${isActive(item.href) ? "active" : ""}`}
                      >
                        <span className="eteform-cf-item-main">
                          <span>
                            <strong>{item.label}</strong>
                            <span className="eteform-cf-sub">{item.sub}</span>
                          </span>
                        </span>
                        {item.badge ? (
                          <span className="eteform-cf-badge">{item.badge}</span>
                        ) : null}
                      </Link>
                    ),
                  )}
                </div>
              </NavDropdown>

              <li className="nav-item">
                <a
                  href={APOSTILLE_URL}
                  className="nav-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.apostilleNav}
                  title={t.apostilleNav}
                >
                  <NavLabel full={t.apostilleNav} short={t.apostilleNavShort} />
                </a>
              </li>

              <NavDropdown
                id="navbarAcquisitionDropdown"
                label={<NavLabel full={t.acquisitionNav} short={t.acquisitionNavShort} />}
                mobileOpen={mobileOpen}
              >
                <div className="eteform-activities-dd" style={{ minWidth: 300 }}>
                  <p className="eteform-activities-dd-label">
                    {t.acquisitionHint}
                  </p>
                  {acquisitionNav.map((item) =>
                    item.external ? (
                      <a
                        key={item.id}
                        href={item.href}
                        className="dropdown-item"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <Link
                        key={item.id}
                        href={L(item.href)}
                        className="dropdown-item"
                      >
                        {item.label}
                      </Link>
                    ),
                  )}
                </div>
              </NavDropdown>

              <NavDropdown
                id="navbarPackagesDropdown"
                label={<NavLabel full={t.packages} short={t.packagesShort} />}
                mobileOpen={mobileOpen}
              >
                <div className="eteform-activities-dd">
                  <p className="eteform-activities-dd-label">{t.packagesHint}</p>
                  {ukPackageTiers.map((tier) => (
                    <Link
                      key={tier.id}
                      href={L(tier.href)}
                      className="dropdown-item"
                    >
                      {tier.label}
                    </Link>
                  ))}
                  <div className="dropdown-divider" />
                  <Link href={L("/packages")} className="dropdown-item">
                    <strong>{t.packagesCompare}</strong>
                  </Link>
                  <Link href={L("/packages#recommended")} className="dropdown-item">
                    {t.packagesRecommended}
                  </Link>
                  <Link href={L("/packages")} className="dropdown-item">
                    {locale === "en"
                      ? "Detailed package comparison"
                      : "مقارنة تفصيلية للباقات"}
                  </Link>
                </div>
              </NavDropdown>

              <NavDropdown
                id="navbarActivityPackagesDropdown"
                label={<NavLabel full={t.activityPackages} short={t.activityPackagesShort} />}
                mobileOpen={mobileOpen}
              >
                <div className="eteform-activities-dd">
                  <p className="eteform-activities-dd-label">
                    {t.activityPackagesHint}
                  </p>
                  <p className="eteform-activities-dd-label">
                    {t.activitiesPopular}
                  </p>
                  {featuredActivities.slice(0, 5).map((item) => (
                    <Link
                      key={item.slug}
                      href={L(`/activity/${item.slug}`)}
                      className="dropdown-item"
                    >
                      {item.navLabel}
                    </Link>
                  ))}
                  <Link href={L("/packages#activities")} className="dropdown-item">
                    <strong>{t.activitiesAll}</strong>
                  </Link>
                </div>
              </NavDropdown>

              <NavDropdown
                id="navbarToolsDropdown"
                label={<NavLabel full={t.toolsNav} short={t.toolsNavShort} />}
                mobileOpen={mobileOpen}
              >
                <div className="eteform-activities-dd">
                  <Link href={`${L("/")}#name-check`} className="dropdown-item">
                    {locale === "en" ? "Company name check" : "فحص اسم الشركة"}
                  </Link>
                  <Link href={L("/calculator")} className="dropdown-item">
                    {locale === "en" ? "Formation cost calculator" : "حاسبة تكلفة التأسيس"}
                  </Link>
                  <Link href={L("/uk-company-formation-cost")} className="dropdown-item">
                    {locale === "en" ? "Formation cost" : "تكلفة التأسيس"}
                  </Link>
                  <Link href={L("/packages")} className="dropdown-item">
                    {locale === "en" ? "Compare formation packages" : "مقارنة باقات التأسيس"}
                  </Link>
                  <Link href={L("/guide")} className="dropdown-item">
                    {locale === "en" ? "Guides" : "الأدلة"}
                  </Link>
                  <Link href={L("/blog")} className="dropdown-item">
                    {locale === "en" ? "Blog" : "المدونة"}
                  </Link>
                  <Link href={L("/faq")} className="dropdown-item">
                    {locale === "en" ? "FAQ" : "الأسئلة الشائعة"}
                  </Link>
                </div>
              </NavDropdown>

              <NavDropdown
                id="navbarUkServicesDropdown"
                label={<NavLabel full={t.services} short={t.servicesShort} />}
                mega
                mobileOpen={mobileOpen}
                className="eteform-services-dd"
              >
                <div className="eteform-mega-head">
                  <div>
                    <p className="eteform-mega-kicker">{t.services}</p>
                    <p className="eteform-mega-sub">{t.servicesHint}</p>
                  </div>
                  <div className="eteform-mega-head-links">
                    <Link href={L("/business-banking")} className="eteform-mega-all">
                      {locale === "en" ? "Business Banking" : "الحسابات المصرفية للشركات"}
                    </Link>
                    <Link href={L("/services/uk")} className="eteform-mega-all">
                      {locale === "en" ? "All UK services →" : "كل خدمات UK ←"}
                    </Link>
                  </div>
                </div>
                <div className="eteform-mega-body eteform-services-mega-body">
                  {t.servicesMega.map((col) => (
                    <div key={col.title} className="eteform-mega-group">
                      <p className="eteform-mega-group-title">
                        {"icon" in col && col.icon ? (
                          <span className="eteform-dropdown-icon" aria-hidden>
                            {col.icon}
                          </span>
                        ) : null}
                        {col.title}
                      </p>
                      <div className="eteform-services-mega-links">
                        {col.items.map((item) => (
                          <Link
                            key={item.href}
                            href={L(item.href)}
                            className={`dropdown-item${item.strong ? " eteform-services-mega-strong" : ""}`}
                          >
                            {item.strong ? <strong>{item.label}</strong> : item.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="eteform-mega-foot eteform-services-mega-foot">
                  <Link href={L("/")} className="eteform-mega-foot-cta">
                    {t.servicesFormFirst}
                  </Link>
                </div>
              </NavDropdown>

              <NavDropdown
                id="navbarAboutDropdown"
                label={<NavLabel full={t.about} short={t.aboutShort} />}
                mobileOpen={mobileOpen}
              >
                <div className="eteform-activities-dd">
                  <Link href={L("/about")} className="dropdown-item">
                    {t.about}
                  </Link>
                  <Link href={L("/why-eteform")} className="dropdown-item">
                    {t.companyWhy}
                  </Link>
                  <Link href={L("/acsp")} className="dropdown-item">
                    {locale === "en" ? "Company register and ACSP" : "سجل الشركة وACSP"}
                  </Link>
                  <Link href={L("/contact")} className="dropdown-item">
                    {t.contact}
                  </Link>
                </div>
              </NavDropdown>

              <li className="nav-item">
                <Link
                  href={L("/identity-verification")}
                  className={`nav-link ${isActive("/identity-verification") ? "active" : ""}`}
                >
                  {t.identityNav}
                </Link>
              </li>

              <li className="nav-item eteform-nav-optional">
                <Link
                  href={L("/uk-trademark-application")}
                  className={`nav-link ${isActive("/uk-trademark-application") ? "active" : ""}`}
                >
                  {t.trademarkNav}
                </Link>
              </li>

              <li className="nav-item">
                <Link
                  href={L("/contact")}
                  className={`nav-link ${isActive("/contact") ? "active" : ""}`}
                >
                  {t.contact}
                </Link>
              </li>
            </ul>

            <div className="eteform-nav-end">
              <ul className="navbar-nav eteform-nav-actions">
                <li className="nav-item">
                  <Link href={L("/login")} className="nav-link eteform-nav-login">
                    {t.login}
                  </Link>
                </li>
                <li className="nav-item eteform-nav-register">
                  <Link href={L("/register")} className="nav-link">
                    {locale === "en" ? "Create account" : "إنشاء حساب"}
                  </Link>
                </li>
                <li className="nav-item eteform-nav-cta-wrap">
                  <Link href={L("/order")} className="btn btn-gold eteform-nav-cta">
                    {t.start}
                  </Link>
                </li>
              </ul>

              <div className="eteform-lang-switch">
                <LocaleSwitch />
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}

export function SiteHeader() {
  // Suspense required for Next prerender (LocaleSwitch → useSearchParams).
  return (
    <Suspense fallback={null}>
      <SiteHeaderInner />
    </Suspense>
  );
}

function SiteFooterInner() {
  const locale = useLocale();
  const pathname = usePathname();
  const t = getChromeCopy(locale);
  const explore = getFooterExplore(locale);
  const legal = getFooterLegal(locale);
  const L = (href: string) => withLocalePrefix(href, locale);
  const description =
    locale === "en"
      ? "ETEFORM.COM LTD is a UK company that provides company formation and international business services, and helps founders register UK companies and manage their business needs with specialist solutions and Arabic and English support."
      : "ETEFORM.COM LTD شركة بريطانية تقدم خدمات تأسيس الشركات وإدارة الأعمال الدولية، وتساعد رواد الأعمال على تسجيل شركاتهم البريطانية وإدارة احتياجاتهم التجارية من خلال حلول متخصصة ودعم باللغة العربية والإنجليزية.";
  /** Footer shell stays LTR (address/phone); Arabic copy needs rtl so mixed AR+EN labels don't reverse. */
  const copyDir = locale === "en" ? "ltr" : "rtl";
  const waSrc = stripLocalePrefix(pathname) || "/";

  return (
    <footer className="site-footer mt-auto" dir="ltr" lang={locale === "en" ? "en" : undefined}>
      <div className="site-footer-inner site-footer-main">
        <div className="site-footer-brand">
          <BrandLogo className="site-footer-logo" width={180} height={32} />
          <p className="site-footer-description" dir={copyDir}>
            {description}
          </p>

          <address className="site-footer-contact">
            <OfficesSection locale={locale} variant="footer" />
            <p className="site-footer-contact-line" dir="ltr">
              <ObfuscatedEmail email={siteConfig.contactEmail} />
            </p>
          </address>
        </div>

        {explore.map((group) => (
          <nav
            key={group.id}
            className="site-footer-explore-group"
            aria-labelledby={`footer-explore-${group.id}`}
          >
            <h2
              id={`footer-explore-${group.id}`}
              className="site-footer-explore-subheading"
              dir={copyDir}
            >
              {group.heading}
            </h2>
            <ul className="site-footer-links site-footer-links--explore">
              {group.links.map((item) => (
                <li key={`${item.href}-${item.label}`}>
                  <Link href={L(item.href)} dir={copyDir}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <nav
          className="site-footer-explore-group"
          aria-labelledby="footer-account-heading"
        >
          <h2
            id="footer-account-heading"
            className="site-footer-explore-subheading"
            dir={copyDir}
          >
            {t.footerAccount}
          </h2>
          <ul className="site-footer-links site-footer-links--explore">
            <li>
              <Link href={L("/login")} dir={copyDir}>
                {t.footerLogin}
              </Link>
            </li>
            <li>
              <Link href={L("/register")} dir={copyDir}>
                {t.footerRegister}
              </Link>
            </li>
            <li>
              <Link href={L("/partners")} dir={copyDir}>
                {locale === "en" ? "Partner program" : "برنامج الوكلاء"}
              </Link>
            </li>
            <li>
              <Link href={L("/jobs")} dir={copyDir}>
                {locale === "en" ? "Careers" : "الوظائف الشاغرة"}
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      <div className="site-footer-tools">
        <div className="site-footer-inner site-footer-tools-inner">
          <div className="site-footer-social" aria-label={locale === "en" ? "Social" : "تواصل"}>
            <a
              href="https://www.trustpilot.com/review/eteform.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={locale === "en" ? "Eteform on Trustpilot" : "Eteform على Trustpilot"}
              className="site-footer-social-link site-footer-social-link--label"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 512 512"
                width="16"
                height="16"
                aria-hidden
                fill="currentColor"
              >
                <path d="M256 32L32 192l224 160-128 128 160-192L32 352l224 160 128-128L320 192z" />
              </svg>
              <span>Trustpilot</span>
            </a>
            <a
              href="https://www.facebook.com/Eteform"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={locale === "en" ? "Eteform on Facebook" : "Eteform على فيسبوك"}
              className="site-footer-social-link"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 320 512"
                width="16"
                height="16"
                aria-hidden
                fill="currentColor"
              >
                <path d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/company/17969393/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={locale === "en" ? "Eteform on LinkedIn" : "Eteform على لينكدإن"}
              className="site-footer-social-link"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 448 512"
                width="16"
                height="16"
                aria-hidden
                fill="currentColor"
              >
                <path d="M100.28 448H7.4V148.9h92.88zm-46.44-341a53.79 53.79 0 1 1 53.79-53.79 53.79 53.79 0 0 1-53.79 53.79zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z" />
              </svg>
            </a>
          </div>
          <FooterAppDownloadBadges locale={locale} compact />
        </div>
      </div>

      <div className="site-footer-bar">
        <div className="site-footer-inner site-footer-bar-inner">
          <p className="site-footer-copy" dir={copyDir}>
            © {new Date().getFullYear()} {siteConfig.legalName}.{" "}
            {locale === "en" ? "All rights reserved." : "جميع الحقوق محفوظة."}
          </p>
          <div className="site-footer-bar-end">
            <nav className="site-footer-bar-legal" aria-label={t.footerLegal}>
              {legal.map((item) => (
                <Link key={item.href} href={L(item.href)} dir={copyDir}>
                  {item.label}
                </Link>
              ))}
              <a href="/llms.txt" dir="ltr" title="AI / llms.txt">
                llms.txt
              </a>
              <WhatsAppClickLink
                href={whatsappHref(undefined, locale, waSrc)}
                source="header"
                aria-label="WhatsApp"
                dir="ltr"
              >
                WhatsApp
              </WhatsAppClickLink>
            </nav>
            <DunsTrustMark locale={locale} variant="inline" />
          </div>
        </div>
      </div>
    </footer>
  );
}

export function SiteFooter() {
  return <SiteFooterInner />;
}
