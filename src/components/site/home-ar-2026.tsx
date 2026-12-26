// HOME-AR-001 (11 Dec 2026): Arabic home page body with the owner's text (verbatim, in his order) and 5 illustrations.
// The previous Arabic home body in src/app/(marketing)/page.tsx is kept in the codebase; it is no longer rendered for Arabic.
import Image from "next/image";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { CompanyNameSearch } from "@/components/marketing/company-name-search";
import { LimitedPartnerLink } from "@/components/marketing/business-banking/actions";
import { whatsappHref } from "@/lib/site";
import { HomeArHeroSlider } from "@/components/site/home-ar-slider";
import {
  homeAr2026 as c,
  type HomeAr2026Block,
  type HomeAr2026Card,
  type HomeAr2026Cta,
  type HomeAr2026Section,
} from "@/lib/home-ar-2026-content";

type Img = { src: string; alt: string; width: number; height: number };

/** Illustrations (not photos of ETEFORM staff or customers). */
const IMG: Record<string, Img> = {
  hero: {
    src: "/generated/home-ar/home-ar-hero-global.webp",
    alt: "رسم توضيحي لكرة أرضية مضيئة تربط بين القارات، تحيط بها صور رمزية لرواد أعمال من خلفيات مختلفة، مع معالم لندن في الخلفية",
    width: 1600,
    height: 819,
  },
  "business-banking": {
    src: "/generated/home-ar/home-ar-business-banking.webp",
    alt: "رسم توضيحي لبطاقة دفع وحاسوب محمول يعرض خريطة العالم ومسارات المدفوعات الدولية، مع هاتف ذكي وعملات ومعالم لندن",
    width: 1600,
    height: 900,
  },
  "identity-verification": {
    src: "/generated/home-ar/home-ar-identity-verification.webp",
    alt: "رسم توضيحي لدرع حماية وجواز سفر وبطاقة هوية وحاسوب يعرض علامة التحقق من الهوية، مع ميزان العدالة ومعالم لندن",
    width: 1600,
    height: 819,
  },
  "why-eteform": {
    src: "/generated/home-ar/home-ar-why-eteform.webp",
    alt: "رسم توضيحي لمجموعة من رواد الأعمال يتناقشون حول حاسوب محمول في مكتب يطل على معالم لندن",
    width: 1600,
    height: 819,
  },
  "london-address": {
    src: "/generated/home-ar/home-ar-london-address.webp",
    alt: "رسم توضيحي لمكتب أعمال أنيق في لندن يطل على مبنى البرلمان وساعة بيغ بن",
    width: 1600,
    height: 900,
  },
};

/** Wrap £ amounts in an LTR bidi isolate (same approach as the existing home page). Text unchanged. */
function gbp(text: string): ReactNode {
  const parts = text.split(/(£\d[\d,]*(?:\.\d+)?)/);
  if (parts.length === 1) return text;
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <bdi key={i} dir="ltr">
        {part}
      </bdi>
    ) : (
      part
    ),
  );
}

function CtaLink({ cta, primary = false }: { cta: HomeAr2026Cta; primary?: boolean }) {
  const cls = primary ? "btn btn-gold hm26-btn" : "btn btn-outline-gold hm26-btn";
  let link: ReactNode;
  if (cta.partner === "whatsapp") {
    // Same WhatsApp link the previous home hero used (whatsappHref(undefined, locale, "/")). Link only.
    link = (
      <a href={whatsappHref(undefined, "ar", "/")} className={cls} target="_blank" rel="noopener noreferrer">
        {cta.label}
      </a>
    );
  } else if (cta.partner === "limited") {
    link = <LimitedPartnerLink label={cta.label} className={cls} />;
  } else if (cta.external) {
    link = (
      <a href={cta.href} className={cls} target="_blank" rel="noopener noreferrer">
        {cta.label}
      </a>
    );
  } else {
    link = (
      <Link href={cta.href ?? "/"} className={cls}>
        {cta.label}
      </Link>
    );
  }
  return (
    <span className="hm26-cta">
      {link}
      {cta.domain ? (
        <a
          href={cta.domain.href}
          className="hm26-domain"
          target="_blank"
          rel="noopener noreferrer"
          dir="ltr"
        >
          {cta.domain.label}
        </a>
      ) : null}
    </span>
  );
}

function CtaRow({ items, firstPrimary = true }: { items: HomeAr2026Cta[]; firstPrimary?: boolean }) {
  return (
    <div className="hm26-ctas">
      {items.map((cta, i) => (
        <CtaLink key={cta.label} cta={cta} primary={firstPrimary && i === 0} />
      ))}
    </div>
  );
}

function TrustChips({ text }: { text: string }) {
  // Splits the trust line on the bullet so each item wraps as a whole chip; the full line stays in the DOM in the same order ("A • B • C").
  const parts = text.split("•").map((x) => x.trim()).filter(Boolean);
  return (
    <p className="hm26-trust">
      {parts.map((p, i) => (
        <Fragment key={p}>
          {i > 0 ? (
            <>
              {" "}
              <span className="hm26-sep" aria-hidden="true">
                •
              </span>{" "}
            </>
          ) : null}
          <span className="hm26-chip">{p}</span>
        </Fragment>
      ))}
    </p>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="hm26-list">
      {items.map((t) => (
        <li key={t}>{gbp(t)}</li>
      ))}
    </ul>
  );
}

function Card({ card }: { card: HomeAr2026Card }) {
  return (
    <article className="hm26-card">
      <h3>
        {card.href ? <Link href={card.href}>{card.title}</Link> : card.title}
      </h3>
      {card.en ? (
        <p className="hm26-card-en" dir="ltr">
          {card.en}
        </p>
      ) : null}
      {card.body.map((b) => (
        <p key={b}>{gbp(b)}</p>
      ))}
      {card.ctas?.length ? (
        <div className="hm26-card-ctas">
          {card.ctas.map((cta) => (
            <CtaLink key={cta.label} cta={cta} />
          ))}
        </div>
      ) : null}
    </article>
  );
}

function Block({ block }: { block: HomeAr2026Block }) {
  switch (block.kind) {
    case "p":
      return <p className={block.note ? "hm26-p hm26-note" : "hm26-p"}>{gbp(block.text)}</p>;
    case "list":
      return <List items={block.items} />;
    case "cards":
      return (
        <div className={"hm26-cards" + (block.items.length >= 6 ? " hm26-cards--3" : "")}>
          {block.items.map((card) => (
            <Card key={card.title} card={card} />
          ))}
        </div>
      );
    case "ctas":
      return <CtaRow items={block.items} />;
  }
}

function Figure({ img, priority = false }: { img: Img; priority?: boolean }) {
  return (
    <figure className="hm26-figure">
      <Image
        src={img.src}
        alt={img.alt}
        width={img.width}
        height={img.height}
        {...(priority ? { priority: true } : { loading: "lazy" as const })}
        sizes="(max-width: 960px) 100vw, 600px"
        className="hm26-img"
      />
    </figure>
  );
}

function SectionHead({ title, en, id }: { title: string; en?: string; id: string }) {
  return (
    <header className="hm26-head">
      <h2 id={id + "-heading"}>{title}</h2>
      {en ? (
        <p className="hm26-en" dir="ltr">
          {en}
        </p>
      ) : null}
    </header>
  );
}

function GenericSection({ s, muted }: { s: HomeAr2026Section; muted: boolean }) {
  const img = IMG[s.id];
  let lead = 0;
  if (img) while (lead < s.blocks.length && s.blocks[lead].kind === "p") lead++;
  const head = s.blocks.slice(0, lead);
  const rest = s.blocks.slice(lead);
  return (
    <section
      id={s.id}
      className={"hm26-section" + (muted ? " hm26-section--muted" : "")}
      aria-labelledby={s.id + "-heading"}
    >
      <div className="hm26-inner">
        {img ? (
          <div className="hm26-split">
            <div>
              <SectionHead title={s.title} en={s.en} id={s.id} />
              {head.map((b, i) => (
                <Block key={i} block={b} />
              ))}
            </div>
            <Figure img={img} />
          </div>
        ) : (
          <SectionHead title={s.title} en={s.en} id={s.id} />
        )}
        {rest.map((b, i) => (
          <Block key={i} block={b} />
        ))}
      </div>
    </section>
  );
}

export function HomeAr2026Page() {
  const h = c.hero;
  const s = c.search;
  const p = c.packages;
  const sec = (id: string) => c.sections.find((x) => x.id === id);
  const order = c.sections.map((x) => x.id);
  // Owner order: hero, name-check, trust, packages, then the remaining sections in his order, FAQ, closing.
  const afterPackages = order.slice(1);
  const trust = sec("trust");

  return (
    <main className="hm26" dir="rtl" lang="ar">
      {/* v3: 5-slide hero slider (owner text, slide 1 holds the page H1). The original hero text stays right below. */}
      <HomeArHeroSlider waHref={whatsappHref(undefined, "ar", "/")} />

      <section id="intro" className="hm26-hero" aria-labelledby="intro-heading">
        <div className="hm26-hero-inner">
          <div className="hm26-hero-text">
            <p className="hm26-brand">{h.brand}</p>
            <TrustChips text={h.overline} />
            <h2 id="intro-heading" className="hm26-title">
              {h.title}
            </h2>
            <p className="hm26-tagline">{h.tagline}</p>
            {h.paras.map((t) => (
              <p key={t} className="hm26-p">
                {t}
              </p>
            ))}
            <CtaRow
              items={[
                { label: "افتح صفحة التأسيس", href: "/uk-company-formation" },
                { label: "قارن الباقات", href: "/packages" },
              ]}
            />
          </div>
          <Figure img={IMG.hero} />
        </div>
      </section>

      <section id="name-check" className="hm26-section hm26-search" aria-labelledby="name-check-heading">
        <div className="hm26-inner hm26-search-inner">
          <SectionHead title={s.title} en={s.en} id="name-check" />
          {s.paras.map((t) => (
            <p key={t} className="hm26-p">
              {t}
            </p>
          ))}
          <p className="hm26-example" dir="rtl">
            {s.example}
          </p>
          {/* The existing, working Companies House name search (same component as the previous home hero). */}
          <div className="hm26-search-box">
            <CompanyNameSearch variant="hero" ctaLabel={s.ctaLabel} />
          </div>
          <p className="hm26-p hm26-trustline">{s.trust}</p>
          <p className="hm26-p hm26-note">{s.note}</p>
        </div>
      </section>

      {trust ? <GenericSection s={trust} muted /> : null}

      <section id="services" className="hm26-section" aria-labelledby="services-heading">
        <div className="hm26-inner">
          <SectionHead title="اختر الخدمة حسب حاجتك" en="Services" id="services" />
          <p className="hm26-p">كل صفحة أدناه تملك عملاً واحداً. افتح الصفحة لترى المستندات والخطوات والسعر.</p>
          <div className="hm26-packages">
            {[
              {
                title: "تأسيس شركة في بريطانيا",
                href: "/uk-company-formation",
                body: ["هذه صفحة تسجيل شركة جديدة لدى Companies House: المتطلبات والمستندات والمدة."],
              },
              {
                title: "باقات التأسيس",
                href: "/packages",
                body: ["باقة Essential بـ £450 وباقة Complete بـ £850. هذه أتعاب الخدمة. رسوم Companies House البالغة £100 منفصلة."],
              },
              {
                title: "التحقق من الهوية لدى Companies House",
                href: "/identity-verification",
                body: ["لفحص هوية المدير أو الشخص ذي السيطرة الجوهرية. الخدمة القياسية £30 والمستعجلة £60 للشخص."],
              },
              {
                title: "خدمة العنوان المسجّل",
                href: "/service/registered-office",
                body: ["الشركة تحتاج عنواناً مسجّلاً في بريطانيا. هذه صفحة عنوان لندن، وهي منفصلة عن صفحة التسجيل."],
              },
              {
                title: "تسجيل علامة تجارية في بريطانيا",
                href: "/uk-trademark-application",
                body: ["لتجهيز العلامة وتقديمها لدى UKIPO. فحص اسم الشركة ليس بحثاً في العلامات."],
              },
              {
                title: "أبوستيل وتوثيق المستندات",
                href: "/document-legalisation",
                body: ["عندما يحتاج مستند بريطاني إلى أبوستيل أو توثيق لاستخدامه خارج بريطانيا."],
              },
              {
                title: "ترجمة معتمدة للاستخدام البريطاني",
                href: "/certified-translation",
                body: ["لترجمة مستند رسمي أو مستند شركة ترجمة معتمدة تُستخدم لدى UKVI أو جامعة أو سفارة."],
              },
              {
                title: "إعداد الأعمال وتأشيرات العمل",
                href: "/uk-business-immigration",
                body: ["لدعم Expansion Worker وSkilled Worker. تسجيل الشركة لا يمنح تأشيرة."],
              },
            ].map((card) => (
              <Card
                key={card.href}
                card={{ title: card.title, href: card.href, body: card.body }}
              />
            ))}
          </div>
        </div>
      </section>

      <section id="who" className="hm26-section hm26-section--muted" aria-labelledby="who-heading">
        <div className="hm26-inner">
          <SectionHead title="لمن هذه الخدمات" id="who" />
          <p className="hm26-p">الخدمات للمؤسسين والمالكين المقيمين خارج بريطانيا، ولمن لديه شركة بريطانية قائمة ويحتاج إيداعاً أو عنواناً لاحقاً.</p>
          <List
            items={[
              "لا يشترط أن يقيم المدير في المملكة المتحدة. المصدر: صفحة GOV.UK لواجبات المديرين، روجعت في 25 ديسمبر 2026.",
              "الشركة تحتاج عنواناً مسجّلاً داخل المملكة المتحدة.",
              "يلزم مدير واحد على الأقل، ومساهم واحد على الأقل في الشركة المحدودة بالأسهم. ويجوز أن يكون الشخص نفسه في الدورين.",
              "على المديرين حفظ السجلات، وتقديم بيان التأكيد، وتقديم الحسابات والإقرارات الضريبية.",
              "الشركة المحدودة كيان منفصل عمن يملكها. ومسؤولية المالك عن ديون العمل تكون في حدود قيمة استثماره المالي.",
            ]}
          />
          <p className="hm26-p">
            المصدر:{" "}
            <a href="https://www.gov.uk/limited-company-formation">الشركات المحدودة في GOV.UK</a>
            {" "}و{" "}
            <a href="https://www.gov.uk/limited-company-formation/directors-and-their-duties">واجبات المديرين</a>
            ، روجعت في 25 ديسمبر 2026.
          </p>
        </div>
      </section>

      <section id="fees" className="hm26-section" aria-labelledby="fees-heading">
        <div className="hm26-inner">
          <SectionHead title="الرسوم، كل بند على حدة" id="fees" />
          <p className="hm26-p">سعر الباقة أتعاب خدمة ETEFORM. ورسوم Companies House رسوم حكومية. والتحقق من الهوية يُحسب لكل شخص.</p>
          <List
            items={[
              "باقة Essential: £450 أتعاب خدمة.",
              "باقة Complete: £850 أتعاب خدمة.",
              "تسجيل الشركة إلكترونياً لدى Companies House: £100. وتقول GOV.UK إن الشركة تُسجَّل عادة خلال 24 ساعة.",
              "التسجيل بالبريد: £124، وتقول GOV.UK إنه يستغرق 8 إلى 10 أيام.",
              "التحقق من الهوية: £30 للشخص في الخدمة القياسية، أو £60 للشخص في الخدمة المستعجلة.",
            ]}
          />
          <CtaRow
            items={[
              { label: "تفاصيل تكلفة التأسيس", href: "/uk-company-formation-cost" },
              { label: "قارن ما تشمله كل باقة", href: "/packages" },
            ]}
          />
        </div>
      </section>

      <section id="start" className="hm26-section hm26-section--muted" aria-labelledby="start-heading">
        <div className="hm26-inner">
          <SectionHead title="كيف تبدأ من هذه الصفحة" id="start" />
          <List
            items={[
              "افحص اسم الشركة المقترح في أداة البحث في هذه الصفحة. النتيجة إرشادية، وCompanies House تقرر الاسم عند تقديم الطلب.",
              "إذا كنت تحتاج شركة جديدة، افتح صفحة التأسيس واقرأ المتطلبات قبل الطلب.",
              "اختر Essential أو Complete من صفحة الباقات. وأضف التحقق من الهوية لكل شخص يحتاج الفحص.",
              "إذا كانت الشركة قائمة، تجاوز التأسيس وافتح صفحة العنوان أو فحص الهوية أو الإيداع الذي تحتاجه.",
            ]}
          />
        </div>
      </section>

      <section id="limits" className="hm26-section" aria-labelledby="limits-heading">
        <div className="hm26-inner">
          <SectionHead title="ما لا يمنحه تسجيل الشركة" id="limits" />
          <p className="hm26-p">تسجيل الشركة لدى Companies House ينشئ الشركة ويمنحها رقم شركة. وهو لا يمنح تأشيرة بريطانية ولا إقامة ولا حق العمل. وتأشيرة العمل، إن احتجتها، تعتمد على مسار التأشيرة. وصفحة إعداد الأعمال وتأشيرات العمل تشرح المسارات التي تدعمها ETEFORM.</p>
          <p className="hm26-p">بعد التسجيل قد تحتاج الشركة إلى دفع ضريبة الشركات على أرباحها، وإلى التسجيل في ضريبة القيمة المضافة إذا بلغت المتطلبات. وتشرح صفحات الضريبة ذلك.</p>
        </div>
      </section>

      <section id="faq" className="hm26-section hm26-section--muted" aria-labelledby="faq-heading">
        <div className="hm26-inner">
          <SectionHead title="أسئلة عن هذه الصفحة" id="faq" />
          {c.faq.items.slice(0, 8).map((item) => (
            <article key={item.q}>
              <h3>{item.q}</h3>
              <p className="hm26-p">{item.a}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="closing" className="hm26-section" aria-labelledby="closing-heading">
        <div className="hm26-inner">
          <div className="hm26-closing">
            <h2 id="closing-heading">اختر الخدمة، ثم افتح صفحتها</h2>
            <p className="hm26-p">إذا كنت تحتاج شركة جديدة فابدأ من صفحة التأسيس. وإذا كانت الشركة قائمة فاختر التحقق من الهوية أو العنوان أو الإيداع من هذه الصفحة.</p>
            <CtaRow
              items={[
                { label: "افتح صفحة التأسيس", href: "/uk-company-formation" },
                { label: "تواصل معنا", href: "/contact" },
              ]}
            />
            <ul className="hm26-contact">
              <li>
                <a href={"mailto:" + c.closing.email} dir="ltr">
                  {c.closing.email}
                </a>
              </li>
              <li>
                <a href={"tel:" + c.closing.phone.replace(/\s+/g, "")} dir="ltr">
                  {c.closing.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
