import "@/styles/pages/document-legalisation.css";
import { isDisposableEmail } from "@/lib/disposable-email";
import { requireRecaptcha } from "@/server/security/recaptcha";
import "@/styles/pages/uk-trademark.css";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthError } from "next-auth";
import { auth, signIn } from "@/server/auth";
import {
  JsonLdScript,
  breadcrumbJsonLd,
  faqJsonLd,
  howToJsonLd,
  serviceJsonLd,
} from "@/components/seo/json-ld";
import UkTrademarkForm from "@/components/marketing/uk-trademark-form";
import { PageFaqs, ProseText } from "@/components/site/content-page";
import { getRequestLocale, withLocalePrefix } from "@/lib/i18n";
import { pageSocialMeta } from "@/lib/seo";
import { isNextRedirect } from "@/lib/is-next-redirect";
import {
  createGuestUkTrademarkOrder,
  GuestCheckoutError,
} from "@/server/services/guest-checkout";
import { ukTrademarkOrderSchema } from "@/lib/validation/misc";
import { APP_RATE, clientIpForLimit, rateLimit } from "@/server/security/rate-limit";
import { looksLikeCheckoutSpamName } from "@/lib/checkout-spam";
import {
  UK_TRADEMARK_FAQS,
  UK_TRADEMARK_PACKAGES,
  UK_TRADEMARK_PROCESS,
  UK_TRADEMARK_SLUG,
  getUkTrademarkPackage,
  ukTrademarkTotalGbp,
  type UkTrademarkPackageId,
} from "@/lib/uk-trademark-data";
import { whatsappHref } from "@/lib/site";
import { versionedAsset } from "@/lib/asset-version";
import Image from "next/image";
import { applyCrawl8Meta } from "@/lib/seo-crawl8-2026-11-19";

const TM_HERO = "/generated/uk-trademark/hero.webp";
const TM_PROTECT = "/generated/uk-trademark/protect.webp";
const TM_PROCESS = "/generated/uk-trademark/process.webp";

const SLUG = UK_TRADEMARK_SLUG;

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

async function generateMetadataPreCrawl8({
  searchParams,
}: PageProps): Promise<Metadata> {
  const locale = await getRequestLocale(searchParams);
  const sp = await searchParams;
  // ?package= variants: canonical to the base page, no hreflang cluster
  // (hreflang stays on the clean base URLs only).
  const isPackageVariant = sp.package !== undefined;
  const isEn = locale === "en";
  const title = isEn
    ? "UK trademark application | UKIPO filing from £654 all-in"
    : "تسجيل علامة تجارية بريطانية | تقديم UKIPO من £654 شاملة";
  const description = isEn
    ? "File a UK trademark with UKIPO. Packages from £449 service + the £205 UKIPO fee (£654 in total), with the government fee paid in full to the office. Non-residents welcome — London address for service included."
    : "قدّم علامة تجارية بريطانية لدى UKIPO. باقات من £449 للخدمة + رسم UKIPO £205 (الإجمالي £654)، ورسم الحكومة يُدفع كاملاً للمكتب. لغير المقيمين — عنوان مراسلة لندن مشمول.";
  const meta: Metadata = {
    title: { absolute: title },
    description,
    keywords: isEn
      ? [
          "UK trademark application",
          "UKIPO trademark",
          "register trademark UK",
          "UK trademark for non-residents",
        ]
      : [
          "تسجيل علامة تجارية بريطانية",
          "UKIPO",
          "علامة تجارية UK",
          "تسجيل trademark بريطانيا",
        ],
    ...pageSocialMeta({
      title,
      description,
      url: `/${SLUG}`,
      locale,
      image: TM_HERO,
    }),
  };
  if (isPackageVariant && meta.alternates) {
    meta.alternates = { canonical: meta.alternates.canonical };
  }
  return meta;
}

async function submitUkTrademarkOrder(formData: FormData) {
  "use server";

  const locale = formData.get("locale") === "en" ? "en" : "ar";
  const isEn = locale === "en";
  const logo = formData.get("logo");

  const raw = {
    packageId: String(formData.get("packageId") || ""),
    markKind: String(formData.get("markKind") || ""),
    markText: String(formData.get("markText") || ""),
    classesDescription: String(formData.get("classesDescription") || ""),
    clientName: String(formData.get("clientName") || ""),
    clientEmail: String(formData.get("clientEmail") || ""),
    clientPhone: String(formData.get("clientPhone") || ""),
    locale,
  };

  const backTo = `/${SLUG}`;

  const ip = await clientIpForLimit();
  const limited = rateLimit(`uk-trademark-order-ip:${ip}`, APP_RATE.guestOrderLaunch);
  if (!limited.ok) {
    redirect(
      `${backTo}?error=${encodeURIComponent(
        isEn ? "Too many attempts — try later" : "محاولات كثيرة — حاول لاحقاً",
      )}`,
    );
  }

  if (looksLikeCheckoutSpamName(raw.clientName)) {
    redirect(
      `${backTo}?error=${encodeURIComponent(
        isEn ? "Check the form fields" : "راجع حقول النموذج",
      )}}`,
    );
  }

  const captcha = await requireRecaptcha(formData.get("recaptchaToken"), {
    action: "uk_trademark_application",
    locale,
    force: true,
  });
  if (!captcha.ok) {
    redirect(
      `${backTo}?error=${encodeURIComponent(captcha.error)}`,
    );
  }

  if (isDisposableEmail(raw.clientEmail)) {
    redirect(
      `${backTo}?error=${encodeURIComponent(
        isEn ? "Use a permanent email address" : "استخدم بريداً دائماً",
      )}}`,
    );
  }


  const parsed = ukTrademarkOrderSchema.safeParse(raw);
  if (!parsed.success) {
    redirect(
      `${backTo}?error=${encodeURIComponent(
        isEn ? "Check the form fields" : "راجع حقول النموذج",
      )}`,
    );
  }

  const needsLogo =
    parsed.data.markKind === "logo" || parsed.data.markKind === "combined";
  if (needsLogo && (!(logo instanceof File) || logo.size === 0)) {
    redirect(
      `${backTo}?error=${encodeURIComponent(
        isEn ? "Please upload your logo file" : "من فضلك ارفع ملف الشعار",
      )}`,
    );
  }

  const session = await auth();

  try {
    const result = await createGuestUkTrademarkOrder({
      ...parsed.data,
      logo: logo instanceof File && logo.size > 0 ? logo : null,
      authenticatedUserId: session?.user?.id,
    });

    if (result.newAccountPassword) {
      try {
        await signIn("client-login", {
          email: parsed.data.clientEmail,
          password: result.newAccountPassword,
          redirectTo: `/dashboard/invoices/${result.invoice.id}`,
        });
      } catch (error) {
        if (isNextRedirect(error)) throw error;
        if (!(error instanceof AuthError)) throw error;
        redirect(
          `/login?callbackUrl=${encodeURIComponent(`/dashboard/invoices/${result.invoice.id}`)}`,
        );
      }
    } else {
      redirect(`/dashboard/invoices/${result.invoice.id}`);
    }
  } catch (error) {
    if (isNextRedirect(error)) throw error;
    if (error instanceof GuestCheckoutError) {
      if (error.code === "ACCOUNT_EXISTS") {
        redirect(
          `/login?callbackUrl=${encodeURIComponent(backTo)}&notice=${encodeURIComponent(
            isEn
              ? "An account already exists for this email — log in to continue"
              : "يوجد حساب مسجّل بهذا البريد — سجّل الدخول للمتابعة",
          )}`,
        );
      }
      redirect(`${backTo}?error=${encodeURIComponent(error.message)}`);
    }
    console.error("submitUkTrademarkOrder", error);
    redirect(
      `${backTo}?error=${encodeURIComponent(
        isEn ? "Something went wrong — try again" : "حدث خطأ — حاول مجدداً",
      )}`,
    );
  }
}

export default async function UkTrademarkApplicationPage({
  searchParams,
}: PageProps) {
  const locale = await getRequestLocale(searchParams);
  const isEn = locale === "en";
  const L = (path: string) => withLocalePrefix(path, locale);
  const sp = await searchParams;
  const error = typeof sp.error === "string" ? sp.error : undefined;
  const pkgParam = typeof sp.package === "string" ? sp.package : undefined;
  const initialPackageId =
    pkgParam && getUkTrademarkPackage(pkgParam)
      ? (pkgParam as UkTrademarkPackageId)
      : undefined;

  const [session] = await Promise.all([auth()]);
  const faqs = UK_TRADEMARK_FAQS[locale];
  const processSteps = UK_TRADEMARK_PROCESS[locale];
  const fromPrice = Math.min(...UK_TRADEMARK_PACKAGES.map((p) => p.serviceFeeGbp));

  const title = isEn
    ? "Register your UK trademark with UKIPO"
    : "سجّل علامتك التجارية البريطانية لدى UKIPO";
  const lead = isEn
    ? `Protect a word mark, logo, or combined mark under UK law. Eteform.com prepares and files with the UK Intellectual Property Office (UKIPO). Service packages start at £${fromPrice} inc. VAT; the UKIPO government fee (£205) is charged separately and paid in full to the office. Non-residents can apply — a London address for service is included for official correspondence.`
    : `احمِ علامة لفظية أو شعاراً أو تركيباً منهما وفق القانون البريطاني. تتولى Eteform.com إعداد الملف وتقديمه لمكتب الملكية الفكرية البريطاني (UKIPO). باقات الخدمة تبدأ من £${fromPrice} شامل VAT؛ رسم UKIPO الحكومي (£205) يُحسب منفصلاً وتُدفع كاملة للمكتب. غير المقيمين يمكنهم التقديم — عنوان مراسلة في لندن مشمول للمراسلات الرسمية.`;

  const howToLd = howToJsonLd({
    name: isEn
      ? "How UK trademark registration works"
      : "كيف يعمل تسجيل العلامة البريطانية",
    description: lead,
    url: L(`/${SLUG}`),
    steps: processSteps.map((s) => ({
      name: s.title,
      text: s.body,
    })),
  });

  return (
    <main className="eteform-page">
      <JsonLdScript
        data={[
          breadcrumbJsonLd([
            { name: isEn ? "Home" : "الرئيسية", url: L("/") },
            { name: title, url: L(`/${SLUG}`) },
          ]),
          serviceJsonLd({
            name: title,
            description: lead,
            url: L(`/${SLUG}`),
            price: String(fromPrice),
          }),
          ...(howToLd ? [howToLd] : []),
          faqJsonLd(faqs.map((f) => ({ question: f.question, answer: f.answer }))),
        ]}
      />

      <section className="eteform-dl-hero">
        <div className="eteform-dl-hero-inner">
          <nav
            className="eteform-svc-crumb"
            aria-label={isEn ? "Breadcrumb" : "مسار التنقل"}
          >
            <Link href={L("/")}>{isEn ? "Home" : "الرئيسية"}</Link>
            <span aria-hidden>/</span>
            <span>{isEn ? "UK trademark" : "علامة تجارية بريطانية"}</span>
          </nav>
          <p className="eteform-svc-kicker">
            {isEn ? "Brand protection · UKIPO" : "حماية العلامة · UKIPO"}
          </p>
          <h1 className="eteform-dl-hero-title">{title}</h1>
          <p className="eteform-dl-hero-lead">{lead}</p>
          <figure className="eteform-tm-hero-figure">
            <Image
              src={versionedAsset(TM_HERO)}
              alt={
                isEn
                  ? "Eteform.com UK trademark filing — UKIPO application and certificate desk"
                  : "تقديم علامة بريطانية مع Eteform.com — مكتب UKIPO وشهادة التسجيل"
              }
              width={1280}
              height={720}
              className="eteform-tm-hero-img"
              sizes="(max-width: 900px) 100vw, 800px"
              priority
            />
          </figure>
          <div className="eteform-dl-related">
            <p>
              {isEn ? (
                <>
                  Forming the Ltd first? Start on{" "}
                  <Link href="/en" className="link-gold underline">
                    UK company formation
                  </Link>
                  .
                </>
              ) : (
                <>
                  تؤسّس الشركة أولاً؟ ابدأ من{" "}
                  <Link href={L("/uk-company-formation")} className="link-gold underline">
                    تأسيس شركة بريطانية
                  </Link>
                  .
                </>
              )}
            </p>
            <a
              className="btn btn-outline-gold"
              href={whatsappHref(
                isEn
                  ? "Hello — I want a UK trademark filing with UKIPO."
                  : "مرحباً، عايز أسجّل علامة تجارية بريطانية لدى UKIPO.",
                locale,
                `/${SLUG}`,
              )}
              target="_blank"
              rel="noreferrer"
            >
              {isEn ? "WhatsApp" : "واتساب"}
            </a>
          </div>
        </div>
      </section>

      <section className="eteform-tm-section" id="packages">
        <div className="eteform-tm-section-inner">
          <h2>{isEn ? "What a UK trademark protects" : "ماذا تحمي العلامة البريطانية؟"}</h2>
          <div className="eteform-tm-split">
            <div>
              <p className="lead">
                {isEn
                  ? "A UKIPO registration can cover a word mark, a logo (device), or a combined mark — and in suitable cases colours, sounds, or other distinctive signs. Protection runs for ten years from the filing date, then renews. After grant you may use ® on goods and services covered by the registration, license the brand, or sell the mark with the business."
                  : "تسجيل UKIPO يمكن أن يغطي علامة لفظية أو شعاراً (جهاز) أو علامة مركّبة — وفي حالات مناسبة ألواناً أو أصواتاً أو إشارات مميزة أخرى. الحماية عشر سنوات من تاريخ التقديم ثم التجديد. بعد المنح يمكنك استخدام ® على السلع والخدمات المشمولة، وترخيص العلامة، أو بيعها مع النشاط."}
              </p>
              <ul className="eteform-tm-benefits">
                <li>
                  {isEn
                    ? "Clearer UK rights than relying on an unregistered trading name or domain alone — especially if you need to challenge copycats in the United Kingdom."
                    : "حقوق أوضح في المملكة المتحدة من الاعتماد على اسم تجاري أو نطاق غير مسجّل فقط — خصوصاً إن احتجت مواجهة تقليد داخل بريطانيا."}
                </li>
                <li>
                  {isEn
                    ? "A Companies House Ltd name is not a trademark. Filing here protects the brand identity you trade under, not the company number on the register."
                    : "اسم Ltd في Companies House ليس علامة. التقديم هنا يحمي هوية العلامة التي تتاجر بها، لا رقم الشركة في السجل."}
                </li>
                <li>
                  {isEn
                    ? "Non-residents can apply. We include a London address for service so UKIPO can send official correspondence on your application."
                    : "غير المقيمين يمكنهم التقديم. نشمل عنوان مراسلة في لندن حتى تصل مراسلات UKIPO الرسمية المرتبطة بطلبك."}
                </li>
                <li>
                  {isEn
                    ? "Goods and services are grouped in Nice classes. One base class is included in the package scope; extra classes are quoted before we file."
                    : "السلع والخدمات تُصنَّف وفق فئات نيس. الفئة الأساسية مشمولة في نطاق الباقة؛ أي فئات إضافية تُسعَّر قبل التقديم."}
                </li>
              </ul>
            </div>
            <figure className="eteform-tm-side-figure">
              <Image
                src={versionedAsset(TM_PROTECT)}
                alt={
                  isEn
                    ? "Eteform.com branded trademark certificate and logo board"
                    : "شهادة علامة وشعار بعلامة Eteform.com"
                }
                width={1152}
                height={864}
                className="eteform-tm-side-img"
                sizes="(max-width: 900px) 100vw, 380px"
              />
            </figure>
          </div>
        </div>
      </section>


      <section className="eteform-tm-section">
        <div className="eteform-tm-section-inner">
          <h2>
            {isEn ? "How UKIPO fees work with our service" : "كيف تعمل رسوم UKIPO مع خدمتنا"}
          </h2>
          <p className="lead">
            {isEn
              ? "You see two amounts on every package: the Eteform.com service fee (preparation, search within scope, filing, and status updates) and the UKIPO government fee. We collect both at checkout; the government portion is paid in full to the office — we keep none of it. Examiner objections, third-party oppositions, and appeals sit outside the package and are explained if they arise."
              : "ترى مبلغين في كل باقة: رسوم خدمة Eteform.com (الإعداد والبحث ضمن النطاق والتقديم وتحديثات الحالة) ورسوم حكومة UKIPO. نحصّلهما عند الدفع؛ جزء الحكومة يُدفع كاملاً للمكتب ولا نحتفظ منه بشيء. اعتراضات الفاحص ومعارضات الغير والطعون خارج الباقة، ونوضحها إن ظهرت."}
          </p>
        </div>
      </section>

      <section className="eteform-dl-form-section">
        <div className="eteform-dl-form-inner">
          <UkTrademarkForm
            locale={locale}
            action={submitUkTrademarkOrder}
            sessionName={session?.user?.name || undefined}
            sessionEmail={session?.user?.email || undefined}
            initialError={error}
            initialPackageId={initialPackageId}
          />
        </div>
      </section>

      <section className="eteform-tm-section">
        <div className="eteform-tm-section-inner">
          <h2>
            {isEn ? "Package totals at a glance" : "إجمالي الباقات باختصار"}
          </h2>
          <p className="lead">
            {isEn
              ? "Each package shows the service fee and the UKIPO government fee separately. You pay both now; the government portion is passed to the office."
              : "كل باقة تعرض رسوم الخدمة ورسوم UKIPO الحكومية منفصلة. تدفعهما الآن؛ جزء الحكومة يُمرَّر للمكتب."}
          </p>
          <div className="eteform-tm-pkg-grid">
            {UK_TRADEMARK_PACKAGES.map((pkg) => (
              <article key={pkg.id} className="eteform-tm-pkg-card">
                {pkg.popular ? (
                  <span className="eteform-tm-pkg-badge">
                    {isEn ? "Most popular" : "الأكثر طلباً"}
                  </span>
                ) : null}
                <strong>{isEn ? pkg.name.en : pkg.name.ar}</strong>
                <span className="eteform-tm-pkg-refund">
                  {isEn ? pkg.refundLabel.en : pkg.refundLabel.ar}
                </span>
                <span className="eteform-tm-pkg-price">£{pkg.serviceFeeGbp}</span>
                <span className="eteform-tm-pkg-gov">
                  {pkg.processingFeeGbp > 0 ? (isEn ? `+ £${pkg.processingFeeGbp} processing fee` : `+ £${pkg.processingFeeGbp} رسوم معالجة`) : null}
                </span>
                <span className="eteform-tm-pkg-gov">
                  {isEn
                    ? `+ £${pkg.governmentFeeGbp} government / UKIPO`
                    : `+ £${pkg.governmentFeeGbp} حكومة / UKIPO`}
                </span>
                <span className="eteform-tm-pkg-sum">
                  {isEn
                    ? `Total £${ukTrademarkTotalGbp(pkg)}`
                    : `الإجمالي £${ukTrademarkTotalGbp(pkg)}`}
                </span>
                <p style={{ margin: "0.75rem 0 0", color: "var(--eteform-muted)" }}>
                  {isEn ? pkg.subtitle.en : pkg.subtitle.ar}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="eteform-tm-section">
        <div className="eteform-tm-section-inner">
          <h2>
            {isEn ? "Trademark registration process" : "مسار تسجيل العلامة"}
          </h2>
          <p className="lead">
            {isEn
              ? "A typical unopposed UKIPO application moves from filing through examination and a three-month publication window to registration — often around four to six months. Timelines vary; UKIPO decides each case."
              : "طلب UKIPO بلا اعتراض يمر عادة من التقديم إلى الفحص ثم نافذة نشر ثلاثة أشهر ثم التسجيل — غالباً نحو أربعة إلى ستة أشهر. المدد تقديرية؛ قرار المكتب لكل حالة."}
          </p>
          <figure className="eteform-tm-process-figure">
            <Image
              src={versionedAsset(TM_PROCESS)}
              alt={
                isEn
                  ? "Eteform.com UK trademark process — from application to certificate"
                  : "مسار العلامة البريطانية مع Eteform.com — من الطلب إلى الشهادة"
              }
              width={1280}
              height={720}
              className="eteform-tm-process-img"
              sizes="(max-width: 900px) 100vw, 900px"
            />
          </figure>
          <div className="eteform-tm-process">
            {processSteps.map((step, i) => (
              <div key={step.title} className="eteform-tm-process-item">
                <span className="eteform-tm-process-num" aria-hidden>
                  {i + 1}
                </span>
                <div>
                  <h3>{step.title}</h3>
                  <p>
                    <ProseText locale={locale}>{step.body}</ProseText>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="eteform-tm-section">
        <div className="eteform-tm-section-inner">
          <PageFaqs
            title={isEn ? "Frequently asked questions" : "أسئلة شائعة"}
            items={faqs}
            locale={locale}
          />
          <p style={{ marginTop: "1.5rem", color: "var(--eteform-muted)" }}>
            {isEn ? (
              <>
                Related:{" "}
                <Link href={L("/guide/uk-company-name-trademark-guide")} className="link-gold underline">
                  company name and trademark guide
                </Link>
                {" · "}
                <Link href={L("/packages")} className="link-gold underline">
                  formation packages
                </Link>
                {" · "}
                <Link href={L("/document-legalisation")} className="link-gold underline">
                  document legalisation
                </Link>
              </>
            ) : (
              <>
                ذات صلة:{" "}
                <Link href={L("/guide/uk-company-name-trademark-guide")} className="link-gold underline">
                  دليل الاسم والعلامة
                </Link>
                {" · "}
                <Link href={L("/packages")} className="link-gold underline">
                  باقات التأسيس
                </Link>
                {" · "}
                <Link href={L("/document-legalisation")} className="link-gold underline">
                  توثيق المستندات
                </Link>
              </>
            )}
          </p>
        </div>
      </section>
    </main>
  );
}

// Crawl #8 metadata (19 Nov 2026): exact reviewed title/description, applied only while live OLD still matches.
export async function generateMetadata(
  ...args: Parameters<typeof generateMetadataPreCrawl8>
) {
  return applyCrawl8Meta(await generateMetadataPreCrawl8(...args));
}
