import Image from "next/image";
import Link from "next/link";
import type { SiteLocale } from "@/lib/locale";
import { withLocalePrefix } from "@/lib/locale";
import { versionedAsset } from "@/lib/asset-version";
import { ukFormationPageMedia } from "@/lib/page-media";
import { linkifyInternalPaths } from "@/lib/linkify-internal-paths";
import { whatsappHref } from "@/lib/site";

type FaqItem = { id: string; question: string; answer: string };

type Props = {
  locale: SiteLocale;
  faqs: FaqItem[];
  supportLinks: Array<{ href: string; label: string }>;
};

export function UkCompanyFormationLayout({
  locale,
  faqs,
  supportLinks,
}: Props) {
  const isEn = locale === "en";
  const L = (path: string) => withLocalePrefix(path, locale);
  const alt = isEn ? ukFormationPageMedia.altEn : ukFormationPageMedia.altAr;

  const heroSrc = versionedAsset(ukFormationPageMedia.hero);
  const whatHappensSrc = versionedAsset(ukFormationPageMedia.pathStill);
  const documentsSrc = versionedAsset(ukFormationPageMedia.documents);

  const trustItems = isEn
    ? [
        { label: "Verifiable ACSP agent", detail: "Registered filing path" },
        { label: "Company no. 09613257", detail: "Eteform.com Ltd" },
        { label: "Government fee separate", detail: "Shown as its own line" },
        { label: "Account application help", detail: "Higher packages — approval is not guaranteed" },
      ]
    : [
        { label: "وكيل ACSP يمكن التحقق منه", detail: "مسار تقديم مسجّل" },
        { label: "رقم الشركة 09613257", detail: "Eteform.com Ltd" },
        { label: "الرسم الحكومي منفصل", detail: "بند واضح في الفاتورة" },
        { label: "مساعدة طلب الحساب", detail: "من الباقات الأعلى — القبول غير مضمون" },
      ];

  const packageIncludes = isEn
    ? [
        "Company-name availability check before payment",
        "SIC code selection before payment",
        "IN01 preparation and filing at Companies House",
        "Digital certificate and core documents after the register accepts the file",
        "London registered office for the first year on Starter",
        "Arabic follow-up until documents arrive",
      ]
    : [
        "فحص توفّر الاسم قبل الدفع",
        "اختيار رموز SIC قبل الدفع",
        "إعداد وتقديم IN01 لدى Companies House",
        "شهادة تأسيس رقمية والمستندات الأساسية بعد قبول السجل",
        "عنوان مسجّل في لندن ضمن باقة البداية للسنة الأولى",
        "متابعة عربية حتى وصول المستندات",
      ];

  const paidSeparately = isEn
    ? [
        "ACSP identity verification: one director with a chip passport is included; £30 for each additional person who must be verified (£120 without a chip)",
        "Official Companies House electronic incorporation fee: £100 per formation order",
      ]
    : [
        "تحقق الهوية عبر ACSP: تحقق مدير واحد بجواز ذي شريحة مشمول؛ و£30 لكل شخص إضافي مطلوب التحقق منه (£120 للجواز بلا شريحة)",
        "رسم التأسيس الإلكتروني لدى Companies House: £100 لكل طلب تأسيس",
      ];

  const excludes = isEn
    ? [
        "Banking path on Starter — available on higher packages",
        "Stripe or PayPal",
        "Visa or UK residency",
        "VAT registration or corporation-tax return preparation services (this does not remove any tax the company or you may owe)",
        "Renewal of annual services after year one — each service renews on its own",
      ]
    : [
        "مسار الحسابات البنكية مع باقة البداية — متاح من مستويات أعلى",
        "Stripe أو PayPal",
        "تأشيرة أو إقامة بريطانية",
        "خدمات تسجيل VAT أو إعداد إقرارات ضريبة الشركات (هذا لا يلغي أي التزام ضريبي قد ينشأ على الشركة أو عليك)",
        "تجديد الخدمات السنوية بعد السنة الأولى — كل خدمة تُجدَّد وحدها",
      ];

  const whoFor = isEn
    ? [
        "Amazon or Shopify sellers who need a UK entity for payments or invoices",
        "Freelancers or agencies selling internationally who need contracts",
        "Founders who want support during filing",
        "Founders comparing agents and verifying them at Companies House",
      ]
    : [
        "بائع Amazon أو Shopify يحتاج كياناً بريطانياً للمدفوعات أو الفواتير",
        "مستقل أو وكالة تبيع لعملاء دوليين وتحتاج شركة للعقود الرسمية",
        "مؤسّس عربي يريد دعماً بالعربية أثناء التقديم",
        "من يقارن الوكلاء ويريد وكيلاً يمكن التحقق منه على Companies House",
      ];

  const docBullets = isEn
    ? [
        "Valid passport (or accepted ID) for each person who must be verified",
        "Recent proof of personal address",
        "Available English company name",
        "Activity description and SIC codes",
        "UK registered office (included in packages)",
      ]
    : [
        "جواز سفر ساري أو هوية مقبولة لكل شخص مطلوب التحقق منه",
        "إثبات عنوان شخصي حديث",
        "اسم شركة بالإنجليزية متاحاً لدى Companies House",
        "وصف النشاط ورموز SIC",
        "عنوان مسجّل في المملكة المتحدة (متوفر ضمن الباقات)",
      ];

  return (
    <>
      <header className="ukf-hero">
        <div className="ukf-container ukf-hero-grid">
          <div className="ukf-hero-copy">
            <p className="ukf-kicker">
              {isEn
                ? "UK formation · Companies House · ACSP agent"
                : "تأسيس في بريطانيا · Companies House · وكيل ACSP"}
            </p>
            <h1 className="ukf-h1">
              {isEn ? (
                "UK Ltd registration without the hassle of travel"
              ) : (
                <>
                  تسجيل شركة Ltd
                  <br />
                  {" "}
                  دون عناء السفر
                </>
              )}
            </h1>
            <p className="ukf-lead">
              {isEn
                ? "Form your UK Limited company at Companies House without the hassle of travel. With Eteform.com Ltd — a registered ACSP — we review the name and SIC codes, complete identity checks, and file IN01. Arabic follow-up until your documents arrive after the register accepts the file."
                : "أسّس شركتك البريطانية لدى Companies House دون عناء السفر. مع Eteform.com Ltd — وكيل ACSP مسجّل — نراجع الاسم ورموز النشاط (SIC)، نكمل تحقق الهوية، ثم نقدّم نموذج IN01. نتابعك بالعربية حتى تصلك مستندات التأسيس بعد قبول السجل."}
            </p>
            <p className="ukf-price-line">
              {isEn
                ? "Starter package fees from £450. Added at payment, not inside the package fee: the official Companies House electronic incorporation fee of £100 per order, and identity verification (one director with a chip passport included in the package; £30 per additional person, £120 without a chip) for each person who must be verified."
                : "أتعاب باقة البداية من £450. يُضاف عند الدفع وليس داخل أتعاب الباقة: رسم التأسيس الإلكتروني لدى Companies House وهو £100 لكل طلب، وتحقق الهوية (تحقق مدير واحد بجواز ذي شريحة مشمول في الباقة؛ £30 لكل شخص إضافي، و£120 للجواز بلا شريحة) لكل شخص مطلوب التحقق منه."}
            </p>
            <div className="ukf-hero-actions">
              <Link href={L("/order")} className="btn btn-gold">
                {isEn ? "Start your UK Ltd order" : "ابدأ طلب التأسيس"}
              </Link>
              <Link href={L("/packages")} className="btn btn-outline-gold">
                {isEn ? "Compare packages and fees" : "قارن الباقات والأسعار"}
              </Link>
              <a
                href={whatsappHref(
                  isEn
                    ? "Hello — I want UK Ltd registration: packages, timeline, and documents."
                    : "مرحباً — أريد تسجيل شركة Ltd: الباقات والمدة والمستندات.",
                  locale,
                  "/uk-company-formation",
                )}
                className="btn btn-outline-gold"
                target="_blank"
                rel="noreferrer"
              >
                {isEn ? "Ask on WhatsApp" : "اسأل عبر واتساب"}
              </a>
            </div>
          </div>
          <div className="ukf-hero-media">
            <Image
              src={heroSrc}
              alt={alt.hero}
              width={1600}
              height={1200}
              className="ukf-img"
              sizes="(max-width: 1023px) 100vw, 420px"
              priority
              fetchPriority="high"
            />
          </div>
        </div>
      </header>

      <div className="ukf-body">
        <div className="ukf-container">
          <div className="ukf-trust ukf-section" style={{ marginTop: 0 }}>
            {trustItems.map((item) => (
              <div key={item.label}>
                <strong>{item.label}</strong>
                <span>{item.detail}</span>
              </div>
            ))}
          </div>

          <section className="ukf-section" aria-labelledby="ukf-what-happens">
            <div className="ukf-two-col">
              <div>
                <h2 id="ukf-what-happens" className="ukf-section-title">
                  {isEn
                    ? "What happens when you form a UK company?"
                    : "ماذا يحدث عند تسجيل شركة Ltd؟"}
                </h2>
                <p className="ukf-section-lead">
                  {isEn
                    ? "Companies House is the UK company register. When your file is complete, compliant and accepted, it issues a company number (CRN) and an incorporation certificate. You receive a legal entity that can contract and invoice under a UK name. Formation is not a visa or residency."
                    : "Companies House هو السجل التجاري البريطاني. عند اكتمال الملف ومطابقته للقواعد وقبوله، يصدر رقم الشركة (CRN) وشهادة التأسيس. تحصل على كيان قانوني يتعاقد ويُصدر فواتير باسم بريطاني. التأسيس ليس تأشيرة ولا إقامة."}
                </p>
                <p className="ukf-section-lead">
                  {isEn
                    ? "Eteform.com Ltd (company no. 09613257) is a registered ACSP. We prepare the formation file with you, run identity checks, and submit IN01 to Companies House."
                    : "Eteform.com Ltd (رقم الشركة 09613257) وكيل ACSP مسجّل. نعدّ ملف التأسيس معك، نجري تحقق الهوية، ونقدّم IN01 إلى Companies House."}
                </p>
                <p className="ukf-section-lead">
                  {isEn
                    ? "We file after your details, payment and identity checks are complete. When the certificate is issued depends on Companies House processing, and it may take longer if more information is requested."
                    : "نقدّم الطلب بعد اكتمال البيانات والدفع والتحقق من الهوية. يعتمد موعد صدور الشهادة على معالجة Companies House، وقد يتأخر إذا طُلبت معلومات إضافية."}
                </p>
              </div>
              <div className="ukf-section-img-wrap">
                <Image
                  src={whatHappensSrc}
                  alt={alt.pathStill}
                  width={1920}
                  height={1080}
                  className="ukf-img"
                  sizes="(max-width: 767px) 100vw, 480px"
                />
              </div>
            </div>
          </section>

          <section className="ukf-section" aria-labelledby="ukf-includes-excludes">
            <h2 id="ukf-includes-excludes" className="ukf-section-title">
              {isEn
                ? "What the package fee covers — and what is added"
                : "ماذا يدخل في أتعاب الباقة — وما يُضاف"}
            </h2>
            <div className="ukf-twin-cards" style={{ marginTop: "1rem" }}>
              <div className="ukf-card">
                <h3>
                  {isEn
                    ? "Included in the package fee"
                    : "يدخل في أتعاب الباقة"}
                </h3>
                <ul className="ukf-check-list">
                  {packageIncludes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="ukf-card">
                <h3>
                  {isEn
                    ? "Added at payment (not in the package fee)"
                    : "يُضاف عند الدفع (ليس داخل أتعاب الباقة)"}
                </h3>
                <ul className="ukf-check-list">
                  {paidSeparately.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="ukf-card" style={{ marginTop: "1rem" }}>
              <h3>
                {isEn
                  ? "Not included on the Starter path"
                  : "ما لا يشمله مسار باقة البداية"}
              </h3>
              <ul className="ukf-check-list">
                {excludes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </section>

          <section className="ukf-section" aria-labelledby="ukf-cost">
            <h2 id="ukf-cost" className="ukf-section-title">
                  {isEn
                    ? "How much does UK Ltd formation cost?"
                    : "كم تكلفة تسجيل شركة Ltd؟"}
            </h2>
            <div className="ukf-cost-box" style={{ marginTop: "1rem" }}>
              <p className="ukf-section-lead" style={{ marginTop: 0 }}>
                {isEn
                  ? "Starter package fees from £450 cover the formation service and what the package includes above. Added at payment: the official Companies House electronic incorporation fee of £100 per order, and identity verification (one director with a chip passport included in the package; £30 per additional person, £120 without a chip) for each person who must be verified (once per person even if they hold more than one role)."
                  : "أتعاب باقة البداية من £450 تغطي خدمة التأسيس وما يدخل في الباقة أعلاه. يُضاف عند الدفع رسم التأسيس الإلكتروني لدى Companies House وهو £100 لكل طلب وفق جدول الرسوم الرسمي، وتحقق الهوية (تحقق مدير واحد بجواز ذي شريحة مشمول في الباقة؛ £30 لكل شخص إضافي، و£120 للجواز بلا شريحة) لكل شخص مطلوب التحقق منه (مرة واحدة للشخص حتى لو جمع أكثر من صفة)."}
              </p>
              <div className="ukf-inline-links">
                <Link href={L("/packages")}>
                  {isEn ? "Compare packages and fees" : "قارن الباقات والأسعار"}
                </Link>
                <Link href={L("/uk-company-formation-cost")}>
                  {isEn ? "Year-one cost" : "تكلفة السنة الأولى"}
                </Link>
                <a
                  href="https://www.gov.uk/government/publications/companies-house-fees/companies-house-fees"
                  target="_blank"
                  rel="noreferrer"
                >
                  {isEn ? "Official Companies House fees" : "جدول رسوم Companies House"}
                </a>
                <Link href={L("/order")}>
                  {isEn ? "Start your UK Ltd order" : "ابدأ طلب التأسيس"}
                </Link>
              </div>
            </div>
          </section>

          <section className="ukf-section ukf-narrow" aria-labelledby="ukf-who">
            <h2 id="ukf-who" className="ukf-section-title">
              {isEn ? "Who UK Ltd registration is for" : "من يناسبه تسجيل شركة Ltd؟"}
            </h2>
            <ul className="ukf-check-list">
              {whoFor.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="ukf-section-lead" style={{ marginTop: "1rem" }}>
              {isEn ? (
                <>
                  Forming from Egypt or Saudi Arabia? See{" "}
                  <Link href={L("/egypt")} className="link-gold underline">
                    UK formation from Egypt
                  </Link>{" "}
                  and{" "}
                  <Link href={L("/saudi")} className="link-gold underline">
                    UK formation from Saudi
                  </Link>
                  , then compare packages when you are ready to order.
                </>
              ) : (
                <>
                  تؤسّس من مصر أو السعودية؟ راجع{" "}
                  <Link href={L("/egypt")} className="link-gold underline">
                    تأسيس شركة من مصر
                  </Link>{" "}
                  و{" "}
                  <Link href={L("/saudi")} className="link-gold underline">
                    تأسيس شركة من السعودية
                  </Link>
                  ، ثم قارن الباقات عندما تكون جاهزاً للطلب.
                </>
              )}
            </p>
          </section>

          <section className="ukf-section" aria-labelledby="ukf-docs-acsp">
            <h2 id="ukf-docs-acsp" className="ukf-section-title">
              {isEn ? "Documents and ACSP identity checks" : "المستندات وتحقق الهوية عبر ACSP"}
            </h2>
            <div className="ukf-two-col" style={{ marginTop: "1rem" }}>
              <div>
                <h3 className="ukf-section-title" style={{ fontSize: "1.05rem" }}>
                  {isEn ? "Documents we usually need" : "المستندات المعتادة"}
                </h3>
                <ul className="ukf-check-list">
                  {docBullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="ukf-section-img-wrap ukf-section-img-wrap--short" style={{ marginTop: "1rem" }}>
                  <Image
                    src={documentsSrc}
                    alt={alt.documents}
                    width={1600}
                    height={1000}
                    className="ukf-img"
                    sizes="(max-width: 767px) 100vw, 480px"
                  />
                </div>
              </div>
              <div>
                <h3 className="ukf-section-title" style={{ fontSize: "1.05rem" }}>
                  {isEn ? "ACSP and Personal Code" : "ACSP ورمز Personal Code"}
                </h3>
                <p className="ukf-section-lead">
                  {isEn
                    ? "Companies House requires identity verification for directors and people with significant control before accepting a file. Eteform.com Ltd is a registered ACSP: we complete those checks, issue a Personal Code where it applies, then attach verification to your formation file."
                    : "Companies House يشترط تحقق هوية المديرين وأصحاب السيطرة الجوهرية قبل قبول الملف. Eteform.com Ltd وكيل ACSP مسجّل: نكمل هذا التحقق، ونُصدر رمز Personal Code حيث ينطبق، ثم نربطه بملف التأسيس."}
                </p>
                <div className="ukf-inline-links">
                  <Link href={L("/acsp")}>
                    {isEn ? "What is an ACSP?" : "ما هو ACSP؟"}
                  </Link>
                  <Link href={L("/verify-identity")}>
                    {isEn ? "Verify identity" : "تحقق الهوية"}
                  </Link>
                </div>
              </div>
            </div>
          </section>

          <section className="ukf-section" aria-labelledby="ukf-guides-heading">
            <h2 id="ukf-guides-heading" className="ukf-section-title">
              {isEn ? "Pages that help you decide" : "صفحات تساعدك على القرار"}
            </h2>
            <p className="ukf-section-lead">
              {isEn
                ? "Each page answers one question: first-year cost, documents, banking after formation, or filing from outside the UK."
                : "كل صفحة تجيب سؤالاً واحداً: تكلفة السنة الأولى، المستندات، الحساب بعد التأسيس، أو التقديم وأنت خارج بريطانيا."}
            </p>
            <div className="ukf-guides">
              {supportLinks.map((item) => (
                <Link key={item.href} href={L(item.href)} className="ukf-guide-link">
                  {item.label}
                </Link>
              ))}
            </div>
          </section>

          <section className="ukf-section" aria-labelledby="ukf-faq-heading">
            <h2 id="ukf-faq-heading" className="ukf-section-title">
              {isEn ? "UK Ltd registration FAQs" : "أسئلة شائعة عن تسجيل شركة Ltd"}
            </h2>
            <div className="ukf-faq-list" style={{ marginTop: "1rem" }}>
              {faqs.map((faq, index) => (
                <details
                  key={faq.id}
                  className="ukf-faq-item"
                  open={index === 0}
                >
                  <summary>{faq.question}</summary>
                  <div className="ukf-faq-body">
                    {linkifyInternalPaths(faq.answer, locale)}
                  </div>
                </details>
              ))}
            </div>
          </section>

          <section className="ukf-final-cta ukf-section" aria-labelledby="ukf-final-cta">
            <h2 id="ukf-final-cta">
              {isEn ? "Ready to start your formation file?" : "هل أنت جاهز لتقديم ملف التأسيس؟"}
            </h2>
            <div className="ukf-final-actions">
              <Link href={L("/order")} className="btn btn-gold">
                {isEn ? "Start your UK Ltd order" : "ابدأ طلب التأسيس"}
              </Link>
              <Link href={L("/packages")} className="btn btn-outline-gold">
                {isEn ? "Compare packages and fees" : "قارن الباقات والأسعار"}
              </Link>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
