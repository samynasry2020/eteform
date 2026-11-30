import type { ContentSection } from "@/components/site/content-page";
import { getCountryGeoExtras } from "@/lib/country-geo-extras";
import { getCountryLocalDeep } from "@/lib/country-local-deep";
import { getPriorityCountryCopy } from "@/lib/country-priority-copy";
import { countriesEnBySlug } from "@/lib/countries-en";
import type { SiteLocale } from "@/lib/locale";

export type CountryPage = {
  slug: string;
  name: string;
  nameEn: string;
  title: string;
  titleEn: string;
  h1: string;
  h1En: string;
  category: string;
  categoryEn: string;
  price: string;
  priceEn: string;
  lead: string;
  leadEn: string;
  /** Arabic meta description when the visible lead should stay unchanged. */
  metaDescription?: string;
  /** English meta description when the visible lead should stay unchanged. */
  metaDescriptionEn?: string;
  sections: ContentSection[];
  sectionsEn: ContentSection[];
};

/** Keep «تأسيس شركة بريطانية» for the country query, but do not open the title with it. */
function leadWithCountry(label: string, countryName: string): string {
  const head = "تأسيس شركة بريطانية";
  const trimmed = label.trim().replace(/\s+/g, " ");
  if (!trimmed.startsWith(head)) return trimmed;
  let rest = trimmed.slice(head.length).trim();

  const leadingFrom = /^من\s+(.+)$/.exec(rest);
  if (leadingFrom) {
    const clause = leadingFrom[1].trim();
    const needles = [" عن ", " | ", " — ", " – ", ":"];
    let cut: { index: number; skip: number } | null = null;
    for (const needle of needles) {
      const index = clause.indexOf(needle);
      if (index < 0) continue;
      if (!cut || index < cut.index) {
        cut = { index, skip: needle === " عن " ? 1 : needle.length };
      }
    }
    if (!cut) return `من ${clause}: ${head}`;
    const place = clause.slice(0, cut.index).trim();
    const tail = clause.slice(cut.index + cut.skip).trim();
    if (!place) return `من ${countryName}: ${head}`;
    if (!tail) return `من ${place}: ${head}`;
    if (tail.startsWith("عن ")) return `من ${place}: ${head} ${tail}`;
    return `من ${place}: ${head} — ${tail}`;
  }

  const suffix = ` من ${countryName}`;
  if (rest.endsWith(suffix)) {
    rest = rest.slice(0, -suffix.length).trim();
    if (!rest) return `من ${countryName}: ${head}`;
    return `من ${countryName}: ${head} ${rest}`;
  }
  if (!rest) return `من ${countryName}: ${head}`;
  return `من ${countryName}: ${head} — ${rest}`;
}

function countryPage(
  slug: string,
  name: string,
  nameEn: string,
  extras: {
    why: string;
    whyEn: string;
    docs: string;
    docsEn: string;
    banking: string;
    bankingEn: string;
    tip: string;
    tipEn: string;
    keywords?: string;
    keywordsEn?: string;
    stripeNote?: string;
    stripeNoteEn?: string;
    localTax?: string;
    localTaxEn?: string;
    localCases?: string;
    localCasesEn?: string;
    costNote?: string;
    costNoteEn?: string;
    /** Optional SEO overrides (title/H1) for priority markets */
    title?: string;
    titleEn?: string;
    h1?: string;
    h1En?: string;
    lead?: string;
    leadEn?: string;
    metaDescription?: string;
    price?: string;
    priceEn?: string;
  },
): CountryPage {
  const priority = getPriorityCountryCopy(slug);
  if (priority) {
    return {
      slug,
      name,
      nameEn,
      title: leadWithCountry(
        priority.titleAr ??
          extras.title ??
          `من ${name}: شركة UK Ltd عن بُعد`,
        name,
      ),
      titleEn:
        priority.titleEn ??
        extras.titleEn ??
        `UK company from ${nameEn}`,
      h1: leadWithCountry(priority.h1Ar, name),
      h1En: priority.h1En,
      category: "الدول",
      categoryEn: "Countries",
      price: extras.price ?? "من £450 + £100",
      priceEn: extras.priceEn ?? "From £450 + £100",
      lead: priority.leadAr,
      metaDescription: priority.metaAr,
      metaDescriptionEn: priority.metaEn,
      leadEn: priority.leadEn,
      sections: priority.sectionsAr,
      sectionsEn: priority.sectionsEn,
    };
  }

  const geo = getCountryGeoExtras(slug);
  const deep = getCountryLocalDeep(slug);

  const sections: ContentSection[] = [
    {
      title: `لماذا يؤسّس روّاد ${name} شركة UK Limited؟`,
      body: extras.why,
    },
    {
      title: `المستندات التي عادةً نطلبها من مؤسسي ${name}`,
      body: extras.docs,
    },
  ];

  if (deep) {
    sections.push({
      title: deep.h2Ar,
      body: deep.bodyAr,
    });
  }

  if (geo) {
    sections.push(
      {
        title: `تحقق الهوية لجوازات وبطاقات ${name}`,
        body: geo.verificationAr,
      },
      {
        title: `الأبوستيل والتصديق لمستندات من ${name}`,
        body: geo.apostilleAr,
      },
      {
        title: `الترجمة المعتمدة عندما لا تكون المستندات بالإنجليزية`,
        body: geo.translationAr,
      },
    );
  }

  sections.push({
    title: `الحساب البنكي والمدفوعات بعد التأسيس من ${name}`,
    body: extras.banking,
  });

  if (extras.stripeNote) {
    sections.push({
      title: `Stripe وبوابات الدفع الدولية من ${name}`,
      body: extras.stripeNote,
    });
  }
  if (extras.localTax) {
    sections.push({
      title: `الضرائب والالتزامات المحلية — منظور ${name}`,
      body: extras.localTax,
    });
  }
  if (extras.localCases) {
    sections.push({
      title: `حالات استخدام شائعة لمؤسسي ${name}`,
      body: extras.localCases,
    });
  }
  if (extras.costNote) {
    sections.push({
      title: `تكلفة تأسيس UK Ltd من ${name} (بالجنيه الإسترليني)`,
      body: extras.costNote,
    });
  }

  sections.push(
    {
      title: `نصيحة عملية لمؤسسي ${name}`,
      body: extras.tip,
    },
    {
      title: `بعد التأسيس من ${name}`,
      body: `بعد الشهادة، راجع عادةً مواعيد Confirmation Statement والحسابات على [/after-formation](/after-formation) و[/annual-compliance](/annual-compliance). المسار العام لتسجيل شركة Ltd موضّح في [/uk-company-formation](/uk-company-formation) — هذه الصفحة تركّز على ملاحظات ${name}.`,
    },
  );

  const sectionsEn: ContentSection[] = [
    {
      title: `Why founders in ${nameEn} choose a UK Limited company`,
      body: extras.whyEn,
    },
    {
      title: `Documents usually needed from founders in ${nameEn}`,
      body: extras.docsEn,
    },
  ];

  if (deep) {
    sectionsEn.push({
      title: deep.h2En,
      body: deep.bodyEn,
    });
  }

  if (geo) {
    sectionsEn.push(
      {
        title: `Identity checks for passports and IDs from ${nameEn}`,
        body: geo.verificationEn,
      },
      {
        title: `Apostille and attestation for documents from ${nameEn}`,
        body: geo.apostilleEn,
      },
      {
        title: `Certified translation when documents are not in English`,
        body: geo.translationEn,
      },
    );
  }

  sectionsEn.push({
    title: `Banking and payments after formation from ${nameEn}`,
    body: extras.bankingEn,
  });

  if (extras.stripeNoteEn) {
    sectionsEn.push({
      title: `Stripe and gateways from ${nameEn}`,
      body: extras.stripeNoteEn,
    });
  }

  if (extras.localTaxEn) {
    sectionsEn.push({
      title: `Tax notes — ${nameEn} perspective`,
      body: extras.localTaxEn,
    });
  }
  if (extras.localCasesEn) {
    sectionsEn.push({
      title: `Common use cases from ${nameEn}`,
      body: extras.localCasesEn,
    });
  }
  if (extras.costNoteEn) {
    sectionsEn.push({
      title: `Formation cost notes from ${nameEn}`,
      body: extras.costNoteEn,
    });
  }

  sectionsEn.push(
    {
      title: `Practical tip for founders in ${nameEn}`,
      body: extras.tipEn,
    },
    {
      title: `After formation from ${nameEn}`,
      body: `After the certificate, usually review Confirmation Statement and accounts timing on [/after-formation](/after-formation) and [/annual-compliance](/annual-compliance). The general UK Ltd registration path is on [/uk-company-formation](/uk-company-formation) — this page focuses on notes for ${nameEn}.`,
    },
  );

  return {
    slug,
    name,
    nameEn,
    title:
      extras.title ?? `من ${name}: شركة UK Ltd عن بُعد`,
    titleEn:
      extras.titleEn ?? `UK company from ${nameEn}`,
    h1:
      extras.h1 ??
      `فتح شركة UK Ltd من ${name} عن بُعد`,
    h1En:
      extras.h1En ??
      `Open a UK Ltd from ${nameEn} remotely`,
    category: "الدول",
    categoryEn: "Countries",
    price: extras.price ?? "من £450 + £100",
    priceEn: extras.priceEn ?? "From £450 + £100",
    // Direct-answer lead for GEO (no keyword dump). Keywords stay in meta keywords via generateMetadata.
    lead:
      extras.lead ??
      `يمكنك تأسيس UK Ltd من ${name} عن بُعد عبر Eteform من £450 + رسوم Companies House £100، الشركة عادةً تُسجّل خلال 24 ساعة حسب GOV.UK، مع دعم عربي كامل. قارن الباقات أو ابدأ الطلب.`,
    metaDescription: extras.metaDescription,
    leadEn:
      extras.leadEn ??
      `You can form a UK Ltd from ${nameEn} remotely with Eteform from £450 plus a £100 Companies House fee, usually registered within 24 hours (per GOV.UK), with full Arabic support. Compare packages or start your order.`,
    sections,
    sectionsEn,
  };
}

export const countries: CountryPage[] = [
  countryPage("uae", "الإمارات", "the UAE", {
    title: "من الإمارات ودبي: شركة UK Ltd عن بُعد",
    titleEn: "UK company from Dubai and the UAE",
    h1: "من الإمارات: شركة UK Ltd",
    h1En: "UK company from Dubai and Abu Dhabi",
    lead: "شركة UK Ltd من الإمارات (دبي وأبوظبي) عن بُعد عبر Eteform (ACSP): من £450 + رسوم Companies House £100، الشركة عادةً تُسجّل خلال 24 ساعة حسب GOV.UK. قارن الباقات أو ابدأ الطلب.",
    leadEn:
      "Form a UK company from Dubai or Abu Dhabi remotely with Eteform (ACSP): from £450 + a separate £100 Companies House fee, usually registered within 24 hours (per GOV.UK) — a UK Ltd beside your Free Zone for a WorldFirst application, Stripe and Amazon, not a licence replacement.",
    keywords:
      "UK Ltd من دبي، شركة بريطانية من أبوظبي، Free Zone وUK Ltd، Stripe من دبي، مستندات DEWA، تحقق هوية من الإمارات",
    keywordsEn:
      "UK Ltd from Dubai, UK Ltd from UAE, Abu Dhabi UK Ltd docs, Free Zone plus UK Ltd, Stripe Dubai, UAE identity checks",
    why: "كثير من أصحاب الأعمال في دبي وأبوظبي والشارقة يمتلكون ترخيص Free Zone ويحتاجون كياناً بريطانياً منفصلاً لـ Amazon UK وShopify Payments وStripe والموردين الأوروبيين. UK Limited تكمل ولا تتعارض مع نشاطك الإماراتي — كيان للتجارة الدولية بسمعة Companies House ومسؤولية محدودة. المقيمون في الإمارات يختارون هذا المسار أيضاً للفواتير المهنية بالعملة الأجنبية والوصول إلى منصات إعلانات ومدفوعات لا تقبل كياناً محلياً فقط.",
    whyEn: "Many business owners in Dubai, Abu Dhabi and Sharjah hold a Free Zone licence and need a separate British entity for Amazon UK, Shopify Payments, Stripe and European suppliers. A UK Limited complements — and does not conflict with — your UAE activity: an international trading entity with Companies House credibility and limited liability.",
    docs: "جواز سفر ساري، إثبات عنوان محلي (فاتورة DEWA أو Ejari أو كشف بنكي للمقيمين)، وبيانات المديرين والمساهمين بالإنجليزية كما ستظهر على السجل. إن وُجد ترخيص Free Zone احتفظ بنسخة لاحقاً — لا تُطلب كشرط Companies House لكنها قد تدعم طلب WorldFirst وStripe. العملية من الإمارات من أسرع المسارات؛ التحقق من الهوية يتم عن بُعد عبر ACSP دون سفر إلى لندن.",
    docsEn: "A valid passport, local proof of address (DEWA bill, Ejari or a bank statement for residents), and director/shareholder details in English as they will appear on the register. Keep a Free Zone licence copy for later bank/platform checks if you have one. Formation from the UAE is among the fastest paths; identity checks are remote via ACSP.",
    banking: "بعد الشهادة، من باقة المؤسس نساعد في تجهيز وتقديم طلب WorldFirst. يحدد WorldFirst الأهلية والعملات والتفاصيل المتاحة بعد مراجعة KYC والمخاطر، وفتح الحساب غير مضمون. التفاصيل على /business-banking. للبوابات راجع مسار Stripe؛ ولبائعي أمازون صفحة Amazon Seller.",
    bankingEn: "After the certificate, the Founder package includes help preparing and submitting a WorldFirst application. WorldFirst independently decides eligibility, available currencies and approval after KYC and risk review. Details are on /business-banking.",
    stripeNote:
      "Stripe وShopify Payments يطلبان عادةً كياناً في دولة مدعومة وعنواناً مسجّلاً وموقعاً واضحاً. من دبي المسار الشائع: UK Ltd + عنوان لندن + حساب أعمال مؤهل ثم التقديم على Stripe. قرار WorldFirst وStripe مستقل عند استيفاء المتطلبات — جهّز وصفاً حقيقياً للمنتج/الخدمة وسياسة استرجاع. تجنّب VPN عند التقديم. دليل عملي: مسار Stripe.",
    localTax:
      "الإمارات لديها ضريبة شركات اتحادية على بعض الأنشطة وVAT، بينما UK Ltd قد تخضع لـ Corporation Tax في بريطانيا عند الاقتضاء. تشغيل Free Zone وUK Ltd معاً شائع، لكن المحاسبة والعقود يجب أن تبقى منفصلة. الإقامة الضريبية في الإمارات لا تلغي التزامات Companies House وHMRC للشركة البريطانية.",
    localCases:
      "حالات شائعة من الإمارات: بائعو Amazon UK/EU؛ متاجر Shopify تحتاج Stripe؛ مستشارو تقنية يفوترون عملاء UK؛ وكالات تسويق تحتاج حسابات إعلانات وبوابة دفع باسم الشركة. نضبط SIC والعنوان وصياغة النشاط بما يتوافق مع ما ستقوله لاحقاً للبنك والمنصة.",
    costNote:
      "أتعاب التأسيس من £450 + رسوم Companies House £100 منفصلة. راجع صفحة الباقات للأسعار وصفحة التأسيس لبدء الطلب.",
    tip: "UK Ltd ليست بديلاً عن ترخيصك في الإمارات، بل امتداداً للأسواق البريطانية والأوروبية. اختر باقة الخصوصية إن أردت عنوان لندن دون كشف عنوانك السكني على السجل العام. لتأسيس شركة في الشارقة راجع [باقات الشارقة](https://eteform.ae/ar/)، وللرخصة التجارية في دبي راجع [صفحة الرخصة](https://eteform.ae/ar/dubai-trade-licence/)، ولمسار الملف من مصر أو السعودية راجع [التأسيس من مصر والسعودية](https://eteform.ae/ar/uae-from-egypt-saudi/). تفاصيل باقات IFZA على [صفحة دبي](https://eteform.ae/ar/ifza/). للخطوات راجع [كيف تؤسس شركة بريطانية من الإمارات](/guide/kayf-tasis-sharika-britania-min-al-imarat).",
    tipEn: "A UK Ltd is not a substitute for your UAE licence — it extends you into British and European markets. Choose the privacy package if you want a London address without publishing your residential address on the public register. For a Sharjah company see [Sharjah packages](https://eteform.ae/), for a Dubai trade licence see the [Arabic licence page](https://eteform.ae/ar/dubai-trade-licence/), and for a file started from Egypt or Saudi Arabia see [that Arabic page](https://eteform.ae/ar/uae-from-egypt-saudi/). IFZA packages are on the [Dubai page](https://eteform.ae/ifza/).",
    stripeNoteEn:
      "Stripe and Shopify Payments usually need an entity in a supported country, a registered office and a clear website. From Dubai the common path is UK Ltd + London address + eligible business account, then Stripe. WorldFirst and Stripe decide independently when requirements are met — prepare a real product/service description and a refund policy. Avoid VPNs when applying. Practical path: /en/stripe-path.",
    localTaxEn:
      "The UAE has federal corporate tax on some activities and VAT, while a UK Ltd may face Corporation Tax in Britain where applicable. Running a Free Zone and a UK Ltd together is common, but accounting and contracts must stay separate. UAE tax residence does not cancel Companies House and HMRC duties for the British company.",
    localCasesEn:
      "Common UAE cases: Amazon UK/EU sellers; Shopify stores that need Stripe; tech consultants invoicing UK clients; marketing agencies that need ad accounts and a company-named gateway. We set SIC, the registered office and activity wording to match what you will later tell the bank and platform.",
    costNoteEn:
      "Formation fees from £450 + a separate £100 Companies House fee. See [/en/packages](/en/packages) for prices and [/en/uk-company-formation](/en/uk-company-formation) to start.",
  }),
  countryPage("saudi", "السعودية", "Saudi Arabia", {
    title: "شركة UK Ltd من السعودية عن بُعد",
    titleEn: "UK company from Saudi Arabia",
    h1: "فتح شركة UK Ltd من السعودية بدون سفر",
    h1En: "Open a UK Ltd from Saudi Arabia without travelling",
    price: "من £450 (تحقق مدير واحد مشمول) + £100",
    priceEn: "From £450 + £30 IDV per additional person (one director with a chip passport included; £120 without a chip) + £100",
    lead: "نعم. السعودي يؤسس شركة بريطانية بدون سفر، لأن التسجيل لدى Companies House يتم عبر الإنترنت. ETEFORM تجهّز الملف عن بُعد مع عنوان لندن في السنة الأولى ودعم عربي، من £450. ابدأ الطلب.",
    leadEn:
      "Yes. A Saudi resident can form a UK company without travelling, because Companies House registration is online. Eteform.com Ltd (Companies House 09613257) prepares the file remotely, with a London registered office in year one and Arabic support, from £450. Start your order.",
    keywords:
      "شركة UK Ltd من السعودية، تأسيس شركة UK من الرياض، شركة بريطانية من جدة، تأسيس Ltd للسعوديين، Stripe السعودية، وكيل ACSP السعودية، تسجيل شركة Ltd من السعودية",
    keywordsEn:
      "UK Ltd registration from Saudi Arabia, UK Ltd Riyadh, Jeddah UK company, Stripe Saudi, ACSP Saudi Arabia",
    why: "مؤسسو الرياض وجدة والدمام يحتاجون غالباً كياناً يمكن لعميل أوروبي أو منصة دفع أن يتحقق منه على Companies House — بينما يبقى السجل التجاري السعودي للنشاط المحلي. UK Ltd تفصل العقود الدولية والفواتير بالجنيه أو الدولار عن الفوترة المحلية، دون أن تحل محل الترخيص السعودي إن وُجد. من الطلبات المتكررة: متاجر إلكترونية تبيع خارج الخليج، استشارات تقنية تفوتر عملاء في أوروبا، وعلامات تبيع على Amazon UK مع حاجة لعنوان مسجّل بريطاني.",
    whyEn: "Founders in Riyadh, Jeddah and Dammam often need an entity a European client or payment platform can verify on Companies House — while a Saudi commercial registration stays for local activity. A UK Ltd separates international contracts and GBP/USD invoices from local billing without replacing a Saudi licence where one is required.",
    docs: "جواز سفر سعودي أو إقامة سارية، إثبات عنوان حديث من المملكة (فاتورة كهرباء/ماء أو كشف بنكي يظهر الاسم والعنوان)، واسم مقترح بالحروف اللاتينية مع وصف نشاط واضح لاختيار SIC. إن كان لديك سجل تجاري أو عقد إيجار محلي، احتفظ بنسخة؛ البنوك وبوابات الدفع قد تطلبها لاحقاً. لا يُشترط شريك بريطاني ولا حضور في لندن — التحقق عبر ACSP عن بُعد.",
    docsEn: "A Saudi passport or valid residency, recent Kingdom proof of address (utility bill or bank statement showing name and address), and a Latin-letter name with a clear activity description for SIC selection. Keep a local commercial registration or lease copy if you have one; banks and gateways may ask later. No UK partner or London visit is required — identity checks run remotely via ACSP.",
    banking: "بعد شهادة التأسيس، من باقة المؤسس نساعد في تجهيز وتقديم طلب WorldFirst بعد اكتمال إثبات العنوان السكني والجواز ومستندات الشركة. القرار والأهلية والعملات المتاحة لدى WorldFirst، وفتح الحساب غير مضمون. التفاصيل على /business-banking.",
    bankingEn: "After the certificate, Founder includes help preparing and submitting a WorldFirst application once residential proof, passport and company documents are complete. WorldFirst independently decides eligibility and approval. Details are on /business-banking.",
    stripeNote:
      "كثير من طلبات Stripe من السعودية تتعثر عندما يكون العنوان المسجّل أو وصف النشاط غير مطابق لما يظهر على الموقع. بعد CRN: ابنِ صفحة واضحة عن المنتج، استخدم عنوان لندن المسجّل في الملف، ثم قدّم ببيانات تطابق Companies House. القرار لـ Stripe عند استيفاء متطلباتها — لا نعد بموافقة. المسار التفصيلي على /stripe-path.",
    localTax:
      "الزكاة وضريبة القيمة المضافة في المملكة مسار محلي منفصل عن Corporation Tax وConfirmation Statement (CS01) للشركة البريطانية. إن كنت مقيماً ضريبياً في السعودية، قد تحتاج الإفصاح عن أرباح أو توزيعات مرتبطة بـ UK Ltd حسب وضعك — UK Ltd ليست إعفاءً تلقائياً. قبل تحويل أرباح كبيرة بين الكيانين، راجع محاسباً سعودياً ومحاسباً يلمّ بـ HMRC.",
    localCases:
      "أمثلة عملية من السعودية: علامة تجميل تبيع عبر Amazon UK وتحتاج كياناً للمدفوعات؛ استوديو تطبيقات يفوتر اشتراكات لعملاء خارج الخليج؛ مستشار أمن سيبراني يتعاقد بالدولار مع شركات أوروبية؛ متجر تجارة إلكترونية يجمع بين متجر محلي وشركة بريطانية للشراء من مورّدين بريطانيين. في كل حالة نضبط SIC والعنوان المسجّل أولاً، ثم مسار الحساب أو البوابة.",
    costNote:
      "أتعاب الخدمة من £450 بالجنيه + £30 تحقق هوية لكل شخص إضافي (تحقق مدير واحد بجواز ذي شريحة مشمول؛ £120 للجواز بلا شريحة) لكل شخص مطلوب + £100 Companies House كبند منفصل في الفاتورة. لا ندمج الرسم الحكومي داخل «سعر شامل» يخفي التكلفة. الجداول على [الباقات](/packages)؛ العرض التجاري على [الرئيسية](/)؛ خطوات التسجيل على [Companies House](/uk-company-formation).",
    tip: "التأسيس عن بُعد بالكامل. امتلاك UK Ltd لا يمنح تأشيرة أو إقامة بريطانية، ولا يضمن موافقة بنك أو Stripe — لكنه يمنحك CRN وكياناً قانونياً للعقود الدولية. للخطوات المفصلة راجع [كيف تؤسس شركة بريطانية من السعودية](/guide/kayf-tasis-sharika-britania-min-al-saudia).",
    tipEn: "Formation is fully remote. Owning a UK Ltd does not grant a UK visa or residency, and does not guarantee bank or Stripe approval — it gives you a CRN and a legal entity for international contracts. Practical steps: [how to form a UK company from Saudi Arabia](/en/guide/kayf-tasis-sharika-britania-min-al-saudia).",
    stripeNoteEn:
      "Many Stripe applications from Saudi Arabia stall when the registered office or activity description does not match the website. After the CRN: build a clear product page, use the London registered office on file, then apply with data that matches Companies House. Stripe decides when its requirements are met — we do not promise approval. Detail on /en/stripe-path.",
    localTaxEn:
      "Zakat and VAT in the Kingdom are a local track separate from UK Corporation Tax and the Confirmation Statement (CS01). If you are Saudi tax-resident, you may need to disclose profits or distributions linked to a UK Ltd depending on your position — a UK Ltd is not an automatic exemption. Before large transfers between entities, speak with a Saudi accountant and an adviser familiar with HMRC.",
    localCasesEn:
      "Practical Saudi cases: a beauty brand selling via Amazon UK that needs a payments entity; an app studio billing subscriptions outside the Gulf; a cybersecurity consultant contracting in USD with European firms; an ecommerce shop pairing a local store with a British company for UK suppliers. In each case we set SIC and the registered office first, then the bank or gateway path.",
    costNoteEn:
      "Service fees from £450 GBP + identity check (one director with a chip passport included in the package; £30 per additional person, £120 without a chip) required + £100 Companies House as a separate invoice line. We do not bury the government fee inside an “all-in” figure. Tables on [/en/packages](/en/packages); filing path on [/en/uk-company-formation](/en/uk-company-formation).",
  }),
  countryPage("egypt", "مصر", "Egypt", {
    title: "شركة UK Ltd من مصر عن بُعد",
    titleEn: "UK company from Egypt",
    h1: "فتح شركة UK Ltd من مصر بدون سفر",
    h1En: "Open a UK Ltd from Egypt without travelling",
    price: "من £450 (تحقق مدير واحد مشمول) + £100",
    priceEn: "From £450 + £30 IDV per additional person (one director with a chip passport included; £120 without a chip) + £100",
    lead: "من مصر تقدر تفتح شركة بريطانية بدون سفر: جواز وإثبات عنوان، ثم تقديم الملف أونلاين إلى Companies House. ETEFORM تكمل الخطوات بالعربية من £450. ابدأ الطلب.",
    metaDescription:
      "يمكنك تأسيس UK Ltd من مصر عن بُعد بجواز سفر وإثبات عنوان. من £450، والشركة عادةً تُسجّل خلال 24 ساعة حسب GOV.UK، مع دعم عربي. ابدأ طلبك أو راجع الباقات.",
    leadEn:
      "From Egypt you can form a UK company without travelling: a passport, proof of address, then an online Companies House filing. Eteform.com Ltd (Companies House 09613257) completes the steps in Arabic, from £450. Start your order.",
    keywords:
      "شركة UK Ltd من مصر، تأسيس شركة UK من مصر، شركة بريطانية للمصريين، تأسيس Ltd من القاهرة، شركة بريطانية لـ Stripe من مصر، وكيل ACSP مصر، تأسيس شركة في بريطانيا للمصريين",
    keywordsEn:
      "UK Ltd registration from Egypt, UK Ltd Cairo, British company for Egyptians, Stripe Egypt, ACSP Egypt",
    why: "المصريون يختارون UK Ltd حين يريدون فاتورة باسم شركة يثق بها عميل أوروبي أو منصة دفع — لا حين يريدون استبدال السجل التجاري المصري لكل نشاط محلي. الحالات الشائعة: مطوّر أو مصمم على Upwork يفوتر باليورو؛ متجر Shopify يحتاج مسار دفع لا يدعم مصر مباشرة؛ صانع محتوى يحتاج كياناً لرعايات دولية؛ وكالة صغيرة تتعاقد مع عملاء في الخليج وأوروبا. المسؤولية المحدودة وCRN العلني على Companies House يعطيان إطاراً أوضح من الحساب الشخصي وحده.",
    whyEn: "Egyptians choose a UK Ltd when they need invoices in a company name that a European client or payment platform can trust — not to replace an Egyptian commercial registration for every local activity. Common cases: freelancers invoicing in EUR, Shopify stores needing a payments path Egypt may not support directly, creators with international sponsorships, and small agencies contracting Gulf and European clients.",
    docs: "جواز سفر مصري ساري، إثبات عنوان واضح (فاتورة مرافق أو كشف بنكي باسمك)، وبيانات كل مدير ومساهم بالحروف اللاتينية. اقترح اسمين أو ثلاثة بالإنجليزية قبل الدفع حتى نفحص التوافر لدى Companies House. لا يُشترط مدير مقيم في بريطانيا ولا سفر إلى لندن. إن كان لديك بطاقة ضريبية أو سجل محلي، احتفظ به للبنوك لاحقاً — ليس شرطاً للتأسيس نفسه.",
    docsEn: "A valid Egyptian passport, clear proof of address (utility bill or bank statement in your name), and Latin-letter details for each director and shareholder. Suggest two or three English names before payment so we can check Companies House availability. No UK-resident director or London visit is required.",
    banking: "بعد الشهادة، من باقة المؤسس نساعد في تجهيز وتقديم طلب WorldFirst. القرار والأهلية والعملات المتاحة لدى WorldFirst بعد مراجعة KYC والمخاطر، ولا نضمن فتح الحساب. التفاصيل على /business-banking.",
    bankingEn: "After the certificate, Founder includes help preparing and submitting a WorldFirst application. WorldFirst independently decides eligibility, available currencies and approval after KYC and risk review. Details are on /business-banking.",
    stripeNote:
      "مصر خارج دعم Stripe المباشر في أغلب الحالات؛ لذلك يطلب المستقلون ومتاجر Shopify كياناً بريطانياً أولاً. التسلسل العملي: شهادة + عنوان لندن مسجّل → حساب باسم الشركة → موقع أو صفحة منتج واضحة → تقديم Stripe ببيانات تطابق السجل. نجهّز الكيان والملف؛ الموافقة قرار Stripe عند استيفاء المتطلبات. التفاصيل على /stripe-path.",
    localTax:
      "المقيم ضريبياً في مصر قد يكون ملزماً بالإفصاح عن دخل أجنبي أو أرباح شركات حسب وضعه والقواعد السارية — UK Ltd شخص قانوني منفصل وليست «درعاً» من الالتزام المحلي. Corporation Tax وCS01 مسار بريطاني؛ الضرائب المصرية مسار آخر. افصل الحسابات والعقود، واستشر محاسباً مصرياً قبل سحب توزيعات كبيرة.",
    localCases:
      "سيناريوهات نراها من مصر: مطوّر Full-stack يفوتر عميلاً في ألمانيا عبر UK Ltd؛ متجر دروبشيبينغ ينتقل من حساب شخصي إلى شركة قبل طلب Shopify Payments؛ وكالة تصميم تتعاقد بالدولار مع عملاء خليجيين؛ بائع Amazon UK يضبط SIC والعنوان قبل فتح المسار البنكي. لكل سيناريو نبدأ بالاسم والنشاط الحقيقي، لا بوعود البنك أو البوابة.",
    costNote:
      "من £450 أتعاب خدمة + £30 تحقق هوية لكل شخص إضافي (تحقق مدير واحد بجواز ذي شريحة مشمول؛ £120 للجواز بلا شريحة) لكل شخص مطلوب + £100 Companies House منفصلة. الأرقام بالجنيه على [الباقات](/packages). ابدأ الطلب من /order أو واتساب إن احتجت توضيحاً قبل الدفع.",
    tip: "إن أردت عنواناً مسجّلاً في لندن دون نشر عنوانك السكني على السجل، راجع ما تشمله كل باقة على /packages. راجع وضعك الضريبي في مصر مع محاسب محلي قبل أول تحويل أرباح. للشرح العملي راجع [كيف تؤسس شركة بريطانية من مصر](/guide/kayf-tasis-sharika-britania-min-misr).",
    tipEn: "If you want a London registered office without publishing your home address, compare what each package includes on /packages. Review your Egyptian tax position with a local accountant before the first profit transfer. Practical guide: [how to form a UK company from Egypt](/en/guide/kayf-tasis-sharika-britania-min-misr).",
    stripeNoteEn:
      "Egypt is outside direct Stripe support in most cases; freelancers and Shopify stores often form a UK Ltd first. Practical sequence: certificate + London registered office → business account in the company name → clear product page → Stripe application matching the register. We prepare the entity and file; approval is Stripe’s decision when requirements are met. Detail on /en/stripe-path.",
    localTaxEn:
      "An Egyptian tax resident may need to disclose foreign income or company profits depending on their position and current rules — a UK Ltd is a separate legal person, not a shield from local duties. Corporation Tax and CS01 are a British track; Egyptian tax is another. Keep books and contracts separate, and ask an Egyptian accountant before large distributions.",
    localCasesEn:
      "Egypt scenarios we see: a full-stack developer invoicing a German client via UK Ltd; a dropshipping store moving from a personal account to a company before Shopify Payments; a design agency contracting in USD with Gulf clients; an Amazon UK seller setting SIC and address before the banking path. For each, we start with a real name and activity — not bank or gateway promises.",
    costNoteEn:
      "From £450 service fees + identity check (one director with a chip passport included in the package; £30 per additional person, £120 without a chip) required + £100 Companies House separate. GBP figures on [/en/packages](/en/packages). Start from /en/order or WhatsApp if you need clarification before payment.",
  }),
  countryPage("qatar", "قطر", "Qatar", {
    title: "من قطر والدوحة: شركة UK Ltd عن بُعد",
    titleEn: "UK Ltd from Qatar — Doha notes for founders",
    h1: "فتح شركة UK Ltd من قطر — الدوحة عن بُعد",
    h1En: "Open a UK Ltd from Qatar — Doha, remotely",
    lead: "شركة UK Ltd من قطر (الدوحة) عن بُعد عبر Eteform: من £450 + رسوم Companies House £100، الشركة عادةً تُسجّل خلال 24 ساعة حسب GOV.UK، مع دعم عربي بجانب نشاطك القطري أو QFC.",
    leadEn:
      "Form a UK company from Doha remotely with Eteform: from £450 + a separate £100 Companies House fee, usually registered within 24 hours (per GOV.UK), with Arabic support beside your Qatari or QFC activity.",
    keywords: "تأسيس شركة UK من قطر 2026، الدوحة، Stripe، للقطريين والمقيمين",
    keywordsEn: "UK Ltd registration from Doha Qatar 2026, Stripe, Arabic support",
    why: "رجال الأعمال في الدوحة يبحثون عن كيان بريطاني للتجارة والاستشارات والعقارات الدولية بجانب نشاطهم المحلي، مع دعم عربي وامتثال ACSP. UK Ltd تمنح حضوراً أمام الموردين الأوروبيين وبوابات الدفع دون استبدال الترخيص القطري أو إطار QFC.",
    whyEn: "Business owners in Doha seek a British entity for trading, consulting and international property alongside local activity — with Arabic support and ACSP compliance. A UK Ltd does not replace a Qatari licence or QFC frame.",
    docs: "جواز سفر أو إقامة قطرية، إثبات عنوان في الدوحة أو غيرها، وبطاقة QID عند اختلاف الهجاء، وبيانات الشركة (اسم إنجليزي، مديرون، SIC).",
    docsEn: "A Qatari passport or residency, proof of address, QID when spelling differs, and company details (English name, directors, SIC).",
    banking: "التحويل بين GBP وQAR عبر البنوك الرقمية أو SWIFT بعد فتح الحساب التجاري البريطاني. من باقة المؤسس نساعد في طلب WorldFirst؛ القرار للمزود. التفاصيل على /business-banking.",
    bankingEn: "GBP–QAR transfers via digital banks or SWIFT after opening the UK business account. Founder includes WorldFirst application support; the provider decides. Details on /en/business-banking.",
    stripeNote:
      "إن احتجت Stripe أو فوترة SaaS دولية من قطر، مسار شائع هو UK Ltd + عنوان لندن + حساب رقمي ثم التقديم على البوابة. طابق الموقع وSIC مع النشاط الحقيقي قبل التقديم.",
    stripeNoteEn:
      "If you need Stripe or international SaaS billing from Qatar, a common path is UK Ltd + London address + digital account, then the gateway. Match website and SIC to real activity before you apply.",
    localTax:
      "قطر لا تفرض ضريبة دخل شخصية عامة على المقيمين في كثير من الحالات، لكن الشركة البريطانية تبقى ملتزمة بـ Companies House وHMRC عند الاقتضاء. افصل العقود القطرية عن العقود الدولية عبر UK Ltd.",
    localTaxEn:
      "Qatar often has no general personal income tax for many residents, but the British company still faces Companies House and HMRC duties where they apply. Keep Qatari contracts separate from international ones via the UK Ltd.",
    localCases:
      "استشارات دولية من الدوحة؛ تجارة مع موردين UK؛ منصات رقمية تحتاج بوابة دفع أوروبية؛ هياكل مرتبطة بعقارات أو استثمارات دولية (مع استشارة قانونية منفصلة).",
    localCasesEn:
      "International consulting from Doha; trade with UK suppliers; digital platforms needing a European gateway; structures linked to international property or investment (with separate legal advice).",
    costNote:
      "من £450 بالجنيه + رسوم Companies House £100. راجع صفحة الباقات وخيارات عنوان لندن.",
    costNoteEn:
      "From £450 GBP + a £100 Companies House fee. See [/en/packages](/en/packages) and London registered-office options.",
    tip: "يمكن الجمع بين كيان قطري وUK Ltd عند الفصل الصحيح للأنشطة والعقود. الخطوات مفصلة في [كيف تؤسس شركة بريطانية من قطر](/guide/kayf-tasis-sharika-britania-min-qatar).",
    tipEn: "You can combine a Qatari entity with a UK Ltd when activities and contracts are properly separated. Steps: [how to form a UK company from Qatar](/en/guide/kayf-tasis-sharika-britania-min-qatar).",
  }),
  countryPage("kuwait", "الكويت", "Kuwait", {
    title: "من الكويت: شركة UK Ltd عن بُعد",
    titleEn: "UK Ltd from Kuwait — ecommerce and payment notes",
    h1: "فتح شركة UK Ltd من الكويت للتجارة الإلكترونية",
    h1En: "Open a UK Ltd from Kuwait for ecommerce & payments",
    lead: "تأسيس UK Ltd من الكويت عبر Eteform من £450 + رسوم £100، الشركة عادةً تُسجّل خلال 24 ساعة حسب GOV.UK، مع دعم عربي للتجارة الإلكترونية. قارن الباقات أو ابدأ الطلب.",
    leadEn: "Form a UK Ltd from Kuwait remotely with Eteform from £450 plus a £100 Companies House fee, usually registered within 24 hours (per GOV.UK), with Arabic support for ecommerce and payment gateways. Compare packages, read the founders hub, or start your order.",
    keywords: "تأسيس شركة UK من الكويت 2026، للكويتيين، Stripe، الكويت العاصمة",
    keywordsEn: "UK Ltd registration from Kuwait 2026, Stripe, Arabic support",
    why: "التجار والمستشارون في الكويت يؤسسون Ltd للوصول إلى منصات الدفع الأوروبية والموردين البريطانيين بكيان محدود المسؤولية. الكيان البريطاني يسهّل الفوترة الدولية دون أن يحل محل الترخيص المحلي إن وُجد.",
    whyEn: "Traders and consultants in Kuwait form Ltd companies to reach European payment platforms and British suppliers with limited liability — without replacing a local licence where one is required.",
    docs: "جواز سفر كويتي أو إقامة، البطاقة المدنية للمطابقة عند الحاجة، إثبات عنوان (فاتورة أو كشف بنكي)، وبيانات المديرين والمساهمين بالحروف اللاتينية.",
    docsEn: "A Kuwaiti passport or residency, civil ID for matching when needed, proof of address (utility bill or bank statement), and Latin-letter director/shareholder details.",
    banking: "بعد الشهادة، من باقة المؤسس نساعد في تجهيز وتقديم طلب WorldFirst. يقرر WorldFirst الأهلية والقبول بعد مراجعته المستقلة، وفتح الحساب غير مضمون. التفاصيل على /business-banking.",
    bankingEn: "After the certificate, Founder includes help preparing and submitting a WorldFirst application. WorldFirst independently decides eligibility and approval. Details are on /en/business-banking.",
    stripeNote:
      "طلبات بوابات الدفع من الكويت تفشل غالباً عندما يكون العنوان المسجّل أو وصف النشاط ضعيفاً. نضبط عنواناً بريطانياً وصياغة SIC واضحة أولاً قبل التقديم على Stripe أو المنصات.",
    stripeNoteEn:
      "Payment-gateway applications from Kuwait often fail when the registered office or activity description is weak. We set a British address and clear SIC wording first before Stripe or platform applications.",
    localTax:
      "الالتزامات الضريبية في الكويت منفصلة عن Corporation Tax البريطانية. احتفظ بسجلات واضحة عند تحويل الأرباح إلى حسابات كويتية واستشر محاسباً محلياً عند الحاجة.",
    localTaxEn:
      "Kuwait tax duties are separate from UK Corporation Tax. Keep clear records when moving profits to Kuwaiti accounts and ask a local accountant when needed.",
    localCases:
      "تجارة إلكترونية؛ استشارات مهنية؛ وكالات تحتاج حسابات إعلانات دولية؛ موردون يتعاملون مع عملاء أوروبيين.",
    localCasesEn:
      "Ecommerce; professional consulting; agencies needing international ad accounts; suppliers serving European clients.",
    costNote:
      "من £450 بالجنيه + رسوم Companies House £100. خدمة Same Day متاحة مقابل رسوم إضافية.",
    costNoteEn:
      "From £450 GBP + a £100 Companies House fee. Same Day filing is available for an additional fee when the file is complete.",
    tip: "خدمة Same Day متاحة للطلبات العاجلة قبل 3pm بتوقيت UK. الخطوات مفصلة في [كيف تؤسس شركة بريطانية من الكويت](/guide/kayf-tasis-sharika-britania-min-al-kuwait).",
    tipEn: "Same Day service is available for urgent filings before 3pm UK time. Steps: [how to form a UK company from Kuwait](/en/guide/kayf-tasis-sharika-britania-min-al-kuwait).",
  }),
  countryPage("bahrain", "البحرين", "Bahrain", {
    title: "من البحرين والمنامة: شركة UK Ltd عن بُعد",
    titleEn: "UK Ltd from Bahrain — Manama notes for founders",
    h1: "فتح شركة UK Ltd من البحرين — المنامة عن بُعد",
    h1En: "Open a UK Ltd from Bahrain — Manama, remotely",
    lead: "شركة UK Ltd من البحرين عن بُعد عبر Eteform: من £450 + رسوم Companies House £100، الشركة عادةً تُسجّل خلال 24 ساعة حسب GOV.UK، مع دعم عربي للمستشارين والتجار في المنامة.",
    leadEn:
      "Form a UK company from Bahrain remotely with Eteform: from £450 + a separate £100 Companies House fee, usually registered within 24 hours (per GOV.UK), with Arabic support for Manama consultants and traders.",
    keywords: "تأسيس شركة UK من البحرين، المنامة",
    keywordsEn: "UK Ltd registration from Bahrain, Manama",
    why: "موقع البحرين المالي يجعل UK Ltd خياراً طبيعياً للتوسع نحو لندن وأوروبا مع دعم عربي وأسعار شفافة. كثير من المستشارين والتجار في المنامة يستخدمون كياناً بريطانياً للعقود الدولية بجانب نشاطهم المحلي.",
    whyEn: "Bahrain’s financial position makes a UK Ltd a natural choice for expanding toward London and Europe — with Arabic support and transparent pricing. Many Manama consultants and traders use a British entity for international contracts beside local activity.",
    docs: "جواز سفر أو إقامة بحرينية، بطاقة CPR عند المطابقة، إثبات عنوان، وبيانات التأسيس بالإنجليزية مع وصف SIC واضح.",
    docsEn: "A Bahraini passport or residency, CPR when matching is needed, proof of address, and English formation details with a clear SIC description.",
    banking: "حسابات رقمية بريطانية شائعة؛ التحويل إلى BHD عبر SWIFT أو وسطاء مرخّصين. من باقة المؤسس نساعد في طلب WorldFirst؛ القرار للمزود.",
    bankingEn: "British digital accounts are common; transfers to BHD via SWIFT or licensed intermediaries. Founder includes WorldFirst application support; the provider decides.",
    stripeNote:
      "من البحرين مسار شائع: UK Ltd + عنوان لندن + طلب WorldFirst ثم Stripe أو بوابات أوروبية. قرار كل مزود مستقل عند استيفاء المتطلبات.",
    stripeNoteEn:
      "From Bahrain a common path is UK Ltd + London address + WorldFirst application, then Stripe or European gateways. Each provider decides independently when requirements are met.",
    localTax:
      "VAT البحريني والالتزامات المحلية منفصلة عن Corporation Tax البريطانية. تأسيس Ltd لا يجعلك مقيماً ضريبياً بريطانياً تلقائياً — راجع محاسباً محلياً قبل دمج الفوترة.",
    localTaxEn:
      "Bahrain VAT and local duties are separate from UK Corporation Tax. Forming a Ltd does not make you UK tax-resident automatically — ask a local accountant before merging invoice trails.",
    costNote:
      "من £450 بالجنيه + رسوم Companies House £100 — راجع صفحة الباقات.",
    costNoteEn:
      "From £450 GBP + a £100 Companies House fee — see [/en/packages](/en/packages).",
    tip: "نراجع رمز النشاط (SIC) ليتوافق مع نشاطك الفعلي أمام البنوك والمنصات. الخطوات مفصلة في [كيف تؤسس شركة بريطانية من البحرين](/guide/kayf-tasis-sharika-britania-min-al-bahrain).",
    tipEn: "We review the SIC code so it matches your real activity for banks and platforms. Steps: [how to form a UK company from Bahrain](/en/guide/kayf-tasis-sharika-britania-min-al-bahrain).",
  }),
  countryPage("oman", "عُمان", "Oman", {
    keywords: "تأسيس شركة UK من عُمان، مسقط",
    keywordsEn: "UK Ltd registration from Oman",
    why: "رواد الأعمال العمانيون يستخدمون UK Ltd للتجارة الدولية والاستشارات مع كيان بريطاني محدود المسؤولية ودعم عن بُعد من مسقط وغيرها.",
    whyEn: "Omani entrepreneurs use UK Ltd for international trade and consulting with a limited-liability British entity and remote support.",
    docs: "جواز سفر عماني أو إقامة، إثبات عنوان، وبيانات المديرين.",
    docsEn: "An Omani passport or residency, proof of address, and director details.",
    banking: "بعد الشهادة، من باقة المؤسس نساعد في تجهيز وتقديم طلب WorldFirst، مع بقاء قرار القبول للمزود. التفاصيل على /business-banking.",
    bankingEn: "After the certificate, Founder includes WorldFirst application support; WorldFirst independently decides approval. Details are on /business-banking.",
    stripeNote:
      "إن احتجت بوابة دفع دولية، جهّز كياناً بريطانياً وعنواناً مسجّلاً ووصفاً واضحاً قبل التقديم — نجهّز ملفاً واضحاً ومتوافقاً؛ القرار للجهة المختصة.",
    costNote:
      "من £450 بالجنيه + رسوم Companies House £100.",
    tip: "الامتثال السنوي (CS01) يمكن تفويضه لنا لتفادي الغرامات والشطب. الخطوات مفصلة في [كيف تؤسس شركة بريطانية من عُمان](/guide/kayf-tasis-sharika-britania-min-oman).",
    tipEn: "Annual compliance (CS01) can be delegated to us to avoid penalties and strike-off.",
  }),
  countryPage("jordan", "الأردن", "Jordan", {
    keywords: "تأسيس شركة UK من الأردن، عمّان، للأردنيين",
    keywordsEn: "UK Ltd registration from Jordan, Amman",
    why: "من عمّان إلى إربد — UK Ltd شائعة للمبرمجين والتجار الإلكترونيين الذين يتعاملون مع عملاء أوروبيين ويريدون كياناً موثوقاً وفاتورة احترافية.",
    whyEn: "From Amman to Irbid — UK Ltd is popular with developers and e-commerce sellers serving European clients who want a trusted entity.",
    docs: "جواز سفر أردني، إثبات عنوان، وبيانات الشركة بالإنجليزية.",
    docsEn: "A Jordanian passport, proof of address, and company details in English.",
    banking: "بعد الشهادة، من باقة المؤسس نساعد في طلب WorldFirst، مع بقاء الأهلية والقبول للمزود. التفاصيل على /business-banking.",
    bankingEn: "After the certificate, Founder includes WorldFirst application support; eligibility and approval remain with WorldFirst. Details are on /business-banking.",
    stripeNote:
      "الأردنيون غالباً يؤسسون UK Ltd لـ Stripe أو فوترة العملاء الأوروبيين. تجنّب VPN وجهّز موقعاً أو بروفايلاً مهنياً.",
    localCases:
      "مطوّرون؛ وكالات رقمية؛ متاجر تبيع لأوروبا؛ مستشارون يفوترون باليورو/الجنيه.",
    costNote:
      "من £450 بالجنيه + رسوم Companies House £100 — راجع صفحة الباقات.",
    tip: "باقة الرقمي مناسبة للبداية؛ أضف العنوان المسجّل في لندن عند الحاجة للخصوصية أو المنصات.",
    tipEn: "The digital package suits a start; add a London registered office when you need privacy or platform requirements.",
  }),
  countryPage("morocco", "المغرب", "Morocco", {
    title: "شركة UK Ltd من المغرب عن بُعد | للمستقلين ومصدّري الخدمات",
    titleEn: "Form a UK Company from Morocco Remotely | For Freelancers & Service Exporters",
    keywords: "تأسيس شركة UK من المغرب 2026، الدار البيضاء، الرباط، أوروبا، للدراهم",
    keywordsEn: "UK Ltd registration from Morocco 2026, Casablanca, Europe trade",
    why: "رواد الأعمال في الدار البيضاء والرباط يؤسسون Ltd للوصول إلى السوق البريطاني والأوروبي بكيان Companies House موثوق — خاصة للخدمات الرقمية والتصدير.",
    whyEn: "Entrepreneurs in Casablanca and Rabat form Ltd companies to reach the British and European markets with a trusted Companies House entity.",
    docs: "جواز سفر مغربي، إثبات عنوان، وبيانات المديرين.",
    docsEn: "A Moroccan passport, proof of address, and director details.",
    banking: "حسابات رقمية ثم التحويل إلى البنوك المغربية وفق أنظمة الصرف المحلية.",
    bankingEn: "Digital accounts then transfers to Moroccan banks under local exchange rules.",
    stripeNote:
      "مسار شائع للتجارة مع أوروبا: UK Ltd ثم طلب WorldFirst من باقة المؤسس، ثم بوابة دفع. قرار كل مزود مستقل عند استيفاء المتطلبات.",
    costNote:
      "من £450 بالجنيه + رسوم Companies House £100.",
    tip: "الدعم بالعربية يسهّل فهم الالتزامات الأساسية أمام Companies House وHMRC.",
    tipEn: "Arabic support makes core Companies House and HMRC obligations easier to understand.",
  }),
  countryPage("lebanon", "لبنان", "Lebanon", {
    title: "شركة UK Ltd من لبنان | أهلية ومستندات ومسار الأموال",
    titleEn: "UK Company Formation from Lebanon | Eligibility and Founder Guide",
    keywords: "تأسيس شركة UK من لبنان، بيروت، للبنانيين في المهجر",
    keywordsEn: "UK Ltd registration from Lebanon, Beirut",
    why: "مؤسس في بيروت أو لبناني مغترب قد يدرس UK Ltd للعقود الدولية بعد مراجعة ملاءمة الملكية والنشاط ومسار الأموال.",
    whyEn: "A Beirut or diaspora founder may study a UK Ltd for international contracts after a suitability review of ownership, activity and money flow.",
    docs: "جواز سفر وإثبات عنوان، مع كتابة الاسم كما في الجواز وذكر أي اختلاف مع مستند عربي أو فرنسي.",
    docsEn: "A passport and address evidence, using the passport spelling and flagging any Arabic or French difference.",
    banking: "المساعدة في طلب WorldFirst ضمن الخدمة المتفق عليها. المزود يقرر، بلا ضمان موافقة أو عملة أو مسار تحويل.",
    bankingEn: "WorldFirst application help is part of the agreed service. The provider decides. Approval, currencies and transfer routes are not guaranteed.",
    tip: "الطلب مفتوح من لبنان لأي جنسية. نكتب الاسم كما في الجواز. لبنان ليس طرفًا في الأبوستيل، فإن طلبت جهة لاحقة تصديق وثيقة بريطانية نراجع سلسلة التصديق معها.",
    tipEn: "The order is open from Lebanon for any nationality. We copy the name as the passport prints it. Lebanon is not an Apostille party, so a later request for a UK public document follows the chain the receiving office names.",
  }),
  countryPage("iraq", "العراق", "Iraq", {
    title: "شركة UK Ltd من العراق | لرواد الأعمال في بغداد والبصرة وأربيل",
    titleEn: "UK Company Formation from Iraq | Baghdad, Basra & Erbil Founders",
    keywords: "تأسيس شركة UK من العراق، بغداد، البصرة، أربيل",
    keywordsEn: "UK Ltd registration from Iraq, Baghdad, Basra, Erbil",
    why: "مؤسس في بغداد أو البصرة أو أربيل قد يدرس UK Ltd للعقود الدولية بعد مراجعة يدوية للنشاط والملكية والمستندات.",
    whyEn: "A founder in Baghdad, Basra or Erbil may study a UK Ltd for international contracts after a manual review of activity, ownership and documents.",
    docs: "جواز سفر وكتابة الاسم كما فيه، مع ذكر أي اختلاف عربي أو كردي، وعنوان المحافظة والقضاء.",
    docsEn: "A passport in its Latin spelling, with any Arabic or Kurdish difference flagged, and a governorate and district address.",
    banking: "المساعدة في طلب الحساب ضمن الباقة بعد تأكيد الأهلية. القرار للمزود، بلا ضمان حساب أو بوابة أو مسار تحويل.",
    bankingEn: "Account-application help follows the package after eligibility is confirmed. The provider decides. No account, gateway or transfer route is guaranteed.",
    tip: "الطلب مفتوح من العراق لأي جنسية. التسجيل الاتحادي وتسجيل إقليم كردستان إجراءان محليان منفصلان، والعراق ليس طرفًا في الأبوستيل.",
    tipEn: "The order is open from Iraq for any nationality. Federal registration and Kurdistan Region registration are separate local steps, and Iraq is not an Apostille party.",
  }),
  countryPage("tunisia", "تونس", "Tunisia", {
    keywords: "تأسيس شركة UK من تونس، تونس العاصمة",
    keywordsEn: "UK Ltd registration from Tunisia",
    why: "رواد الأعمال التونسيون يؤسسون UK Limited للتصدير الرقمي والخدمات والاستشارات نحو أوروبا وبريطانيا.",
    whyEn: "Tunisian entrepreneurs form UK Limited companies for digital exports, services and consulting toward Europe and Britain.",
    docs: "جواز سفر تونسي، إثبات عنوان، وبيانات التأسيس.",
    docsEn: "A Tunisian passport, proof of address, and formation details.",
    banking: "حسابات رقمية بريطانية ثم التحويل وفق القواعد المحلية للصرف.",
    bankingEn: "British digital accounts then transfers under local exchange rules.",
    stripeNote:
      "مسار شائع للخدمات الرقمية نحو أوروبا: UK Ltd ثم طلب WorldFirst من باقة المؤسس، ثم بوابة دفع عند الحاجة. قرار كل مزود مستقل.",
    costNote:
      "من £450 بالجنيه + رسوم Companies House £100.",
    tip: "ابدأ بباقة واضحة التكلفة ثم أضف VAT أو العنوان عند نمو النشاط.",
    tipEn: "Start with a clear-cost package, then add VAT or an address as activity grows.",
  }),
  countryPage("algeria", "الجزائر", "Algeria", {
    title: "شركة UK Ltd من الجزائر | دليل المؤسس الجزائري",
    titleEn: "UK Company Formation from Algeria | Algerian Founders",
    keywords: "تأسيس شركة UK من الجزائر",
    keywordsEn: "UK Ltd registration from Algeria",
    why: "التجار ومقدمو الخدمات في الجزائر يستخدمون UK Ltd للتعامل مع عملاء دوليين بكيان محدود المسؤولية.",
    whyEn: "Traders and service providers in Algeria use UK Ltd to deal with international clients under limited liability.",
    docs: "جواز سفر جزائري، إثبات عنوان، وبيانات المديرين.",
    docsEn: "An Algerian passport, proof of address, and director details.",
    banking: "نرشدك لخيارات البنوك الرقمية المناسبة لغير المقيمين بعد استلام شهادة التأسيس.",
    bankingEn: "We guide you to suitable non-resident digital banking options after you receive the certificate of incorporation.",
    costNote:
      "من £450 بالجنيه + رسوم Companies House £100. راعِ قواعد الصرف المحلية.",
    tip: "التأسيس عن بُعد بالكامل مع دعم عربي في كل خطوة من الاسم حتى CS01.",
    tipEn: "Fully remote formation with Arabic support at every step from the name to CS01.",
  }),
  countryPage("libya", "ليبيا", "Libya", {
    keywords: "تأسيس شركة UK من ليبيا، Stripe لليبيين",
    keywordsEn: "UK company from Libya, Stripe for Libyans",
    why: "رواد الأعمال الليبيون يؤسسون UK Ltd للوصول لبوابات دفع دولية غير متاحة محلياً في كثير من الحالات، مع كيان Companies House واضح.",
    whyEn: "Libyan entrepreneurs form UK Ltd companies to reach international payment gateways often unavailable locally — with a clear Companies House entity.",
    docs: "جواز سفر ليبي ساري، إثبات عنوان مقبول، ووصف نشاط شفاف. المراجعة البنكية قد تطول.",
    docsEn: "A valid Libyan passport, acceptable proof of address, and a transparent activity description. Bank reviews may take longer.",
    banking: "بعد الشهادة، من باقة المؤسس نساعد في طلب WorldFirst؛ قرار القبول للمزود. Stripe خطوة لاحقة ويقرر طلبه بشكل مستقل.",
    bankingEn: "After the certificate, Founder includes WorldFirst application support; approval remains with WorldFirst. Stripe is a later, independently decided step.",
    stripeNote:
      "الممرات الأعلى خطراً تواجه رفضاً أكثر. نوضح الحدود مسبقاً بدل وعد بنتيجة بوابة دفع.",
    costNote:
      "من £450 بالجنيه + رسوم Companies House £100. تواصل معنا قبل الدفع.",
    tip: "الطلب مفتوح من ليبيا لأي جنسية. نكتب الاسم كما في الجواز.",
    tipEn: "The order is open from Libya for any nationality. We copy the name as the passport prints it.",
  }),
  countryPage("yemen", "اليمن", "Yemen", {
    keywords: "شركة UK Ltd من اليمن",
    keywordsEn: "UK Ltd registration from Yemen",
    why: "اليمن غالباً خارج دعم Stripe المباشر؛ UK Ltd مسار شائع للفريلانس والتجارة الرقمية عند استيفاء التحقق.",
    whyEn: "Yemen is often outside direct Stripe support; a UK Ltd is a common path for freelancing and digital trade once verification is complete.",
    docs: "جواز سفر يمني ساري، إثبات عنوان، وبيانات المديرين.",
    docsEn: "A valid Yemeni passport, proof of address, and director details.",
    banking: "مسار شائع: شهادة التأسيس ثم حساب رقمي ثم بوابة دفع — مع احتمال تدقيق أطول.",
    bankingEn: "A common path: certificate of incorporation, then a digital account, then a payment gateway — with possibly longer checks.",
    stripeNote:
      "لا تستخدم VPN. جهّز نشاطاً حقيقياً ومستندات واضحة؛ نجهّز ملفاً واضحاً ومتوافقاً؛ القرار للجهة المختصة.",
    costNote:
      "من £450 بالجنيه + رسوم Companies House £100.",
    tip: "لا تستخدم VPN لإخفاء الموقع عند التسجيل في Stripe أو البنوك.",
    tipEn: "Do not use a VPN to hide your location when registering with Stripe or banks.",
  }),
  countryPage("sudan", "السودان", "Sudan", {
    keywords: "تأسيس شركة UK من السودان",
    keywordsEn: "UK company from Sudan",
    why: "بعض رواد الأعمال السودانيين يبحثون عن كيان بريطاني للعقود الدولية؛ القيود المصرفية قد تكون العقبة الأكبر بعد التأسيس.",
    whyEn: "Some Sudanese entrepreneurs seek a British entity for international contracts; banking restrictions may be the bigger obstacle after formation.",
    docs: "جواز سفر ساري، إثبات عنوان، واستعداد لمراجعة امتثال مشددة من مزودي الدفع.",
    docsEn: "A valid passport, proof of address, and readiness for stricter compliance reviews by payment providers.",
    banking: "بعد الشهادة، من باقة المؤسس نساعد في طلب WorldFirst؛ يخضع القبول لمراجعة المزود. Stripe خطوة لاحقة بقرار مستقل.",
    bankingEn: "After the certificate, Founder includes WorldFirst application support; approval is subject to provider review. Stripe is a later, separately decided step.",
    costNote:
      "من £450 بالجنيه + رسوم Companies House £100.",
    tip: "الطلب مفتوح من السودان لأي جنسية. نكتب الاسم كما في الجواز.",
    tipEn: "The order is open from Sudan for any nationality. We copy the name as the passport prints it.",
  }),
  countryPage("syria", "سوريا", "Syria", {
    keywords: "تسجيل شركة Ltd من سوريا",
    keywordsEn: "UK Ltd registration from Syria",
    why: "مؤسس في دمشق أو حلب أو الشتات يطلب تأسيس الشركة البريطانية عن بُعد، بأي جنسية، بنفس باقات Companies House.",
    whyEn: "A founder in Damascus, Aleppo or the diaspora orders the UK company remotely, of any nationality, on the same Companies House packages.",
    docs: "مستندات هوية وعنوان مقبولة إن توفرت؛ كل حالة تُراجع على حدة.",
    docsEn: "Acceptable identity and address documents where available; each case is reviewed individually.",
    banking: "نجهّز ملفاً متوافقاً وكاملاً قبل التقديم؛ قرار الحسابات وبوابات الدفع للجهة المختصة.",
    bankingEn: "We prepare a complete compliant file before you apply so bank and gateway applications are clearer.",
    costNote:
      "من £450 بالجنيه + رسوم Companies House £100.",
    tip: "الطلب مفتوح من سوريا لأي جنسية. نكتب الاسم كما في الجواز، ونرفق إثبات العنوان باسم الشخص.",
    tipEn: "The order is open from Syria for any nationality. We copy the name as the passport prints it and attach address evidence in that name.",
  }),
  countryPage("palestine", "فلسطين", "Palestine", {
    title: "شركة UK Ltd للمؤسسين الفلسطينيين | الضفة وغزة والقدس والشتات",
    titleEn: "UK Company Formation for Palestinian Founders | West Bank, Gaza, Jerusalem & Diaspora",
    why: "مؤسس في الضفة الغربية أو غزة أو القدس أو الشتات قد يدرس UK Ltd للعقود الدولية بعد مراجعة الإقامة والمستندات.",
    whyEn: "A founder in the West Bank, Gaza, Jerusalem or the diaspora may study a UK Ltd for international contracts after residence and documents are reviewed.",
    docs: "جواز سفر ساري هو مستند السفر المعتاد أولًا، ولا نعد بقبول جواز السلطة أو بطاقة هوية قبل المراجعة.",
    docsEn: "A valid passport is the usual travel document first. A Palestinian Authority passport or identity card is not pre-approved.",
    banking: "المساعدة في إعداد وتقديم طلب WorldFirst ضمن الباقة. المزوّد يقرر بعد الفحص، بلا ضمان موافقة أو أهلية مسبقة.",
    bankingEn: "WorldFirst application help is within the agreed package. The provider decides after screening. Approval and eligibility are not confirmed in advance.",
    tip: "فلسطين غير طرف في الأبوستيل، ووضع إسرائيل كطرف لا يورَّث للمستندات الصادرة عن جهات فلسطينية.",
    tipEn: "Palestine is not an Apostille party, and Israel’s party status is not inherited for Palestinian-issued documents.",
  }),
  countryPage("india", "الهند", "India", {
    title: "شركة UK Ltd من الهند | البرمجيات وODI والهوية",
    titleEn: "UK Company Formation from India | Software, ODI & Identity",
    why: "مؤسس مقيم في الهند قد يحتاج UK Ltd لعقود دولية، بعد فصل الملكية والخدمة ومسار الأموال عن التسجيل الهندي.",
    whyEn: "A founder in India may use a UK Ltd for international contracts after separating ownership, delivery and money flow from Indian registration.",
    docs: "جواز سفر، وإثبات عنوان، مع مطابقة كتابة الاسم بين الجواز وPAN وAadhaar من غير اعتبارهما بديلين تلقائيين.",
    docsEn: "A passport and address evidence, with name matching across the passport, PAN and Aadhaar. Those cards are not automatic substitutes.",
    banking: "المساعدة في طلب الحساب تكون ضمن الباقة بعد تأكيد المزود والأهلية. القرار للمزود، بلا ضمان حساب أو عملة أو تحويل.",
    bankingEn: "Account-application help follows the package after the provider and eligibility are confirmed. The provider decides. No account, currency or payout is guaranteed.",
    tip: "راجع الاستثمار الخارجي مع بنك AD قبل الاكتتاب أو التحويل، ولا تفترض أن شهادة التأسيس موافقة هندية.",
    tipEn: "Review overseas investment with an AD bank before subscription or remittance. A UK certificate is not Indian approval.",
  }),
  countryPage("pakistan", "باكستان", "Pakistan", {
    title: "شركة UK Ltd من باكستان | مستقلون ومصدّرو تقنية",
    titleEn: "UK Company Formation from Pakistan | IT Exporters & Agencies",
    why: "مؤسس مقيم في باكستان قد يحتاج UK Ltd لعقود تقنية دولية، من غير أن يحل القيد البريطاني محل SECP أو PSEB أو FBR.",
    whyEn: "A founder in Pakistan may use a UK Ltd for international technology contracts. UK registration does not replace SECP, PSEB or FBR where those apply.",
    docs: "جواز سفر وإثبات عنوان، مع تهجئة الاسم كما في الجواز وذكر أي اختلاف مع CNIC أو NICOP.",
    docsEn: "A passport and address evidence, using the passport spelling and flagging any CNIC or NICOP difference.",
    banking: "المساعدة في طلب WorldFirst ضمن الخدمة المتفق عليها. المزود يقرر، بلا ضمان موافقة أو عملة أو مسار تحويل.",
    bankingEn: "WorldFirst application help is part of the agreed service. The provider decides. Approval, currencies and transfer routes are not guaranteed.",
    tip: "راجع قواعد تصدير الخدمات مع البنك المعتمد قبل تمويل الشركة أو تصنيف الإيراد كصادرات.",
    tipEn: "Ask your authorised dealer about services-export rules before funding the company or classifying receipts as exports.",
  }),
  countryPage("turkey", "تركيا", "Turkey", {
    title: "شركة UK Ltd من تركيا | المستندات والضرائب والأبوستيل",
    titleEn: "UK Company Formation from Türkiye | Documents, Tax & Apostille",
    why: "مؤسس في إسطنبول أو إزمير قد يدرس UK Ltd للعقود الدولية بعد فصل التسجيل التركي وMERSİS عن قيد Companies House.",
    whyEn: "A founder in Istanbul or Izmir may study a UK Ltd for international contracts after separating Turkish registration and MERSİS from Companies House.",
    docs: "جواز سفر كما صدر، بما فيه الاسم الظاهر والمنطقة المقروءة آليًا، من غير حذف عام لعلامات الحروف التركية.",
    docsEn: "The issued passport, including the visible name and MRZ, without a blanket removal of Turkish marks.",
    banking: "المساعدة في طلب WorldFirst ضمن الخدمة المتفق عليها. المزود يقرر الأهلية والعملات ومسار التحويل إلى تركيا، بلا ضمان حساب.",
    bankingEn: "WorldFirst application help is part of the agreed service. WorldFirst decides eligibility, currencies and routes to Türkiye. An account is not guaranteed.",
    tip: "مهلة 180 يومًا تخص حصيلة صادرات السلع مع استثناءات، ولا تُطبَّق تلقائيًا على إيراد البرمجيات أو الاستشارات.",
    tipEn: "The 180-day period is a qualified goods-export rule, not an automatic conclusion for software or consultancy receipts.",
  }),
  countryPage("nigeria", "نيجيريا", "Nigeria", {
    title: "شركة UK Ltd من نيجيريا | لرواد الأعمال في لاغوس وأبوجا",
    titleEn: "UK Company Formation from Nigeria | Lagos & Abuja Founders",
    why: "مؤسس في لاغوس أو أبوجا قد يدرس UK Ltd بعد فصل مكان العمل والإدارة عن التسجيل لدى CAC.",
    whyEn: "A founder in Lagos or Abuja may study a UK Ltd after separating where the work is managed from CAC registration.",
    docs: "جواز سفر كما هو مكتوب، وإثبات عنوان كامل. لا تفترض أن إشعار NIN أو رقم BVN يكفي وحده.",
    docsEn: "A passport in its exact spelling and full address evidence. Do not assume a NIN slip or BVN alone is enough.",
    banking: "المساعدة في طلب WorldFirst ضمن النطاق المتفق عليه. المزود يقرر، بلا ضمان قبول حالة مقرها نيجيريا.",
    bankingEn: "WorldFirst application help is within the agreed scope. The provider decides. A Nigeria-based case is not guaranteed.",
    tip: "قانون الضرائب النيجيري لعام 2025 يُقرأ من نص الجمعية الوطنية. الإدارة الفعلية في نيجيريا مسألة للمختص، بلا نسب ضريبية هنا.",
    tipEn: "The Nigeria Tax Act 2025 is the National Assembly text. Central management in Nigeria is a question for an adviser, with no rates stated here.",
  }),
  countryPage("philippines", "الفلبين", "the Philippines", {
    title: "شركة UK Ltd من الفلبين | للمؤسسين المقيمين في الفلبين",
    titleEn: "UK Company Formation from the Philippines | Filipino Founders",
    why: "مؤسس في مانيلا أو سيبو قد يدرس UK Ltd لعقود خارجية، من غير أن يغني ذلك عن DTI أو SEC حين ينطبقان.",
    whyEn: "A founder in Manila or Cebu may study a UK Ltd for overseas contracts. That does not replace DTI or SEC where those apply.",
    docs: "جواز سفر كما هو مكتوب، مع ذكر أي اختلاف في سجلات PSA. لا تعدّل صور المستندات.",
    docsEn: "A passport in its exact spelling, flagging any PSA difference. Do not edit document images.",
    banking: "المساعدة في طلب WorldFirst ضمن الخدمة المتفق عليها. المزود يقرر، بلا ضمان قبول المقيم في الفلبين.",
    bankingEn: "WorldFirst application help is within the agreed service. The provider decides. Philippines residence is not a guarantee.",
    tip: "اسم DTI للمنشأة الفردية. ترخيص SEC للشركة الأجنبية يُسأل عنه فقط إذا كان التشغيل المحلي فعليًا.",
    tipEn: "A DTI name is for a sole proprietor. An SEC foreign-company licence is a question only if you will actually operate locally.",
  }),
  countryPage("france", "فرنسا", "France", {
    title: "شركة UK Ltd من فرنسا | SIREN والضرائب والأبوستيل",
    titleEn: "UK Company Formation from France | SIREN, Tax & Apostille",
    why: "مؤسس في ليون أو آنسي قد يدرس UK Ltd للعقود الدولية، من غير أن تمنحه الشهادة رقم SIREN أو SIRET.",
    whyEn: "A founder in Lyon or Annecy may study a UK Ltd for international contracts. The certificate does not allocate a SIREN or SIRET.",
    docs: "جواز سفر كما صدر، بما فيه العلامات والمنطقة المقروءة آليًا. لا تحذف العلامات لإنشاء اسم إنجليزي.",
    docsEn: "The issued passport, including accents and the MRZ. Do not strip accents to invent an English name.",
    banking: "المساعدة في طلب WorldFirst ضمن الخدمة المتفق عليها. المزود يقرر الأهلية والعملات، بلا ضمان حساب.",
    bankingEn: "WorldFirst application help is within the agreed service. The provider decides eligibility and currencies. An account is not guaranteed.",
    tip: "النافذة الموحدة لدى INPI منذ 2023. الأشكال الفرنسية ليست إلزامية لكل تعاقد بريطاني عن بُعد.",
    tipEn: "INPI runs the guichet unique from 2023. French legal forms are not mandatory for every remote UK contract.",
  }),
  countryPage("spain", "إسبانيا", "Spain", {
    title: "شركة UK Ltd من إسبانيا | Autónomo وNIE وضريبة القيمة المضافة",
    titleEn: "UK Company Formation from Spain | Autónomo, NIE & VAT",
    why: "مؤسس في فالنسيا أو برشلونة قد يدرس UK Ltd للعقود الخارجية. التسجيل البريطاني لا ينشئ صفة autónomo ولا شركة SL.",
    whyEn: "A founder in Valencia or Barcelona may study a UK Ltd for overseas contracts. UK registration does not create autónomo status or a Spanish SL.",
    docs: "جواز السفر كما صدر، باللقبين والعلامات والمنطقة المقروءة آليًا. رقم NIE ليس بديلًا عن الجواز في فحص الهوية.",
    docsEn: "The issued passport, with both surnames, accents and the MRZ. A NIE number is not a passport substitute for the identity check.",
    banking: "المساعدة في طلب WorldFirst ضمن الخدمة المتفق عليها. المزود يقرر الأهلية ومسار إسبانيا، بلا ضمان حساب.",
    bankingEn: "WorldFirst application help is within the agreed service. The provider decides eligibility and any Spain route. An account is not guaranteed.",
    tip: "نظام impatriados خيار شخصي لمن يستوفي شروط الانتقال، وليس نتيجة تلقائية للتأسيس البريطاني.",
    tipEn: "The impatriados regime is a personal option for a qualifying move. UK formation does not enrol you.",
  }),
  countryPage("italy", "إيطاليا", "Italy", {
    title: "شركة UK Ltd من إيطاليا | Codice Fiscale وp.IVA والأبوستيل",
    titleEn: "UK Company Formation from Italy | Codice Fiscale, p.IVA & Apostille",
    why: "مؤسس في ميلانو أو روما قد يدرس UK Ltd للعقود الخارجية. التسجيل البريطاني لا يفتح partita IVA ولا ينشئ ditta individuale.",
    whyEn: "A founder in Milan or Rome may study a UK Ltd for overseas contracts. UK registration does not open a partita IVA or create a ditta individuale.",
    docs: "جواز السفر كما صدر، بالعلامات والجزيئات والمنطقة المقروءة آليًا. Codice Fiscale ليس بديلًا عن الجواز في فحص الهوية.",
    docsEn: "The issued passport, including accents, particles and the MRZ. A Codice Fiscale is not a passport substitute for the identity check.",
    banking: "المساعدة في طلب WorldFirst ضمن الخدمة المتفق عليها. المزود يقرر الأهلية ومسار إيطاليا، بلا ضمان حساب.",
    bankingEn: "WorldFirst application help is within the agreed service. The provider decides eligibility and any Italy route. An account is not guaranteed.",
    tip: "النشاط المهني بلا قيد في السجل يستخدم AA9/12. نشاط impresa الذي يلزم قيده يمر عبر Comunicazione Unica.",
    tipEn: "A professional activity outside the business register uses AA9/12. An impresa that must be registered goes through Comunicazione Unica.",
  }),
  countryPage("singapore", "سنغافورة", "Singapore", {
    title: "شركة UK Ltd من سنغافورة | للمؤسسين في سنغافورة",
    titleEn: "UK Company Formation from Singapore | Singapore Founders",
    why: "مؤسس في بونغول أو جورونغ قد يدرس UK Ltd لعقود خارجية. ذلك لا يعني تسجيل فرع أجنبي لدى ACRA ما لم يُمارَس العمل فعلًا في سنغافورة.",
    whyEn: "A founder in Punggol or Jurong may study a UK Ltd for overseas contracts. That does not mean an ACRA foreign branch unless the business is actually carried on in Singapore.",
    docs: "الاسم كما في جواز السفر. SingPass وMyInfo وFIN تساعد في ملف سنغافوري رقمي، وليست بديلًا تلقائيًا عن الجواز لدى Companies House.",
    docsEn: "Use the passport name as printed. SingPass, MyInfo and a FIN can help a Singapore digital profile. They are not an automatic passport replacement for Companies House.",
    banking: "المساعدة في طلب WorldFirst ضمن الخدمة المتفق عليها. المزود يقرر، والإقامة في سنغافورة ليست ضمان أهلية أو حساب.",
    bankingEn: "WorldFirst application help is within the agreed service. The provider decides. Singapore residence is not an eligibility or account guarantee.",
    tip: "أبوستيل سنغافورة عبر أكاديمية القانون منذ 16 سبتمبر 2021. المستند البريطاني عبر مكتب التصديق البريطاني، بعد سؤال الجهة المستلمة.",
    tipEn: "Singapore apostilles go through the Singapore Academy of Law from 16 September 2021. A UK document uses the UK legalisation service, after the recipient asks.",
  }),
  countryPage("netherlands", "هولندا", "the Netherlands", {
    title: "شركة UK Ltd من هولندا | KVK وBTW والأبوستيل",
    titleEn: "UK Company Formation from the Netherlands | KVK, BTW & Apostille",
    why: "مؤسس في أوتريخت أو أمستردام قد يدرس UK Ltd لعقود خارجية. ذلك لا ينشئ eenmanszaak ولا يطبّق قواعد DGA الخاصة بـ BV تلقائيًا.",
    whyEn: "A founder in Utrecht or Amsterdam may study a UK Ltd for overseas contracts. That does not create an eenmanszaak, and Dutch BV DGA rules do not attach automatically.",
    docs: "جواز السفر كما صدر، مع العلامات الهولندية. BSN وDigiD ليسا بديلًا تلقائيًا عن مستندات الهوية لدى Companies House.",
    docsEn: "The issued passport, including Dutch diacritics. A BSN or DigiD is not an automatic substitute for the Companies House identity documents.",
    banking: "المساعدة في طلب WorldFirst ضمن الخدمة المتفق عليها. المزود يقرر، والجنسية أو الإقامة في هولندا ليستا ضمان أهلية أو حساب.",
    bankingEn: "WorldFirst application help is within the agreed service. The provider decides. Dutch nationality or residence is not an eligibility or account guarantee.",
    tip: "الأبوستيل الهولندي ورقي من محكمة المقاطعة، ولا يصدر إلكترونيًا الآن. المستند البريطاني عبر مكتب التصديق البريطاني بعد سؤال الجهة.",
    tipEn: "A Dutch apostille is a paper one from a district court. The Netherlands does not issue an electronic apostille for Dutch documents now. A UK document uses the UK Legalisation Office after the recipient asks.",
  }),
  countryPage("australia", "أستراليا", "Australia", {
    title: "شركة UK Ltd من أستراليا | ABN وASIC والإقامة الضريبية",
    titleEn: "UK Company Formation from Australia | ABN, ASIC & Tax Residence",
    why: "مؤسس في ملبورن أو سيدني قد يدرس UK Ltd لعقود خارجية. الشهادة لا تُنشئ ABN ولا تغني عن Pty Ltd، وتسجيل الشركة الأجنبية لدى ASIC يُسأل عنه فقط إذا زاولت الشركة أعمالًا في أستراليا.",
    whyEn: "A founder in Melbourne or Sydney may study a UK Ltd for overseas contracts. The certificate does not create an ABN or replace a Pty Ltd. An ASIC foreign-company filing is a question only if that company conducts business in Australia.",
    docs: "الاسم كما في جواز السفر. ABN وTFN معرّفان أستراليان، وليسا بديلًا عن جواز السفر في فحص Companies House.",
    docsEn: "Use the issued passport name. An ABN and a TFN are Australian identifiers. They are not a passport substitute for the Companies House check.",
    banking: "حيث تشمل الباقة WorldFirst نساعد في إعداد الطلب وتقديمه. WorldFirst تقرر الأهلية، والإقامة في أستراليا ليست ضمان حساب.",
    bankingEn: "Where the package includes WorldFirst, we help prepare and submit the application. WorldFirst decides eligibility. Australian residence is not an account guarantee.",
    tip: "الأبوستيل الأسترالي عبر DFAT ومكاتب الجوازات. المستند البريطاني عبر FCDO، بعد سؤال الجهة المستلمة.",
    tipEn: "Australian apostilles go through DFAT and Passport Offices. A UK document uses the FCDO legalisation service, after the recipient asks.",
  }),
  countryPage("canada", "كندا", "Canada", {
    title: "شركة UK Ltd من كندا | اتحادي مقابل إقليمي وCRA",
    titleEn: "UK Company Formation from Canada | Federal vs Provincial & CRA",
    why: "مؤسس في تورونتو أو فانكوفر قد يدرس UK Ltd لعقود خارجية. الشهادة لا تُنشئ شركة اتحادية أو إقليمية، والتسجيل خارج المقاطعة يُسأل عنه فقط إذا زاولت الشركة أعمالًا هناك.",
    whyEn: "A founder in Toronto or Vancouver may study a UK Ltd for overseas contracts. The certificate does not create a federal or provincial corporation. Extraprovincial registration is a question only if the company carries on business there.",
    docs: "الاسم كما في جواز السفر. رقم SIN للتوظيف والضرائب الكندية، وليس بديلًا عن الجواز في فحص Companies House.",
    docsEn: "Use the issued passport name. A SIN is for Canadian employment and tax programs. It is not a passport substitute for the Companies House check.",
    banking: "حيث تشمل الباقة WorldFirst نساعد في إعداد الطلب وتقديمه. WorldFirst تقرر الأهلية، والإقامة في كندا ليست ضمان حساب.",
    bankingEn: "Where the package includes WorldFirst, we help prepare and submit the application. WorldFirst decides eligibility. Canadian residence is not an account guarantee.",
    tip: "أبوستيل كندا منذ 11 يناير 2024، والسلطة تختلف بحسب الجهة المصدِرة. المستند البريطاني عبر FCDO.",
    tipEn: "Canadian apostilles apply from 11 January 2024, and the competent authority depends on the issuer. A UK document uses the FCDO legalisation service.",
  }),
  countryPage("brazil", "البرازيل", "Brazil", {
    title: "شركة UK Ltd من البرازيل | CPF وCNPJ والواقع المحلي",
    titleEn: "UK Company Formation from Brazil | CPF, CNPJ & Local Reality",
    why: "مؤسس في ساو باولو أو ريو قد يدرس UK Ltd لعقود خارجية. الشهادة لا تُنشئ CPF أو CNPJ، وتسجيل الكيان الأجنبي يُسأل عنه فقط إذا دخلت الوقائع ضمن حالات Receita.",
    whyEn: "A founder in São Paulo or Rio may study a UK Ltd for overseas contracts. The certificate does not create a CPF or CNPJ. A foreign-entity CNPJ is a question only if the Brazilian facts fall within the Receita situations.",
    docs: "الاسم كما في جواز السفر. CPF وCNPJ معرّفان برازيليان، وليسا بديلًا عن الجواز في فحص Companies House.",
    docsEn: "Use the issued passport name. A CPF and a CNPJ are Brazilian identifiers. They are not a passport substitute for the Companies House check.",
    banking: "حيث تشمل الباقة WorldFirst نساعد في إعداد الطلب وتقديمه. WorldFirst تقرر الأهلية، والإقامة في البرازيل ليست ضمان حساب. والصرف عبر مؤسسة مرخّصة.",
    bankingEn: "Where the package includes WorldFirst, we help prepare and submit the application. WorldFirst decides eligibility. Brazilian residence is not an account guarantee. FX goes through an authorised institution.",
    tip: "أبوستيل البرازيل عبر شبكة cartórios بإشراف CNJ منذ 14 أغسطس 2016. المستند البريطاني عبر FCDO. اتفاقية 2022 غير سارية.",
    tipEn: "Brazilian apostilles go through the CNJ cartório network, in force since 14 August 2016. A UK document uses the FCDO. The 2022 comprehensive treaty is not in force.",
  }),
  countryPage("mexico", "المكسيك", "Mexico", {
    title: "شركة UK Ltd من المكسيك | RFC وSIEM والاستثمار الأجنبي",
    titleEn: "UK Company Formation from Mexico | RFC, SIEM & Foreign Investment",
    why: "مؤسس في مكسيكو سيتي أو غوادالاخارا قد يدرس UK Ltd لعقود خارجية. الشهادة لا تُنشئ RFC، وSIEM أو RNIE يُسألان فقط إذا انطبق النشاط المحلي أو الاستثمار الأجنبي.",
    whyEn: "A founder in Mexico City or Guadalajara may study a UK Ltd for overseas contracts. The certificate does not create an RFC. SIEM or RNIE is a question only if local activity or foreign investment actually applies.",
    docs: "الاسم كما في جواز السفر. RFC وe.firma أداتان لدى SAT، وليسا بديلًا عن الجواز في فحص Companies House.",
    docsEn: "Use the issued passport name. An RFC and an e.firma are SAT tools. They are not a passport substitute for the Companies House check.",
    banking: "حيث تشمل الباقة WorldFirst نساعد في إعداد الطلب وتقديمه. WorldFirst تقرر الأهلية، والإقامة في المكسيك ليست ضمان حساب.",
    bankingEn: "Where the package includes WorldFirst, we help prepare and submit the application. WorldFirst decides eligibility. Mexican residence is not an account guarantee.",
    tip: "أبوستيل الأوراق الاتحادية عبر SEGOB، والأوراق الولائية عبر سلطة الولاية. المستند البريطاني عبر FCDO. وSRE ليست مكتب الأبوستيل العام.",
    tipEn: "Federal Mexican documents are apostilled by SEGOB. State documents use the state authority. A UK document uses the FCDO. SRE is not the general apostille office.",
  }),
  countryPage("south-africa", "جنوب أفريقيا", "South Africa", {
    title: "شركة UK Ltd من جنوب أفريقيا | CIPC وSARS والأبوستيل",
    titleEn: "UK Company Formation from South Africa | CIPC, SARS & Apostille",
    why: "مؤسس في كيب تاون أو جوهانسبرغ قد يدرس UK Ltd لعقود خارجية. الشهادة لا تُنشئ شركة CIPC، وتسجيل الشركة الخارجية يُسأل عنه فقط إذا انطبقت المادة 23.",
    whyEn: "A founder in Cape Town or Johannesburg may study a UK Ltd for overseas contracts. The certificate does not create a CIPC company. External-company registration is a question only if section 23 applies.",
    docs: "الاسم كما في جواز السفر. بطاقة Smart ID وثيقة جنوب أفريقية، وليست بديلًا عن الجواز في فحص Companies House.",
    docsEn: "Use the issued passport name. A Smart ID is a South African identity document. It is not a passport substitute for the Companies House check.",
    banking: "حيث تشمل الباقة WorldFirst نساعد في إعداد الطلب وتقديمه. WorldFirst تقرر الأهلية، والإقامة في جنوب أفريقيا ليست ضمان حساب. والصرف عبر متعامل مصرح له لدى FinSurv.",
    bankingEn: "Where the package includes WorldFirst, we help prepare and submit the application. WorldFirst decides eligibility. South African residence is not an account guarantee. Exchange control runs through a FinSurv Authorised Dealer.",
    tip: "أبوستيل جنوب أفريقيا عبر DIRCO أو مسجّل المحكمة العليا حسب نوع الوثيقة. المستند البريطاني عبر FCDO. ولا يُعاد أبوستيل المحكمة العليا إلى DIRCO.",
    tipEn: "South African apostilles go through DIRCO or the High Court registrar, depending on the document. A UK document uses the FCDO. A High Court apostille is not sent back to DIRCO.",
  }),
  countryPage("kenya", "كينيا", "Kenya", {
    title: "شركة UK Ltd من كينيا | BRS ورقم PIN والتوثيق",
    titleEn: "UK Company Formation from Kenya | BRS, KRA PIN & Legalisation",
    why: "مؤسس في نيروبي أو مومباسا قد يدرس UK Ltd لعقود خارجية. الشهادة لا تُنشئ شركة لدى BRS، وتسجيل الشركة الأجنبية بنموذج FC1 يُسأل عنه فقط إذا كانت تزاول أعمالاً في كينيا بموجب المادة 974.",
    whyEn: "A founder in Nairobi or Mombasa may study a UK Ltd for overseas contracts. The certificate does not create a BRS company. Foreign-company Form FC1 is a question only if the company carries on business in Kenya under section 974.",
    docs: "الاسم كما في جواز السفر. رقم PIN لدى KRA والهوية الوطنية الكينية ليسا بديلًا عن الجواز، وليسا إلزاميين لفحص Companies House.",
    docsEn: "Use the issued passport name. A KRA PIN and a Kenyan national ID are not a passport substitute, and they are not compulsory for the Companies House check.",
    banking: "حيث تشمل الباقة WorldFirst نساعد في إعداد الطلب وتقديمه. WorldFirst تقرر الأهلية، والإقامة في كينيا ليست ضمان حساب.",
    bankingEn: "Where the package includes WorldFirst, we help prepare and submit the application. WorldFirst decides eligibility. Kenyan residence is not an account guarantee.",
    tip: "كينيا ليست طرفاً في اتفاقية الأبوستيل. الوثائق الكينية تُوثَّق لدى وزارة الخارجية عبر eCitizen، ثم التصديق القنصلي إذا طلبه المستلم. المستند البريطاني عبر FCDO.",
    tipEn: "Kenya is not an Apostille Convention party. Kenyan documents are authenticated by the Ministry of Foreign Affairs on eCitizen, then consular legalisation if the recipient requires it. A UK document uses the FCDO.",
  }),
  countryPage("argentina", "الأرجنتين", "Argentina", {
    title: "شركة UK Ltd من الأرجنتين | CUIT وIGJ وسوق الصرف",
    titleEn: "UK Company Formation from Argentina | CUIT, IGJ & FX Reality",
    why: "مؤسس في بوينس آيرس أو قرطبة قد يدرس UK Ltd لعقود خارجية. الشهادة لا تُنشئ CUIT أو CUIL. قيد الشركة الأجنبية لدى IGJ مقصور على CABA وبشروط المادتين 118 و123، والمقاطعات لها سجلاتها.",
    whyEn: "A founder in Buenos Aires or Córdoba may study a UK Ltd for overseas contracts. The certificate does not create a CUIT or a CUIL. IGJ foreign-company filing is CABA-scoped and conditional under articles 118 and 123. Other provinces use their own registries.",
    docs: "الاسم كما في جواز السفر. CUIT لدى ARCA وCUIL لدى ANSES معرّفان أرجنتينيان، وليسا بديلًا عن الجواز ولا يُطلبان لفحص Companies House.",
    docsEn: "Use the issued passport name. A CUIT at ARCA and a CUIL at ANSES are Argentine identifiers. Neither replaces a passport, and neither is compulsory for the Companies House check.",
    banking: "حيث تشمل الباقة WorldFirst نساعد في إعداد الطلب وتقديمه. WorldFirst تقرر الأهلية، والإقامة في الأرجنتين ليست ضمان حساب. والوصول إلى الصرف لدى BCRA مشروط حسب النص حتى 14 أيلول/سبتمبر 2026.",
    bankingEn: "Where the package includes WorldFirst, we help prepare and submit the application. WorldFirst decides eligibility. Argentine residence is not an account guarantee. BCRA FX access stays conditional under the text ordered to 14 September 2026.",
    tip: "الأرجنتين طرف في الأبوستيل منذ 18 شباط/فبراير 1988. الأوراق الأرجنتينية عبر الوزارة وكليات الكتّاب العدل المصرَّح لها، والقناة الإلكترونية حسب نوع المستند. المستند البريطاني عبر FCDO.",
    tipEn: "Argentina has been an Apostille Convention party since 18 February 1988. Argentine documents go through the Ministry and authorised notarial colleges. The electronic channel depends on the document. A UK document uses the FCDO.",
  }),
  countryPage("chile", "تشيلي", "Chile", {
    title: "شركة UK Ltd من تشيلي | RUT وRES والأبوستيل",
    titleEn: "UK Company Formation from Chile | RUT, RES & Apostille",
    why: "مؤسس في سانتياغو أو فالباريسو قد يدرس UK Ltd لعقود خارجية. الشهادة لا تُنشئ RUT ولا شركة عبر RES. والمنشأة الدائمة أو قيد الشركة الأجنبية لدى SII يُسألان فقط إذا أنشأت الوقائع ذلك.",
    whyEn: "A founder in Santiago or Valparaíso may study a UK Ltd for overseas contracts. The certificate does not create a RUT or a RES company. A permanent establishment or foreign-company RUT is a question only if the Chilean facts create one.",
    docs: "الاسم كما في جواز السفر. RUT وإخطار Iniciación de Actividades أداتان لدى SII، وليسا بديلًا عن الجواز ولا يُطلبان لفحص Companies House.",
    docsEn: "Use the issued passport name. A RUT and Iniciación de Actividades are SII tools. Neither replaces a passport, and neither is compulsory for the Companies House check.",
    banking: "حيث تشمل الباقة WorldFirst نساعد في إعداد الطلب وتقديمه. WorldFirst تقرر الأهلية، والإقامة في تشيلي ليست ضمان حساب.",
    bankingEn: "Where the package includes WorldFirst, we help prepare and submit the application. WorldFirst decides eligibility. Chilean residence is not an account guarantee.",
    tip: "أبوستيل تشيلي نافذ من 30 آب/أغسطس 2016. السلطات المختصة العدل والتعليم والصحة والسجل المدني، وليست الخارجية وحدها للوثائق العامة المحلية. المستند البريطاني عبر FCDO. ووكالة SII الأجنبية ما زالت تتبع تعليمات Formulario 4415 القنصلية والخارجية حتى يؤكد المستلم غير ذلك.",
    tipEn: "Chile’s apostille has been in force since 30 August 2016. Competent authorities are Justice, Education, Health and Registro Civil, not Foreign Affairs alone for domestic public documents. A UK document uses the FCDO. A foreign power for SII still follows the current Formulario 4415 consular and MinRel instructions unless the recipient confirms otherwise.",
  }),
  countryPage("colombia", "كولومبيا", "Colombia", {
    title: "شركة UK Ltd من كولومبيا | RUT وNIT والغرفة التجارية",
    titleEn: "UK Company Formation from Colombia | RUT, NIT & Cámara",
    why: "مؤسس في بوغوتا أو ميديلين قد يدرس UK Ltd لعقود خارجية. الشهادة لا تُنشئ RUT أو NIT. وقيد الفرع الأجنبي لدى الغرفة يُسأل عنه فقط إذا كانت الأعمال دائمة في كولومبيا.",
    whyEn: "A founder in Bogotá or Medellín may study a UK Ltd for overseas contracts. The certificate does not create a RUT or a NIT. A Cámara foreign branch is a question only if the company does business permanently in Colombia.",
    docs: "الاسم كما في جواز السفر. RUT وNIT لدى DIAN قد يرتبطان بالـcédula مع رقم تحقق، وليسا رقم جواز ولا يُطلبان لفحص Companies House.",
    docsEn: "Use the issued passport name. A DIAN RUT and NIT may be linked to the cédula, often with a verification digit. They are not a passport number and are not compulsory for the Companies House check.",
    banking: "حيث تشمل الباقة WorldFirst نساعد في إعداد الطلب وتقديمه. WorldFirst تقرر الأهلية، والإقامة في كولومبيا ليست ضمان حساب. وتصريح الصرف لدى BanRep واجب معلومات عبر IMC، وليس موافقة مصرفية.",
    bankingEn: "Where the package includes WorldFirst, we help prepare and submit the application. WorldFirst decides eligibility. Colombian residence is not an account guarantee. A BanRep FX declaration is an information duty through an IMC, not bank approval.",
    tip: "أبوستيل كولومبيا نافذ من 30 كانون الثاني/يناير 2001 عبر منصة Cancillería الإلكترونية. المستند البريطاني عبر FCDO. واتفاقية 2016 سارية من 13 كانون الأول/ديسمبر 2019 ولا تَعِد بنتيجة ضريبية.",
    tipEn: "Colombia’s apostille has been in force since 30 January 2001 through Cancillería’s online channel. A UK document uses the FCDO. The 2016 treaty has been in force since 13 December 2019 and does not promise a tax outcome.",
  }),
  countryPage("peru", "بيرو", "Peru", {
    title: "شركة UK Ltd من بيرو | RUC وSUNARP والأبوستيل",
    titleEn: "UK Company Formation from Peru | RUC, SUNARP & Apostille",
    why: "مؤسس في ليما أو أريكويبا قد يدرس UK Ltd لعقود خارجية. الشهادة لا تُنشئ RUC ولا شركة لدى SUNARP. وفرع الشركة الأجنبية يُسأل عنه فقط إذا تطلّب النشاط المحلي الفعلي ذلك.",
    whyEn: "A founder in Lima or Arequipa may study a UK Ltd for overseas contracts. The certificate does not create a RUC or a SUNARP company. A foreign-company branch is a question only if the actual local activity requires it.",
    docs: "الاسم كما في جواز السفر. RUC رقم مساهم لدى SUNAT من أحد عشر خانة، وليس بديلًا عن الجواز ولا يُطلب لفحص Companies House.",
    docsEn: "Use the issued passport name. A RUC is SUNAT’s eleven-digit taxpayer number. It is not a passport substitute and is not compulsory for the Companies House check.",
    banking: "حيث تشمل الباقة WorldFirst نساعد في إعداد الطلب وتقديمه. WorldFirst تقرر الأهلية، والإقامة في بيرو ليست ضمان حساب. والمادة 64 من الدستور تضمن حيازة العملة الأجنبية، ولا نخترع قيوداً لدى BCRP.",
    bankingEn: "Where the package includes WorldFirst, we help prepare and submit the application. WorldFirst decides eligibility. Living in Peru is not an account guarantee. Constitution Article 64 guarantees holding foreign currency. This page does not invent BCRP restrictions.",
    tip: "أبوستيل بيرو نافذ من 30 أيلول/سبتمبر 2010، والسلطة المختصة وزارة الخارجية. القناة الرقمية للمستندات العامة الموقَّعة إلكترونياً المؤهلة فقط. المستند البريطاني عبر FCDO. واتفاقية 2025 سارية من 21 كانون الثاني/يناير 2026 بآثار متدرّجة، وليست إعفاءً تلقائياً.",
    tipEn: "Peru’s apostille has been in force since 30 September 2010. The Ministry of Foreign Affairs is the competent authority. The digital channel is only for eligible electronically signed public documents. A UK document uses the FCDO. The 2025 treaty entered into force on 21 January 2026 with staggered effects, not an automatic exemption.",
  }),
  countryPage("germany", "ألمانيا", "Germany", {
    title: "شركة UK Ltd من ألمانيا | الإقامة الضريبية والأبوستيل",
    titleEn: "UK Company Formation from Germany | Tax Residence & Apostille",
    why: "مؤسس في لايبزيغ أو هامبورغ قد يدرس UK Ltd. الشهادة لا تغني عن التسجيل الألماني. ومكان الإدارة لا يجعل كل شركة بريطانية خاضعة تلقائياً للضريبة الألمانية.",
    whyEn: "A founder in Leipzig or Hamburg may study a UK Ltd. The certificate does not replace a German registration. Place of management does not automatically make every UK company a German taxpayer.",
    docs: "الاسم كما في جواز السفر، مع مقارنة السطر المرئي بالمنطقة المقروءة آلياً. ولا تُحوَّل الحروف المنقوطة بجدول عام.",
    docsEn: "Use the issued passport name and compare the visible line with the MRZ. Do not apply a universal umlaut conversion.",
    banking: "حيث تشمل الباقة WorldFirst نساعد في إعداد الطلب وتقديمه. WorldFirst تقرر الأهلية، والإقامة في ألمانيا ليست ضمان حساب.",
    bankingEn: "Where the package includes WorldFirst, we help prepare and submit the application. WorldFirst decides eligibility. Living in Germany is not an account guarantee.",
    tip: "أبوستيل الوثائق البريطانية عبر FCDO. والجهة الألمانية المختصة تختلف حسب الوثيقة، ولا توجد جهة واحدة لكل أبوستيل.",
    tipEn: "UK documents use the FCDO. The competent German apostille authority depends on the document. No single German office issues every apostille.",
  }),
  countryPage("malaysia", "ماليزيا", "Malaysia", {
    title: "شركة UK Ltd من ماليزيا | للمؤسسين الماليزيين",
    titleEn: "UK Company Formation from Malaysia | Malaysian Founders",
    why: "مؤسس في كوالالمبور أو سايبرجيا قد يدرس UK Ltd لعملاء خارجيين. الشهادة لا تنشئ Sdn Bhd ولا تسجيلاً لدى SSM. وتسجيل الشركة الأجنبية يُسأل عنه فقط إذا مورست أعمال في ماليزيا.",
    whyEn: "A founder in Kuala Lumpur or Cyberjaya may study a UK Ltd for overseas clients. The certificate does not create an Sdn Bhd or an SSM registration. A Malaysian foreign-company registration is a question only if business is carried on in Malaysia.",
    docs: "الاسم بترتيب الجواز أو MyKad، بما فيه bin أو binti. وMyKad ليس بديلاً تلقائياً عن الجواز لدى Companies House.",
    docsEn: "Use the passport or MyKad order, including bin or binti. A MyKad is not an automatic passport substitute for Companies House.",
    banking: "حيث تشمل الباقة WorldFirst نساعد في إعداد الطلب وتقديمه. WorldFirst تقرر الأهلية، والإقامة في ماليزيا ليست ضمان حساب.",
    bankingEn: "Where the package includes WorldFirst, we help prepare and submit the application. WorldFirst decides eligibility. Malaysian residence is not an account guarantee.",
    tip: "ماليزيا ليست طرفاً في اتفاقية الأبوستيل. المستندات الماليزية عبر تصديق وزارة الخارجية، والمستند البريطاني عبر خدمة التصديق البريطانية.",
    tipEn: "Malaysia is not an Apostille Convention party. Malaysian documents use Ministry of Foreign Affairs attestation. A UK document uses the UK legalisation service.",
  }),
  countryPage("portugal", "البرتغال", "Portugal", {
    title: "شركة UK Ltd من البرتغال | NIF وLda والأبوستيل",
    titleEn: "UK Company Formation from Portugal | NIF, Lda & Apostille",
    why: "مؤسس في لشبونة أو بورتو قد يدرس UK Ltd لعقود خارجية. الشهادة لا تُنشئ NIF ولا unipessoal Lda ولا نشاط عامل مستقل.",
    whyEn: "A founder in Lisbon or Porto may study a UK Ltd for overseas contracts. The certificate does not create a NIF, a unipessoal Lda, or independent-worker activity.",
    docs: "الاسم كما في الجواز مع العلامات البرتغالية والألقاب الكاملة. ولا يُحذف accent ليبدو الاسم إنجليزياً.",
    docsEn: "Use the issued passport name, including Portuguese accents and full surnames. Do not strip accents to invent an English name.",
    banking: "حيث تشمل الباقة WorldFirst نساعد في إعداد الطلب وتقديمه. WorldFirst تقرر الأهلية، والإقامة في البرتغال ليست ضمان حساب.",
    bankingEn: "Where the package includes WorldFirst, we help prepare and submit the application. WorldFirst decides eligibility. Living in Portugal is not an account guarantee.",
    tip: "أبوستيل البرتغال منذ 4 فبراير 1969 عبر مكتب المدعي العام والخدمات المفوَّضة. المستند البريطاني عبر مكتب التصديق البريطاني. والتنظيم الأوروبي لا يغطي شهادة Companies House.",
    tipEn: "Portugal’s apostille has applied since 4 February 1969 through the Prosecutor General’s Office and its delegated services. A UK document uses the UK Legalisation Office. The EU public-documents regulation does not cover a UK company certificate.",
  }),
];

export function localizeCountry(country: CountryPage, locale: SiteLocale) {
  const isEn = locale === "en";
  return {
    slug: country.slug,
    name: isEn ? country.nameEn : country.name,
    title: isEn ? country.titleEn : country.title,
    h1: isEn ? country.h1En : country.h1,
    category: isEn ? country.categoryEn : country.category,
    price: isEn ? country.priceEn : country.price,
    lead: isEn ? country.leadEn : country.lead,
    metaDescription: isEn ? country.metaDescriptionEn : country.metaDescription,
    sections: isEn ? country.sectionsEn : country.sections,
  };
}

export type LocalizedCountry = ReturnType<typeof localizeCountry>;

/** Localized country page; EN prefers deeper copy from `countries-en` when present. */
export function getCountry(
  slug: string,
  locale: SiteLocale = "ar",
): LocalizedCountry | null {
  const base = countries.find((c) => c.slug === slug);
  if (!base) return null;
  if (locale === "en") {
    // Prefer sectionsEn from countryPage() (unique GEO blocks). Optional
    // countries-en titles/leads can still refine SERP copy without restoring
    // the shared ACSP/annual boilerplate.
    const deep = countriesEnBySlug[slug];
    if (deep) {
      // Prefer countries-en SERP title/lead (pre deep-audit); keep GEO body from sectionsEn.
      return {
        slug: base.slug,
        name: base.nameEn,
        title: deep.title || base.titleEn,
        h1: base.h1En,
        category: base.categoryEn,
        price: base.priceEn,
        // Priority pages use the approved lead. Other EN pages keep the
        // countries-en SERP lead, which already carries the live price.
        lead: base.metaDescriptionEn ? base.leadEn : deep.lead || base.leadEn,
        metaDescription: base.metaDescriptionEn,
        sections: base.sectionsEn,
      };
    }
    return localizeCountry(base, "en");
  }
  return localizeCountry(base, "ar");
}

export const countrySlugs = countries.map((c) => c.slug);
