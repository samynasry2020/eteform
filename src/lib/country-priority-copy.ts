import type { ContentSection } from "@/components/site/content-page";
import type { SiteLocale } from "@/lib/locale";

/**
 * Approved original AR/EN body, FAQs and meta for the six priority country
 * pages (2026-11-05 pack). Titles and package prices stay on the existing
 * country records so SERP titles keep their live price source.
 */
export const PRIORITY_COUNTRY_SLUGS = [
  "egypt",
  "saudi",
  "uae",
  "kuwait",
  "qatar",
  "bahrain",
  "oman",
  "jordan",
  "morocco",
  "tunisia",
  "algeria",
  "india",
  "pakistan",
  "lebanon",
  "iraq",
  "turkey",
  "palestine",
  "nigeria",
  "philippines",
  "france",
  "spain",
  "italy",
  "singapore",
  "netherlands",
  "australia",
  "canada",
  "brazil",
  "mexico",
  "south-africa",
  "kenya",
  "argentina",
  "chile",
  "colombia",
  "peru",
  "germany",
  "malaysia",
  "portugal",
] as const;

export type PriorityCountrySlug = (typeof PRIORITY_COUNTRY_SLUGS)[number];

export type PriorityCountryCopy = {
  h1Ar: string;
  h1En: string;
  metaAr: string;
  metaEn: string;
  leadAr: string;
  leadEn: string;
  sectionsAr: ContentSection[];
  sectionsEn: ContentSection[];
  faqsAr: { id: string; question: string; answer: string }[];
  faqsEn: { id: string; question: string; answer: string }[];
  /** Optional exact-copy fields (used by /uae, item G; /egypt and /saudi, 10 Nov 2026). */
  titleAr?: string;
  titleEn?: string;
  introAr?: string[];
  introEn?: string[];
  closingAr?: ContentSection;
  closingEn?: ContentSection;
  faqTitleAr?: string;
  faqTitleEn?: string;
  /** Exact-copy WhatsApp prefill for the page's own CTA buttons (wa-links.json). */
  waPrefillAr?: string;
  waPrefillEn?: string;
  /** ISO date (YYYY-MM-DD) of the last real copy change; drives sitemap <lastmod>. */
  contentUpdated?: string;
};

export const priorityCountryCopy: Record<PriorityCountrySlug, PriorityCountryCopy> = {
  egypt: {
    contentUpdated: "2026-11-28",
    // Egypt/Saudi exact copy (10 Nov 2026): built only from drafts/egypt-saudi/page-egypt-*.final.md + meta.final.md + wa-links.json.
    titleAr: "من مصر: شركة UK Ltd عن بُعد — المستندات والخطوات",
    titleEn: "From Egypt: open a UK company remotely — documents and steps",
    h1Ar: "من مصر: شركة UK Ltd عن بُعد",
    h1En: "From Egypt: open a UK company remotely",
    metaAr: "من مصر عن بُعد: جواز مصري، إثبات عنوان، تحقق هوية ACSP، وعنوان مسجّل في لندن. الباقات من £450 (تحقق هوية مدير واحد بجواز ذي شريحة مشمول)، ورسم Companies House £100 منفصل.",
    metaEn: "From Egypt remotely: Egyptian passport, proof of address, ACSP identity check, London registered office. Packages from £450 (identity verification for one director with a chip passport included), £100 Companies House fee separate.",
    leadAr: "شركة UK Ltd لروّاد الأعمال في القاهرة والإسكندرية والجيزة وسائر محافظات مصر.",
    leadEn: "UK Ltd formation for founders in Cairo, Alexandria, Giza and anywhere else in Egypt.",
    introAr: ["نعم، يمكنك تأسيس شركة في بريطانيا من مصر عن بُعد، دون أن تسافر إلى بريطانيا في أي مرحلة. يتحقق كل مدير ومالك من هويته عبر الإنترنت، ونقدّم نحن طلب التأسيس إلى Companies House. ولا بد لكل شركة بريطانية من عنوان مسجّل داخل بريطانيا، والعنوان المسجّل في لندن مشمول في السنة الأولى.", "إذا كنت مؤسساً وحيداً بجواز إلكتروني بشريحة على باقة البداية، فالرسوم: الباقة £450 (تحقق هوية مدير واحد بجواز ذي شريحة مشمول)، ورسم Companies House £100. ويستغرق التحقق بجواز فيه شريحة عادةً نحو ساعة، وبعد اكتمال الملف الشركة عادةً تُسجّل خلال 24 ساعة حسب GOV.UK. وهذه مدد معتادة وليست ضماناً.", "إيتيفورم (Eteform.com Ltd) مزوّد خدمات مؤسسية مسجّل (ACSP)، ويخضع لإشراف HMRC في مكافحة غسل الأموال (رقم التسجيل XTML00000224050). رقم الشركة لدى Companies House هو 09613257، وهي مسجّلة منذ عام 2015.", "[ابدأ تأسيس شركتك من £450](/order) · [اسألنا على واتساب](/api/track/wa?msg=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%D8%8C+%D8%A3%D8%B1%D9%8A%D8%AF+%D8%AA%D8%A3%D8%B3%D9%8A%D8%B3+%D8%B4%D8%B1%D9%83%D8%A9+%D8%A8%D8%B1%D9%8A%D8%B7%D8%A7%D9%86%D9%8A%D8%A9+%D9%88%D8%A3%D9%86%D8%A7+%D9%81%D9%8A+%D9%85%D8%B5%D8%B1.%0A%D9%86%D8%B4%D8%A7%D8%B7+%D8%A7%D9%84%D8%B4%D8%B1%D9%83%D8%A9%3A%0A%D8%B9%D8%AF%D8%AF+%D8%A7%D9%84%D9%85%D8%AF%D9%8A%D8%B1%D9%8A%D9%86+%D9%88%D8%A7%D9%84%D9%85%D9%84%D8%A7%D9%83%3A%0A%D9%85%D8%AA%D9%89+%D8%A3%D8%AD%D8%AA%D8%A7%D8%AC+%D8%A7%D9%84%D8%B4%D8%B1%D9%83%D8%A9%3A&locale=ar&src=egypt&utm_source=whatsapp&utm_medium=site_cta&utm_campaign=egypt)"],
    introEn: ["Yes, you can form a UK limited company while living in Egypt, and you don't need to travel to Britain at any point. Each director and owner verifies their identity online, and we file the company with Companies House. Every UK company must have a registered office in the UK; a London one is included for the first year.", "For one founder with a chip e-passport on our Starter package, the fees are the £450 package fee (identity verification for one director with a chip passport included) and the £100 Companies House fee. With a chip passport, the identity check usually takes about an hour. Once the file is complete, the company is usually registered within 24 hours (per GOV.UK). Those are typical times, not guarantees.", "Eteform.com Ltd is a registered ACSP, supervised by HMRC for anti-money laundering (XTML00000224050). UK company number 09613257, registered since 2015.", "[Start my company from £450](/en/order) · [Ask us on WhatsApp](/api/track/wa?msg=Hi%2C+I%27d+like+to+form+a+UK+company+from+Egypt.%0ABusiness+activity%3A%0ANumber+of+directors+and+owners%3A%0AWhen+I+need+the+company%3A&locale=en&src=egypt&utm_source=whatsapp&utm_medium=site_cta&utm_campaign=egypt)"],
    sectionsAr: [{"title": "لمن هذه الصفحة؟","paragraphs": ["هذه الصفحة لمن يعيش في مصر ويريد شركة بريطانية محدودة، وخاصة من يتعامل مع عملاء أو منصات خارج مصر. تخيّل مبرمجاً في مدينة نصر، عملاؤه شركة ناشئة في مانشستر ووكالة في أمستردام، ويُطلب منه كثيراً تقديم شركة يمكن البحث عنها في سجل عام. أو متجراً إلكترونياً صغيراً في الإسكندرية يريد أن يتقدّم للبيع لعملاء في بريطانيا. هذه أمثلة للتوضيح وليست قصص عملاء. ومنصات مثل Shopify أو Stripe أو أمازون تُجري مراجعاتها الخاصة وتتخذ قرارها بنفسها.","وكونك مصرياً لا يغيّر شيئاً في الإجراءات. فقواعد تأسيس الشركة البريطانية لا تشترط أن يقيم المدير في بريطانيا، ولا أن يحمل الجنسية البريطانية أو تأشيرة. ويمر كل مدير وكل شخص ذي سيطرة كبيرة بالتحقق نفسه لدى Companies House، أياً كان جوازه.","وإن كنت مصرياً تعيش في السعودية أو الإمارات، فاقرأ صفحة البلد الذي تقيم فيه: [السعودية](/saudi) أو [الإمارات](/uae)، لأن إثبات العنوان يتبع مكان سكنك لا جنسية جوازك. وتجد بقية الدول في صفحة [الشركة البريطانية من أي بلد](/uk-ltd-for-arabs). وخطوات التأسيس والمدة مشروحة في [خطوات التسجيل لدى Companies House](/uk-company-formation)، وتكلفة السنة الأولى في [صفحة التكلفة](/uk-company-formation-cost)."]},{"title": "الخطوات من أول رسالة حتى شهادة التأسيس","paragraphs": ["الترتيب ثابت: بعد الدفع تبدأ مراجعة البيانات والتحقق من الهوية ثم التقديم لـ Companies House.","أولاً، أرسل لنا الاسم الذي تريده للشركة. نتأكد من توفره قبل أن تدفع أي شيء، ونتفق معك على رموز النشاط (SIC) التي تصف عمل الشركة الفعلي. اكتب النشاط بوضوح، مثل «تطوير برمجيات لعملاء خارج مصر»، لأن البنوك ومزوّدي الدفع سيقارنونه لاحقاً بموقعك وفواتيرك.","ثم يُدفع مبلغ الطلب كاملاً، وتعرض صفحة الطلب الإجمالي الكامل قبل أن تدفع.","بعد الدفع يتحقق كل مدير ومالك من هويته عبر رابط آمن نرسله إليه. ستحتاج إلى جواز السفر، وصورة حيّة لوجهك تُلتقط أثناء التحقق، ومستند واحد يثبت عنوان سكنك في مصر، باسمك ومؤرخ خلال آخر 3 أشهر للتحقق الخاص بنا، مثل فاتورة خدمات أو كشف حساب بنكي. وإن فضّلت أن تتحقق بنفسك عبر GOV.UK ثم ترسل لنا رمزك الشخصي لدى Companies House، فلا مانع. وبعد اكتمال التحقق من الهوية نُعدّ طلب التأسيس ونقدّمه إلى Companies House.","وبعد تسجيل الشركة تصلك شهادة التأسيس والمستندات الأساسية على بريدك الإلكتروني وفي حسابك لدينا.","وأخيراً ترسل HMRC الرقم الضريبي للشركة (UTR) بالبريد إلى عنوانها المسجّل في بريطانيا، عادةً بعد نحو 15 يوماً من التأسيس. وإن كانت شركتك تستخدم العنوان المسجّل في لندن، نمسح الخطاب ضوئياً ونرسله إليك إلكترونياً، كما نفعل مع كل خطاب يصل إليه من Companies House أو HMRC.","وإن كان عقد أو طلب تسجيل على منصة ينتظر رقم الشركة، فهناك مسار اختياري [للتأسيس في اليوم نفسه](/service/same-day) بـ £156. يعمل هذا المسار في أيام عمل Companies House فقط، لملف مكتمل انتهى فيه التحقق من الهوية قبل الموعد النهائي، وهو عادةً الساعة 3 عصراً بتوقيت بريطانيا. والملف الذي يفوته الموعد يُقدَّم في يوم العمل التالي. أما موعد صدور الشهادة فيعود إلى Companies House، ولذلك فالتأسيس في اليوم نفسه ليس مضموناً."]},{"title": "كم تكلف؟","paragraphs": ["رسوم الخدمة تبدأ من £450، ورسوم Companies House £100 منفصلة، وتحقق الهوية (تحقق مدير واحد بجواز ذي شريحة مشمول في الباقة؛ £30 لكل شخص إضافي، و£120 للجواز بلا شريحة). التفصيل الكامل للسنة الأولى في [صفحة التكلفة](/uk-company-formation-cost)، ومقارنة الباقات في [الباقات](/packages)."],"paragraphsAfter": ["[ابدأ تأسيس شركتك من £450](/order) · [اسألنا على واتساب](/api/track/wa?msg=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%D8%8C+%D8%A3%D8%B1%D9%8A%D8%AF+%D8%AA%D8%A3%D8%B3%D9%8A%D8%B3+%D8%B4%D8%B1%D9%83%D8%A9+%D8%A8%D8%B1%D9%8A%D8%B7%D8%A7%D9%86%D9%8A%D8%A9+%D9%88%D8%A3%D9%86%D8%A7+%D9%81%D9%8A+%D9%85%D8%B5%D8%B1.%0A%D9%86%D8%B4%D8%A7%D8%B7+%D8%A7%D9%84%D8%B4%D8%B1%D9%83%D8%A9%3A%0A%D8%B9%D8%AF%D8%AF+%D8%A7%D9%84%D9%85%D8%AF%D9%8A%D8%B1%D9%8A%D9%86+%D9%88%D8%A7%D9%84%D9%85%D9%84%D8%A7%D9%83%3A%0A%D9%85%D8%AA%D9%89+%D8%A3%D8%AD%D8%AA%D8%A7%D8%AC+%D8%A7%D9%84%D8%B4%D8%B1%D9%83%D8%A9%3A&locale=ar&src=egypt&utm_source=whatsapp&utm_medium=site_cta&utm_campaign=egypt)"]},{"title": "المستندات المطلوبة من مصر","paragraphs": [],"bullets": ["جواز سفر ساري لكل مدير ومالك. نعتمد على جواز السفر، وبطاقة الرقم القومي قد تساعد أحياناً في مطابقة هجاء الاسم لكنها لا تغني عن الجواز، فاسألنا قبل الاعتماد عليها.","إثبات عنوان سكنك في مصر: مستند واحد باسمك، مثل فاتورة خدمات أو كشف حساب بنكي، مؤرخ خلال آخر 3 أشهر للتحقق الخاص بنا ويُظهر عنوانك الحالي.","اسمك بالحروف اللاتينية كما هو في جوازك تماماً. كثيراً ما يُكتب الاسم الواحد بأكثر من طريقة في المستندات المصرية، مثل Mohamed وMohammed، أو Abdelrahman وAbd El Rahman. فإن اختلف هجاء اسمك بين مستنداتك، نبّهنا مبكراً لننظر في الأمر قبل التقديم.","وصف مختصر وصادق لنشاط الشركة، واسمان أو ثلاثة مقترحة للشركة بالإنجليزية."],"paragraphsAfter": ["وإن كان إثبات العنوان بالعربية فقط، فأرسله إلينا أولاً وسنخبرك هل يصلح كما هو. فالترجمة ليست مطلوبة تلقائياً، وإن احتجت إليها فراجع صفحة [الترجمة المعتمدة](/certified-translation)."]},{"title": "التحقق من الهوية وأنت في مصر","paragraphs": ["صار التحقق من الهوية شرطاً قانونياً لكل من يؤسس شركة بريطانية أو يديرها أو يملكها أو يسيطر عليها. وتوضح Companies House أن بإمكانك الاستعانة بمزوّد خدمات مؤسسية مسجّل للتحقق من هويتك من أي دولة، فلا تحتاج إلى التعامل مع تطبيق GOV.UK وحدك.","ولأن إيتيفورم (Eteform.com Ltd) مزوّد خدمات مؤسسية مسجّل (ACSP)، ويخضع لإشراف HMRC في مكافحة غسل الأموال (رقم التسجيل XTML00000224050)، نستطيع إجراء التحقق نيابة عنك، حتى بجواز بلا شريحة. بعدها تحصل على رمز شخصي (Personal Code) مرتبط بك أنت لا بالشركة، وستحتاجه لاحقاً، ومن ذلك عند تقديم بيان التأكيد.","وإن تحققت بنفسك عبر GOV.UK، فهناك أمران يتعثر فيهما كثيرون. خيار الرسائل النصية في GOV.UK One Login يحتاج إلى رقم جوال بريطاني، فالأسهل من مصر أن تستخدم تطبيق مصادقة على هاتفك. وقد لا تعمل خطوة الكاميرا على بعض الهواتف القديمة، وغالباً يحل الهاتف الأحدث المشكلة. ودليل [التحقق من الهوية](/verify-identity) يشرح كل شاشة.","وإن كنتم شركاء، فانتبهوا لمن يُعدّ شخصاً ذا سيطرة كبيرة (PSC). أوضح حالة هي من يملك أكثر من 25% من الأسهم أو حقوق التصويت، وكل واحد من هؤلاء يجب أن يتحقق من هويته. وإن كانت شركة مصرية هي التي ستملك الشركة البريطانية، فأخبرنا قبل الطلب، لأن ذلك يغيّر من يجب ذكره والمستندات التي نحتاجها."]},{"title": "شركتك البريطانية ومصر: أمران منفصلان","paragraphs": ["الشركة البريطانية المحدودة تُسجَّل لدى Companies House، ولا بد أن يبقى لها عنوان مسجّل داخل بريطانيا. ويمكن أن يقيم مديروها في أي مكان، فإدارتها من القاهرة أمر طبيعي.","لكنها لا تسجّلك في مصر. فإن كان النشاط الذي تمارسه داخل مصر يحتاج إلى سجل تجاري أو ترخيص مصري، فالشركة البريطانية لا تغني عنه. ومعرفة ما إذا كان نشاطك يحتاج إليه سؤال لمحامٍ أو محاسب في مصر. نحن نؤسس الشركات البريطانية، أما التسجيل في مصر فإجراء منفصل لدى الجهات المصرية."]},{"title": "الضرائب حين تعيش في مصر وتملك شركة بريطانية","paragraphs": ["في الجانب البريطاني، الشركة المؤسسة في بريطانيا تُعدّ، مع استثناءات محددة، مقيمة فيها ضريبياً. وتتعامل مع ضريبة الشركات، وترسل HMRC الرقم الضريبي إلى العنوان المسجّل، ويجب تقديم الإقرار الضريبي للشركة كل سنة حتى لو خسرت أو لم تكن عليها ضريبة.","وفي الجانب المصري، تدور الأسئلة حولك أنت وحول المكان الذي تُدار منه الشركة فعلاً: كيف يُعامَل الراتب أو الأرباح التي تسحبها، وهل لمصر شأن بأرباح الشركة. وبين بريطانيا ومصر اتفاقية لتجنب الازدواج الضريبي، سارية منذ عام 1980 ونصها منشور على GOV.UK. أما كيف تنطبق على وضعك، فهذا سؤال لمستشار ضريبي في مصر، ويُفضَّل أن تسأله قبل أول تحويل. نحن نؤسس الشركة، لكننا لا نقدّم استشارات ضريبية، والشركة البريطانية ليست وسيلة للتهرب من الضرائب في أي مكان.","وأياً كان الجواب، فهناك عادة عملية تفيدك من اليوم الأول: افصل فواتير الشركة وإيصالاتها وحساباتها البنكية عن حساباتك الشخصية."]},{"title": "الحساب البنكي واستلام المدفوعات","paragraphs": ["الشركة البريطانية لا تأتي ومعها حساب بنكي، ولا تحتاج إلى حساب لتسجيلها. ومن باقة المؤسس (Founder) فما فوق، نساعدك بعد التأسيس في إعداد طلب حساب أعمال لدى WorldFirst وتقديمه. وتتخذ WorldFirst قرار الأهلية والموافقة بنفسها، ولا يمكننا ضمان النتيجة.","والترتيب المنطقي: شهادة التأسيس والعنوان المسجّل، ثم طلب الحساب، ثم موقع أو صفحة تعريفية تطابق النشاط المسجّل، ثم بوابة الدفع. ومنصات الدفع مثل Stripe وPayPal تراجع الشركة ومكان إقامة مديريها، وكل منها يتخذ قراره بنفسه. وتشرح صفحة [مسار Stripe](/stripe-path) ما يُطلب عادةً.","كثير من المؤسسين في مصر يسألون عن وصول أرباح أو مدفوعات عملاء إلى حساب محلي بالدولار أو الجنيه. ذلك مسار منفصل عن التأسيس: يعتمد على مزوّد الحساب التجاري (مثل WorldFirst إن قُبل الطلب)، وعلى سياسات بنكك المصري وحدود التحويل والسويفت، وعلى ما إذا كانت المنصة تدفع إلى حساب الشركة لا إلى حسابك الشخصي. لا نعد بطريقة تحويل بعينها؛ اسأل المزوّد وبنكك قبل أن تعتمد على توقيت أو سعر صرف.","أما دفع أتعاب إيتيفورم من مصر فغالباً عبر البطاقة أو التحويل حسب ما يظهر في صفحة الدفع وقت الطلب؛ إن احتجت مساعدة في اختيار طريقة الدفع المتاحة لك، راسلنا على واتساب قبل الدفع. التفصيل التشغيلي لمسار الدفع الدولي بعد التأسيس على [مسار Stripe](/stripe-path)."]},{"title": "ما الذي لا تمنحك إياه الشركة البريطانية؟","paragraphs": ["ليست تأشيرة. امتلاك شركة بريطانية أو إدارتها لا يمنحك حق الإقامة أو العمل في بريطانيا. وأداة التحقق من التأشيرات على GOV.UK تبيّن المسارات التي قد تنطبق عليك."]},{"title": "استخدام مستندات الشركة في مصر","paragraphs": ["مصر غير مدرجة ضمن أطراف اتفاقية لاهاي للأبوستيل في جدول حالة الاتفاقية الرسمي. فإذا طلب بنك أو جهة في مصر مستنداً بريطانياً للشركة، مثل شهادة التأسيس، فالمعتاد تصديقه من الخارجية البريطانية (FCDO)، ثم أي خطوة قنصلية تطلبها الجهة المستلمة. وتختلف المتطلبات من جهة لأخرى، فاسألها مسبقاً عن الخطوات التي تحتاجها بالضبط وترتيبها. وكثير من المنصات الإلكترونية لا تطلب شيئاً من هذا. وتشرح صفحة [تصديق المستندات](/document-legalisation) الخطوة البريطانية، ويمكننا مساعدتك فيها."]},{"title": "فواتيرك لعملاء خارج مصر","paragraphs": ["حين تبدأ شركتك البريطانية في إصدار الفواتير، تحدد GOV.UK ما يجب أن تحمله كل فاتورة: رقماً تعريفياً فريداً، واسم الشركة وعنوانها وبيانات التواصل، واسم العميل وعنوانه، ووصفاً واضحاً لما تحاسب عليه، وتاريخ تقديم الخدمة وتاريخ الفاتورة، ثم المبلغ والإجمالي المستحق.","ولأن شركتك محدودة المسؤولية، يُكتب اسمها كاملاً كما ورد في شهادة التأسيس، لا اسماً مختصراً ولا اسمك الشخصي. وإذا قررت أن تذكر أسماء المديرين على الفاتورة، فاذكرهم جميعاً لا واحداً منهم فقط.","هذا يهم من يعمل من مصر مع عميل في لندن أو برلين أو دبي، لأن الفاتورة الصادرة باسم الشركة هي ما يربط الدفعة بالكيان البريطاني."]},{"title": "بعد التأسيس","paragraphs": ["في السنة الأولى بعض المواعيد الثابتة، أينما كنت تعيش.","يُقدَّم بيان التأكيد مرة على الأقل كل 12 شهراً، ورسمه الحكومي لدى Companies House £50 عند تقديمه إلكترونياً، ولا تستطيع الشركة تقديمه قبل أن يتحقق جميع مديريها من هوياتهم. والحسابات السنوية الأولى مستحقة بعد 21 شهراً من التسجيل، ثم بعد 9 أشهر من نهاية كل سنة مالية. ويمكننا إعداد بيان التأكيد والحسابات وتقديمها نيابة عنك، ونخبرك بالتكلفة قبل أن تلتزم بشيء.","العنوان المسجّل في لندن مشمول في السنة الأولى. وهو العنوان الرسمي للشركة الذي تصل إليه خطابات Companies House وHMRC، فنمسحها ضوئياً ونرسلها إليك إلكترونياً. وبعد السنة الأولى تجدده معنا أو تعيّن عنواناً بريطانياً آخر، لكن لا بد أن يكون للشركة عنوان مسجّل دائماً.","وعنوان المراسلات الخاص بك كمدير هو ما يظهر في السجل العام لدى Companies House. فإن لم تُرد أن يظهر عنوان سكنك في مصر هناك، فباقة المؤسس وما فوقها تتضمن عنوان مراسلات للمدير في لندن. وإن احتجت لاحقاً إلى عنوان تجاري في بريطانيا لموقعك وفواتيرك ومراسلات أعمالك الأخرى، فهذا هو [المكتب الافتراضي](/service/virtual-office) الذي تتضمنه باقة الأعمال. وتعرض [صفحة الباقات](/packages) ما تشمله كل باقة."]}],
    sectionsEn: [{"title": "Who this page is for","paragraphs": ["This page is for people based in Egypt who want a UK limited company, especially if they work with clients or platforms outside Egypt. Think of a back-end developer in Nasr City, working for a start-up in Manchester and an agency in Amsterdam, who keeps being asked for a company that can be looked up on a public register. Or a small online store in Alexandria that wants to apply to sell to UK customers. These are illustrations, not client stories. Platforms such as Shopify, Stripe or Amazon run their own checks and make their own decisions.","Being Egyptian doesn't make the process any different. The rules for forming a UK company don't require directors to live in the UK, hold British nationality or have a UK visa. Every director and every person with significant control goes through the same Companies House identity check, whatever their passport.","If you're Egyptian but living in Saudi Arabia or the UAE, read the page for the country you live in: [Saudi Arabia](/en/saudi) or [the UAE](/en/uae). Proof of address follows where you live, not your passport. Other countries are covered under [UK Ltd from any country](/en/uk-ltd-for-arabs). The general process and timing are on [Companies House registration steps](/en/uk-company-formation), and year-1 fees are on [UK company formation cost](/en/uk-company-formation-cost)."]},{"title": "The steps, from first message to certificate","paragraphs": ["The order doesn't change: after payment, the review of details and identity verification begins, then the submission to Companies House.","First, send us the name you want. We check it's available before you pay anything, and we agree the SIC codes that describe what the company will really do. Write the activity plainly, for example \"software development for overseas clients\". Banks and payment providers will later compare it with your website and your invoices.","Then the order is paid in full, and the order page shows the full total before you pay.","After payment, each director and owner verifies their identity through a secure link we send. You'll need your passport, a live photo of your face taken during the check, and one proof of your home address in Egypt, in your name and dated within the last 3 months for our check, such as a utility bill or bank statement. If you'd rather verify yourself on GOV.UK and send us your Companies House personal code, that's fine too. Once the identity checks are complete, we prepare the incorporation form and file it with Companies House.","Once the company is registered, the certificate of incorporation and core documents arrive by email and in your client area.","After that, HMRC posts the company's tax reference, the UTR, to the UK registered office, usually about 15 days after incorporation. If your company uses our London registered office, we scan the letter and send it to you digitally, as we do with every Companies House and HMRC letter that arrives there.","If a contract or a platform application is waiting on the company number, there's an optional [same-day incorporation](/en/service/same-day) path for £156. It runs on Companies House business days only, for a complete file with the identity checks done before the cut-off, which is usually 3pm UK time. A file that misses the window is filed on the next business day. When the certificate is issued is up to Companies House, so same-day timing isn't guaranteed."]},{"title": "What it costs","paragraphs": ["Service fees start at £450. The Companies House fee (£100) and identity checks (one director with a chip passport included in the package; £30 per additional person, £120 without a chip) are separate. Full year-1 breakdown: [UK company formation cost](/en/uk-company-formation-cost). Tier comparison: [packages](/en/packages)."],"paragraphsAfter": ["[Start my company from £450](/en/order) · [Ask us on WhatsApp](/api/track/wa?msg=Hi%2C+I%27d+like+to+form+a+UK+company+from+Egypt.%0ABusiness+activity%3A%0ANumber+of+directors+and+owners%3A%0AWhen+I+need+the+company%3A&locale=en&src=egypt&utm_source=whatsapp&utm_medium=site_cta&utm_campaign=egypt)"]},{"title": "Documents from Egypt: what to have ready","paragraphs": [],"bullets": ["A valid passport for each director and owner. We work from the passport. Your national ID card can sometimes help match the spelling of a name, but it doesn't replace the passport, so ask us before relying on it.","Proof of your home address in Egypt: one document in your own name, such as a utility bill or bank statement, dated within the last 3 months (for our check) and showing your current address.","Your name in Latin letters, exactly as it is in your passport. Egyptian documents often spell the same name in different ways: Mohamed or Mohammed, Abdelrahman or Abd El Rahman. If yours don't match, tell us early so we can look at it before filing.","A short, honest description of the business and two or three possible company names in English."],"paragraphsAfter": ["If your proof of address is in Arabic only, send it to us first and we'll tell you whether it works as it is. A translation isn't automatically needed. If one is, see [certified translation](/en/certified-translation)."]},{"title": "Identity checks from Egypt","paragraphs": ["Identity verification is a legal requirement for anyone who sets up, runs, owns or controls a UK company. Companies House says you can use an authorised agent to verify you from any country, which saves you dealing with the GOV.UK app on your own.","Eteform.com Ltd is a registered ACSP, supervised by HMRC for anti-money laundering (XTML00000224050), so we can carry out the check for you, including for passports without a chip. You then receive a personal code. It belongs to you, not to the company, and you'll need it again later, including when the confirmation statement is filed.","If you verify yourself on GOV.UK, two things tend to trip people up. The text-message option in GOV.UK One Login needs a UK mobile number, so an authenticator app is the easier choice from Egypt. And the camera step may fail on some older phones; a newer phone usually fixes it. The [identity verification guide](/en/verify-identity) walks through each screen.","With partners, check who counts as a person with significant control. The most common case is anyone holding more than 25% of the shares or voting rights, and each of them has to verify. If an Egyptian company rather than a person will own the UK company, tell us before you order, because that changes who has to be named and which documents we need."]},{"title": "Your UK company and Egypt: two separate things","paragraphs": ["A UK limited company is registered with Companies House and must keep a registered office in the UK. Its directors can live anywhere, so running it from Cairo is normal.","What it doesn't do is register you in Egypt. If the work you do inside Egypt needs an Egyptian commercial registration or licence, the UK company doesn't replace it. Whether your activity needs one is a question for an Egyptian lawyer or accountant. We form UK companies; Egyptian registration is a separate process with the Egyptian authorities."]},{"title": "Tax when you live in Egypt and own a UK company","paragraphs": ["On the UK side, a company incorporated in the UK is, with certain exceptions, UK resident for tax. It deals with Corporation Tax, HMRC posts the UTR to the registered office, and a company tax return is due every year, even when the company makes a loss or owes nothing.","On the Egyptian side, the questions are about you and about where the company is really run from: how the salary or dividends you take are treated, and whether Egypt has any claim on the company's profits. The UK and Egypt have a double taxation convention, in force since 1980 and published on GOV.UK. How it applies to you is a question for an Egyptian tax adviser, and it's worth asking before the first money comes home. We form the company, but we don't give tax advice, and a UK company isn't a way to avoid tax anywhere.","A practical habit helps whatever the answer: keep the company's invoices, receipts and bank records apart from your personal accounts from day one."]},{"title": "Banking and getting paid","paragraphs": ["A UK company doesn't come with a bank account, and you don't need one to register it. From the Founder package upward, once the company exists, we help you prepare and submit a WorldFirst business account application. WorldFirst decides on eligibility and approval, and we can't guarantee the outcome.","A sensible order is: certificate and registered office, then the account application, then a website or profile that matches the activity you registered, then the payment gateway. Payment platforms such as Stripe and PayPal run their own checks on the company and on where its directors live, and each makes its own decision. The [Stripe path page](/en/stripe-path) covers what usually comes up.","Many founders in Egypt ask how profits or client payouts reach a local USD or EGP account. That is separate from formation: it depends on the business-account provider (such as WorldFirst if the application is approved), on your Egyptian bank’s transfer and SWIFT rules, and on whether the platform pays the company account rather than your personal one. We do not promise a specific transfer method; ask the provider and your bank before you rely on a timing or exchange rate.","Paying Eteform fees from Egypt is usually by the card or transfer options shown at checkout. If you need help choosing a method available to you, message us on WhatsApp before you pay. Operational detail for the international payment path after formation is on the [Stripe path](/en/stripe-path)."]},{"title": "What a UK company won't do for you","paragraphs": ["It isn't a visa. Owning or running a UK company gives you no right to live or work in the UK. GOV.UK's visa checker shows which routes, if any, apply to you."]},{"title": "Using your UK company documents in Egypt","paragraphs": ["Egypt isn't listed as a party to the Hague Apostille Convention on the convention's official status table. If an Egyptian bank or authority asks for a UK company document, such as your certificate of incorporation, it will normally need UK legalisation by the FCDO, followed by whatever consular step the receiving body asks for. Requirements differ from one recipient to the next, so ask them exactly what they need, and in what order, before you start. Many online platforms don't ask for any of this. Our [document legalisation page](/en/document-legalisation) covers the UK step, and we can help with it."]},{"title": "Invoicing clients outside Egypt","paragraphs": ["Once the UK company starts billing, GOV.UK sets out what each invoice has to show: a unique identification number, the company name, address and contact details, the customer's name and address, a clear description of what you are charging for, the date the service was supplied, the invoice date, the amount and the total due.","Because yours is a limited company, the name on the invoice is the full name exactly as it appears on the certificate of incorporation, not a short trading name and not your own name. If you decide to show directors' names on your invoices, you have to show all of them.","This matters when you work from Cairo for a client in London, Berlin or Dubai, because the invoice in the company's name is what ties the payment to the UK company."]},{"title": "After incorporation","paragraphs": ["A few deadlines apply in the first year, wherever you live.","The confirmation statement is due at least once every 12 months. Companies House charges a government fee of £50 to file it online, and the company can't file it until all of its directors have verified their identity. The first annual accounts are due 21 months after the company is registered, and 9 months after each year end after that. We can prepare and file the confirmation statement and the accounts for you, and we'll tell you the cost before you commit.","The London registered office is included for the first year. It's the company's official address, where Companies House and HMRC letters arrive, and we scan them and send them to you digitally. After the first year you can renew it with us or appoint another UK address, but the company must always have one.","Your service address as a director is what appears on the public Companies House register. If you'd rather not show your home address in Egypt there, the Founder package and above include a London director service address. If you later need a UK trading address for your website, invoices and other business mail, that's our [virtual office](/en/service/virtual-office), which comes with the Business package. The [packages page](/en/packages) shows what each package includes."]}],
    closingAr: {"title": "ابدأ تأسيس شركتك البريطانية من مصر", "paragraphs": ["راسلنا على واتساب بالاسم المقترح لشركتك، وماذا تبيع، وعدد المديرين والملاك، ومتى تحتاج إلى الشركة. سنتأكد من توفر الاسم قبل أن تدفع أي شيء. نرد على واتساب خلال ساعات العمل في بريطانيا، بالعربية أو الإنجليزية: +44 7418 316616.", "[ابدأ تأسيس شركتك من £450](/order) · [اسألنا على واتساب](/api/track/wa?msg=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%D8%8C+%D8%A3%D8%B1%D9%8A%D8%AF+%D8%AA%D8%A3%D8%B3%D9%8A%D8%B3+%D8%B4%D8%B1%D9%83%D8%A9+%D8%A8%D8%B1%D9%8A%D8%B7%D8%A7%D9%86%D9%8A%D8%A9+%D9%88%D8%A3%D9%86%D8%A7+%D9%81%D9%8A+%D9%85%D8%B5%D8%B1.%0A%D9%86%D8%B4%D8%A7%D8%B7+%D8%A7%D9%84%D8%B4%D8%B1%D9%83%D8%A9%3A%0A%D8%B9%D8%AF%D8%AF+%D8%A7%D9%84%D9%85%D8%AF%D9%8A%D8%B1%D9%8A%D9%86+%D9%88%D8%A7%D9%84%D9%85%D9%84%D8%A7%D9%83%3A%0A%D9%85%D8%AA%D9%89+%D8%A3%D8%AD%D8%AA%D8%A7%D8%AC+%D8%A7%D9%84%D8%B4%D8%B1%D9%83%D8%A9%3A&locale=ar&src=egypt&utm_source=whatsapp&utm_medium=site_cta&utm_campaign=egypt)"]},
    closingEn: {"title": "Start your UK company from Egypt", "paragraphs": ["Message us on WhatsApp with your proposed company name, what you sell, how many directors and owners there will be, and when you need the company. We'll check the name is available before you pay anything. We reply on WhatsApp during UK business hours, in Arabic or English: +44 7418 316616.", "[Start my company from £450](/en/order) · [Ask us on WhatsApp](/api/track/wa?msg=Hi%2C+I%27d+like+to+form+a+UK+company+from+Egypt.%0ABusiness+activity%3A%0ANumber+of+directors+and+owners%3A%0AWhen+I+need+the+company%3A&locale=en&src=egypt&utm_source=whatsapp&utm_medium=site_cta&utm_campaign=egypt)"]},
    faqTitleAr: "أسئلة شائعة",
    faqTitleEn: "Frequently asked questions",
    waPrefillAr: "مرحباً، أريد تسجيل شركة Ltd وأنا في مصر.\nنشاط الشركة:\nعدد المديرين والملاك:\nمتى أحتاج الشركة:",
    waPrefillEn: "Hi, I'd like to form a UK company from Egypt.\nBusiness activity:\nNumber of directors and owners:\nWhen I need the company:",
    faqsAr: [
      { id: "egypt-faq-1", question: "هل يمكن تأسيس شركة بريطانية من مصر دون السفر إلى بريطانيا؟", answer: "نعم. تُسجَّل الشركة إلكترونياً لدى Companies House، ونتحقق من هويتك عن بُعد. إيتيفورم (Eteform.com Ltd) مزوّد خدمات مؤسسية مسجّل (ACSP)، ويخضع لإشراف HMRC في مكافحة غسل الأموال (رقم التسجيل XTML00000224050). لا تحتاج إلى السفر في أي مرحلة." },
      { id: "egypt-faq-2", question: "كم تكلفة تأسيس شركة بريطانية من مصر؟", answer: "من مصر نفس هيكل الرسوم العام: الخدمة من £450 مع تحقق هوية مدير واحد مشمول (£30 لكل شخص إضافي، و£120 بلا شريحة)، ورسوم Companies House £100 منفصلة. التفصيل في [صفحة التكلفة](/uk-company-formation-cost)، ومقارنة الباقات في [الباقات](/packages)." },
      { id: "egypt-faq-3", question: "ما المستندات المطلوبة من المقيم في مصر؟", answer: "جواز سفر ساري لكل مدير ومالك، وصورة حيّة تُلتقط أثناء التحقق من الهوية، ومستند واحد يثبت عنوان سكنك في مصر، باسمك ومؤرخ خلال آخر 3 أشهر للتحقق الخاص بنا، مثل فاتورة خدمات أو كشف حساب بنكي، واسم شركة متاح للتسجيل، ووصف مختصر لنشاط الشركة." },
      { id: "egypt-faq-4", question: "هل تكفي بطاقة الرقم القومي بدلاً من جواز السفر؟", answer: "لا. نعتمد على جواز السفر. وقد تساعد بطاقة الرقم القومي أحياناً في مطابقة هجاء اسمك، لكن اسألنا قبل الاعتماد عليها." },
      { id: "egypt-faq-5", question: "كم يستغرق التأسيس؟", answer: "يستغرق التحقق بجواز فيه شريحة عادةً نحو ساعة. وبعد اكتمال الملف والدفع الشركة عادةً تُسجّل خلال 24 ساعة حسب GOV.UK بحسب Companies House. هذه مدد معتادة وليست ضماناً. والتأسيس في اليوم نفسه مسار اختياري بـ £156 في أيام عمل Companies House، لملف مكتمل قبل الموعد النهائي الذي يكون عادةً الساعة 3 عصراً بتوقيت بريطانيا، ويبقى موعد صدور الشهادة بيد Companies House." },
      { id: "egypt-faq-6", question: "هل تمنحني الشركة البريطانية تأشيرة أو حق العمل في بريطانيا؟", answer: "لا. تسجيل شركة Ltd أو امتلاكها لا يمنح حق الإقامة أو العمل في بريطانيا. وتذكر GOV.UK أنك قد تحتاج إلى تأشيرة للقدوم إلى بريطانيا من أجل العمل، وأداة التحقق من التأشيرات فيها تبيّن المسارات التي تنطبق عليك." },
      { id: "egypt-faq-7", question: "هل تضمن لي الشركة البريطانية الموافقة على Stripe أو PayPal؟", answer: "لا. الشركة البريطانية لا تضمن موافقة Stripe أو PayPal أو أمازون. كل منصة تراجع الطلب بنفسها وتتخذ قرارها. وتشرح صفحة مسار Stripe لدينا ما يُطلب عادةً." },
      { id: "egypt-faq-8", question: "هل أستطيع استلام مدفوعات العملاء أو Stripe على بنكي في مصر؟", answer: "التأسيس لا يشمل حساباً بنكياً. ومن باقة المؤسس (Founder) فما فوق نساعدك في التقديم على حساب أعمال لدى WorldFirst، والقرار لدى WorldFirst والموافقة غير مضمونة. وتتخذ Stripe قرارها بشكل منفصل. أما وصول الأموال بعد ذلك إلى بنكك في مصر فيعتمد على المزوّد وعلى بنكك، فتأكد من بنكك قبل أن تعتمد على ذلك." },
      { id: "egypt-faq-9", question: "هل تغني الشركة البريطانية عن السجل التجاري المصري؟", answer: "لا. إن كان نشاطك داخل مصر يحتاج إلى تسجيل أو ترخيص مصري، فهو مطلوب. ويستطيع محامٍ أو محاسب في مصر أن يخبرك بذلك." },
      { id: "egypt-faq-10", question: "هل أدفع ضريبة في مصر على ما أسحبه من الشركة البريطانية؟", answer: "يعتمد ذلك على وضعك. وبين بريطانيا ومصر اتفاقية لتجنب الازدواج الضريبي منشورة على GOV.UK. اسأل مستشاراً ضريبياً في مصر عن طريقة تطبيقها عليك قبل أن تحوّل أي أموال." },
      { id: "egypt-faq-11", question: "هل يجب ترجمة مستنداتي العربية إلى الإنجليزية؟", answer: "ليس تلقائياً. أرسلها إلينا أولاً وسنخبرك هل تصلح كما هي. وإن احتجت إلى ترجمة، فخدمة الترجمة المعتمدة لدينا تساعدك." },
      { id: "egypt-faq-12", question: "متى يصلني الرقم الضريبي (UTR) للشركة؟", answer: "ترسل HMRC الرقم الضريبي بالبريد إلى عنوان الشركة المسجّل في بريطانيا، عادةً بعد نحو 15 يوماً من التأسيس. وإن كانت شركتك تستخدم العنوان المسجّل في لندن، نمسح الخطاب ضوئياً ونرسله إليك إلكترونياً." },
      { id: "egypt-faq-13", question: "كيف أصل بالأموال من الشركة البريطانية إلى بنكي في مصر؟", answer: "بعد فتح حساب أعمال باسم الشركة (مثل WorldFirst إن قُبل الطلب)، التحويل إلى مصر يعتمد على المزوّد وبنكك المصري وحدود السويفت. لا نقدّم طريقة تحويل مضمونة. راجع [مسار Stripe](/stripe-path) للترتيب العملي، واسأل بنكك قبل الاعتماد على توقيت أو عملة." },
    ],
    faqsEn: [
      { id: "egypt-faq-1", question: "Can I open a UK company from Egypt without travelling to the UK?", answer: "Yes. The company is registered online with Companies House, and Eteform.com Ltd verifies your identity remotely. Eteform.com Ltd is a registered ACSP, supervised by HMRC for anti-money laundering (XTML00000224050). You don't need to travel at any stage." },
      { id: "egypt-faq-2", question: "How much does it cost to form a UK company from Egypt?", answer: "Same fee structure from this country: service from £450 with one director's ID check included (£30 per additional person, £120 without a chip), and Companies House £100 separate. Full breakdown: [UK company formation cost](/en/uk-company-formation-cost). Tiers: [packages](/en/packages)." },
      { id: "egypt-faq-3", question: "What documents do I need as a resident of Egypt?", answer: "A valid passport for each director and owner, a live photo taken during the identity check, one proof of your home address in Egypt, in your name and dated within the last 3 months for our check, such as a utility bill or bank statement, an available company name and a short description of what the business will do." },
      { id: "egypt-faq-4", question: "Is my Egyptian national ID card enough instead of a passport?", answer: "No. We work from your passport. The national ID card can sometimes help match the spelling of your name, but ask us before relying on it." },
      { id: "egypt-faq-5", question: "How long does it take?", answer: "With a chip passport, the identity check usually takes about an hour. Once the file is complete and paid, the company is usually registered within 24 hours (per GOV.UK), depending on Companies House. These are typical times, not guarantees. Same-day incorporation is an optional £156 path on Companies House business days for a complete file before the cut-off, usually 3pm UK time, and the certificate time still depends on Companies House." },
      { id: "egypt-faq-6", question: "Will a UK company give me a UK visa or the right to work in the UK?", answer: "No. Forming or owning a UK company gives no right to live or work in the UK. GOV.UK says you may need a visa to come to the UK to work, and its visa checker shows which routes apply to you." },
      { id: "egypt-faq-7", question: "Does a UK company get me Stripe or PayPal?", answer: "No. A UK company doesn't guarantee approval from Stripe, PayPal or Amazon. Each platform runs its own checks and decides for itself. Our Stripe path page covers what usually comes up." },
      { id: "egypt-faq-8", question: "Can I receive client or Stripe payouts into my bank in Egypt?", answer: "Formation doesn't include a bank account. From the Founder package upward, we help you apply for a WorldFirst business account; WorldFirst decides, and approval isn't guaranteed. Stripe makes its own decision separately. How money then reaches your Egyptian bank depends on the provider and on your bank, so check with your bank before you rely on it." },
      { id: "egypt-faq-9", question: "Does a UK company replace an Egyptian commercial registration?", answer: "No. If your activity inside Egypt needs Egyptian registration or a licence, you still need it. An Egyptian lawyer or accountant can tell you whether it does." },
      { id: "egypt-faq-10", question: "Do I pay tax in Egypt on what I take from the UK company?", answer: "That depends on your situation. The UK and Egypt have a double taxation convention, published on GOV.UK. Ask an Egyptian tax adviser how it applies to you before you move money." },
      { id: "egypt-faq-11", question: "Do I need my Arabic documents translated into English?", answer: "Not automatically. Send them to us first and we'll tell you whether they work as they are. If a translation is needed, our certified translation service can help." },
      { id: "egypt-faq-12", question: "When will I receive the company's UTR?", answer: "HMRC posts the UTR to the company's UK registered office, usually about 15 days after incorporation. If your company uses our London registered office, we scan the letter and send it to you digitally." },
      { id: "egypt-faq-13", question: "How do I move money from the UK company to my bank in Egypt?", answer: "After a business account exists in the company name (for example WorldFirst if approved), transfers to Egypt depend on the provider, your Egyptian bank, and SWIFT limits. We do not offer a guaranteed transfer method. See the [Stripe path](/en/stripe-path) for the practical order, and ask your bank before you rely on a timing or currency." },
    ],
  },
  saudi: {
    contentUpdated: "2026-11-28",
    // Egypt/Saudi exact copy (10 Nov 2026): built only from drafts/egypt-saudi/page-saudi-*.final.md + meta.final.md + wa-links.json.
    titleAr: "من السعودية: شركة UK Ltd عن بُعد — المستندات والخطوات",
    titleEn: "From Saudi Arabia: open a UK company remotely — documents and steps",
    h1Ar: "من السعودية: شركة UK Ltd عن بُعد",
    h1En: "From Saudi Arabia: open a UK company remotely",
    metaAr: "من السعودية عن بُعد: جواز، إثبات عنوان في المملكة، تحقق هوية ACSP، وعنوان مسجّل في لندن. الباقات من £450 (تحقق هوية مدير واحد بجواز ذي شريحة مشمول)، ورسم Companies House £100 منفصل.",
    metaEn: "From Saudi Arabia remotely: passport, Kingdom proof of address, ACSP identity check, London registered office. Packages from £450 (identity verification for one director with a chip passport included), £100 Companies House fee separate.",
    leadAr: "شركة UK Ltd للمواطنين والمقيمين في الرياض وجدة والدمام وسائر مناطق المملكة.",
    leadEn: "UK Ltd formation for Saudi nationals and residents in Riyadh, Jeddah, Dammam and across the Kingdom.",
    introAr: ["نعم، يمكنك تأسيس شركة في بريطانيا من السعودية عن بُعد، دون أن تسافر إلى بريطانيا. يتحقق كل مدير ومالك من هويته عبر الإنترنت، ونقدّم نحن طلب التأسيس إلى Companies House. ولا بد لكل شركة بريطانية من عنوان مسجّل داخل بريطانيا، والعنوان المسجّل في لندن مشمول في السنة الأولى.", "إذا كنت مؤسساً وحيداً بجواز إلكتروني بشريحة على باقة البداية، فالرسوم: الباقة £450 (تحقق هوية مدير واحد بجواز ذي شريحة مشمول)، ورسم Companies House £100. ويستغرق التحقق بجواز فيه شريحة عادةً نحو ساعة، وبعد اكتمال الملف الشركة عادةً تُسجّل خلال 24 ساعة حسب GOV.UK. وهذه مدد معتادة وليست ضماناً.", "إيتيفورم (Eteform.com Ltd) مزوّد خدمات مؤسسية مسجّل (ACSP)، ويخضع لإشراف HMRC في مكافحة غسل الأموال (رقم التسجيل XTML00000224050). رقم الشركة لدى Companies House هو 09613257، وهي مسجّلة منذ عام 2015.", "[ابدأ تأسيس شركتك من £450](/order) · [اسألنا على واتساب](/api/track/wa?msg=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%D8%8C+%D8%A3%D8%B1%D9%8A%D8%AF+%D8%AA%D8%A3%D8%B3%D9%8A%D8%B3+%D8%B4%D8%B1%D9%83%D8%A9+%D8%A8%D8%B1%D9%8A%D8%B7%D8%A7%D9%86%D9%8A%D8%A9+%D9%88%D8%A3%D9%86%D8%A7+%D9%81%D9%8A+%D8%A7%D9%84%D8%B3%D8%B9%D9%88%D8%AF%D9%8A%D8%A9.%0A%D9%86%D8%B4%D8%A7%D8%B7+%D8%A7%D9%84%D8%B4%D8%B1%D9%83%D8%A9%3A%0A%D8%B9%D8%AF%D8%AF+%D8%A7%D9%84%D9%85%D8%AF%D9%8A%D8%B1%D9%8A%D9%86+%D9%88%D8%A7%D9%84%D9%85%D9%84%D8%A7%D9%83%3A%0A%D9%85%D8%AA%D9%89+%D8%A3%D8%AD%D8%AA%D8%A7%D8%AC+%D8%A7%D9%84%D8%B4%D8%B1%D9%83%D8%A9%3A&locale=ar&src=saudi&utm_source=whatsapp&utm_medium=site_cta&utm_campaign=saudi)"],
    introEn: ["Yes, you can form a UK limited company from Saudi Arabia without travelling to Britain. Each director and owner verifies their identity online, and we file the company with Companies House. Every UK company needs a registered office in the UK, and a London one is included for the first year.", "For one founder with a chip e-passport on our Starter package, the fees are the £450 package fee (identity verification for one director with a chip passport included) and the £100 Companies House fee. With a chip passport, the identity check usually takes about an hour. Once the file is complete, the company is usually registered within 24 hours (per GOV.UK). Those are typical times, not guarantees.", "Eteform.com Ltd is a registered ACSP, supervised by HMRC for anti-money laundering (XTML00000224050). UK company number 09613257, registered since 2015.", "[Start my company from £450](/en/order) · [Ask us on WhatsApp](/api/track/wa?msg=Hi%2C+I%27d+like+to+form+a+UK+company+from+Saudi+Arabia.%0ABusiness+activity%3A%0ANumber+of+directors+and+owners%3A%0AWhen+I+need+the+company%3A&locale=en&src=saudi&utm_source=whatsapp&utm_medium=site_cta&utm_campaign=saudi)"],
    sectionsAr: [{"title": "لمن هذه الصفحة؟","paragraphs": ["هذه الصفحة لمن يعيش في السعودية ويريد تأسيس شركة بريطانية محدودة. والجنسية لا تغيّر الإجراءات.","والشركة البريطانية لا تأتي لتحل محل منشأتك السعودية، بل تجيب عن سؤال أضيق: كيف أتعاقد مع عميل أو مورّد أو منصة في الخارج بكيان يعرفونه؟ فهي تظهر في سجل Companies House العام، وتُصدر الفواتير باسمها، وتوقّع العقود مع الأطراف الخارجية.","ثلاث حالات معتادة، وكلها أمثلة للتوضيح وليست قصص عملاء:"],"bullets": ["علامة عناية بالبشرة في جدة لديها سجل تجاري سعودي، وتريد كياناً بريطانياً للتعاقد مع مصنع في بريطانيا، وللتقدّم للبيع على منصة بريطانية.","مستشار برمجيات في الرياض، مواطن أو مقيم، عملاؤه في لندن ودبلن.","منشأة تجارية عائلية في الدمام تريد شركة مستقلة للتعامل مع مورّديها في أوروبا."],"paragraphsAfter": ["ومنصات البيع ومزوّدو الدفع يُجرون مراجعاتهم الخاصة ويتخذون قرارهم بأنفسهم.","ومديرو الشركة البريطانية لا يُشترط أن يقيموا في بريطانيا، ولا تطلب قواعد التأسيس جنسية بريطانية ولا تأشيرة. ويمر كل مدير وكل شخص ذي سيطرة كبيرة بالتحقق نفسه لدى Companies House، أياً كان جوازه. فإن كنت تعيش في السعودية، فهذه صفحتك أياً كانت جنسيتك. وإن كنت تعيش في مصر أو الإمارات، فاقرأ صفحة [مصر](/egypt) أو [الإمارات](/uae)، لأن إثبات العنوان يتبع مكان سكنك، وتجد بقية الدول في صفحة [الشركة البريطانية من أي بلد](/uk-ltd-for-arabs). وخطوات التأسيس والمدة مشروحة في [خطوات التسجيل لدى Companies House](/uk-company-formation)، وتكلفة السنة الأولى في [صفحة التكلفة](/uk-company-formation-cost)."]},{"title": "الخطوات من أول رسالة حتى شهادة التأسيس","paragraphs": ["الترتيب ثابت: بعد الدفع تبدأ مراجعة البيانات والتحقق من الهوية ثم التقديم لـ Companies House.","أولاً، أرسل لنا الاسم الذي تقترحه للشركة. نتأكد من توفره قبل أن تدفع أي شيء، ونتفق معك على رموز النشاط (SIC) التي تصف عمل الشركة الفعلي. كن محدداً، مثل «استشارات تقنية لعملاء خارج المملكة»، لأن البنوك ومزوّدي الدفع سيقارنون النشاط لاحقاً بموقعك وعقودك.","ثم يُدفع مبلغ الطلب كاملاً، وتعرض صفحة الطلب الإجمالي الكامل قبل أن تدفع.","بعد الدفع يتحقق كل مدير ومالك من هويته عبر رابط آمن نرسله إليه. ستحتاج إلى جواز السفر، وصورة حيّة لوجهك تُلتقط أثناء التحقق، ومستند واحد يثبت عنوان سكنك في السعودية، باسمك ومؤرخ خلال آخر 3 أشهر للتحقق الخاص بنا، مثل فاتورة خدمات أو كشف حساب بنكي. وإن فضّلت أن تتحقق بنفسك عبر GOV.UK ثم ترسل لنا رمزك الشخصي لدى Companies House، فلا مانع. وبعد اكتمال التحقق من الهوية نُعدّ طلب التأسيس ونقدّمه إلى Companies House.","وبعد تسجيل الشركة تصلك شهادة التأسيس والمستندات الأساسية على بريدك الإلكتروني وفي حسابك لدينا.","وأخيراً ترسل HMRC الرقم الضريبي للشركة (UTR) بالبريد إلى عنوانها المسجّل في بريطانيا، عادةً بعد نحو 15 يوماً من التأسيس. وإن كانت شركتك تستخدم العنوان المسجّل في لندن، نمسح الخطاب ضوئياً ونرسله إليك إلكترونياً، مع كل خطاب آخر يصل إليه من Companies House أو HMRC.","وإن كان عقد أو طلب تسجيل على منصة بيع ينتظر رقم الشركة، فهناك مسار اختياري [للتأسيس في اليوم نفسه](/service/same-day) بـ £156. يعمل هذا المسار في أيام عمل Companies House فقط، لملف مكتمل انتهى فيه التحقق من الهوية قبل الموعد النهائي، وهو عادةً الساعة 3 عصراً بتوقيت بريطانيا. والملف الذي يفوته الموعد يُقدَّم في يوم العمل التالي. أما موعد صدور الشهادة فيعود إلى Companies House، ولذلك فالتأسيس في اليوم نفسه ليس مضموناً."]},{"title": "كم تكلف؟","paragraphs": ["رسوم الخدمة تبدأ من £450، ورسوم Companies House £100 منفصلة، وتحقق الهوية (تحقق مدير واحد بجواز ذي شريحة مشمول في الباقة؛ £30 لكل شخص إضافي، و£120 للجواز بلا شريحة). التفصيل الكامل للسنة الأولى في [صفحة التكلفة](/uk-company-formation-cost)، ومقارنة الباقات في [الباقات](/packages)."],"paragraphsAfter": ["[ابدأ تأسيس شركتك من £450](/order) · [اسألنا على واتساب](/api/track/wa?msg=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%D8%8C+%D8%A3%D8%B1%D9%8A%D8%AF+%D8%AA%D8%A3%D8%B3%D9%8A%D8%B3+%D8%B4%D8%B1%D9%83%D8%A9+%D8%A8%D8%B1%D9%8A%D8%B7%D8%A7%D9%86%D9%8A%D8%A9+%D9%88%D8%A3%D9%86%D8%A7+%D9%81%D9%8A+%D8%A7%D9%84%D8%B3%D8%B9%D9%88%D8%AF%D9%8A%D8%A9.%0A%D9%86%D8%B4%D8%A7%D8%B7+%D8%A7%D9%84%D8%B4%D8%B1%D9%83%D8%A9%3A%0A%D8%B9%D8%AF%D8%AF+%D8%A7%D9%84%D9%85%D8%AF%D9%8A%D8%B1%D9%8A%D9%86+%D9%88%D8%A7%D9%84%D9%85%D9%84%D8%A7%D9%83%3A%0A%D9%85%D8%AA%D9%89+%D8%A3%D8%AD%D8%AA%D8%A7%D8%AC+%D8%A7%D9%84%D8%B4%D8%B1%D9%83%D8%A9%3A&locale=ar&src=saudi&utm_source=whatsapp&utm_medium=site_cta&utm_campaign=saudi)"]},{"title": "المستندات المطلوبة من السعودية","paragraphs": ["يعتمد التحقق على جواز سفرك لا على إقامتك. فلا تحتاج إلى إقامة لتأسيس شركة بريطانية، وإن كانت الإقامة قد تساعد أحياناً في مطابقة الاسم أو العنوان. جهّز ما يلي، ورتّب أي حالة غير معتادة مبكراً:"],"bullets": ["إثبات العنوان: مستند واحد باسمك، مثل فاتورة خدمات أو كشف حساب بنكي، مؤرخ خلال آخر 3 أشهر للتحقق الخاص بنا ويُظهر عنوانك الحالي في المملكة.","المستندات العربية: إن كان إثبات العنوان بالعربية فقط، فأرسله إلينا أولاً وسنخبرك هل يصلح كما هو. فالترجمة ليست مطلوبة تلقائياً، وإن احتجت إليها فراجع صفحة [الترجمة المعتمدة](/certified-translation).","هجاء الاسم: إن اختلفت كتابة اسمك بين الجواز والإقامة والفواتير، فأخبرنا قبل التقديم، لأن بيانات الشركة تتبع الجواز.","السجل التجاري السعودي إن كان لديك: ليس شرطاً لتأسيس الشركة البريطانية، لكن البنوك والشركاء قد يسألون عن العلاقة بين الكيانين، فاحتفظ به جاهزاً."]},{"title": "التحقق من الهوية وأنت في السعودية","paragraphs": ["صار التحقق من الهوية شرطاً قانونياً لكل من يؤسس شركة بريطانية أو يديرها أو يملكها أو يسيطر عليها. وتوضح Companies House أن بإمكانك الاستعانة بمزوّد خدمات مؤسسية مسجّل للتحقق من هويتك من أي دولة.","ولأن إيتيفورم (Eteform.com Ltd) مزوّد خدمات مؤسسية مسجّل (ACSP)، ويخضع لإشراف HMRC في مكافحة غسل الأموال (رقم التسجيل XTML00000224050)، نستطيع إجراء التحقق نيابة عنك، حتى بجواز بلا شريحة. بعدها تحصل على رمز شخصي (Personal Code) مرتبط بك أنت لا بالشركة، وستحتاجه لاحقاً، ومن ذلك عند تقديم بيان التأكيد.","وإن تحققت بنفسك عبر GOV.UK، فخيار الرسائل النصية في GOV.UK One Login يحتاج إلى رقم جوال بريطاني، فالأسهل أن تستخدم تطبيق مصادقة على هاتفك. وقد لا تعمل خطوة الكاميرا على بعض الهواتف القديمة، وغالباً يحل الهاتف الأحدث المشكلة. ودليل [التحقق من الهوية](/verify-identity) يشرح كل شاشة.","وإن كنتم شركاء، فانتبهوا لمن يُعدّ شخصاً ذا سيطرة كبيرة (PSC). أوضح حالة هي من يملك أكثر من 25% من الأسهم أو حقوق التصويت، وكل واحد من هؤلاء يجب أن يتحقق من هويته. وإن كانت منشأتك السعودية، لا أنت شخصياً، هي التي ستملك الشركة البريطانية، فأخبرنا قبل الطلب، لأن الملكية عبر شركة أخرى تغيّر من يجب ذكره والمستندات التي نحتاجها."]},{"title": "الشركة البريطانية إلى جانب منشأتك السعودية","paragraphs": ["لكل منهما دور مختلف. الشركة البريطانية تتولى العقود والمورّدين والمنصات في الخارج، أما ما تمارسه داخل المملكة فيبقى خاضعاً لأنظمة التسجيل والترخيص السعودية، ولا يغطيه تسجيل شركة في بريطانيا. وإن كنت تنوي البيع لعملاء داخل السعودية عبر الشركة البريطانية، فاستشر محامياً أو محاسباً سعودياً أولاً.","وإن كنت موظفاً في المملكة، أو كانت إقامتك مرتبطة بجهة عمل، فراجع عقد عملك وشروط إقامتك بخصوص ممارسة نشاط تجاري خارجي قبل أن تبدأ. هذا سؤال يخص الجانب السعودي، ولا نستطيع الإجابة عنه نيابة عنك."]},{"title": "إن كان معك شركاء في المنشأة","paragraphs": ["إذا كانت منشأتك في المملكة مملوكة لأكثر من شخص، وتريدون أن تكون الشركة البريطانية مشتركة بينكم أيضاً، فاتفقوا على الحصص قبل الطلب. فـCompanies House تسجّل كل من يملك أكثر من 25% من الأسهم أو من حقوق التصويت، أو يستطيع تعيين أغلبية المديرين أو عزلهم، بوصفه شخصاً ذا سيطرة كبيرة (PSC).","ولا تُسجَّل النسبة الدقيقة، بل الفئة التي تقع فيها: أكثر من 25% حتى 50%، أو أكثر من 50% وأقل من 75%، أو 75% فأكثر. فإذا تغيّرت الحصص لاحقاً، يجب إبلاغ Companies House بالتغيير خلال 14 يوماً من تأكيده.","وكل شخص ذي سيطرة كبيرة يتحقق من هويته، ثم يقدّم رمزه الشخصي إلى Companies House عند إضافته إلى السجل أو خلال 14 يوماً من إضافته. أما إذا أردتم أن تكون المنشأة السعودية نفسها هي المساهم، فأخبرونا قبل الطلب، لأن المساهم الذي هو شركة يتولاه فريقنا حالةً بحالة."]},{"title": "الضرائب حين تعيش في السعودية وتملك شركة بريطانية","paragraphs": ["في بريطانيا، الشركة المؤسسة فيها تُعدّ، مع استثناءات محددة، مقيمة فيها ضريبياً. وتتعامل مع ضريبة الشركات، وترسل HMRC الرقم الضريبي إلى العنوان المسجّل، ويجب تقديم الإقرار الضريبي للشركة كل سنة حتى لو خسرت أو لم تكن عليها ضريبة.","وفي السعودية، تتولى هيئة الزكاة والضريبة والجمارك (ZATCA) تحصيل الزكاة والضرائب والرسوم الجمركية. ويتوقف تطبيق الأنظمة السعودية على من يملك النشاط، وما يُمارس منه داخل المملكة، ومن أين تُدار الشركة فعلاً. وبين بريطانيا والسعودية اتفاقية لتجنب الازدواج الضريبي وُقّعت عام 2007 وسرت منذ عام 2009، ونصها منشور على GOV.UK. فاطرح هذا كله على مستشار ضريبي سعودي قبل أن تنتقل أموال بين الكيانين أو تصل إليك. نحن نؤسس الشركة، لكننا لا نقدّم استشارات ضريبية، والشركة البريطانية ليست وسيلة للتهرب من الضرائب في أي مكان.","وأياً كان الجواب، فهناك عادة عملية تفيدك من اليوم الأول: افصل فواتير الشركة البريطانية وإيصالاتها وحساباتها البنكية عن منشأتك السعودية وعن حساباتك الشخصية."]},{"title": "الحساب البنكي ومنصات الدفع","paragraphs": ["الشركة البريطانية لا تأتي ومعها حساب بنكي، ولا تحتاج إلى حساب لتسجيلها. ومن باقة المؤسس (Founder) فما فوق، نساعدك بعد التأسيس في إعداد طلب حساب أعمال لدى WorldFirst وتقديمه. وتتخذ WorldFirst قرار الأهلية والموافقة بنفسها، ولا يمكننا ضمان النتيجة.","توقّع أسئلة عن مكان إقامة المديرين ومن أين تُدار الشركة. وبوابات الدفع تراجع موقعك ونشاطك وبيانات الشركة المسجّلة، وكل منها يتخذ قراره بنفسه. والاتساق هنا أهم من السرعة: يجب أن يتطابق النشاط المسجّل في Companies House مع موقعك وعقودك. وتشرح صفحة [مسار Stripe](/stripe-path) ما يُطلب عادةً.","من الرياض وجدة والدمام، كثير من الملفات تتعثر عندما يكون وصف النشاط على الموقع أضعف مما سُجّل، أو عندما يُقدَّم طلب Stripe قبل وجود حساب أعمال باسم الشركة. الترتيب العملي: شهادة + عنوان لندن المسجّل ← طلب WorldFirst (من المؤسس فما فوق) ← موقع واضح ← Stripe إن احتجته. لا نعد بموافقة البنك أو البوابة.","تحويل الرصيد لاحقاً إلى بنك سعودي مسار منفصل بينك وبين المزوّد وبنكك (سويفت وحدود التحويل). ادفع أتعاب إيتيفورم عبر ما يظهر في صفحة الدفع؛ للمساعدة راسل واتساب قبل الدفع. تفاصيل التشغيل على [مسار Stripe](/stripe-path)."]},{"title": "ما الذي لا تمنحك إياه الشركة البريطانية؟","paragraphs": ["ليست تأشيرة. امتلاك شركة بريطانية أو إدارتها لا يمنحك حق الإقامة أو العمل في بريطانيا، وأداة التحقق من التأشيرات على GOV.UK تبيّن المسارات التي قد تنطبق عليك. ولا تغني عن السجل التجاري السعودي للنشاط الذي تمارسه داخل المملكة."]},{"title": "استخدام مستندات الشركة في السعودية","paragraphs": ["انضمت السعودية إلى اتفاقية لاهاي للأبوستيل، وبدأ سريانها فيها في 7 ديسمبر 2022 بحسب جدول حالة الاتفاقية الرسمي. وفي بريطانيا، يستطيع مكتب التصديق التابع لـ GOV.UK تصديق شهادة الشركة الصادرة عن Companies House بإرفاق أبوستيل بها. ويبقى القرار فيما يُقبل للبنك أو الجهة السعودية المستلمة، فاسألها عمّا تحتاجه بالضبط قبل أن تقدّم الطلب. وتشرح صفحة [تصديق المستندات](/document-legalisation) الخطوة البريطانية، ويمكننا مساعدتك فيها."]},{"title": "بعد التأسيس","paragraphs": ["في السنة الأولى بعض المواعيد الثابتة، أينما كنت تعيش.","يُقدَّم بيان التأكيد مرة على الأقل كل 12 شهراً، ورسمه الحكومي لدى Companies House £50 عند تقديمه إلكترونياً، ولا تستطيع الشركة تقديمه قبل أن يتحقق جميع مديريها من هوياتهم. والحسابات السنوية الأولى مستحقة بعد 21 شهراً من التسجيل، ثم بعد 9 أشهر من نهاية كل سنة مالية. ويمكننا إعداد بيان التأكيد والحسابات وتقديمها نيابة عنك، ونخبرك بالتكلفة قبل أن تلتزم بشيء.","العنوان المسجّل في لندن مشمول في السنة الأولى. وهو العنوان الرسمي للشركة الذي تصل إليه خطابات Companies House وHMRC، فنمسحها ضوئياً ونرسلها إليك إلكترونياً. وبعد السنة الأولى تجدده معنا أو تعيّن عنواناً بريطانياً آخر، لكن لا بد أن يكون للشركة عنوان مسجّل دائماً.","وعنوان المراسلات الخاص بك كمدير هو ما يظهر في السجل العام لدى Companies House. فإن لم تُرد أن يظهر عنوان سكنك في السعودية هناك، فباقة المؤسس وما فوقها تتضمن عنوان مراسلات للمدير في لندن. وإن احتجت لاحقاً إلى عنوان تجاري في بريطانيا لموقعك وفواتيرك ومراسلات أعمالك الأخرى، فهذا هو [المكتب الافتراضي](/service/virtual-office) الذي تتضمنه باقة الأعمال. وتعرض [صفحة الباقات](/packages) ما تشمله كل باقة."]}],
    sectionsEn: [{"title": "Who this page is for","paragraphs": ["This page is for people who live in Saudi Arabia and want a UK limited company. Nationality doesn't change the process.","A UK company isn't meant to replace a Saudi business. It answers a narrower question: how do I contract with a client, supplier or platform abroad using an entity they recognise? A UK limited company can do that. It appears on the public Companies House register, invoices in its own name and signs contracts with overseas counterparties.","Three typical cases, all illustrations rather than client stories:"],"bullets": ["A Jeddah skincare brand with a Saudi commercial registration that wants a UK entity to contract a UK manufacturer, and to apply to sell on a UK marketplace.","A software consultant in Riyadh, a Saudi national or an Iqama holder, whose clients are in London and Dublin.","A family trading business in Dammam that wants a separate company for its European suppliers."],"paragraphsAfter": ["Marketplaces and payment providers run their own checks and decide for themselves.","Directors of a UK company don't have to live in the UK, and the formation rules don't ask for British citizenship or a UK visa. Every director and every person with significant control goes through the same Companies House identity check, whatever passport they hold. If you live in Saudi Arabia, this is your page. If you live in Egypt or the UAE, read [Egypt](/en/egypt) or [the UAE](/en/uae) instead, because proof of address follows where you live; other countries are covered under [UK Ltd from any country](/en/uk-ltd-for-arabs). The general process and timing are on [Companies House registration steps](/en/uk-company-formation), and year-1 fees are on [UK company formation cost](/en/uk-company-formation-cost)."]},{"title": "The steps, from first message to certificate","paragraphs": ["The order doesn't change: after payment, the review of details and identity verification begins, then the submission to Companies House.","First, send us your proposed company name. We check it's available before you pay anything, and we agree the SIC codes that describe what the business will actually do. Be concrete, for example \"IT consulting for clients outside the Kingdom\", because banks and payment providers will later compare it with your website and contracts.","Then the order is paid in full, and the order page shows the full total before you pay.","After payment, each director and owner verifies through a secure link we send. You'll need your passport, a live photo of your face taken during the check, and one proof of your home address in Saudi Arabia, in your name and dated within the last 3 months for our check, such as a utility bill or bank statement. If you'd rather verify yourself on GOV.UK and send us your Companies House personal code, that works too. Once the identity checks are complete, we prepare the incorporation form and file it with Companies House.","Once the company is registered, the certificate of incorporation and core documents arrive by email and in your client area.","After that, HMRC posts the company's UTR to the UK registered office, usually about 15 days after incorporation. If your company uses our London registered office, we scan the letter and send it to you digitally, along with every other Companies House and HMRC letter that arrives there.","If a contract or a marketplace application is waiting on the company number, there's an optional [same-day incorporation](/en/service/same-day) path for £156. It runs on Companies House business days only, for a complete file with the identity checks done before the cut-off, which is usually 3pm UK time. A file that misses the window is filed on the next business day. When the certificate is issued depends on Companies House, so same-day timing isn't guaranteed."]},{"title": "What it costs","paragraphs": ["Service fees start at £450. The Companies House fee (£100) and identity checks (one director with a chip passport included in the package; £30 per additional person, £120 without a chip) are separate. Full year-1 breakdown: [UK company formation cost](/en/uk-company-formation-cost). Tier comparison: [packages](/en/packages)."],"paragraphsAfter": ["[Start my company from £450](/en/order) · [Ask us on WhatsApp](/api/track/wa?msg=Hi%2C+I%27d+like+to+form+a+UK+company+from+Saudi+Arabia.%0ABusiness+activity%3A%0ANumber+of+directors+and+owners%3A%0AWhen+I+need+the+company%3A&locale=en&src=saudi&utm_source=whatsapp&utm_medium=site_cta&utm_campaign=saudi)"]},{"title": "Documents from Saudi Arabia: what to have ready","paragraphs": ["The check runs on your passport, not on your residency. You don't need an Iqama to form a UK company, though it can sometimes help when a name or address needs matching. Have these ready, and sort out anything unusual early:"],"bullets": ["Proof of address. One document in your own name, such as a utility bill or bank statement, dated within the last 3 months (for our check) and showing your current address in the Kingdom.","Arabic-only documents. If your proof of address is in Arabic only, send it to us first and we'll tell you whether it works as it is. A translation isn't automatically needed. If one is, see [certified translation](/en/certified-translation).","Name spelling. If your name is written differently on your passport, your Iqama and your bills, tell us before filing. The company records follow the passport.","Your Saudi commercial registration, if you have one. It isn't needed to form the UK company, but banks and partners may ask how the two businesses relate, so keep it to hand."]},{"title": "Identity checks from Saudi Arabia","paragraphs": ["Identity verification is a legal requirement for anyone who sets up, runs, owns or controls a UK company. Companies House says you can use an authorised agent to verify you from any country.","Eteform.com Ltd is a registered ACSP, supervised by HMRC for anti-money laundering (XTML00000224050), so we can carry out the check for you, including for passports without a chip. You then receive a personal code, which belongs to you rather than the company. You'll need it again later, including when the confirmation statement is filed.","If you verify yourself on GOV.UK, the One Login text-message option needs a working UK mobile number, so an authenticator app is the easier choice. The camera step may not work on some older phones; a newer phone usually solves it. The [identity verification guide](/en/verify-identity) shows each screen.","If you're one of several partners, check who counts as a person with significant control. The most common case is anyone holding more than 25% of the shares or voting rights, and each of them has to verify. If your Saudi company rather than you personally will own the UK company, tell us before you order, because ownership through another company changes who has to be named and which documents we need."]},{"title": "A UK company next to your Saudi business","paragraphs": ["The two do different jobs. The UK company handles contracts, suppliers and platforms abroad. Whatever you do inside the Kingdom still follows Saudi registration and licensing rules, and a UK company registration doesn't cover it. If you plan to sell to customers in Saudi Arabia through the UK company, get advice from a Saudi lawyer or accountant first.","If you're employed in the Kingdom, or your residency is tied to an employer, check your contract and residency conditions on outside business before you start. That's a Saudi-side question we can't answer for you."]},{"title": "If your Saudi business has partners","paragraphs": ["If your establishment in the Kingdom has more than one owner and you want the UK company shared the same way, settle the split before you order. Companies House records anyone who holds more than 25% of the shares or voting rights, or who can appoint or remove a majority of the directors, as a person with significant control (PSC).","The register shows a band rather than the exact figure: more than 25% up to 50%, more than 50% and less than 75%, or 75% or more. If the holdings change later, Companies House has to be told within 14 days of confirming the change.","Each PSC verifies their identity and gives Companies House their personal code when they are first added to the register, or within 14 days of being added. If you would rather the Saudi establishment itself held the shares, tell us before you order, because a corporate shareholder is handled case by case by our team."]},{"title": "Tax when you live in Saudi Arabia and own a UK company","paragraphs": ["In the UK, a company incorporated there is, with certain exceptions, UK resident for tax. It deals with Corporation Tax, HMRC posts the UTR to the registered office, and a company tax return is due every year, even if the company makes a loss or owes nothing.","In Saudi Arabia, zakat, taxes and customs duties are collected by the Zakat, Tax and Customs Authority (ZATCA). How Saudi rules apply depends on who owns the business, what is done in the Kingdom and where the company is really run from. The UK and Saudi Arabia have a double taxation convention, signed in 2007, in force since 2009 and published on GOV.UK. Raise all of this with a Saudi tax adviser before money moves between the two companies or comes home to you. We form the company, but we don't give tax advice, and a UK company isn't a way to avoid tax anywhere.","A practical habit helps whatever the answer: keep the UK company's invoices, receipts and bank records apart from your Saudi business and your personal accounts from day one."]},{"title": "Banking and payment platforms","paragraphs": ["A UK company doesn't come with a bank account, and you don't need one to register it. From the Founder package upward, once the company exists, we help you prepare and submit a WorldFirst business account application. WorldFirst makes its own decision on eligibility and approval, and we can't guarantee the outcome.","Expect questions about where the directors live and where the business is run from. Payment gateways review your website, your activity and the company's registered details, and each decides for itself. Consistency matters more than speed here: the activity on Companies House, your website and your contracts should match. The [Stripe path page](/en/stripe-path) explains what usually comes up.","From Riyadh, Jeddah and Dammam, files often stall when the website activity is weaker than what was registered, or when Stripe is applied for before a business account exists in the company name. Practical order: certificate + London registered office → WorldFirst application (Founder+) → clear website → Stripe if needed. We do not promise bank or gateway approval.","Moving balances later to a Saudi bank is a separate step between you, the provider and your bank (SWIFT and transfer limits). Pay Eteform fees using the options shown at checkout; message WhatsApp before paying if you need help. Operational detail: [Stripe path](/en/stripe-path)."]},{"title": "What a UK company won't do for you","paragraphs": ["It isn't a visa. Owning or running a UK company gives you no right to live or work in the UK; GOV.UK's visa checker shows which routes, if any, apply to you. It doesn't replace a Saudi commercial registration for business you carry out in the Kingdom either."]},{"title": "Using your UK company documents in Saudi Arabia","paragraphs": ["Saudi Arabia joined the Hague Apostille Convention, and it has applied there since 7 December 2022, according to the convention's official status table. In the UK, GOV.UK's Legalisation Office can legalise a company certificate issued by Companies House by attaching an apostille. The Saudi bank or authority receiving it still decides what it accepts, so ask them exactly what they need before you apply. Our [document legalisation page](/en/document-legalisation) covers the UK step, and we can help with it."]},{"title": "After incorporation","paragraphs": ["The first year comes with a few fixed deadlines, wherever you live.","The confirmation statement is due at least once every 12 months. Companies House charges a government fee of £50 to file it online, and the company can't file it until all of its directors have verified their identity. The first annual accounts are due 21 months after the company is registered, and 9 months after each year end after that. We can prepare and file the confirmation statement and the accounts for you, and we'll tell you the cost before you commit.","The London registered office is included for the first year. It's the company's official address, where Companies House and HMRC letters arrive, and we scan them and send them to you digitally. After the first year you can renew it with us or appoint another UK address, but the company must always have one.","Your service address as a director is what appears on the public Companies House register. If you'd rather not show your home address in Saudi Arabia there, the Founder package and above include a London director service address. If you later need a UK trading address for your website, invoices and other business mail, that's our [virtual office](/en/service/virtual-office), which comes with the Business package. The [packages page](/en/packages) shows what each package includes."]}],
    closingAr: {"title": "ابدأ تأسيس شركتك البريطانية من السعودية", "paragraphs": ["راسلنا على واتساب بالاسم المقترح لشركتك، وكيف ستعمل الشركة البريطانية مع منشأتك السعودية، وعدد المديرين والملاك، ومتى تحتاج إليها. سنتأكد من توفر الاسم قبل أن تدفع أي شيء. نرد على واتساب خلال ساعات العمل في بريطانيا، بالعربية أو الإنجليزية: +44 7418 316616.", "[ابدأ تأسيس شركتك من £450](/order) · [اسألنا على واتساب](/api/track/wa?msg=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%D8%8C+%D8%A3%D8%B1%D9%8A%D8%AF+%D8%AA%D8%A3%D8%B3%D9%8A%D8%B3+%D8%B4%D8%B1%D9%83%D8%A9+%D8%A8%D8%B1%D9%8A%D8%B7%D8%A7%D9%86%D9%8A%D8%A9+%D9%88%D8%A3%D9%86%D8%A7+%D9%81%D9%8A+%D8%A7%D9%84%D8%B3%D8%B9%D9%88%D8%AF%D9%8A%D8%A9.%0A%D9%86%D8%B4%D8%A7%D8%B7+%D8%A7%D9%84%D8%B4%D8%B1%D9%83%D8%A9%3A%0A%D8%B9%D8%AF%D8%AF+%D8%A7%D9%84%D9%85%D8%AF%D9%8A%D8%B1%D9%8A%D9%86+%D9%88%D8%A7%D9%84%D9%85%D9%84%D8%A7%D9%83%3A%0A%D9%85%D8%AA%D9%89+%D8%A3%D8%AD%D8%AA%D8%A7%D8%AC+%D8%A7%D9%84%D8%B4%D8%B1%D9%83%D8%A9%3A&locale=ar&src=saudi&utm_source=whatsapp&utm_medium=site_cta&utm_campaign=saudi)"]},
    closingEn: {"title": "Start your UK company from Saudi Arabia", "paragraphs": ["Message us on WhatsApp with your proposed company name, how the UK company will work alongside your Saudi business, how many directors and owners there will be, and when you need it. We'll check the name is available before you pay anything. We reply on WhatsApp during UK business hours, in Arabic or English: +44 7418 316616.", "[Start my company from £450](/en/order) · [Ask us on WhatsApp](/api/track/wa?msg=Hi%2C+I%27d+like+to+form+a+UK+company+from+Saudi+Arabia.%0ABusiness+activity%3A%0ANumber+of+directors+and+owners%3A%0AWhen+I+need+the+company%3A&locale=en&src=saudi&utm_source=whatsapp&utm_medium=site_cta&utm_campaign=saudi)"]},
    faqTitleAr: "أسئلة شائعة",
    faqTitleEn: "Frequently asked questions",
    waPrefillAr: "مرحباً، أريد تسجيل شركة Ltd وأنا في السعودية.\nنشاط الشركة:\nعدد المديرين والملاك:\nمتى أحتاج الشركة:",
    waPrefillEn: "Hi, I'd like to form a UK company from Saudi Arabia.\nBusiness activity:\nNumber of directors and owners:\nWhen I need the company:",
    faqsAr: [
      { id: "saudi-faq-1", question: "هل يمكن تأسيس شركة بريطانية من السعودية دون السفر إلى بريطانيا؟", answer: "نعم. تُسجَّل الشركة إلكترونياً لدى Companies House، ونتحقق من هويتك عن بُعد. إيتيفورم (Eteform.com Ltd) مزوّد خدمات مؤسسية مسجّل (ACSP)، ويخضع لإشراف HMRC في مكافحة غسل الأموال (رقم التسجيل XTML00000224050). لا تحتاج إلى السفر في أي مرحلة." },
      { id: "saudi-faq-2", question: "كم تكلفة تأسيس شركة بريطانية من السعودية؟", answer: "من السعودية نفس هيكل الرسوم العام: الخدمة من £450 مع تحقق هوية مدير واحد مشمول (£30 لكل شخص إضافي، و£120 بلا شريحة)، ورسوم Companies House £100 منفصلة. التفصيل في [صفحة التكلفة](/uk-company-formation-cost)، ومقارنة الباقات في [الباقات](/packages)." },
      { id: "saudi-faq-3", question: "هل أحتاج إلى إقامة سارية لتأسيس الشركة؟", answer: "لا. يعتمد التحقق من الهوية على جواز السفر. وقد تساعد الإقامة أحياناً في مطابقة اسمك أو عنوانك، لكنها ليست شرطاً." },
      { id: "saudi-faq-4", question: "ما المستندات المطلوبة من المقيم في السعودية؟", answer: "جواز سفر ساري لكل مدير ومالك، وصورة حيّة تُلتقط أثناء التحقق من الهوية، ومستند واحد يثبت عنوان سكنك في السعودية، باسمك ومؤرخ خلال آخر 3 أشهر للتحقق الخاص بنا، مثل فاتورة خدمات أو كشف حساب بنكي، واسم شركة متاح للتسجيل، ووصف مختصر لنشاط الشركة. وإن كان إثبات العنوان بالعربية فقط، فأرسله إلينا أولاً وسنخبرك هل يصلح كما هو." },
      { id: "saudi-faq-5", question: "كم يستغرق التأسيس؟", answer: "يستغرق التحقق بجواز فيه شريحة عادةً نحو ساعة. وبعد اكتمال الملف والدفع الشركة عادةً تُسجّل خلال 24 ساعة حسب GOV.UK بحسب Companies House. هذه مدد معتادة وليست ضماناً. والتأسيس في اليوم نفسه مسار اختياري بـ £156 في أيام عمل Companies House، لملف مكتمل قبل الموعد النهائي الذي يكون عادةً الساعة 3 عصراً بتوقيت بريطانيا، ويبقى موعد صدور الشهادة بيد Companies House." },
      { id: "saudi-faq-6", question: "هل تمنحني الشركة البريطانية تأشيرة أو حق العمل في بريطانيا؟", answer: "لا. تسجيل شركة Ltd أو امتلاكها لا يمنح حق الإقامة أو العمل في بريطانيا. وتذكر GOV.UK أنك قد تحتاج إلى تأشيرة للقدوم إلى بريطانيا من أجل العمل، وأداة التحقق من التأشيرات فيها تبيّن المسارات التي تنطبق عليك." },
      { id: "saudi-faq-7", question: "أنا موظف في المملكة، أو إقامتي مرتبطة بجهة عمل. هل يمكنني تأسيس شركة بريطانية؟", answer: "راجع عقد عملك وشروط إقامتك بخصوص ممارسة نشاط تجاري خارجي قبل أن تبدأ. هذا سؤال يخص الجانب السعودي، ولا نقدّم بشأنه استشارة قانونية، ولا نستطيع الإجابة عنه نيابة عنك." },
      { id: "saudi-faq-8", question: "هل يمكن أن تكون منشأتي السعودية هي المساهم في الشركة البريطانية؟", answer: "أخبرنا قبل الطلب إن كان هذا ما تخطط له. فالملكية عبر شركة أخرى تغيّر من يجب ذكره كشخص ذي سيطرة كبيرة والمستندات التي نحتاجها، وتنطبق عليها إرشادات Companies House الكاملة بشأن الأشخاص ذوي السيطرة الكبيرة." },
      { id: "saudi-faq-9", question: "هل تفتحون حساباً بنكياً لشركتي البريطانية؟", answer: "لا. من باقة المؤسس (Founder) فما فوق نساعدك في إعداد طلب حساب أعمال لدى WorldFirst وتقديمه. والقرار لدى WorldFirst، والموافقة غير مضمونة." },
      { id: "saudi-faq-10", question: "هل يقبل بنك أو جهة سعودية مستندات شركتي البريطانية؟", answer: "السعودية طرف في اتفاقية لاهاي للأبوستيل، ويستطيع مكتب التصديق التابع لـ GOV.UK إرفاق أبوستيل بشهادة Companies House. لكن كل بنك أو جهة سعودية يحدد متطلباته، فتأكد منها أولاً." },
      { id: "saudi-faq-11", question: "هل تغيّر الشركة البريطانية وضعي في الزكاة أو الضريبة في السعودية؟", answer: "قد تغيّره. فذلك يتوقف على من يملك النشاط وما يُمارس منه داخل المملكة، وهو سؤال لمستشار ضريبي سعودي." },
      { id: "saudi-faq-12", question: "هل أبيع لعملاء داخل السعودية عبر الشركة البريطانية؟", answer: "البيع داخل المملكة قد يستلزم تسجيلاً أو التزامات ضريبية سعودية. استشر مختصاً محلياً قبل أن تمرّر مبيعاتك السعودية عبر الشركة البريطانية." },
      { id: "saudi-faq-13", question: "كيف أصل بالأموال من الشركة البريطانية إلى بنكي في السعودية؟", answer: "بعد حساب أعمال باسم الشركة (مثل WorldFirst إن قُبل الطلب)، التحويل إلى السعودية يعتمد على المزوّد وبنكك وحدود السويفت. لا نقدّم طريقة تحويل مضمونة. راجع [مسار Stripe](/stripe-path)، واسأل بنكك قبل الاعتماد على توقيت أو عملة." },
    ],
    faqsEn: [
      { id: "saudi-faq-1", question: "Can I open a UK company from Saudi Arabia without visiting the UK?", answer: "Yes. The company is registered online with Companies House, and Eteform.com Ltd verifies your identity remotely. Eteform.com Ltd is a registered ACSP, supervised by HMRC for anti-money laundering (XTML00000224050). You don't need to travel at any stage." },
      { id: "saudi-faq-2", question: "How much does it cost to form a UK company from Saudi Arabia?", answer: "Same fee structure from this country: service from £450 with one director's ID check included (£30 per additional person, £120 without a chip), and Companies House £100 separate. Full breakdown: [UK company formation cost](/en/uk-company-formation-cost). Tiers: [packages](/en/packages)." },
      { id: "saudi-faq-3", question: "Do I need an Iqama to form the company?", answer: "No. The identity check uses your passport. An Iqama can sometimes help match your name or address, but it isn't required." },
      { id: "saudi-faq-4", question: "What documents do I need as a resident of Saudi Arabia?", answer: "A valid passport for each director and owner, a live photo taken during the identity check, one proof of your home address in Saudi Arabia, in your name and dated within the last 3 months for our check, such as a utility bill or bank statement, an available company name and a short description of what the business will do. If your proof of address is in Arabic only, send it to us first and we'll tell you whether it works as it is." },
      { id: "saudi-faq-5", question: "How long does it take?", answer: "With a chip passport, the identity check usually takes about an hour. Once the file is complete and paid, the company is usually registered within 24 hours (per GOV.UK), depending on Companies House. These are typical times, not guarantees. Same-day incorporation is an optional £156 path on Companies House business days for a complete file before the cut-off, usually 3pm UK time, and the certificate time still depends on Companies House." },
      { id: "saudi-faq-6", question: "Will a UK company give me a UK visa or the right to work in the UK?", answer: "No. Forming or owning a UK company gives no right to live or work in the UK. GOV.UK says you may need a visa to come to the UK to work, and its visa checker shows which routes apply to you." },
      { id: "saudi-faq-7", question: "I work in Saudi Arabia, or my residency is tied to an employer. Can I still form a UK company?", answer: "Check your employment contract and residency conditions on outside business before you start. That's a Saudi-side question we can't answer for you, and we don't give legal advice on it." },
      { id: "saudi-faq-8", question: "Can my Saudi company be the shareholder of the UK company?", answer: "Tell us before you order if it will. Ownership through another company changes who has to be named as a person with significant control and which documents we need, and the full Companies House guidance on people with significant control applies." },
      { id: "saudi-faq-9", question: "Can you open a bank account for my UK company?", answer: "No. From the Founder package upward, we help you prepare and submit a WorldFirst business account application. WorldFirst decides, and approval isn't guaranteed." },
      { id: "saudi-faq-10", question: "Will a Saudi bank or authority accept my UK company documents?", answer: "Saudi Arabia is a party to the Hague Apostille Convention, and GOV.UK's Legalisation Office can apostille a Companies House certificate. Each Saudi bank or authority still sets its own rules, so confirm with them first." },
      { id: "saudi-faq-11", question: "Does a UK company change my zakat or tax position in Saudi Arabia?", answer: "It may. That depends on who owns the business and what is done in the Kingdom, and it's a question for a Saudi tax adviser." },
      { id: "saudi-faq-12", question: "Can I sell to customers in Saudi Arabia through the UK company?", answer: "Selling inside the Kingdom may bring Saudi registration or tax rules into play. Get local advice before you route Saudi sales through the UK company." },
      { id: "saudi-faq-13", question: "How do I move money from the UK company to my bank in Saudi Arabia?", answer: "After a business account exists in the company name (for example WorldFirst if approved), transfers to Saudi Arabia depend on the provider, your bank, and SWIFT limits. We do not offer a guaranteed transfer method. See the [Stripe path](/en/stripe-path), and ask your bank before you rely on a timing or currency." },
    ],
  },
  uae: {
    contentUpdated: "2026-11-28",
    // Item G (9 Nov 2026): built only from drafts/uae/page-*.final.md + meta.final.md.
    titleAr: "شركة UK Ltd من الإمارات ودبي عن بُعد",
    titleEn: "UK Ltd Company Formation from Dubai & the UAE",
    h1Ar: "شركة UK Ltd من الإمارات",
    h1En: "UK company from the UAE",
    metaAr: "شركة UK Ltd من الإمارات عن بُعد: الباقات من £450 مع عنوان مسجّل في لندن للسنة الأولى، وتحقق هوية مدير واحد بجواز ذي شريحة مشمول، ورسم Companies House £100 منفصل.",
    metaEn: "UK company from the UAE remotely: packages from £450, a £30 identity check with a chip passport, and a separate £100 Companies House fee. London registered office included.",
    leadAr: "شركة UK Ltd للمقيمين في دبي وأبوظبي والشارقة وسائر الإمارات.",
    leadEn: "UK Ltd formation for residents of Dubai, Abu Dhabi, Sharjah and the other emirates.",
    introAr: ["Eteform.com Ltd مزوّد خدمات مؤسسية مسجّل (ACSP)، ويخضع لإشراف HMRC في مكافحة غسل الأموال (رقم التسجيل XTML00000224050). شركة بريطانية مسجّلة برقم 09613257 منذ عام 2015.", "نعم، إذا كنت تعيش في دبي أو أبوظبي أو أي إمارة أخرى، يمكنك تأسيس شركة بريطانية محدودة عن بُعد، أياً كانت جنسيتك ودون أن تسافر إلى بريطانيا. يتحقق كل مدير ومالك من هويته عبر الإنترنت، ونقدّم نحن طلب التأسيس إلى Companies House، والعنوان المسجّل في لندن مشمول في السنة الأولى. وبعد اكتمال الملف الشركة عادةً تُسجّل خلال 24 ساعة حسب GOV.UK، وهي مدة معتادة وليست ضماناً. تفاصيل الرسوم في [صفحة التكلفة](/uk-company-formation-cost).", "[ابدأ تأسيس شركتك من £450](/order) · [اسألنا على واتساب](https://wa.me/447418316616)"],
    introEn: ["Eteform.com Ltd is a registered ACSP, supervised by HMRC for anti-money laundering (XTML00000224050). UK company number 09613257, registered since 2015.", "Yes. If you live in Dubai, Abu Dhabi or anywhere else in the UAE, you can form a UK limited company remotely, whatever your nationality and without travelling to the UK. Each director and owner verifies their identity online, we file the company with Companies House, and a London registered office is included for the first year. Once the file is complete, the company is usually registered within 24 hours (per GOV.UK), though that isn't guaranteed. Fee breakdown: [UK company formation cost](/en/uk-company-formation-cost).", "[Start my company from £450](/en/order) · [Ask us on WhatsApp](https://wa.me/447418316616)"],
    sectionsAr: [
      {
        title: "لمن هذه الصفحة؟",
        paragraphs: ["هذه الصفحة لمن يعيش في الإمارات ويريد تأسيس شركة بريطانية محدودة. تخيّل مصممة مستقلة في دبي معظم عملائها في لندن وبرلين، وكل نموذج تسجيل مورّدين يصلها يطلب رقم شركة بريطانية. أو تاجراً في الشارقة يريد كياناً بريطانياً لأن عملاءه أو منصة البيع التي يعمل عليها في بريطانيا. هذه أمثلة للتوضيح وليست قصص عملاء. ومنصات البيع ومزوّدو الدفع، مثل أمازون أو Stripe، يُجرون مراجعاتهم الخاصة ويتخذون قرارهم بأنفسهم.", "ولا تؤثر جنسيتك في الإجراءات. فمديرو الشركة البريطانية لا يُشترط أن يقيموا في بريطانيا، ولا تطلب قواعد التأسيس جنسية بريطانية ولا تأشيرة. وسواء كان جوازك هندياً أو مصرياً أو باكستانياً أو فلبينياً أو أردنياً أو إماراتياً، يمر كل مدير وكل شخص ذي سيطرة كبيرة بالتحقق نفسه لدى Companies House.", "هذه الصفحة تركّز على ما يخص المقيمين في الإمارات. أما العرض التجاري فراجع [الرئيسية](/)، وخطوات التسجيل لدى Companies House في [صفحة التسجيل](/uk-company-formation)."],
      },
      {
        title: "الخطوات من أول رسالة حتى شهادة التأسيس",
        paragraphs: ["الترتيب ثابت: بعد الدفع تبدأ مراجعة البيانات والتحقق من الهوية ثم التقديم لـ Companies House.", "أرسل لنا أولاً الاسم الذي تقترحه للشركة. نتأكد من توفره قبل أن تدفع أي شيء، ونتفق معك على رموز النشاط (SIC) التي تصف عمل الشركة الفعلي.", "ثم يُدفع مبلغ الطلب كاملاً.", "بعد الدفع يتحقق كل مدير ومالك من هويته عبر رابط آمن نرسله إليه. ستحتاج إلى جواز السفر، وصورة حيّة لوجهك تُلتقط أثناء التحقق، وإثبات حديث لعنوان سكنك في الإمارات باسمك، مثل فاتورة خدمات حديثة. وإن لم تكن متأكداً من المستند المناسب، فاسألنا قبل الطلب. وإن فضّلت أن تتحقق بنفسك عبر GOV.UK ثم ترسل لنا رمزك الشخصي لدى Companies House، فلا مانع. وبعد اكتمال التحقق من الهوية نُعدّ طلب التأسيس ونقدّمه إلى Companies House.", "وبعد تسجيل الشركة تصلك شهادة التأسيس والمستندات الأساسية على بريدك الإلكتروني وفي حسابك لدينا. ثم ترسل HMRC الرقم الضريبي للشركة (UTR) بالبريد إلى عنوانها المسجّل في بريطانيا، عادةً بعد نحو 15 يوماً من التأسيس. وإن كان هذا العنوان هو عنواننا في لندن، نرسل إليك الخطاب إلكترونياً.", "وإن كان عقد مع عميل أو طلب تسجيل على منصة بيع ينتظر رقم الشركة، فهناك مسار اختياري للتأسيس في اليوم نفسه بـ £156. يعمل هذا المسار في أيام عمل Companies House فقط، لملف مكتمل انتهى فيه التحقق من الهوية قبل الموعد النهائي، وهو عادةً الساعة 3 عصراً بتوقيت بريطانيا. والملف الذي يفوته الموعد يُقدَّم في يوم العمل التالي. أما موعد صدور الشهادة فيعود إلى Companies House، ولذلك فالتأسيس في اليوم نفسه ليس مضموناً."],
      },
      {
        title: "كم تكلف؟",
        paragraphs: [
          "رسوم الخدمة تبدأ من £450، ورسوم Companies House £100 منفصلة، وتحقق الهوية (تحقق مدير واحد بجواز ذي شريحة مشمول في الباقة؛ £30 لكل شخص إضافي، و£120 للجواز بلا شريحة). التفصيل الكامل للسنة الأولى في [صفحة التكلفة](/uk-company-formation-cost)، ومقارنة الباقات في [الباقات](/packages).",
        ],
      },
      {
        title: "التحقق من الهوية وأنت في الإمارات",
        paragraphs: ["صار التحقق من الهوية شرطاً قانونياً لكل من يؤسس شركة بريطانية أو يديرها أو يملكها أو يسيطر عليها. وتوضح Companies House أن بإمكانك الاستعانة بمزوّد خدمات مؤسسية معتمد للتحقق من هويتك من أي دولة، وهذا ما يختاره أغلب المقيمين في الإمارات.", "Eteform.com Ltd مزوّد خدمات مؤسسية مسجّل (ACSP)، ويخضع لإشراف HMRC في مكافحة غسل الأموال (رقم التسجيل XTML00000224050)، ولذلك نستطيع إجراء التحقق نيابة عنك. بعدها تحصل على رمز شخصي (Personal Code) مرتبط بك أنت لا بالشركة، وستحتاجه لاحقاً، ومن ذلك عند تقديم بيان التأكيد.", "ملاحظتان عمليتان إن تحققت بنفسك. خيار الرسائل النصية في GOV.UK One Login يحتاج إلى رقم جوال بريطاني، فالأسهل أن تستخدم تطبيق مصادقة على هاتفك. وقد لا تعمل خطوة الكاميرا على بعض الهواتف القديمة، وغالباً يحل الهاتف الأحدث المشكلة. ودليل [التحقق من الهوية](/verify-identity) يشرح كل شاشة.", "وإن كنتم شركاء، فانتبهوا لمن يُعدّ شخصاً ذا سيطرة كبيرة (PSC). أوضح حالة هي من يملك أكثر من 25% من الأسهم أو حقوق التصويت، وكل واحد من هؤلاء يجب أن يتحقق من هويته. وإن كانت شركة إماراتية هي التي ستملك الشركة البريطانية، فأخبرنا قبل الطلب، لأن الملكية عبر شركة أخرى تغيّر من يجب ذكره والمستندات التي نحتاجها."],
      },
      {
        title: "شركة بريطانية أم رخصة منطقة حرة في الإمارات؟",
        paragraphs: ["الخياران مختلفان من الأساس. الشركة البريطانية المحدودة تُسجَّل لدى Companies House، ولا بد أن يكون لها عنوان مسجّل داخل بريطانيا، ويمكن أن يقيم مديروها في أي مكان. أما الشركة في منطقة حرة إماراتية فتُؤسَّس داخل الدولة، وتؤكد وزارة المالية أن شركات المناطق الحرة داخلة في نطاق ضريبة الشركات، وأن الشخص المؤهل في المنطقة الحرة يستفيد من نسبة 0% على دخله المؤهل إذا استوفى الشروط. وفي الجهة البريطانية، تعدّ HMRC الشركة المؤسسة في بريطانيا مقيمة فيها ضريبياً، مع استثناءات محددة.", "ولكل خيار مزاياه وقيوده، والجواب يتوقف على مكان عملائك وعقودك ومنصاتك، وعلى المكان الذي تُدار منه الشركة فعلاً. وتسجيل شركة في بريطانيا لا يغطي النشاط الذي تمارسه داخل الإمارات، فاسأل جهة الترخيص المختصة عمّا تحتاجه لذلك. نحن نؤسس الشركات البريطانية، أما رخصة المنطقة الحرة فإجراء منفصل لدى الجهة الإماراتية. وتجد تفاصيل أوسع في [المقارنة بين الشركة البريطانية والمنطقة الحرة الإماراتية](/guide/uk-ltd-vs-uae-free-zone-comparison-2026)، وملخصاً أقصر في صفحة [بريطانيا أم دبي](/uk-vs-dubai)."],
      },
      {
        title: "الضرائب حين تعيش في الإمارات وتملك شركة بريطانية",
        paragraphs: ["الشركة المؤسسة في بريطانيا تُعدّ، مع استثناءات محددة، مقيمة فيها ضريبياً. وإذا أدرتها من الإمارات، فقد تعدّها الهيئة الاتحادية للضرائب مقيمة في الدولة أيضاً، لأنها تعامل الشركة المؤسسة في الخارج كمقيمة إذا كانت إدارتها الفعلية والسيطرة عليها في الإمارات. أما كيف ينطبق ذلك على وضعك، فهذا سؤال لمستشار ضريبي في الإمارات. نحن نؤسس الشركة، لكننا لا نقدّم استشارات ضريبية.", "في بريطانيا تتعامل الشركة مع ضريبة الشركات. ترسل HMRC الرقم الضريبي إلى العنوان المسجّل، ويجب تقديم الإقرار الضريبي للشركة حتى لو خسرت أو لم تكن عليها ضريبة.", "وفي الإمارات تُطبَّق ضريبة الشركات الاتحادية بموجب المرسوم بقانون اتحادي رقم 47 لسنة 2022، على السنوات المالية التي تبدأ في 1 يونيو 2023 أو بعده. وبحسب وزارة المالية، يخضع الدخل الخاضع للضريبة حتى 375,000 درهم لنسبة 0%، وما يزيد على ذلك لنسبة 9%. وفي تحديد الإقامة، من أهم العوامل التي تنظر إليها الهيئة الاتحادية للضرائب المكان الذي تُتخذ فيه قرارات الإدارة والقرارات التجارية الرئيسية بانتظام وفي الغالب.", "فلو كنت تدير شركتك البريطانية وحدك من شقتك في دبي مارينا، فقد يكون للبلدين معاً شأن بها. وبين بريطانيا والإمارات اتفاقية لتجنب الازدواج الضريبي وُقّعت عام 2016، ونصها منشور على GOV.UK. ويُفضَّل أن تطرح الأمر على مستشارك قبل أن تبدأ الشركة نشاطها."],
      },
      {
        title: "الحساب البنكي ومنصات الدفع",
        paragraphs: [
          "الشركة البريطانية لا تأتي ومعها حساب بنكي، ولا تحتاج إلى حساب لتسجيلها. ومن باقة المؤسس (Founder) فما فوق، نساعدك بعد التأسيس في إعداد طلب حساب أعمال لدى WorldFirst وتقديمه. ورسوم باقة المؤسس £595، ويُضاف إليها التحقق من هوية كل شخص ورسم Companies House البالغ £100، تماماً كما في باقة البداية. وتتخذ WorldFirst قرار الأهلية والموافقة بنفسها، ولا يمكننا ضمان النتيجة. ولا نفتح حسابات بنكية في الإمارات ولا في أمريكا ولا في غيرهما. وتفاصيل مساعدة الطلب على صفحة [مساعدة طلب WorldFirst](/business-banking).",
          "توقّع أسئلة عن مكان إقامة المديرين ومن أين تُدار الشركة. ومنصات الدفع تعمل بالطريقة نفسها، فكل منها يراجع الشركة بطريقته ويتخذ قراره. وتشرح صفحة [مسار Stripe](/stripe-path) ما يُطلب عادةً.",
          "من دبي وأبوظبي والشارقة كثيراً ما يتعثّر الملف عندما يكون الموقع أو صفحة المنتج أضعف من نشاط Companies House، أو عند تقديم Stripe قبل وجود حساب أعمال باسم الشركة، أو عند استخدام VPN. الترتيب العملي: شهادة + عنوان لندن المسجّل ← طلب WorldFirst (من المؤسس فما فوق) ← موقع واضح يطابق النشاط ← Stripe إن احتجته. لا نعد بموافقة البنك أو البوابة.",
          "تحويل الرصيد لاحقاً إلى بنك إماراتي مسار منفصل بينك وبين المزوّد وبنكك. ادفع أتعاب إيتيفورم عبر ما يظهر عند الدفع؛ للمساعدة راسل واتساب قبل الدفع.",
        ],
      },
      {
        title: "ما الذي لا تمنحك إياه الشركة البريطانية؟",
        paragraphs: ["ليست تأشيرة. امتلاك شركة بريطانية أو إدارتها لا يمنحك حق الإقامة أو العمل في بريطانيا. ولا تغني عن الرخصة التجارية الإماراتية للنشاط الذي تمارسه داخل الدولة."],
      },
      {
        title: "استخدام مستندات الشركة في الإمارات",
        paragraphs: ["قد يطلب منك بنك أو منطقة حرة أو جهة حكومية في الإمارات نسخة مصدّقة من شهادة تأسيس شركتك البريطانية. وفي بريطانيا، يستطيع مكتب التصديق التابع لـ GOV.UK تصديق شهادة الشركة الصادرة عن Companies House. وقد تحتاج الجهة الإماراتية إلى خطوات أخرى بعد ذلك، وتختلف المتطلبات من جهة لأخرى، فاسألها مسبقاً عن الخطوات التي تحتاجها بالضبط وترتيبها. وتشرح صفحة [تصديق المستندات](/document-legalisation) الجانب البريطاني."],
      },
      {
        title: "بعد التأسيس",
        paragraphs: ["في السنة الأولى بعض المواعيد الثابتة، أينما كنت تعيش.", "يُقدَّم بيان التأكيد مرة على الأقل كل 12 شهراً، ورسمه الحكومي لدى Companies House £50 عند تقديمه إلكترونياً، ولا تستطيع الشركة تقديمه قبل أن يتحقق جميع مديريها من هوياتهم. والحسابات السنوية الأولى مستحقة بعد 21 شهراً من التسجيل، ثم بعد 9 أشهر من نهاية كل سنة مالية. وتعرض صفحة [الالتزامات السنوية](/annual-compliance) خدمات التقديم التي نوفرها لكليهما.", "العنوان المسجّل في لندن مشمول في السنة الأولى، وبعدها تجدده معنا أو تعيّن عنواناً بريطانياً آخر، لكن لا بد أن يكون للشركة عنوان مسجّل دائماً. ولتغيير العنوان المسجّل لاحقاً، تقدّم الشركة التغيير إلكترونياً إلى Companies House باستخدام رمز المصادقة الخاص بالشركة. وترسل Companies House هذا الرمز بالبريد إلى العنوان المسجّل، وإن لم تكن تستطيع الوصول إلى ذلك العنوان، يمكنك طلب إرساله إلى عنوان سكنك بدلاً منه.", "ويظهر عنوان المراسلات الخاص بك كمدير في السجل العام لدى Companies House. فإن لم تُرد أن يظهر عنوان سكنك في الإمارات هناك، فباقة المؤسس وما فوقها تتضمن عنوان مراسلات للمدير في لندن. وإذا احتجت لاحقاً إلى عنوان تجاري في بريطانيا أو إلى من يتولى مراسلات أعمالك الأخرى، فخدمة [المكتب الافتراضي](/service/virtual-office) تغطي ذلك."],
      },
    ],
    sectionsEn: [
      {
        title: "Who this page is for",
        paragraphs: ["This page is for people who live in the UAE and want a UK limited company. Picture a freelance designer in Dubai whose clients are mostly in London and Berlin, and who keeps being asked for a UK company number on supplier forms. Or a trader in Sharjah who wants a UK entity because their customers or a marketplace are in the UK. These are illustrations, not client stories. Marketplaces and payment providers such as Amazon or Stripe run their own checks and decide for themselves.", "Your nationality doesn't change the process. Directors of a UK company don't have to live in the UK, and the formation rules don't ask for British citizenship or a UK visa. Whether your passport is Indian, Egyptian, Pakistani, Filipino, Jordanian or Emirati, every director and every person with significant control goes through the same Companies House identity check.", "This page covers the UAE side of things. For the commercial overview start on the [homepage](/en). For Companies House filing steps see [registration steps](/en/uk-company-formation)."],
      },
      {
        title: "The steps, from first message to certificate",
        paragraphs: ["The order is fixed: after payment, the review of details and identity verification begins, then the submission to Companies House.", "First, send us your proposed company name. We check it's available before you pay anything, and we agree the SIC codes that describe what the business will actually do.", "Then the order is paid in full.", "After payment, each director and owner verifies their identity. We send a secure link, and you'll need your passport, a live photo of your face taken during the check, and a recent proof of your UAE home address in your name, such as a recent utility bill. If you're not sure which document will work, ask us before you order. If you'd rather verify yourself on GOV.UK and send us your Companies House personal code, that works too. Once the identity checks are complete, we prepare the incorporation form and file it with Companies House.", "Once the company is registered, the certificate of incorporation and core documents arrive by email and in your client area. HMRC posts the company's tax reference, the UTR, to the company's UK registered office, usually about 15 days after incorporation. If that office is our London address, we share the letter with you digitally.", "If a client contract or a marketplace application is waiting on the company number, there's an optional same-day incorporation path for £156. It runs on Companies House business days only, for a complete file with the identity checks done before the cut-off, which is usually 3pm UK time. A file that misses the window is filed on the next business day. When the certificate is issued depends on Companies House, so same-day timing isn't guaranteed."],
      },
      {
        title: "What it costs",
        paragraphs: [
          "Service fees start at £450. The Companies House fee (£100) and identity checks (one director with a chip passport included in the package; £30 per additional person, £120 without a chip) are separate. Full year-1 breakdown: [UK company formation cost](/en/uk-company-formation-cost). Tier comparison: [packages](/en/packages).",
        ],
      },
      {
        title: "Identity checks from the UAE",
        paragraphs: ["Identity verification is a legal requirement for anyone who sets up, runs, owns or controls a UK company. Companies House says you can use an authorised agent to verify you from any country, which is the route most UAE residents take.", "Eteform.com Ltd is a registered ACSP, supervised by HMRC for anti-money laundering (XTML00000224050), so we can carry out the check for you. You then receive a personal code, which belongs to you rather than the company. You'll need it again later, including when the confirmation statement is filed.", "Two practical points if you verify yourself. The GOV.UK One Login text-message option needs a working UK mobile number, so an authenticator app is the easier choice. And the camera step may not work on some older phones; a newer phone usually solves it. The [identity verification guide](/en/verify-identity) shows each screen.", "If you're one of several partners, check who counts as a person with significant control. The most common case is anyone holding more than 25% of the shares or voting rights, and each of them has to verify. If a UAE company rather than a person will own the UK company, tell us before you order, because ownership through another company changes who has to be named and which documents we need."],
      },
      {
        title: "UK Ltd vs UAE free zone licence",
        paragraphs: ["These aren't two versions of the same thing. A UK limited company is registered with Companies House and must have a registered office in the UK. Its directors can live anywhere. A company set up in a UAE free zone is incorporated in the UAE, and the UAE Ministry of Finance confirms that free zone companies are within the scope of UAE corporate tax; one that meets the conditions to be a Qualifying Free Zone Person can pay 0% on its qualifying income. On the UK side, HMRC treats a company incorporated in the UK as UK resident for tax, with certain exceptions.", "Each has its own trade-offs, and the right answer depends on where your customers, contracts and platforms are and where the work is really managed from. A UK company registration doesn't cover business you carry out inside the Emirates, so check with the relevant UAE licensing authority what you need for that. We form UK companies; a UAE free zone licence is a separate process with the UAE authority. Our [UK Ltd vs UAE free zone comparison](/en/guide/uk-ltd-vs-uae-free-zone-2026) goes into more detail, and the shorter [UK vs Dubai page](/en/uk-vs-dubai) sets the two side by side."],
      },
      {
        title: "Tax when you live in the UAE and own a UK company",
        paragraphs: ["A company incorporated in the UK is, with certain exceptions, UK resident for tax. If you run it from the UAE, the UAE Federal Tax Authority may also treat it as UAE resident, because a company incorporated abroad is resident there if it is effectively managed and controlled in the UAE. How that plays out is a question for a UAE tax adviser. We form the company, but we don't give tax advice.", "In the UK, the company deals with Corporation Tax. HMRC posts the UTR to the registered office, and a company tax return is due even when the company makes a loss or owes nothing.", "In the UAE, federal corporate tax applies to financial years starting on or after 1 June 2023, under Federal Decree-Law No. 47 of 2022. According to the Ministry of Finance, taxable income up to AED 375,000 is taxed at 0% and income above that at 9%. For residence, one of the key factors the Federal Tax Authority looks at is where the main management and commercial decisions are regularly and mostly made.", "So if you run a UK company single-handedly from your apartment in Dubai Marina, both countries may have an interest in it. The UK and the UAE have a double taxation convention, signed in 2016 and published on GOV.UK. It's worth raising with your adviser before the company starts trading."],
      },
      {
        title: "Banking and payment platforms",
        paragraphs: [
          "A UK company doesn't come with a bank account, and you don't need one to register it. From the Founder package upward, once the company exists, we help you prepare and submit a WorldFirst business account application. Founder is £595 as a package fee, with the identity check for each person and the £100 Companies House fee added on top, just as with Starter. WorldFirst makes its own decision on eligibility and approval, and we can't guarantee the outcome. We don't open bank accounts in the UAE, the US or anywhere else. Details of the application help are on [WorldFirst application help](/en/business-banking).",
          "Expect questions about where the directors live and where the business is run from. Payment platforms work the same way: each runs its own checks on the company and decides for itself. Our [Stripe path page](/en/stripe-path) explains what usually comes up.",
          "From Dubai, Abu Dhabi and Sharjah, files often stall when the website is weaker than the Companies House activity, when Stripe is applied for before a company business account exists, or when a VPN hides the real location. Practical order: certificate + London registered office → WorldFirst application (Founder+) → clear matching website → Stripe if needed. We do not promise bank or gateway approval.",
          "Moving balances later to a UAE bank is a separate step between you, the provider and your bank. Pay Eteform fees using the options shown at checkout; message WhatsApp before paying if you need help.",
        ],
      },
      {
        title: "What a UK company won't do for you",
        paragraphs: ["It isn't a visa. Owning or running a UK company gives you no right to live or work in the UK. It doesn't replace a UAE trade licence for business you carry out in the Emirates either."],
      },
      {
        title: "Using your UK company documents in the UAE",
        paragraphs: ["A UAE bank, free zone or government office may ask for a legalised copy of your UK certificate of incorporation. In the UK, GOV.UK's Legalisation Office can legalise a company certificate issued by Companies House. The UAE recipient may need further steps after that, and requirements vary from one recipient to another, so ask it exactly which steps it needs, and in what order, before you start. Our [document legalisation page](/en/document-legalisation) covers the UK side."],
      },
      {
        title: "After incorporation",
        paragraphs: ["The first year comes with a few fixed deadlines, wherever you live.", "The confirmation statement is due at least once every 12 months. Companies House charges a government fee of £50 to file it online, and the company can't file it until all of its directors have verified their identity. The first annual accounts are due 21 months after the company is registered, and 9 months after each year end after that. Our [annual compliance page](/en/annual-compliance) covers the filing services we offer for both.", "The London registered office is included for the first year. After that you can renew it with us or appoint another UK address, but the company must always have one. To change the registered office later, the company files the change with Companies House online using its company authentication code. Companies House posts that code to the registered office, and if you can't access that address you can ask for it to be sent to your home address instead.", "Your service address as a director appears on the public Companies House register. If you'd rather not show your UAE home address there, the Founder package and above include a London director service address. And if you later want a UK trading address or help handling other business mail, our [virtual office](/en/service/virtual-office) service covers that."],
      },
    ],
    closingAr:
      {
        title: "ابدأ تأسيس شركتك البريطانية من الإمارات",
        paragraphs: ["أرسل الاسم المقترح لشركتك إلى start@eteform.com، واذكر لغتك المفضلة، العربية أو الإنجليزية، والموعد الذي تحتاج فيه الشركة. سنتأكد من توفر الاسم قبل أن تدفع أي شيء. ويمكنك أيضاً مراسلتنا على واتساب +44 7418 316616.", "[ابدأ تأسيس شركتك من £450](/order) · [اسألنا على واتساب](https://wa.me/447418316616)"],
      },
    closingEn:
      {
        title: "Start your UK company from the UAE",
        paragraphs: ["Email your proposed company name to start@eteform.com, and tell us your preferred language, Arabic or English, and when you need the company. We'll check the name is available before you pay anything. You can also message us on WhatsApp at +44 7418 316616.", "[Start my company from £450](/en/order) · [Ask us on WhatsApp](https://wa.me/447418316616)"],
      },
    faqTitleAr: "أسئلة شائعة",
    faqTitleEn: "Frequently asked questions",
    faqsAr: [
      { id: "uae-faq-1", question: "هل يمكن للمقيم الأجنبي في دبي فتح شركة بريطانية؟", answer: "نعم. جنسيتك لا تغيّر الإجراءات. سواء كان جوازك هندياً أو باكستانياً أو مصرياً أو فلبينياً أو أردنياً أو إماراتياً، يمر كل مدير وكل شخص ذي سيطرة كبيرة بالتحقق نفسه من الهوية لدى Companies House، ولا تشترط قواعد التأسيس البريطانية جنسية بريطانية أو تأشيرة." },
      { id: "uae-faq-2", question: "هل أُعدّ غير مقيم في بريطانيا إذا كنت أعيش في الإمارات؟", answer: "هذا لا يؤثر في التأسيس. يجوز أن يعيش مدير الشركة البريطانية في أي بلد، فإقامتك في الإمارات لا تسهّل التسجيل ولا تمنعه. ما تحتاجه الشركة هو عنوان مسجّل داخل بريطانيا وتحقق من هويات أصحابها. أما وضعك الضريبي الشخصي فمسألة منفصلة، فاسأل عنها مستشاراً ضريبياً في الإمارات." },
      { id: "uae-faq-3", question: "كم تكلفة تأسيس شركة بريطانية من دبي؟", answer: "من الإمارات نفس هيكل الرسوم العام: الخدمة من £450 مع تحقق هوية مدير واحد مشمول (£30 لكل شخص إضافي، و£120 بلا شريحة)، ورسوم Companies House £100 منفصلة. التفصيل في [صفحة التكلفة](/uk-company-formation-cost)، ومقارنة الباقات في [الباقات](/packages)." },
      { id: "uae-faq-4", question: "ما المستندات المطلوبة من المقيم في الإمارات؟", answer: "جواز سفر ساري لكل مدير ومالك، وصورة حيّة تُلتقط أثناء التحقق من الهوية، وإثبات حديث لعنوان سكنك في الإمارات باسمك مثل فاتورة خدمات حديثة، واسم شركة متاح للتسجيل، ووصف مختصر لنشاط الشركة." },
      { id: "uae-faq-5", question: "هل أحتاج رقم جوال بريطاني للتحقق من هويتي وأنا في الإمارات؟", answer: "لا. خيار الرسائل النصية في GOV.UK One Login يحتاج إلى رقم جوال بريطاني، لكن تطبيق المصادقة يؤدي الغرض نفسه. ويمكننا أيضاً إجراء التحقق نيابة عنك، فإيتيفورم (Eteform.com Ltd) مزوّد خدمات مؤسسية مسجّل (ACSP)، ويخضع لإشراف HMRC في مكافحة غسل الأموال (رقم التسجيل XTML00000224050)." },
      { id: "uae-faq-6", question: "هل أحتاج عنواناً في بريطانيا لفتح شركة بريطانية من دبي؟", answer: "الشركة تحتاجه، ولن تضطر إلى البحث عنه. لا بد لكل شركة بريطانية من عنوان مسجّل داخل بريطانيا، والعنوان المسجّل في لندن مشمول في السنة الأولى. والخطابات التي تصل إليه من Companies House وHMRC نمسحها ضوئياً ونرسلها لك إلكترونياً." },
      { id: "uae-faq-7", question: "كم يستغرق التأسيس؟", answer: "يستغرق التحقق بجواز فيه شريحة عادةً نحو ساعة. وبعد اكتمال الملف والدفع الشركة عادةً تُسجّل خلال 24 ساعة حسب GOV.UK بحسب Companies House. هذه مدد معتادة وليست ضماناً. والتأسيس في اليوم نفسه مسار اختياري بـ £156 في أيام عمل Companies House، لملف مكتمل قبل الموعد النهائي الذي يكون عادةً الساعة 3 عصراً بتوقيت بريطانيا، ويبقى موعد صدور الشهادة بيد Companies House." },
      { id: "uae-faq-8", question: "كم الساعة بتوقيت الإمارات آخر موعد للتأسيس في اليوم نفسه؟", answer: "الموعد عادةً الساعة 3 عصراً بتوقيت المملكة المتحدة، أي 7 مساءً بتوقيت الإمارات حين تكون بريطانيا على توقيت غرينتش، و6 مساءً خلال التوقيت الصيفي البريطاني. ومسار التأسيس في اليوم نفسه اختياري برسم £156، ويعمل في أيام العمل لدى Companies House لملف مكتمل أُنجز فيه التحقق من الهوية، وموعد صدور الشهادة يعود إلى Companies House، فالتأسيس في اليوم نفسه غير مضمون." },
      { id: "uae-faq-9", question: "هل تمنحني الشركة البريطانية تأشيرة أو حق العمل في بريطانيا؟", answer: "لا. تسجيل شركة Ltd أو امتلاكها لا يمنح حق الإقامة أو العمل في بريطانيا. وتذكر GOV.UK أنك قد تحتاج إلى تأشيرة للقدوم إلى بريطانيا من أجل العمل، وأداة التحقق من التأشيرات فيها تبيّن المسارات التي تنطبق عليك." },
      { id: "uae-faq-10", question: "هل تفتحون لشركتي البريطانية حساباً بنكياً في الإمارات؟", answer: "لا. من باقة المؤسس (Founder) فما فوق نساعدك في إعداد طلب حساب أعمال لدى WorldFirst وتقديمه. والقرار لدى WorldFirst، والموافقة غير مضمونة." },
      { id: "uae-faq-11", question: "هل يجوز أن أدير شركة بريطانية وأنا مقيم في الإمارات؟", answer: "نعم من الجانب البريطاني، فقواعد Companies House تسمح بأن يعيش المدير في أي مكان. لكن التسجيل في بريطانيا لا يغطي النشاط الذي تمارسه داخل الإمارات، فاسأل جهة الترخيص المختصة في الإمارات عما تحتاجه لذلك، واسأل مستشاراً ضريبياً في الإمارات عن معاملة الشركة إذا كنت تديرها من هناك." },
      { id: "uae-faq-12", question: "هل تخضع شركتي البريطانية لضريبة الشركات الإماراتية إذا أدرتها من دبي؟", answer: "قد تخضع لها. فالهيئة الاتحادية للضرائب تعدّ الشركة المؤسسة في الخارج مقيمة في الإمارات إذا كانت إدارتها الفعلية والسيطرة عليها في الدولة. استشر مستشاراً ضريبياً في الإمارات بشأن وضعك." },
      { id: "uae-faq-13", question: "كيف تصلني خطابات شركتي البريطانية وأنا في الإمارات؟", answer: "نرسلها لك إلكترونياً. خطابات Companies House وHMRC، ومنها خطاب الرقم الضريبي (UTR) الذي يصل عادةً بعد نحو 15 يوماً من التأسيس، تصل إلى عنواننا المسجّل في لندن، فنمسحها ضوئياً ونرسلها لك. وإذا أردت مساعدة في التعامل مع بريد أعمالك الآخر، فخدمة المكتب الافتراضي لدينا، المتاحة كخدمة إضافية، تغطي ذلك." },
      { id: "uae-faq-14", question: "هل تصل مدفوعات Stripe إلى بنكي في الإمارات مباشرة؟", answer: "عادةً تدفع Stripe إلى حساب أعمال باسم الشركة البريطانية، لا إلى حسابك الشخصي في الإمارات. تحويل الرصيد لاحقاً يعتمد على مزوّد الحساب (مثل WorldFirst إن قُبل الطلب) وعلى بنكك. لا نعد بمسار تحويل أو توقيت محدد. راجع [مسار Stripe](/stripe-path)." },
    ],
    faqsEn: [
      { id: "uae-faq-1", question: "Can expats living in Dubai open a UK company?", answer: "Yes. Your nationality doesn't change the process. Whether your passport is Indian, Pakistani, Egyptian, Filipino, Jordanian or Emirati, every director and every person with significant control goes through the same Companies House identity check, and UK formation rules don't ask for British nationality or a UK visa." },
      { id: "uae-faq-2", question: "If I live in the UAE, does that make me a non-resident for forming a UK company?", answer: "It doesn't matter for formation. Directors of a UK company can live in any country, so living in the UAE neither helps nor blocks the registration. What the company needs is a UK registered office and verified identities. Your own tax position is a separate question, so ask a UAE tax adviser." },
      { id: "uae-faq-3", question: "How much does it cost to form a UK company from Dubai?", answer: "Same fee structure from this country: service from £450 with one director's ID check included (£30 per additional person, £120 without a chip), and Companies House £100 separate. Full breakdown: [UK company formation cost](/en/uk-company-formation-cost). Tiers: [packages](/en/packages)." },
      { id: "uae-faq-4", question: "What documents do I need as a UAE resident?", answer: "A valid passport for each director and owner, a live photo taken during the identity check, a recent proof of your UAE home address in your name such as a recent utility bill, an available company name and a short description of what the business will do." },
      { id: "uae-faq-5", question: "Do I need a UK mobile number to verify my identity from the UAE?", answer: "No. The GOV.UK One Login text-message option needs a UK mobile number, but an authenticator app works instead. Or we can carry out the check for you: Eteform.com Ltd is a registered ACSP, supervised by HMRC for anti-money laundering (XTML00000224050)." },
      { id: "uae-faq-6", question: "Do I need a UK address to open a UK company from Dubai?", answer: "The company does, and you don't have to find one. Every UK company needs a registered office in the UK, and a London registered office is included for the first year. Letters from Companies House and HMRC that arrive there are scanned and sent to you digitally." },
      { id: "uae-faq-7", question: "How long does it take?", answer: "With a chip passport, the identity check usually takes about an hour. Once the file is complete and paid, the company is usually registered within 24 hours (per GOV.UK), depending on Companies House. These are typical times, not guarantees. Same-day incorporation is an optional £156 path on Companies House business days for a complete file before the cut-off, usually 3pm UK time, and the certificate time still depends on Companies House." },
      { id: "uae-faq-8", question: "What time is the same-day cut-off in UAE time?", answer: "It's usually 3pm UK time, which is 7pm in the UAE while the UK is on GMT and 6pm during British Summer Time. Our optional same-day path costs £156 and runs on Companies House business days for a complete file with identity checks done, and the time the certificate is issued depends on Companies House, so same-day isn't guaranteed." },
      { id: "uae-faq-9", question: "Will a UK company give me a UK visa or the right to work in the UK?", answer: "No. Forming or owning a UK company gives no right to live or work in the UK. GOV.UK says you may need a visa to come to the UK to work, and its visa checker shows which routes apply to you." },
      { id: "uae-faq-10", question: "Can you open a bank account for my UK company in the UAE?", answer: "No. From the Founder package upward, we help you prepare and submit a WorldFirst business account application. WorldFirst decides, and approval isn't guaranteed." },
      { id: "uae-faq-11", question: "Can I run a UK company while living in the UAE?", answer: "Yes, on the UK side. Companies House rules let directors live anywhere. A UK registration doesn't cover business you carry out inside the Emirates, though, so check with the relevant UAE licensing authority what you need for that, and ask a UAE tax adviser how the company would be treated if you manage it from the UAE." },
      { id: "uae-faq-12", question: "Does UAE corporate tax apply to a UK company I run from Dubai?", answer: "It might. The UAE Federal Tax Authority treats a company incorporated abroad as UAE resident if it is effectively managed and controlled in the UAE. Get advice from a UAE tax adviser on your own situation." },
      { id: "uae-faq-13", question: "How do I get my UK company's letters while I'm in the UAE?", answer: "We send them to you digitally. Letters from Companies House and HMRC, including the UTR letter that usually arrives about 15 days after incorporation, come to our London registered office and are scanned and shared with you. If you also want help handling other business mail, our virtual office service, available as an add-on, covers that." },
      { id: "uae-faq-14", question: "Do Stripe payouts land in my UAE bank directly?", answer: "Stripe usually pays a business account in the UK company name, not your personal UAE account. Moving balances later depends on the account provider (such as WorldFirst if approved) and on your bank. We do not promise a transfer path or timing. See the [Stripe path](/en/stripe-path)." },
    ],
  },
  kuwait: {
    h1Ar: "شركة UK Ltd خاصة محدودة من الكويت",
    h1En: "Forming a UK limited company from Kuwait",
    metaAr: "للمستشارين والتجار ورواد الأعمال الرقميين في الكويت: أسّس UK Ltd عن بُعد، وجهّز الجواز وإثبات العنوان، واعرف كيف تصدّق المستندات البريطانية للاستخدام في الكويت، وما الإيداعات السنوية المطلوبة.",
    metaEn: "For consultants, traders and digital founders in Kuwait: form a UK Ltd remotely, prepare passport and address proof, legalise UK documents for Kuwaiti use, and understand annual UK filings.",
    leadAr: "نسمع غالباً ثلاث حاجات: مهنيون يريدون التعاقد مع عملاء في بريطانيا أو أوروبا عبر شركة بدل التعاقد بصفتهم الشخصية؛ وتجار يشترون من موردين بريطانيين ويريدون طرفاً يستطيع المورد التحقق منه؛ ورواد أعمال رقميون تطلب منهم منصاتهم أو شركاؤهم شركة مسجلة في جهة معروفة. أما إن كان كل عملائك وتشغيلك داخل الكويت، فالهيكل الكويتي هو الأنسب عادةً، وقد تضيف الشركة البريطانية تكلفة بلا فائدة.",
    leadEn: "We typically hear three needs from Kuwait: professionals who want to contract with UK or European clients through a company rather than personally; traders who buy from UK suppliers and want a counterpart those suppliers can verify; and digital founders whose platforms or partners ask for a company registered in a recognised jurisdiction. If your clients and operations are all inside Kuwait, a Kuwaiti structure is usually the relevant one, and a UK company may add costs without benefit.",
    sectionsAr: [
    {
      title: "متى تكون الشركة البريطانية خياراً منطقياً لرواد الأعمال في الكويت؟",
      body: "نسمع غالباً ثلاث حاجات: مهنيون يريدون التعاقد مع عملاء في بريطانيا أو أوروبا عبر شركة بدل التعاقد بصفتهم الشخصية؛ وتجار يشترون من موردين بريطانيين ويريدون طرفاً يستطيع المورد التحقق منه؛ ورواد أعمال رقميون تطلب منهم منصاتهم أو شركاؤهم شركة مسجلة في جهة معروفة. أما إن كان كل عملائك وتشغيلك داخل الكويت، فالهيكل الكويتي هو الأنسب عادةً، وقد تضيف الشركة البريطانية تكلفة بلا فائدة.",
    },
    {
      title: "قبل البدء: راجع وضعك في الكويت",
      body: "قد تختلف القواعد المحلية بين المواطن الكويتي ومواطني الخليج والمقيمين الوافدين بخصوص تملك أو إدارة نشاط خارجي، خاصة لمن يعمل موظفاً. راجع عقد عملك وشروط إقامتك قبل أن تصبح مديراً. هذا شأن كويتي لا نقدم فيه استشارة.",
    },
    {
      title: "تأسيس عن بُعد ومنفصل عن الإقامة",
      body: "لا حاجة للسفر. يجب أن يكون للشركة عنوان مسجل في بريطانيا، ولا يلزم أن يقيم المديرون هناك ([GOV.UK](https://www.gov.uk/limited-company-formation/company-address)). ولا تمنحك الشركة حق الإقامة في بريطانيا.",
    },
    {
      title: "ما الذي سنطلبه منك",
      body: "هذه قائمة Eteform المعتادة، وليست اشتراطاً رسمياً كويتياً.",
      bullets: [
        "جواز ساري لكل مدير ومساهم، أياً كانت الجنسية.",
        "إثبات حديث لعنوان سكنك في الكويت باسمك. وإذا كانت البطاقة المدنية تكتب العنوان بالعربية أو تهجّي اسمك بشكل مختلف عن الجواز، سنوضح ما يحتاج مطابقة.",
        "وصف مختصر وصادق للنشاط ودول عملائك الرئيسيين — على أساسه نحدد رمز SIC وتُبنى أسئلة البنوك لاحقاً.",
      ],
    },
    {
      title: "تحقق الهوية",
      body: "يجب على المديرين وذوي السيطرة الجوهرية التحقق من هويتهم لدى Companies House ([GOV.UK](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house)). تدعم Eteform كل الجنسيات، بما فيها الجوازات بدون شريحة. راجع [تحقق الهوية](/identity-verification).",
    },
    {
      title: "استخدام المستندات البريطانية في الكويت",
      body: "الكويت غير مدرجة ضمن أطراف اتفاقية لاهاي للأبوستيل ([HCCH](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41)). فإذا طلبت وزارة أو بنك كويتي مستنداً بريطانياً، فتوقّع تصديق FCDO ([GOV.UK](https://www.gov.uk/get-document-legalised)) ثم أي تصديق من السفارة أو جهة محلية تحدده الجهة المستلمة. اطلب منها القائمة الدقيقة قبل البدء. راجع [توثيق المستندات](/document-legalisation).",
    },
    {
      title: "توقعات واقعية للبنوك",
      body: "حساب الأعمال طلب منفصل. في باقة Founder نساعدك في تجهيز وتقديم طلب WorldFirst، والقرار لها. وجود عقود العملاء أو مسودات الفواتير جاهزة يساعد أي مزود على فهم النشاط. راجع [الحسابات البنكية](/uk-banking). لبوابات الدفع بعد الحساب راجع [مسار Stripe](/stripe-path). تحويل الرصيد لاحقاً إلى بنك كويتي يعتمد على المزوّد وبنكك — لا نعد بطريقة تحويل بعينها.",
    },
    {
      title: "الالتزامات السنوية والضرائب",
      bullets: [
        "بريطانيا: إقرار تأكيد بيانات سنوي ([GOV.UK](https://www.gov.uk/file-your-confirmation-statement-with-companies-house))، وحسابات سنوية، وإقرارات ضريبة الشركات ([GOV.UK](https://www.gov.uk/company-tax-returns)) — حتى في سنة بلا نشاط يُذكر. والتأخير يجر غرامات. راجع [الالتزامات السنوية](/annual-compliance).",
        "الكويت: القواعد الضريبية على الشركات والأفراد تعتمد على الملكية والنشاط؛ راجع [وزارة المالية](https://www.mof.gov.kw) أو مستشاراً محلياً. واتفاقية تجنب الازدواج الضريبي بين بريطانيا والكويت منشورة على [GOV.UK](https://www.gov.uk/government/publications/kuwait-tax-treaties).",
      ],
    },
    {
      title: "مثال افتراضي",
      body: "للتوضيح فقط: مستشار هندسي في الكويت يفضّل عميله البريطاني الدفع لشركة، فيؤسس UK Ltd ويسجّل مواعيد الإيداع البريطانية في تقويمه من اليوم الأول، ويجعل عقد العميل باسم الشركة.",
    },
    {
      title: "صفحات للقراءة بعدها",
      body: "[الرئيسية — ابدأ التأسيس](/) · [الباقات](/packages) · [الالتزامات السنوية](/annual-compliance) · [تحقق الهوية](/identity-verification) · [تكلفة التأسيس](/uk-company-formation-cost) · [خطوات التسجيل](/uk-company-formation) · [/qatar](/qatar)",
    },
    {
      title: "أرسل لنا نشاطك ودول عملائك — ونقول لك بصراحة هل الشركة البريطانية مناسبة لك.",
      body: "واتساب: +44 7418 316616 ← [راسلنا على واتساب](https://wa.me/447418316616) · [قارن الباقات](/packages) · [ابدأ من الرئيسية](/)",
    },
    ],
    sectionsEn: [
    {
      title: "When a UK company makes sense for founders in Kuwait",
      body: "We typically hear three needs from Kuwait: professionals who want to contract with UK or European clients through a company rather than personally; traders who buy from UK suppliers and want a counterpart those suppliers can verify; and digital founders whose platforms or partners ask for a company registered in a recognised jurisdiction. If your clients and operations are all inside Kuwait, a Kuwaiti structure is usually the relevant one, and a UK company may add costs without benefit.",
    },
    {
      title: "Before you start: check your own position in Kuwait",
      body: "Kuwaiti nationals, GCC nationals and expatriate residents can face different local rules on owning or running outside businesses, particularly when employed. Check your employment contract and residency conditions before you become a director. This is a Kuwait-side question that we do not advise on.",
    },
    {
      title: "Remote formation, separate from residence",
      body: "No travel is needed. The company must have a UK registered office, and directors need not live in the UK ([GOV.UK](https://www.gov.uk/limited-company-formation/company-address)). The company does not give you UK residence rights.",
    },
    {
      title: "What we will ask you for",
      body: "This is Eteform's usual list, not an official Kuwaiti requirement.",
      bullets: [
        "A valid passport for each director and shareholder, whatever the nationality.",
        "A recent proof of your residential address in Kuwait showing your name. If your Civil ID shows the address in Arabic and spells your name differently from your passport, we will flag what needs reconciling.",
        "A short, honest description of the activity and the countries of your main clients — this drives the SIC code and later banking questions.",
      ],
    },
    {
      title: "Identity verification",
      body: "Directors and people with significant control must verify their identity for Companies House ([GOV.UK](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house)). Eteform supports all nationalities, including passports without a chip. See [identity verification](/identity-verification).",
    },
    {
      title: "Using UK documents in Kuwait",
      body: "Kuwait is not listed as a party to the Hague Apostille Convention ([HCCH](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41)). If a Kuwaiti ministry or bank asks for a UK document, expect FCDO legalisation ([GOV.UK](https://www.gov.uk/get-document-legalised)) plus any embassy or local attestation the recipient specifies. Ask the recipient for its exact list before starting. See [document legalisation](/document-legalisation).",
    },
    {
      title: "Banking expectations",
      body: "A business account is a separate application. With the Founder package we help prepare and submit a WorldFirst application; WorldFirst decides. Having your client contracts or draft invoices ready helps any provider understand the activity. See [UK banking](/uk-banking). For payment gateways after the account, see the [Stripe path](/stripe-path). Moving balances later to a Kuwaiti bank depends on the provider and your bank — we do not promise a specific transfer method.",
    },
    {
      title: "Annual duties and tax",
      bullets: [
        "UK: the company files a confirmation statement each year ([GOV.UK](https://www.gov.uk/file-your-confirmation-statement-with-companies-house)), annual accounts and Company Tax Returns ([GOV.UK](https://www.gov.uk/company-tax-returns)), even in a quiet year. Missing deadlines leads to penalties. See [annual compliance](/annual-compliance).",
        "Kuwait: Kuwait's tax rules for companies and individuals depend on ownership and activity; check the Ministry of Finance ([mof.gov.kw](https://www.mof.gov.kw)) or a local adviser. The UK–Kuwait double taxation agreement is on [GOV.UK](https://www.gov.uk/government/publications/kuwait-tax-treaties).",
      ],
    },
    {
      title: "Example (hypothetical)",
      body: "Illustration only: a Kuwait-based engineering consultant whose UK client prefers paying a company forms a UK Ltd, books the UK filing deadlines into his calendar on day one, and keeps the client contract in the company's name.",
    },
    {
      title: "Pages to read next",
      body: "[Homepage — start formation](/en) · [packages](/en/packages) · [annual compliance](/en/annual-compliance) · [identity verification](/en/identity-verification) · [formation cost](/en/uk-company-formation-cost) · [registration steps](/en/uk-company-formation) · [/en/qatar](/en/qatar)",
    },
    {
      title: "Send us your activity and your clients' countries — we'll tell you whether a UK company fits.",
      body: "WhatsApp: +44 7418 316616 → [Chat on WhatsApp](https://wa.me/447418316616) · [Compare packages](/packages) · [Start on the homepage](/en)",
    },
    ],
    faqsAr: [
    {
      id: "kuwait-copy-faq-1",
      question: "هل يمكن أن أكون المدير والمساهم الوحيد؟",
      answer: "نعم، الشركة البريطانية الخاصة المحدودة يمكن أن يكون لها شخص واحد بالصفتين.",
    },
    {
      id: "kuwait-copy-faq-2",
      question: "هل تكفي البطاقة المدنية للتحقق؟",
      answer: "التحقق يعتمد على الجواز، والبطاقة المدنية قد تساعد في مطابقة العنوان أو الاسم.",
    },
    {
      id: "kuwait-copy-faq-3",
      question: "هل تحتاج الشركة محاسباً بريطانياً كل سنة؟",
      answer: "تحتاج حسابات وإقرارات ضريبية سنوياً، ومن يجهّزها اختيارك؛ ولدينا خدمات امتثال إن أردت.",
    },
    {
      id: "kuwait-copy-faq-4",
      question: "هل تستطيع الشركة ممارسة نشاط داخل الكويت؟",
      answer: "النشاط المحلي قد يتطلب تسجيلاً أو ترخيصاً كويتياً. استشر مختصاً كويتياً أولاً.",
    },
    {
      id: "kuwait-copy-faq-5",
      question: "ماذا لو لم يكن للشركة دخل في سنتها الأولى؟",
      answer: "الإيداعات تبقى مستحقة؛ حتى الشركة الخاملة تقدم إيداعاتها.",
    },
    ],
    faqsEn: [
    {
      id: "kuwait-copy-faq-1",
      question: "Can I be the only director and shareholder?",
      answer: "Yes, a UK private limited company can have one person as both.",
    },
    {
      id: "kuwait-copy-faq-2",
      question: "Is my Civil ID enough for verification?",
      answer: "Verification is based on your passport; the Civil ID may support address or name matching.",
    },
    {
      id: "kuwait-copy-faq-3",
      question: "Does a UK company need a UK accountant every year?",
      answer: "It needs accounts and tax filings every year; who prepares them is your choice. We offer compliance services if you prefer.",
    },
    {
      id: "kuwait-copy-faq-4",
      question: "Can the company trade inside Kuwait?",
      answer: "Trading locally may require Kuwaiti registration or licensing. Ask a Kuwaiti adviser before routing local sales.",
    },
    {
      id: "kuwait-copy-faq-5",
      question: "What if the company has no income in its first year?",
      answer: "Filings are still due; a dormant or low-activity company still files.",
    },
    ],
  },
  qatar: {
    h1Ar: "شركة UK Ltd من قطر",
    h1En: "Forming a UK company from Qatar",
    metaAr: "من الدوحة: أسّس UK Ltd عن بُعد، وخطط مسبقاً لمن هم المديرون والملاك، وصدّق المستندات البريطانية للاستخدام في قطر، وافصل الإيداعات البريطانية عن القواعد الضريبية القطرية.",
    metaEn: "Founders in Doha: form a UK Ltd remotely, plan who the directors and owners are, legalise UK documents for Qatari use, and keep UK filings separate from Qatar's tax rules.",
    leadAr: "كثير من المؤسسين في قطر يبنون أعمالهم مع شركاء: فرد من العائلة، أو شريك مؤسس في بلد آخر، أو شركة قطرية قائمة. حدد الملكية أولاً، لأنها تحدد من يجب أن يتحقق من هويته وما الذي يظهر في السجل العام. يمكن أن يكون مساهمو الشركة البريطانية أفراداً أو شركات أو الاثنين، ويُسجَّل في السجل كل مدير وكل شخص ذي سيطرة جوهرية (عموماً من يملك أكثر من 25% من الأسهم أو حقوق التصويت) ([GOV.UK](https://www.gov.uk/guidance/people-with-significant-control-pscs)).",
    leadEn: "Founders in Qatar often build businesses with partners: a family member, a co-founder abroad or an existing Qatari company. Decide ownership first, because it determines who must verify their identity and what appears on the public register. A UK private limited company can have individual shareholders, corporate shareholders, or both; every director and every person with significant control (broadly, anyone holding more than 25% of shares or votes) is recorded on the register ([GOV.UK – PSC guidance](https://www.gov.uk/guidance/people-with-significant-control-pscs)).",
    sectionsAr: [
    {
      title: "تخطيط ملكية الشركة البريطانية من قطر",
      body: "كثير من المؤسسين في قطر يبنون أعمالهم مع شركاء: فرد من العائلة، أو شريك مؤسس في بلد آخر، أو شركة قطرية قائمة. حدد الملكية أولاً، لأنها تحدد من يجب أن يتحقق من هويته وما الذي يظهر في السجل العام. يمكن أن يكون مساهمو الشركة البريطانية أفراداً أو شركات أو الاثنين، ويُسجَّل في السجل كل مدير وكل شخص ذي سيطرة جوهرية (عموماً من يملك أكثر من 25% من الأسهم أو حقوق التصويت) ([GOV.UK](https://www.gov.uk/guidance/people-with-significant-control-pscs)).",
    },
    {
      title: "لمن يناسب هذا المسار؟",
      body: "وعلى المقيمين الموظفين في قطر مراجعة شروط العمل والإقامة بخصوص النشاط الخارجي قبل تولي منصب مدير — وهذا شأن محلي لا نقدم فيه استشارة.",
      bullets: [
        "مهنيون في الدوحة يتعاقدون مع عملاء في بريطانيا أو أوروبا.",
        "مؤسسون يجهزون منتجاً أو تطبيقاً سيُباع دولياً عبر كيان بريطاني.",
        "شركات قطرية تريد كياناً منفصلاً لشراكات خارجية.",
      ],
    },
    {
      title: "عن بُعد، وليس إقامة",
      body: "لا يلزم أن يقيم المديرون في بريطانيا، لكن الشركة تحتاج عنواناً مسجلاً هناك ([GOV.UK](https://www.gov.uk/limited-company-formation/company-address)). ولا تأتي مع الشركة تأشيرة أو إقامة بريطانية.",
    },
    {
      title: "المستندات التي نعمل بها عادةً",
      body: "جواز كل شخص، وإثبات حديث لعنوان السكن في قطر باسمه، وفي حالة المساهم الاعتباري: بيانات تسجيل الشركة، وقد تحتاج ترجمة إنجليزية إن كانت بالعربية فقط. نحدد الحاجة للترجمة حالة بحالة؛ راجع [الترجمة المعتمدة](/certified-translation).",
    },
    {
      title: "تحقق الهوية",
      body: "تشترط Companies House تحقق هوية المديرين وذوي السيطرة الجوهرية ([GOV.UK](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house)). تدعم Eteform كل الجنسيات، بما فيها الجوازات بدون شريحة. البطاقة الشخصية القطرية قد تساعد في المطابقة، لكن الجواز هو الأساس. راجع [تحقق الهوية](/identity-verification).",
    },
    {
      title: "المستندات البريطانية للاستخدام في قطر",
      body: "قطر غير مدرجة ضمن أطراف اتفاقية لاهاي للأبوستيل ([HCCH](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41))، لذلك توقّع تصديق FCDO ([GOV.UK](https://www.gov.uk/get-document-legalised)) ثم أي تصديق من السفارة أو جهة قطرية تطلبه الجهة المستلمة. راجع [توثيق المستندات](/document-legalisation).",
    },
    {
      title: "البنوك ومنصات الدفع",
      body: "في باقة Founder نساعدك في تجهيز وتقديم طلب WorldFirst، والقرار لها. ووجود مخطط ملكية واضح وشرح لمصدر الأموال يسهّل أي مراجعة، خاصة مع وجود مساهم اعتباري. راجع [الحسابات البنكية](/uk-banking). لبوابات الدفع بعد الحساب راجع [مسار Stripe](/stripe-path). من الدوحة كثيراً ما يتعثّر الملف إذا قُدّم Stripe قبل حساب الأعمال أو إذا اختلف وصف النشاط عن Companies House — لا نعد بموافقة. تحويل الرصيد لاحقاً إلى بنك قطري يعتمد على المزوّد وبنكك.",
    },
    {
      title: "الضرائب والالتزامات السنوية",
      bullets: [
        "بريطانيا: إقرار تأكيد بيانات، وحسابات سنوية، وإقرارات ضريبة الشركات ([GOV.UK](https://www.gov.uk/company-tax-returns))؛ والشركة المؤسسة في بريطانيا تُعد عموماً مقيمة ضريبياً هناك ([HMRC](https://www.gov.uk/hmrc-internal-manuals/international-manual/intm120000)).",
        "قطر: تدير الهيئة العامة للضرائب الضرائب في قطر ([gta.gov.qa](https://gta.gov.qa/en))، والأثر يعتمد على الملكية ومكان إدارة النشاط. واتفاقية تجنب الازدواج الضريبي بين بريطانيا وقطر منشورة على [GOV.UK](https://www.gov.uk/government/publications/qatar-tax-treaties). خذ استشارة محلية؛ نحن لا نقدم استشارات ضريبية.",
      ],
    },
    {
      title: "مثال افتراضي",
      body: "للتوضيح فقط: شريكان مؤسسان، أحدهما في الدوحة والآخر في مانشستر، يؤسسان UK Ltd بنسبة 50/50؛ يتحقق كل منهما من هويته، ويُسجل الاثنان كذوي سيطرة جوهرية.",
    },
    {
      title: "صفحات للقراءة بعدها",
      body: "[الرئيسية — ابدأ التأسيس](/) · [الباقات](/packages) · [تحقق الهوية](/identity-verification) · [الترجمة المعتمدة](/certified-translation) · [تكلفة التأسيس](/uk-company-formation-cost) · [خطوات التسجيل](/uk-company-formation) · [ما هو ACSP](/acsp) · [/kuwait](/kuwait)",
    },
    {
      title: "أرسل لنا توزيع الملكية المخطط — ونحدد لك من يحتاج التحقق قبل الدفع.",
      body: "واتساب: +44 7418 316616 ← [راسلنا على واتساب](https://wa.me/447418316616) · [قارن الباقات](/packages) · [ابدأ من الرئيسية](/)",
    },
    ],
    sectionsEn: [
    {
      title: "Planning ownership of a UK company from Qatar",
      body: "Founders in Qatar often build businesses with partners: a family member, a co-founder abroad or an existing Qatari company. Decide ownership first, because it determines who must verify their identity and what appears on the public register. A UK private limited company can have individual shareholders, corporate shareholders, or both; every director and every person with significant control (broadly, anyone holding more than 25% of shares or votes) is recorded on the register ([GOV.UK – PSC guidance](https://www.gov.uk/guidance/people-with-significant-control-pscs)).",
    },
    {
      title: "Who this suits",
      body: "Residents employed in Qatar should check employment and residency conditions on outside business before acting as a director — a local matter we don't advise on.",
      bullets: [
        "Doha-based professionals contracting with UK or European clients.",
        "Founders preparing a product or app that will sell internationally through a UK entity.",
        "Qatari businesses wanting a separate company for overseas partnerships.",
      ],
    },
    {
      title: "Remote, not residence",
      body: "Directors need not live in the UK; the company needs a UK registered office ([GOV.UK](https://www.gov.uk/limited-company-formation/company-address)). No UK visa or residence comes with the company.",
    },
    {
      title: "Documents we usually work with",
      body: "Each person's passport, a recent proof of residential address in Qatar showing their name, and — for a corporate shareholder — the company's registration details, which may need an English translation if they are only in Arabic. We confirm translation needs case by case; see [certified translation](/certified-translation).",
    },
    {
      title: "Identity verification",
      body: "Companies House requires identity verification for directors and people with significant control ([GOV.UK](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house)). Eteform supports every nationality, including passports without a chip. Your Qatar ID may help match details but the passport is central. See [identity verification](/identity-verification).",
    },
    {
      title: "UK documents for Qatari use",
      body: "Qatar is not listed as a party to the Hague Apostille Convention ([HCCH](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41)), so expect FCDO legalisation ([GOV.UK](https://www.gov.uk/get-document-legalised)) followed by any embassy or Qatari attestation the recipient asks for. See [document legalisation](/document-legalisation).",
    },
    {
      title: "Banking and payment platforms",
      body: "With the Founder package we help prepare and submit a WorldFirst application; WorldFirst decides eligibility. Clear ownership charts and source-of-funds explanations make any review smoother, especially with corporate shareholders. See [UK banking](/uk-banking). For gateways after the account, see the [Stripe path](/stripe-path). From Doha, files often stall when Stripe is applied for before a business account exists or when the activity description does not match Companies House — we do not promise approval. Moving balances later to a Qatari bank depends on the provider and your bank.",
    },
    {
      title: "Tax and annual duties",
      bullets: [
        "UK: confirmation statement, annual accounts and Company Tax Returns ([GOV.UK](https://www.gov.uk/company-tax-returns)); a UK-incorporated company is generally UK tax-resident ([HMRC](https://www.gov.uk/hmrc-internal-manuals/international-manual/intm120000)).",
        "Qatar: the General Tax Authority administers Qatar's taxes ([gta.gov.qa](https://gta.gov.qa/en)); effects depend on ownership and where the business is run. The UK–Qatar double taxation agreement is on [GOV.UK](https://www.gov.uk/government/publications/qatar-tax-treaties). Seek local advice; we do not give tax advice.",
      ],
    },
    {
      title: "Example (hypothetical)",
      body: "Illustration only: two co-founders, one in Doha and one in Manchester, form a UK Ltd with 50/50 shares; both verify their identity and both are listed as people with significant control.",
    },
    {
      title: "Pages to read next",
      body: "[Homepage — start formation](/en) · [packages](/en/packages) · [identity verification](/en/identity-verification) · [certified translation](/en/certified-translation) · [formation cost](/en/uk-company-formation-cost) · [registration steps](/en/uk-company-formation) · [what is an ACSP](/en/acsp) · [/en/kuwait](/en/kuwait)",
    },
    {
      title: "Share your planned ownership split — we'll map who needs to verify before you pay.",
      body: "WhatsApp: +44 7418 316616 → [Chat on WhatsApp](https://wa.me/447418316616) · [Compare packages](/packages) · [Start on the homepage](/en)",
    },
    ],
    faqsAr: [
    {
      id: "qatar-copy-faq-1",
      question: "هل يمكن أن تكون شركتي القطرية مساهماً؟",
      answer: "غالباً نعم؛ أخبرنا قبل الطلب لأن الملكية الاعتبارية تحتاج مستندات إضافية.",
    },
    {
      id: "qatar-copy-faq-2",
      question: "مَن يظهر في السجل العام؟",
      answer: "المديرون وذوو السيطرة الجوهرية مع بيانات شخصية محدودة؛ ولا يظهر عنوان سكنك علناً عند استخدام عنوان خدمة.",
    },
    {
      id: "qatar-copy-faq-3",
      question: "هل يمكن أن ينضم شريك يعيش خارج قطر؟",
      answer: "نعم، كل مدير أو صاحب سيطرة جوهرية يكمل التحقق من مكانه.",
    },
    {
      id: "qatar-copy-faq-4",
      question: "هل أترجم مستندات شركتي القطرية؟",
      answer: "فقط إن احتيج إليها بالإنجليزية في الإيداع أو من جهة مستلمة؛ وسنخبرك.",
    },
    {
      id: "qatar-copy-faq-5",
      question: "هل تقدم الشركة إيداعات حتى لو لم نبدأ النشاط؟",
      answer: "نعم، الالتزامات البريطانية تبدأ من تاريخ التأسيس.",
    },
    ],
    faqsEn: [
    {
      id: "qatar-copy-faq-1",
      question: "Can my Qatari company be a shareholder?",
      answer: "Generally yes; tell us before ordering because corporate ownership needs extra documents.",
    },
    {
      id: "qatar-copy-faq-2",
      question: "Who appears on the public register?",
      answer: "Directors and people with significant control, with limited personal details; your residential address is not shown publicly when a service address is used.",
    },
    {
      id: "qatar-copy-faq-3",
      question: "Can a co-founder outside Qatar join?",
      answer: "Yes. Each director or PSC completes verification wherever they live.",
    },
    {
      id: "qatar-copy-faq-4",
      question: "Do I need to translate my Qatari company documents?",
      answer: "Only if they are needed in English for the filing or by a receiving party; we will tell you.",
    },
    {
      id: "qatar-copy-faq-5",
      question: "Does the UK company need to file if we haven't started trading?",
      answer: "Yes, UK filings continue from incorporation.",
    },
    ],
  },
  bahrain: {
    h1Ar: "شركة بريطانية لرواد الأعمال في البحرين",
    h1En: "A UK company for founders in Bahrain",
    metaAr: "لرواد الأعمال في البحرين: كيف تعمل UK Ltd بجانب السجل التجاري البحريني، واستخدام المستندات البريطانية بالأبوستيل في البحرين، والتحقق من الهوية عن بُعد، وفصل الالتزامات البريطانية عن البحرينية.",
    metaEn: "Bahrain founders: understand how a UK Ltd sits next to a Bahraini CR, use apostilled UK documents in Bahrain, verify identity remotely and keep UK and Bahraini duties separate.",
    leadAr: "كثير من المؤسسين في البحرين لديهم سجل تجاري — أو يخططون له — عبر منصة «سجلات» التابعة لوزارة الصناعة والتجارة ([sijilat.bh](https://www.sijilat.bh)). الشركة البريطانية الخاصة المحدودة تؤدي دوراً مختلفاً: هي الكيان الذي يتعاقد معه شركاؤك في بريطانيا أو أوروبا ويمكنهم التحقق منه في Companies House. أما النشاط داخل البحرين فيبقى خاضعاً لقواعد التسجيل البحرينية.",
    leadEn: "Bahrain-based founders often already have, or plan, a commercial registration through Sijilat, the Ministry of Industry and Commerce's registration platform ([sijilat.bh](https://www.sijilat.bh)). A UK private limited company does a different job: it is the entity your UK or European counterparties contract with and can check on Companies House. Local Bahraini activity remains under Bahraini registration rules.",
    sectionsAr: [
    {
      title: "السجل التجاري البحريني والشركة البريطانية: كيف يتكاملان؟",
      body: "كثير من المؤسسين في البحرين لديهم سجل تجاري — أو يخططون له — عبر منصة «سجلات» التابعة لوزارة الصناعة والتجارة ([sijilat.bh](https://www.sijilat.bh)). الشركة البريطانية الخاصة المحدودة تؤدي دوراً مختلفاً: هي الكيان الذي يتعاقد معه شركاؤك في بريطانيا أو أوروبا ويمكنهم التحقق منه في Companies House. أما النشاط داخل البحرين فيبقى خاضعاً لقواعد التسجيل البحرينية.",
    },
    {
      title: "حالات معتادة",
      bullets: [
        "صاحب سجل تجاري بحريني يضيف شركة بريطانية لعملاء أو موردين أوروبيين.",
        "مؤسس يختبر منتجاً دولياً قبل أن يقرر أين يبني التشغيل الرئيسي.",
        "مهني يخدم عملاء بريطانيين يفضلون التعاقد مع شركة بريطانية.",
      ],
    },
    {
      title: "تأسيس عن بُعد بلا إقامة",
      body: "لا يلزم أن يقيم المديرون في بريطانيا؛ ويجب أن يكون للشركة عنوان مسجل هناك ([GOV.UK](https://www.gov.uk/limited-company-formation/company-address)). ولا يترتب على الشركة تأشيرة أو إقامة بريطانية.",
    },
    {
      title: "المستندات التي نعمل بها عادةً",
      body: "جواز لكل شخص، وإثبات حديث لعنوان السكن في البحرين باسمك، ووصف للنشاط. البطاقة الذكية (CPR) قد تساعد في مطابقة الاسم أو العنوان. وإن كانت شركتك البحرينية ستملك الشركة البريطانية، فسنحتاج بيانات تسجيلها.",
    },
    {
      title: "تحقق الهوية",
      body: "مطلوب لكل المديرين وذوي السيطرة الجوهرية ([GOV.UK](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house)). تدعم Eteform كل الجنسيات، بما فيها الجوازات بدون شريحة. راجع [تحقق الهوية](/identity-verification).",
    },
    {
      title: "استخدام المستندات البريطانية في البحرين: الأبوستيل",
      body: "البحرين طرف في اتفاقية لاهاي للأبوستيل منذ 31 ديسمبر 2013 ([HCCH](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41)). لذلك فالمستند البريطاني الرسمي المصدّق بأبوستيل من FCDO ([GOV.UK](https://www.gov.uk/get-document-legalised)) هو المسار المعتاد للاستخدام في البحرين؛ وتأكد من الجهة المستلمة هل تحتاج أيضاً ترجمة عربية. راجع [توثيق المستندات](/document-legalisation).",
    },
    {
      title: "البنوك ومنصات الدفع",
      body: "في باقة Founder نساعدك في تجهيز وتقديم طلب WorldFirst، والقرار لها. وإن كانت لديك شركة بحرينية أيضاً، فكن مستعداً لشرح حركة الأموال بين الكيانين. راجع [الحسابات البنكية](/uk-banking). لبوابات الدفع بعد الحساب راجع [مسار Stripe](/stripe-path). من المنامة كثيراً ما يتعثّر الملف إذا اختلف النشاط عن Companies House أو قُدّم Stripe قبل حساب الأعمال — لا نعد بموافقة. تحويل الرصيد لاحقاً إلى بنك بحريني يعتمد على المزوّد وبنكك.",
    },
    {
      title: "الضرائب: نظامان",
      bullets: [
        "بريطانيا: إقرار تأكيد بيانات سنوي، وحسابات سنوية، وإقرار ضريبة شركات ([GOV.UK](https://www.gov.uk/company-tax-returns)).",
        "البحرين: يدير الجهاز الوطني للإيرادات الضرائب في البحرين، ومنها ضريبة القيمة المضافة ([nbr.gov.bh](https://www.nbr.gov.bh)). كما طبقت البحرين ضريبة حد أدنى محلية تكميلية تستهدف المجموعات متعددة الجنسيات الكبيرة؛ أغلب المؤسسين الصغار خارج نطاقها، لكن تأكد مع مستشار. واتفاقية تجنب الازدواج الضريبي بين بريطانيا والبحرين منشورة على [GOV.UK](https://www.gov.uk/government/publications/bahrain-tax-treaties).",
      ],
    },
    {
      title: "مثال افتراضي",
      body: "للتوضيح فقط: استوديو برمجيات في المنامة لديه سجل تجاري بحريني يؤسس شركة تابعة بريطانية لتوقيع اتفاقية موزع مع شريك بريطاني، ويحتفظ مع محاسبه بتوثيق التسعير بين الشركتين.",
    },
    {
      title: "صفحات للقراءة بعدها",
      body: "[الرئيسية — ابدأ التأسيس](/) · [الباقات](/packages) · [توثيق المستندات](/document-legalisation) · [تحقق الهوية](/identity-verification) · [تكلفة التأسيس](/uk-company-formation-cost) · [خطوات التسجيل](/uk-company-formation) · [ما هو ACSP](/acsp) · [/saudi](/saudi)",
    },
    {
      title: "عندك سجل تجاري بحريني؟ احكِ لنا كيف تريد أن ترتبط به الشركة البريطانية.",
      body: "واتساب: +44 7418 316616 ← [راسلنا على واتساب](https://wa.me/447418316616) · [قارن الباقات](/packages) · [ابدأ من الرئيسية](/)",
    },
    ],
    sectionsEn: [
    {
      title: "Bahraini CR and UK company: how they fit together",
      body: "Bahrain-based founders often already have, or plan, a commercial registration through Sijilat, the Ministry of Industry and Commerce's registration platform ([sijilat.bh](https://www.sijilat.bh)). A UK private limited company does a different job: it is the entity your UK or European counterparties contract with and can check on Companies House. Local Bahraini activity remains under Bahraini registration rules.",
    },
    {
      title: "Typical situations",
      bullets: [
        "A Bahrain CR holder adding a UK company for European clients or suppliers.",
        "A founder testing an international product before deciding where to build the main operation.",
        "A professional serving UK clients who prefer to contract with a UK company.",
      ],
    },
    {
      title: "Remote formation, no residency",
      body: "Directors don't need to live in the UK; the company needs a UK registered office ([GOV.UK](https://www.gov.uk/limited-company-formation/company-address)). No UK visa or residence results.",
    },
    {
      title: "Documents we usually work with",
      body: "Passport for each person, recent proof of residential address in Bahrain showing your name, and an activity description. Your CPR card may help match name or address. If the UK company will be owned by your Bahraini company, we will need its registration details.",
    },
    {
      title: "Identity verification",
      body: "Required for all directors and people with significant control ([GOV.UK](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house)). Eteform supports all nationalities, including passports without a chip. See [identity verification](/identity-verification).",
    },
    {
      title: "Using UK documents in Bahrain: apostille",
      body: "Bahrain has been a party to the Hague Apostille Convention since 31 December 2013 ([HCCH](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41)). A UK public document apostilled by the FCDO ([GOV.UK](https://www.gov.uk/get-document-legalised)) is therefore generally the route for Bahraini use; confirm with the receiving body whether it also needs an Arabic translation. See [document legalisation](/document-legalisation).",
    },
    {
      title: "Banking and payment platforms",
      body: "With the Founder package we help prepare and submit a WorldFirst application; WorldFirst decides. If you also have a Bahraini company, be ready to explain how money moves between the two. See [UK banking](/uk-banking). For gateways after the account, see the [Stripe path](/stripe-path). From Manama, files often stall when the activity description does not match Companies House or when Stripe is applied for before a business account exists — we do not promise approval. Moving balances later to a Bahraini bank depends on the provider and your bank.",
    },
    {
      title: "Tax: two systems",
      bullets: [
        "UK: annual confirmation statement, accounts and Company Tax Return ([GOV.UK](https://www.gov.uk/company-tax-returns)).",
        "Bahrain: the National Bureau for Revenue administers Bahrain's taxes, including VAT ([nbr.gov.bh](https://www.nbr.gov.bh)). Bahrain also introduced a domestic minimum top-up tax aimed at large multinational groups; most small founders will not be in scope, but confirm with an adviser. The UK–Bahrain double taxation agreement is on [GOV.UK](https://www.gov.uk/government/publications/bahrain-tax-treaties).",
      ],
    },
    {
      title: "Example (hypothetical)",
      body: "Illustration only: a Manama software studio with a Bahraini CR forms a UK subsidiary to sign a reseller agreement with a UK partner, and keeps transfer pricing documentation between the two companies with its accountant.",
    },
    {
      title: "Pages to read next",
      body: "[Homepage — start formation](/en) · [packages](/en/packages) · [document legalisation](/en/document-legalisation) · [identity verification](/en/identity-verification) · [formation cost](/en/uk-company-formation-cost) · [registration steps](/en/uk-company-formation) · [what is an ACSP](/en/acsp) · [/en/saudi](/en/saudi)",
    },
    {
      title: "Already have a Bahraini CR? Tell us how the UK company should relate to it.",
      body: "WhatsApp: +44 7418 316616 → [Chat on WhatsApp](https://wa.me/447418316616) · [Compare packages](/packages) · [Start on the homepage](/en)",
    },
    ],
    faqsAr: [
    {
      id: "bahrain-copy-faq-1",
      question: "هل التسجيل في «سجلات» يغني عن الشركة البريطانية؟",
      answer: "لا، هما تسجيلان منفصلان في بلدين مختلفين.",
    },
    {
      id: "bahrain-copy-faq-2",
      question: "هل يمكن أن تملك شركتي البحرينية الشركة البريطانية؟",
      answer: "غالباً نعم، لكنه يغيّر المستندات المطلوبة، فأخبرنا قبل الطلب.",
    },
    {
      id: "bahrain-copy-faq-3",
      question: "هل تقبل الجهات البحرينية المستندات البريطانية المصدقة بالأبوستيل؟",
      answer: "البحرين طرف في الاتفاقية، لكن لكل جهة أن تحدد متطلبات الترجمة أو الشكل.",
    },
    {
      id: "bahrain-copy-faq-4",
      question: "هل أحتاج البطاقة الذكية (CPR)؟",
      answer: "عادةً فقط لتوضيح الاسم أو العنوان؛ الجواز هو مستند الهوية الأساسي.",
    },
    {
      id: "bahrain-copy-faq-5",
      question: "هل تؤثر شركة تابعة بريطانية على وضع ضريبة القيمة المضافة في البحرين؟",
      answer: "قد تؤثر حسب المعاملات بين الشركتين. استشر مختصاً بحرينياً.",
    },
    ],
    faqsEn: [
    {
      id: "bahrain-copy-faq-1",
      question: "Does Sijilat registration replace a UK company?",
      answer: "No. They are separate registrations in separate countries.",
    },
    {
      id: "bahrain-copy-faq-2",
      question: "Can my Bahraini company own the UK company?",
      answer: "Usually yes; it changes the documents, so tell us before ordering.",
    },
    {
      id: "bahrain-copy-faq-3",
      question: "Will Bahraini authorities accept apostilled UK documents?",
      answer: "Bahrain is an apostille party, but each recipient can set translation or format requirements.",
    },
    {
      id: "bahrain-copy-faq-4",
      question: "Is my CPR needed?",
      answer: "Usually only to clarify name or address; the passport is the main identity document.",
    },
    {
      id: "bahrain-copy-faq-5",
      question: "Will a UK subsidiary affect my Bahraini VAT position?",
      answer: "Possibly, depending on transactions between the companies. Ask a Bahraini adviser.",
    },
    ],
  },
  oman: {
    h1Ar: "شركة UK Ltd من عُمان — مسقط عن بُعد",
    h1En: "Form a UK limited company from Oman — Muscat, remotely",
    metaAr: "لمستشاري مسقط وتجار صلالة: شركة UK Ltd للعقود خارج عُمان، مع بقاء السجل التجاري العُماني للنشاط داخل السلطنة، وتصديق بالأبوستيل، والتزام ضريبي منفصل لدى جهاز الضرائب.",
    metaEn: "For Muscat consultants and Salalah traders: a UK Ltd for contracts outside Oman, while an Omani commercial registration stays for business inside the Sultanate, with apostille and a separate Tax Authority track.",
    leadAr: "من يتواصل معنا من مسقط أو صلالة غالباً يفوتر عميلاً في بريطانيا أو أوروبا، أو يشتري من مورّد بريطاني يريد طرفاً يمكن التحقق منه في سجل عام. الشركة البريطانية الخاصة المحدودة تصلح لهذا العقد الدولي. إذا كان التشغيل والعملاء داخل عُمان، فالمسار المحلي هو السجل التجاري لدى وزارة التجارة والصناعة وترويج الاستثمار عبر بوابة عُمان للأعمال، والشركة البريطانية لا تحل محله.",
    leadEn: "Founders who contact us from Muscat or Salalah are usually invoicing a UK or European client, or buying from a British supplier that wants a counterparty it can look up on a public register. A UK private limited company fits that international contract. If the work and the clients are inside Oman, the local route is a commercial registration with the Ministry of Commerce, Industry and Investment Promotion through the Oman Business Platform. A UK company does not replace it.",
    sectionsAr: [
      {
        title: "متى تفصل الشركة البريطانية عن السجل التجاري العُماني",
        body: "السجل التجاري العُماني ينظّم النشاط الذي يُمارس داخل السلطنة، ويُدار عبر وزارة التجارة والصناعة وترويج الاستثمار ([عُمان للأعمال](https://www.business.gov.om/ieasy/wp/en/)). الشركة البريطانية كيان آخر على سجل Companies House، يستخدم عندما يكون العقد أو العميل أو المورّد خارج عُمان. كثير من المستشارين يبقون على رخصتهم العُمانية لعملهم المحلي ويضيفون UK Ltd لعقد أجنبي واحد. نحن نؤسس الشركة البريطانية فقط.",
      },
      {
        title: "التأسيس عن بُعد لا يمنح إقامة",
        body: "يمكن تقديم الملف دون سفر. القانون البريطاني يشترط عنواناً مسجلاً للشركة داخل المملكة المتحدة، ولا يشترط إقامة المدير هناك ([GOV.UK](https://www.gov.uk/limited-company-formation/company-address)). امتلاك الشركة لا يمنح تأشيرة أو إقامة أو حق عمل في بريطانيا، ولا يغيّر وضع إقامتك في عُمان.",
      },
      {
        title: "المستندات التي نطلبها عادةً",
        bullets: [
          "جواز سفر ساري لكل مدير ومساهم.",
          "إثبات حديث لعنوان السكن في عُمان باسمك، مثل فاتورة خدمات أو كشف حساب يظهر الاسم والعنوان.",
          "كتابة الاسم بالحروف اللاتينية كما في الجواز. إذا اختلف الهجاء عن بطاقة الإقامة أو السجل المدني، أخبرنا قبل التقديم.",
        ],
      },
      {
        title: "تحقق الهوية للجوازات العُمانية",
        body: "تحقق الهوية لدى Companies House مطلوب لكل مدير ولكل شخص ذي سيطرة جوهرية ([GOV.UK](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house)). تدعم Eteform التحقق لكل الجنسيات، بما فيها الجوازات بدون شريحة إلكترونية. التفاصيل في [تحقق الهوية](/identity-verification).",
      },
      {
        title: "استخدام المستندات البريطانية في عُمان: الأبوستيل",
        body: "عُمان طرف في اتفاقية لاهاي للأبوستيل، ودخل سريانها في 30 يناير 2012 ([جدول HCCH](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41)، آخر تحديث للجدول 30 يونيو 2026). لذلك يمكن تصديق مستند بريطاني رسمي بأبوستيل من FCDO ([GOV.UK](https://www.gov.uk/get-document-legalised)) عند طلب جهة عُمانية له. الجهة المستلمة هي التي تحدد إن كانت تريد ترجمة عربية أيضاً. راجع [توثيق المستندات](/document-legalisation).",
      },
      {
        title: "البنوك والمدفوعات من عُمان",
        body: "شهادة التأسيس لا تفتح حساباً. الترتيب المعتاد: الشهادة والعنوان المسجل، ثم طلب حساب أعمال، ثم بوابة الدفع إذا لزم. في باقة Founder نساعد في تجهيز وتقديم طلب WorldFirst، وWorldFirst وحدها تقرر الأهلية والعملات والموافقة. لا نذكر بنكاً عُمانياً بعينه على أنه يقبل شركة بريطانية جديدة، لأن ذلك قرار كل بنك. راجع [الحسابات البنكية](/uk-banking). لبوابات الدفع بعد الحساب راجع [مسار Stripe](/stripe-path). من مسقط وصلالة كثيراً ما يتعثّر الملف إذا اختلف وصف النشاط عن Companies House أو قُدّم Stripe قبل حساب الأعمال — لا نعد بموافقة. تحويل الرصيد لاحقاً إلى بنك عُماني يعتمد على المزوّد وبنكك.",
      },
      {
        title: "الضريبة في عُمان وفي بريطانيا",
        bullets: [
          "إذا كان النشاط يُمارس داخل عُمان، فالتسجيل والإقرار لدى جهاز الضرائب شأن محلي. البوابة تنشر نسب ضريبة الدخل الحالية للمنشآت والشركات التجارية، ونسبة أقل للمنشآت الصغيرة التي تستوفي شروطها ([نسب الضريبة](https://tms.taxoman.gov.om/portal/tax-rate)). هذا ليس رسماً على تأسيس الشركة البريطانية، ولا يسري تلقائياً على UK Ltd بلا نشاط عُماني.",
          "في بريطانيا تقدم الشركة إقرار تأكيد بيانات وحسابات وإقرار ضريبة شركات ([GOV.UK](https://www.gov.uk/company-tax-returns))، وتُعامل عموماً كمقيمة ضريبياً بحكم التأسيس ([HMRC](https://www.gov.uk/hmrc-internal-manuals/international-manual/intm120000)). توجد اتفاقية لتجنب الازدواج بين بريطانيا وعُمان ([GOV.UK](https://www.gov.uk/government/publications/oman-tax-treaties)). تطبيقها على ما تسحبه سؤال لمحاسب، ولسنا مستشاراً ضريبياً.",
        ],
      },
      {
        title: "مثال افتراضي",
        body: "للتوضيح فقط وليس حالة عميل: مستشار إدارة في مسقط يتعاقد مع جهة في مانشستر تشترط مورداً مسجلاً في بريطانيا. يؤسس UK Ltd لذلك العقد، ويبقي فواتير الرخصة العُمانية منفصلة، ويسأل جهاز الضرائب أو محاسباً عُمانياً قبل أن يقرر إن كان جزء من العمل سيُدار من مسقط بطريقة تدخل الشركة الأجنبية في النطاق المحلي.",
      },
      {
        title: "صفحات للقراءة بعدها",
        body: "[الرئيسية — ابدأ التأسيس](/) · [الباقات](/packages) · [تكلفة التأسيس](/uk-company-formation-cost) · [تحقق الهوية](/identity-verification) · [خطوات التسجيل](/uk-company-formation) · [ما هو ACSP](/acsp) · [الحسابات البنكية](/uk-banking) · [الإمارات](/uae)",
      },
      {
        title: "صف نشاطك ودولة العميل قبل الدفع",
        body: "واتساب: +44 7418 316616 ← [راسلنا على واتساب](https://wa.me/447418316616) · [قارن الباقات](/packages) · [ابدأ من الرئيسية](/)",
      },
    ],
    sectionsEn: [
      {
        title: "When a UK company sits beside an Omani commercial registration",
        body: "An Omani commercial registration covers activity carried on inside the Sultanate and is handled through the Ministry of Commerce, Industry and Investment Promotion ([Oman Business Platform](https://www.business.gov.om/ieasy/wp/en/)). A UK company is a separate Companies House entity, used when the contract, client or supplier is outside Oman. Consultants often keep the Omani licence for local work and add a UK Ltd for one foreign contract. We form the UK company only.",
      },
      {
        title: "Remote formation is not residence",
        body: "The file can be submitted without travel. UK law requires a registered office in the United Kingdom and does not require the director to live there ([GOV.UK](https://www.gov.uk/limited-company-formation/company-address)). The company does not give a UK visa, residence or the right to work, and it does not change your residence status in Oman.",
      },
      {
        title: "Documents we usually ask for",
        bullets: [
          "A valid passport for each director and shareholder.",
          "Recent proof of your residential address in Oman in your name, such as a utility bill or a bank statement that shows the name and address.",
          "Your name in Latin letters exactly as on the passport. If a residence card or civil record spells it differently, tell us before filing.",
        ],
      },
      {
        title: "Identity verification for Omani passports",
        body: "Companies House identity verification applies to every director and person with significant control ([GOV.UK](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house)). Eteform supports verification for all nationalities, including passports without an electronic chip. See [identity verification](/identity-verification).",
      },
      {
        title: "Using UK documents in Oman: apostille",
        body: "Oman is a party to the Hague Apostille Convention, in force since 30 January 2012 ([HCCH status table](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41), table last updated 30 June 2026). A UK public document can therefore be apostilled by the FCDO ([GOV.UK](https://www.gov.uk/get-document-legalised)) when an Omani authority asks for it. That authority decides whether it also wants an Arabic translation. See [document legalisation](/document-legalisation).",
      },
      {
        title: "Banking and payments from Oman",
        body: "A certificate of incorporation does not open an account. A typical sequence is the certificate and registered office, then a business-account application, then a payment gateway if you need one. On the Founder package we help prepare and submit a WorldFirst application. WorldFirst alone decides eligibility, currencies and approval. We do not name an Omani bank as willing to accept a new UK company, because that is each bank's decision. See [UK banking](/uk-banking). For gateways after the account, see the [Stripe path](/stripe-path). From Muscat and Salalah, files often stall when the activity description does not match Companies House or when Stripe is applied for before a business account exists — we do not promise approval. Moving balances later to an Omani bank depends on the provider and your bank.",
      },
      {
        title: "Tax in Oman and in the UK",
        bullets: [
          "If the activity is carried on in Oman, registration and filing sit with the Tax Authority. Its portal publishes the current income-tax rates for establishments and commercial companies, and a lower rate for small establishments that meet its conditions ([tax rates](https://tms.taxoman.gov.om/portal/tax-rate)). That is not a fee for forming the UK company, and it does not automatically apply to a UK Ltd with no Omani activity.",
          "In the UK the company files a confirmation statement, accounts and a Company Tax Return ([GOV.UK](https://www.gov.uk/company-tax-returns)) and is generally UK-resident by incorporation ([HMRC](https://www.gov.uk/hmrc-internal-manuals/international-manual/intm120000)). The UK and Oman have a double taxation agreement ([GOV.UK](https://www.gov.uk/government/publications/oman-tax-treaties)). How it applies to money you draw is a question for an accountant. We do not give tax advice.",
        ],
      },
      {
        title: "Example (hypothetical)",
        body: "Illustration only, not a client case: a Muscat management consultant wins a Manchester contract that asks for a UK-registered supplier. He forms a UK Ltd for that contract, keeps the Omani licence invoices separate, and asks the Tax Authority or an Omani accountant before treating any of the work as managed from Muscat in a way that could bring the foreign company into local scope.",
      },
      {
        title: "Pages to read next",
        body: "[Home — start formation](/) · [Packages](/packages) · [formation cost](/uk-company-formation-cost) · [identity verification](/identity-verification) · [registration steps](/uk-company-formation) · [What is ACSP](/acsp) · [UK banking](/uk-banking) · [UAE](/uae)",
      },
      {
        title: "Describe the work and the client's country before you pay",
        body: "WhatsApp: +44 7418 316616 → [Chat on WhatsApp](https://wa.me/447418316616) · [Compare packages](/packages) · [Start from home](/)",
      },
    ],
    faqsAr: [
      {
        id: "oman-copy-faq-1",
        question: "هل تغني الشركة البريطانية عن السجل التجاري في عُمان؟",
        answer: "لا. النشاط داخل السلطنة يبقى على مسار وزارة التجارة والصناعة وترويج الاستثمار. الشركة البريطانية للعقد خارج عُمان.",
      },
      {
        id: "oman-copy-faq-2",
        question: "هل أحتاج للسفر إلى بريطانيا للتأسيس؟",
        answer: "لا. التقديم والتحقق عن بُعد، والشركة تحتاج عنواناً مسجلاً في بريطانيا.",
      },
      {
        id: "oman-copy-faq-3",
        question: "هل يكفي الأبوستيل لجهة عُمانية؟",
        answer: "عُمان طرف في اتفاقية الأبوستيل منذ 30 يناير 2012. الجهة المستلمة قد تطلب ترجمة أو شكلاً معيناً، فتأكد منها قبل التصديق.",
      },
      {
        id: "oman-copy-faq-4",
        question: "هل تفتح الشهادة حساباً بنكياً؟",
        answer: "لا. نساعد في تجهيز طلب WorldFirst ضمن باقة Founder، والموافقة قرار WorldFirst. لا نضمن قبول بنك عُماني.",
      },
      {
        id: "oman-copy-faq-5",
        question: "هل تدفع الشركة البريطانية ضريبة الدخل العُمانية تلقائياً؟",
        answer: "ليس لمجرد التأسيس. إذا مارست نشاطاً داخل عُمان فجهاز الضرائب هو المرجع، والنسب منشورة على بوابته.",
      },
      {
        id: "oman-copy-faq-6",
        question: "جوازي بلا شريحة. هل يمكن التحقق؟",
        answer: "نعم. مسار التحقق لدى Eteform يشمل الجنسيات كلها، بما فيها الجوازات بدون شريحة.",
      },
    ],
    faqsEn: [
      {
        id: "oman-copy-faq-1",
        question: "Does a UK company replace an Omani commercial registration?",
        answer: "No. Activity inside the Sultanate stays on the Ministry of Commerce path. The UK company is for the contract outside Oman.",
      },
      {
        id: "oman-copy-faq-2",
        question: "Do I have to travel to the UK to form the company?",
        answer: "No. Filing and identity checks are remote. The company still needs a UK registered office.",
      },
      {
        id: "oman-copy-faq-3",
        question: "Is an apostille enough for an Omani authority?",
        answer: "Oman has been an apostille party since 30 January 2012. The recipient may still want a translation or a set format, so confirm before you legalise.",
      },
      {
        id: "oman-copy-faq-4",
        question: "Does the certificate open a bank account?",
        answer: "No. On the Founder package we help prepare a WorldFirst application, and WorldFirst decides. We do not promise that an Omani bank will accept the company.",
      },
      {
        id: "oman-copy-faq-5",
        question: "Does the UK company automatically pay Omani income tax?",
        answer: "Not merely because it was formed. If you carry on activity in Oman, the Tax Authority is the reference, and it publishes the current rates.",
      },
      {
        id: "oman-copy-faq-6",
        question: "My passport has no chip. Can I still be verified?",
        answer: "Yes. Eteform's verification route covers all nationalities, including passports without a chip.",
      },
    ],
  },
  jordan: {
    h1Ar: "شركة UK Ltd من الأردن — عمّان عن بُعد",
    h1En: "Form a UK limited company from Jordan — Amman, remotely",
    metaAr: "لاستوديوهات البرمجيات والمستشارين في عمّان: UK Ltd لعملاء خارج الأردن، مع بقاء تسجيل الشركة الأردنية لدى مراقبة الشركات، وتصديق غير أبوستيل، وضريبة منفصلة لدى دائرة ضريبة الدخل والمبيعات.",
    metaEn: "For Amman software studios and consultants: a UK Ltd for clients outside Jordan, while a Jordanian company registration stays with the Companies Control Department, plus non-apostille legalisation and a separate Income and Sales Tax Department track.",
    leadAr: "الطلب الأكثر وضوحاً من عمّان هو استوديو برمجيات أو مستشار يفوتر عميلاً في أوروبا أو بريطانيا ويريد كياناً يستطيع ذلك العميل التحقق منه. الشركة البريطانية تؤدي هذا الدور. إذا كان البيع أو التشغيل داخل الأردن، فتسجيل الشركة المحلية يتم لدى دائرة مراقبة الشركات في وزارة الصناعة والتجارة والتموين، والشركة البريطانية لا تغني عنه ولا تمنح إقامة في بريطانيا.",
    leadEn: "The clearest request from Amman is a software studio or a consultant invoicing a client in Europe or the UK who wants an entity that client can verify. A UK company does that job. If the sale or the operation is inside Jordan, the local company is registered with the Companies Control Department at the Ministry of Industry, Trade and Supply. The UK company does not replace that registration and does not grant UK residence.",
    sectionsAr: [
      {
        title: "الشركة الأردنية والشركة البريطانية",
        body: "دائرة مراقبة الشركات هي جهة تسجيل الشركات داخل الأردن ([ccd.gov.jo](https://www.ccd.gov.jo/)). الشركة البريطانية سجلها Companies House، وتُستخدم عندما يكون العميل أو العقد خارج الأردن. يمكن أن يملك شخص مقيم في عمّان الشركتين إذا فُصلت العقود والحسابات. نحن لا نؤسس الشركة الأردنية.",
      },
      {
        title: "التأسيس عن بُعد ليس إقامة في بريطانيا",
        body: "لا يلزم السفر. العنوان المسجل يجب أن يكون في بريطانيا، وإقامة المدير ليست شرطاً ([GOV.UK](https://www.gov.uk/limited-company-formation/company-address)). الشركة لا تمنحك تأشيرة أو إقامة أو حق عمل في المملكة المتحدة.",
      },
      {
        title: "المستندات التي نطلبها عادةً",
        bullets: [
          "جواز سفر ساري لكل مدير ومساهم.",
          "إثبات حديث لعنوان السكن في الأردن باسمك.",
          "إذا كانت شركة أردنية ستملك الشركة البريطانية، فبيانات تسجيلها لدى مراقبة الشركات حتى نصف الملكية بشكل صحيح.",
        ],
      },
      {
        title: "تحقق الهوية",
        body: "كل مدير وكل شخص ذي سيطرة جوهرية يكمل تحقق الهوية ([GOV.UK](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house)). المسار يشمل كل الجنسيات، بما فيها الجوازات بدون شريحة. راجع [تحقق الهوية](/identity-verification).",
      },
      {
        title: "استخدام المستندات البريطانية في الأردن",
        body: "الأردن غير مدرج في جدول الأطراف المتعاقدة لاتفاقية لاهاي للأبوستيل ([HCCH](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41)، آخر تحديث 30 يونيو 2026). لذلك لا يكفي الأبوستيل وحده كمسار الاتفاقية. إذا طلبت جهة أردنية المستند، فابدأ بتصديق FCDO ([GOV.UK](https://www.gov.uk/get-document-legalised)) ثم السلسلة التي تحددها تلك الجهة. راجع [توثيق المستندات](/document-legalisation).",
      },
      {
        title: "البنوك والمدفوعات",
        body: "الشهادة خطوة قبل طلب الحساب، وليست موافقة بنكية. في باقة Founder نجهّز طلب WorldFirst ونقدّمه، والقرار لـ WorldFirst. لا نحدد بنكاً أردنياً على أنه يدعم الشركة البريطانية، لأن سياسات البنوك تتغير ولا نخمّنها. راجع [الحسابات البنكية](/uk-banking). لبوابات الدفع بعد الحساب راجع [مسار Stripe](/stripe-path). من عمّان كثيراً ما يتعثّر الملف إذا اختلف وصف النشاط عن Companies House أو قُدّم Stripe قبل حساب الأعمال — لا نعد بموافقة. تحويل الرصيد لاحقاً إلى بنك أردني يعتمد على المزوّد وبنكك.",
      },
      {
        title: "الضريبة في الأردن وفي بريطانيا",
        bullets: [
          "الإقامة الضريبية والإقرار في الأردن من اختصاص دائرة ضريبة الدخل والمبيعات ([istd.gov.jo](https://www.istd.gov.jo/)). لا ننشر نسبة هنا لأن الوضع يعتمد على إقامتك ونوع الدخل، والسؤال لمحاسب أردني.",
          "الشركة البريطانية تقدم إقراراتها في بريطانيا ([GOV.UK](https://www.gov.uk/company-tax-returns)) وتُعامل عموماً كمقيمة ضريبياً هناك ([HMRC](https://www.gov.uk/hmrc-internal-manuals/international-manual/intm120000)). اتفاقية تجنب الازدواج بين بريطانيا والأردن نافذة ([GOV.UK](https://www.gov.uk/government/publications/jordan-tax-treaties)). لا نطبق الاتفاقية على حالتك.",
        ],
      },
      {
        title: "مثال افتراضي",
        body: "للتوضيح فقط وليس حالة عميل: استوديو في عمّان يطور تطبيقاً لعميل في ليدز يطلب فاتورة من شركة بريطانية. المؤسس ينشئ UK Ltd لهذا العقد، ويبقي شركة المسؤولية المحدودة الأردنية لعملائه داخل الأردن، ويسأل محاسباً عن الإقرار بأي راتب أو توزيعات يسحبها إلى حسابه في الأردن قبل أول تحويل.",
      },
      {
        title: "صفحات للقراءة بعدها",
        body: "[الرئيسية — ابدأ التأسيس](/) · [الباقات](/packages) · [تكلفة التأسيس](/uk-company-formation-cost) · [تحقق الهوية](/identity-verification) · [خطوات التسجيل](/uk-company-formation) · [ما هو ACSP](/acsp) · [مصر](/egypt) · [السعودية](/saudi)",
      },
      {
        title: "أخبرنا بنوع العقد قبل اختيار الباقة",
        body: "واتساب: +44 7418 316616 ← [راسلنا على واتساب](https://wa.me/447418316616) · [قارن الباقات](/packages) · [ابدأ من الرئيسية](/)",
      },
    ],
    sectionsEn: [
      {
        title: "A Jordanian company and a UK company",
        body: "The Companies Control Department registers companies inside Jordan ([ccd.gov.jo](https://www.ccd.gov.jo/)). A UK company is on the Companies House register and is used when the client or the contract is outside Jordan. A person living in Amman can own both if the contracts and bank records stay separate. We do not form the Jordanian company.",
      },
      {
        title: "Remote formation is not UK residence",
        body: "Travel is not required. The registered office must be in the UK, and the director does not have to live there ([GOV.UK](https://www.gov.uk/limited-company-formation/company-address)). The company does not give you a UK visa, residence or the right to work.",
      },
      {
        title: "Documents we usually ask for",
        bullets: [
          "A valid passport for each director and shareholder.",
          "Recent proof of your residential address in Jordan in your name.",
          "If a Jordanian company will own the UK company, its Companies Control Department registration details so ownership is described correctly.",
        ],
      },
      {
        title: "Identity verification",
        body: "Every director and every person with significant control completes identity verification ([GOV.UK](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house)). The route covers all nationalities, including passports without a chip. See [identity verification](/identity-verification).",
      },
      {
        title: "Using UK documents in Jordan",
        body: "Jordan is not listed on the Hague Apostille Convention status table of contracting parties ([HCCH](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41), last updated 30 June 2026). An apostille alone is therefore not the convention route. If a Jordanian authority asks for the document, start with FCDO legalisation ([GOV.UK](https://www.gov.uk/get-document-legalised)) and then the chain that authority specifies. See [document legalisation](/document-legalisation).",
      },
      {
        title: "Banking and payments",
        body: "The certificate comes before an account application. It is not a banking approval. On the Founder package we prepare and submit a WorldFirst application, and WorldFirst decides. We do not name a Jordanian bank as supporting the UK company, because bank policies change and we do not guess them. See [UK banking](/uk-banking). For gateways after the account, see the [Stripe path](/stripe-path). From Amman, files often stall when the activity description does not match Companies House or when Stripe is applied for before a business account exists — we do not promise approval. Moving balances later to a Jordanian bank depends on the provider and your bank.",
      },
      {
        title: "Tax in Jordan and in the UK",
        bullets: [
          "Tax residence and filing in Jordan sit with the Income and Sales Tax Department ([istd.gov.jo](https://www.istd.gov.jo/)). We do not publish a rate here, because the position depends on your residence and the type of income. Ask a Jordanian accountant.",
          "The UK company files in Britain ([GOV.UK](https://www.gov.uk/company-tax-returns)) and is generally UK tax-resident ([HMRC](https://www.gov.uk/hmrc-internal-manuals/international-manual/intm120000)). The UK–Jordan double taxation convention is in force ([GOV.UK](https://www.gov.uk/government/publications/jordan-tax-treaties)). We do not apply that convention to your case.",
        ],
      },
      {
        title: "Example (hypothetical)",
        body: "Illustration only, not a client case: an Amman studio building an app for a Leeds client that wants an invoice from a UK company. The founder forms a UK Ltd for that contract, keeps the Jordanian limited company for clients inside Jordan, and asks an accountant how to report any salary or dividends paid into a Jordanian account before the first transfer.",
      },
      {
        title: "Pages to read next",
        body: "[Home — start formation](/) · [Packages](/packages) · [formation cost](/uk-company-formation-cost) · [identity verification](/identity-verification) · [registration steps](/uk-company-formation) · [What is ACSP](/acsp) · [Egypt](/egypt) · [Saudi Arabia](/saudi)",
      },
      {
        title: "Tell us the contract before you choose a package",
        body: "WhatsApp: +44 7418 316616 → [Chat on WhatsApp](https://wa.me/447418316616) · [Compare packages](/packages) · [Start from home](/)",
      },
    ],
    faqsAr: [
      {
        id: "jordan-copy-faq-1",
        question: "هل تغني UK Ltd عن التسجيل لدى مراقبة الشركات؟",
        answer: "لا. البيع أو التشغيل داخل الأردن يبقى على تسجيل أردني. الشركة البريطانية لعميلك خارج الأردن.",
      },
      {
        id: "jordan-copy-faq-2",
        question: "هل يمكن التأسيس دون سفر؟",
        answer: "نعم. التحقق والتقديم عن بُعد، والعنوان المسجل يكون في بريطانيا.",
      },
      {
        id: "jordan-copy-faq-3",
        question: "هل يقبل الأردن الأبوستيل؟",
        answer: "الأردن ليس طرفاً في اتفاقية الأبوستيل حسب جدول HCCH. إذا طلبت جهة المستند، اتبع سلسلة التصديق التي تحددها بعد تصديق FCDO.",
      },
      {
        id: "jordan-copy-faq-4",
        question: "هل تضمنون حساباً بنكياً في الأردن أو في بريطانيا؟",
        answer: "لا. نساعد في طلب WorldFirst ضمن باقة Founder، والموافقة ليست قرارنا ولا نعد بقبول بنك أردني.",
      },
      {
        id: "jordan-copy-faq-5",
        question: "هل الشركة البريطانية تغيّر إقراري لدى ضريبة الدخل؟",
        answer: "قد يكون لما تسحبه أثر أردني إذا كنت مقيماً ضريبياً. دائرة ضريبة الدخل والمبيعات ومحاسبك هما المرجع، لا هذه الصفحة.",
      },
      {
        id: "jordan-copy-faq-6",
        question: "هل يمكن لشركة أردنية أن تملك الشركة البريطانية؟",
        answer: "غالباً نعم وفق قانون الشركات البريطاني، لكن الملكية الاعتبارية تغيّر المستندات. أخبرنا قبل الطلب.",
      },
    ],
    faqsEn: [
      {
        id: "jordan-copy-faq-1",
        question: "Does a UK Ltd replace registration with the Companies Control Department?",
        answer: "No. Sales or operations inside Jordan stay on a Jordanian registration. The UK company is for the client outside Jordan.",
      },
      {
        id: "jordan-copy-faq-2",
        question: "Can I form the company without travelling?",
        answer: "Yes. Verification and filing are remote. The registered office is in the UK.",
      },
      {
        id: "jordan-copy-faq-3",
        question: "Does Jordan accept an apostille?",
        answer: "Jordan is not an apostille contracting party on the HCCH table. If an authority wants the document, follow the legalisation chain it specifies after FCDO legalisation.",
      },
      {
        id: "jordan-copy-faq-4",
        question: "Do you guarantee a bank account in Jordan or the UK?",
        answer: "No. On the Founder package we help with a WorldFirst application. Approval is not our decision, and we do not promise that a Jordanian bank will accept the company.",
      },
      {
        id: "jordan-copy-faq-5",
        question: "Does the UK company change my Income Tax Department filing?",
        answer: "Money you draw may have a Jordanian effect if you are tax-resident there. The Income and Sales Tax Department and your accountant are the reference, not this page.",
      },
      {
        id: "jordan-copy-faq-6",
        question: "Can a Jordanian company own the UK company?",
        answer: "Usually yes under UK company law, but corporate ownership changes the documents. Tell us before you order.",
      },
    ],
  },
  morocco: {
    h1Ar: "شركة UK Ltd من المغرب — عن بُعد وبخطوات واضحة",
    h1En: "Form a UK Company from Morocco — Remotely, Step by Step",
    metaAr: "من الدار البيضاء أو الرباط أو طنجة أو أي مدينة مغربية: أسّس شركة UK Ltd عن بُعد، مع تحقق هوية لكل الجنسيات، وإرشاد للأسماء بالعربية والفرنسية، وخطوات بنكية واقعية، وتمييز واضح بين التزامات بريطانيا والمغرب.",
    metaEn: "From Casablanca, Rabat, Tangier or anywhere in Morocco: form a UK Ltd remotely, with identity verification for all nationalities, guidance on Arabic and French name spellings, realistic banking steps, and a clear split between UK and Moroccan obligations.",
    leadAr: "تخاطب هذه الصفحة المؤسسين المقيمين في المغرب الذين يبيعون خدماتهم أو منتجاتهم لعملاء خارج البلاد: مطوّرو البرمجيات، والمصممون، وفرق التسويق الرقمي، والمترجمون، ومراكز خدمة العملاء الصغيرة، وأصحاب المتاجر الإلكترونية الذين يتعاملون مع موردين ومنصات في أوروبا وبريطانيا. كثير من هؤلاء يعمل مع عملاء ناطقين بالفرنسية أو الإنجليزية، ويحتاج كياناً قانونياً يمكن للعميل الأجنبي التحقق منه في سجل عام. الشركة البريطانية الخاصة المحدودة (Private Limited Company) تمنح نشاطك هذا الإطار القانوني، لكنها ليست بديلاً عن الوضع القانوني المغربي إذا كان نشاطك داخل المغرب يتطلب تسجيلاً أو ترخيصاً محلياً.",
    leadEn: "This page is for founders living in Morocco who sell services or products to clients abroad: software developers, designers, digital marketing teams, translators, small customer-support operations, and e-commerce sellers who work with suppliers and platforms in Europe and the UK. Many work with French- or English-speaking clients and need a legal entity those clients can check on a public register. A UK private limited company gives that work a recognised legal structure. It is not a substitute for your Moroccan legal status if your activity inside Morocco requires local registration or a licence.",
    sectionsAr: [
      {
        title: "لمن هذه الصفحة؟",
        body: "تخاطب هذه الصفحة المؤسسين المقيمين في المغرب الذين يبيعون خدماتهم أو منتجاتهم لعملاء خارج البلاد: مطوّرو البرمجيات، والمصممون، وفرق التسويق الرقمي، والمترجمون، ومراكز خدمة العملاء الصغيرة، وأصحاب المتاجر الإلكترونية الذين يتعاملون مع موردين ومنصات في أوروبا وبريطانيا. كثير من هؤلاء يعمل مع عملاء ناطقين بالفرنسية أو الإنجليزية، ويحتاج كياناً قانونياً يمكن للعميل الأجنبي التحقق منه في سجل عام. الشركة البريطانية الخاصة المحدودة (Private Limited Company) تمنح نشاطك هذا الإطار القانوني، لكنها ليست بديلاً عن الوضع القانوني المغربي إذا كان نشاطك داخل المغرب يتطلب تسجيلاً أو ترخيصاً محلياً.",
      },
      {
        title: "الشركة البريطانية ليست إقامة ولا ترخيصاً محلياً",
        body: "يمكن تأسيس الشركة وإدارتها دون السفر إلى بريطانيا. يشترط القانون البريطاني أن يكون للشركة عنوان مسجل فعلي داخل المملكة المتحدة ([GOV.UK — عنوان الشركة](https://www.gov.uk/limited-company-formation/company-address))، ولا يشترط أن يقيم المدير هناك ([GOV.UK — المديرون](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries)). لكن من المهم التمييز بين ثلاثة أمور مختلفة: الشركة البريطانية: كيان مسجل في Companies House، له التزامات في بريطانيا. الإقامة أو التأشيرة: امتلاك شركة بريطانية لا يمنحك تأشيرة ولا إقامة ولا حق عمل في المملكة المتحدة. الوضع المحلي في المغرب: إذا كنت تمارس نشاطاً داخل المغرب، أو تفتح مكتباً، أو توظف، أو تبيع لعملاء مغاربة، فقد تحتاج تسجيلاً أو ترخيصاً لدى الجهات المغربية المختصة. السجل التجاري المركزي يديره المكتب المغربي للملكية الصناعية والتجارية OMPIC ([directinfo.ma](https://www.directinfo.ma/))، والضرائب تتبع المديرية العامة للضرائب ([tax.gov.ma](https://www.tax.gov.ma/)). نوصي باستشارة محاسب أو مستشار مغربي قبل اتخاذ القرار.",
      },
      {
        title: "ثلاثة قرارات قبل الطلب",
        body: "مَن الأشخاص؟ حدّد كل مدير وكل مساهم. كل مدير وكل شخص ذي سيطرة جوهرية (PSC)، مثل من يملك أكثر من 25% من الأسهم أو حقوق التصويت، يجب أن يكمل تحقق الهوية البريطاني. ما النشاط الفعلي؟ اكتب وصفاً صادقاً ومحدداً، مثل «تطوير تطبيقات لعملاء في فرنسا وبريطانيا». على أساسه يُختار رمز SIC، والبنوك ومزودو الدفع سيقارنونه لاحقاً بموقعك وفواتيرك. الاسم: جهّز اسمين أو ثلاثة بالإنجليزية لنفحص توافرها قبل التقديم.",
      },
      {
        title: "المستندات وكتابة الأسماء بالعربية والفرنسية",
        body: "المستندات التي تتعامل بها Eteform عادةً: جواز سفر ساري لكل مدير ومساهم، من أي جنسية. إثبات عنوان سكن باسمك، غالباً فاتورة مرافق أو كشف حساب حديث. في المغرب تصدر كثير من المستندات بالعربية والفرنسية معاً، وقد يُكتب الاسم الواحد بأكثر من هجاء لاتيني؛ مثلاً قد يظهر «يوسف» في مستند بصيغة Youssef وفي آخر بصيغة Youcef. القاعدة عندنا: يُسجَّل الاسم كما هو مكتوب في الجواز تماماً. إذا اختلف الهجاء بين الجواز وإثبات العنوان أو كشف الحساب، أخبرنا مبكراً حتى نحدد هل يكفي المستند أم يلزم بديل. المستند الصادر بالفرنسية أو العربية لا يحتاج ترجمة تلقائياً؛ نخبرك إن كانت الجهة المستلمة تطلبها. القائمة النهائية تعتمد على مسار التحقق وعدد الأشخاص.",
      },
      {
        title: "تحقق الهوية عبر مزود معتمد (ACSP)",
        body: "يفرض القانون البريطاني تحقق الهوية على المديرين والأشخاص ذوي السيطرة الجوهرية، ويمكن إتمامه عبر خدمة GOV.UK One Login أو عبر مزود خدمات شركات معتمد (ACSP) من أي دولة ([GOV.UK](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house)). بعد التحقق الناجح يحصل كل شخص على رمز شخصي من Companies House. تدعم Eteform التحقق لكل الجنسيات، بما فيها الجوازات التي لا تحتوي شريحة إلكترونية، ضمن مسار التحقق عبر ACSP. يبقى قبول التحقق خاضعاً لاستيفاء المتطلبات وصحة المستندات، ولا يمكن لأي مزود ضمان النتيجة مسبقاً. التفاصيل في [تحقق الهوية](/identity-verification).",
      },
      {
        title: "الأبوستيل: استخدام مستندات الشركة داخل المغرب",
        body: "المغرب والمملكة المتحدة طرفان في اتفاقية لاهاي لإلغاء شرط التصديق (الأبوستيل). انضم المغرب في 27 نوفمبر 2015 ودخلت الاتفاقية حيز النفاذ له في 14 أغسطس 2016 ([جدول HCCH](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41)). اعترضت ألمانيا فقط على انضمام المغرب؛ المملكة المتحدة لم تعترض، لذا تسري الاتفاقية بين المغرب والمملكة المتحدة ([إشعار الاعتراض في HCCH](https://www.hcch.net/en/instruments/conventions/status-table/notifications/?csid=1321&disp=type)). عملياً، إذا طلبت منك جهة مغربية مستنداً بريطانياً موثقاً، مثل شهادة تأسيس صادرة عن Companies House، فالمسار المعتاد هو أبوستيل من مكتب التصديق التابع للخارجية البريطانية (Legalisation Office)، ورقياً أو إلكترونياً حسب نوع المستند وما تقبله الجهة ([GOV.UK](https://www.gov.uk/get-document-legalised)). قبل أي إجراء، اسأل الجهة المغربية: هل تريد الأصل أم نسخة مصدقة؟ أبوستيل ورقي أم إلكتروني؟ وهل تطلب ترجمة إلى العربية أو الفرنسية؟ وتذكّر أن كثيراً من المنصات الإلكترونية والعملاء الأجانب لا يطلبون أياً من ذلك. راجع [توثيق المستندات](/document-legalisation).",
      },
      {
        title: "استلام المدفوعات: تسلسل بنكي واقعي",
        body: "شهادة التأسيس وحدها لا تفتح حساباً بنكياً. الترتيب المعتاد: شهادة التأسيس والعنوان المسجل في بريطانيا. طلب حساب أعمال لدى مزود يقبل ملفك. موقع أو ملف تعريفي يطابق النشاط المعلن. ثم طلب بوابة الدفع. في باقة Founder نساعدك في تجهيز طلب WorldFirst وتقديمه. القرار في الأهلية والعملات المتاحة والموافقة يعود إلى WorldFirst وحدها، ولكل مزود معاييره الخاصة بالدول والأنشطة، وهي قابلة للتغير. لا نعد بفتح حساب ولا بقبول أي بوابة دفع. راجع [الحسابات البنكية بعد التأسيس](/uk-banking). لبوابات الدفع بعد الحساب راجع [مسار Stripe](/stripe-path). من الدار البيضاء أو الرباط كثيراً ما يتعثّر الملف إذا اختلف وصف النشاط عن Companies House أو قُدّم Stripe قبل حساب الأعمال. وبما أن المغرب يطبق تنظيماً للصرف يشرف عليه مكتب الصرف ([oc.gov.ma](https://www.oc.gov.ma/fr))، فتحقق مع مستشارك المغربي من القواعد التي تنطبق عليك بصفتك مقيماً قبل تحريك الأموال بين حساب الشركة وحساباتك الشخصية.",
      },
      {
        title: "نظامان منفصلان للالتزامات",
        body: "في بريطانيا: تقديم إقرار تأكيد البيانات (Confirmation Statement) سنوياً، والحسابات السنوية، والتسجيل والإقرار الضريبي لضريبة الشركات لدى HMRC عند انطباقه. هذه التزامات الشركة البريطانية مستقلة عن مكان إقامتك. في المغرب: إقامتك الضريبية ومكان ممارسة النشاط فعلياً قد يرتبان التزامات لدى المديرية العامة للضرائب، وقد يتأثر بها كذلك تحديد مكان الإدارة الفعلية للشركة. هذه مسائل يحددها محاسب مغربي مؤهل حسب وضعك. لا تذكر Eteform نسباً ضريبية ولا تقدم استشارة ضريبية مغربية؛ دورنا هو التأسيس والامتثال لدى Companies House.",
      },
      {
        title: "مثال افتراضي",
        body: "سلمى، مصممة واجهات مستخدم مقيمة في مراكش (شخصية افتراضية للتوضيح)، تعمل مع وكالتين في لندن وليون. طلبت إحداهما التعاقد مع شركة لا مع فرد. أسست سلمى شركة UK Ltd عن بُعد، وأكملت تحقق الهوية عبر ACSP بجوازها المغربي، وكتبت اسمها كما في الجواز رغم اختلاف هجائه في فاتورة الكهرباء، فنبّهناها لتقديم كشف حساب بديل. بعد التأسيس جهّزت موقعاً يعرض أعمالها، وقدمت طلب WorldFirst بمساعدتنا، وفي الوقت نفسه راجعت محاسباً في المغرب لترتيب وضعها المحلي. لم تحتج أبوستيل، لأن عملاءها اكتفوا برقم الشركة في السجل العام.",
      },
      {
        title: "ابدأ الآن",
        body: "ابدأ العرض التجاري من [الرئيسية](/)، ثم قارن [الباقات](/packages)، أو تحدث معنا على واتساب لنراجع وضعك قبل الطلب: [تواصل عبر واتساب: ‎+44 7418 316616](https://wa.me/447418316616). لخطوات التسجيل راجع [Companies House](/uk-company-formation).",
      },
    ],
    sectionsEn: [
      {
        title: "Who this page is for",
        body: "This page is for founders living in Morocco who sell services or products to clients abroad: software developers, designers, digital marketing teams, translators, small customer-support operations, and e-commerce sellers who work with suppliers and platforms in Europe and the UK. Many work with French- or English-speaking clients and need a legal entity those clients can check on a public register. A UK private limited company gives that work a recognised legal structure. It is not a substitute for your Moroccan legal status if your activity inside Morocco requires local registration or a licence.",
      },
      {
        title: "A UK company is not residence or a local licence",
        body: "You can form and run the company without travelling to the UK. UK law requires a physical registered office address in the UK ([GOV.UK — company address](https://www.gov.uk/limited-company-formation/company-address)); it does not require the director to live there ([GOV.UK — directors](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries)). Keep three things separate: The UK company: an entity registered at Companies House, with UK obligations. Residence or a visa: owning a UK company does not give you a visa, residence or the right to work in the UK. Your status in Morocco: if you trade inside Morocco, open an office, hire staff or sell to Moroccan customers, you may need registration or a licence with the relevant Moroccan bodies. The central trade register is run by OMPIC ([directinfo.ma](https://www.directinfo.ma/)) and tax is administered by the Direction Générale des Impôts ([tax.gov.ma](https://www.tax.gov.ma/)). Speak to a Moroccan accountant or adviser before deciding.",
      },
      {
        title: "Three decisions before you apply",
        body: "Who is involved? List every director and shareholder. Every director and every person with significant control (PSC), such as anyone holding more than 25% of shares or voting rights, must complete UK identity verification. What do you actually do? Write an honest, specific description, such as \"app development for clients in France and the UK\". It drives your SIC code, and banks and payment providers will later compare it with your website and invoices. The name: prepare two or three English name options so we can check availability before filing.",
      },
      {
        title: "Documents and Arabic/French name spellings",
        body: "The documents Eteform usually works with: A valid passport for every director and shareholder, of any nationality. Proof of residential address in your name, usually a recent utility bill or bank statement. Many Moroccan documents are issued in Arabic and French, and one name can appear in several Latin spellings — \"Youssef\" on one document, \"Youcef\" on another. Our rule: your name is filed exactly as it appears in your passport. If the spelling differs between your passport and your proof of address, tell us early so we can confirm whether that document works or you need another. A French or Arabic document does not automatically need translation; we will tell you if the receiving party asks for it. The final list depends on the verification route and the number of people involved.",
      },
      {
        title: "ACSP identity verification",
        body: "UK law requires directors and PSCs to verify their identity, either through GOV.UK One Login or through an Authorised Corporate Service Provider (ACSP), from any country ([GOV.UK](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house)). Each verified person receives a Companies House personal code. Eteform supports verification for all nationalities, including passports without an electronic chip, through the ACSP route. Acceptance still depends on meeting the requirements and on genuine, valid documents; no provider can guarantee the outcome in advance. See [identity verification](/identity-verification).",
      },
      {
        title: "Apostille: using UK company documents in Morocco",
        body: "Morocco and the UK are both parties to the Hague Apostille Convention. Morocco acceded on 27 November 2015 and the Convention entered into force for it on 14 August 2016 ([HCCH status table](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41)). Only Germany objected to Morocco’s accession; the United Kingdom did not, so the Convention applies between Morocco and the UK ([HCCH objection notice](https://www.hcch.net/en/instruments/conventions/status-table/notifications/?csid=1321&disp=type)). In practice, if a Moroccan body asks for an authenticated UK document, such as a Companies House certificate of incorporation, the usual route is an apostille from the FCDO Legalisation Office, paper or electronic depending on the document and what the recipient accepts ([GOV.UK](https://www.gov.uk/get-document-legalised)). Before doing anything, ask the Moroccan body: original or certified copy? Paper or e-Apostille? Translation into Arabic or French? Many online platforms and foreign clients need none of this. See [document legalisation](/document-legalisation).",
      },
      {
        title: "Getting paid: a realistic banking sequence",
        body: "A certificate of incorporation does not open a bank account by itself. The usual order: Certificate of incorporation and UK registered office. A business account application with a provider that accepts your profile. A website or profile that matches your stated activity. Then a payment gateway application. With the Founder package we help prepare and submit a WorldFirst application. WorldFirst alone decides eligibility, available currencies and approval; every provider has its own country and activity criteria, and these change. We do not promise an account or acceptance by any payment gateway. See [UK banking after formation](/uk-banking). For gateways after the account, see the [Stripe path](/stripe-path). From Casablanca or Rabat, files often stall when the activity description does not match Companies House or when Stripe is applied for before a business account exists. Morocco operates exchange controls overseen by the Office des Changes ([oc.gov.ma](https://www.oc.gov.ma/fr)). Check with your Moroccan adviser which rules apply to you as a resident before moving money between the company account and your personal accounts.",
      },
      {
        title: "Two separate sets of obligations",
        body: "In the UK: an annual confirmation statement, annual accounts, and Corporation Tax registration and returns with HMRC where applicable. These belong to the UK company regardless of where you live. In Morocco: your tax residence and where you actually carry out the work may create obligations with the Direction Générale des Impôts, and may also bear on where the company is effectively managed. A qualified Moroccan accountant should assess this for your situation. Eteform does not quote tax rates or give Moroccan tax advice; our role is formation and Companies House compliance.",
      },
      {
        title: "A hypothetical example",
        body: "Salma, a UI designer based in Marrakesh (a fictional founder used for illustration), works with agencies in London and Lyon. One asked to contract with a company rather than an individual. Salma formed a UK Ltd remotely and completed ACSP verification with her Moroccan passport. Her electricity bill spelled her name differently from her passport, so we flagged it and she supplied a bank statement instead. After formation she built a portfolio website, submitted a WorldFirst application with our help, and in parallel saw an accountant in Morocco about her local position. She never needed an apostille: her clients were satisfied with the company number on the public register.",
      },
      {
        title: "Get started",
        body: "Start the commercial overview on the [homepage](/), then compare [packages](/packages), or message us on WhatsApp so we can review your situation before you apply: [Chat on WhatsApp: +44 7418 316616](https://wa.me/447418316616). Filing steps are on [Companies House registration](/uk-company-formation).",
      },
    ],
    faqsAr: [
      {
        id: "morocco-copy-faq-1",
        question: "هل أحتاج السفر إلى بريطانيا لتأسيس الشركة؟",
        answer: "لا. التأسيس وتحقق الهوية عبر ACSP يتمان عن بُعد. تحتاج الشركة فقط عنواناً مسجلاً داخل المملكة المتحدة.",
      },
      {
        id: "morocco-copy-faq-2",
        question: "هل يقبل جوازي المغربي غير المزود بشريحة إلكترونية؟",
        answer: "ندعم التحقق لكل الجنسيات، بما فيها الجوازات بدون شريحة، عبر مسار ACSP. النتيجة تعتمد على استيفاء المتطلبات وصحة المستندات، ولا نضمن القبول مسبقاً.",
      },
      {
        id: "morocco-copy-faq-3",
        question: "اسمي مكتوب بطريقة مختلفة في مستنداتي الفرنسية. ماذا أفعل؟",
        answer: "نعتمد الهجاء الوارد في الجواز. أخبرنا بأي اختلاف قبل التقديم لنحدد المستند الأنسب لإثبات العنوان.",
      },
      {
        id: "morocco-copy-faq-4",
        question: "هل تغنيني الشركة البريطانية عن التسجيل في المغرب؟",
        answer: "لا بالضرورة. إذا كنت تمارس نشاطاً داخل المغرب فقد تحتاج تسجيلاً أو ترخيصاً محلياً. استشر محاسباً مغربياً.",
      },
      {
        id: "morocco-copy-faq-5",
        question: "هل تحتاج شهادة التأسيس أبوستيل لاستخدامها في المغرب؟",
        answer: "فقط إذا طلبتها الجهة المغربية. الاتفاقية سارية بين المغرب والمملكة المتحدة، ويصدر الأبوستيل البريطاني عن مكتب التصديق التابع للخارجية البريطانية.",
      },
      {
        id: "morocco-copy-faq-6",
        question: "هل تضمنون فتح حساب بنكي أو بوابة دفع؟",
        answer: "لا. نساعد في تجهيز طلب WorldFirst وتقديمه ضمن باقة Founder، والقرار للمزود وحده.",
      },
    ],
    faqsEn: [
      {
        id: "morocco-copy-faq-1",
        question: "Do I need to travel to the UK?",
        answer: "No. Formation and ACSP identity verification are done remotely. The company only needs a UK registered office address.",
      },
      {
        id: "morocco-copy-faq-2",
        question: "Will my Moroccan passport work if it has no chip?",
        answer: "We support verification for all nationalities, including chipless passports, through the ACSP route. The outcome depends on meeting the requirements and on valid documents; we cannot guarantee approval in advance.",
      },
      {
        id: "morocco-copy-faq-3",
        question: "My name is spelled differently on my French-language documents. What should I do?",
        answer: "We use the passport spelling. Tell us about any difference before filing so we can choose the right proof of address.",
      },
      {
        id: "morocco-copy-faq-4",
        question: "Does a UK company replace registration in Morocco?",
        answer: "Not necessarily. If you trade inside Morocco you may need local registration or a licence. Ask a Moroccan accountant.",
      },
      {
        id: "morocco-copy-faq-5",
        question: "Does my certificate need an apostille for Morocco?",
        answer: "Only if the Moroccan body asks for it. The Convention applies between Morocco and the UK, and UK apostilles are issued by the FCDO Legalisation Office.",
      },
      {
        id: "morocco-copy-faq-6",
        question: "Do you guarantee a bank account or payment gateway?",
        answer: "No. With the Founder package we help prepare and submit a WorldFirst application; the decision is the provider's alone.",
      },
    ],
  },
  tunisia: {
    h1Ar: "شركة UK Ltd من تونس: ابدأ بخطة للعمل والأموال",
    h1En: "UK Ltd from Tunisia: plan your business and finances",
    metaAr:
      "دليل المؤسس المقيم في تونس لتأسيس UK Ltd: مطابقة المستندات العربية والفرنسية، تحقق الهوية، الأبوستيل، وحدود الحسابات والتزامات الضرائب والصرف.",
    metaEn:
      "Explore a UK Ltd from Tunisia: Arabic and French documents, identity checks, apostilles, banking eligibility, and UK and Tunisian tax and exchange rules.",
    leadAr:
      "إذا كنت تطوّر برمجيات من تونس العاصمة، أو تدير استوديو تصميم في سوسة، أو تبيع خدمات استشارية من صفاقس لعملاء خارج البلاد، فقد تفكّر في شركة بريطانية لتنظيم العقود والفواتير. السؤال ليس فقط: «كيف أحصل على شهادة تأسيس؟»، بل: «هل يناسب هذا الكيان طريقة عملي، وكيف أموله وأتلقى إيراداته بصورة نظامية؟». تساعدك Eteform في إجراءات تأسيس UK Ltd والتحقق من الهوية وتجهيز ملف واضح. لكن التسجيل البريطاني ليس ترخيصًا تونسيًا، ولا وعدًا بحساب أو بوابة دفع. قبل الطلب، حدّد مكان إقامتك الفعلية، ومكان تنفيذ الخدمات، وأطراف التعاقد، ومسار الأموال بين تونس والخارج.",
    leadEn:
      "Whether you develop software in Tunis, run a design studio in Sousse or consult from Sfax, a UK company may suit overseas contracts. The question is not simply how to obtain a certificate, but whether the structure fits your work and how to fund it and handle income lawfully. Eteform helps with UK Ltd formation, identity verification and preparing your application. Incorporation is not a Tunisian licence or a banking promise. Start with where you live, where services are performed, who signs contracts and how funds move abroad.",
    sectionsAr: [
      {
        title: "متى يكون هذا الخيار جديرًا بالدراسة؟",
        body: "قد يناسب الدراسة مطوّرًا يبرم عقود صيانة دورية مع شركات أجنبية، أو فريقًا يقدم خدمات بالعربية والفرنسية ويريد تنظيم حصص الشركاء، أو صاحب منتج رقمي يحتاج كيانًا منفصلًا عن شخصه. لا يكفي توقع أن الاسم البريطاني يفتح المدفوعات. إذا بقيت العقود أو الفريق أو مخزون السلع في تونس، فراجع التسجيل المحلي وقواعد الصرف قبل نقل الفواتير إلى الشركة البريطانية.",
      },
      {
        title: "شركة في بريطانيا لا تعني إقامة فيها",
        body: "توضح [الحكومة البريطانية](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries) أن المدير لا يشترط أن يعيش في المملكة المتحدة. ويجب أن يكون للشركة [عنوان مسجل مناسب](https://www.gov.uk/limited-company-formation/company-address) داخل الجزء الذي سُجلت فيه من المملكة المتحدة، يمكن استلام مراسلاتها فيه. لا يحل هذا العنوان محل عنوان سكنك التونسي عند التحقق. يمكن ترتيب إجراءات التأسيس عن بُعد، لكن امتلاك الشركة لا يمنح بحد ذاته تأشيرة أو إقامة أو حق عمل في بريطانيا. كذلك لا يحل محل التسجيل الجبائي أو القيد بالسجل الوطني للمؤسسات في تونس حيث يلزمان. حدّد متطلبات التسجيل والضرائب وأي ترخيص خاص بالنشاط مع مستشار تونسي والجهة المختصة؛ فهي تتوقف على النشاط وطريقة مزاولته.",
      },
      {
        title: "جهّز ملفًا متسقًا بالعربية والفرنسية",
        body: "ابدأ بالبيانات التالية، ثم نحدد المستندات المناسبة لمسارك، بدل شراء ترجمات أو تصديقات لا تحتاجها. انقل الاسم بالحروف اللاتينية كما في الجواز، لا بترجمة جديدة من العربية ولا باجتهاد في التهجئة الفرنسية. إذا اختلف ترتيب الاسم أو كتابته بين الجواز وكشف الحساب أو وثيقة تونسية، اذكر الاختلاف منذ البداية وقدّم ما يوضحه. وينطبق ذلك على أسماء الشوارع والرمز البريدي: المطلوب إثبات تطابق العنوان، لا اختراع عنوان إنجليزي مختلف. المستند الفرنسي ليس مقبولًا تلقائيًا لدى كل جهة، والمستند العربي ليس مرفوضًا تلقائيًا. نسأل عن متطلبات اللغة والترجمة والتصديق لدى الجهة المستلمة أولًا. ولا ترسل صور جوازك في رسالة استفسار أولية؛ ابدأ بوصف نوع المستندات المتاحة.",
        bullets: [
          "جواز سفر ساري، وصورة واضحة لصفحة البيانات دون اقتطاع أو تعديل.",
          "عنوان سكنك الحقيقي، ومستند داعم مثل كشف حساب أو فاتورة مرافق وفق متطلبات التحقق.",
          "الاسم الكامل، والأسماء السابقة إن وجدت، وتاريخ الميلاد، والبريد الإلكتروني، وسجل عناوين السكن خلال الاثني عشر شهرًا السابقة.",
          "بيانات المديرين والمساهمين وتوزيع الأسهم، وتحديد الأشخاص ذوي السيطرة الجوهرية، ووصف دقيق للنشاط والعملاء المتوقعين.",
        ],
      },
      {
        title: "تحقق الهوية عبر ACSP والجواز غير المزود بشريحة",
        body: "يجب على المديرين والأشخاص ذوي السيطرة الجوهرية استيفاء [متطلبات تحقق الهوية لدى Companies House](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house). لا يُعامل كل مساهم بوصفه شخصًا ذا سيطرة تلقائيًا؛ يتوقف ذلك على حقوقه ووضعه. وقد تطلب جهات الامتثال مستندات إضافية للمساهمين أيضًا. تتيح [خدمة تحقق الهوية لدى Eteform](/identity-verification) مسارًا عبر مزوّد خدمات مؤسسية مسجّل (ACSP)، مع مراجعة متخصصة للجواز المقروء آليًا غير المزود بشريحة إلكترونية، دون ضمان قبول أي ملف. تسمح [معايير Companies House](https://www.gov.uk/guidance/how-to-meet-companies-house-identity-verification-standard) بفحص بشري عن بُعد أو حضوري وفق مسار مستندات محدد؛ وفي المسار الذي يفحص فيه شخصٌ المستندات، يلزم مستندان من الفئات المقبولة، مع مستند حكومي واحد على الأقل لغير المقيم في بريطانيا، والتحقق من مطابقة الوجه للصورة. غياب الشريحة لا يلغي إمكانية التحقق، لكنه لا يعفي من الفحوص. بعد نجاح التحقق، يصدر رمز شخصي ينبغي الحفاظ على سريته ومشاركته فقط مع من تثق به لتنفيذ الإجراءات. ويجب ربط هويتك المتحقق منها بكل صفة تشغلها لدى Companies House؛ فلا يغني ربطها بصفة المدير عن متطلبات ربطها بصفة الشخص ذي السيطرة الجوهرية.",
      },
      {
        title: "الأبوستيل بين تونس وبريطانيا: اعرف اتجاه المستند",
        body: "دخلت اتفاقية الأبوستيل حيز النفاذ لتونس في 30 مارس 2018 وفق [HCCH](https://www.hcch.net/en/news-archive/details/?varevent=599)، ولا تتضمن [اعتراضات الانضمام المنشورة](https://www.hcch.net/en/instruments/conventions/status-table/notifications/?csid=1379&disp=type) اعتراضًا بريطانيًا. لذلك فالمسار للمستندات العامة المشمولة بالاتفاقية بين البلدين هو الأبوستيل بدل سلسلة التصديق القنصلي المعتادة. إذا طلبت جهة تونسية شهادة شركة بريطانية مصدّقة، فراجع أولًا نوع الشهادة وصيغة النسخة المطلوبة، ثم مسار [مكتب التصديقات البريطاني](https://www.gov.uk/get-document-legalised). قد يلزم توثيق نسخة أو توقيع قبل الأبوستيل بحسب المستند. أما المستند العام الصادر من تونس والمطلوب في بريطانيا، فجهة إصدار الأبوستيل التونسية هي [عدول الإشهاد وفق HCCH](https://www.hcch.net/en/states/authorities/details3/?aid=1115). مستند تونس العام يُصدَّر أبوستيله لدى الموثقين التونسيين، لا من المكتب البريطاني. الجهة التونسية المستلمة تحدد الترجمة، وهل تريد الأصل أو نسخة معتمدة، والصيغة الورقية أو الإلكترونية. وهذا الأبوستيل لا يغني عن الترجمة ولا يعني أن كل مكتب تونسي سيقبل الورقة. وكثير من ملفات التأسيس وطلبات الحساب لا تحتاج أبوستيلًا أصلًا.",
      },
      {
        title: "الحسابات والمدفوعات: تحقق من الأهلية قبل الاعتماد عليها",
        body: "افصل بين ثلاثة قرارات: تسجيل الشركة، وقبول حساب أعمال، وقبول خدمة تحصيل مدفوعات. قد يراجع المزود إقامتك التونسية، والمالكين، والنشاط، ومصدر الأموال، والعنوان التشغيلي، والموقع والعقود. قد تكون شركة بريطانية مؤهلة للتقديم بينما لا يستوفي صاحبها أو نشاطها شروط المنتج المطلوب. إذا كنت تفكر في WorldFirst، فاطلب تأكيد أهلية حالتك ونطاق المساعدة المتاح قبل الطلب. وإذا اتُّفق على المساعدة في تجهيز الطلب وتقديمه، فهي مساعدة في الطلب فقط، وليست ضمانًا لفتح الحساب أو لعملات أو مسارات تحويل محددة. القرار للمزود وحده. ولا نقدم وعدًا بقبول بنك آخر أو بوابة دفع، أو بوصول الأموال إلى تونس بطريقة بعينها. لبوابات الدفع بعد الحساب راجع [مسار Stripe](/stripe-path). من تونس العاصمة أو صفاقس كثيراً ما يتعثّر الملف إذا اختلف وصف النشاط عن Companies House أو قُدّم Stripe قبل حساب الأعمال — لا نعد بموافقة. لا تلتزم أمام عميل بوسيلة تحصيل قبل التأكد من قبولها وتشغيلها فعليًا. راجع أيضاً [الحسابات البنكية](/uk-banking).",
      },
      {
        title: "التزامات بريطانية ومسائل تونسية منفصلة",
        body: "في بريطانيا، خطّط لحفظ السجلات والحسابات السنوية وتحديث بيانات الشركة و[إقرار التأكيد السنوي](https://www.gov.uk/running-a-limited-company/confirmation-statement). وتبقى [مسؤولية المدير](https://www.gov.uk/running-a-limited-company) قائمة حتى عند الاستعانة بمحاسب. إذا أرسلت HMRC إشعارًا بتقديم إقرار ضريبة الشركات، [يلزم تقديمه](https://www.gov.uk/company-tax-returns) حتى عند الخسارة أو عدم وجود ضريبة مستحقة. راجع كذلك انطباق تسجيل ضريبة القيمة المضافة والرواتب بحسب النشاط. الشركة المؤسسة في بريطانيا تُعد عمومًا مقيمة ضريبيًا فيها، مع [استثناءات وقواعد للإقامة المزدوجة](https://www.gov.uk/hmrc-internal-manuals/international-manual/intm120030). لا يعني وجود عملاء خارج بريطانيا انعدام الضريبة. في تونس، توضح [وزارة المالية](https://www.finances.gov.tn/fr/apercu-general-sur-la-fiscalite) خضوع الأشخاص ذوي الإقامة المعتادة للضريبة على الدخل، وتدرج الدخل الأجنبي ضمن الحالات التي تتناولها قواعدها. لذلك اطلب مراجعة الأجور والتوزيعات وطريقة إدارة الشركة من تونس، بدل افتراض الإعفاء أو أن ضريبة الشركة البريطانية تسوّي وضعك الشخصي. توجد [اتفاقية ضريبية بين البلدين معدّلة بالأداة متعددة الأطراف](https://www.gov.uk/government/publications/tunisia-tax-treaties)، لكن أثرها يتحدد بالحالة وليس بمجرد التأسيس. أما الصرف، فيعرض [البنك المركزي التونسي](https://www.bct.gov.tn/bct/siteprod/page.jsp?id=67) قواعد مستقلة للاستثمار بالخارج والأصول الأجنبية والتحويلات وإيرادات التصدير. قبل تمويل الشركة أو الاحتفاظ بأموال خارج تونس، اطلب من بنكك بصفته وسيطًا معتمدًا تحديد القواعد والموافقات والتصاريح المطبقة حاليًا على وضعك. لا تفترض أن القيد البريطاني يمنحك صفة غير المقيم في تونس أو حرية تحويل غير مشروطة. هذه معلومات عامة وليست استشارة ضريبية أو صرفية شخصية.",
      },
      {
        title: "مثال افتراضي: مطوّرة من صفاقس",
        body: "هذا مثال توضيحي وليس قصة عميلة: مطوّرة تعمل مع شركة فرنسية تدرس UK Ltd لتنظيم عقود البرمجيات. قبل التأسيس، تراجع وضع نشاطها في تونس وتمويل حصتها مع محاسب وبنك معتمد. توحّد تهجئة اسمها، وتستكمل التحقق، ثم تقدم طلب حساب مستقلًا. لا تبدأ الفوترة باسم الكيان الجديد اعتمادًا على وعد بقبول الحساب، وتحتفظ بعقود وسجلات منفصلة.",
      },
      {
        title: "ناقش خطتك قبل الطلب",
        body: "أخبرنا بنشاطك، وهل الفواتير بالعربية أو الفرنسية، وما إذا كان العمل يُدار من تونس. نوضح ملف التأسيس وما يحتاج مراجعة للصرف أو التسجيل المحلي قبل المتابعة. ابدأ من [الرئيسية](/) ثم قارن [الباقات](/packages). لخطوات التسجيل راجع [Companies House](/uk-company-formation). واتساب: +44 7418 316616 — [تواصل مع Eteform](https://wa.me/447418316616).",
      },
    ],
    sectionsEn: [
      {
        title: "Start with the commercial purpose",
        body: "A developer with overseas maintenance contracts, an Arabic–French agency formalising ownership, or a digital-product founder separating business from personal affairs may consider a UK Ltd. The British name does not open payments by itself. If the contracts, team or goods stay in Tunisia, check local registration and exchange rules before moving the invoices.",
      },
      {
        title: "Incorporation is not immigration or local registration",
        body: "[UK guidance](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries) does not require directors to live in Britain. The company needs an [appropriate registered office](https://www.gov.uk/limited-company-formation/company-address) in its UK jurisdiction, where correspondence reaches someone acting for it. This does not replace your Tunisian home address for verification. Formation can be arranged remotely, but ownership alone provides no UK visa, residence or right to work. Nor does it replace Tunisian tax registration or National Register of Enterprises registration where required. Establish the registration, tax and any activity-specific licensing requirements with a Tunisian adviser and the competent authority; they depend on the activity and how it is carried on.",
      },
      {
        title: "Keep Arabic and French documents consistent",
        body: "Prepare the following; final evidence depends on the verification route. Use the Latin-script name in your passport, not a new Arabic transliteration or adapted French spelling. Flag spelling or name-order differences early, with evidence explaining them. Keep streets and postcodes consistent: identify the same address rather than inventing an English one. French evidence is not automatically accepted everywhere, nor is Arabic evidence automatically rejected. Confirm translation and certification requirements first. For an initial enquiry, describe available documents rather than sending passport images.",
        bullets: [
          "A valid passport and a clear, unaltered details-page image.",
          "Your actual residential address and supporting evidence, such as an appropriate bank statement or utility bill.",
          "Full and former names, birth date, email and residential address history for the previous twelve months.",
          "Directors, shareholders, share allocations, people with significant control, and an accurate activity and customer description.",
        ],
      },
      {
        title: "ACSP verification and chipless passports",
        body: "Directors and people with significant control must meet [Companies House identity requirements](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house). Not every shareholder is automatically a PSC; rights and circumstances matter. Compliance checks may still require shareholder evidence. [Eteform’s identity-verification service](/identity-verification) offers an authorised-agent, or ACSP, route, including specialist review of machine-readable passports without electronic chips. Acceptance is subject to the evidence and checks, not guaranteed. [Companies House standards](https://www.gov.uk/guidance/how-to-meet-companies-house-identity-verification-standard) allow human checks remotely or in person through a specified evidence route. The human-checking route requires two documents from the permitted groups, at least one government-issued document for someone living outside the UK, and a face-to-photo check. A missing chip need not prevent verification, but does not remove checks. After success, keep your personal code secure and share it only with trusted people handling filings. Your verified identity must be connected to each Companies House role you hold; linking it as a director does not replace the separate PSC requirement.",
      },
      {
        title: "Apostilles: document origin matters",
        body: "The Apostille Convention [entered into force for Tunisia](https://www.hcch.net/en/news-archive/details/?varevent=599) on 30 March 2018. [Published accession objections](https://www.hcch.net/en/instruments/conventions/status-table/notifications/?csid=1379&disp=type) do not include Britain. For covered public documents between these countries, an apostille replaces the usual consular legalisation chain. For a UK company certificate requested in Tunisia, confirm the certificate and copy format, then follow the [UK Legalisation Office process](https://www.gov.uk/get-document-legalised). Some documents need copy or signature certification first. For Tunisian public documents required in Britain, [Tunisian notaries are the designated authorities](https://www.hcch.net/en/states/authorities/details3/?aid=1115). A Tunisian public document is apostilled in Tunisia, not by the UK Legalisation Office. The Tunisian recipient still decides the translation, whether it wants the original or a certified copy, and whether paper or electronic form is accepted. That apostille does not stand in for a translation, and it does not mean every Tunisian office will accept the document. Many formation and account files never need one.",
      },
      {
        title: "Banking and payments require separate approval",
        body: "Distinguish incorporation, business-account approval and payment-processing approval. Providers may assess Tunisian residence, owners, activity, source of funds, operating address, website and contracts. A UK company may qualify to apply while its owner or activity fails a product’s criteria. If you are considering WorldFirst, ask us to confirm the options for your circumstances and the scope of any available application support before ordering. If preparation and submission support is agreed, it is application assistance only—not a guaranteed account, currencies or transfer routes. The provider decides. We do not promise acceptance by another bank or payment gateway, or a particular transfer route into Tunisia. For gateways after the account, see the [Stripe path](/stripe-path). From Tunis or Sfax, files often stall when the activity description does not match Companies House or when Stripe is applied for before a business account exists — we do not promise approval. Confirm approval and functionality before committing to a collection method. See also [UK banking](/uk-banking).",
      },
      {
        title: "Separate UK and Tunisian obligations",
        body: "In Britain, plan for records, annual accounts, company updates and [annual confirmation statements](https://www.gov.uk/running-a-limited-company/confirmation-statement). [Directors remain responsible](https://www.gov.uk/running-a-limited-company) even with an accountant. An HMRC notice to deliver a Company Tax Return [requires a return](https://www.gov.uk/company-tax-returns), even with losses or no tax payable. Check applicable VAT registration and payroll obligations. UK incorporation generally creates UK tax residence, subject to [exceptions and dual-residence rules](https://www.gov.uk/hmrc-internal-manuals/international-manual/intm120030). Overseas customers do not automatically mean no UK tax. Tunisia’s [Ministry of Finance](https://www.finances.gov.tn/fr/apercu-general-sur-la-fiscalite) explains income-tax liability for habitually resident individuals and addresses foreign-source income. Obtain advice on salary, dividends and management from Tunisia. Do not assume exemption or that UK company tax settles your personal position. The [UK–Tunisia tax convention, modified by the MLI](https://www.gov.uk/government/publications/tunisia-tax-treaties), needs case-specific application. The [Central Bank of Tunisia](https://www.bct.gov.tn/bct/siteprod/page.jsp?id=67) separately addresses overseas investment, foreign assets, transfers and export receipts. Before funding the company or retaining funds abroad, ask your bank as an authorised intermediary which current rules, permissions and declarations apply. Incorporation does not make you non-resident in Tunisia or grant unrestricted transfers. This is general information, not personal tax or exchange-control advice.",
      },
      {
        title: "Hypothetical example: a Sfax developer",
        body: "This illustration is not a client story. A developer serving a French company considers a UK Ltd. She first reviews her Tunisian activity and share funding with an accountant and authorised bank, reconciles name spellings, completes verification and applies separately for an account. She does not start invoicing through the new entity on promised banking approval, and keeps separate contracts and records.",
      },
      {
        title: "Discuss your plan before ordering",
        body: "Tell us your activity, whether invoices are in French or Arabic, and whether the work is managed from Tunisia. We will explain the formation file and what needs exchange-control or local-registration review. Start on the [homepage](/), then compare [packages](/packages). Filing steps are on [Companies House registration](/uk-company-formation). WhatsApp: +44 7418 316616 — [Contact Eteform](https://wa.me/447418316616).",
      },
    ],
    faqsAr: [
      {
        id: "tunisia-copy-faq-1",
        question: "هل أستطيع الإدارة من تونس دون الانتقال إلى بريطانيا؟",
        answer:
          "نعم، من حيث شرط إقامة المدير في القواعد البريطانية؛ فلا يشترط أن يعيش المدير في بريطانيا. لكن يجب توفير عنوان مسجل مناسب للشركة داخل الجزء الذي سُجلت فيه من المملكة المتحدة، ومراجعة آثار الإدارة والعمل من تونس ومتطلبات التسجيل المحلية حيث تنطبق.",
      },
      {
        id: "tunisia-copy-faq-2",
        question: "هل يكفي كشف حساب بالفرنسية لإثبات عنواني؟",
        answer:
          "قد يصلح كشف الحساب المحرر بالفرنسية إذا أظهر اسمك وعنوان سكنك الفعلي واستوفى شروط الجهة المستلمة. تأكد من الحداثة والصيغة والترجمة المطلوبة، ووضّح أي اختلاف في كتابة الاسم أو العنوان قبل تقديم الملف؛ فاللغة وحدها لا تحدد القبول.",
      },
      {
        id: "tunisia-copy-faq-3",
        question: "هل أحتاج جوازًا بشريحة إلكترونية؟",
        answer:
          "ليس بالضرورة في مسار ACSP؛ توفر Eteform مراجعة متخصصة للجواز المقروء آليًا دون شريحة. وفي الفحص البشري يلزم مستندان من الفئات المقبولة، مع مستند حكومي واحد على الأقل لغير المقيم في بريطانيا والتحقق من مطابقة الوجه للصورة. نراجع الأدلة قبل تأكيد إمكانية استكمال التحقق، دون ضمان النتيجة.",
      },
      {
        id: "tunisia-copy-faq-4",
        question: "هل يلزم تصديق السفارة التونسية لشهادة الشركة؟",
        answer:
          "بالنسبة إلى المستندات العامة المشمولة بالاتفاقية بين بريطانيا وتونس، يحل الأبوستيل محل سلسلة التصديق القنصلي المعتادة. اسأل الجهة التونسية عن الشهادة والأصل أو النسخة والترجمة المطلوبة؛ فالأبوستيل لا يضمن قبول المستند لكل غرض، ولا يلزم لكل ملف تأسيس.",
      },
      {
        id: "tunisia-copy-faq-5",
        question: "هل يعفيني تأسيس UK Ltd من إجراءات الصرف التونسية؟",
        answer:
          "لا؛ التسجيل البريطاني لا يحدد صفتك في نظام الصرف التونسي ولا يمنح حرية تحويل غير مشروطة. قبل تمويل الأسهم أو التحويل أو الاحتفاظ بأصول خارج تونس، اطلب من بنكك بصفته وسيطًا معتمدًا تحديد القواعد والموافقات والتصاريح السارية على حالتك.",
      },
      {
        id: "tunisia-copy-faq-6",
        question: "هل تضمن Eteform حساب WorldFirst للمقيم في تونس؟",
        answer:
          "لا، ولا ينبغي افتراض أن الإقامة في تونس أو تأسيس شركة بريطانية يكفيان للقبول. اطلب تأكيد أهلية حالتك ونطاق المساعدة المتاح أولًا؛ وأي مساعدة متفق عليها في تجهيز الطلب وتقديمه لا تضمن الموافقة أو العملات أو مسارات التحويل، فالقرار للمزود وحده.",
      },
    ],
    faqsEn: [
      {
        id: "tunisia-copy-faq-1",
        question: "Can I manage the company without moving to Britain?",
        answer:
          "UK rules do not require a director to live in the UK. You must still maintain an appropriate registered office in the company’s UK jurisdiction and review the consequences of managing and working from Tunisia, including local registration requirements where applicable.",
      },
      {
        id: "tunisia-copy-faq-2",
        question: "Can a French-language bank statement prove my address?",
        answer:
          "It may be suitable if it shows your name and actual home address and meets the recipient’s requirements. Check its permitted age, format and any translation requirement, and explain spelling differences before submission. Language alone does not determine acceptance.",
      },
      {
        id: "tunisia-copy-faq-3",
        question: "Must my passport have an electronic chip?",
        answer:
          "Not necessarily through an ACSP. Eteform offers specialist review of machine-readable passports without chips. Human document checks require two documents from the permitted groups, at least one government-issued document for a non-UK resident, and a face-to-photo check. We review the evidence before confirming whether verification can proceed, without guaranteeing success.",
      },
      {
        id: "tunisia-copy-faq-4",
        question: "Must Tunisia’s embassy legalise my company certificate?",
        answer:
          "For public documents covered by the Convention between the UK and Tunisia, an apostille replaces the usual consular legalisation chain. Ask the Tunisian recipient which certificate, original or copy, and translation it needs. An apostille does not guarantee acceptance for every purpose and is not needed for every formation file.",
      },
      {
        id: "tunisia-copy-faq-5",
        question: "Does a UK Ltd exempt me from Tunisian exchange-control rules?",
        answer:
          "No. UK incorporation does not determine your status under Tunisian exchange rules or grant unrestricted transfers. Before funding shares, transferring money or holding overseas assets, ask your bank as an authorised intermediary to identify the current rules, permissions and declarations that apply to your circumstances.",
      },
      {
        id: "tunisia-copy-faq-6",
        question: "Does Eteform guarantee a WorldFirst account for Tunisian residents?",
        answer:
          "No. Neither Tunisian residence nor UK incorporation should be treated as sufficient for acceptance. First ask us to confirm the options for your circumstances and any available support. Agreed help with preparing and submitting an application does not guarantee approval, currencies or transfer routes; the provider decides.",
      },
    ],
  },
  algeria: {
    h1Ar: "شركة UK Ltd من الجزائر: قرّر على أساس نشاطك ومسار أموالك",
    h1En: "Form a UK company from Algeria: plan the business and the money flow",
    metaAr: "هل تناسب UK Ltd نشاطك من الجزائر؟ مستندات وتحقق هوية وأبوستيل، مع توضيح التسجيل المحلي والضرائب والصرف وحدود المساعدة في طلب حساب الأعمال.",
    metaEn: "Is a UK Ltd right for your Algeria-based business? Understand documents, identity checks, apostilles, local obligations and business-account application support.",
    leadAr: "قد يحتاج مطوّر برمجيات في الجزائر العاصمة إلى التعاقد مع عميل أوروبي باسم شركة، أو ترغب وكالة تصميم في وهران في فصل عقودها الدولية عن حساب مؤسسها الشخصي. وقد يفكر تاجر في قسنطينة في شركة بريطانية لبيع منتجات إلى الخارج. هذه احتياجات مختلفة؛ لا يكفي أن تكون الإجابة عنها جميعاً «احصل على شهادة تأسيس». يمكن أن تمنحك الشركة البريطانية الخاصة المحدودة بالأسهم، UK Ltd، طرفاً قانونياً مستقلاً للتعاقد والفوترة. لكنها لا تحوّل العمل المنفذ في الجزائر إلى نشاط خارج قواعدها، ولا تضمن حساباً أو بوابة دفع. تبدأ Eteform بفهم ما تبيعه، وأين تنفذه، وأين يقيم أصحاب الشركة، وكيف ستتحرك الأموال، قبل اقتراح خطوات التأسيس.",
    leadEn: "An Algiers developer contracting with European clients, an Oran design agency separating business finances, and a Constantine merchant exporting products have different needs. A certificate of incorporation cannot resolve them all. A UK private company limited by shares—UK Ltd—provides a separate legal entity for contracts and invoices. It does not remove Algerian rules from work performed there or guarantee banking. Eteform starts with what you sell, where work happens, where owners live and how money moves.",
    sectionsAr: [
      {
        title: "أيّ مشروع تريد تشغيله من الجزائر؟",
        body: "خدمات رقمية لعملاء أجانب: البرمجة والتصميم وإدارة الحملات أمثلة على أنشطة قد تستفيد من كيان تتضح ملكيته ومسؤوليته أمام العميل. حدّد من يوقّع العقد، ومن يؤدي الخدمة في الجزائر، ولمن تعود الإيرادات. وجود الشركة لا يجيب وحده عن وضع المؤسس المهني أو الضريبي محلياً. متجر إلكتروني: افصل بين بيع منتجات تُشحن من بلد آخر، وتصدير منتجات موجودة في الجزائر. في الحالة الثانية توجد حركة بضائع فعلية ومستندات تجارية وجمركية، لا مجرد اشتراك في منصة. وتؤكد [الجمارك الجزائرية](https://www.douane.gov.dz/spip.php?article69&lang=fr) وجوب التصريح بالبضائع المستوردة أو المصدّرة؛ الشركة البريطانية ليست بديلاً عن ذلك. مشروع يخدم السوق الجزائرية: لا تفترض أن تحصيل المقابل باسم UK Ltd يعفيك من التسجيل المحلي أو ترخيص النشاط. راجع تصنيف نشاطك لدى المركز الوطني للسجل التجاري، واسأل الجهة المختصة عن المتطلبات القطاعية. وتعرض [الوكالة الوطنية للمقاول الذاتي](https://activities.anae.dz/activities/021100/) أنشطة محددة، منها تطوير مواقع التجارة الإلكترونية؛ إدراج خدمة مرتبطة بالتجارة الإلكترونية لا يعني تلقائياً أهلية كل متجر لهذا النظام.",
      },
      {
        title: "التأسيس البريطاني لا يمنح إقامة ولا يحل محل تسجيل جزائري",
        body: "تسمح [القواعد البريطانية](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries) بأن يقيم المدير خارج المملكة المتحدة. وتحتاج الشركة إلى عنوان مكتب مسجل مناسب داخل المملكة المتحدة، وفي نطاق التسجيل الصحيح، وبريد إلكتروني تُتابَع رسائله. عنوان الشركة ليس إثباتاً بأنك تعيش في بريطانيا أو تدير مكتباً فعلياً هناك. امتلاك الأسهم أو شغل منصب المدير لا يمنحك تأشيرة أو إقامة أو حق عمل في بريطانيا. وبالمثل، لا تُصدر Companies House ترخيصاً جزائرياً لاستيراد السلع أو تقديم مهنة منظّمة. إذا كان هدفك الأساسي ممارسة نشاط محلي، فابدأ بسؤال مستشار جزائري عن الشكل المطلوب، ثم قيّم الحاجة التجارية الحقيقية إلى شركة إضافية في بريطانيا.",
      },
      {
        title: "جهّز ملفاً متسقاً بالعربية والفرنسية والحروف اللاتينية",
        body: "جهّز جواز سفر سارياً للأشخاص المعنيين، وإثبات عنوان سكن باسم صاحبه، مثل كشف حساب أو فاتورة مرافق إذا قبلتها جهة التحقق. نحدد قائمة المستندات المطلوبة بحسب دور كل شخص ومسار التحقق؛ فلا تتعامل مع هذه الأمثلة كقائمة قبول نهائية. قد يطلب مزود الحساب لاحقاً معلومات إضافية عن النشاط ومصدر الأموال. استخدم كتابة الاسم بالحروف اللاتينية كما تظهر في الجواز، لا ترجمة جديدة للاسم العربي. إذا اختلف ترتيب الاسم أو تهجئته بين الجواز ووثيقة فرنسية أو عربية، أظهر الاختلاف قبل التقديم. لا تعدّل صورة المستند لتوحيد الهجاء؛ قد يلزم مستند يفسر العلاقة بين الصيغ. اكتب عنوان السكن كاملاً، بما فيه البلدية والولاية والرمز البريدي حيث ينطبق، واحتفظ بصيغته الأصلية إلى جانب نقله للإنجليزية. لا تستبدله بعنوان الشركة البريطاني في طلب يسأل عن إقامتك. ولا تطلب ترجمة أو تصديقاً لكل ورقة مسبقاً؛ تتحدد الحاجة وفق الجهة المستلمة ولغة المستند ونوعه. وقبل إرسال الطلب، اتفق مع الشركاء على نسب الأسهم ومن يدير الشركة فعلياً. جهّز وصفاً دقيقاً للنشاط وموقعاً أو ملفاً مهنياً يشرحه، وحدّد من سيتابع البريد الرسمي والمحاسبة. هذه التفاصيل تساعد على اتساق التأسيس مع الطلبات اللاحقة، لكنها لا تجعل النشاط مقبولاً تلقائياً لدى أي جهة مالية.",
      },
      {
        title: "تحقق الهوية: اختر المسار المناسب للوثيقة",
        body: "توضح [Companies House](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house) أن المديرين والأشخاص ذوي السيطرة الجوهرية يحتاجون إلى التحقق من الهوية، وأن المسار عبر مزوّد خدمات مؤسسية مسجّل (ACSP) متاح من أي بلد. ولا يعني امتلاك حصة صغيرة وحده أن كل مساهم له متطلبات المدير نفسها؛ يُراجع دور كل شخص. تدعم Eteform مسار تحقق الهوية عبر ACSP لجميع الجنسيات، بما فيها الجوازات غير المزودة بشريحة إلكترونية، وفق فحص المستندات ومتطلبات التحقق. هذا ليس ضمان موافقة أو إعفاءً من تقديم أدلة إضافية. راجع [خدمة التحقق من الهوية](/identity-verification) لمعرفة نطاق المساعدة. وبعد النجاح يصدر رمز شخصي من Companies House، ويجب استخدامه لربط الهوية بالأدوار المطلوبة؛ احتفظ به بأمان ولا تنشره.",
      },
      {
        title: "الأبوستيل: معلومة مهمة تغيّرت للجزائر",
        body: "وفق [HCCH](https://www.hcch.net/en/news-archive/details/?varevent=1159)، دخلت اتفاقية الأبوستيل حيز النفاذ للجزائر في 9 يوليو 2026. ولا تسجل [قائمة الاعتراضات](https://www.hcch.net/en/instruments/conventions/status-table/notifications/?csid=1555&disp=type) اعتراضاً بريطانياً على انضمامها. لذلك لا يصح اعتماد نص قديم يقول إن الجزائر خارج الاتفاقية. بالنسبة إلى الوثائق العامة المشمولة بالاتفاقية بين البلدين، يحل الأبوستيل محل سلسلة التصديقات القنصلية. لكن ذلك لا يلغي متطلبات الترجمة أو شكل النسخة. قبل طلب تصديق شهادة شركة بريطانية للاستخدام في الجزائر، اسأل المستلم عمّا يحتاجه، ثم راجع [خدمة التصديق البريطانية](https://www.gov.uk/get-document-legalised). أما الوثيقة العامة الجزائرية المطلوب استخدامها في بريطانيا، فيصدر أبوستيلها من [الجهة الجزائرية المختصة بنوع الوثيقة](https://www.hcch.net/en/states/authorities/details3/?aid=1238)، لا من خدمة التصديق البريطانية؛ فهذه لا تصدّق وثائق صادرة خارج بريطانيا. والأبوستيل يثبت أصالة التوقيع أو الختم، لا صحة مضمون المستند ولا أهلية الشركة لحساب أو ترخيص.",
      },
      {
        title: "الحسابات والمدفوعات: اختبر الأهلية قبل بناء خطتك عليها",
        body: "قد يراجع مزود الحساب بلد إقامة المدير والمالك المستفيد، ومكان تشغيل النشاط، ونوع العملاء والمنتجات ومصدر الأموال. شهادة بريطانية وعنوان مسجل لا يختصران هذه المراجعة. قدّم عنوان إقامتك الجزائري الحقيقي، وبيّن مسار الخدمة أو البضاعة، ولا تستخدم بيانات توحي بإقامة بريطانية غير موجودة. راجع [الباقات الحالية](/packages) لمعرفة خدمة الحساب المشمولة، وأكّد معنا قبل الدفع اسم المزود ونطاق المساعدة وأهلية حالتك بوصفك مقيماً في الجزائر. لا نفترض قبول إقامتك أو نشاطك لدى مزود بعينه، ولا نضمن فتح حساب. يقرر المزود الأهلية والموافقة والخدمات المتاحة، وقد يطلب مستندات إضافية أو يرفض الطلب. وقبول حساب أعمال لا يعني قبول بوابة دفع؛ لكل مزود مراجعة مستقلة — راجع [مسار Stripe](/stripe-path). من الجزائر العاصمة أو وهران كثيراً ما يتعثّر الملف إذا اختلف وصف النشاط عن Companies House أو قُدّم Stripe قبل حساب الأعمال. تحقّق أيضاً من وسيلة التحويل إلى الجزائر ومستنداتها قبل الالتزام بمواعيد دفع لعملائك. راجع [الحسابات البنكية](/uk-banking).",
      },
      {
        title: "الضرائب والصرف: راجع الجانبين قبل أول تحويل",
        body: "بريطانيا: تنشأ عن الشركة التزامات حسابات وسجلات وإقرار تأكيد بيانات وإقرار ضريبي بحسب المتطلبات المطبقة. وتعدّ الشركة المؤسسة في بريطانيا عموماً مقيمة ضريبياً فيها، مع استثناءات. لا يعني أن عملاءك خارج بريطانيا أن كل الأرباح معفاة، ولا يعفيك إسناد المحاسبة إلى مختص من مسؤوليات المدير. الجزائر: راجع إقامتك الضريبية، والعمل الذي تؤديه من الجزائر، وأي راتب أو توزيعات تتلقاها. اطلب من مستشار جزائري تحديد الدخل الواجب التصريح به، بما فيه الدخل من الخارج، والتصنيف الضريبي والإعفاءات المحتملة في حالتك. وناقش أيضاً ما إذا كانت إدارة الشركة أو ممارسة نشاطها من الجزائر تنشئ التزامات على الشركة نفسها؛ لا تفترض أن شهادة التأسيس البريطانية تحسم ذلك. وتوجد [اتفاقية ضريبية بين الجزائر وبريطانيا](https://www.gov.uk/government/publications/algeria-tax-treaties)، لكنها ليست إعفاءً تلقائياً ولا تلغي واجب التحقق من الالتزامات. الصرف والتجارة الخارجية: عدّل [تنظيم بنك الجزائر المنشور في الجريدة الرسمية سنة 2026](https://www.joradp.dz/FTP/jo-francais/2026/F2026058.pdf) أحكام إعادة إيرادات التصدير إلى الجزائر. اسأل مصرفك ومستشارك عن القواعد المنطبقة على هيكلك، والتوطين المصرفي حيث يلزم، وتمويل مساهمتك في الشركة الأجنبية. لا تفترض أن الاحتفاظ بالإيرادات في حساب أجنبي مباح بلا شروط، أو أن تحويل الأموال الشخصية يعامل كتحصيل صادرات.",
      },
      {
        title: "مثال افتراضي لاتخاذ القرار",
        body: "مؤسس في وهران يطور مواقع لمتاجر فرنسية ويريد توقيع عقود باسم UK Ltd. قبل التأسيس، يحدد من سيقدم الخدمة تعاقدياً، ويراجع وضعه المحلي وتحويلاته مع محاسب ومصرف جزائريين، ويفحص أهلية مزود الحساب. ثم يفصل فواتير الشركة ومصروفاتها عن أمواله الشخصية. هذا مثال توضيحي، وليس حالة عميل أو وعداً بنتيجة.",
      },
      {
        title: "ناقش مشروعك قبل الدفع",
        body: "أخبرنا بنشاطك، وبلد إقامتك، وأسواق عملائك، ومسار الأموال المتوقع؛ نوضح خطوات الخدمة والمستندات وحدود المساعدة. ابدأ من [الرئيسية](/) ثم راجع [الباقات الحالية](/packages)، و[خطوات التسجيل](/uk-company-formation) عند الحاجة. واتساب: +44 7418 316616 — [تواصل مع Eteform](https://wa.me/447418316616).",
      },
    ],
    sectionsEn: [
      {
        title: "Which Algeria-based business are you building?",
        body: "Digital services for overseas clients: Software development, design and campaign management may benefit from an identifiable contracting entity. Establish who signs, who performs the work in Algeria and who earns the revenue. Incorporation alone does not settle your local professional or tax position. E-commerce: Distinguish goods shipped from another country from products exported from Algeria. The latter involve physical goods and trade documentation. [Algerian Customs](https://www.douane.gov.dz/spip.php?article69&lang=fr) requires imported and exported goods to be declared; a UK company cannot replace that process. Serving Algerian customers: Collecting payment through a UK Ltd does not remove applicable local registration or licensing requirements. Check your activity classification with CNRC and sector-specific requirements with the competent authority. [ANAE’s activity list](https://activities.anae.dz/activities/021100/) includes e-commerce website development; listing an e-commerce-related service does not automatically make every online shop eligible for auto-entrepreneur status.",
      },
      {
        title: "Incorporation is neither immigration nor Algerian registration",
        body: "[UK rules](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries) allow directors to live abroad. Your company needs an appropriate UK registered office in its registration jurisdiction and an email address you monitor. That office is not evidence of your personal UK residence or an operating business premises. Shares or a directorship grant no UK visa, residence or right to work. Companies House does not issue Algerian import or professional licences. If your main objective is local trading, establish the necessary Algerian structure before deciding whether an additional UK entity serves a real commercial purpose.",
      },
      {
        title: "Prepare consistent Arabic, French and Latin-script documents",
        body: "Prepare valid passports for the relevant individuals and residential-address evidence, such as a statement or utility bill if accepted. Requirements depend on each person’s role and verification route; these examples are not an acceptance checklist. Account providers may request further business and source-of-funds evidence. Use the Latin-script spelling in your passport, not a fresh transliteration. Flag different name spellings or ordering across Arabic and French documents before filing. Never edit a document image to make names match; supporting evidence may be necessary. Include your commune, wilaya and postcode where applicable. Retain the original address alongside its English rendering. Never substitute the UK office for your Algerian home address. Translation and certification depend on the recipient: do not commission them for every document in advance. Agree share ownership and actual management responsibilities. Prepare an accurate activity description and supporting website or professional profile; decide who handles official correspondence and accounting. Consistency helps later applications but does not guarantee financial-provider acceptance.",
      },
      {
        title: "Identity verification: match the route to your documents",
        body: "[Companies House](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house) requires directors and people with significant control to verify their identities. An authorised corporate service provider, or ACSP, can verify someone in any country. A small shareholding alone does not give every shareholder the same requirements as a director. Eteform supports the ACSP verification route for all nationalities, including passports without an electronic chip, subject to document checks and verification requirements. Approval is not guaranteed; additional evidence may be needed. See our [identity verification service](/identity-verification) for the scope of support. Successful verification produces a Companies House personal code, which must be linked to the required roles. Keep it secure.",
      },
      {
        title: "Algeria’s apostille position has changed",
        body: "[HCCH confirms](https://www.hcch.net/en/news-archive/details/?varevent=1159) that the Apostille Convention entered into force for Algeria on 9 July 2026. Its [objection record](https://www.hcch.net/en/instruments/conventions/status-table/notifications/?csid=1555&disp=type) lists no UK objection. Older guidance saying Algeria is outside the Convention is outdated. For covered public documents between these countries, an apostille replaces consular legalisation. Translation and document-format requirements can still apply. Before ordering authentication of a UK company certificate for Algeria, ask the recipient what it needs and consult the [UK legalisation service](https://www.gov.uk/get-document-legalised). For an Algerian public document intended for the UK, obtain the apostille from the [Algerian authority responsible for that document type](https://www.hcch.net/en/states/authorities/details3/?aid=1238), not the UK service, which does not legalise documents issued outside the UK. An apostille authenticates a signature or seal, not the contents of the document or eligibility for an account or licence.",
      },
      {
        title: "Banking and payments: check eligibility before relying on them",
        body: "Providers may assess directors’ and beneficial owners’ residence, operating location, customers, products and funds. A UK certificate and registered address do not bypass those checks. Give your real Algerian residential address and explain the service or goods flow honestly. Check the [current packages](/packages) for the account service included, and confirm the provider, scope of assistance and eligibility of your Algeria-resident case with us before paying. We do not assume that a particular provider accepts your residence or activity, and we do not guarantee account opening. The provider decides eligibility, approval and available services and may request more documents or decline. Account approval does not secure payment-gateway approval: providers assess applications separately — see the [Stripe path](/stripe-path). From Algiers or Oran, files often stall when the activity description does not match Companies House or when Stripe is applied for before a business account exists. Check transfers to Algeria and supporting-document requirements before promising payment arrangements to customers. See also [UK banking](/uk-banking).",
      },
      {
        title: "Tax and exchange controls: review both sides first",
        body: "UK: Keep records and address accounts, confirmation statements and tax-return requirements. UK incorporation generally creates UK tax residence, subject to exceptions. Overseas customers do not automatically make profits tax-free. Appointing an accountant does not remove directors’ responsibilities. Algeria: Review your tax domicile, work performed locally, salary and dividends. Ask an Algerian adviser to establish which income must be reported, including income from abroad, and the tax classification and any relief available in your circumstances. Also discuss whether managing or operating the company from Algeria creates obligations for the company itself; a UK certificate does not settle that question. The [UK–Algeria tax treaty](https://www.gov.uk/government/publications/algeria-tax-treaties) exists, but is not an automatic exemption or permission to ignore filing obligations. Exchange controls and trade: A [2026 Bank of Algeria regulation in the Official Gazette](https://www.joradp.dz/FTP/jo-francais/2026/F2026058.pdf) amended export-proceeds repatriation rules. Ask your Algerian bank and adviser about your structure, bank domiciliation where required and funding an overseas shareholding. Do not assume unrestricted offshore retention or that personal transfers and export receipts receive identical treatment.",
      },
      {
        title: "A hypothetical decision—not a client story",
        body: "An Oran founder building websites for French shops wants UK Ltd contracts. Before incorporating, they identify the contractual supplier, review local status and transfers with an Algerian accountant and bank, and check account-provider eligibility. They then separate company invoices and expenses from personal funds. This illustrates a process, not a promised outcome.",
      },
      {
        title: "Discuss your business before paying",
        body: "Tell us your activity, residence, customer markets and expected money flow. We explain the service steps, documents and limits of assistance. Start on the [homepage](/), then check [current packages](/packages); filing steps are on [Companies House registration](/uk-company-formation). WhatsApp: +44 7418 316616 — [Contact Eteform](https://wa.me/447418316616).",
      },
    ],
    faqsAr: [
      {
        id: "algeria-copy-faq-1",
        question: "هل بطاقة المقاول الذاتي الجزائرية تغني عن UK Ltd؟",
        answer: "هما مساران مختلفان، وليسا بديلين متطابقين. قد يكون التسجيل المحلي كافياً إذا كان نشاطك من الأنشطة المؤهلة واستوفيت شروطه؛ فإدراج تطوير مواقع التجارة الإلكترونية في قائمة الوكالة لا يعني أهلية كل متجر لبيع السلع. قارن حاجتك إلى العقود الدولية والتكاليف والتزامات كل مسار قبل إضافة شركة بريطانية، ولا تعتبرها بديلاً عن التسجيل المحلي المطلوب.",
      },
      {
        id: "algeria-copy-faq-2",
        question: "فاتورتي بالفرنسية واسمي في الجواز مختلف قليلاً؛ هل تُرفض؟",
        answer: "ليس القبول أو الرفض تلقائياً. استخدم تهجئة الجواز بالحروف اللاتينية وأوضح اختلاف الاسم أو ترتيبه قبل التقديم، دون تعديل صورة الفاتورة. تحدد جهة التحقق ما إذا كانت تحتاج تفسيراً موثقاً أو ترجمة أو مستنداً إضافياً؛ ووجود الوثيقة بالفرنسية وحده لا يحدد النتيجة.",
      },
      {
        id: "algeria-copy-faq-3",
        question: "هل يلزم تصديق قنصلي دائماً لشهادة الشركة البريطانية في الجزائر؟",
        answer: "لا؛ بالنسبة إلى الوثائق العامة المشمولة باتفاقية الأبوستيل السارية بين بريطانيا والجزائر، يحل الأبوستيل محل سلسلة التصديقات القنصلية. تُراجع خدمة التصديق البريطانية لشهادة بريطانية مؤهلة، أما الوثيقة العامة الجزائرية المتجهة لبريطانيا فتراجع لها الجهة الجزائرية المختصة. تأكد أولاً من النسخة والترجمة المطلوبتين لدى المستلم؛ ولا تفترض أن كل وثيقة تحتاج أبوستيل أصلاً.",
      },
      {
        id: "algeria-copy-faq-4",
        question: "هل يمكنني استخدام عنوان بريطانيا باعتباره عنوان إقامتي؟",
        answer: "لا تستخدم المكتب المسجل بوصفه عنوان سكنك إذا كنت لا تعيش فيه. اذكر عنوان إقامتك الجزائري الحقيقي وقدّم إثباتاً تقبله الجهة المعنية. عنوان الشركة يخدم أغراض التسجيل والمراسلات، ولا يثبت إقامة المؤسس أو وجود مقر تشغيلي تقبله جهة مالية.",
      },
      {
        id: "algeria-copy-faq-5",
        question: "هل UK Ltd تسمح لي بتصدير منتجات جزائرية دون إجراءات محلية؟",
        answer: "لا؛ تأسيس الشركة لا يلغي التصريح الجمركي أو المتطلبات التجارية والتراخيص المنطبقة على السلع والمصدّر. قبل الشحن، حدّد من هو المصدّر ومن يصدر الفاتورة، وراجع مستندات العملية ومسار تحصيلها مع المصرف والمختصين. تشمل المراجعة قواعد الصرف وإعادة إيرادات التصدير؛ الحساب الأجنبي ليس تصريحاً بالاحتفاظ بها بلا شروط.",
      },
      {
        id: "algeria-copy-faq-6",
        question: "هل تساعدونني في طلب حساب أعمال وأنا مقيم في الجزائر؟",
        answer: "نوضح المستندات ونطاق المساعدة المتفق عليه بعد مراجعة نشاطك وإقامتك ومتطلبات المزود. أكّد معنا قبل الدفع المزود المتاح لحالتك والخدمة المشمولة في الباقة؛ لا يعني امتلاك UK Ltd أن المقيم في الجزائر مؤهل تلقائياً. القرار للمزود، ولا نضمن حساباً أو بوابة دفع أو وسيلة تحويل إلى الجزائر بعينها.",
      },
    ],
    faqsEn: [
      {
        id: "algeria-copy-faq-1",
        question: "Does an Algerian auto-entrepreneur card replace a UK Ltd?",
        answer: "These are different structures, not interchangeable registrations. Local registration may be sufficient if your activity is eligible and you meet the conditions; ANAE listing e-commerce website development does not make every goods retailer eligible. Compare your international contracting needs, costs and obligations before adding a UK company, and do not treat it as a substitute for required Algerian registration.",
      },
      {
        id: "algeria-copy-faq-2",
        question: "My French-language bill spells my name differently. Will it be rejected?",
        answer: "Neither acceptance nor rejection is automatic. Use the Latin-script spelling in your passport and flag differences in spelling or name order before applying, without editing the bill image. The verifier decides whether documented clarification, translation or additional evidence is needed; the document being in French does not by itself determine the outcome.",
      },
      {
        id: "algeria-copy-faq-3",
        question: "Must a UK company certificate always receive consular legalisation for Algeria?",
        answer: "No. For public documents covered by the Convention in force between the UK and Algeria, an apostille replaces the consular legalisation chain. Consult the UK legalisation service for an eligible UK certificate; for an Algerian public document intended for the UK, consult the competent Algerian authority. First confirm the recipient’s copy and translation requirements, and whether an apostille is needed at all.",
      },
      {
        id: "algeria-copy-faq-4",
        question: "Can I use the UK office as my residential address?",
        answer: "Do not describe the registered office as your home if you do not live there. Give your actual Algerian residential address and evidence acceptable to the recipient. The company address serves registration and correspondence purposes; it does not establish your residence or operating premises acceptable to a financial provider.",
      },
      {
        id: "algeria-copy-faq-5",
        question: "Can a UK Ltd export Algerian products without local procedures?",
        answer: "No. Incorporation does not remove customs declarations, trade requirements or licences applicable to the goods and exporter. Before shipping, identify the exporter and invoicing party, then review the documents and collection arrangements with your bank and advisers. That review includes exchange controls and export-proceeds repatriation; an overseas account is not permission to retain receipts without conditions.",
      },
      {
        id: "algeria-copy-faq-6",
        question: "Can you help me apply for a business account while I live in Algeria?",
        answer: "We explain the documents and agreed scope of assistance after reviewing your activity, residence and the provider’s requirements. Before paying, confirm the provider available for your circumstances and the service included in the package; having a UK Ltd does not automatically make an Algeria-resident founder eligible. The provider makes the decision, and no account, payment gateway or particular transfer route to Algeria is guaranteed.",
      },
    ],
  },
  india: {
    h1Ar: "شركة UK Ltd من الهند: رتّب الملكية والعقود قبل التسجيل",
    h1En: "Form a UK company from India: plan ownership and contracts first",
    metaAr:
      "دليل تأسيس UK Ltd للمقيم في الهند: عقود البرمجيات والاستشارات، تحقق الهوية، PAN وAadhaar، الاستثمار الخارجي وFEMA والضرائب والأبوستيل دون وعود حسابات.",
    metaEn:
      "Considering a UK Ltd from India? Understand software contracts, identity checks, PAN and Aadhaar, ODI, FEMA, tax and apostilles, without account approval promises.",
    leadAr:
      "إذا كنت تطوّر منتج SaaS في بنغالورو، أو تدير فريق برمجيات في حيدر آباد، أو تقدم استشارات من مومباي لعملاء أجانب، فقد تدرس شركة بريطانية محدودة بالأسهم لتنظيم التعاملات الدولية. لكن شهادة التأسيس ليست خطة تشغيل متكاملة: من يملك الأسهم؟ ومن يقدم الخدمة فعليًا؟ وأي كيان يوقّع العقد ويستحق المقابل؟ تساعدك Eteform في إجراءات تأسيس UK Ltd وملف تحقق الهوية. ابدأ العرض التجاري من [الرئيسية](/)، ثم قارن [الباقات](/packages). ونفصل بين هذا العمل وبين مراجعة الاستثمار الخارجي والضرائب والتسجيلات الهندية، وبين قرار أي مزود حسابات. الأفضل حسم هذه المسائل قبل نقل العقود أو تمويل الأسهم، لا بعد إصدار أول فاتورة باسم الشركة الجديدة.",
    leadEn:
      "Building SaaS in Bengaluru or consulting from Mumbai? Consider whether a UK company limited by shares suits your international contracts: who owns it, delivers the work and earns the payment? Eteform helps with incorporation and identity verification. Start on the [homepage](/), then compare [packages](/packages). Review Indian investment, tax and registration requirements—and independent account approval—before transferring contracts or funding shares.",
    sectionsAr: [
      {
        title: "حدّد الحاجة التجارية أولًا",
        body: "قد يكون الهدف تنظيم حصص مؤسسي منتج برمجي، أو إنشاء كيان متعاقد مستقل لخدمات تطوير وصيانة، أو بناء علاقة تجارية مع عميل يحتاج عقدًا مع شركة. قارن ذلك باستمرار التصدير من نشاطك الهندي القائم؛ وجود عميل خارج الهند لا يجعل الشركة البريطانية ضرورة لكل مستقل أو فريق. راجع العقود الحالية وملكية الشفرة والعلامة والبيانات، وحدّد من يتحمل التزامات الدعم والاسترداد والسرية. لا تغيّر اسم مُصدر الفاتورة وحده وتفترض انتقال العقد أو الملكية الفكرية تلقائيًا. وإذا عمل كيان هندي للشركة البريطانية، فوثّق نطاق الخدمة والمقابل والمسؤوليات بينهما، واطلب مراجعة المعاملة محليًا.",
      },
      {
        title: "اختر هيكل الملكية، لا مجرد اسم الشركة",
        body: "ثمة فرق بين أن يملك مؤسس مقيم في الهند الأسهم مباشرة، وأن تمتلكها شركة هندية، وأن تكون الشركة البريطانية شركة أم لكيان هندي. الشركة التابعة كيان مستقل عن فرع الشركة نفسها؛ ويتغيّر ملف الاستثمار والتعاقد والمحاسبة بحسب المسار. لا نوصي بهيكل أم وتابعة للجميع. افحص القيود المرتبطة بالمستثمر الفرد، ووجود شركات تابعة لاحقة، وأي استثمار يعود إلى الهند، قبل اعتماد مخطط الملكية. توضح [تعليمات بنك الاحتياطي الهندي للاستثمار الخارجي](https://www.rbi.org.in/SCRIPTS/BS_ViewMasDirections.aspx?id=12710) أن القواعد تفرّق بين الفرد المقيم والكيان الهندي، وتتضمن شروطًا للهياكل والاستثمارات. تأسيس UK Ltd وحده ليس موافقة هندية على الهيكل.",
      },
      {
        title: "ما الذي تمنحه الشركة البريطانية وما الذي لا تمنحه؟",
        body: "لا تشترط [القواعد البريطانية](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries) إقامة المدير في المملكة المتحدة. وتحتاج الشركة إلى مدير واحد على الأقل، ومساهم واحد على الأقل للشركة المحدودة بالأسهم، وتحديد الأشخاص ذوي السيطرة الجوهرية. كما يلزم [عنوان مسجل مناسب](https://www.gov.uk/limited-company-formation/company-address) في الجزء البريطاني الذي سُجلت فيه، وبريد إلكتروني تتم متابعته. لكن الشركة لا تمنح تأشيرة أو إقامة أو حق عمل في بريطانيا، ولا تُعد تسجيل شركة هندية أو رخصة محلية. إذا استمر العمل أو التوظيف أو تقديم خدمات منظّمة في الهند، فراجع متطلبات وزارة شؤون الشركات MCA والتسجيلات الضريبية وGST والتراخيص بحسب النشاط. العنوان البريطاني المسجل لا يغيّر مكان سكنك أو موقع تنفيذ العمل.",
      },
      {
        title: "الجواز الهندي وPAN وAadhaar: ملف متسق لا قائمة قبول تلقائي",
        body: "جهّز وصفًا للمستندات المتاحة قبل إرسال صورها، ثم استكملها عبر قناة التحقق المخصصة. اكتب الاسم بالحروف اللاتينية كما في الجواز. إذا كانت PAN أو Aadhaar أو أوراق البنك تستخدم أحرفًا أولى بدل الاسم الكامل، أو ترتيبًا مختلفًا، أو عنوانًا قديمًا، فأوضح ذلك ولا تعدّل صور المستندات. قد تلزم أدلة تربط البيانات أو تثبت تغيير الاسم، وقد تُطلب ترجمة بحسب لغة الوثيقة والجهة المستلمة. وجود PAN أو Aadhaar لا يعني قبولهما تلقائيًا كوثيقتَي هوية أو عنوان لدى ACSP. لا نَعِد بقبول أي منهما بدل الجواز؛ يراجع المختص نوع الوثيقة ومسارها وفق القائمة الرسمية، لا مجرد استخدامها الشائع داخل الهند.",
        bullets: [
          "جواز سفر ساري ونسخة واضحة من صفحة البيانات.",
          "الاسم الكامل والأسماء السابقة وتاريخ الميلاد والبريد الإلكتروني.",
          "عنوان السكن الفعلي وسجل العناوين خلال الاثني عشر شهرًا السابقة.",
          "مستندات داعمة يحددها مسار التحقق، مثل كشف حساب بنكي أو فاتورة مرافق للعنوان الحالي.",
          "بيانات المديرين والمساهمين وحقوق التصويت والسيطرة والنشاط المقصود.",
        ],
      },
      {
        title: "تحقق المديرين والأشخاص ذوي السيطرة الجوهرية",
        body: "تفرض [Companies House](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house) تحقق الهوية على المديرين والأشخاص ذوي السيطرة الجوهرية PSC. ويجب ربط الهوية المتحقَّق منها بكل دور ذي صلة؛ فتحقق المدير لا يغني عن ربط منفصل لدور السيطرة الجوهرية حيث ينطبق. ليس كل مساهم شخصًا ذا سيطرة تلقائيًا؛ تُراجع حصصه وحقوقه ووضعه الفعلي. تتيح Eteform خدمة التحقق عبر ACSP لجميع الجنسيات، بما فيها الجوازات المقروءة آليًا غير المزودة بشريحة، مع خضوع الملف للفحوص دون ضمان الموافقة. توضح [المعايير الرسمية](https://www.gov.uk/guidance/how-to-meet-companies-house-identity-verification-standard) أن الفحص البشري يتطلب وثيقتين من المجموعات المسموح بها: وثيقتين مصورتين من المجموعة A، أو واحدة منها وأخرى من المجموعة B. تشمل الأمثلة الجواز وكشف الحساب أو فاتورة المرافق وفق الشروط، وتُفحص أصالة الأدلة ومطابقة الوجه والهوية. يُصدر الرمز الشخصي بعد نجاح التحقق؛ احتفظ به بأمان.",
      },
      {
        title: "امتلاك الأسهم وتمويلها: راجع ODI قبل التنفيذ",
        body: "تتضمن قواعد الاستثمار الخارجي الهندية ODI الاكتتاب في رأس مال كيان أجنبي غير مدرج أو اقتناء أسهمه؛ فلا تفترض أن حصة تأسيس صغيرة تقع خارجها. اطلب من بنكك بصفته وسيطًا معتمدًا AD تحديد صفة إقامتك لأغراض FEMA، والمسار المسموح لمستثمرك ونشاطك، والمستندات والإفصاحات المطلوبة قبل الاكتتاب والتحويل. تتناول تعليمات RBI نموذج Form FC ورقم الاستثمار UIN والأدلة والتقارير المستمرة عبر البنك المعتمد. وجود مسار تلقائي لا يلغي الشروط أو الإبلاغ، وصدور UIN لا يمثل موافقة RBI على الاستثمار. كما أن وصف مبلغ بأنه «رسوم تأسيس» لا يحسم وحده معاملة شراء الأسهم أو تمويل الشركة. افصل بين أتعاب الخدمة ورأس المال وأي تمويل آخر في مستنداتك.",
      },
      {
        title: "تصدير البرمجيات والخدمات وGST",
        body: "إذا كان العمل يُصدَّر من الهند، فراجع عقودك وفواتيرك وإثباتات التحصيل والتزامات تحقيق حصيلة التصدير وإعادتها والإبلاغ عنها مع بنك AD. تتناول [لوائح RBI السارية للتصدير والاستيراد](https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13277) الخدمات والبرمجيات وتفاصيل الإقرار والمتابعة؛ لذلك لا تعتمد على إرشادات قديمة أو تفترض أن التحصيل عبر كيان بريطاني يلغي التزامات المصدر الهندي. ولأغراض GST، لا يكفي أن يكون العميل أجنبيًا أو أن تكون الفاتورة بعملة أجنبية. تتصل المعاملة بموقع المورد والمتلقي ومكان التوريد وشروط الدفع وطبيعة العلاقة بين المنشآت. يفرّق [تعميم CBIC](https://cbic-gst.gov.in/pdf/Circular-No-161-14-2021-GST.pdf) بين فرعين للشخص نفسه وشركتين مؤسستين مستقلتين، مع بقاء شروط تصدير الخدمات الأخرى. دع مستشارك يحدد التسجيل والمعاملة المناسبة؛ لا نفترض إعفاءً أو أهلية لمجرد وجود UK Ltd.",
      },
      {
        title: "الضرائب والإدارة الفعلية والتقارير البريطانية",
        body: "تحتاج الشركة البريطانية إلى سجلات وحسابات سنوية وتحديث البيانات و[إقرار التأكيد](https://www.gov.uk/running-a-limited-company/confirmation-statement). وإذا أرسلت HMRC إشعار تقديم [إقرار ضريبة الشركات](https://www.gov.uk/company-tax-returns)، فيلزم تقديمه حتى مع الخسارة أو عدم استحقاق ضريبة. راجع أيضًا التزامات VAT والرواتب حيث تنطبق، وحدّد المسؤول عن كل إجراء؛ الاستعانة بمحاسب لا تلغي مسؤولية المدير. تُعد الشركة المؤسسة بريطانيًا عمومًا مقيمة ضريبيًا في بريطانيا، مع الاستثناءات وقواعد الاتفاقيات. وفي الهند، يستدعي مكان اتخاذ القرارات الإدارية والتجارية الجوهرية مراجعة [«مكان الإدارة الفعلية» POEM](https://www.incometaxindia.gov.in/domestic-company)؛ ليس مجرد عنوان بريطاني أو اجتماع شكلي دليلًا كافيًا لحسم الوضع. وفي المقابل، لا تُحسم الإقامة الهندية بمجرد إقامة مدير هناك؛ التطبيق مرتبط بالوقائع والشروط والاستثناءات. وبشكل مستقل، قد يثير عمل أشخاص في الهند لصالح الشركة البريطانية أو إبرامهم العقود من هناك مسألة «المنشأة الدائمة» (PE) في الهند؛ فالهيكل البريطاني ليس وسيلة لتجنب تحليل الإقامة الضريبية الهندية أو المنشأة الدائمة. راجع أيضًا إقامتك الشخصية ورواتبك وتوزيعاتك والأصول الأجنبية والإفصاحات المناسبة. توجد [اتفاقية ضريبية بين الهند وبريطانيا معدّلة بالأداة متعددة الأطراف](https://www.gov.uk/government/publications/india-tax-treaties)، لكنها لا تمنح إعفاءً تلقائيًا من الضريبة أو الإقرار. هذه معلومات عامة وليست استشارة قانونية أو ضريبية أو صرفية شخصية.",
      },
      {
        title: "الأبوستيل: المستند البريطاني ليس مستندًا هنديًا",
        body: "دخلت اتفاقية الأبوستيل حيز النفاذ للهند في 14 يوليو 2005 وفق [جدول حالة HCCH](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41)، ولا يرد اعتراض للمملكة المتحدة في [سجل اعتراضات الانضمام المنشور](https://www.hcch.net/en/instruments/conventions/status-table/notifications/?csid=929&disp=type). للمستندات العامة المشمولة بين البلدين، يكون الأبوستيل بديلًا عن سلسلة التصديق القنصلي. إذا طلبت جهة هندية شهادة شركة بريطانية مصدّقة، فتحقق من الصيغة المطلوبة ثم استخدم [مسار التصديق البريطاني](https://www.gov.uk/get-document-legalised)؛ قد يلزم توثيق نسخة أو توقيع أولًا. أما المستند الصادر من الهند فيتبع الإجراءات الهندية، و[وزارة الشؤون الخارجية الهندية هي الجهة المختصة وفق HCCH](https://www.hcch.net/en/states/authorities/details3/?aid=643). الأبوستيل لا يثبت صحة المحتوى ولا يحل محل الترجمة أو يضمن قبول الوثيقة لكل غرض، وليس مطلوبًا لكل ملف.",
      },
      {
        title: "WorldFirst: مساعدة في الطلب فقط",
        body: "نساعد في تجهيز وتقديم طلب WorldFirst ضمن نطاق الخدمة المتفق عليه. لا نضمن فتح حساب، أو بوابة دفع، أو عملة، أو مسار تحويل وتسوية إلى الهند. يراجع المزود الإقامة والملكية والنشاط والمستندات ويقرر بصورة مستقلة. لبوابات الدفع بعد الحساب راجع [مسار Stripe](/stripe-path). من بنغالورو أو مومباي أو حيدر آباد كثيراً ما يتعثّر الملف إذا اختلف وصف النشاط عن Companies House أو قُدّم Stripe قبل حساب الأعمال — لا نعد بموافقة. وتبقى ملاءمة الخدمة وفحوص الامتثال والعقوبات مرتبطة بأطراف المعاملة ونشاطها؛ لا تعني الجنسية وحدها الموافقة. راجع أيضاً [الحسابات البنكية](/uk-banking).",
      },
      {
        title: "مثال افتراضي: فريق SaaS في بيون",
        body: "هذا مثال توضيحي وليس شهادة عميل: يدرس فريق شركة بريطانية للتعاقد على اشتراكات برمجية، مع تنفيذ التطوير في الهند. يقارن ملكية المؤسسين المباشرة بملكية شركة هندية، ويراجع ODI وGST والإدارة الفعلية مع المستشار والبنك. ثم يوثّق حقوق المنتج وعقود التطوير ويستكمل الهوية، ويعامل طلب الحساب كقرار منفصل قبل التعهد بوسيلة تحصيل للعملاء.",
      },
      {
        title: "ابدأ بوصف نشاطك وهيكل الملكية المقترح",
        body: "أخبرنا ببلد الإقامة ومكان تنفيذ العمل والعملاء ومن سيملك الأسهم، دون إرسال وثائق حساسة في الاستفسار الأول. نوضح نطاق المساعدة وما يلزم مراجعته محليًا. ابدأ من [الرئيسية](/) ثم قارن [الباقات](/packages)، و[خطوات التسجيل](/uk-company-formation) عند الحاجة. واتساب: +44 7418 316616 — [تواصل مع Eteform](https://wa.me/447418316616).",
      },
    ],
    sectionsEn: [
      {
        title: "Start with a commercial reason",
        body: "Reasons include co-founder ownership, development contracts or a customer requiring a corporate supplier. Compare these with your existing Indian export business; overseas customers do not make incorporation necessary. Check existing contracts, code ownership, branding, data responsibilities, support and refunds. Changing the invoice issuer does not automatically transfer contracts or intellectual property. Where an Indian business supplies the UK company, document the work, responsibilities and payment terms and obtain local advice.",
      },
      {
        title: "Plan ownership before incorporation",
        body: "Founder ownership, Indian-company ownership and a UK parent with an Indian subsidiary are different arrangements. A separately incorporated subsidiary is not a branch. Before choosing a parent–subsidiary structure, review individual-investor restrictions, further subsidiaries and investment back into India. [RBI’s overseas investment directions](https://www.rbi.org.in/SCRIPTS/BS_ViewMasDirections.aspx?id=12710) distinguish resident individuals from Indian entities and address structural conditions. UK incorporation is not Indian approval of the structure.",
      },
      {
        title: "Incorporation and its limits",
        body: "[UK rules](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries) do not require directors to live in the UK. A company limited by shares needs at least one director and shareholder and must identify its people with significant control. It also needs an [appropriate registered office](https://www.gov.uk/limited-company-formation/company-address) in its UK jurisdiction of registration and a monitored email address. Ownership grants no UK visa, residence or right to work. It is not Indian company registration or a local licence. Work, staff or regulated services in India may require separate MCA, tax, GST or licensing reviews. A registered office does not relocate you or your work.",
      },
      {
        title: "Indian passports, PAN and Aadhaar: consistency before submission",
        body: "Describe available documents first; submit through the designated verification channel. Use the Latin-script name in your passport. Flag initials, different name ordering or old addresses on PAN, Aadhaar or banking records; never edit document images. Linking evidence, name-change documents or translation may be needed. PAN and Aadhaar are not automatically accepted as ACSP identity or address evidence. We do not promise either will replace a passport. The reviewer must assess the particular document against the official route, not its familiarity in India.",
        bullets: [
          "A valid passport and clear data-page copy.",
          "Full and former names, date of birth and email address.",
          "Your actual home address and the previous twelve months’ address history.",
          "Supporting evidence specified for your verification route, such as a bank statement or current-address utility bill.",
          "Directors, shareholders, voting and control rights, and the intended activity.",
        ],
      },
      {
        title: "Director and PSC identity verification",
        body: "[Companies House requires identity verification](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house) for directors and people with significant control (PSCs). The verified identity must be linked to each relevant role; verifying as a director does not replace a separate PSC linkage where that role applies. Not every shareholder is a PSC; rights and circumstances matter. Eteform offers ACSP verification for all nationalities, including machine-readable passports without chips, subject to checks and without guaranteed approval. Under the [official standard](https://www.gov.uk/guidance/how-to-meet-companies-house-identity-verification-standard), human document checking requires two permitted documents: two photographic documents from group A, or one from group A and one from group B. Examples include a passport with a bank statement or utility bill, subject to authenticity, identity and facial checks. Keep your personal code secure after successful verification.",
      },
      {
        title: "Share acquisition and funding: review ODI first",
        body: "Indian overseas direct investment rules include subscription for, or acquisition of, unlisted foreign equity. Do not assume a small incorporation shareholding falls outside them. Before subscribing, acquiring or remitting funds, ask your authorised dealer (AD) bank to assess FEMA residence, the permitted route and required evidence and reporting. RBI directions cover Form FC, a Unique Identification Number (UIN), investment evidence and ongoing reporting through the designated bank. An automatic route is not exemption from conditions, and a UIN is not RBI approval. Calling a payment an “incorporation fee” does not determine its investment treatment. Separate service fees, capital and other funding in your records.",
      },
      {
        title: "Software exports, receipts and GST",
        body: "Review Indian export contracts, invoices, receipts, realisation, repatriation and reporting with your AD bank. [RBI’s current export and import regulations](https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13277) address services, software and declarations. Do not rely on outdated instructions or assume collection through a UK company removes an Indian exporter’s obligations. A foreign customer or foreign-currency invoice alone does not settle GST. Supplier and recipient locations, place of supply, payment conditions and the relationship between establishments matter. [CBIC’s circular](https://cbic-gst.gov.in/pdf/Circular-No-161-14-2021-GST.pdf) distinguishes branches of the same person from separately incorporated companies; other export conditions still apply. Have an adviser determine registration and treatment rather than assume exemption or eligibility.",
      },
      {
        title: "UK filings and Indian effective management",
        body: "Plan for records, annual accounts, company updates and the [confirmation statement](https://www.gov.uk/running-a-limited-company/confirmation-statement). If HMRC issues a notice to deliver a [Company Tax Return](https://www.gov.uk/company-tax-returns), file even with a loss or no tax due. Review VAT and payroll where applicable. Appointing an accountant does not remove directors’ responsibilities. UK incorporation generally establishes UK tax residence, subject to exceptions and treaty rules. In India, substantive management and commercial decisions require a [place of effective management (POEM) review](https://www.incometaxindia.gov.in/domestic-company). A UK address or formal meeting does not settle the issue. Equally, one director living in India does not alone determine Indian residence; facts, conditions and exceptions matter. Separately, people working or concluding contracts in India for the UK company can raise permanent establishment questions in India; a UK structure is not a way to avoid Indian residence or PE analysis. Review personal residence, remuneration, dividends, foreign assets and disclosures too. A [UK–India tax treaty modified by the MLI](https://www.gov.uk/government/publications/india-tax-treaties) exists, but does not automatically eliminate tax or filing. This is not individual legal, tax or foreign-exchange advice.",
      },
      {
        title: "Apostilles: follow the document’s country of issue",
        body: "The Apostille Convention entered into force for India on 14 July 2005 according to the [HCCH status table](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41). The [published accession-objection record](https://www.hcch.net/en/instruments/conventions/status-table/notifications/?csid=929&disp=type) lists no United Kingdom objection. For covered public documents between the countries, an apostille replaces the usual consular legalisation chain. For a UK company certificate requested in India, confirm the format and use the [UK Legalisation Office route](https://www.gov.uk/get-document-legalised). Certification of a copy or signature may be needed first. Indian-issued documents follow the Indian process; [HCCH identifies India’s Ministry of External Affairs](https://www.hcch.net/en/states/authorities/details3/?aid=643) as competent authority. An apostille neither certifies content nor replaces translation or guarantees acceptance. Not every application needs one.",
      },
      {
        title: "WorldFirst: application assistance only",
        body: "We help prepare and submit a WorldFirst application within the agreed scope. This is no guarantee of an account, payment gateway, currency or settlement route to India. The provider independently assesses residence, ownership, activity and documents. For gateways after the account, see the [Stripe path](/stripe-path). From Bengaluru, Mumbai or Hyderabad, files often stall when the activity description does not match Companies House or when Stripe is applied for before a business account exists — we do not promise approval. Service suitability, compliance and sanctions checks depend on the parties and activity; nationality alone does not mean approval. See also [UK banking](/uk-banking).",
      },
      {
        title: "Hypothetical example: a Pune SaaS team",
        body: "This is not a customer testimonial. A team considers a UK company for subscription contracts while development stays in India. It compares personal and Indian-company ownership, reviews ODI, GST and effective management with its adviser and bank, documents product rights and development contracts, completes verification and treats account approval separately before promising customers a collection method.",
      },
      {
        title: "Discuss your business plan",
        body: "Describe your residence, work location, customers and shareholders without sensitive documents. We explain our scope and local-review needs. Start on the [homepage](/), then compare [packages](/packages); filing steps are on [Companies House registration](/uk-company-formation). WhatsApp: +44 7418 316616 — [Contact Eteform](https://wa.me/447418316616).",
      },
    ],
    faqsAr: [
      {
        id: "india-copy-faq-1",
        question: "هل UK Ltd أفضل دائمًا لمصدر برمجيات هندي؟",
        answer: "لا. وجود عملاء خارج الهند لا يجعل الشركة البريطانية ضرورة لكل مصدر. قارن الحاجة التجارية وخطة الملكية وتكاليف الامتثال الهندي باستمرار التصدير عبر هيكلك الهندي الحالي.",
      },
      {
        id: "india-copy-faq-2",
        question: "هل تكفي PAN وAadhaar بدل الجواز؟",
        answer: "لا نفترض ذلك. تفيد PAN وAadhaar في مطابقة الأسماء والعناوين الهندية، لكنهما ليستا مقبولتين تلقائيًا كوثيقتَي هوية أو عنوان لدى ACSP. استخدم اسم الجواز بالحروف اللاتينية، وعالج أي اختلاف قبل التقديم.",
      },
      {
        id: "india-copy-faq-3",
        question: "هل الجواز الهندي بلا شريحة يمنع التحقق؟",
        answer: "ليس بالضرورة. تشمل خدمة الهوية لدى Eteform مسار مراجعة مختصًا للجوازات المقروءة آليًا غير المزودة بشريحة، مع أدلة مساندة والفحوص المطلوبة. وغياب الشريحة لا يلغي فحص الأصالة والهوية ومقارنة الوجه، والدعم لا يضمن الموافقة.",
      },
      {
        id: "india-copy-faq-4",
        question: "هل أستطيع شراء أسهم الشركة ثم مراجعة البنك لاحقًا؟",
        answer: "لا تعتمد هذا الترتيب. قد تشمل قواعد الاستثمار الخارجي الهندي ODI الاكتتاب في رأس مال أجنبي غير مدرج أو اقتناء أسهمه؛ فاطلب من وسيطك المعتمد AD تقييم صفة الإقامة لأغراض FEMA والمسار المسموح والإبلاغ قبل الاكتتاب أو الاقتناء والتحويل.",
      },
      {
        id: "india-copy-faq-5",
        question: "هل أستطيع وضع شركة بريطانية أم فوق شركتي الهندية مباشرة؟",
        answer: "لا تفترض جواز ذلك. هيكل شركة أم بريطانية وشركة تابعة هندية يختلف عن الملكية الشخصية المباشرة، ويحتاج تغيير الملكية والاستثمار العائد إلى الهند والشركات التابعة اللاحقة إلى مراجعة هندية ومصرفية مستقلة قبل التنفيذ.",
      },
      {
        id: "india-copy-faq-6",
        question: "هل أحتاج أبوستيل بريطانيًا لوثيقة هندية؟",
        answer: "لا؛ مكتب التصديق البريطاني يصدّق المستندات البريطانية المؤهلة، ولا يصدّق الأوراق الصادرة من الهند. استخدم مسار وزارة الشؤون الخارجية الهندية للمستندات العامة الهندية، وأكد متطلبات المستلم للترجمة والصيغة.",
      },
    ],
    faqsEn: [
      {
        id: "india-copy-faq-1",
        question: "Is a UK Ltd always better for an Indian software exporter?",
        answer: "No. Overseas customers alone do not make a UK company necessary. Compare the commercial need, ownership plan and Indian compliance costs with continuing to export through your existing Indian structure.",
      },
      {
        id: "india-copy-faq-2",
        question: "Can PAN and Aadhaar replace my passport?",
        answer: "Do not assume so. PAN and Aadhaar are useful for reconciling Indian name and address records, but they are not automatically accepted as ACSP identity or address evidence. Use the Latin-script passport name and resolve mismatches before submission.",
      },
      {
        id: "india-copy-faq-3",
        question: "Does a chipless Indian passport prevent verification?",
        answer: "Not necessarily. Eteform’s identity service includes specialist review for machine-readable passports without chips, subject to supporting evidence and required checks. A missing chip does not remove authenticity, identity or face comparison, and support does not guarantee approval.",
      },
      {
        id: "india-copy-faq-4",
        question: "Can I acquire the shares and consult my bank afterwards?",
        answer: "Do not rely on that sequence. Overseas direct investment rules can cover subscription for or acquisition of unlisted foreign equity, so ask your authorised dealer to assess FEMA residence, the permitted route and reporting before subscription, acquisition and remittance.",
      },
      {
        id: "india-copy-faq-5",
        question: "Can I put a UK parent above my Indian company immediately?",
        answer: "Do not assume permission. A UK parent with an Indian subsidiary is a different arrangement from personal shareholding, and ownership changes, investment back into India and further subsidiaries need separate Indian and bank review before implementation.",
      },
      {
        id: "india-copy-faq-6",
        question: "Does an Indian document need a UK apostille?",
        answer: "No. The UK Legalisation Office apostilles eligible UK-issued documents; it cannot legalise Indian-issued papers. Use India’s Ministry of External Affairs process for Indian public documents and confirm the recipient’s translation and format requirements.",
      },
    ],
  },
  pakistan: {
    h1Ar: "شركة UK Ltd من باكستان: خطّط للعمل والأموال معًا",
    h1En: "Set up a UK company from Pakistan—with a plan for the money",
    metaAr: "دليل المؤسس المقيم في باكستان لتأسيس UK Ltd: الأسماء بين الأردو والإنجليزية، تحقق الهوية، الأبوستيل، وتمييز SECP وPSEB وFBR وSBP عن التسجيل البريطاني.",
    metaEn: "Explore a UK Ltd from Pakistan: Urdu/English naming, identity checks, apostilles, and separate SECP, PSEB, FBR and SBP roles versus UK registration.",
    leadAr: "إذا كنت تطوّر برمجيات من كراتشي أو لاهور، أو تقدّم خدمات تقنية عن بُعد من إسلام آباد، أو تدير وكالة رقمية أو متجرًا إلكترونيًا يخدم عملاء خارج باكستان، فقد تفكّر في شركة بريطانية لتنظيم العقود والفواتير. المسألة العملية هي ملاءمة هذا الكيان لطريقة العمل، وكيف يُموَّل وكيف تُقبض إيراداته داخل الإطار الباكستاني. تساعدك Eteform في إجراءات تأسيس UK Ltd والتحقق من الهوية وتجهيز ملف واضح. لكن التسجيل البريطاني ليس تسجيل شركة باكستانية لدى هيئة الأوراق المالية والبورصات الباكستانية (SECP)، ولا ترخيصًا محليًا، ولا قيدًا لدى مجلس تصدير البرمجيات الباكستاني (PSEB)، ولا رقمًا ضريبيًا لدى مصلحة الضرائب الاتحادية (FBR)، ولا وعدًا بحساب أو بوابة دفع. قبل الطلب، حدّد مكان إقامتك الفعلية، ومكان تنفيذ الخدمات، وأطراف التعاقد، ومسار الأموال بين باكستان والخارج.",
    leadEn: "Whether you build software in Karachi or Lahore, deliver remote IT services from Islamabad, or run a digital agency or ecommerce brand for overseas buyers, a UK company may help organise contracts and invoices. Ask whether the structure fits your work and how to fund and receive income lawfully inside Pakistan’s own framework. Eteform helps with UK Ltd formation, identity verification and a clear application. Incorporation is not SECP registration, a local licence, PSEB registration, an FBR tax number, or a banking promise. Start with where you live, where services are performed, who contracts, and how funds move abroad.",
    sectionsAr: [
      {
        title: "متى يكون هذا الخيار جديرًا بالدراسة؟",
        body: "قد يناسب الدراسة مستقلًا في تقنية المعلومات يبرم عقودًا مع عملاء أجانب، أو شركة برمجيات صغيرة تريد كيانًا تعاقديًا ظاهرًا في سجل عام، أو وكالة أو استوديو تصميم يعمل مع عملاء في أوروبا أو الخليج، أو مؤسس تجارة إلكترونية يحتاج فصلًا بين شخصه والنشاط الدولي. في كل حالة، ينبغي وجود حاجة تجارية فعلية، لا توقع أن اسم الشركة سيحل المدفوعات وحده. أما تجارة السلع فتحتاج أيضًا إلى التفكير في المخزون والشحن والجمارك والمرتجعات. وإذا نُفِّذ العمل داخل باكستان، أو كان لديك مكتب أو موظفون أو نشاط منظّم محليًا، فراجع التسجيل أو الترخيص المحلي وخطوات PSEB قبل تحويل العقود. العميل الأجنبي لا يغيّر قيد CNIC ولا ما يطلبه البنك المعتمد.",
      },
      {
        title: "شركة في بريطانيا لا تعني إقامة فيها ولا بديلًا عن SECP",
        body: "توضح [الحكومة البريطانية](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries) أن المدير لا يشترط أن يعيش في المملكة المتحدة. ويجب أن يكون للشركة [عنوان مسجل مناسب](https://www.gov.uk/limited-company-formation/company-address) داخل الجزء الذي سُجلت فيه من المملكة المتحدة، يمكن استلام مراسلاتها فيه. لا يحل هذا العنوان محل عنوان سكنك الباكستاني عند التحقق. يمكن ترتيب إجراءات التأسيس عن بُعد، لكن امتلاك الشركة لا يمنح تأشيرة أو إقامة أو حق عمل في بريطانيا. كذلك لا يحل محل تأسيس شركة باكستانية أو تسجيل فرع أو مكتب اتصال حيث يلزم ذلك بموجب قانون الشركات الباكستاني الذي تديره SECP، ولا محل أي ترخيص مهني أو قطاعي محلي. إن احتجت كيانًا يعمل داخل باكستان، فذلك مسار منفصل عن قيد Companies House.",
      },
      {
        title: "جهّز ملفًا متسقًا بين الأردو والإنجليزية",
        body: "جهّز البيانات التالية قبل شراء ترجمة أو تصديق لا يحتاجه مسار باكستان، ثم نحدد المستند المناسب: جواز سفر ساري، وصورة واضحة لصفحة البيانات دون اقتطاع أو تعديل. عنوان سكنك الحقيقي، ومستند داعم مثل كشف حساب أو فاتورة مرافق وفق متطلبات التحقق. الاسم الكامل، والأسماء السابقة إن وجدت، وتاريخ الميلاد، والبريد الإلكتروني، وسجل عناوين السكن خلال الاثني عشر شهرًا السابقة. بيانات المديرين والمساهمين وتوزيع الأسهم، وتحديد الأشخاص ذوي السيطرة الجوهرية، ووصف دقيق للنشاط والعملاء المتوقعين. انقل الاسم بالحروف اللاتينية كما في الجواز، لا بترجمة جديدة من الأردو ولا باجتهاد في التهجئة الإنجليزية. كثير من المؤسسين يواجهون اختلافًا بين ترتيب الاسم أو كتابته في CNIC أو NICOP أو الجواز أو كشف الحساب. وفق [مديرية الجوازات الباكستانية](https://dgip.gov.pk/passport/ordinary-passport.php)، تعديل بيانات الجواز يرتبط عادةً بتحديث الهوية أولًا؛ فاذكر أي اختلاف مبكرًا مع ما يوضحه، وأثبت العنوان نفسه دون اختراع صيغة إنجليزية مختلفة. قد تفيد CNIC أو NICOP محليًا أو كمستند مساند، لكنها ليست بديلًا تلقائيًا عن الجواز لدى كل جهة بريطانية أو مصرفية. لا ترسل صور الهوية في استفسار أولي؛ صف المستندات المتاحة أولًا.",
      },
      {
        title: "تحقق الهوية عبر ACSP والجواز غير المزود بشريحة",
        body: "يجب على المديرين والأشخاص ذوي السيطرة الجوهرية استيفاء [متطلبات تحقق الهوية لدى Companies House](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house)، مع ربط الهوية المتحقَّق منها بكل دور ذي صلة. المساهم لا يُسجَّل شخصًا ذا سيطرة لمجرد وجوده؛ الحقوق والوضع هما المعيار. وقد تطلب جهات الامتثال أوراق المساهمين أيضًا. مسار Eteform عبر وكيل ACSP مفتوح لكل الجنسيات، ومنها الجواز المقروء آليًا بلا شريحة، والقبول غير مضمون. تتيح [معايير Companies House](https://www.gov.uk/guidance/how-to-meet-companies-house-identity-verification-standard) فحصًا بشريًا عن بُعد أو حضوريًا على مسار أدلة محدد، وقد يشمل الجواز ومستندًا ثانيًا ومقارنة الوجه بالصورة. غياب الشريحة لا يغلق هذا المسار ولا يسقط الفحوص. بعد النجاح يصدر رمز شخصي يُحفظ سرًا ولا يُشارك إلا مع من يباشر الإجراء.",
      },
      {
        title: "الأبوستيل بين باكستان وبريطانيا: اعرف اتجاه المستند",
        body: "باكستان طرف في اتفاقية الأبوستيل، ودخلت الاتفاقية حيز النفاذ لها في 9 مارس 2023 وفق [HCCH](https://www.hcch.net/en/news-archive/details/?varevent=903). والمملكة المتحدة طرف أيضًا، ولا يظهر اعتراض بريطاني في [إخطارات انضمام باكستان المنشورة](https://www.hcch.net/en/instruments/conventions/status-table/notifications/?csid=1466&disp=type). لذلك فالمسار للمستندات العامة المشمولة بالاتفاقية بين البلدين هو الأبوستيل بدل سلسلة التصديق القنصلي المعتادة بين هذين الطرفين. توجد اعتراضات من دول أخرى غير المملكة المتحدة؛ راجع المسار مع المستلم إن كان في دولة معترضة. حين تطلب جهة داخل باكستان شهادة الشركة البريطانية مصدّقة، حدّد نوع الشهادة وصيغة النسخة أولًا، ثم اتبع [مكتب التصديقات البريطاني](https://www.gov.uk/get-document-legalised). بعض الشهادات تحتاج توثيق النسخة أو التوقيع قبل الأبوستيل. أما المستند العام الصادر من باكستان والمطلوب في بريطانيا، فجهة إصدار الأبوستيل الباكستانية المعيّنة لدى HCCH هي مكاتب وزارة الخارجية في إسلام آباد ومكاتب الارتباط في كراتشي ولاهور وكويتا وبيشاور وغوجرات وفق [قائمة السلطات المختصة](https://www.hcch.net/en/states/authorities/details3/?aid=1179). مستند باكستان العام يُصدَّر أبوستيله من مكاتب وزارة الخارجية تلك، لا من المكتب البريطاني. الجهة المستلمة تحدد الترجمة، وهل تريد الأصل أو نسخة معتمدة، والصيغة الورقية أو الإلكترونية. وهذا الأبوستيل لا يغني عن الترجمة ولا يلزم تلك الجهة بقبول الورقة. وكثير من ملفات التأسيس وطلبات الحساب لا تحتاج أبوستيلًا أصلًا.",
      },
      {
        title: "الحسابات والمدفوعات: تحقق من الأهلية قبل الاعتماد عليها",
        body: "قيد Companies House، وقبول حساب الأعمال، وقبول خدمة التحصيل ثلاثة قرارات مستقلة. قد يسأل المزود عن الإقامة في باكستان، والمالكين، والنشاط، ومصدر الأموال، والعنوان التشغيلي، والموقع والعقود. أهلية الشركة للتقديم لا تعني أن صاحبها أو نشاطه يستوفي شروط المنتج. نساعدك في تجهيز طلب WorldFirst وتقديمه ضمن الخدمة المتفق عليها. تراجع WorldFirst كل طلب وتقرر، ولا نضمن الموافقة ولا عملة أو مسار تحويل. لبوابات الدفع بعد الحساب راجع [مسار Stripe](/stripe-path). من لاهور أو كراتشي كثيراً ما يتعثّر الملف إذا اختلف وصف النشاط عن Companies House أو قُدّم Stripe قبل حساب الأعمال — لا نعد بموافقة. لا تعد العميل بوسيلة تحصيل قبل أن تعمل فعلًا. راجع أيضاً [الحسابات البنكية](/uk-banking).",
      },
      {
        title: "التزامات بريطانية ومسائل باكستانية منفصلة",
        body: "في بريطانيا تُحفظ سجلات الشركة وحساباتها السنوية وتحديثاتها و[إقرار التأكيد](https://www.gov.uk/running-a-limited-company/confirmation-statement). الاستعانة بمحاسب لا تنقل [مسؤولية المدير](https://www.gov.uk/running-a-limited-company). وإذا أرسلت HMRC إشعارًا بتقديم إقرار ضريبة الشركات، [يبقى التقديم واجبًا](https://www.gov.uk/company-tax-returns) حتى مع الخسارة أو عدم استحقاق ضريبة. تسجيل ضريبة القيمة المضافة والرواتب يتوقف على النشاط. الشركة المؤسسة في بريطانيا تُعد عمومًا مقيمة ضريبيًا فيها، مع [استثناءات وقواعد للإقامة المزدوجة](https://www.gov.uk/hmrc-internal-manuals/international-manual/intm120030). لا يعني وجود عملاء خارج بريطانيا انعدام الضريبة. في باكستان، اطلب مراجعة محاسبك أو مستشارك للأجور والتوزيعات وطريقة إدارة الشركة من باكستان، بدل افتراض الإعفاء أو أن ضريبة الشركة البريطانية تسوّي وضعك الشخصي. توضح [مصلحة الضرائب الاتحادية](https://www.fbr.gov.pk/categ/register-income-tax/51147/30846/71148) أن التسجيل الضريبي للأفراد يتم عبر بوابة Iris، وأن رقم الهوية الوطني المكوّن من ثلاثة عشر رقمًا يُستخدم رقمًا ضريبيًا للأفراد. توجد [اتفاقية ضريبية بين المملكة المتحدة وباكستان معدّلة بالأداة متعددة الأطراف](https://www.gov.uk/government/publications/pakistan-tax-treaties)، لكن أثرها يتحدد بالحالة وليس بمجرد التأسيس. أما مصدّرو البرمجيات والخدمات التقنية والمستقلون المقيمون في باكستان، فيعرض [بنك الدولة الباكستاني](https://www.sbp.org.pk/epd/2026/FECL6.htm) تعليمات منفصلة لمعالجة إيرادات التصدير وحسابات التصدير الخاصة بالعملة الأجنبية عبر الوسطاء المعتمدين، ويربط تعريف شركات تقنية المعلومات بتسجيل PSEB أو P@SHA حيث ينطبق. ويعرض [PSEB](https://techdestination.com/freelancer-registration/) مسار تسجيل للمستقلين بمستندات مثل الرقم الضريبي الشخصي وبطاقة الهوية وشهادة حساب بنكي. قبل تمويل الشركة البريطانية أو الاحتفاظ بأموال خارج باكستان أو تصنيف إيراداتك كصادرات خدمات، اسأل بنكك بصفته وسيطًا معتمدًا عن القواعد والموافقات الحالية على وضعك. لا تفترض أن القيد البريطاني يمنحك صفة غير المقيم في باكستان أو حرية تحويل غير مشروطة أو استثناءً من أطر التصدير المحلية. هذه معلومات عامة وليست استشارة ضريبية أو صرفية شخصية.",
      },
      {
        title: "مثال افتراضي: مطوّر من لاهور",
        body: "مثال توضيحي لا يصف عميلًا بعينه: مطوّر في لاهور متعاقد مع عملاء بريطانيين يدرس UK Ltd للعقود. قبل القيد يراجع مع محاسب والبنك المعتمد نشاطه داخل باكستان، وهل يلزم تسجيل PSEB أو خطوة ضريبية، وكيف تُموَّل الحصة. يطابق هجاء الجواز مع CNIC، ويتم التحقق، ثم يُقدَّم طلب الحساب وحده. لا تُصدر فاتورة باسم الشركة الجديدة على وعد بقبول الحساب، وتُحفظ العقود والسجلات منفصلة.",
      },
      {
        title: "ناقش خطتك قبل الطلب",
        body: "أخبرنا بنشاطك التقني، وبلد إقامتك، وهل يختلف اسم الجواز عن CNIC. نوضح ملف التأسيس وما يحتاج مراجعة لدى البنك المعتمد أو PSEB قبل المتابعة. ابدأ من [الرئيسية](/) ثم قارن [الباقات](/packages). واتساب: +44 7418 316616 — [تواصل مع Eteform](https://wa.me/447418316616).",
      },
    ],
    sectionsEn: [
      {
        title: "Start with the commercial purpose",
        body: "An IT freelancer with overseas contracts, a small software firm wanting a searchable contracting entity, a marketing or design agency serving Europe or the Gulf, or an ecommerce founder separating personal and international sales may consider a UK Ltd. A name alone will not fix payments. Goods businesses must also weigh inventory, shipping, customs and returns. If you work in Pakistan or have premises or staff there, check local registration, any PSEB step and your authorised dealer before moving contracts. An overseas customer does not change your CNIC record or those dealer rules.",
      },
      {
        title: "Incorporation is not immigration—or an SECP substitute",
        body: "[UK guidance](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries) does not require directors to live in Britain. The company needs an [appropriate registered office](https://www.gov.uk/limited-company-formation/company-address) in its UK jurisdiction. That office does not replace your Pakistani home address for verification. Formation can be remote, but ownership gives no UK visa, residence or right to work. It also does not replace Pakistani company incorporation, or branch or liaison registration where SECP-administered company law requires it, or local sector licences. An entity operating inside Pakistan is a separate track from Companies House.",
      },
      {
        title: "Keep Urdu and English naming consistent",
        body: "Prepare the following before paying for a translation or apostille this route does not need; final evidence still depends on the verification path: A valid passport and a clear, unaltered details-page image. Your actual residential address and supporting evidence, such as an appropriate bank statement or utility bill. Full and former names, birth date, email and residential address history for the previous twelve months. Directors, shareholders, share allocations, people with significant control, and an accurate activity and customer description. Use the Latin-script passport name, not a fresh Urdu transliteration or improvised English spelling. Many founders see CNIC, NICOP, passport and bank-statement mismatches. [Pakistan’s Directorate General of Immigration & Passports](https://dgip.gov.pk/passport/ordinary-passport.php) links passport particular changes to prior identity-card updates, so flag differences early with evidence. Keep streets and postcodes consistent. A CNIC or NICOP may help locally or as supporting evidence, but is not an automatic passport substitute for every UK or banking recipient. For an initial enquiry, describe documents rather than sending identity images.",
      },
      {
        title: "ACSP verification and chipless passports",
        body: "Directors and people with significant control must meet [Companies House identity requirements](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house), with the verified identity linked to each relevant role. Not every shareholder is a PSC; rights and circumstances decide that. Compliance teams may still ask for shareholder papers. Eteform’s ACSP route covers every nationality, including a machine-readable passport with no chip, and approval is not promised. [Companies House standards](https://www.gov.uk/guidance/how-to-meet-companies-house-identity-verification-standard) allow a remote or in-person human check on a specified evidence route. That route may need a passport, a second document and a face comparison. A missing chip does not close the route and does not drop the checks. After success, keep the personal code private.",
      },
      {
        title: "Apostilles: document origin matters",
        body: "Pakistan is a party to the Apostille Convention, which [entered into force for Pakistan](https://www.hcch.net/en/news-archive/details/?varevent=903) on 9 March 2023. The United Kingdom is also a party, and [published objections to Pakistan’s accession](https://www.hcch.net/en/instruments/conventions/status-table/notifications/?csid=1466&disp=type) do not include Britain. For covered public documents between these countries, an apostille replaces the usual consular chain. Other states have objected; confirm the route if the recipient is in one of them. When a body inside Pakistan asks for a certified UK company certificate, confirm the certificate type and copy format first, then use the [UK Legalisation Office process](https://www.gov.uk/get-document-legalised). Some certificates need the copy or the signature certified before the apostille. For Pakistani public documents required in Britain, [designated authorities](https://www.hcch.net/en/states/authorities/details3/?aid=1179) are Ministry of Foreign Affairs offices in Islamabad and liaison offices in Karachi, Lahore, Quetta, Peshawar and Gujrat. Pakistani public documents are apostilled by those Ministry offices, not by the UK Legalisation Office. The recipient still sets the translation, original or certified copy, and paper or electronic form. The apostille does not replace a translation and does not force that authority to accept the paper. Plenty of formation and account files never need one.",
      },
      {
        title: "Banking and payments require separate approval",
        body: "Companies House registration, a business-account decision and a payment-collection decision stay separate. A provider may ask about residence in Pakistan, the owners, the activity, source of funds, the operating address, the website and the contracts. Being allowed to apply does not mean the owner or the activity meets that product’s tests. Eteform helps you prepare and submit a WorldFirst application as part of the agreed service. WorldFirst reviews each application and decides; we do not guarantee approval, a currency or a transfer route. For gateways after the account, see the [Stripe path](/stripe-path). From Lahore or Karachi, files often stall when the activity description does not match Companies House or when Stripe is applied for before a business account exists — we do not promise approval. Do not promise a client a collection method before it is actually working. See also [UK banking](/uk-banking).",
      },
      {
        title: "Separate UK and Pakistani obligations",
        body: "Britain still expects company records, yearly accounts, updates and a [confirmation statement](https://www.gov.uk/running-a-limited-company/confirmation-statement). Using an accountant does not move [the director's duties](https://www.gov.uk/running-a-limited-company). If HMRC sends a notice to deliver a Company Tax Return, [the return is due](https://www.gov.uk/company-tax-returns) even when the year shows a loss or no tax. VAT and payroll depend on the activity. UK incorporation generally creates UK tax residence, subject to [exceptions and dual-residence rules](https://www.gov.uk/hmrc-internal-manuals/international-manual/intm120030). Overseas customers do not mean no UK tax. In Pakistan, obtain advice on salary, dividends and management from Pakistan. Do not assume exemption or that UK company tax settles your personal position. [FBR](https://www.fbr.gov.pk/categ/register-income-tax/51147/30846/71148) explains Iris e-enrolment and that a thirteen-digit CNIC is the individual’s National Tax Number. The [UK–Pakistan tax convention, modified by the MLI](https://www.gov.uk/government/publications/pakistan-tax-treaties), needs case-specific application. For resident IT exporters and freelancers, the [State Bank of Pakistan](https://www.sbp.org.pk/epd/2026/FECL6.htm) issues separate instructions on export receipts and exporters’ special foreign-currency accounts through authorised dealers, and links the IT-company definition to PSEB or P@SHA registration where applicable. [PSEB](https://techdestination.com/freelancer-registration/) publishes a freelancer route using documents such as a personal tax number, CNIC and bank-account letter. Before funding the UK company, retaining funds abroad or classifying receipts as services exports, ask your authorised dealer which current rules apply. Incorporation does not make you non-resident, grant unrestricted transfers, or waive local export frameworks. This is general information, not personal tax or FX advice.",
      },
      {
        title: "Hypothetical example: a Lahore developer",
        body: "An illustration, not a client file: a Lahore developer on UK contracts looks at a UK Ltd. Before filing he checks Pakistani activity, any PSEB or tax step, and how the shares are funded, with an accountant and his authorised dealer. He matches the passport spelling to the CNIC, completes verification, and only then sends the account application. He does not invoice in the new company’s name on a promise that the account will be approved, and the contracts and records stay separate.",
      },
      {
        title: "Discuss your plan before you apply",
        body: "Tell us your technology activity, where you live, and whether the passport spelling differs from the CNIC. We will explain the formation file and what to ask your authorised dealer or PSEB first. Start on the [homepage](/), then compare [packages](/packages). WhatsApp: +44 7418 316616 — [Contact Eteform](https://wa.me/447418316616).",
      },
    ],
    faqsAr: [
      {
        id: "pakistan-copy-faq-1",
        question: "هل أستطيع الإدارة من باكستان دون الانتقال إلى بريطانيا؟",
        answer: "نعم؛ لا تشترط القواعد البريطانية إقامة المدير في بريطانيا، فالإدارة عن بُعد ممكنة مع استيفاء الأهلية والتحقق من الهوية. ويبقى عنوان الشركة المسجّل في بريطانيا مطلوبًا، وقد تستدعي الإدارة أو تنفيذ العمل من باكستان مراجعات محلية أو ضريبية أو ترخيصية منفصلة.",
      },
      {
        id: "pakistan-copy-faq-2",
        question: "هل يغني تأسيس UK Ltd عن تسجيل شركة لدى SECP أو ترخيص محلي؟",
        answer: "لا. القيد البريطاني لا يحل محل تأسيس شركة باكستانية أو تسجيل فرع أو مكتب اتصال حيث يلزم ذلك بموجب قانون الشركات الباكستاني الذي تديره SECP، ولا محل أي ترخيص قطاعي محلي. وعامل أي كيان يعمل داخل باكستان كمسار منفصل عن Companies House.",
      },
      {
        id: "pakistan-copy-faq-3",
        question: "إذا اختلف اسمي بين الأردو في CNIC والإنجليزية في الجواز، ماذا أفعل؟",
        answer: "استخدم تهجئة الجواز بالحروف اللاتينية في الملف البريطاني، واذكر الاختلاف مبكرًا مع ما يوضحه، ولا تخترع تهجئة ثالثة. ووفق مديرية الجوازات الباكستانية، يرتبط تعديل بيانات الجواز عادةً بتحديث CNIC أو NICOP أولًا قبل مراجعة مكتب الجوازات.",
      },
      {
        id: "pakistan-copy-faq-4",
        question: "هل أحتاج جوازًا بشريحة إلكترونية؟",
        answer: "ليس بالضرورة في مسار الفحص البشري عبر ACSP؛ يمكن لـ Eteform مراجعة الجوازات المقروءة آليًا غير المزودة بشريحة مع أدلة مساندة. وغياب الشريحة لا يلغي فحوص الأصالة والهوية ومقارنة الوجه، والدعم لا يضمن الموافقة.",
      },
      {
        id: "pakistan-copy-faq-5",
        question: "هل يكفي أبوستيل بريطاني لشهادة الشركة داخل باكستان؟",
        answer: "للمستندات العامة المشمولة بين المملكة المتحدة وباكستان يُستخدم الأبوستيل بدل سلسلة التصديق القنصلي المعتادة، لأن بريطانيا ليست ضمن الدول المعترضة المنشورة على انضمام باكستان. تأكد أولًا من الشهادة والترجمة والصيغة الورقية أو الإلكترونية التي تطلبها الجهة الباكستانية المستلمة؛ فالأبوستيل لا يضمن القبول لكل غرض.",
      },
      {
        id: "pakistan-copy-faq-6",
        question: "هل يضمن تأسيس UK Ltd حساب WorldFirst أو يعفيني من قواعد SBP للتصدير؟",
        answer: "لا. نساعد في تجهيز طلب WorldFirst وتقديمه ضمن الخدمة المتفق عليها فقط، وتبقى الموافقة والعملات ومسارات التحويل قرار المزود. وقواعد إيرادات التصدير وحسابات العملة الأجنبية الخاصة للمقيمين تُطبَّق عبر الوسيط المعتمد وفق تعليمات بنك الدولة السارية، ولا يلغيها التسجيل البريطاني.",
      },
    ],
    faqsEn: [
      {
        id: "pakistan-copy-faq-1",
        question: "Can I manage it without moving to Britain?",
        answer: "UK rules do not require a UK-resident director, so remote management is possible subject to eligibility and identity checks. You still need a compliant UK registered office, and managing or performing work from Pakistan may trigger separate local, tax or licensing reviews.",
      },
      {
        id: "pakistan-copy-faq-2",
        question: "Does a UK Ltd replace SECP company registration or a local licence?",
        answer: "No. British registration does not replace Pakistani company formation, branch or liaison registration where Pakistani company law administered by SECP requires it, or any local sector licence. Treat an entity operating inside Pakistan as a separate track from Companies House.",
      },
      {
        id: "pakistan-copy-faq-3",
        question: "What if my Urdu CNIC name differs from my English passport?",
        answer: "Use the Latin-script passport spelling for the UK file, flag the difference early with supporting evidence, and do not invent a third spelling. According to Pakistan’s passport authority, changes of particulars are ordinarily linked to prior CNIC or NICOP updates before the passport office visit.",
      },
      {
        id: "pakistan-copy-faq-4",
        question: "Must my passport have a chip?",
        answer: "Not necessarily on an ACSP human-checking route: Eteform can review machine-readable chipless passports with supporting evidence. A missing chip does not remove authenticity, identity or face checks, and support does not guarantee approval.",
      },
      {
        id: "pakistan-copy-faq-5",
        question: "Is a UK apostille enough for a company certificate in Pakistan?",
        answer: "For covered public documents between the UK and Pakistan, an apostille replaces the usual consular legalisation chain because Britain is not among the published objectors to Pakistan’s accession. Confirm the certificate, translation and paper or electronic format the Pakistani recipient requires; an apostille does not guarantee acceptance for every purpose.",
      },
      {
        id: "pakistan-copy-faq-6",
        question: "Does UK incorporation guarantee WorldFirst or waive SBP export rules?",
        answer: "No. We only help prepare and submit a WorldFirst application within the agreed service; approval, currencies and transfer routes remain the provider’s decision. Resident export-receipt and special foreign-currency-account rules are applied by authorised dealers under current State Bank instructions and are not cancelled by UK registration.",
      },
    ],
  },
  lebanon: {
    h1Ar: "شركة UK Ltd من لبنان: راجع ملاءمة نشاطك قبل الطلب",
    h1En: "Starting a UK company from Lebanon: check fit before you order",
    metaAr: "دليل المقيم في لبنان واللبناني المغترب لتأسيس UK Ltd: تحقق الهوية عبر ACSP، الوثائق بلا أبوستيل، العقوبات المستهدفة، WorldFirst، والالتزامات المحلية.",
    metaEn: "Practical guide for Lebanon-resident and diaspora founders: ACSP identity checks, non-apostille documents, targeted sanctions, WorldFirst help and local obligations.",
    leadAr: "قد تناسب الشركة البريطانية مطوّر برمجيات في بيروت يتعاقد مع عملاء خارج لبنان، أو وكالة خدمات رقمية، أو مؤسسًا لبنانيًا يعمل من الخارج ويريد كيانًا واضح الملكية للعقود والفوترة. التسجيل وحده لا يغني عن فهم مكان العمل، ومصدر التمويل، وكيف ستصل الإيرادات إليك. تساعدك Eteform في تأسيس UK Ltd والتحقق من الهوية وتجهيز ملف واضح. قبل الدفع، نراجع معك ملاءمة الحالة: من يملك الشركة، وأين يُدار العمل، وما النشاط، وكيف تتحرك الأموال. قبول ملف التأسيس لا يعني قبول حساب أو بوابة دفع، ولا يمنح تأشيرة أو إقامة أو حق عمل في بريطانيا.",
    leadEn: "A UK company may suit a Beirut software developer serving overseas clients, a digital agency, or a Lebanese founder abroad who wants a clear contracting entity. Incorporation alone does not settle where the work happens, how the company is funded, or how you receive income. Eteform helps with UK Ltd formation, identity verification and a clear filing pack. Before you pay, we review suitability: ownership, management location, activity and money flow. Formation acceptance is not account or gateway approval, and grants no UK visa, residence or work permission.",
    sectionsAr: [
      {
        title: "متى يستحق الخيار الدراسة؟",
        body: "قد يناسب الدراسة مستقلًا يبيع خدمات برمجية أو تصميمًا لعملاء أجانب، أو استوديوًا صغيرًا يحتاج طرفًا تعاقديًا ظاهرًا في سجل عام، أو مؤسسًا لبنانيًا مقيمًا في الإمارات أو أوروبا ويريد فصل نشاطه الدولي. في كل حالة ينبغي وجود حاجة تجارية واضحة، لا توقع أن اسم الشركة يحل المدفوعات وحده. تجارة السلع تضيف المخزون والشحن والجمارك والمرتجعات. وإذا وُجد مكتب أو فريق أو نشاط منظّم في لبنان، فراجع المتطلبات المحلية قبل تحويل العقود. لا تفترض أن العميل الأجنبي ينقل كل التزاماتك خارج لبنان تلقائيًا.",
      },
      {
        title: "المقيم في لبنان واللبناني المغترب ليسا ملفًا واحدًا",
        body: "توضح [قواعد المديرين لدى Companies House](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries) أن المدير لا يشترط أن يعيش في بريطانيا، مع وجوب وجود [مكتب مسجل مناسب](https://www.gov.uk/limited-company-formation/company-address) داخل المملكة المتحدة. هذه قاعدة عامة للتأسيس، وليست موافقة مصرفية. إذا كنت تقيم في لبنان وتعمل منه، فحدد مكان الإدارة، ومن ينفذ الخدمات، ومصدر تمويل الشركة، وكيف ستعود إليك مستحقاتك. أما اللبناني المقيم في فرنسا أو الإمارات مثلًا فيُفصح عن إقامته الفعلية والضريبية وعنوان نشاطه. لا تقدّم عنوان قريب بدل عنوانك الحقيقي لتجاوز شروط مزود الخدمة. ابدأ بوصف عملي: ماذا تبيع، ولمن، ومن أين تعمل؟ الخدمات الرقمية ليست كبيع السلع وشحنها، والخدمات المالية أو التقنية ذات الاستخدامات المقيدة تحتاج مراجعة مختلفة.",
      },
      {
        title: "جهّز ملفًا متسقًا بالعربية والفرنسية والحروف اللاتينية",
        body: "جهّز جواز سفر سارياً للأشخاص المعنيين، وإثبات عنوان سكن باسم صاحبه وفق ما تقبله جهة التحقق، وبيانات الملكية ونسب الأسهم، ووصفًا دقيقًا للنشاط والعملاء المتوقعين. نحدد المستندات بحسب الدور ومسار التحقق؛ فلا تعامل الأمثلة كقائمة قبول نهائية. انقل الاسم بالحروف اللاتينية كما في الجواز، لا بترجمة جديدة من العربية. إذا اختلف ترتيب الاسم أو كتابته بين الجواز ومستند عربي أو فرنسي، اذكر الاختلاف مبكرًا مع ما يوضحه. لا تعدّل صورة المستند لتوحيد الهجاء. واسأل عن صيغة الترجمة المطلوبة قبل تحمل تكلفتها، ولا ترسل وثائق حساسة في رسالة واتساب الأولى.",
      },
      {
        title: "تحقق الهوية عبر ACSP والجواز غير المزود بشريحة",
        body: "يحتاج المديرون والأشخاص ذوو السيطرة الجوهرية إلى [التحقق من الهوية لدى Companies House](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house). لا يُعامل كل مساهم تلقائيًا كشخص ذي سيطرة؛ يتوقف ذلك على حقوقه ووضعه. تدعم Eteform، بصفتها مزوّد خدمات مؤسسية مسجّلاً (ACSP)، مسار التحقق لجميع الجنسيات، بما فيها الجوازات غير المزودة بشريحة إلكترونية، وفق فحص المستندات ومتطلبات التحقق، دون ضمان قبول أي ملف. راجع [خدمة التحقق من الهوية](/identity-verification) لمعرفة نطاق المساعدة. وبعد النجاح يصدر رمز شخصي يجب ربطه بكل دور مطلوب؛ احتفظ به بأمان ولا تنشره.",
      },
      {
        title: "الوثائق اللبنانية: لبنان ليس طرفًا في الأبوستيل",
        body: "لبنان غير مدرج ضمن أطراف اتفاقية الأبوستيل في [جدول HCCH الرسمي](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41). لذلك لا تعتمد على عبارة «الأبوستيل وحده يكفي»، ولا تشترِ تصديقًا قبل معرفة الجهة المستلمة والغرض من الوثيقة. إذا كانت وثيقة بريطانية ستُستخدم في لبنان، فاسأل الجهة اللبنانية عن الأصل أو النسخة، والترجمة، وأي تصديقات لازمة لحالتك. يذكر [السجل التجاري اللبناني لإجراءات فرع الشركة الأجنبية](https://cr.justice.gov.lb/rules/rules_1.aspx) مستندات مصدقة ومتطلبات ترجمة وإقرارًا من وزارة الاقتصاد؛ هذه متطلبات لمعاملة محددة، وليست قائمة إلزامية لكل مؤسس. أما الوثيقة الصادرة في لبنان فلا يصدق عليها [مكتب التصديقات البريطاني](https://www.gov.uk/get-document-legalised) باعتبارها وثيقة بريطانية؛ الخدمة تستبعد الوثائق الصادرة خارج المملكة المتحدة. اطلب المسار من جهة الإصدار والجهة المستلمة. ولا تفترض أن إجراءات فتح فرع أو تصديق رسمي مطلوبة أيضًا لتحقق الهوية لدى الوكيل.",
      },
      {
        title: "العقوبات: فحص محدد لا حظر على جميع اللبنانيين",
        body: "يتناول [نظام العقوبات البريطاني المتعلق بلبنان](https://www.gov.uk/government/publications/lebanon-sanctions-guidance/lebanon-sanctions-guidance) قيودًا مستهدفة على سلع وتقنيات عسكرية وما يرتبط بها من خدمات وتمويل. وهو ليس حظرًا شاملًا على تأسيس الشركات لجميع اللبنانيين. وقد تنطبق أنظمة بريطانية أخرى مستهدفة على أطراف بعينها. المراجعة تركز على الملكية والسيطرة والمديرين والنشاط ومصدر الأموال، لا على الجنسية وحدها. منذ ٢٨ يناير ٢٠٢٦ أصبحت [قائمة العقوبات البريطانية UK Sanctions List](https://www.gov.uk/guidance/moving-to-a-single-list-for-uk-sanctions-designations-28-january-2026) المصدر الموحد للتعيينات البريطانية؛ قائمة OFSI المجمعة القديمة لم تعد تُحدَّث. أما قوائم OFAC الأمريكية فليست تلقائيًا منطبقة على كل حالة بريطانية فقط؛ تدخل حيث ينطبق القانون الأمريكي أو يطلبها مزود الخدمة. أهلية المزود تُحدَّد لكل حالة.",
      },
      {
        title: "الحسابات وWorldFirst: مساعدة في الطلب لا ضمان نتيجة",
        body: "افصل بين تسجيل الشركة، وقبول حساب أعمال، وقبول بوابة دفع. قد يراجع المزود إقامتك اللبنانية، والمالكين، والنشاط، ومصدر الأموال، والعنوان التشغيلي. شهادة التأسيس لا تختصر هذه المراجعة. نساعدك في تجهيز طلب WorldFirst وتقديمه ضمن الخدمة المتفق عليها في الباقة. تراجع WorldFirst كل طلب وتتخذ القرار بشأنه؛ لا نضمن الموافقة ولا عملات أو مسارات تحويل بعينها. راجع [الباقات](/packages) لمعرفة نطاق المساعدة المشمول، وأكّد معنا ملاءمة حالتك قبل الدفع. لا تلتزم أمام عميل بوسيلة تحصيل قبل التأكد من قبولها وتشغيلها. لترتيب Stripe بعد الحساب راجع [مسار Stripe](/stripe-path). هناك فرق مصرفي لبناني يستحق السؤال لدى مصرفك. يتناول [القرار الأساسي ١٣٢١٧ المرفق بالتعميم الأساسي ١٥٠ لمصرف لبنان](https://bdl.gov.lb/CB%20Com/Laws%20And%20Regulations/Basic%20Circulars/Decision_13217_EN%C2%A73812_3.pdf) فئة محددة من الأموال المحولة من الخارج أو المستلمة نقدًا بعملة أجنبية بعد ٩ أبريل ٢٠٢٠، وشروط استخدامها بما يشمل التحويلات الخارجية وفق القوانين وشروط التعامل. لا تعمّم ذلك على كل رصيد، ولا تعتبره ضمانًا لتنفيذ حوالة بعينها أو قاعدة «دولار طازج» لكل إيراد. اطلب من مصرفك تأكيد تصنيف الحساب والأموال الواردة، والمستندات اللازمة لقبض إيراد خدمات أو تمويل الشركة. ميّز بين فاتورة الشركة وراتب المؤسس وتوزيع الأرباح وقرض المساهم.",
      },
      {
        title: "التسجيل البريطاني لا يحل محل الترخيص اللبناني",
        body: "إذا كان للشركة مكتب أو فرع أو فريق يعمل من لبنان، فاطلب تقييم الالتزامات المحلية. يعرض السجل التجاري مسارًا مستقلًا لفرع الشركة الأجنبية أو مكتب التمثيل. شهادة Companies House لا تعني أن هذه الإجراءات تمت أو أن أي ترخيص مهني أصبح متاحًا. ولمصدر الخدمات الرقمية سؤال إضافي: من يوقع عقد العميل، ومن يقدم الخدمة فعليًا، ومن يملك حقوق البرمجيات؟ وثّق العلاقة بين المؤسس والشركة وأي متعاقدين محليين.",
      },
      {
        title: "الضرائب: افصل أموال الشركة عن دخلك",
        body: "التأسيس في بريطانيا ينشئ عمومًا إقامة ضريبية بريطانية للشركة، مع وجود استثناءات، بحسب [HMRC](https://www.gov.uk/hmrc-internal-manuals/international-manual/intm120030). ولا يثبت أن العمل أو الإدارة من لبنان بلا أثر ضريبي محلي. تنشر [وزارة المالية اللبنانية نصًا لقانون ضريبة الدخل](https://www.finance.gov.lb/en-us/Taxation/LRT/Documents/%D9%82%D8%A7%D9%86%D9%88%D9%86%20%D8%B6%D8%B1%D9%8A%D8%A8%D8%A9%20%D8%A7%D9%84%D8%AF%D8%AE%D9%84.pdf) يتناول عائدات أسهم وسندات أجنبية للمقيمين، بما في ذلك حالات القبض في الخارج. هذا نص منشور تاريخيًا؛ لا تعتمد عليه وحده لمعرفة النسب أو الإعفاءات السارية. اطلب من مستشار لبناني تطبيق الأحكام الحالية وتعديلاتها على نوع دخلك، وافصل إيراد الشركة عن راتبك وربحك الموزع. في بريطانيا، خطط للسجلات والحسابات والإقرارات و[بيان التأكيد السنوي](https://www.gov.uk/guidance/confirmation-statement-guidance) حتى عند عدم التداول. الاستعانة بمحاسب لا تنقل إليه مسؤولية المدير.",
      },
      {
        title: "مثال افتراضي: مطوّرة في بيروت",
        body: "تريد مؤسسة مقيمة في بيروت التعاقد مع شركات أوروبية عبر UK Ltd. قبل التسجيل توضح ملكية المنتج ومكان العمل، وتراجع معنا ملاءمة الملف والتحقق من الهوية، وتستعلم عن مساعدة طلب WorldFirst. ثم تسأل مصرفها عن استقبال الأموال، ومستشارها عن النشاط المحلي وكيفية تقاضي دخلها. إذا تعذر عنصر أساسي، تعيد تقييم الخطة بدل تقديم عنوان غير صحيح. هذا مثال توضيحي، وليس قصة عميلة أو ضمان نتيجة.",
      },
      {
        title: "ناقش ملاءمة حالتك قبل الطلب",
        body: "أخبرنا ببلد إقامتك ونوع نشاطك وهيكل الملكية وأسواق عملائك، دون إرسال وثائق حساسة في الرسالة الأولى. نوضح خطوات الخدمة والمستندات وما يحتاج مراجعة محلية. ابدأ من [الرئيسية](/) أو قارن [الباقات](/packages). راجع [ما هو ACSP](/acsp) و[خطوات التسجيل](/uk-company-formation) عند الحاجة. **واتساب: +44 7418 316616** — [تواصل مع Eteform](https://wa.me/447418316616).",
      },
    ],
    sectionsEn: [
      {
        title: "When is the option worth studying?",
        body: "It may suit an independent developer or designer with foreign clients, a small studio that needs a public-register contracting party, or a Lebanese founder in the UAE or Europe separating international work. There should be a real commercial need—not an expectation that a company name alone unlocks payments. Goods trading adds inventory, shipping, customs and returns. An office, team or organised activity in Lebanon warrants local review before moving contracts.",
      },
      {
        title: "Residence matters alongside nationality",
        body: "[Companies House director rules](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries) say directors need not live in the UK, although the company needs a suitable [UK registered office](https://www.gov.uk/limited-company-formation/company-address). That is a formation rule, not banking approval. If you live and work in Lebanon, identify management and delivery locations, funding and how you receive income. A Lebanese founder in France or the UAE must disclose actual and tax residence and operations. Never substitute a relative’s address to bypass provider requirements. Describe products and customers. Digital services differ from goods imports; financial or restricted-use technology needs different checks.",
      },
      {
        title: "Prepare a consistent Arabic, French and Latin file",
        body: "Prepare a valid passport for each relevant person, proof of residential address in the owner’s name as the verifier accepts, ownership details, and a precise activity description. We confirm evidence by role and route; treat examples as illustrations, not a final list. Use the Latin spelling on the passport, not a fresh Arabic translation. Flag name-order or spelling differences with Arabic or French records early. Do not edit document images to force a match. Confirm translation needs before paying for them, and do not send sensitive documents in the first WhatsApp message.",
      },
      {
        title: "ACSP verification and chipless passports",
        body: "Directors and people with significant control must meet [Companies House identity requirements](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house). Not every shareholder is automatically a PSC; that depends on rights and status. Eteform supports the ACSP verification route for all nationalities, including passports without an electronic chip, subject to document checks and verification requirements, without guaranteed approval. See our [identity verification service](/identity-verification) for the scope of support. After success, a personal code must be linked to each required role; keep it secure and do not publish it.",
      },
      {
        title: "Lebanese documents: Lebanon is not an Apostille party",
        body: "Lebanon does not appear as a party in the [HCCH Apostille Convention status table](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41). Do not rely on “an apostille alone is enough”, and do not buy authentication before you know the recipient and purpose. For a UK document intended for Lebanon, ask the recipient which original or copy, translation and authentication it needs. The [Commercial Register foreign-branch procedure](https://cr.justice.gov.lb/rules/rules_1.aspx) lists authenticated documents, translation and a Ministry of Economy acknowledgement for that filing—not a universal founder checklist. A Lebanese-issued document cannot be legalised as a UK document through the [UK Legalisation Office](https://www.gov.uk/get-document-legalised), which excludes non-UK documents. Ask the issuing and receiving authorities for the route. Formal authentication and identity-verification evidence are separate questions.",
      },
      {
        title: "Sanctions: targeted checks, not a nationality ban",
        body: "The [UK Lebanon sanctions regime](https://www.gov.uk/government/publications/lebanon-sanctions-guidance/lebanon-sanctions-guidance) imposes targeted restrictions on military goods and technology and related services and finance—not a blanket ban on all Lebanese nationals. Other UK regimes may also target specific parties. Checks focus on ownership, control, directors, activity and funding—not nationality alone. Since 28 January 2026 the [UK Sanctions List](https://www.gov.uk/guidance/moving-to-a-single-list-for-uk-sanctions-designations-28-january-2026) has been the single UK designations source; the old OFSI Consolidated List is no longer updated. OFAC lists are not automatically applicable to every UK-only case; they matter where US law applies or a provider requires them. Provider eligibility is case-specific.",
      },
      {
        title: "Banking and WorldFirst: application help, not a promised result",
        body: "Keep incorporation, business-account approval and payment-gateway approval separate. Providers may assess Lebanese residence, owners, activity, funding and operating address. A formation certificate does not shorten that review. Eteform helps prepare and submit a WorldFirst application within the agreed package. WorldFirst decides each application; we do not guarantee approval, currencies or transfer routes. See [packages](/packages) for included assistance, and confirm suitability before you pay. For the Stripe sequence after an account exists, see the [Stripe path](/stripe-path). Do not promise customers a collection method until approval and live operation are confirmed. One Lebanese banking distinction is worth asking your bank about. [Banque du Liban Basic Decision 13217, attached to Basic Circular 150](https://bdl.gov.lb/CB%20Com/Laws%20And%20Regulations/Basic%20Circulars/Decision_13217_EN%C2%A73812_3.pdf), covers a defined category of funds transferred from abroad or received as foreign-currency banknotes after 9 April 2020, including outgoing transfers under applicable laws and banking terms. Do not generalise that to every balance, treat it as transfer assurance, or read it as a universal “fresh dollar” rule. Ask your bank to confirm account and incoming-funds classification and documents for service receipts or company funding. Distinguish a company invoice from salary, dividends or a shareholder loan.",
      },
      {
        title: "UK incorporation does not replace Lebanese licensing",
        body: "An office, branch or team working in Lebanon warrants local assessment. The Commercial Register provides a separate route for a foreign company’s branch or representative office. Incorporation supplies neither that registration nor sector licences. Digital exporters should clarify who signs customer contracts, who performs the work and who owns software rights. Document relationships with the founder and any local contractors.",
      },
      {
        title: "Tax: keep company funds and personal income separate",
        body: "UK incorporation generally establishes UK company tax residence, subject to exceptions, according to [HMRC](https://www.gov.uk/hmrc-internal-manuals/international-manual/intm120030). It does not establish that management or work from Lebanon has no Lebanese tax consequences. Lebanon’s Ministry of Finance publishes an [Income Tax Law text](https://www.finance.gov.lb/en-us/Taxation/LRT/Documents/%D9%82%D8%A7%D9%86%D9%88%D9%86%20%D8%B6%D8%B1%D9%8A%D8%A8%D8%A9%20%D8%A7%D9%84%D8%AF%D8%AE%D9%84.pdf) covering foreign shares, bonds and related income for residents, including income received abroad. That is a historic compilation; do not rely on it alone for current rates or exemptions. Ask a Lebanese adviser to apply current amendments to your income type, and separate company turnover from salary and dividends. In Britain, plan for records, accounts, filings and [annual confirmation statements](https://www.gov.uk/guidance/confirmation-statement-guidance) even without trading. Directors remain responsible when using accountants.",
      },
      {
        title: "Hypothetical example: a Beirut software founder",
        body: "A Beirut-resident founder wants a UK Ltd to contract with European business customers. Before incorporation she documents product ownership and work locations, reviews file suitability and identity verification with us, and asks about WorldFirst application assistance. She then checks incoming-funds treatment with her bank and local income treatment with her adviser. If an essential component is unavailable, she revisits the model rather than supplying an inaccurate address. This is hypothetical, not a promised result.",
      },
      {
        title: "Discuss suitability before you order",
        body: "Tell us your residence, activity, ownership and customer markets without sending sensitive documents in the first message. We explain service steps, documents and what needs local review. Start on the [homepage](/en) or compare [packages](/packages). See [what an ACSP is](/en/acsp) and [registration steps](/en/uk-company-formation) when you need them. **WhatsApp: +44 7418 316616** — [Contact Eteform](https://wa.me/447418316616).",
      },
    ],
    faqsAr: [
      {
        id: "lebanon-copy-faq-1",
        question: "هل الجنسية اللبنانية تمنع تأسيس شركة بريطانية؟",
        answer: "لا. لا يوجد حظر شامل على جميع اللبنانيين. قبول ملفك يتوقف على شروط التأسيس والهوية وفحص الملكية والنشاط؛ والحساب قرار مستقل لدى المزود.",
      },
      {
        id: "lebanon-copy-faq-2",
        question: "هل يختلف ملف اللبناني المقيم خارج لبنان؟",
        answer: "نعم. يُفصح عن الإقامة الفعلية والضريبية ومكان التشغيل والملكية، لا تقييم الملف بالجنسية وحدها. قد تبقى صلات بالنشاط أو الدخل في لبنان تستلزم مراجعة محلية.",
      },
      {
        id: "lebanon-copy-faq-3",
        question: "هل يحتاج جوازي اللبناني إلى أبوستيل للتحقق؟",
        answer: "لا تفترض ذلك. مسار تحقق الهوية لدى الوكيل منفصل عن التصديق الرسمي لوثيقة لغرض آخر. لبنان ليس طرفًا في اتفاقية الأبوستيل بحسب الجدول المراجع؛ نحدد الأدلة المناسبة بعد مراجعة ملفك.",
      },
      {
        id: "lebanon-copy-faq-4",
        question: "هل يضمن التسجيل حساب WorldFirst وتحويلات إلى لبنان؟",
        answer: "لا. نساعد في تجهيز طلب WorldFirst وتقديمه ضمن الخدمة المتفق عليها؛ الموافقة قرار المزود. وتصنيف الأموال لدى المصرف اللبناني وشروط التحويل مسائل منفصلة لا تحسمها شهادة الشركة.",
      },
      {
        id: "lebanon-copy-faq-5",
        question: "هل أحتاج إلى تسجيل لبناني إذا عملت من بيروت؟",
        answer: "تحتاج تقييمًا حسب وجودك ونشاطك وعقودك. يوجد مسار رسمي لفرع الشركة الأجنبية أو مكتب تمثيلها، لكن لا يصح افتراض وجوبه أو كفايته لكل مستقل يعمل من المنزل.",
      },
      {
        id: "lebanon-copy-faq-6",
        question: "هل أرباح الشركة البريطانية معفاة في لبنان إذا بقيت بالخارج؟",
        answer: "لا تستنتج ذلك. افصل أرباح الشركة عن دخلك الشخصي، وراجع مع مستشار لبناني الأحكام الحالية لعائدات الأموال الأجنبية والتصريح، إلى جانب الالتزامات البريطانية، قبل اختيار طريقة السحب.",
      },
    ],
    faqsEn: [
      {
        id: "lebanon-copy-faq-1",
        question: "Does Lebanese nationality prevent UK incorporation?",
        answer: "No. There is no blanket ban on all Lebanese nationals. Individual acceptance depends on formation rules, identity, ownership and activity checks. Account approval is a separate provider decision.",
      },
      {
        id: "lebanon-copy-faq-2",
        question: "Is a Lebanese founder living abroad assessed differently?",
        answer: "Yes. Actual and tax residence, operations and ownership must be disclosed rather than assessing nationality alone. Continuing Lebanese business or income connections may still need local review.",
      },
      {
        id: "lebanon-copy-faq-3",
        question: "Must my Lebanese passport have an apostille for verification?",
        answer: "Do not assume so. An agent’s identity-verification route is separate from authenticating a document for another official purpose. Lebanon is not an Apostille Convention party in the reviewed table; we confirm suitable evidence after reviewing your file.",
      },
      {
        id: "lebanon-copy-faq-4",
        question: "Does incorporation guarantee a WorldFirst account and transfers to Lebanon?",
        answer: "No. We help prepare and submit a WorldFirst application within the agreed service; approval is the provider’s decision. Lebanese fund classification and transfer conditions are separate issues that a formation certificate does not resolve.",
      },
      {
        id: "lebanon-copy-faq-5",
        question: "Do I need Lebanese registration when working from Beirut?",
        answer: "Obtain an assessment based on presence, activity and contracts. An official foreign-branch or representative-office procedure exists, but it cannot automatically be prescribed—or deemed sufficient—for every home-based freelancer.",
      },
      {
        id: "lebanon-copy-faq-6",
        question: "Are UK company profits exempt in Lebanon if retained abroad?",
        answer: "Do not infer that. Separate company profits from personal income and review current foreign-investment-income and reporting rules with a Lebanese adviser, alongside UK obligations, before choosing withdrawals.",
      },
    ],
  },

  iraq: {
    h1Ar: "شركة UK Ltd من العراق: ابدأ بمراجعة الملاءمة",
    h1En: "Form a UK company from Iraq: start with a suitability review",
    metaAr: "تفكر في شركة UK Ltd وأنت مقيم في العراق؟ راجع الملاءمة وفحص العقوبات والمستندات والتصديق والتسجيل المحلي ومخاطر التحويلات قبل الدفع.",
    metaEn: "Thinking of a UK Ltd while living in Iraq? Check suitability, sanctions screening, documents, legalisation, local registration and payment risks before you pay.",
    leadAr: "استوديو برمجيات في بغداد يصدر فواتير لعملاء خليجيين، ومستشار في البصرة يعمل مع شركات أوروبية، ووكالة تصميم في أربيل؛ ثلاثتهم قد يفكرون في شركة بريطانية خاصة محدودة بالأسهم، لكن احتياجاتهم ومتطلبات عملهم تختلف، ولا تحسم شهادة التأسيس البريطانية هذه المسائل. تمنحك شركة UK Ltd كيانًا قانونيًا مستقلًا للتعاقد والفوترة، لكنها لا تُغني عن أي تسجيل محلي مطلوب في العراق، ولا تحسم وضعك الضريبي، ولا تضمن حسابًا مصرفيًا. إذا كنت مقيمًا في العراق، فابدأ بطلب مراجعة يدوية لملاءمة الخدمة قبل الشراء، لتوضيح النشاط والملكية والمستندات واحتياجات الدفع. طلب المراجعة ليس قبولًا تلقائيًا ولا رفضًا بسبب الإقامة.",
    leadEn: "A Baghdad software studio invoicing Gulf clients, a Basra consultant working for European firms and an Erbil design agency may each want a UK private company limited by shares. Their operating needs differ, and a UK incorporation certificate does not resolve those differences. A UK Ltd gives you a separate legal entity for contracts and invoices. It does not replace any required Iraqi registration, settle your tax position or guarantee a bank account. If you live in Iraq, start by requesting a manual suitability review before buying, so your activity, ownership, documents and payment needs can be considered. Requesting a review is neither automatic acceptance nor rejection based on residence.",
    sectionsAr: [
      {
        title: "لماذا نبدأ بالمراجعة في الحالات المرتبطة بالعراق؟",
        body: "لا يفرض نظام العقوبات البريطاني حظرًا شاملًا على تأسيس الشركات لجميع المقيمين في العراق. ولا تكفي الجنسية أو الإقامة وحدها للحكم على أهلية الحالة. [نظام العقوبات البريطاني الخاص بالعراق](https://www.gov.uk/government/publications/iraq-sanctions-guidance) نظام موجّه: يشمل أشخاصًا مدرجين وتجميد أصول، والسلع والتقنيات العسكرية والأمنية، والممتلكات الثقافية العراقية المنقولة بصورة غير مشروعة. وقد يُدرج أشخاص مرتبطون بالعراق ضمن أنظمة بريطانية أخرى، كمكافحة الإرهاب والعقوبات المتعلقة بإيران؛ لذلك نفحص [قائمة العقوبات البريطانية](https://www.gov.uk/government/publications/the-uk-sanctions-list) كاملة لا نظامًا واحدًا. وقد تؤثر الإجراءات الأمريكية في المدفوعات، ولا سيما التحويلات بالدولار. يدير مكتب OFAC [برنامج عقوبات مرتبطًا بالعراق](https://ofac.treasury.gov/sanctions-programs-and-country-information/iraq-related-sanctions)، وتطبق البنوك ومزودو الدفع متطلبات الامتثال وسياسات القبول الخاصة بهم. وجود البرنامج لا يعني رفض كل تحويل مرتبط بالعراق، ولا يضمن قبول تحويل بعينه. تأسيس الشركة والتحقق من الهوية لا يمنحان تصريحًا لتجاوز العقوبات. ولا نقدّم الخدمة بالمخالفة للعقوبات الواجبة التطبيق على الأشخاص المدرجين أو الكيانات التي يملكونها أو يسيطرون عليها، ولا نقبل إخفاء المالك المستفيد أو صاحب السيطرة الفعلي. قد تحتاج بعض الأنشطة إلى رأي قانوني متخصص قبل تحديد إمكان المتابعة.",
      },
      {
        title: "التسجيل لدى الجهات الاتحادية وفي إقليم كردستان العراق",
        body: "إقليم كردستان جزء من العراق، لكن إجراءات التسجيل والجهات المختصة قد تختلف بحسب مكان النشاط. في بغداد والمحافظات الخاضعة للإدارة الاتحادية تتولى [دائرة تسجيل الشركات في وزارة التجارة](https://tasjeel.mot.gov.iq/en/index.html) تسجيل الشركات العراقية وفروع الشركات الأجنبية. أما في إقليم كردستان فتعمل المديرية العامة لتسجيل الشركات في وزارة التجارة والصناعة عبر نظامها الإلكتروني الخاص، ولها مكاتب في أربيل والسليمانية ودهوك. لم نتأكد مما إذا كان التسجيل المتبادل التلقائي والاعتراف المحلي ينطبقان. اسأل الجهة المختصة أو مستشارًا محليًا عن المتطلبات حيث تزاول نشاطك فعليًا. والشركة البريطانية لا تُسقط أي تسجيل أو ترخيص محلي قد يتطلبه نشاطك.",
      },
      {
        title: "جهّز مستنداتك بالعربية والكردية والإنجليزية باتساق",
        body: "جواز السفر: استخدم كتابة الاسم بالحروف اللاتينية كما في الجواز في كل النماذج، وحافظ على التهجئة نفسها في كل طلب. الاسم بين المستندات: قد يختلف الاسم الرباعي أو الثلاثي بالعربية أو الكردية في الطول أو الترتيب عن الجواز. نبّه إلى الاختلاف قبل التقديم، ولا تعدّل صورة أي مستند إطلاقًا. العنوان السكني: اكتب عنوانك الفعلي في العراق: المحافظة، والقضاء، والحي أو المحلة، وأقرب نقطة دالة تُستخدم في المراسلات الرسمية. احتفظ بالصيغة الأصلية إلى جانب الترجمة الإنجليزية، واسأل عن المستند المقبول قبل الاعتماد على فاتورة أو كشف حساب. النشاط: صف بدقة ما تبيعه ولمن، ويُفضّل إرفاق رابط موقع أو معرض أعمال أو نماذج عقود. مصدر الأموال: احتفظ بما يفسّر رأس المال والدخل المتوقع، ولا تبالغ في وصف نشاطك. قد تساعد البطاقة الوطنية الموحدة أو هوية الأحوال المدنية أو شهادة الجنسية أو شهادة الميلاد في تفسير الهوية أو الاسم، لكننا لا نصف أيًا منها بأنه مقبول للتحقق لدى Companies House ما لم يؤكد ذلك المُحقِّق في حالتك.",
      },
      {
        title: "التحقق من الهوية لدى Companies House",
        body: "تشترط [Companies House](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house) التحقق من هوية المديرين والأشخاص ذوي السيطرة الجوهرية. ويمكن لوكيل معتمد مسجل لدى جهة إشراف بريطانية على مكافحة غسل الأموال (ACSP) التحقق من هوية شخص مقيم في أي بلد، بشرط أن يكون الوكيل مسجلًا لدى Companies House أيضًا. هذا المسار يتيح التحقق من الخارج، لكنه لا يعني قبول كل طلب. تدعم Eteform مسار ACSP لجميع الجنسيات، ويشمل ذلك حاملي جوازات السفر غير المزودة بشريحة إلكترونية، رهنًا بفحص المستندات. وأهلية هذا المسار ليست تصريحًا من ناحية العقوبات ولا ضمانًا لقبول الهوية؛ إذ يظل فحص مكافحة غسل الأموال والعقوبات وطلب مستندات إضافية قائمًا. راجع [خدمة التحقق من الهوية](/identity-verification).",
      },
      {
        title: "التصديق: العراق ليس طرفًا في اتفاقية الأبوستيل",
        body: "لا يظهر العراق في [جدول حالة اتفاقية الأبوستيل لدى HCCH](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41)، بينما المملكة المتحدة طرف فيها. لذلك لا يمكن تصديق مستند عراقي بأبوستيل لاستخدامه في بريطانيا بموجب الاتفاقية. يمكن لـ[مكتب التصديق البريطاني](https://www.gov.uk/get-document-legalised) إرفاق أبوستيل بمستند بريطاني مؤهل، مثل شهادة صادرة عن Companies House. لكن الأبوستيل وحده لا يضمن قبول المستند في العراق. اطلب من الجهة العراقية المستلمة متطلباتها مكتوبة، وتأكّد مع البعثة القنصلية العراقية من أي سلسلة تصديقات إضافية قبل دفع الرسوم؛ فلا نفترض مسارًا موحدًا أو مدة مضمونة. أما المستند الصادر في العراق، فلا تتولى خدمة التصديق البريطانية تصديقه. اسأل الجهة البريطانية المستلمة عن الصيغة والترجمة والتصديقات التي تقبلها.",
      },
      {
        title: "المدفوعات وتحويلات الدولار: تحقّق قبل أي وعد",
        body: "[نقلت وكالة الأنباء العراقية (واع) بيانًا للبنك المركزي العراقي](https://ina.iq/en/economy/37417-cbi-we-have-achieved-a-great-achievement-in-abroad-remittance.html) عن اكتمال الانتقال من منصة التحويلات الخارجية الإلكترونية إلى عمل المصارف عبر بنوكها المراسلة في نهاية 2024. لا يثبت هذا الإعلان توافر التحويل لدى كل مصرف أو لكل غرض. اسأل مصرفك عن المتطلبات الحالية للتحويل المقصود، وجهّز الفواتير والعقود وأدلة مصدر الأموال إذا طُلبت، وخذ احتمال التدقيق الإضافي والتأخير في الحسبان. راجع [الباقات الحالية](/packages) لمعرفة المساعدة المشمولة في طلب الحساب، ثم أكّد أهليتك معنا قبل الدفع. يخضع فتح الحساب أو تفعيل بوابة الدفع لقرار المزوّد بعد تقييم الأهلية. ولا نضمن حسابًا أو بوابة دفع أو مسار تحويل من العراق أو إليه.",
      },
      {
        title: "لا تفصل التأسيس عن المشورة المحلية",
        body: "قبل اختيار الهيكل، اطلب مشورة مهنية بشأن التزامات الشركة في بريطانيا ووضع نشاطك في العراق، بما يناسب مكان إقامتك وإدارة العمل. لا تعتمد على شهادة التأسيس لتحديد المعاملة الضريبية للدخل أو الراتب أو توزيعات الأرباح. هذه الصفحة إرشاد عام، وليست رأيًا قانونيًا أو ضريبيًا خاصًا بحالتك.",
      },
      {
        title: "مثال افتراضي، ليس قصة عميل",
        body: "لنفترض أن مصممة مقيمة في أربيل، ولديها عملاء في الإمارات وأوروبا، تفكر في التعاقد باسم شركة بريطانية. تبدأ بإرسال وصف النشاط ومكان مزاولته ودول العملاء والمدفوعات المتوقعة لطلب مراجعة الملاءمة. وقد تُطلب منها لاحقًا مستندات هوية وعنوان عبر القناة المخصصة. ومن المسائل التي ينبغي توضيحها: هل يتطلب نشاطها تسجيلًا لدى الجهات المختصة في إقليم كردستان، وهل يقبل مصرفها التحويلات المقصودة؟ يمكنها طلب المشورة المحلية وإجابة مصرفها قبل اتخاذ القرار. هذا سيناريو افتراضي فقط؛ لا يفيد اكتمال أي فحص أو قبول الحالة أو تأكيد أهلية حساب.",
      },
      {
        title: "اطلب مراجعة الملاءمة قبل الدفع",
        body: "أرسل لنا نشاطك، ومدينتك ومحافظتك، ودول عملائك، ومسار الأموال المتوقع. نراجع هذه المعلومات لتحديد إمكان المساعدة والخطوات المناسبة، وقد نطلب تفاصيل إضافية. المراجعة ليست ضمانًا للتأسيس أو قبول الحساب، ولا تعني رفضًا تلقائيًا للحالات المرتبطة بالعراق. ابدأ من [الرئيسية](/) ثم راجع [الباقات الحالية](/packages) للنطاق والأسعار، و[مسار Stripe](/stripe-path) بعد الحساب إن لزم. واتساب: ‎+44 7418 316616 — [تواصل مع Eteform](https://wa.me/447418316616).",
      },
    ],
    sectionsEn: [
      {
        title: "Why we review Iraq-linked cases first",
        body: "UK sanctions do not impose a blanket prohibition on company formation for everyone living in Iraq. Nationality or residence alone does not determine whether a case is eligible. The UK's [Iraq sanctions regime](https://www.gov.uk/government/publications/iraq-sanctions-guidance) is targeted: it covers designated persons and asset freezes, military and security goods, and illegally removed Iraqi cultural property. Iraq-linked persons can also appear under other UK regimes, such as counter-terrorism and Iran-related sanctions, so we check the full [UK Sanctions List](https://www.gov.uk/government/publications/the-uk-sanctions-list), not just one regime. US measures can also affect payments, particularly US-dollar transfers. OFAC runs an [Iraq-related sanctions programme](https://ofac.treasury.gov/sanctions-programs-and-country-information/iraq-related-sanctions). Banks and payment providers apply their own compliance requirements and acceptance policies. The programme does not mean every Iraq-linked transfer is refused, nor does it establish that a particular transfer will be accepted. Company formation and identity verification do not provide clearance to bypass sanctions. We do not provide services in breach of applicable sanctions on designated persons or entities they own or control, or accept concealment of beneficial ownership or actual control. Some activities may require specialist legal advice before we can determine whether to proceed.",
      },
      {
        title: "Registration with federal authorities and in the Kurdistan Region of Iraq",
        body: "The Kurdistan Region is part of Iraq, but registration procedures and the competent authorities can differ by location. In Baghdad and governorates under federal administration, the Ministry of Trade's [Companies Registration Department](https://tasjeel.mot.gov.iq/en/index.html) handles Iraqi companies and branches of foreign companies. In the Kurdistan Region, the Ministry of Trade and Industry's General Directorate of Companies Registration uses its own online business registration system, with offices in Erbil, Sulaymaniyah and Duhok. We have not confirmed whether automatic cross-registration and local recognition apply. Ask the competent authority or a local adviser for the requirements where you actually operate. A UK Ltd does not remove a local registration or licence your activity may need.",
      },
      {
        title: "Prepare Arabic, Kurdish and English documents consistently",
        body: "Passport: use the Latin-script spelling from your passport everywhere. Keep that spelling consistent across forms. Names across documents: your full name in Arabic or Kurdish may differ in length or order from the passport. Point out the difference before filing, and never edit a document image. Residential address: use your real address in Iraq, with governorate, district, neighbourhood and any nearest landmark used in formal letters. Keep the original wording alongside the English version. Ask which document is acceptable before you rely on a bill or statement. Activity: describe exactly what you sell and to whom, preferably with a website, portfolio or sample contracts. Source of funds: keep records explaining the capital and expected income. Do not overstate your activity. The Iraqi national card, civil status ID, nationality certificate or birth certificate may help explain your identity or your name. We do not describe any of them as accepted for Companies House verification unless the verifier confirms it in your case.",
      },
      {
        title: "Companies House identity verification",
        body: "[Companies House](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house) requires directors and people with significant control to verify their identities. Eteform is a registered ACSP, supervised by HMRC for anti-money laundering (XTML00000224050), and can verify someone living in any country. That route makes verification possible from abroad. It does not mean every application will be approved. Eteform supports ACSP verification for all nationalities, including passports without an electronic chip, subject to document checks. Being eligible for that route is not sanctions clearance or a guarantee that your ID will be accepted. Our AML and sanctions screening, and any request for more documents, still apply. See our [identity verification service](/identity-verification).",
      },
      {
        title: "Legalisation: Iraq is not in the Apostille Convention",
        body: "Iraq does not appear on the HCCH [Apostille Convention status table](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41). The UK is a party. An Iraqi document therefore cannot be \"apostilled\" for the UK under that Convention. The UK [Legalisation Office](https://www.gov.uk/get-document-legalised) can attach an apostille to an eligible UK document, such as a Companies House certificate. An apostille alone does not guarantee acceptance in Iraq. Get the Iraqi recipient’s requirements in writing and confirm any additional legalisation chain with the Iraqi consular mission before paying fees. Do not assume a standard route or guaranteed turnaround. The UK legalisation service does not legalise documents issued in Iraq. Ask the UK recipient which format, translation and legalisation it accepts.",
      },
      {
        title: "Payments and US-dollar transfers: check before you promise anything",
        body: "[The Iraqi state news agency INA reported a Central Bank of Iraq statement](https://ina.iq/en/economy/37417-cbi-we-have-achieved-a-great-achievement-in-abroad-remittance.html) that the transition from its electronic foreign-transfer platform to banks working through their correspondent banks was completed at the end of 2024. This announcement does not establish availability at every bank or for every purpose. Ask your bank about the current requirements for your intended transfer. Prepare invoices, contracts and source-of-funds evidence if requested, and allow for additional checks and delays. Check the [current packages](/packages) for the account-application assistance included, then confirm your eligibility with us before paying. Opening an account or activating a payment gateway remains the provider’s decision following its eligibility assessment. We do not guarantee an account, payment gateway or transfer route to or from Iraq.",
      },
      {
        title: "Take local advice alongside formation advice",
        body: "Before choosing a structure, seek professional advice on your company’s UK obligations and your business position in Iraq, taking account of where you live and manage the work. Do not rely on an incorporation certificate to determine the tax treatment of income, salary or dividends. This page is general guidance, not legal or tax advice for your circumstances.",
      },
      {
        title: "A hypothetical example, not a client story",
        body: "Suppose a designer living in Erbil, with clients in the UAE and Europe, is considering contracts through a UK company. They start by describing their activity, where they work, their customers’ countries and expected payments to request a suitability review. Identity and address documents might subsequently be requested through the designated channel. Questions to clarify include whether their activity requires registration with the relevant Kurdistan Region authorities and whether their bank accepts the intended transfers. They can seek local advice and their bank’s response before deciding. This is a hypothetical scenario only: no screening, case acceptance or account eligibility is represented as complete or confirmed.",
      },
      {
        title: "Request a suitability review before paying",
        body: "Send us your activity, city and governorate, your customers' countries and your expected money flow. We review these details to determine whether we can help and which steps are appropriate; further information may be needed. A review does not guarantee formation or account acceptance, and does not mean automatic rejection of Iraq-linked cases. Start on the [homepage](/), then check [current packages](/packages) for scope and pricing, and the [Stripe path](/stripe-path) after an account if needed. WhatsApp: +44 7418 316616 — [Contact Eteform](https://wa.me/447418316616).",
      },
    ],
    faqsAr: [
      {
        id: "iraq-copy-faq-1",
        question: "هل يمكنني تأسيس شركة بريطانية وأنا مقيم في العراق؟",
        answer: "الإقامة في العراق ليست حظرًا شاملًا على التأسيس. ابدأ بطلب مراجعة يدوية لملاءمة الخدمة؛ إذ يتوقف إمكان المتابعة على النشاط والملكية والمستندات وفحوص العقوبات ومكافحة غسل الأموال، لا على الجنسية أو الإقامة وحدهما.",
      },
      {
        id: "iraq-copy-faq-2",
        question: "هل أحتاج تسجيلًا في بغداد أو أربيل أيضًا؟",
        answer: "يعتمد ذلك على مكان نشاطك المحلي وطبيعته. تختلف جهات التسجيل وإجراءاتها بين الإدارة الاتحادية وإقليم كردستان داخل العراق. تأكّد من الجهة المختصة أو محامٍ محلي، ولا تفترض أن الشركة البريطانية تغطي المتطلبات المحلية.",
      },
      {
        id: "iraq-copy-faq-3",
        question: "هل يكفي جواز سفري العراقي غير المزود بشريحة إلكترونية؟",
        answer: "يدعم مسار ACSP لدينا جوازات السفر غير المزودة بشريحة إلكترونية لجميع الجنسيات، بما فيها العراقية، رهنًا بفحص المستندات. لا يعني ذلك أن الجواز وحده يكفي؛ فقد تُطلب أدلة إضافية، والقبول غير مضمون.",
      },
      {
        id: "iraq-copy-faq-4",
        question: "هل أستخدم البطاقة الوطنية بدل الجواز؟",
        answer: "لا تعتمد عليها ما لم يؤكد المُحقِّق قبولها في حالتك. قد تفيد في تفسير اختلافات الاسم أو دعم بيانات الهوية، لكنها ليست بديلًا مقبولًا تلقائيًا.",
      },
      {
        id: "iraq-copy-faq-5",
        question: "هل يمكن تصديق مستندات شركتي البريطانية بأبوستيل لاستخدامها في العراق؟",
        answer: "يمكن إرفاق أبوستيل بمستند بريطاني مؤهل، لكن العراق ليس طرفًا في الاتفاقية، فلا تفترض أنه يكفي. اطلب متطلبات الجهة المستلمة مكتوبة، وتأكّد من أي تصديق قنصلي إضافي ومدته قبل الطلب.",
      },
      {
        id: "iraq-copy-faq-6",
        question: "هل تساعدني الشركة البريطانية على استلام الدولار؟",
        answer: "ليس تلقائيًا. تقرر البنوك والمزودون بناءً على الفحص ونشاطك ومستنداتك، وقد تخضع التحويلات لتدقيق إضافي وتأخير.",
      },
    ],
    faqsEn: [
      {
        id: "iraq-copy-faq-1",
        question: "Can I form a UK company if I live in Iraq?",
        answer: "Living in Iraq is not a blanket bar to formation. Start by requesting a manual suitability review. Whether we can proceed depends on the activity, ownership, documents, sanctions and AML checks, not nationality or residence alone.",
      },
      {
        id: "iraq-copy-faq-2",
        question: "Do I need to register in Baghdad or Erbil as well?",
        answer: "That depends on where and how you operate locally. Registration authorities and procedures differ between the federal administration and the Kurdistan Region within Iraq. Confirm with the competent authority or a local lawyer; do not assume a UK company covers local requirements.",
      },
      {
        id: "iraq-copy-faq-3",
        question: "Is my Iraqi passport without an electronic chip enough?",
        answer: "Our ACSP route supports passports without an electronic chip for all nationalities, including Iraqi nationals, subject to document checks. That does not mean a passport alone is enough: more evidence may be requested, and acceptance is not guaranteed.",
      },
      {
        id: "iraq-copy-faq-4",
        question: "Can I use my national card instead of a passport?",
        answer: "Do not rely on it unless the verifier confirms it in your case. It may help explain name differences or support identity details, but it is not automatically an accepted substitute.",
      },
      {
        id: "iraq-copy-faq-5",
        question: "Can my UK company documents be apostilled for use in Iraq?",
        answer: "An eligible UK document can receive an apostille, but Iraq is not a Convention party, so do not assume it is sufficient. Get the recipient’s requirements in writing and confirm any additional consular legalisation and its timing before ordering.",
      },
      {
        id: "iraq-copy-faq-6",
        question: "Will a UK company help me receive US dollars?",
        answer: "Not automatically. Banks and providers decide based on screening, your activity and your documents. Transfers may face additional checks and delays.",
      },
    ],
  },

  turkey: {
    h1Ar: "شركة UK Ltd من تركيا: دليل عملي للمؤسسين",
    h1En: "Forming a UK company from Türkiye: a practical guide for founders",
    metaAr: "دليلك لتسجيل شركة Ltd وأنت في تركيا: التسجيل المحلي، والاسم في جواز السفر، والتحقق عبر ACSP، والأبوستيل، وحصيلة الصادرات والضرائب في البلدين.",
    metaEn: "Forming a UK Ltd while living in Türkiye? Understand Turkish registration, passport names, ACSP checks, apostilles, export proceeds and UK–Türkiye tax obligations.",
    leadAr: "تختلف احتياجات مطوّر في إسطنبول يبيع اشتراكات برمجية عن احتياجات وكالة تصميم في إزمير تتفاوض على عقد بريطاني، أو تاجر يصدّر سلعًا من تركيا. ابدأ بالغرض التجاري: أي جهة ستوقّع العقود، وتنفّذ العمل، وتملك حقوق الملكية الفكرية، وتتلقى المدفوعات؟ ينبغي أن يدعم تأسيس الشركة البريطانية هذا الهيكل، لا أن يحجب المكان الحقيقي الذي يُدار منه النشاط. تقدّم Eteform خدمات تأسيس الشركات البريطانية والتحقق من الهوية. ابدأ العرض التجاري من [الرئيسية](/)، ثم قارن [الباقات الحالية](/packages) و[خدمة التحقق من الهوية](/acsp) قبل اختيار المسار. ولا يضمن التأسيس فتح حساب بنكي أو حساب دفع، أو الحصول على ترخيص تركي، أو اكتساب حق في الهجرة أو الإقامة.",
    leadEn: "A developer in Istanbul selling software subscriptions, an Izmir design agency negotiating a British contract, and a Turkish goods exporter have different reasons to consider a UK private limited company. Start with the commercial purpose: which entity will sign contracts, perform the work, own the intellectual property and receive payments? A UK registration should support that structure, not conceal where the business operates. Eteform supports UK company formation and identity verification. Start the commercial overview on the [homepage](/), then compare the [current packages](/packages) and [identity-verification service](/acsp) before choosing. Formation does not guarantee a bank or payment account, Turkish licensing, or immigration rights.",
    sectionsAr: [
      {
        title: "الشركة البريطانية لا تحل محل النشاط التركي",
        body: "تُسجّل الشركة البريطانية الخاصة المحدودة، UK Ltd، لدى Companies House. أما في تركيا، فإن limited şirket، أي الشركة ذات المسؤولية المحدودة، وanonim şirket، أي الشركة المساهمة، شكلان قانونيان مستقلان ينظمهما قانون التجارة التركي رقم 6102. وتشرح [وزارة التجارة التركية](https://ticaret.gov.tr/ic-ticaret/sirketler/sirket-bilgiler) خصائصهما وإجراءات تسجيلهما؛ فلا يصح التعامل مع هذه المسميات وكأنها اسم تركي للشركة البريطانية نفسها. ترتبط إجراءات التأسيس التركية بالسجل التجاري ونظام MERSİS، وتُنشر الإعلانات القانونية في [جريدة السجل التجاري التركي](https://ticaretsicil.gov.tr/). ولا تنشئ شهادة Companies House شركة تركية، ولا تسجّل فرعًا تركيًا تلقائيًا. كذلك لا تكفي ملكية شركة بريطانية لاستيفاء التزامات النشاط الذي يُمارَس فعليًا داخل تركيا. إذا كان لديك نشاط تركي قائم، فحدّد علاقته بالشركة البريطانية المقترحة قبل نقل عقود العملاء إليها. ناقش مع محاسب تركي مؤهل، mali müşavir، التسجيل المحلي والفوترة والموظفين وأي تراخيص قطاعية. وهذه المراجعة مهمة لوكالة برمجيات تنفّذ أعمالها من تركيا، مثلما هي مهمة لتاجر السلع، حتى إن كان العملاء جميعًا خارج البلاد. وتسمح [الإرشادات البريطانية](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries) بأن يقيم المدير خارج بريطانيا، مع ضرورة وجود مكتب مسجّل مناسب في نطاق تسجيل الشركة داخل المملكة المتحدة. لكن عنوان المراسلات لا يثبت أن الإدارة أو تنفيذ العمل يجريان في ذلك العنوان، ولا يمنح مالك الشركة حق الدخول أو العمل في بريطانيا.",
      },
      {
        title: "كتابة الاسم: ابدأ بجواز سفرك",
        body: "راجع حقول الاسم في جواز سفرك الفعلي، بما فيها المنطقة المقروءة آليًا، MRZ. لا تنشئ «اسمًا إنجليزيًا» بحذف علامات الحروف التركية أو باتباع جدول تحويل منشور على الإنترنت. إذا اختلف الاسم الظاهر في صفحة البيانات عن صيغة المنطقة المقروءة آليًا، فاعرض الصيغتين على جهة التحقق، واتفق معها على تعبئة حقول الطلب قبل إرساله. وقارن ذلك بكشف الحساب والمستندات الأقدم. وضّح اختلاف التهجئة أو تغيير الاسم بمستند داعم، لا بتعديل صورة الوثيقة. ويلزم [معيار Companies House للتحقق](https://www.gov.uk/guidance/how-to-meet-companies-house-identity-verification-standard) جهة التحقق بالتأكد من الاسم وتاريخ الميلاد، وبإجراء فحوص إضافية عند الحاجة؛ لكنه لا يضع قاعدة عامة لتحويل كل حرف تركي في جميع الطلبات.",
      },
      {
        title: "مستندات الهوية والتحقق عبر ACSP",
        body: "تفرض [Companies House](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house) تحقق الهوية على المديرين والأشخاص ذوي السيطرة الجوهرية PSC، مع ربط الهوية بكل دور وفق متطلباته. ليس كل مساهم شخصًا ذا سيطرة تلقائيًا؛ تُراجع حقوقه ووضعه الفعلي. جهّز للمراجعة الأولية: جواز السفر وأدلة هوية واضحة غير معدّلة. الاسم الكامل والأسماء السابقة وتاريخ الميلاد وعنوان السكن، وسجل العناوين خلال الاثني عشر شهرًا الماضية، وبريدك الإلكتروني الخاص. المستندات المساندة التي تطلبها جهة التحقق، مثل كشف حساب أو فاتورة خدمات مستوفية للشروط. بيانات المديرين والمساهمين وتوزيع الأسهم والأشخاص ذوي السيطرة الجوهرية، ووصف النشاط ومواقع العملاء. يلتزم مزوّد خدمات الشركات المعتمد، ACSP، بمعيار Companies House؛ ولا يعني اعتماده أن كل مستند مقبول. ففي مسار الفحص البشري يطلب المعيار وثيقتين مؤهلتين: وثيقتين لإثبات الهوية تحملان صورة شخصية من المجموعة A، أو وثيقة منها وأخرى من المجموعة B. ويجب على المقيم خارج بريطانيا تقديم وثيقة حكومية واحدة على الأقل. أكّد مجموعة المستندات المطلوبة قبل طلب ترجمتها. وإذا كان جوازك غير بيومتري، فناقش المسار المتاح بدل افتراض قبول الملف أو رفضه تلقائيًا. توفّر Eteform دعم التحقق عبر ACSP لجميع الجنسيات، بما يشمل حاملي جوازات السفر غير المزودة بشريحة، بشرط صلاحية المستندات وكفاية الأدلة واجتياز الفحوص المطلوبة، دون ضمان نجاح التحقق.",
      },
      {
        title: "الإقامة والجنسية والعقوبات: فحوص منفصلة",
        body: "يحتاج المؤسس المقيم في تركيا من غير مواطنيها إلى مراجعة فردية للعقوبات والمستندات وأهلية الخدمة قبل المتابعة. فالعنوان التركي أو تصريح الإقامة لا يُعدّ موافقة امتثال، وإمكان تأسيس الشركة قانونًا يختلف عن قرار مزوّد الخدمة بقبول الطلب. تشمل المراجعة [قائمة العقوبات البريطانية](https://www.gov.uk/government/publications/the-uk-sanctions-list) والقواعد المتعلقة بالمالكين والمسيطرين والأطراف المتعاملة والنشاط ومسار المدفوعات. وتظل الشركات البريطانية خاضعة للعقوبات البريطانية عندما تعمل خارج البلاد. كما تستلزم القيود المالية التركية مراجعة مستقلة؛ إذ ينشر [مجلس التحقيق في الجرائم المالية، MASAK، قرارات تجميد الأصول](https://masak.hmb.gov.tr/bkk-ile-malvarliklari-dondurulanlar). ولا يحل انتقال المؤسس أو مرور التحويل عبر تركيا محل هذه الفحوص، ولا يكفي البحث عن الاسم وحده لحسم مسائل الملكية والسيطرة أو قيود الخدمات والسلع.",
      },
      {
        title: "الأبوستيل: حدّد متطلبات الجهة المستقبِلة أولًا",
        body: "يسجّل [جدول الحالة الرسمي لدى مؤتمر لاهاي](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41) سريان اتفاقية الأبوستيل لتركيا منذ 29 سبتمبر 1985، وللمملكة المتحدة منذ 24 يناير 1965. وقد صدّقت الدولتان على الاتفاقية. إذا طلبت جهة في تركيا شهادة شركتك البريطانية، فاسألها هل تحتاج الأصل أم نسخة مصدقة، وأبوستيل ورقيًا أم إلكترونيًا مقبولًا لديها، وترجمة تركية. يفحص [مكتب التصديق البريطاني](https://www.gov.uk/get-document-legalised) التوقيع أو الختم في المستند المؤهل ويضيف شهادة الأبوستيل. ولا يصدّق المستندات الصادرة من تركيا؛ فهذه تتبع إجراءات بلد إصدارها. والأبوستيل يوثّق التوقيع أو الختم المعني، ولا يثبت أهلية الشركة لفتح حساب.",
      },
      {
        title: "الحسابات وحصيلة الصادرات والسلع",
        body: "اعتبر أهلية الحساب قرارًا مستقلًا عن التأسيس. راجع متطلبات المزوّد المقترح في ضوء المالكين والإقامة والنشاط والمعاملات المتوقعة، قبل بناء نموذج العمل على إمكان استخدامه. ولا تجعل إصدار شهادة الشركة بديلًا عن مراجعة شروط استقبال المدفوعات. ونساعدك، ضمن نطاق الخدمة المتفق عليه، في تجهيز طلب WorldFirst وتقديمه؛ ويحدّد المزوّد الأهلية والعملات المتاحة ومسارات التحويل إلى تركيا، دون ضمان فتح الحساب. لبوابات الدفع بعد الحساب راجع [مسار Stripe](/stripe-path). من إسطنبول أو إزمير كثيراً ما يتعثّر الملف إذا اختلف وصف النشاط عن Companies House أو قُدّم Stripe قبل حساب الأعمال — لا نعد بموافقة. وفي تصدير السلع من تركيا، حدّد المصدّر ونسّق الفواتير التجارية والبيان الجمركي ومسار التحصيل. تشرح [إرشادات وزارة التجارة بالإنجليزية](https://trade.gov.tr/customs-formalities/frequently-asked-questions/export-regime) التصريح لدى الجمارك وضوابط التصدير؛ ولا تلغي الفاتورة البريطانية هذه الإجراءات. ويعالج [تعميم الصادرات الصادر عن البنك المركزي التركي](https://www.tcmb.gov.tr/wps/wcm/connect/e90670f7-fc2e-453c-acd3-88098334b484/%C4%B0hracat+Genelgesi_Temmuz_2026.pdf?MOD=AJPERES) إعادة حصيلة الصادرات وتوثيقها، ويضع لها مهلة عامة قصوى قدرها 180 يومًا من التصدير الفعلي، مع استثناءات وترتيبات خاصة، ويعرّف شهادة قبول حصيلة التصدير، İBKB. قبل تغيير الجهة المصدرة للفواتير أو حساب التحصيل، اطلب من البنك التركي تصنيف المعاملة وتحديد المهل والاستثناءات ومتطلبات تحويل العملة المنطبقة عليها. ولا تطبّق قواعد صادرات السلع تلقائيًا على إيرادات البرمجيات أو الاستشارات؛ فمعاملتها تحتاج إلى مراجعة تخصها. راجع أيضاً [الحسابات البنكية](/uk-banking).",
      },
      {
        title: "الضرائب والالتزامات البريطانية المستمرة",
        body: "تميّز المادة الثالثة من [قانون ضريبة الشركات التركي رقم 5520](https://www.mevzuat.gov.tr/mevzuatmetin/1.5.5520.pdf) بين المؤسسات التي يقع مركزها القانوني أو مركز أعمالها في تركيا، وتلك التي يقع كلا المركزين لها خارجها. لذلك تستدعي إدارة شركة بريطانية من تركيا مراجعة ضريبية، إلى جانب بحث وجود منشأة تركية والوضع الضريبي الشخصي للمؤسس. وقد دخلت [اتفاقية تجنب الازدواج الضريبي بين البلدين](https://www.gov.uk/government/publications/turkey-tax-treaties) حيز النفاذ في 26 أكتوبر 1988. وهي ليست إعفاءً شاملًا؛ بل يطبّق المختص أحكام الإقامة والمنشأة وتخفيف الازدواج على الوقائع الفعلية. وخطّط لتقديم الحسابات السنوية وبيان التأكيد إلى Companies House. أما [إقرار ضريبة الشركات](https://www.gov.uk/company-tax-returns) فيلزم تقديمه عند صدور إشعار من HMRC يطلبه، ولو حققت الشركة خسارة أو لم تستحق عليها ضريبة شركات. ولا تخلط بين انخفاض النشاط أو السكون وبين الإعفاء من متطلبات الإقرار.",
      },
      {
        title: "مثال افتراضي لمسار المستندات",
        body: "تفكّر «إليف»، وهي مطوّرة تقيم في إزمير، في شركة بريطانية للعقود الخارجية. تقارن حقول اسمها في جوازها الصادر بكشف الحساب، وتطلب من ACSP معالجة أي اختلاف، ثم تراجع الإدارة والفوترة مع محاسب تركي. وإذا طلبت مؤسسة تركية لاحقًا شهادة الشركة البريطانية، تحصل إليف على متطلبات التصديق والترجمة الدقيقة قبل طلب الأبوستيل. هذا مثال توضيحي، وليس نتيجة لعميل حقيقي.",
      },
      {
        title: "خطّط لطلبك",
        body: "ابدأ من [الرئيسية](/)، ثم قارن [الباقات](/packages)، و[خطوات التسجيل](/uk-company-formation) عند الحاجة. أو [تواصل مع Eteform](/contact) موضحًا بلد الإقامة والجنسية وطبيعة النشاط قبل الدفع. واتساب: +44 7418 316616 — [تواصل مع Eteform](https://wa.me/447418316616).",
      },
    ],
    sectionsEn: [
      {
        title: "A UK Ltd does not replace a Turkish business",
        body: "A UK Ltd is registered with Companies House. In Türkiye, limited şirket and anonim şirket are distinct company forms under Commercial Code No. 6102: respectively, a limited liability company and a joint-stock company. The [Ministry of Trade's company guidance](https://ticaret.gov.tr/ic-ticaret/sirketler/sirket-bilgiler) describes their legal characteristics and registration procedures. Turkish incorporation uses the trade registry and MERSİS; statutory notices appear in the [Turkish Trade Registry Gazette](https://ticaretsicil.gov.tr/). These are not alternative names for Companies House, and a UK certificate does not create a Turkish company or register a Turkish branch. If you already have a Turkish business, map its relationship with the proposed UK company before moving customer contracts. Ask a Turkish accountant, or mali müşavir, about local registration, invoicing, staff and any sector permissions. A software agency delivering work from Türkiye should examine these issues just as a goods trader should. [UK guidance permits directors to live abroad](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries). The company nevertheless needs an appropriate registered office in its UK registration jurisdiction. A correspondence address is not evidence that the work or management takes place there.",
      },
      {
        title: "Passport names: use the document, not a conversion rule",
        body: "Check the name fields on your actual issued passport, including its machine-readable zone (MRZ). Do not create an “English name” by removing Turkish marks or applying an internet transliteration table. If the visible name and MRZ differ, show both to the identity checker and agree how the application fields should be completed before submission. Also compare your bank statement and any earlier identity documents. Explain spelling differences or a name change with supporting evidence rather than editing a document image. The [Companies House verification standard](https://www.gov.uk/guidance/how-to-meet-companies-house-identity-verification-standard) requires evidence confirming the person's name and date of birth, with additional checks where necessary. It does not establish a universal Turkish-letter conversion rule for every application.",
      },
      {
        title: "Identity checks and documents",
        body: "[Companies House requires identity verification](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house) for directors and people with significant control (PSCs), with the verified identity linked to each relevant role. Not every shareholder is a PSC; rights and circumstances matter. Prepare the following for an initial review: Your passport and clear, unaltered evidence of identity. Full and former names, date of birth, home address, the previous 12 months' address history and your own email address. Supporting documents requested by the checker, such as an eligible bank statement or utility bill. Proposed directors, shareholders, share allocation, people with significant control, and a clear account of the business and customer locations. An Authorised Corporate Service Provider (ACSP) must meet Companies House's verification standard; registration alone does not make every document acceptable. Under its manually checked route, the standard requires two eligible documents: two Group A photographic documents, or one Group A document plus one Group B document. A person outside the UK must provide at least one government-issued document. Confirm the combination before ordering translations. A non-biometric passport is a reason to discuss the available route, not a promise that a particular file will pass. Eteform supports ACSP verification for all nationalities, including chipless passports, subject to valid documents, sufficient evidence and required checks, without guaranteeing a successful outcome.",
      },
      {
        title: "Residence, nationality and sanctions are separate checks",
        body: "Non-Turkish founders living in Türkiye need an individual assessment of sanctions, documents and service eligibility before proceeding. A Turkish address or residence permit is not clearance, and the legal ability to incorporate is separate from a provider's decision to accept an application. Check the [UK Sanctions List](https://www.gov.uk/government/publications/the-uk-sanctions-list) and the rules relevant to the owners, controllers, counterparties, activity and payment route. UK companies remain subject to UK sanctions when operating abroad. Turkish financial restrictions also require attention: [MASAK publishes asset-freezing decisions](https://masak.hmb.gov.tr/bkk-ile-malvarliklari-dondurulanlar). Relocating a founder or routing a payment through Türkiye does not replace these checks. A name-list search alone does not resolve ownership, control or restrictions on services and goods.",
      },
      {
        title: "Apostilles: establish the destination requirement first",
        body: "The [HCCH status table](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41) records the Apostille Convention in force for Türkiye from 29 September 1985 and the UK from 24 January 1965. Both countries ratified the Convention. For a UK company certificate requested in Türkiye, ask the receiving institution whether it requires an original or certified copy, a paper apostille or accepted electronic version, and a Turkish translation. The [UK Legalisation Office](https://www.gov.uk/get-document-legalised) checks signatures, stamps or seals and attaches an apostille to eligible UK documents. It does not legalise Turkish-issued documents; those follow the issuing country's process. An apostille authenticates the relevant signature or seal, not a company's suitability for an account.",
      },
      {
        title: "Accounts, export proceeds and goods",
        body: "Treat account eligibility as a separate decision from formation. Review the proposed provider's requirements against your actual owners, residence, activity and expected transactions before building the business around it. Within the agreed service scope, we help prepare and submit a WorldFirst application; WorldFirst decides eligibility, available currencies and payment routes to Türkiye, and opening an account is not guaranteed. For gateways after the account, see the [Stripe path](/stripe-path). From Istanbul or Izmir, files often stall when the activity description does not match Companies House or when Stripe is applied for before a business account exists — we do not promise approval. For Turkish goods exports, identify the exporter and keep the commercial invoices, customs declaration and payment trail consistent. The Ministry of Trade's [English export guidance](https://trade.gov.tr/customs-formalities/frequently-asked-questions/export-regime) explains declaration to customs and export controls. A UK invoice does not remove those procedures. The TCMB [Export Circular](https://www.tcmb.gov.tr/wps/wcm/connect/e90670f7-fc2e-453c-acd3-88098334b484/%C4%B0hracat+Genelgesi_Temmuz_2026.pdf?MOD=AJPERES) sets a general maximum of 180 days from actual export for bringing proceeds back, with exceptions and special arrangements, and defines the export proceeds acceptance certificate (İBKB). Before changing the invoicing entity or collection account, ask the Turkish bank to classify the transaction, identify applicable deadlines and exceptions, and confirm any conversion requirement. Do not apply goods-export rules automatically to software or consultancy receipts: their treatment needs its own review. See also [UK banking](/uk-banking).",
      },
      {
        title: "Tax and continuing UK filings",
        body: "Article 3 of Türkiye's [Corporate Tax Law No. 5520](https://www.mevzuat.gov.tr/mevzuatmetin/1.5.5520.pdf) distinguishes companies with a legal or business centre in Türkiye from those with both centres abroad. Managing a UK company from Türkiye therefore warrants review, alongside any Turkish establishment and the founder's personal tax position. The [UK–Türkiye double taxation agreement](https://www.gov.uk/government/publications/turkey-tax-treaties) entered into force on 26 October 1988. It is not a blanket exemption: an adviser must apply its residence, establishment and relief provisions to the facts. Plan annual accounts and confirmation statements for Companies House. A [Company Tax Return](https://www.gov.uk/company-tax-returns) is required when HMRC issues a notice to deliver one, even if there is a loss or no Corporation Tax payable. Dormancy and tax-return requirements must not be treated as interchangeable.",
      },
      {
        title: "A hypothetical document journey",
        body: "Elif, a developer based in Izmir, considers a UK Ltd for overseas contracts. She compares her issued passport's name fields with her bank statement, asks the ACSP to resolve any mismatch, and reviews management and invoicing with a Turkish accountant. If a Turkish institution later requests her UK company certificate, she obtains its exact certification and translation requirements before ordering an apostille. This is an illustration, not a client result.",
      },
      {
        title: "Plan your application",
        body: "Start on the [homepage](/), then compare [packages](/packages); filing steps are on [Companies House registration](/uk-company-formation). Or [contact Eteform](/contact) with your residence, nationality and business outline before payment. WhatsApp: +44 7418 316616 — [chat with Eteform](https://wa.me/447418316616).",
      },
    ],
    faqsAr: [
      {
        id: "turkey-copy-faq-1",
        question: "هل يمكنني إدارة شركة بريطانية وأنا مقيم في تركيا؟",
        answer: "نعم، مع استيفاء شروط أهلية المدير والتحقق من الهوية؛ فالإقامة في بريطانيا ليست شرطًا. لكن إدارة النشاط من تركيا تستلزم تقييم التسجيل والالتزامات الضريبية التركية، ولا يحل التأسيس البريطاني محل هذه المراجعة.",
      },
      {
        id: "turkey-copy-faq-2",
        question: "هل تخضع إيرادات البرمجيات لمهلة إعادة حصيلة صادرات السلع؟",
        answer: "لا تطبّق تلقائيًا الجدول الزمني الذي يقرره البنك المركزي التركي لصادرات السلع على اشتراكات البرمجيات أو أتعاب الاستشارات. اطلب من بنكك التركي تصنيف الإيرادات وفق قواعد السلع أو الخدمات ذات الصلة قبل تحديد أي مهلة أو التزام بتحويل العملة.",
      },
      {
        id: "turkey-copy-faq-3",
        question: "ماذا لو لم أكن مواطنًا تركيًا؟",
        answer: "تدعم Eteform التحقق عبر ACSP لجميع الجنسيات، بما يشمل الجوازات غير المزودة بشريحة، مع مستندات صالحة وأدلة هوية كافية. وتظل الجنسية والإقامة وصلات النشاط خاضعة لمراجعة فردية للعقوبات وأهلية الخدمة؛ فالدعم لا يضمن الأهلية أو الموافقة.",
      },
      {
        id: "turkey-copy-faq-4",
        question: "هل أستبدل الحروف التركية بنفسي؟",
        answer: "قارن حقول الاسم الظاهرة والمنطقة المقروءة آليًا، MRZ، في جوازك الصادر بدل ابتكار تهجئة مبسطة. واطلب من جهة التحقق حسم أي اختلاف بين الحقول والمستندات المساندة قبل تقديم الطلب.",
      },
      {
        id: "turkey-copy-faq-5",
        question: "هل الأبوستيل مطلوب دائمًا؟",
        answer: "اطلبه فقط إذا استلزمه الغرض من المستند؛ فالمستند البريطاني يتبع إجراءات بريطانيا، والمستند التركي يتبع إجراءات تركيا. وأكّد مسبقًا متطلبات الجهة المستقبِلة بشأن النسخة والأبوستيل والترجمة لتتجنب تكلفة مستندات غير لازمة أو مجهّزة بطريقة غير مناسبة.",
      },
      {
        id: "turkey-copy-faq-6",
        question: "هل تعني الاتفاقية الضريبية عدم دفع ضريبة في تركيا؟",
        answer: "لا؛ تنظم الاتفاقية حقوق فرض الضريبة وتخفيف الازدواج، ولا تعفي كل شركة بريطانية من الضرائب التركية. ويقيّم المختص الإدارة الفعلية والدخل المعني وأي منشأة تركية، إلى جانب الإقامة الضريبية للشركة والمؤسس، لتحديد المعاملة المناسبة.",
      },
    ],
    faqsEn: [
      {
        id: "turkey-copy-faq-1",
        question: "Can I be a director while living in Türkiye?",
        answer: "Yes, subject to director eligibility and identity checks; UK residence is not required. Managing the business from Türkiye still calls for a Turkish tax and registration assessment, which UK incorporation does not replace.",
      },
      {
        id: "turkey-copy-faq-2",
        question: "Do software receipts follow the goods-export repatriation deadline?",
        answer: "Do not automatically apply the TCMB goods-export timetable to software subscriptions or consultancy payments. Ask your Turkish bank to classify the receipts under the relevant goods or services rules before assigning a deadline or conversion requirement.",
      },
      {
        id: "turkey-copy-faq-3",
        question: "What if I am not a Turkish citizen?",
        answer: "Eteform supports ACSP verification for all nationalities, including chipless passports, with valid documents and sufficient identity evidence. Your nationality, residence and business connections still require individual sanctions and service checks; support does not guarantee eligibility or approval.",
      },
      {
        id: "turkey-copy-faq-4",
        question: "Should I replace Turkish letters myself?",
        answer: "Compare the visible name fields and MRZ on your issued passport rather than inventing a simplified spelling. Ask the checker to settle any difference between those fields and your supporting evidence before the application is filed.",
      },
      {
        id: "turkey-copy-faq-5",
        question: "Is an apostille always needed?",
        answer: "Only obtain one when required for the intended use: UK-issued documents follow the UK process, while Turkish-issued documents follow Türkiye's. Confirm the recipient's copy, apostille and translation requirements first to avoid paying for unnecessary or incorrectly prepared documents.",
      },
      {
        id: "turkey-copy-faq-6",
        question: "Does the tax treaty mean no Turkish tax?",
        answer: "No: the treaty coordinates taxing rights and relief rather than exempting every UK company from Turkish tax. An adviser must examine actual management, the income concerned, any Turkish establishment and the relevant company and personal residence positions.",
      },
    ],
  },
  palestine: {
    h1Ar: "شركة Ltd في المملكة المتحدة للمؤسس الفلسطيني",
    h1En: "Form a UK company as a Palestinian founder",
    metaAr: "دليل عملي للمؤسس الفلسطيني حول تأسيس UK Ltd، والتحقق من الهوية، والمستندات، والأبوستيل، ودعم طلب WorldFirst، وحدود ما تغيّره الشركة البريطانية.",
    metaEn: "Practical guide for Palestinian founders on UK Ltd formation, identity checks, documents, apostilles, WorldFirst application support and what a UK company does not change.",
    leadAr: "يعمل كثير من المستقلين والاستوديوهات الصغيرة في البرمجة والتصميم والترجمة والاستشارات، ويحتاجون كيانًا واضحًا للتعاقد مع عملاء في الخارج. وقد تمنح الشركة البريطانية المحدودة هذا النشاط إطارًا معروفًا للعقود والفوترة. لكنها لا تحسم الحساب البنكي ولا الضرائب المحلية ولا مسائل الهجرة، ولا تغني عن نصيحة تناسب وقائعك أنت. تنبيه: هذه الصفحة معلومات عامة وليست استشارة قانونية أو ضريبية أو استشارة هجرة. وكأي طلب آخر، يمر طلبك بالتحقق من الهوية وبمراجعة مخاطر وامتثال معتادة للأشخاص والنشاط المعني. ولا نضمن نتيجة لدى Companies House أو أي بنك أو مزوّد دفع.",
    leadEn: "Palestinian freelancers and small studios in software, design, translation and consulting often need a clear contracting entity for overseas clients. A UK private limited company can support contracts and invoicing. It does not settle banking, local tax or immigration, and it does not replace advice for your own facts. Important: this page is general information, not legal, tax or immigration advice. Like every order, yours goes through identity verification and a standard risk and compliance review for the people and activity involved. No outcome with Companies House, a bank or a payment provider is guaranteed.",
    sectionsAr: [
      {
        title: "المديرون والإقامة ومستند الإثبات",
        body: "توضح [إرشادات تعيين المديرين](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries) أن المدير لا يُشترط أن يقيم في المملكة المتحدة. وتظل الشركة بحاجة إلى [مكتب مسجل داخل المملكة المتحدة](https://www.gov.uk/limited-company-formation/company-address) وبريد إلكتروني مسجل تتم متابعته. هذه قواعد آلية التأسيس، ولا تحسم وحدها قبول مستندات هويتك في التحقق، ولا قبول البنك لملفك. والأفضل الفصل بين ثلاث مسائل: التأسيس والأدوار. هل يمكن تأسيس الشركة وتعيينك مديرًا أو مساهمًا وفق قواعد الشركات البريطانية والتحقق من الهوية لدى Companies House؟ فحص العقوبات ومكافحة غسل الأموال. يلتزم كل مزوّد خاضع للرقابة، ومنه Eteform، بفحص الأشخاص والملكية والنشاط. وتتضمن [قائمة العقوبات البريطانية](https://www.gov.uk/government/publications/the-uk-sanctions-list) أفرادًا وكيانات بأسمائهم — ومنها مثلًا حركة حماس بما فيها كتائب عز الدين القسام بموجب لوائح العقوبات البريطانية لمكافحة الإرهاب. ولا يوجد لدى المملكة المتحدة نظام عقوبات خاص بفلسطين يماثل حظرًا إقليميًا شاملًا؛ فالإدراج يخص أطرافًا بأسمائهم. ولا ينبغي فهم هذه القائمة على أنها تعامل الفلسطينيين بوصفهم جنسية، أو الحياة العادية في الضفة الغربية أو غزة أو القدس، كإدراج بحد ذاته. فالعبرة بالأشخاص أو الكيانات المدرجة فعلًا، وبالملكية والسيطرة، وبوقائع كل حالة. قوائم إقامة المزوّدين. لكل بنك أو مزوّد دفع قائمة دول إقامة يدعمها وسياسة مخاطر قد تتغير. والجنسية ليست مرادفًا لبلد الإقامة في تلك القوائم؛ فقد تختلف إجابة مؤسس في الشتات يحمل إقامة في بلد آخر عن إجابة من يقيم داخل فلسطين.",
      },
      {
        title: "المقيم في فلسطين والفلسطيني في الشتات",
        body: "يختلف الملف العملي بين من يقيم في الضفة الغربية أو غزة أو القدس، وبين فلسطيني يقيم في الأردن أو الخليج أو أوروبا أو غيرها ويحمل جوازًا أو إقامة أخرى. وكثيرًا ما ينظر المزوّدون إلى مكان إقامتك الفعلي ومكان إدارة العمل، لا إلى الجنسية وحدها. أفصح عن إقامتك الحقيقية وإقامتك الضريبية ومكان تنفيذ العمل، ولا تقدّم عنوان قريب ليبدو الملف كأنه من بلد آخر.",
      },
      {
        title: "التحقق من الهوية لدى Companies House",
        body: "يجب على المديرين والأشخاص ذوي السيطرة الجوهرية [التحقق من هويتهم](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house). ويمكن إتمام التحقق عبر مزوّد خدمات شركات معتمد (ACSP) من أي بلد، بمستندات من القائمة المعتمدة التي يطبّقها الوكيل. هذا المسار يتيح التحقق عن بُعد، لكنه ليس قبولًا تلقائيًا لكل مستند أو لكل متقدّم. وتدعم خدمة التأسيس والتحقق لدى Eteform المؤسسين من جميع الجنسيات، بما في ذلك جوازات السفر المقروءة آليًا بلا شريحة إلكترونية، رهنًا بفحص المستندات وبمراجعة الامتثال المعتادة. هذا نطاق خدمة مدعوم، لا ادّعاءً بقبول كل هوية قبولًا عامًا. والجواز الساري هو مستند السفر الذي نطلبه عادةً أولًا. ولا نعد بقبول جواز صادر عن السلطة الفلسطينية أو بطاقة هوية أو أي مستند آخر قبل مراجعته في حالتك. راجع [خدمة التحقق من الهوية](/identity-verification) لنطاق المساعدة الحالي — من غير أن تعامل الأسعار أو الأمثلة في الصفحة كوعد لملفك.",
      },
      {
        title: "كتابة الأسماء والترجمة وتطابق البيانات",
        body: "تُكتب الأسماء العربية بالحروف اللاتينية بأشكال متعددة، مثل Mohammad وMohammed وMuhammad، أو Abu Khalil وAbukhalil. وتقارن أنظمة التحقق هذه الصيغ بدقة، لذا: اعتمد التهجئة اللاتينية في السطر المقروء آليًا في جواز سفرك عند تسجيل المدير والمساهم؛ اكتب العنوان بصيغة ثابتة في الطلب وفي مستندات إثبات العنوان؛ أخبرنا قبل الطلب إذا اختلفت التهجئة بين مستنداتك لنناقش المستندات الداعمة المناسبة؛ إذا كان المستند بالعربية فقط وطلبته جهة ما، فقد تلزم ترجمة معتمدة.",
      },
      {
        title: "المستندات الفلسطينية ومسألة الأبوستيل",
        body: "لا تُدرج [جدول حالة اتفاقية لاهاي للأبوستيل لدى HCCH](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41) دولة فلسطين ضمن الدول الأطراف. وتظهر إسرائيل طرفًا على حدة؛ ولا يورَّث هذا الوضع للمستندات الصادرة عن جهات فلسطينية، ولا يفتح مسار أبوستيل لتلك المستندات. وإذا طلبت جهة بريطانية أو مزوّد توثيق مستند فلسطيني، فإن الطريق المناسب — عبر وزارة الخارجية والمغتربين الفلسطينية أو بعثة دبلوماسية أو مسار آخر تسمّيه الجهة المستلمة — يتوقف على نوع المستند وما تقبله تلك الجهة. نتحقق من ذلك حالة بحالة، ولا نفترض مسارًا واحدًا ثابتًا. أما في الاتجاه المعاكس، فيمكن توثيق المستندات البريطانية المؤهلة، مثل شهادة التأسيس، بالأبوستيل لدى [مكتب التوثيق البريطاني](https://www.gov.uk/get-document-legalised) إذا طلبت ذلك جهة في الخارج. وتوثيق المستندات الرسمي غير دليل الهوية لدى ACSP؛ فهما مسألتان منفصلتان.",
      },
      {
        title: "الحسابات والمدفوعات ودعم طلب WorldFirst",
        body: "تقرر البنوك ومؤسسات النقود الإلكترونية بشكل مستقل من تخدمه. ويهمّ بلد الإقامة في قائمة المزوّد، والملكية، والنشاط، والمستندات. والجنسية وحدها لا تحسم الأهلية. ضمن نطاق الباقة المتفق عليه يمكننا مساعدتك في إعداد وتقديم طلب WorldFirst. ويبقى القرار لـ WorldFirst أو لأي مزوّد آخر بعد فحصه. ولا نضمن الموافقة أو العملات أو المزايا أو مسار تحويل، ولا يمكننا تأكيد الأهلية قبل اكتمال ذلك الفحص. اطّلع على [الباقات الحالية](/packages) لمعرفة دعم الطلب المشمول، ثم أكّد وضعك معنا قبل أن تعتمد أي طريقة تحصيل. لبوابات الدفع بعد الحساب راجع [مسار Stripe](/stripe-path). أما استلام الأموال في حساب محلي داخل فلسطين، فاسأل بنكك أو مستشارًا مرخّصًا عما يطلبه. ولا نعرض في هذه الصفحة قواعد مصرفية أو صرف محلية عامة.",
      },
      {
        title: "ملاحظات عملية للضفة الغربية وغزة والقدس",
        body: "قد يختلف الاتصال بالإنترنت والبريد والوصول إلى المكاتب وإمكانية استخراج المستندات أو تجديدها بحسب المكان والوقت. وقد تطيل هذه العوامل العملية بعض الخطوات. أخبرنا بأي قيد يؤثر على تسليم المستندات أو المكالمات قبل الطلب، لنناقش ما هو واقعي في حالتك — بما في ذلك التحقق عن بُعد عبر المزوّد المعتمد وتسليم المستندات رقميًا متى أمكن. وقد يحمل من لهم صلة بالقدس تركيبات مختلفة من مستندات الهوية والإقامة عن غيرهم. نقيّم المستندات التي تحملها فعلًا، من غير افتراض ملف واحد للجميع.",
      },
      {
        title: "الضرائب والالتزامات المحلية",
        body: "تُعامل الشركة المؤسسة في المملكة المتحدة [عادةً بوصفها مقيمة ضريبيًا هناك](https://www.gov.uk/hmrc-internal-manuals/international-manual/intm120030)، وعليها تقديم الحسابات والإقرارات إلى Companies House وإلى HMRC حيث ينطبق ذلك. وقد يترتب على مكان إدارة الشركة ووضعك الضريبي الشخصي في فلسطين أو بلد إقامتك التزامات إضافية. وإذا كنت تمارس نشاطًا محليًا، فقد تنطبق قواعد تسجيل أو ترخيص محلية. استشر مختصًا مؤهلًا حيث تقيم؛ فلا توجد إجابة عامة تصلح للجميع.",
      },
      {
        title: "ما لا تمنحه الشركة البريطانية",
        body: "تأسيس شركة في المملكة المتحدة لا يمنحك تأشيرة أو إقامة أو حقًا في العمل داخلها؛ فزيارات العمل والعمل في المملكة المتحدة تخضع لقواعد الهجرة لا لتسجيل الشركات. كما أن الشركة البريطانية لا تغيّر وضعك القانوني في فلسطين.",
      },
      {
        title: "راجع الملاءمة على واتساب قبل الطلب",
        body: "لكل مؤسس ظروفه. راسلنا على واتساب [+44 7418 316616](https://wa.me/447418316616) واذكر بلد إقامتك والمستندات التي تحملها ونوع النشاط الذي تخطط له، ابدأ بالتأكد من ملاءمة الخدمة لك: سنخبرك بوضوح إن كنا نستطيع مساعدتك وأي خطوات تنطبق. وتبقى فحوص الهوية والمخاطر المطلوبة قائمة بعد الطلب. ابدأ العرض التجاري من [الرئيسية](/)، ثم قارن [الباقات](/packages).",
      },
    ],
    sectionsEn: [
      {
        title: "Directors, residence and evidence",
        body: "[UK guidance](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries) does not require directors to live in the UK. The company still needs a [UK registered office](https://www.gov.uk/limited-company-formation/company-address) and a monitored registered email. That describes formation mechanics — not whether your identity documents will pass verification, or whether a bank will onboard you. Keep three questions apart: Formation and roles. Can a UK company be formed with you as director or shareholder under UK company rules and Companies House identity verification? Sanctions and AML screening. Every regulated provider, including Eteform, screens people, ownership and activity. The [UK Sanctions List](https://www.gov.uk/government/publications/the-uk-sanctions-list) designates named individuals and organisations — for example Hamas, including the Izz al-Din al-Qassam Brigades, under UK counter-terrorism sanctions. The UK has no Palestine sanctions regime comparable to a comprehensive territorial embargo; listings apply to named parties. This list should not be misread as treating Palestinians as a nationality, or ordinary life in the West Bank, Gaza or Jerusalem, as itself a designation. Actual listed persons or organisations, ownership and control, and the facts of each case govern. Provider residence lists. Banks and payment providers set their own supported countries of residence. Citizenship alone is not the same as residence on those lists, and a diaspora founder with another country of residence may face a different answer from someone living in Palestine. Provider policy can change.",
      },
      {
        title: "Residents of Palestine and the diaspora",
        body: "A founder living in the West Bank, Gaza or Jerusalem and a Palestinian living in Jordan, the Gulf, Europe or elsewhere may hold different passports, IDs and proof of address. Providers often assess where you actually live and manage the business, not nationality on its own. Tell us your real residence, tax residence and where the work is done. Do not substitute a relative’s address to look like a different country profile.",
      },
      {
        title: "Identity verification with Companies House",
        body: "Directors and people with significant control must [verify their identity](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house). Verification through an Authorised Corporate Service Provider (ACSP) can be done from any country, using documents from the approved list the agent applies. That route makes remote verification possible. It is not automatic approval of every document or applicant. Eteform’s formation and identity service supports founders of all nationalities, including machine-readable passports without an electronic chip, subject to documentary checks and the usual compliance review. That is a supported route, not universal ID acceptance. A valid passport is the travel document we usually ask for first. We do not promise that a Palestinian Authority passport, an identity card or any other document will be accepted until it is reviewed in your case. See [identity verification](/identity-verification) for current scope — page prices and examples are not a promise for your file.",
      },
      {
        title: "Names, transliteration and consistent records",
        body: "Arabic names transliterate in several ways (Mohammad/Mohammed/Muhammad; Abu Khalil/Abukhalil). Verification systems compare spellings closely, so: use the exact Latin spelling in the machine-readable zone of your passport for director and shareholder records; keep your address wording consistent across proof-of-address papers and your application; if spellings differ between documents, tell us before you order so we can discuss supporting evidence; where a document is in Arabic only and a provider asks for it, a certified translation may be required.",
      },
      {
        title: "Documents issued in Palestine and the apostille question",
        body: "The [HCCH Apostille Convention status table](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41) does not list the State of Palestine as a contracting party. Israel appears separately as a party; that status is not inherited by Palestinian-issued documents and creates no apostille route for papers issued by Palestinian authorities. If a UK body or provider asks for a Palestinian-issued document to be legalised, the channel — Ministry of Foreign Affairs and Expatriates, a diplomatic mission, or another path the recipient names — depends on the document and the recipient. We confirm case by case. Eligible UK documents such as a certificate of incorporation can be apostilled through the [UK Legalisation Office](https://www.gov.uk/get-document-legalised) when an authority abroad asks for that. Formal legalisation and ACSP identity evidence are separate questions.",
      },
      {
        title: "Banking, payments and WorldFirst application support",
        body: "Banks and electronic money institutions decide independently whom they serve. Residence lists, ownership, activity and documents matter; citizenship alone does not settle eligibility. Within the agreed package scope we can help you prepare and submit a WorldFirst application. The provider decides after its own screening. We cannot guarantee approval, currencies, features or a transfer route, and we cannot confirm eligibility until that screening is done. Check [current packages](/packages) for included application support, then confirm your situation with us before relying on any collection method. For gateways after the account, see the [Stripe path](/stripe-path). For local accounts in Palestine, ask your bank or a licensed adviser. This page does not state local banking or FX rules.",
      },
      {
        title: "Practical notes for the West Bank, Gaza and Jerusalem",
        body: "Connectivity, post, office access and document renewal can vary by place and time and may slow a step. Tell us about constraints that affect delivery or calls before you order; we will discuss what is realistic, including remote ACSP verification and digital delivery where possible. Founders connected with Jerusalem may hold different identity and residence documents from founders elsewhere. We assess what you actually hold.",
      },
      {
        title: "Tax and local obligations",
        body: "A UK-incorporated company is [generally treated as UK tax resident](https://www.gov.uk/hmrc-internal-manuals/international-manual/intm120030), with filing duties to Companies House and, where they apply, HMRC. Where you manage the company and your personal tax position in Palestine or another country of residence may add separate obligations. If you operate locally, local registration or licensing rules may also apply. Ask a qualified adviser where you live; there is no single answer for every founder.",
      },
      {
        title: "What a UK company does not do",
        body: "Forming a UK company does not give you a UK visa, residence or right to work. Visiting or working in the UK follows immigration rules, not company registration. A UK company also does not change your legal status in Palestine.",
      },
      {
        title: "Check suitability on WhatsApp before you order",
        body: "Message us on WhatsApp at [+44 7418 316616](https://wa.me/447418316616) with your country of residence, the documents you hold and the business you plan. Start by confirming the service is suitable for you: we will say clearly whether we can help and which steps apply. The required identity and risk checks still apply after you order. Start the commercial overview on the [homepage](/), then compare [packages](/packages).",
      },
    ],
    faqsAr: [
      {
        id: "palestine-copy-faq-1",
        question: "هل يمكنني تأسيس شركة بريطانية وأنا مقيم في غزة أو الضفة الغربية؟",
        answer: "لا يشترط أن يقيم المدير في المملكة المتحدة، ويظل الطلب خاضعًا للتحقق من الهوية ولمراجعة مخاطر وامتثال معتادة لحالتك. وقد تستغرق بعض الخطوات العملية وقتًا أطول بحسب الظروف المحلية. راسلنا قبل الطلب لنراجع ملاءمة مستنداتك وإقامتك.",
      },
      {
        id: "palestine-copy-faq-2",
        question: "هل يصلح جواز السفر الفلسطيني للتحقق من الهوية؟",
        answer: "الجواز الساري هو مستند السفر الذي نطلبه عادةً أولًا. أما صلاحية جواز بعينه صادر عن السلطة الفلسطينية أو مستند هوية آخر فتتوقف على المستند ومسار التحقق. صف لنا ما تحمله قبل الدفع؛ ولا نعد بالقبول مسبقًا.",
      },
      {
        id: "palestine-copy-faq-3",
        question: "هل تشمل العقوبات البريطانية الفلسطينيين بوصفهم جنسية؟",
        answer: "لا. لا يوجد نظام عقوبات خاص بفلسطين يماثل حظرًا إقليميًا شاملًا؛ فالإدراج البريطاني يخص أفرادًا وكيانات بأسمائهم، وتُقيَّم كل حالة بحسب وقائعها. ويُفحص جميع العملاء مقابل القائمة الرسمية البريطانية كما يُلزم كل مزوّد خاضع للرقابة.",
      },
      {
        id: "palestine-copy-faq-4",
        question: "هل يمكنني فتح حساب أعمال أو استخدام WorldFirst؟",
        answer: "نساعدك في إعداد وتقديم طلب WorldFirst ضمن النطاق المتفق عليه. ويقرر المزوّد بعد الفحص. ولا نضمن الموافقة ولا نؤكد الأهلية مسبقًا. وقوائم الإقامة وسياسة المخاطر مسألة منفصلة عن إمكانية تأسيس الشركة نفسها.",
      },
      {
        id: "palestine-copy-faq-5",
        question: "هل أحتاج إلى أبوستيل على مستنداتي الفلسطينية؟",
        answer: "فلسطين غير مدرجة طرفًا في اتفاقية الأبوستيل، ووضع إسرائيل كطرف لا يورَّث للمستندات الصادرة عن جهات فلسطينية. وإذا احتاج مستند إلى توثيق، نؤكد المسار الذي تقبله الجهة المستلمة.",
      },
      {
        id: "palestine-copy-faq-6",
        question: "هل تمنحني الشركة البريطانية حق العمل أو الإقامة في المملكة المتحدة؟",
        answer: "لا. تأسيس الشركة لا يمنح أي تأشيرة أو إقامة أو حق عمل في المملكة المتحدة.",
      },
    ],
    faqsEn: [
      {
        id: "palestine-copy-faq-1",
        question: "Can I form a UK company if I live in Gaza or the West Bank?",
        answer: "Directors do not have to live in the UK, and formation remains subject to identity verification and standard risk and compliance checks for your case. Some practical steps may take longer depending on local conditions. Message us before ordering so we can review suitability for your documents and residence.",
      },
      {
        id: "palestine-copy-faq-2",
        question: "Will a Palestinian passport work for identity verification?",
        answer: "A valid passport is the travel document we usually request first. Whether a particular Palestinian Authority passport or other ID can be used depends on the document and the verification route. Describe what you hold before you pay; we do not promise acceptance in advance.",
      },
      {
        id: "palestine-copy-faq-3",
        question: "Do UK sanctions apply to Palestinians as a nationality?",
        answer: "No. There is no Palestine sanctions regime comparable to a comprehensive territorial embargo; UK listings apply to named individuals and organisations, and each case is assessed on its own facts. All clients are screened against the official UK list as required of regulated providers.",
      },
      {
        id: "palestine-copy-faq-4",
        question: "Can I open a business account or use WorldFirst?",
        answer: "We can help prepare and submit a WorldFirst application within the agreed scope. The provider decides after screening. We cannot guarantee approval or confirm eligibility beforehand. Residence lists and risk policy are separate from whether the company can be formed.",
      },
      {
        id: "palestine-copy-faq-5",
        question: "Do I need an apostille on my Palestinian documents?",
        answer: "Palestine is not listed as a party to the Apostille Convention, and Israel’s party status is not inherited for Palestinian-issued documents. If a document needs legalisation, we confirm the route the recipient accepts.",
      },
      {
        id: "palestine-copy-faq-6",
        question: "Will a UK company let me work or live in the UK?",
        answer: "No. Company formation grants no visa, residence or work rights in the UK.",
      },
    ],
  },

  nigeria: {
    h1Ar: "شركة UK Ltd من نيجيريا: ابدأ من طريقة عمل نشاطك فعليًا",
    h1En: "Form a UK company from Nigeria: start with how your business really works",
    metaAr: "تخطط لتأسيس شركة UK Ltd من نيجيريا؟ تعرّف على التحقق من الهوية، وتصديق المستندات، وقانون الضرائب النيجيري لعام 2025، وسجلات صادرات الخدمات لدى البنك المركزي، وطلبات الحسابات.",
    metaEn: "Planning a UK Ltd from Nigeria? Understand identity checks, document legalisation, the Nigeria Tax Act 2025, CBN service-export records and account applications.",
    leadAr: "استوديو برمجيات في لاغوس يصدر فواتير لعملاء أوروبيين، ومستشار في أبوجا يخدم منظمات دولية، ووكالة رقمية تدير حملات لعلامات تجارية بريطانية؛ قد يطرح الثلاثة السؤال نفسه: هل نحتاج إلى شركة بريطانية محدودة؟ والإجابة تتوقف على مكان أداء العمل، ومن يملك الشركة ويديرها، ومن هم العملاء، وكيف تنتقل الأموال. الشركة البريطانية الخاصة المحدودة بالأسهم كيان قانوني مستقل يوقّع العقود ويصدر الفواتير. لكنها لا تغني عن التسجيل في نيجيريا حين يتطلبه نشاطك، ولا تغيّر إقامتك الضريبية الشخصية، ولا تضمن فتح حساب مصرفي أو حساب مدفوعات.",
    leadEn: "A Lagos software studio billing European clients, an Abuja consultant advising international organisations and a digital agency running campaigns for UK brands may all ask the same question: should we have a UK Ltd? The answer depends on where the work is done, who owns and manages the company, who the customers are and how money moves. A UK private company limited by shares is a separate legal entity that can sign contracts and issue invoices. It does not replace Nigerian registration where your activity needs it, it does not change your personal tax residence, and it does not guarantee a bank or payment account.",
    sectionsAr: [
      {
        title: "أي نوع من المؤسسين في نيجيريا أنت؟",
        body: "البرمجيات والبرمجيات كخدمة (SaaS) والوكالات الرقمية: إذا كان المطورون يعملون من لاغوس أو أبوجا بينما تتعاقد الشركة البريطانية مع العملاء، فحدّد طريقة التعاقد مع الفريق: متعاقدون مستقلون، أو عبر كيان نيجيري، أو غير ذلك. واتفق على ذلك قبل توقيع عقود العملاء. المستشارون والخدمات المهنية: تمنح الشركة البريطانية عملاءك في الخارج طرفًا تعاقديًا واضحًا. ومع ذلك قد يسأل العملاء ومقدمو الخدمات المالية عن مكان أداء الخدمة وعمّن يسيطر على الشركة، فاعرض ذلك بدقة منذ البداية. مصدّرو السلع: بيع منتجات مصنوعة في نيجيريا إلى الخارج يظل تصديرًا نيجيريًا. ووفق دليل الصرف الأجنبي الصادر عن البنك المركزي النيجيري، تُعالَج الصادرات بالنموذج NXP عبر مصرف تجاري مرخّص للتعامل بالعملات، وتُقيَّد الحصيلة في حساب بالعملة الأجنبية مخصص لحصيلة الصادرات (export domiciliary account). ولا يُسقط إصدار الشركة البريطانية الفاتورة للمشتري هذه الالتزامات.",
      },
      {
        title: "شركة بريطانية أم تسجيل لدى CAC أم كلاهما؟",
        body: "تسجّل [هيئة الشؤون المؤسسية (CAC)](https://www.cac.gov.ng/) الشركات النيجيرية والأسماء التجارية والأمناء المسجلين بموجب قانون الشركات والمسائل المتصلة بها لعام 2020. والاسم التجاري اسم مسجّل لمزاولة النشاط وليس شركة مستقلة، أما الشركة النيجيرية المحدودة فشخص اعتباري قائم بذاته. ولا تنشئ الشهادة البريطانية أيًّا منهما. فإذا كنت تتعامل مع عملاء محليين، أو توظف عاملين في نيجيريا، أو تحتاج طرفًا تعاقديًا نيجيريًا، فادرس التسجيل المحلي أيضًا؛ أما التراخيص القطاعية فلا تلزم إلا إذا كان نشاطك خاضعًا للتنظيم.",
      },
      {
        title: "التأسيس ليس هجرة",
        body: "تسمح [القواعد البريطانية](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries) بأن يقيم المديرون خارج المملكة المتحدة، لكن الشركة تحتاج إلى عنوان مسجّل مناسب داخلها وبريد إلكتروني متابَع. ولا يمنحك كونك مساهمًا أو مديرًا تأشيرة أو إقامة أو حق عمل في بريطانيا.",
      },
      {
        title: "المستندات والتحقق من الهوية",
        body: "جهّز جواز سفر ساريًا لكل مدير ولكل شخص ذي سيطرة كبيرة، وإثباتًا حديثًا لعنوان السكن مكتوبًا كاملًا: الشارع والحي ومنطقة الحكومة المحلية عند الاقتضاء والولاية. واكتب اسمك كما يرد في جواز السفر حرفيًا. وإذا ظهر في كشف الحساب أو فاتورة الخدمات ترتيب مختلف للاسم أو اسم أوسط أو اختصار، فنبّه إلى ذلك واحتفظ بما يدعمه، ولا تعدّل أي مستند. تشترط [Companies House](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house) أن يتحقق المديرون والأشخاص ذوو السيطرة الكبيرة من هويتهم، ويمكن لمقدّم خدمات شركات معتمد (ACSP) التحقق منك من أي بلد بمستندات من قائمة معتمدة. جواز السفر هو المستند الأساسي، ولا تفترض أن إشعار الرقم الوطني (NIN) أو الرقم المصرفي الموحد (BVN) يكفي وحده لمسار التحقق، وإن كانت جهة التحقق أو مقدم الخدمة قد تقبل أيًّا منهما مستندًا داعمًا. تدعم Eteform مسار ACSP عن بُعد لجميع الجنسيات، بما فيها جوازات السفر غير المزودة بشريحة إلكترونية، مع خضوع ذلك لفحص المستندات. قد تُطلب أدلة إضافية، والموافقة غير مضمونة. اطّلع على [خدمة التحقق من الهوية](/identity-verification).",
      },
      {
        title: "التصديق: نيجيريا ليست طرفًا في اتفاقية الأبوستيل",
        body: "لا تظهر نيجيريا في [جدول حالة اتفاقية الأبوستيل لدى مؤتمر لاهاي](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41). وبالنسبة للمستند البريطاني، كشهادة Companies House، يضع [مكتب التصديق التابع للخارجية البريطانية](https://www.gov.uk/get-document-legalised) أبوستيلًا عليه، وهو لا يتعامل إلا مع المستندات الصادرة في بريطانيا. وقد تطلب الجهة النيجيرية خطوة إضافية بعد ذلك، فاسألها قبل طلب أي تصديق. أما المستندات المدنية النيجيرية، كشهادات الميلاد والزواج، فتنص [المفوضية العليا النيجيرية في لندن](https://www.nigeriahc.org.uk/consular/) على وجوب تصديقها أولًا من وزارة الخارجية في أبوجا. والتصديق يثبت التوقيع أو الختم لا صحة المضمون.",
      },
      {
        title: "حركة الأموال: ما يقوله دليل البنك المركزي فعلًا",
        body: "يُدرج [دليل الصرف الأجنبي، الطبعة الرابعة](https://www.cbn.gov.ng/Out/2026/CCD/The%20new%20Forex%20Manual%20-%204th%20Edition.pdf) الصادر عن البنك المركزي النيجيري خدماتِ تقنية المعلومات والخدمات الرقمية والخدمات المهنية والتجارية ضمن صادرات الخدمات. وعلى المصارف رصد هذه المتحصلات وتسجيلها استنادًا إلى فواتير الخدمة والعقود وما يثبت ورود العملة الأجنبية. عمليًا، إذا تلقيت مقابل عمل أُنجز في نيجيريا باسمك أو عبر كيان نيجيري، فاحتفظ بعقود وفواتير تطابق كل تحويل وارد. ويحدد الدليل الفئات التي يحق لها فتح حساب بالعملة الأجنبية (domiciliary account)، فتحقّق من أهليتك لدى مصرفك؛ وعند التحويل إلى طرف ثالث تبيّن الغرض منه. وإذا كانت شركتك البريطانية هي الطرف الذي يتلقى المدفوعات، فوثّق كتابيًا كيف تدفع للفريق أو الكيان في نيجيريا.",
      },
      {
        title: "الضرائب: نظامان وأسئلة منفصلة",
        body: "في نيجيريا: يسري [قانون الضرائب النيجيري لعام 2025](https://nass.gov.ng/documents/download/11249) اعتبارًا من 1 يناير 2026. ويعرّف «الشركة النيجيرية» بأنها تشمل الشركة التي يقع مركز إدارتها أو سيطرتها الرئيسي أو الفعلي في نيجيريا، أينما تأسست، وتخضع أرباح هذه الشركة للضريبة في نيجيريا أينما تحققت. لذلك قد تُعامل الشركة البريطانية التي يتخذ مديروها قراراتها الجوهرية في لاغوس معاملة الشركة النيجيرية. ويخضع الأفراد المقيمون للضريبة على دخلهم العالمي. وقد آلت مهام مصلحة الإيرادات الداخلية الاتحادية السابقة (FIRS) إلى [هيئة الإيرادات النيجيرية (NRS)](https://www.nrs.gov.ng/) المنشأة بقانون هيئة الإيرادات النيجيرية (التأسيس) لعام 2025، بينما تظل سلطات الضرائب في الولايات مستقلة. في بريطانيا: تُعد الشركة المؤسسة في المملكة المتحدة مقيمة ضريبيًا فيها عمومًا، وعليها حفظ السجلات وتقديم الحسابات وبيانات التأكيد والإقرارات الضريبية للشركة. الاتفاقية: هناك [اتفاقية سارية لتجنب الازدواج الضريبي بين بريطانيا ونيجيريا](https://www.gov.uk/government/publications/nigeria-tax-treaties)، تساعد في توزيع حقوق فرض الضريبة وحل حالات الإقامة المزدوجة، لكنها لا تعني إعفاءً تلقائيًا. اعرض وضعك على مستشار ضريبي نيجيري قبل التأسيس.",
      },
      {
        title: "الحسابات والمدفوعات وفحوص الامتثال",
        body: "تشمل باقاتنا المساعدة في طلب حساب أعمال لدى WorldFirst ضمن النطاق المتفق عليه. ولا نَعِد بأن تقبل WorldFirst أو أي مصرف حالة بعينها مقرها نيجيريا؛ فمقدمو الخدمة يقيّمون الإقامة ونموذج العمل والعملاء ومصدر الأموال، ويقررون باستقلالية. لبوابات الدفع بعد الحساب راجع [مسار Stripe](/stripe-path). من لاغوس أو أبوجا كثيراً ما يتعثّر الملف إذا اختلف وصف النشاط عن Companies House أو قُدّم Stripe قبل حساب الأعمال — لا نعد بموافقة. اسألنا عن حالتك قبل الدفع، واطّلع على [الباقات الحالية](/packages). وكأي مقدم خدمة، نفحص أسماء المديرين والمساهمين والمستفيدين الفعليين مقابل قوائم العقوبات. وهو فحص للأشخاص وهيكل الملكية المعنيين، لا للجنسية.",
      },
      {
        title: "مثال افتراضي",
        body: "فريق من شخصين في لاغوس يطوّر تطبيقات ويب لشركات ناشئة هولندية وبريطانية. قبل التأسيس يحددان أين تُتخذ قرارات مجلس الإدارة، وأي شركة توقّع عقود العملاء، وكيف يُدفع للمطورين. ثم يعرضان مسألة الإقامة الضريبية على مستشار نيجيري، ويحتفظان بفواتير تطابق كل دفعة، ويتأكدان من أهليتهما لدى مقدم الحساب قبل الاعتماد عليه.",
      },
      {
        title: "تحدّث إلينا قبل الدفع",
        body: "أخبرنا بنشاطك، ومكان إقامتك وإقامة فريقك، وأسواق عملائك، والمسار المتوقع للأموال. وسنشرح لك الخطوات والمستندات وحدود مساعدتنا. ابدأ من [الرئيسية](/) ثم قارن [الباقات](/packages). هذه الصفحة معلومات عامة وليست استشارة قانونية أو ضريبية. واتساب: ‎+44 7418 316616 — [تواصل مع Eteform](https://wa.me/447418316616).",
      },
    ],
    sectionsEn: [
      {
        title: "Which Nigeria-based founder are you?",
        body: "Software, SaaS and digital agencies: If developers work from Lagos or Abuja while the UK company contracts with clients, decide how the team is engaged: as contractors, through a Nigerian entity, or otherwise. Agree this before signing client contracts. Consultants and professional services: A UK company gives overseas clients a clear contracting party. Clients and financial providers may still ask where the service is performed and who controls the company, so describe it accurately from the start. Goods exporters: Selling Nigerian-made products abroad remains a Nigerian export. Under the CBN Foreign Exchange Manual, exports are processed on Form NXP through an authorised dealer bank, with proceeds credited to an export domiciliary account. A UK company invoicing the buyer does not remove those obligations.",
      },
      {
        title: "UK Ltd, CAC registration or both?",
        body: "The [Corporate Affairs Commission](https://www.cac.gov.ng/) registers Nigerian companies, business names and incorporated trustees under the Companies and Allied Matters Act 2020. A business name is a registered trading name, not a separate company; a Nigerian limited company is a distinct legal person. Neither is created by a UK certificate. If you trade locally, hire staff in Nigeria or need a Nigerian contracting party, consider a Nigerian registration as well; sector licences apply only where your activity is regulated.",
      },
      {
        title: "Incorporation is not immigration",
        body: "[UK rules](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries) allow directors to live outside the UK, but the company needs an appropriate UK registered office and a monitored email address. Being a shareholder or director gives no UK visa, residence or right to work.",
      },
      {
        title: "Documents and identity verification",
        body: "Prepare a valid passport for each director and person with significant control, plus recent proof of your residential address, written in full with street, area, local government area where relevant and state. Use your name exactly as in your passport. If a bank statement or utility bill shows a different order, a middle name or an abbreviation, flag it and keep supporting evidence; never edit a document. [Companies House](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house) requires directors and PSCs to verify their identity, and an authorised corporate service provider (ACSP) can verify you from any country using documents from an approved list. Your passport is the primary document. Do not assume a NIN slip or BVN alone satisfies the identity route; a verifier or provider may still accept one as supporting evidence. Eteform supports the ACSP route remotely for all nationalities, including passports without an electronic chip, subject to document checks. Additional evidence may be requested and approval is not guaranteed. See our [identity verification service](/identity-verification).",
      },
      {
        title: "Legalisation: Nigeria is not an Apostille Convention party",
        body: "Nigeria does not appear on the [HCCH Apostille status table](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41). For a UK document, such as a Companies House certificate, the FCDO [Legalisation Office](https://www.gov.uk/get-document-legalised) attaches an apostille; it handles UK-issued documents only. A Nigerian authority may then require a further step, so ask the receiving body before ordering. For Nigerian civil documents such as birth or marriage certificates, the [Nigeria High Commission in London](https://www.nigeriahc.org.uk/consular/) states that they must first be authenticated by the Ministry of Foreign Affairs in Abuja. Authentication confirms a signature or seal, not the content.",
      },
      {
        title: "Money flows: what the CBN Manual actually says",
        body: "The CBN [Foreign Exchange Manual, 4th Edition](https://www.cbn.gov.ng/Out/2026/CCD/The%20new%20Forex%20Manual%20-%204th%20Edition.pdf) lists ICT and digital services and professional and business services as service exports. Banks must capture these receipts, recorded with service invoices, contracts and evidence of the foreign-exchange inflow. In practice, if you are paid personally or through a Nigerian entity for work done in Nigeria, keep contracts and invoices that match each inflow. The Manual sets out who may hold a domiciliary (foreign-currency) account, so check your eligibility with your bank; when you transfer to third parties, you state the purpose. Where your UK company is the party paid, define in writing how the Nigerian team or entity is paid by it.",
      },
      {
        title: "Tax: two systems, separate questions",
        body: "Nigeria: The [Nigeria Tax Act 2025](https://nass.gov.ng/documents/download/11249) applies from 1 January 2026. It defines a \"Nigerian company\" to include a company whose central or effective place of management or control is in Nigeria, wherever it was incorporated, and such a company's profits are taxable in Nigeria wherever they arise. A UK Ltd whose directors make its key decisions in Lagos may therefore be treated as a Nigerian company. Resident individuals are taxable on worldwide income. The [Nigeria Revenue Service](https://www.nrs.gov.ng/), established by the Nigeria Revenue Service (Establishment) Act 2025, has taken over the functions of the former FIRS; state tax authorities remain separate. UK: A UK-incorporated company is generally UK tax resident. It must keep records and file accounts, confirmation statements and company tax returns. Treaty: A [UK–Nigeria double taxation agreement](https://www.gov.uk/government/publications/nigeria-tax-treaties) is in force. It helps allocate taxing rights and resolve dual residence, but it is not an automatic exemption. Take this to a Nigerian tax adviser before you incorporate.",
      },
      {
        title: "Banking, payments and compliance checks",
        body: "Our packages include help with a WorldFirst business-account application within the agreed scope. We do not promise that WorldFirst or any bank accepts a particular Nigeria-based case: providers assess residence, business model, customers and source of funds, and decide independently. For gateways after the account, see the [Stripe path](/stripe-path). From Lagos or Abuja, files often stall when the activity description does not match Companies House or when Stripe is applied for before a business account exists — we do not promise approval. Ask us about your case before paying. See [current packages](/packages). Like any provider, we screen named directors, shareholders and beneficial owners against sanctions lists. This is a check on the people and ownership involved, not on nationality.",
      },
      {
        title: "A hypothetical example",
        body: "A two-person Lagos team builds web apps for Dutch and UK startups. Before incorporating, they decide where board decisions will be taken, which company signs client contracts and how the developers are paid. They take the residence question to a Nigerian tax adviser, keep invoices that match each payment, and confirm account eligibility before relying on any account.",
      },
      {
        title: "Talk to us before you pay",
        body: "Tell us your activity, where you and your team live, your customer markets and expected money flow. We will explain the steps, documents and the limits of our help. Start on the [homepage](/), then compare [packages](/packages). This page is general information, not legal or tax advice. WhatsApp: +44 7418 316616 — [Contact Eteform](https://wa.me/447418316616).",
      },
    ],
    faqsAr: [
      {
        id: "nigeria-copy-faq-1",
        question: "هل أحتاج أيضًا إلى اسم تجاري أو شركة لدى CAC؟",
        answer: "فقط إذا تطلّب نشاطك ذلك. الاسم التجاري اسم مسجّل لمزاولة النشاط، والشركة النيجيرية كيان قانوني مستقل، ولا يحل أيٌّ منهما محل الشركة البريطانية ولا العكس.",
      },
      {
        id: "nigeria-copy-faq-2",
        question: "هل يمكنني التحقق من هويتي بإشعار NIN أو برقم BVN؟",
        answer: "لا تفترض أن أيًّا منهما يكفي وحده، واستخدم جواز سفرك. وقد تقبل جهة التحقق سجلًا محليًا مستندًا داعمًا.",
      },
      {
        id: "nigeria-copy-faq-3",
        question: "إذا أدرت الشركة البريطانية من لاغوس، فأين تُفرض عليها الضريبة؟",
        answer: "قد تُعد مقيمة في البلدين إذا كانت إدارتها الرئيسية أو الفعلية في نيجيريا. لكن ذلك لا يعني تلقائيًا دفع الضريبة مرتين؛ فقد تنطبق الاتفاقية الضريبية بين البلدين والإعفاء من الازدواج الضريبي. استشر مختصًا قبل التأسيس.",
      },
      {
        id: "nigeria-copy-faq-4",
        question: "ما المستندات التي يحتاجها مصرفي النيجيري لتسجيل دخل خدماتي؟",
        answer: "احتفظ بعقد الخدمة والفاتورة وما يثبت التحويل الوارد؛ فهذه هي السجلات الأساسية التي يذكرها دليل البنك المركزي لمتحصلات صادرات الخدمات.",
      },
      {
        id: "nigeria-copy-faq-5",
        question: "هل ستقبل جهة نيجيرية شهادتي البريطانية بأبوستيل؟",
        answer: "اسأل الجهة المستلمة أولًا. فنيجيريا ليست طرفًا في اتفاقية الأبوستيل، وقد تُطلب خطوة إضافية.",
      },
      {
        id: "nigeria-copy-faq-6",
        question: "هل تضمنون فتح حساب تجاري؟",
        answer: "لا. نساعد في الطلب ضمن النطاق المتفق عليه، والقرار لمقدم الخدمة الذي قد يطلب مستندات أو يرفض الطلب.",
      },
    ],
    faqsEn: [
      {
        id: "nigeria-copy-faq-1",
        question: "Do I need a business name or a company at CAC as well?",
        answer: "Only if your activity calls for it. A business name is a registered trading name; a Nigerian company is a separate legal entity. Neither replaces, or is replaced by, a UK Ltd.",
      },
      {
        id: "nigeria-copy-faq-2",
        question: "Can I verify my identity with my NIN slip or BVN?",
        answer: "Do not assume either one alone is enough; use your passport. A verifier may accept a local record as supporting evidence.",
      },
      {
        id: "nigeria-copy-faq-3",
        question: "If I manage the UK company from Lagos, where is it taxed?",
        answer: "It may be treated as resident in both countries if its central or effective management is in Nigeria. That does not automatically mean paying tax twice: the UK–Nigeria treaty and double-tax relief may apply. Get advice before you incorporate.",
      },
      {
        id: "nigeria-copy-faq-4",
        question: "Which documents do I need for a Nigerian bank to record my service income?",
        answer: "Keep the service contract, the invoice and evidence of the incoming transfer. The CBN Manual lists these as the key records for service-export receipts.",
      },
      {
        id: "nigeria-copy-faq-5",
        question: "Will a Nigerian authority accept my UK certificate with an apostille?",
        answer: "Ask the receiving body first. Nigeria is not an Apostille Convention party, so an additional step may be required.",
      },
      {
        id: "nigeria-copy-faq-6",
        question: "Can you guarantee a business account?",
        answer: "No. We help with the application within the agreed scope; the provider decides and may request documents or decline.",
      },
    ],
  },

  philippines: {
    h1Ar: "شركة UK Ltd من الفلبين: ابدأ من مكان عملك وإقامتك",
    h1En: "Form a UK company from the Philippines: start from where you work and live",
    metaAr: "هل تفكر في شركة بريطانية محدودة من الفلبين؟ الفرق بين DTI وSEC، أساسيات الإقامة الضريبية، متحصلات الصرف، التحقق من الهوية والأبوستيل ودعم طلب الحساب.",
    metaEn: "Considering a UK Ltd from the Philippines? DTI vs SEC, tax residence basics, BSP FX receipts, identity checks, apostilles and account-application support.",
    leadAr: "مطوّر في سيبو يفوتر لوكالة أوروبية، أو فريق دعم في مانيلا يخدم عميلًا في الخارج، أو مهني فلبيني يعمل خارج بلده؛ قد يفكر كلٌّ منهم في شركة بريطانية خاصة محدودة بالأسهم. أوضاعهم مختلفة. (أمثلة افتراضية فقط—ليست قصص عملاء ولا وعود نتائج.) الشركة البريطانية قد توقّع العقود وتصدر الفواتير. لكنها لا تحلّ محل التسجيل في الفلبين، ولا تحسم الضريبة هناك، ولا تضمن حساب أعمال. نبدأ في Eteform بما تبيع، وأين يُنجَز العمل، وأين يقيم الملّاك، وكيف تتحرك الأموال. هذه الصفحة معلومات عامة، وليست استشارة ضريبية أو قانونية شخصية.",
    leadEn: "A developer in Cebu billing a European agency, a Manila support team serving an overseas client, or a Filipino professional working abroad may each consider a UK private company limited by shares. Their situations differ. (Hypothetical examples only—not client stories or promised outcomes.) A UK Ltd can hold contracts and issue invoices. It does not replace Philippine registration, settle Philippine tax, or guarantee a business account. Eteform starts with what you sell, where the work is done, where owners live, and how money moves. This page is general information, not personal tax or legal advice.",
    sectionsAr: [
      {
        title: "الشركة البريطانية ليست تسجيلًا تجاريًا في الفلبين",
        body: "إن مارست نشاطًا محليًا كمالك فردي باسم يختلف عن اسمك الحقيقي، فسجّل الاسم التجاري عبر [نظام وزارة التجارة والصناعة (DTI)](https://bnrs.dti.gov.ph/). هذا المسار للأفراد، وليس لتسجيل شركة بريطانية أجنبية في الفلبين. الشركات والشراكات المحلية تُسجَّل لدى هيئة الأوراق المالية والبورصات (SEC). وإذا كانت شركة أجنبية ستعمل فعليًا أو تمارس أعمالًا داخل الفلبين، فقد يطلب قانون الشركات ترخيصًا من الهيئة وما يلزم من تفويض قبل النشاط المحلي—اسأل مستشارًا فلبينيًا هل تنطبق خطتك. تأسيس شركة بريطانية لعقود خارجية لا يعني بذاته أن كل مؤسس يحتاج ترخيص شركة أجنبية في الفلبين. قد تناسب الشركة البريطانية البرمجة أو التصميم أو التسويق الرقمي أو الدعم عن بُعد لعملاء في الخارج حين تريد جهة تعاقد واضحة يسهل التعرف عليها في العقود والفواتير. توسيع الخدمات لعملاء حاليين عبر شركة سبب تجاري معتاد. وجود عملاء خارجيين أو فاتورة بعملة أجنبية لا ينقل التزاماتك تلقائيًا خارج الفلبين، ولا يحدد وحده أين تُفرض الضريبة على العمل. [القواعد البريطانية](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries) تسمح بإقامة المديرين خارج المملكة المتحدة مع عنوان مسجل مناسب هناك. والأسهم أو منصب المدير ليسا تأشيرة أو إقامة أو حق عمل بريطانيًا، والتأسيس ليس تصريحًا قطاعيًا فلبينيًا. قبل الطلب، وضّح من يملك الأسهم، ومن يدير الشركة يوميًا، ومن يتابع الإقرارات والمحاسبة. الإجابات الواضحة تساعد المستشارين والمزوّدين لاحقًا؛ ولا تضمن أي موافقة.",
      },
      {
        title: "الضريبة وحركة الأموال باختصار",
        body: "مبادئ ضريبة الدخل في الفلبين وفق [قانون الإيرادات الداخلية الوطني (نص LawPhil للجمهورية 8424، المادة 23)](https://www.lawphil.net/statutes/repacts/ra1997/ra_8424_1997.html) تدور حول الإقامة ومصدر الدخل—لا حول عنوان الشركة البريطانية. وليؤكّد مستشار فلبيني كيف تنطبق القواعد الحالية عليك. باختصار: - المواطن الفلبيني المقيم يخضع عمومًا للضريبة على دخله العالمي. - المواطن غير المقيم (ومنهم كثير من العمال في الخارج ممن يستوفون اختبارات الحضور والنية في الخارج) يخضع عمومًا للضريبة على الدخل ذي المصدر الفلبيني فقط—والجنسية وحدها لا تكفي. - المواطن الأجنبي، أقام في الفلبين أم لا، يخضع عمومًا للضريبة على الدخل ذي المصدر الفلبيني—لا لقاعدة الدخل العالمي الخاصة بالمواطن المقيم. الدخل الذي تكسبه وأنت تعمل من الفلبين لا يُعفى تلقائيًا لأن الفاتورة بريطانية. سجّل لدى [مكتب الإيرادات (BIR)](https://www.bir.gov.ph/) حيث يلزم، واسأل عن الرواتب والأرباح وإدارة شركة بريطانية من الفلبين. [اتفاقية الازدواج الضريبي](https://www.gov.uk/government/publications/philippines-tax-treaties) قد توزع حقوق الفرض؛ وليست إعفاءً تلقائيًا. والشركة المؤسسة في المملكة المتحدة مقيمة ضريبيًا فيها عادة وتحتاج سجلات وإقرارات بريطانية. في الصرف الأجنبي، يسمح [دليل البنك المركزي لمعاملات الصرف (محدَّث مايو 2025)](https://www.bsp.gov.ph/Regulations/MORFXT/MORFXT.pdf) للمقيمين—بوجه عام—بحرية أكبر في استخدام متحصلات الصرف من مصادر غير تجارية: بيعها بالبيزو، أو الاحتفاظ بها، أو إيداعها في حسابات بالعملة الأجنبية. هذه الحرية لا تلغي طلبات مستندات البنك ولا القواعد الضريبية. اسأل بنكك كيف تُحوَّل المدفوعات الواردة أو تُسوَّى، وما الإيصالات التي يطلبها، قبل أن تعد عملاءك بمسار تحصيل. والحساب البريطاني لا يحل محل تعامل البنوك في الفلبين.",
      },
      {
        title: "المستندات والهوية",
        body: "طابق الأسماء مع جواز السفر حرفيًا. إن اختلف الاسم الأوسط أو اسم العائلة قبل الزواج أو التهجئة في سجلات هيئة الإحصاء (PSA)، فنبّه مبكرًا وقدّم ما يوضح الفرق—ولا تعدّل صور المستندات لفرض التطابق. معظم المستندات الرسمية الفلبينية بالإنجليزية أصلًا، فتبقى كما هي. والترجمة المعتمدة تُطلب عادة للمستندات بغير الإنجليزية فقط، وإذا اشترطتها الجهة المستلمة. [Companies House](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house) تشترط التحقق من هوية المديرين وأصحاب السيطرة الجوهرية. والتحقق عن بُعد عبر مقدم خدمات شركات معتمد (ACSP) متاح من أي دولة. تدعم Eteform هذا المسار لجميع الجنسيات، بما في ذلك الجواز بلا شريحة قابلة للقراءة، مع فحص المستندات—من دون ضمان الموافقة. جوازات الفلبين الإلكترونية غالبًا بشريحة؛ وإن تعذرت القراءة فقد تُستخدم فحوص أخرى. وPhilID قد يدعم الملف دون وعد بقبوله في كل خطوة. راجع [التحقق من الهوية](/identity-verification).",
      },
      {
        title: "الأبوستيل عندما تطلبه الجهة المستلمة",
        body: "[تسري اتفاقية الأبوستيل على الفلبين منذ 14 مايو 2019](https://www.hcch.net/en/news-archive/details/?varevent=674). والمملكة المتحدة والفلبين طرفان في [جدول حالة مؤتمر لاهاي](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41)، والمملكة المتحدة ليست مدرجة كمعترضة على انضمام الفلبين، فيمكن استخدام الأبوستيل للمستندات العامة المشمولة بين البلدين. المستندات الفلبينية للاستخدام في المملكة المتحدة تصدّقها إدارة التصديق في وزارة الخارجية ([السلطة المختصة لدى لاهاي](https://www.hcch.net/en/states/authorities/details3/?aid=1112)). والمستندات البريطانية للاستخدام في الفلبين تمر عبر [خدمة التصديق البريطانية](https://www.gov.uk/get-document-legalised). الأبوستيل يثبت التوقيع أو الختم لا المضمون. اسأل الجهة أولًا—فكثير من خطوات التأسيس والحساب لا تحتاجه.",
      },
      {
        title: "الحساب: مساعدة في الطلب لا موافقة",
        body: "راجع [الباقات الحالية](/packages) لخدمة الحساب المشمولة. نساعد عند الاقتضاء في إعداد وتقديم طلب WorldFirst ضمن نطاق الخدمة المتفق عليه. المزوّد يقرر الأهلية والمسارات والموافقة النهائية؛ ولا نضمن القبول بحسب الإقامة في الفلبين ولا مسار دفع معيّن. لبوابات الدفع بعد الحساب راجع [مسار Stripe](/stripe-path). من مانيلا أو سيبو كثيراً ما يتعثّر الملف إذا اختلف وصف النشاط عن Companies House أو قُدّم Stripe قبل حساب الأعمال — لا نعد بموافقة. أكّد معنا ملاءمة حالتك قبل الدفع. وحساب الأعمال وبوابة الدفع منتجان منفصلان—فالموافقة على أحدهما لا تضمن الآخر. ابدأ العرض التجاري من [الرئيسية](/)، ثم قارن [الباقات](/packages). والجنسية وحدها ليست امتيازًا ولا استبعادًا.",
      },
    ],
    sectionsEn: [
      {
        title: "A UK Ltd is not a Philippine business registration",
        body: "If you trade locally as a sole proprietor under a name other than your own, register that business name with the [DTI Business Name Registration System](https://bnrs.dti.gov.ph/). That path is for individuals—not a way to register a foreign UK company in the Philippines. Local corporations and partnerships register with the SEC. If a foreign company will actually operate or do business in the Philippines, Philippine company law can require an SEC licence and related authority before local trading—ask a Philippine adviser whether your plans trigger that. Forming a UK Ltd for overseas contracts does not, by itself, mean every founder needs a Philippine foreign-company licence. A UK company can still suit software, design, digital marketing or remote support for overseas clients when you want a clear contracting entity. Expanding services to existing clients through a company is a normal commercial reason; it does not decide where the work is taxed. [UK rules](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries) allow directors to live abroad, with an appropriate UK registered office. Shares or a directorship are not a UK visa, residence or work right, and incorporation is not a Philippine sector permit. Before you apply, note who owns the shares, who runs the company day to day, and who will handle filings and accounting. Clear answers help advisers and providers later; they do not guarantee any approval.",
      },
      {
        title: "Tax and money movement in brief",
        body: "Philippine income-tax principles in the [National Internal Revenue Code (LawPhil text of RA 8424, Section 23)](https://www.lawphil.net/statutes/repacts/ra1997/ra_8424_1997.html) turn on residence and source of income—not on a UK company address. A Philippine adviser should confirm how current rules apply to you. In outline: - A resident Philippine citizen is generally taxed on worldwide income. - A nonresident citizen (including many OFWs who meet the legal tests of presence and intent abroad) is generally taxed only on Philippine-source income—nationality alone is not enough. - A foreign national (alien), whether living in the Philippines or not, is generally taxed only on Philippine-source income—not under the resident-citizen worldwide rule. Income earned while you work from the Philippines is not automatically exempt because the invoice is British. Register with the [BIR](https://www.bir.gov.ph/) where required, and ask about salary, dividends and managing a UK company from the Philippines. The [UK–Philippines tax treaty](https://www.gov.uk/government/publications/philippines-tax-treaties) can allocate taxing rights; it is not automatic relief. A UK-incorporated company is usually UK tax resident and still needs UK records and filings. On foreign exchange, the BSP [Manual of Regulations on Foreign Exchange Transactions (updated May 2025)](https://www.bsp.gov.ph/Regulations/MORFXT/MORFXT.pdf) allows residents, in broad terms, freer use of foreign-exchange receipts from non-trade sources (sell for pesos, retain, or deposit in foreign-currency accounts). That freer use does not cancel bank document requests or tax rules. Ask your bank how inbound payments are converted or settled before you promise clients a collection path. A UK account does not replace Philippine banking practice.",
      },
      {
        title: "Documents and identity",
        body: "Use passport names exactly. If PSA records show a different middle name, maiden name or spelling, say so early—do not edit documents to force a match. Most Philippine public documents are already in English and need no translation unless the recipient asks for another language. [Companies House](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house) requires identity verification for directors and people with significant control. Remote verification through an authorised corporate service provider (ACSP) is available from any country. Eteform supports that route for all nationalities, including passports without a readable chip, subject to document checks—approval is not guaranteed. Philippine ePassports usually have a chip; if a read fails, other checks may apply. A PhilID may support a file but is not promised for every step. See [identity verification](/identity-verification).",
      },
      {
        title: "Apostilles when a recipient asks",
        body: "The Apostille Convention [applies to the Philippines from 14 May 2019](https://www.hcch.net/en/news-archive/details/?varevent=674). The UK and the Philippines are both parties on the [HCCH status table](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41), and the UK is not listed as objecting to the Philippine accession, so covered public documents can use apostilles between the two countries. Philippine documents for use in the UK are apostilled by the DFA Authentication Division ([HCCH competent authority](https://www.hcch.net/en/states/authorities/details3/?aid=1112)). UK documents for use in the Philippines go through the [UK legalisation service](https://www.gov.uk/get-document-legalised). An apostille confirms a signature or seal, not the content. Ask the recipient first—many formation and banking steps need none.",
      },
      {
        title: "Banking: application help, not approval",
        body: "Check [current packages](/packages) for the account service included. Where applicable, we help prepare and submit a WorldFirst application. The provider decides eligibility, routes and approval; we give no Philippines-locale guarantee. For gateways after the account, see the [Stripe path](/stripe-path). From Manila or Cebu, files often stall when the activity description does not match Companies House or when Stripe is applied for before a business account exists — we do not promise approval. The formation order is open to any nationality. A business account and a payment gateway are separate products—approval of one does not secure the other. Start the commercial overview on the [homepage](/), then compare [packages](/packages). Nationality alone is neither a privilege nor an exclusion.",
      },
    ],
    faqsAr: [
      {
        id: "philippines-copy-faq-1",
        question: "هل أسجّل الشركة البريطانية اسمًا تجاريًا لدى DTI؟",
        answer: "لا. أسماء DTI التجارية للمنشآت الفردية الفلبينية. والشركات المحلية تمر عبر SEC. اسأل مستشارًا فقط إن كنت ستشغّل الشركة الأجنبية فعليًا داخل الفلبين.",
      },
      {
        id: "philippines-copy-faq-2",
        question: "أنا عامل فلبيني في الخارج. هل أصبح مواطنًا غير مقيم ضريبيًا تلقائيًا؟",
        answer: "ليس تلقائيًا. صفة المواطن غير المقيم تتوقف على اختبارات قانونية عن الإقامة والعمل في الخارج، لا على كونك فلبينيًا فحسب. أكّد مع مستشار فلبيني قبل افتراض الاقتصار على الدخل ذي المصدر الفلبيني.",
      },
      {
        id: "philippines-copy-faq-3",
        question: "أنا مواطن أجنبي أقيم في الفلبين. هل أُفرض عليّ ضريبة الدخل العالمي كالمواطن الفلبيني المقيم؟",
        answer: "عمومًا لا. الأفراد الأجانب يُفرض عليهم الدخل ذو المصدر الفلبيني وفق الخطوط العامة للمادة 23—لا قاعدة الدخل العالمي للمواطن المقيم. ومع ذلك خذ نصيحة محلية لوقائعك.",
      },
      {
        id: "philippines-copy-faq-4",
        question: "هل يجب أن تُقرأ شريحة جوازي الفلبيني بنجاح للتحقق من الهوية؟",
        answer: "لا. ندعم التحقق لجميع الجنسيات، بما في ذلك تعذر قراءة الشريحة، مع فحص المستندات. الموافقة غير مضمونة.",
      },
      {
        id: "philippines-copy-faq-5",
        question: "هل سأحصل حتمًا على حساب WorldFirst؟",
        answer: "لا. نساعد في الطلب؛ والمزوّد يقرر الأهلية والخدمات المتاحة لأصحاب الملك المقيمين في الفلبين.",
      },
      {
        id: "philippines-copy-faq-6",
        question: "هل أحتاج أبوستيلًا دائمًا للتأسيس أو فتح الحساب؟",
        answer: "لا. استخدم الأبوستيل فقط عندما تطلب الجهة مستندًا عامًا من البلد الآخر. أكّد معها قبل أي تصديق.",
      },
    ],
    faqsEn: [
      {
        id: "philippines-copy-faq-1",
        question: "Can I put a UK Ltd on DTI as my business name?",
        answer: "No. DTI business names are for Philippine sole proprietors. Local companies go through the SEC. Ask an adviser only if you will actually operate the foreign company inside the Philippines.",
      },
      {
        id: "philippines-copy-faq-2",
        question: "I'm an OFW abroad. Am I automatically a nonresident citizen for tax?",
        answer: "Not automatically. Nonresident-citizen treatment depends on legal tests about living and working abroad, not on being Filipino alone. Confirm with a Philippine adviser before assuming Philippine-source-only tax.",
      },
      {
        id: "philippines-copy-faq-3",
        question: "I'm a foreign national living in the Philippines. Am I taxed like a resident Filipino citizen on worldwide income?",
        answer: "Generally no. Alien individuals are taxed on Philippine-source income under the outline in Section 23—not under the resident-citizen worldwide rule. Still get local advice for your facts.",
      },
      {
        id: "philippines-copy-faq-4",
        question: "Must my Philippine passport chip read perfectly for identity verification?",
        answer: "No. We support verification for all nationalities, including where a chip cannot be read, subject to document checks. Approval is not guaranteed.",
      },
      {
        id: "philippines-copy-faq-5",
        question: "Will I definitely get a WorldFirst account?",
        answer: "No. We assist with the application; the provider decides eligibility and available services for Philippines-resident owners.",
      },
      {
        id: "philippines-copy-faq-6",
        question: "Do I always need an apostille to form the company or open an account?",
        answer: "No. Use an apostille only when a recipient requires a public document from the other country. Confirm with that recipient before you legalise anything.",
      },
    ],
  },

  france: {
    h1Ar: "شركة UK Ltd من فرنسا: دليل عملي للمؤسسين",
    h1En: "Forming a UK company from France: a practical guide for founders",
    metaAr: "دليلك لتسجيل شركة Ltd وأنت في فرنسا: SIREN وSIRET، والنافذة الموحدة، والتحقق عبر ACSP، والأبوستيل، والإيصالات عبر الحدود والضرائب بين البلدين.",
    metaEn: "Forming a UK Ltd while living in France? Understand SIREN/SIRET, the guichet unique, ACSP checks, apostille, cross-border receipts and UK–France tax obligations.",
    leadAr: "تختلف احتياجات مستشار منتجات في ليون يبيع عقودًا متكررة لعملاء أوروبيين عن احتياجات متعاقد تقني في آنسي يفوتر لمنصات بريطانية، أو مواطن فرنسي ما زال ينفّذ عمله من داخل فرنسا. ابدأ بالصورة التشغيلية الحقيقية: أي جهة ستوقّع العقود، وأين يُنفَّذ العمل فعليًا، ومن يملك حقوق الملكية الفكرية، وإلى أي حساب تصل الأتعاب؟ يمكن أن تدعم الشركة البريطانية الخاصة المحدودة التعاقد الدولي، لكنها لا تعيد كتابة مكان عملك الفعلي، ولا تحل محل تسجيل فرنسي قد يحتاجه نشاطك أصلًا. تقدّم Eteform خدمات تأسيس الشركات البريطانية عن بُعد والتحقق من الهوية. قارن [الباقات](/packages) و[خدمة التحقق من الهوية](/identity-verification) قبل اختيار المسار. ولا يضمن التأسيس فتح حساب بنكي أو حساب دفع، أو تبرئة ضريبية فرنسية، أو اكتساب حق في الهجرة أو الإقامة.",
    leadEn: "A product consultant in Lyon, a technical contractor in Annecy, and a French national still delivering work from France face different pressures. Start with the operating picture: which entity signs contracts, where the work is performed, who owns the IP, and which account receives the fees? A UK private limited company can support international contracting; it does not rewrite where you work or replace a French registration your activity already requires. Eteform supports remote UK formation and identity verification. Compare [packages](/packages) and [identity verification](/identity-verification). Formation does not guarantee a bank or payment account, French tax clearance or immigration rights.",
    sectionsAr: [
      {
        title: "الشركة البريطانية ليست SIREN أو SIRET أو شركة فرنسية",
        body: "تُسجَّل الشركة البريطانية الخاصة المحدودة، UK Ltd، لدى Companies House. أما في فرنسا، فتمرّ إجراءات الإنشاء والتعديل والتوقف لكل الأشكال القانونية عبر نافذة Formalités des entreprises الإلكترونية. وقد حلّ هذا guichet unique محل مراكز Formalités السابقة اعتبارًا من 1 يناير 2023، ويُدار بالتنسيق مع المعهد الوطني للملكية الصناعية، INPI: راجع [Service-Public Entreprendre](https://entreprendre.service-public.gouv.fr/vosdroits/R61572) و[إرشادات INPI](https://www.inpi.fr/realiser-demarches/formalites-dentreprises/creer-une-entreprise). وتُقدَّم الطلبات عبر [formalites.entreprises.gouv.fr](https://formalites.entreprises.gouv.fr/). يميّز SIREN المنشأة الاقتصادية بتسعة أرقام، بينما يميّز SIRET كل مقر أو منشأة بأربعة عشر رقمًا: SIREN مضافًا إليه NIC من خمسة أرقام. ويُدرَج كلاهما في دليل Sirene الذي تديره Insee بعد قبول إجراء التسجيل الفرنسي (immatriculation): راجع [تعريف SIREN/SIRET](https://entreprendre.service-public.gouv.fr/vosdroits/F32135) و[صفحة Sirene](https://www.insee.fr/fr/information/6675111). تدير INPI بوابة الإجراءات؛ ولا تحوّل شهادة بريطانية إلى رقم شركة فرنسي. ولا تمنح الشركة البريطانية رقم SIREN أو SIRET، ولا تنشئ micro-entreprise أو entreprise individuelle أو SASU أو SARL، ولا تسجّل فرعًا فرنسيًا. والتعاقد عن بُعد عبر شركة بريطانية لا يعني أن كل مؤسس ملزم بفتح micro-entreprise أو EI أو SASU أو SARL في فرنسا. فالأشكال الفرنسية—ومنها entreprise individuelle مع نظام micro-entreprise، وEURL وSASU وSARL وSAS—تحمل آثارًا ضريبية واجتماعية خاصة بها: راجع [اختيار الشكل القانوني](https://entreprendre.service-public.gouv.fr/vosdroits/F23844). إذا كان لديك نشاط قائم في فرنسا، فحدّد علاقته بالشركة البريطانية المقترحة قبل نقل عقود العملاء، وناقش مع خبير محاسبة فرنسي، expert-comptable، التسجيل والفوترة. وجنسية الشركة البريطانية لا تحدّد المكان الذي يُنجَز فيه العمل فعليًا. وتسمح [الإرشادات البريطانية](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries) بأن يقيم المدير خارج بريطانيا، مع ضرورة وجود مكتب مسجّل مادي مناسب في نطاق تسجيل الشركة داخل المملكة المتحدة: [قواعد العنوان](https://www.gov.uk/limited-company-formation/company-address). وعنوان المراسلات لا يثبت أن الإدارة تجري هناك، كما أن العنوان المهني الفرنسي المستخدم في الإجراءات الفرنسية لا يغني عن المكتب المسجّل البريطاني.",
      },
      {
        title: "كتابة الاسم: احتفظ بالعلامات الفرنسية كما في الجواز",
        body: "راجع حقول الاسم في جواز سفرك الصادر فعليًا، بما فيها الحروف ذات العلامات مثل é وè وà وô وû وç، وقارنها بالمنطقة المقروءة آليًا، MRZ. لا تنشئ «اسمًا إنجليزيًا» بحذف العلامات. إذا اختلف السطر الظاهر عن صيغة المنطقة المقروءة آليًا، فاعرض الصيغتين على جهة التحقق واتفق على تعبئة الحقول قبل الإرسال. وضّح اختلاف التهجئة أو تغيير الاسم بمستند داعم، لا بتعديل صورة الوثيقة. ويلزم [معيار Companies House للتحقق](https://www.gov.uk/guidance/how-to-meet-companies-house-identity-verification-standard) بالتأكد من الاسم وتاريخ الميلاد؛ وليس لديه قاعدة عامة لتحويل كل حرف فرنسي.",
      },
      {
        title: "مستندات الهوية والتحقق عبر ACSP",
        body: "جهّز للمراجعة: جواز السفر وأدلة هوية واضحة؛ والاسم الكامل والأسماء السابقة وتاريخ الميلاد وعنوان السكن وسجل العناوين خلال الاثني عشر شهرًا الماضية وبريدك الإلكتروني الخاص؛ والمستندات المساندة التي تطلبها جهة التحقق؛ وبيانات المديرين والمساهمين وتوزيع الأسهم والأشخاص ذوي السيطرة الجوهرية، مع وصف واضح للنشاط ومكان العمل ومواقع العملاء. يلتزم مزوّد خدمات الشركات المعتمد، ACSP، بمعيار Companies House. وفي مسار الفحص البشري يطلب المعيار وثيقتين مؤهلتين: وثيقتين مصوّرتين من المجموعة A، أو وثيقة منها وأخرى من المجموعة B. ويجب على المقيم خارج بريطانيا تقديم وثيقة حكومية واحدة على الأقل. أكّد مجموعة المستندات قبل طلب ترجمتها. والجواز غير البيومتري سبب لمناقشة المسار المتاح، لا لوعد بقبول ملف بعينه. توفّر Eteform دعم التحقق عبر ACSP لجميع الجنسيات، بما يشمل جوازات السفر غير المزودة بشريحة، بشرط صلاحية المستندات وكفاية الأدلة واجتياز الفحوص المطلوبة، دون ضمان النجاح. وتخضع الطلبات للمراجعة الاعتيادية للامتثال البريطاني بشأن المالكين والمسيطرين والنشاط ومسار المدفوعات؛ والدعم لا يضمن القبول.",
      },
      {
        title: "الأبوستيل: اسأل الجهة المستقبِلة أولًا",
        body: "يسجّل [جدول الحالة لدى مؤتمر لاهاي](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41) سريان اتفاقية الأبوستيل لفرنسا وللمملكة المتحدة منذ 24 يناير 1965 (بالتّصديق لكلا الطرفين). إذا طلبت جهة فرنسية شهادة شركتك البريطانية، فاسأل هل تحتاج الأصل أم نسخة مصدقة، وأبوستيل ورقيًا أم إلكترونيًا مقبولًا لديها، وترجمة فرنسية. يضيف [مكتب التصديق البريطاني](https://www.gov.uk/get-document-legalised) الأبوستيل إلى المستندات البريطانية المؤهلة، بما فيها بعض شهادات Companies House، ولا يصدّق المستندات الصادرة من فرنسا. أما المستند العام الفرنسي المطلوب استخدامه في الخارج، فاتبع مسار السلطة الفرنسية المختصة الحالي على [Service-Public](https://www.service-public.gouv.fr/particuliers/vosdroits/F1400)—والممارسة في فرنسا القارية تتم عبر مراكز أبوستيل موثّقين إقليمية، لا عبر مكتب مدينة واحد. والأبوستيل يوثّق التوقيع أو الختم المعني، ولا يثبت أهلية الحساب أو الإقامة الضريبية.",
      },
      {
        title: "الحسابات والإيصالات عبر الحدود وصياغة ضريبة القيمة المضافة",
        body: "اعتبر أهلية الحساب قرارًا مستقلًا عن التأسيس. راجع متطلبات المزوّد في ضوء المالكين والإقامة والنشاط والمعاملات المتوقعة قبل بناء النموذج عليه. ونساعدك، ضمن نطاق الخدمة المتفق عليه، في تجهيز طلب WorldFirst وتقديمه؛ ويحدّد المزوّد الأهلية والعملات ومسارات الدفع المرتبطة بفرنسا، دون ضمان فتح الحساب. وليست إيصالات الاستشارات عبر الحدود قصة ضريبة قيمة مضافة واحدة تلقائية. تميّز قواعد الفوترة الفرنسية بين البائع والعميل والنظام المطبق: [البيانات الإلزامية على الفاتورة](https://entreprendre.service-public.gouv.fr/vosdroits/F31808). وفي نظام franchise en base de TVA قد تصدر الفاتورة بصيغة عدم انطباق الضريبة النظامية بدل تحصيل TVA الفرنسية؛ وفي حالات أخرى تُحصَّل الضريبة أو تُطبَّق التصفية الذاتية وفق الوقائع. وتختلف قواعد مكان التوريد لخدمات الأعمال بين دول الاتحاد الأوروبي بين علاقات B2B وB2C: [خدمات داخل الاتحاد](https://entreprendre.service-public.gouv.fr/vosdroits/F37527). فلا تفترض أن كل فاتورة صفرية نظيفة، واطلب رأي مستشار ضريبي فرنسي قبل تغيير جهة الفوترة أو المعاملة الضريبية.",
      },
      {
        title: "الضرائب والاشتراكات الاجتماعية والالتزامات البريطانية",
        body: "ترتبط الإقامة الضريبية الفرنسية والاشتراكات الاجتماعية وتحليل المنشأة الدائمة بمكان سكنك ومكان ممارسة النشاط فعليًا، لا بمكان تأسيس الشركة البريطانية وحده. راجع المواد الرسمية للمنشأة الدائمة على [impots.gouv.fr](https://www.impots.gouv.fr/etablissement-stable-en-france)؛ ولا نفرض هيكل شركة أم بريطانية لأي عميل. وينبغي للعاملين المستقلين في أوضاع دولية مراجعة [CLEISS](https://www.cleiss.fr/independants/index.php?from=autre) وإرشادات URSSAF / mon-entreprise حول الدخل المهني الأجنبي. فتأسيس شركة بريطانية ليس إعفاءً ضريبيًا فرنسيًا تلقائيًا، ولا إسقاطًا تلقائيًا للاشتراكات الاجتماعية. وتنسّق [اتفاقية تجنب الازدواج الضريبي بين بريطانيا وفرنسا](https://www.gov.uk/government/publications/france-tax-treaties) (نص 2008، نافذة منذ 18 ديسمبر 2009، مع تعديلات الأداة متعددة الأطراف) حقوق الفرض؛ وليست إعفاءً شاملًا. وخطّط للحسابات السنوية وبيان التأكيد لدى Companies House. أما [إقرار ضريبة الشركات](https://www.gov.uk/company-tax-returns) فيلزم عند صدور إشعار من HMRC يطلبه، ولو حققت خسارة أو لم تستحق ضريبة شركات.",
      },
      {
        title: "مثال افتراضي لمسار المستندات",
        body: "تفكّر «كاميل»، وهي مستشارة منتجات تقيم في ليون، في شركة بريطانية للعقود الخارجية مع الإبقاء على أي تسجيل فرنسي قائم ضمن المراجعة. تطابق الاسم ذا العلامات في جوازها الصادر مع كشف الحساب، وتطلب من ACSP معالجة أي اختلاف مع المنطقة المقروءة آليًا، ثم تراجع مع expert-comptable مكان تنفيذ العمل، والجهة التي ينبغي أن تصدر الفاتورة، وما إذا كانت صياغة TVA الفرنسية أو التصفية الذاتية داخل الاتحاد تنطبق. وإذا طلبت جهة فرنسية لاحقًا شهادة الشركة البريطانية، تحصل على متطلبات التصديق والترجمة الدقيقة قبل طلب الأبوستيل. هذا مثال افتراضي موضّح، وليس نتيجة لعميل حقيقي.",
      },
      {
        title: "خطّط لطلبك",
        body: "راجع الباقات الحالية، ثم [تواصل مع Eteform](/contact) موضّحًا إقامتك وجنسيتك ومكان عملك وطبيعة النشاط قبل الدفع. واتساب: +44 7418 316616 — [محادثة مع Eteform](https://wa.me/447418316616).",
      },
    ],
    sectionsEn: [
      {
        title: "A UK Ltd is not a SIREN, SIRET or French company",
        body: "A UK Ltd is registered with Companies House. In France, creation, modification and cessation formalities for every legal form run through the online guichet des formalités des entreprises. This guichet unique replaced the former centres de formalités des entreprises on 1 January 2023 and is operated with INPI ([Service-Public](https://entreprendre.service-public.gouv.fr/vosdroits/R61572); [INPI](https://www.inpi.fr/realiser-demarches/formalites-dentreprises/creer-une-entreprise)). Filings go via [formalites.entreprises.gouv.fr](https://formalites.entreprises.gouv.fr/). SIREN (nine digits) identifies the enterprise; SIRET (fourteen digits: SIREN plus a five-digit NIC) identifies each establishment. Both sit in Insee’s Sirene directory after an accepted French immatriculation: [SIREN/SIRET](https://entreprendre.service-public.gouv.fr/vosdroits/F32135) and [Sirene](https://www.insee.fr/fr/information/6675111). INPI runs the formalities portal; it does not issue French company numbers from a UK certificate. A UK Ltd does not allocate a SIREN or SIRET, create a French micro-entreprise, EI, SASU or SARL, or register a French branch. Remote UK contracting does not mean every founder must open a French micro-entreprise, EI, SASU or SARL. Those forms—including entreprise individuelle with the micro-entreprise regime, EURL, SASU, SARL and SAS—have their own tax and social consequences: [legal forms](https://entreprendre.service-public.gouv.fr/vosdroits/F23844). If you already trade in France, map how the UK company relates to that status before moving contracts, and ask an expert-comptable about registration and invoicing. [Directors may live abroad](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries), but the company needs an appropriate physical registered office in its UK registration jurisdiction: [company address](https://www.gov.uk/limited-company-formation/company-address). A correspondence address does not prove management there; a French professional address is not a substitute for that UK office.",
      },
      {
        title: "Passport names: keep French diacritics as issued",
        body: "Use the name fields on your issued passport, including accents such as é, è, à, ô, û and ç, and compare them with the machine-readable zone (MRZ). Do not invent an “English name” by stripping accents. If the visible line and the MRZ differ, show both to the checker before filing. Explain spelling or name-change differences with evidence, not by editing a document image. The [Companies House verification standard](https://www.gov.uk/guidance/how-to-meet-companies-house-identity-verification-standard) confirms name and date of birth; it has no French-letter conversion rule.",
      },
      {
        title: "Identity checks and documents",
        body: "Prepare for review: passport and clear identity evidence; full and former names, date of birth, home address, the previous 12 months’ address history and your own email; supporting documents the checker requests; and proposed directors, shareholders, share allocation, people with significant control, plus a clear account of the business, place of work and customers. An Authorised Corporate Service Provider (ACSP) must meet Companies House’s verification standard. Manually checked route: two Group A photographic documents, or one Group A plus one Group B; non-UK residents need at least one government-issued document. Confirm the combination before ordering translations. A non-biometric passport is a reason to discuss the route, not a promise of acceptance. Eteform supports ACSP verification for all nationalities, including chipless passports, subject to valid documents, sufficient evidence and required checks, without guaranteeing success. Ordinary UK compliance screening applies to owners, controllers, activity and payment routes; support does not guarantee acceptance.",
      },
      {
        title: "Apostilles: ask the recipient first",
        body: "The [HCCH status table](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41) records the Apostille Convention in force for France and the United Kingdom from 24 January 1965 (both by ratification). If a French recipient requests your UK company certificate, ask whether it needs an original or certified copy, a paper or accepted electronic apostille, and a French translation. The [UK Legalisation Office](https://www.gov.uk/get-document-legalised) apostilles eligible UK documents, including certain Companies House certificates, and cannot legalise French-issued documents. French public documents for use abroad follow the current competent-authority route on [Service-Public](https://www.service-public.gouv.fr/particuliers/vosdroits/F1400)—metropolitan practice uses regional notarial apostille centres, not a single city office. An apostille authenticates a signature or seal, not banking eligibility or tax residence.",
      },
      {
        title: "Accounts, cross-border receipts and VAT wording",
        body: "Treat account eligibility as separate from formation. Review the provider’s requirements against your owners, residence, activity and expected transactions before building around it. Within agreed scope we help prepare and submit a WorldFirst application; WorldFirst decides eligibility, currencies and France-related routes—no account guarantee. Cross-border consultancy receipts are not one automatic VAT story. French invoice rules distinguish sellers, clients and regimes: [mandatory mentions](https://entreprendre.service-public.gouv.fr/vosdroits/F31808). Under franchise en base de TVA, invoices may use the statutory non-applicability wording rather than collecting French VAT; other cases charge or reverse-charge on the facts. Intra-EU B2B and B2C services follow different place-of-supply rules: [intra-EU services](https://entreprendre.service-public.gouv.fr/vosdroits/F37527). Do not assume every invoice is cleanly zero-rated—ask a French tax adviser.",
      },
      {
        title: "Tax, social contributions and UK filings",
        body: "French tax residence, social contributions and any permanent-establishment analysis turn on where you live and where the activity is carried on, not on UK incorporation alone. See [impots.gouv.fr](https://www.impots.gouv.fr/etablissement-stable-en-france); we do not prescribe a UK-parent structure. Independent workers with cross-border situations should check [CLEISS](https://www.cleiss.fr/independants/index.php?from=autre) and URSSAF / mon-entreprise guidance. UK incorporation is not an automatic French tax holiday or social-contribution waiver. The [UK–France double taxation convention](https://www.gov.uk/government/publications/france-tax-treaties) (2008 text, in force 18 December 2009, as modified by the Multilateral Instrument) coordinates taxing rights and is not a blanket exemption. Plan Companies House accounts and confirmation statements. A [Company Tax Return](https://www.gov.uk/company-tax-returns) is required when HMRC issues a notice to deliver one, even on a loss or with no Corporation Tax payable.",
      },
      {
        title: "A hypothetical document journey",
        body: "Camille, a product consultant based in Lyon, considers a UK Ltd for overseas retainers while keeping any French registration in view. She matches the accented name on her issued passport with her bank statement, asks the ACSP to resolve any MRZ mismatch, and reviews with an expert-comptable where the work is performed, which entity should invoice, and whether French VAT wording or an intra-EU reverse charge applies. If a French body later requests her UK certificate, she confirms certification and translation needs before an apostille. This is a labelled hypothetical, not a client result.",
      },
      {
        title: "Plan your application",
        body: "Review packages, then [contact Eteform](/contact) with residence, nationality, place of work and activity before payment. WhatsApp: +44 7418 316616 — [chat with Eteform](https://wa.me/447418316616).",
      },
    ],
    faqsAr: [
      {
        id: "france-copy-faq-1",
        question: "هل يمكنني أن أكون مديرًا بريطانيًا وأنا مقيم في فرنسا؟",
        answer: "نعم، مع استيفاء أهلية المدير والتحقق من الهوية؛ فالإقامة في بريطانيا ليست شرطًا. لكن تنفيذ العمل أو إدارته من فرنسا يستدعي تقييمًا فرنسيًا للضريبة والاشتراكات والتسجيل.",
      },
      {
        id: "france-copy-faq-2",
        question: "هل تمنحني الشركة البريطانية رقم SIREN أو SIRET؟",
        answer: "لا. هذان المعرّفان الفرنسيان ينشآن عبر الإجراءات الفرنسية ودليل Sirene. وتسجيل Companies House حدث قانوني مختلف.",
      },
      {
        id: "france-copy-faq-3",
        question: "هل يجب أن تظهر TVA الفرنسية على كل فاتورة أو أن تكون صفرية؟",
        answer: "لا. تعتمد المعاملة على النظام ووضع العميل والموقع، بما في ذلك franchise en base أو التصفية الذاتية في B2B أو قواعد B2C. وقواعد الخدمات داخل الاتحاد تحتاج إلى رأي يخص حالتك.",
      },
      {
        id: "france-copy-faq-4",
        question: "ماذا لو احتوى جواز السفر على علامات بينما خلت منها المنطقة المقروءة آليًا؟",
        answer: "قدّم الطلب وفق الجواز الصادر، واعرض الصيغتين على جهة التحقق. لا تحذف العلامات بنفسك.",
      },
      {
        id: "france-copy-faq-5",
        question: "هل الأبوستيل مطلوب دائمًا؟",
        answer: "فقط عندما تطلبه الجهة المستقبِلة. أكّد نوع النسخة، والشكل الورقي أو الإلكتروني، والترجمة أولًا. المستندات البريطانية عبر مكتب التصديق البريطاني؛ والمستندات الصادرة من فرنسا عبر السلطة الفرنسية المختصة.",
      },
      {
        id: "france-copy-faq-6",
        question: "هل تعني اتفاقية الضرائب بين البلدين انعدام الضريبة الفرنسية؟",
        answer: "لا. فهي توزّع حقوق الفرض وتخفيف الازدواج؛ وتظل الإقامة ومكان العمل والمنشأة الدائمة والدخل المعني خاضعة لمراجعة على الوقائع.",
      },
    ],
    faqsEn: [
      {
        id: "france-copy-faq-1",
        question: "Can I be a UK director while living in France?",
        answer: "Yes, subject to director eligibility and identity checks; UK residence is not required. Work from France still needs French tax, social and registration review.",
      },
      {
        id: "france-copy-faq-2",
        question: "Does a UK Ltd give me a SIREN or SIRET?",
        answer: "No. Those French identifiers arise through French formalities and Sirene—Companies House registration is a different legal event.",
      },
      {
        id: "france-copy-faq-3",
        question: "Must every invoice show French VAT or be zero-rated?",
        answer: "No. Treatment depends on regime, client status and location, including franchise en base, B2B reverse charge or B2C rules.",
      },
      {
        id: "france-copy-faq-4",
        question: "What if my passport has accents but the MRZ does not?",
        answer: "File from the issued passport and show both forms to the checker. Do not strip accents yourself.",
      },
      {
        id: "france-copy-faq-5",
        question: "Is an apostille always required?",
        answer: "Only when the recipient asks for one. Confirm copy type, paper or electronic form, and translation first. UK documents use the UK Legalisation Office; French-issued documents use the French competent authority.",
      },
      {
        id: "france-copy-faq-6",
        question: "Does the UK–France tax treaty mean no French tax?",
        answer: "No. It allocates taxing rights and relief; residence, place of work, permanent establishment and income still need a fact-based review.",
      },
    ],
  },

  spain: {
    h1Ar: "شركة UK Ltd من إسبانيا: دليل عملي للمؤسسين",
    h1En: "Forming a UK company from Spain: a practical guide for founders",
    metaAr: "دليلك لتسجيل شركة Ltd وأنت في إسبانيا: الفرق بين autónomo وSL، وNIE مقابل جواز السفر، والتحقق عبر ACSP، والأبوستيل، وOSS، والإقامة الضريبية الإسبانية.",
    metaEn: "Forming a UK Ltd while living in Spain? Compare autónomo and SL, NIE vs passport checks, ACSP verification, apostille, OSS VAT and Spanish tax residence facts.",
    leadAr: "تختلف احتياجات مصمم مستقل في فالنسيا يفوتر لعلامات أوروبية عن احتياجات بائع تجارة إلكترونية في مالقة يشحن داخل الاتحاد الأوروبي، أو مدير غير بريطاني يدير عقودًا رقمية من برشلونة. اكتب من سيوقّع العقد: شركة بريطانية، أم autónomo، أم SL، وأين يُنجز العمل داخل إسبانيا، ومن يملك الملكية الفكرية، وأي حساب يقبض الأتعاب. الشركة البريطانية قد تحمل عقدًا دوليًا. وهي لا تنقل العمل خارج إسبانيا، ولا تغني عن تسجيل إسباني يحتاجه النشاط أصلًا. تقدّم Eteform خدمات تأسيس الشركات البريطانية عن بُعد والتحقق من الهوية. قارن [الباقات](/packages) و[خدمة التحقق من الهوية](/identity-verification) قبل اختيار المسار. ولا يضمن التأسيس فتح حساب بنكي أو حساب دفع، أو تبرئة ضريبية إسبانية، أو اكتساب حق في الهجرة أو الإقامة.",
    leadEn: "A designer in Valencia, an ecommerce seller in Málaga and a non-UK director running digital retainers from Barcelona face different pressures. Write down who would sign — a UK Ltd, an autónomo or an SL — where the work actually happens in Spain, who holds the IP, and which account is paid. A UK Ltd can carry an international contract. It does not move that work out of Spain, and it does not replace a Spanish registration the activity already needs. Eteform supports remote UK company formation and identity verification. Compare [packages](/packages) and [identity verification](/identity-verification). Formation does not guarantee a bank or payment account, Spanish tax clearance or immigration rights.",
    sectionsAr: [
      {
        title: "الشركة البريطانية ليست autónomo ولا SL ولا شركة إسبانية",
        body: "تُسجَّل الشركة البريطانية الخاصة المحدودة، UK Ltd، لدى Companies House. أما في إسبانيا، فيزاول كثير من الأفراد نشاطهم كـ trabajadores autónomos بعد الانتساب إلى نظام العمل الحر الخاص لدى الضمان الاجتماعي (RETA) وما يرتبط به من خطوات إحصائية ضريبية عبر Sede electrónica التابعة لوكالة الضرائب الإسبانية، Agencia Tributaria. وأما sociedad de responsabilidad limitada (SL) فهي شركة إسبانية تُنشأ وفق قانون الشركات الإسباني وتُقيَّد في Registro Mercantil المختص، لا عبر Companies House. راجع إرشادات إنشاء الشركات على [Punto de Acceso General](https://administracion.gob.es/tu-espacio-europeo/derechos-obligaciones/empresas/inicio-gestion-cierre/registro-cambio-cierre/crear) وخطوات RETA عبر [sede الضمان الاجتماعي](https://sede.seg-social.gob.es/). ولا تمنح الشركة البريطانية رقم NIF لشركة إسبانية، ولا تنشئ صفة autónomo، ولا تشكّل SL، ولا تسجّل فرعًا إسبانيًا. والتعاقد عن بُعد عبر شركة بريطانية لا يُلزم كل مؤسس بفتح autónomo أو SL؛ فلهذه المسارات آثار ضريبية واجتماعية وتجارية خاصة بها. إذا كان لديك نشاط قائم في إسبانيا، فحدّد علاقته بالشركة البريطانية قبل نقل عقود العملاء، وناقش مع asesor fiscal إسباني التصريحات الإحصائية والفوترة وأي ترخيص إقليمي أو بلدي يحتاجه نشاطك. يجوز أن يعيش المدير في إسبانيا. [الإرشادات البريطانية](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries) لا تشترط الإقامة في بريطانيا. وتبقى الشركة بحاجة إلى مكتب مسجّل حقيقي في نطاق تسجيلها داخل المملكة المتحدة: [قواعد العنوان](https://www.gov.uk/limited-company-formation/company-address). والعنوان في إسبانيا لا يحل محل ذلك المكتب.",
      },
      {
        title: "كتابة الاسم: احتفظ باللقبين الإسبانيين كما في الجواز",
        body: "يشيع في التسمية المدنية الإسبانية استخدام لقبين. راجع حقول الاسم في جواز سفرك الصادر فعليًا، بما فيها اللقبان والعلامات مثل á وé وí وó وú وñ، وقارنها بالمنطقة المقروءة آليًا، MRZ. لا تنشئ «لقبًا إنجليزيًا» واحدًا بحذف اللقب الثاني، ولا تحذف العلامات. إذا اختلف السطر الظاهر عن صيغة المنطقة المقروءة آليًا، فاعرض الصيغتين على جهة التحقق قبل الإرسال. ويلزم [معيار Companies House للتحقق](https://www.gov.uk/guidance/how-to-meet-companies-house-identity-verification-standard) بالتأكد من الاسم وتاريخ الميلاد؛ وليس لديه قاعدة عامة لتحويل الألقاب الإسبانية.",
      },
      {
        title: "مستندات الهوية: NIE ليس بديلًا تلقائيًا عن جواز السفر",
        body: "رتّب ملف إسبانيا بهذا الترتيب: جواز السفر الصادر باللقبين والعلامات؛ والأسماء السابقة وتاريخ الميلاد وعنوان السكن في إسبانيا وسجل الاثني عشر شهرًا والبريد الخاص؛ والأوراق المساندة التي تطلبها جهة التحقق؛ وبيانات المديرين والمساهمين والأشخاص ذوي السيطرة الجوهرية مع مكان العمل والعملاء. ويعرّف NIE الإسباني (Número de Identidad de Extranjero) الأجانب الذين يتعاملون مع إسبانيا لأسباب اقتصادية أو مهنية أو اجتماعية: [الموقع الإلكتروني للشرطة الوطنية — تخصيص NIE](https://sede.policia.gob.es/portalCiudadano/_es/tramites_extranjeria_tramite_asignacion_nie). ورقم NIE وحده ليس جواز سفر مصوّرًا، ولا يحل تلقائيًا محل مستندات الهوية التي تتوقعها Companies House. أحضر المجموعة التي يؤكدها مزوّد ACSP لمسارك. على وكيل ACSP أن يتبع معيار الفحص لدى Companies House. في المسار اليدوي تكون المجموعة وثيقتين مصوّرتين من المجموعة A، أو واحدة منها مع وثيقة من المجموعة B. والمقيم خارج بريطانيا يقدّم وثيقة حكومية واحدة على الأقل. جواز بلا شريحة سبب لاتفاق المسار، لا وعد بقبول الملف. دعم Eteform عبر ACSP يشمل كل الجنسيات، ومنها الجواز بلا شريحة، إذا كانت الأوراق صالحة واجتازت الفحص. والنجاح غير مضمون. وتخضع الطلبات للمراجعة الاعتيادية للامتثال البريطاني؛ والدعم لا يضمن القبول. وتفرض [Companies House](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house) تحقق الهوية على المديرين والأشخاص ذوي السيطرة الجوهرية PSC. ويجب ربط الهوية المتحقَّق منها بكل دور ذي صلة؛ فتحقق المدير لا يغني عن ربط منفصل لدور السيطرة الجوهرية حيث ينطبق. وليس كل مساهم شخصًا ذا سيطرة تلقائيًا؛ فالحقوق والظروف هي المعيار.",
      },
      {
        title: "الأبوستيل: اسأل الجهة المستقبِلة أولًا",
        body: "يسجّل [جدول الحالة لدى مؤتمر لاهاي](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41) سريان اتفاقية الأبوستيل لإسبانيا منذ 25 سبتمبر 1978 وللمملكة المتحدة منذ 24 يناير 1965 (بالتّصديق لكلا الطرفين). إذا طلبت جهة إسبانية شهادة شركتك البريطانية، فاسأل هل تحتاج الأصل أم نسخة مصدقة، وأبوستيل ورقيًا أم إلكترونيًا مقبولًا لديها، وترجمة إسبانية. يضيف [مكتب التصديق البريطاني](https://www.gov.uk/get-document-legalised) الأبوستيل إلى المستندات البريطانية المؤهلة، بما فيها بعض شهادات Companies House، ولا يصدّق المستندات الصادرة من إسبانيا. أما المستند العام الإسباني المطلوب استخدامه في الخارج، فاتبع السلطات الإسبانية المختصة المعيّنة—وتختلف مسارات المستندات الإدارية والقضائية والتوثيقية: [سلطة إسبانيا لدى HCCH](https://www.hcch.net/en/states/authorities/details3/?aid=346). وداخل الاتحاد الأوروبي، يلغي [اللائحة (EU) 2016/1191](https://eur-lex.europa.eu/EN/legal-content/summary/simplifying-the-circulation-of-certain-public-documents-within-the-eu.html) شرط الأبوستيل لأنواع معيّنة من المستندات العامة الشخصية المتداولة بين سلطات دول الاتحاد؛ ولا يعفي شهادة Companies House البريطانية. ويؤكد الأبوستيل التوقيع أو الختم على تلك الورقة، ولا يحسم ملف بنك أو الإقامة الضريبية في إسبانيا.",
      },
      {
        title: "الحسابات والإيصالات عبر الحدود وضريبة القيمة المضافة / OSS",
        body: "قبول الحساب قرار منفصل عن قيد Companies House. قبل أن تبني العمل على حساب، طابق شروط المزوّد مع المالكين والإقامة في إسبانيا والنشاط والمدفوعات المتوقعة. وضمن الخدمة المتفق عليها نجهّز طلب WorldFirst ونقدّمه. ويقرر WorldFirst الأهلية والعملات وأي مسار يتصل بإسبانيا. وفتح الحساب غير موعود. وليست الخدمات الرقمية والتجارة الإلكترونية عبر الحدود قصة ضريبة قيمة مضافة واحدة تلقائية. وبالنسبة لخدمات B2C المؤهلة ومبيعات السلع عن بُعد داخل الاتحاد الأوروبي، تتيح نافذة One-Stop Shop (OSS) الاختيارية للمكلّفين التسجيل في دولة عضو واحدة وتقديم إقرار ضريبي إلكتروني موحّد: [Your Europe OSS](https://europa.eu/youreurope/business/finance-and-tax/vat/one-stop-shop/index_en.htm) و[نظرة Agencia Tributaria على ventanilla única](https://sede.agenciatributaria.gob.es/Sede/iva/iva-comercio-electronico/cuestiones-generales.html). وOSS اختياري ويختلف عن التصفية الذاتية في B2B أو ضريبة القيمة المضافة الإسبانية المحلية. واطلب رأي مستشار ضريبي إسباني قبل تغيير جهة الفوترة أو النظام.",
      },
      {
        title: "الإقامة الضريبية ونظام impatriados والمنشأة الدائمة والالتزامات البريطانية",
        body: "ترتبط الإقامة الضريبية الشخصية الإسبانية بوقائع [المادة 9 من قانون IRPF](https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c02-irpf-cuestiones-generales/sujecion-irpf-aspectos-personales/residencia-habitual-territorio-espanol.html): البقاء أكثر من 183 يومًا في إسبانيا خلال السنة الميلادية، أو وجود النواة الرئيسية أو قاعدة الأنشطة أو المصالح الاقتصادية في إسبانيا. ويُكلَّف المقيمون الضريبيون الإسبان عمومًا بموجب IRPF على أساس عالمي؛ فتأسيس شركة بريطانية وحده ليس إعفاءً ضريبيًا إسبانيًا. ونظام impatriados الخاص (يُعرف غالبًا بـ «Beckham») بموجب المادة 93 من قانون IRPF هو خيار لمن يكتسب الإقامة الضريبية الإسبانية بسبب انتقاله إلى إسبانيا ويستوفي الشروط النظامية، بما فيها اختبار عدم الإقامة السابق لخمس سنوات وأسباب الانتقال المؤهلة مثل عقد العمل—بما في ذلك بعض العمل عن بُعد—أو صفة المدير أو النشاط الريادي أو الخدمات المهنية عالية التأهيل. ويُمارَس عبر إجراءات Agencia Tributaria (عادةً النموذج 149 للاختيار والنموذج 151 للإقرار): [دليل impatriados](https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/manual-tributacion-no-residentes/regimenes-opcionales/regimen-especial-impatriados.html). وتأسيس شركة بريطانية لا يُدرِجك تلقائيًا. وتُعرَّف establecimiento permanente للكيان غير المقيم في إسبانيا بالقانون الإسباني، وحيث ينطبق اتفاق، بأحكام ذلك الاتفاق: [تعريف AEAT للمنشأة الدائمة](https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/manual-sociedades-2025/capitulo-16-impuesto-sobre-renta-residentes/definicion-establecimiento-permanente.html). ومجرد التسجيل البريطاني، أو كون المدير مقيمًا في إسبانيا، ليس بذاته خلاصة منشأة دائمة تلقائية—اطلب رأيًا إسبانيًا حول مكان العمل الثابت والوكيل والنشاط. تنسّق [اتفاقية تجنب الازدواج الضريبي بين بريطانيا وإسبانيا](https://www.gov.uk/government/publications/spain-tax-treaties) حقوق الفرض: نص 2013، نافذ منذ 12 يونيو 2014، ثم عُدّل بالأداة متعددة الأطراف. والاتفاقية ليست تنازلًا عن الضريبة الإسبانية أو البريطانية. وتبقى حسابات الشركة وبيان التأكيد لدى Companies House واجبين. وإذا أرسلت HMRC إشعارًا بتقديم [إقرار ضريبة الشركات](https://www.gov.uk/company-tax-returns)، فالتقديم واجب حتى مع خسارة أو عدم استحقاق ضريبة شركات.",
      },
      {
        title: "مثال افتراضي لمسار المستندات",
        body: "تفكّر «لوسيا»، وهي مصممة منتجات تقيم في فالنسيا، في شركة بريطانية للعقود الخارجية مع الإبقاء على أي صفة autónomo أو وضع إحصائي إسباني ضمن المراجعة. تطابق اللقبين والعلامات في جوازها الصادر مع كشف الحساب، وتؤكد مع ACSP أن رقم NIE لا يحل محل مجموعة الهوية المصوّرة المطلوبة، ثم تراجع مع asesor fiscal مكان تنفيذ العمل، والجهة التي ينبغي أن تصدر الفاتورة، وما إذا كانت ضريبة القيمة المضافة الإسبانية أو التصفية الذاتية أو OSS تنطبق. وإذا طلبت جهة إسبانية لاحقًا شهادة الشركة البريطانية، تحصل على متطلبات التصديق والترجمة الدقيقة قبل طلب الأبوستيل البريطاني. هذا مثال افتراضي موضّح، وليس نتيجة لعميل حقيقي.",
      },
      {
        title: "خطّط لطلبك",
        body: "أخبرنا بمكان إقامتك في إسبانيا، وجنسيتك، ومكان تنفيذ العمل، وهل لديك autónomo أو SL أصلًا، قبل الدفع. راجع [الباقات](/packages) أو [تواصل مع Eteform](/contact). واتساب: +44 7418 316616 — [محادثة مع Eteform](https://wa.me/447418316616).",
      },
    ],
    sectionsEn: [
      {
        title: "A UK Ltd is not an autónomo, an SL or a Spanish company",
        body: "A UK Ltd is registered with Companies House. In Spain, many individuals trade as trabajadores autónomos after Social Security affiliation in the special self-employed regime (RETA) and related Tax Agency census steps through the Agencia Tributaria Sede electrónica. A sociedad de responsabilidad limitada (SL) is a Spanish company created under Spanish company law and inscribed in the competent Registro Mercantil. See the [Punto de Acceso General](https://administracion.gob.es/tu-espacio-europeo/derechos-obligaciones/empresas/inicio-gestion-cierre/registro-cambio-cierre/crear) and the [Seguridad Social sede](https://sede.seg-social.gob.es/). A UK Ltd does not allocate a Spanish company NIF, create autónomo status, form an SL or register a Spanish branch. Remote UK contracting does not force every founder into those Spanish forms. If you already trade in Spain, map how the UK company relates to that status before moving contracts, and ask a Spanish asesor fiscal about census filings, invoicing and any regional or municipal licence your activity needs. [UK guidance](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries) allows a director to live in Spain. The company still needs a real registered office in the UK jurisdiction where it is registered: [company address](https://www.gov.uk/limited-company-formation/company-address). An address in Spain does not take that office’s place.",
      },
      {
        title: "Passport names: keep both Spanish surnames as issued",
        body: "Spanish civil naming commonly uses two surnames. Use the name fields on your issued passport—including both surnames and accents such as á, é, í, ó, ú and ñ—and compare them with the machine-readable zone (MRZ). Do not invent a single “English surname” by dropping the second apellido, and do not strip accents. If the visible line and the MRZ differ, show both to the checker before filing. The [Companies House verification standard](https://www.gov.uk/guidance/how-to-meet-companies-house-identity-verification-standard) confirms name and date of birth; it has no Spanish surname-conversion rule.",
      },
      {
        title: "Identity checks: a NIE is not an automatic passport substitute",
        body: "Prepare the Spanish file in this order: the issued passport, with both surnames and the accents; former names, date of birth, the home address in Spain and the previous twelve months; the extra papers the checker asks for; and the proposed directors, shareholders and people with significant control, plus where the work is done and who the customers are. The Spanish NIE (Número de Identidad de Extranjero) identifies foreigners who deal with Spain for economic, professional or social reasons: [Sede Electrónica de la Policía Nacional — asignación de NIE](https://sede.policia.gob.es/portalCiudadano/_es/tramites_extranjeria_tramite_asignacion_nie). A NIE number alone is not a photographic passport and does not automatically replace the identity documents Companies House expects. Bring the combination the ACSP confirms for your route. The ACSP has to follow the Companies House checking standard. On the manual route the set is two photographic documents from group A, or one from group A and one from group B. Someone living outside the UK must include at least one document issued by a government. A passport without a chip is a reason to agree the route, not an acceptance promise. Eteform’s ACSP support covers every nationality, including a chipless passport, when the papers are valid and the checks pass. Success is not guaranteed. Ordinary UK compliance screening still applies. [Companies House requires identity verification](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house) for directors and people with significant control (PSCs). Link the verified identity to each relevant role; verifying as a director does not replace a separate PSC linkage where that role applies. Not every shareholder is automatically a PSC—rights and circumstances matter.",
      },
      {
        title: "Apostilles: ask the recipient first",
        body: "The [HCCH status table](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41) records the Apostille Convention in force for Spain from 25 September 1978 and for the United Kingdom from 24 January 1965 (both by ratification). If a Spanish recipient requests your UK company certificate, ask whether it needs an original or certified copy, a paper or accepted electronic apostille, and a Spanish translation. The [UK Legalisation Office](https://www.gov.uk/get-document-legalised) apostilles eligible UK documents, including certain Companies House certificates, and cannot legalise Spanish-issued documents. Spanish-issued public documents for use abroad follow Spain’s designated competent authorities—administrative, judicial and notarial routes differ: [HCCH Spain authority](https://www.hcch.net/en/states/authorities/details3/?aid=346). Within the EU, [Regulation (EU) 2016/1191](https://eur-lex.europa.eu/EN/legal-content/summary/simplifying-the-circulation-of-certain-public-documents-within-the-eu.html) removes apostille for certain personal public documents circulating between EU authorities; it does not exempt a UK Companies House certificate. The apostille confirms the signature or seal on that Spanish or UK paper. It does not decide a bank file or Spanish tax residence.",
      },
      {
        title: "Accounts, cross-border receipts and EU VAT / OSS",
        body: "Account approval is a separate decision from the Companies House filing. Before you build the business around an account, match the provider’s tests to the owners, residence in Spain, the activity and the payments you expect. Within the agreed service we prepare and file a WorldFirst application. WorldFirst decides eligibility, currencies and any route connected to Spain. Opening an account is not promised. Cross-border digital services and ecommerce are not one automatic VAT story. For eligible B2C services and distance sales of goods across the EU, the optional One-Stop Shop (OSS) lets taxable persons register in one Member State and file a single electronic VAT return: [Your Europe OSS](https://europa.eu/youreurope/business/finance-and-tax/vat/one-stop-shop/index_en.htm) and the Agencia Tributaria [ventanilla única overview](https://sede.agenciatributaria.gob.es/Sede/iva/iva-comercio-electronico/cuestiones-generales.html). OSS is optional and distinct from B2B reverse-charge or Spanish domestic VAT. Ask a Spanish tax adviser before changing the invoicing entity or regime.",
      },
      {
        title: "Tax residence, impatriados option, PE and UK filings",
        body: "Spanish personal tax residence turns on [Article 9 of the IRPF Law](https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c02-irpf-cuestiones-generales/sujecion-irpf-aspectos-personales/residencia-habitual-territorio-espanol.html): more than 183 days in Spain in the calendar year, or having in Spain the main centre or base of activities or economic interests. Spanish tax residents are generally taxed under IRPF on a worldwide basis; UK incorporation alone is not a Spanish tax holiday. The special impatriados regime (often called “Beckham”) under Article 93 IRPF is an option for individuals who acquire Spanish tax residence because they move to Spain and meet statutory conditions, including a five-year prior non-residence test and qualifying relocation grounds (employment—including certain remote work—administrator, entrepreneurial activity or highly qualified professional services). It is exercised through Agencia Tributaria procedures (commonly Form 149 to opt; Form 151 for returns): [AEAT impatriados manual](https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/manual-tributacion-no-residentes/regimenes-opcionales/regimen-especial-impatriados.html). Forming a UK Ltd does not enrol you automatically. A non-resident entity’s establecimiento permanente in Spain is defined by Spanish law and, where a treaty applies, by that treaty: [AEAT PE definition](https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/manual-sociedades-2025/capitulo-16-impuesto-sobre-renta-residentes/definicion-establecimiento-permanente.html). Mere UK registration, or a director who lives in Spain, is not by itself an automatic PE conclusion—seek Spanish advice on fixed place, agent and activity facts. Britain and Spain coordinate taxing rights in the [UK–Spain double taxation convention](https://www.gov.uk/government/publications/spain-tax-treaties): the 2013 text, in force on 12 June 2014, later modified by the Multilateral Instrument. That convention is not a waiver of Spanish or UK tax. The UK company still files its Companies House accounts and confirmation statement. If HMRC sends a notice to deliver a [Company Tax Return](https://www.gov.uk/company-tax-returns), the return is due even when the year shows a loss or no Corporation Tax to pay.",
      },
      {
        title: "A hypothetical document journey",
        body: "Lucía, a product designer based in Valencia, considers a UK Ltd for overseas retainers while keeping any Spanish autónomo or census status in view. She matches both surnames and accents on her issued passport with her bank statement, confirms with the ACSP that her NIE number does not replace the required photographic identity set, and reviews with an asesor fiscal where the work is performed, which entity should invoice, and whether Spanish VAT, reverse charge or OSS applies. If a Spanish body later requests her UK certificate, she confirms certification and translation needs before a UK apostille. This is a labelled hypothetical, not a client result.",
      },
      {
        title: "Plan your application",
        body: "Tell us where you live in Spain, your nationality, where the work is done, and whether an autónomo or an SL already exists, before you pay. See [packages](/packages) or [contact Eteform](/contact). WhatsApp: +44 7418 316616 — [chat with Eteform](https://wa.me/447418316616).",
      },
    ],
    faqsAr: [
      {
        id: "spain-copy-faq-1",
        question: "هل يمكنني أن أكون مديرًا بريطانيًا وأنا مقيم في إسبانيا؟",
        answer: "نعم، مع استيفاء أهلية المدير والتحقق من الهوية؛ فالإقامة في بريطانيا ليست شرطًا. لكن تنفيذ العمل من إسبانيا يستدعي تقييمًا إسبانيًا للضريبة والضمان الاجتماعي والتسجيل.",
      },
      {
        id: "spain-copy-faq-2",
        question: "هل تجعلني الشركة البريطانية autónomo أو تنشئ SL؟",
        answer: "لا. فهذان حدثان قانونيان إسبانيان. وتسجيل Companies House لا يحل محل شكل إسباني قد يحتاجه نشاطك أصلًا.",
      },
      {
        id: "spain-copy-faq-3",
        question: "هل يمكنني استخدام NIE بدل جواز السفر في فحوص Companies House؟",
        answer: "ليس تلقائيًا. فـ NIE رقم هوية للأجانب في إسبانيا؛ ولا يزال التحقق يحتاج المستندات التي يؤكدها ACSP لمسارك.",
      },
      {
        id: "spain-copy-faq-4",
        question: "هل نظام Beckham / impatriados تلقائي إذا أسّست شركة بريطانية؟",
        answer: "لا. فهو خيار ضريبي إسباني شخصي اختياري لمن يستوفي شروط الانتقال واكتساب الإقامة الضريبية، عبر إجراءات Agencia Tributaria. والتأسيس البريطاني لا يُدرِجك.",
      },
      {
        id: "spain-copy-faq-5",
        question: "هل يجب أن تستخدم كل عملية رقمية أو تجارة إلكترونية نظام OSS؟",
        answer: "لا. فـ OSS تبسيط اختياري لتوريدات B2C عبر الحدود المؤهلة. وقد تنطبق التصفية الذاتية في B2B أو ضريبة القيمة المضافة الإسبانية المحلية وفق الوقائع.",
      },
      {
        id: "spain-copy-faq-6",
        question: "هل يخلق المدير المقيم في إسبانيا منشأة دائمة إسبانية تلقائيًا للشركة البريطانية؟",
        answer: "لا توجد قاعدة تلقائية منشورة من هذا النوع. فالمنشأة الدائمة تتوقف على مكان العمل الثابت والوكيل والنشاط—اطلب رأيًا إسبانيًا لحالتك.",
      },
    ],
    faqsEn: [
      {
        id: "spain-copy-faq-1",
        question: "Can I be a UK director while living in Spain?",
        answer: "Yes, subject to director eligibility and identity checks; UK residence is not required. Work from Spain still needs Spanish tax, Social Security and registration review.",
      },
      {
        id: "spain-copy-faq-2",
        question: "Does a UK Ltd make me an autónomo or create an SL?",
        answer: "No. Those are Spanish legal events. Companies House registration does not substitute for a Spanish form your activity already requires.",
      },
      {
        id: "spain-copy-faq-3",
        question: "Can I use my NIE instead of my passport for Companies House checks?",
        answer: "Not automatically. The NIE is a Spanish foreigner identity number; verification still needs the documents your ACSP confirms for the route.",
      },
      {
        id: "spain-copy-faq-4",
        question: "Is the Beckham / impatriados regime automatic if I form a UK company?",
        answer: "No. It is an optional Spanish personal-tax election for qualifying relocators, exercised through Agencia Tributaria procedures. UK formation does not enrol you.",
      },
      {
        id: "spain-copy-faq-5",
        question: "Must every digital or ecommerce sale use OSS VAT?",
        answer: "No. OSS is optional for eligible B2C cross-border supplies. B2B reverse charge or Spanish domestic VAT may apply instead.",
      },
      {
        id: "spain-copy-faq-6",
        question: "Does a Spanish-resident director automatically create a Spanish permanent establishment for the UK company?",
        answer: "No automatic rule of that kind is published. PE turns on fixed place, agent and activity facts—seek Spanish advice.",
      },
    ],
  },

  italy: {
    h1Ar: "شركة UK Ltd من إيطاليا: دليل عملي للمؤسسين",
    h1En: "Forming a UK company from Italy: a practical guide for founders",
    metaAr: "دليلك لتسجيل شركة Ltd وأنت في إيطاليا: الفرق بين Codice Fiscale والجواز، وp.IVA وRegistro Imprese، والتحقق عبر ACSP، واختصاص الأبوستيل والضرائب بين البلدين.",
    metaEn: "Forming a UK Ltd while living in Italy? Understand Codice Fiscale vs passport, p.IVA and Registro Imprese, ACSP checks, apostille competence and Italy–UK tax facts.",
    leadAr: "تختلف احتياجات مطوّر مستقل في ميلانو يفوتر لعملاء أوروبيين عن احتياجات مشغّل تجارة إلكترونية في بولونيا يبيع سلعًا رقمية، أو مدير غير بريطاني يدير عقودًا متكررة من روما. لفاتورة من ميلانو، أو بيع رقمي من بولونيا، أو عقد متكرر من روما، سمِّ الطرف الموقّع أولًا: الشركة البريطانية، أو شكل التاجر الفردي الإيطالي، أو partita IVA. دوّن مكان إنجاز العمل، ومالك الشفرة أو العلامة، والحساب الذي يقبض. الشركة البريطانية قد تمسك العقد الخارجي. وهي تُبقي مكان العمل في إيطاليا، ولا تقوم مقام تسجيل إيطالي يحتاجه العمل أصلًا. تساعد Eteform في تأسيس الشركة البريطانية عن بُعد وفي فحص الهوية. انظر [الباقات](/packages) و[التحقق من الهوية](/identity-verification) قبل أن تختار. التأسيس لا يفتح حسابًا بنكيًا أو حساب دفع، ولا يبرئ ضريبة إيطالية، ولا يمنح إقامة.",
    leadEn: "A freelance developer in Milan invoicing EU clients, an ecommerce operator in Bologna selling digital goods, and a non-UK director managing retainers from Rome face different pressures. For a Milan invoice, a Bologna digital sale or a Rome retainer, name the signer first: the UK company, an Italian sole-trader form, or a partita IVA. Note where the work is done, who owns the code or the brand, and which account is paid. The UK company can hold the foreign contract. It leaves the Italian workplace where it is, and it does not stand in for an Italian registration the work already needs. Eteform supports remote UK company formation and identity verification. Compare [packages](/packages) and [identity verification](/identity-verification). Formation does not guarantee a bank or payment account, Italian tax clearance or immigration rights.",
    sectionsAr: [
      {
        title: "الشركة البريطانية ليست ditta individuale ولا impresa ولا p.IVA إيطالية",
        body: "تُسجَّل الشركة البريطانية الخاصة المحدودة، UK Ltd، لدى Companies House. أما في إيطاليا، فالفرد الذي يزاول نشاطًا مهنيًا لا يستلزم القيد في Registro delle Imprese (أو REA) يفتح أو يعدّل أو يغلق partita IVA عادةً لدى Agenzia delle Entrate عبر النموذج AA9/12. وإذا كان النشاط impresa أو نشاطًا حرفيًا يستلزم القيد في Registro delle Imprese أو REA، فتوجّه الإرشادات الإيطالية المؤسسين إلى Comunicazione Unica d’impresa لدى Infocamere، التي تجمع خطوات partita IVA مع تسجيل الغرفة التجارية: راجع [Agenzia delle Entrate — Partita IVA للأشخاص الطبيعيين](https://www.agenziaentrate.gov.it/portale/schede/istanze/aa9_11-apertura-variazione-chiusura-pf/scheda-informativa-aa9_11) و[Registro Imprese](https://www.registroimprese.it/). ولا تمنح الشركة البريطانية رقم partita IVA إيطاليًا، ولا تنشئ ditta individuale، ولا تقيّدك في Registro Imprese، ولا تسجّل فرعًا إيطاليًا. والمصطلحات الإيطالية واضحة: impresa individuale / ditta individuale تصف أشكال التاجر الفردي الإيطالية؛ وpartita IVA هو المعرّف الضريبي/ضريبة القيمة المضافة الذي يُفتح عبر القنوات أعلاه. والتعاقد عن بُعد عبر شركة بريطانية لا يعني أن كل مؤسس ملزم بفتح p.IVA إيطالية. وما إذا نشأت أسئلة تسجيل محلي أو اشتراكات اجتماعية إيطالية يعتمد على مكان العمل وكيفيته فعليًا—لا على التأسيس لدى Companies House وحده. واسأل commercialista إيطاليًا قبل نقل العقود أو افتراض تسجيلات إيطالية. ولا تقدّم Eteform تسجيلًا محليًا إيطاليًا، ولا قيد INPS، ولا ملفات gestione separata. الإقامة في ميلانو أو روما لا تمنع أن يكون الشخص مديرًا. [الإرشادات البريطانية](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries) لا تطلب سكنًا في بريطانيا. ما تحتاجه الشركة هو مكتب مسجّل فعلي في نطاق تسجيلها داخل المملكة المتحدة: [قواعد العنوان](https://www.gov.uk/limited-company-formation/company-address). واستوديو في إيطاليا شيء آخر.",
      },
      {
        title: "كتابة الاسم وCodice Fiscale",
        body: "راجع حقول الاسم في جواز سفرك الصادر فعليًا، بما فيها العلامات والجزيئات كما طُبعت، وقارنها بالمنطقة المقروءة آليًا، MRZ. لا تنشئ «اسمًا إنجليزيًا» بحذف العلامات. إذا اختلف السطر الظاهر عن صيغة المنطقة المقروءة آليًا، فاعرض الصيغتين على جهة التحقق قبل الإرسال. ويلزم [معيار Companies House للتحقق](https://www.gov.uk/guidance/how-to-meet-companies-house-identity-verification-standard) بالتأكد من الاسم وتاريخ الميلاد؛ وليس لديه قاعدة عامة لتحويل الحروف الإيطالية. وCodice Fiscale الإيطالي معرّف ضريبي من 16 حرفًا يُستخدم في التعامل مع الإدارات العامة الإيطالية. والصالح الوحيد هو ما يصدر عبر نظام Agenzia delle Entrate الرسمي—لا الرموز التي تولّدها برامج غير رسمية: [صفحة Codice Fiscale](https://www.agenziaentrate.gov.it/portale/codice-fiscale-e-tessera-sanitaria/che-cos-cittadini). وCodice Fiscale ليس جواز سفر، ولا يحل تلقائيًا محل مستندات الهوية المصوّرة التي تتوقعها Companies House. أحضر المجموعة التي يؤكدها مزوّد ACSP لمسارك.",
      },
      {
        title: "مستندات الهوية والتحقق عبر ACSP",
        body: "رتّب ملف إيطاليا بهذا الترتيب: جواز السفر الصادر بالعلامات والجزيئات كما طُبع؛ والأسماء السابقة وتاريخ الميلاد وعنوان السكن في إيطاليا وسجل الاثني عشر شهرًا والبريد الخاص؛ والأوراق المساندة التي تطلبها جهة التحقق؛ وبيانات المديرين والمساهمين والأشخاص ذوي السيطرة الجوهرية مع مكان العمل والعملاء. يمكن لمؤسس في إيطاليا استخدام فحص Eteform عبر ACSP لأي جنسية، بما فيها جواز بلا شريحة، وقد يُرفض الملف. المجموعة اليدوية وثيقتان مصوّرتان من المجموعة A، أو واحدة منها مع وثيقة من المجموعة B، ويضم المقيم خارج بريطانيا وثيقة حكومية واحدة على الأقل. غياب الشريحة سؤال عن المسار فقط. والفحص يبقى، والدعم ليس موافقة. وتخضع الطلبات للمراجعة الاعتيادية للامتثال البريطاني؛ والدعم لا يضمن القبول. وتفرض [Companies House](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house) تحقق الهوية على المديرين والأشخاص ذوي السيطرة الجوهرية PSC. ويجب ربط الهوية المتحقَّق منها بكل دور ذي صلة؛ فتحقق المدير لا يغني عن ربط منفصل لدور السيطرة الجوهرية حيث ينطبق. وليس كل مساهم شخصًا ذا سيطرة تلقائيًا؛ فالحقوق والظروف هي المعيار.",
      },
      {
        title: "الأبوستيل وقواعد المستندات العامة الأوروبية",
        body: "يسجّل [جدول الحالة لدى مؤتمر لاهاي](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41) سريان اتفاقية الأبوستيل لإيطاليا منذ 11 فبراير 1978 وللمملكة المتحدة منذ 24 يناير 1965 (بالتّصديق لكلا الطرفين). إذا طلبت جهة إيطالية شهادة شركتك البريطانية، فاسأل هل تحتاج الأصل أم نسخة مصدقة، وأبوستيل ورقيًا أم إلكترونيًا مقبولًا لديها، وترجمة إيطالية. يضيف [مكتب التصديق البريطاني](https://www.gov.uk/get-document-legalised) الأبوستيل إلى المستندات البريطانية المؤهلة، بما فيها بعض شهادات Companies House، ولا يصدّق المستندات الصادرة من إيطاليا. أما المستند العام الإيطالي المطلوب استخدامه في الخارج، فاتبع تقسيم السلطات المختصة الإيطالية. للمستندات القضائية والأعمال التوثيقية تُعيَّن النيابة العامة (Procura) لدى المحاكم التي صدرت فيها المستندات. ولسائر المستندات الإدارية المشمولة بالاتفاقية—وكذلك، بموجب إخطار HCCH الساري منذ 31 مارس 2011، لمستندات الأحوال المدنية—يعمل المحافظ (Prefetto) ذو الاختصاص الإقليمي (مع ترتيبات خاصة لوادي أوستا ومقاطعتي ترينتو وبولزانو): [سلطة إيطاليا لدى HCCH](https://www.hcch.net/en/states/authorities/details3/?aid=327). وبين سلطات الاتحاد الأوروبي تُسقط [اللائحة (EU) 2016/1191](https://eur-lex.europa.eu/EN/legal-content/summary/simplifying-the-circulation-of-certain-public-documents-within-the-eu.html) الأبوستيل عن بعض المستندات الشخصية العامة. شهادة Companies House البريطانية خارج هذا الإعفاء. وهذا الأبوستيل يخص التوقيع أو الختم، ولا يقول شيئًا عن ملف بنك إيطالي أو الإقامة الضريبية في إيطاليا.",
      },
      {
        title: "الحسابات والإيصالات عبر الحدود وضريبة القيمة المضافة",
        body: "قرار الحساب ليس هو التأسيس. طابق أسئلة المزوّد مع المالكين والحياة في إيطاليا والعمل والمدفوعات قبل الاعتماد على حساب. وفي الخدمة المتفق عليها نُعد طلب WorldFirst ونرسله. ويختار WorldFirst الأهلية والعملات وأي مسار إيطالي. ولا يُوعد بحساب. وضريبة القيمة المضافة الإيطالية لا تُحسم لأن المشتري في الخارج أو الفاتورة باليورو. خدمات B2C المؤهلة ومبيعات السلع عن بُعد داخل الاتحاد قد تستخدم OSS الاختياري: تسجيل في دولة عضو واحدة وإقرار إلكتروني واحد: [Your Europe OSS](https://europa.eu/youreurope/business/finance-and-tax/vat/one-stop-shop/index_en.htm). التعريف والأنظمة الإيطالية تبقى عند Agenzia delle Entrate. وOSS خيار، وليس التصفية الذاتية في B2B، وليس ضريبة القيمة المضافة المحلية. اسأل مستشارًا إيطاليًا قبل تغيير جهة الفوترة.",
      },
      {
        title: "الضرائب والمنشأة الدائمة والالتزامات البريطانية",
        body: "ترتبط الإقامة الضريبية الإيطالية الشخصية وتسجيل النشاط المحلي وتحليل المنشأة الدائمة بمكان سكنك ومكان ممارسة النشاط فعليًا، لا بمكان تأسيس الشركة البريطانية وحده. ومجرد التسجيل البريطاني، أو كون المدير مقيمًا في إيطاليا، ليس بذاته خلاصة منشأة دائمة إيطالية تلقائية. فمكان العمل الثابت والوكيل المعتمد والنشاط في إيطاليا يحتاجون إلى رأي مهني إيطالي. ولا نفرض هيكل شركة أم بريطانية، ولا ندّعي واجبات INPS أو gestione separata أو الغرفة التجارية تلقائيًا من التأسيس البريطاني وحده. تنسّق [اتفاقية تجنب الازدواج الضريبي بين بريطانيا وإيطاليا](https://www.gov.uk/government/publications/italy-tax-treaties) حقوق الفرض: نص 1988، نافذ منذ 31 ديسمبر 1990. والاتفاقية ليست تنازلًا عن الضريبة الإيطالية أو البريطانية. ضع حسابات الشركة البريطانية وبيان التأكيد في رزنامة Companies House. وإذا وصل إشعار من HMRC بتقديم [إقرار ضريبة الشركات](https://www.gov.uk/company-tax-returns)، فالإقرار مطلوب حتى لو كانت السنة خسارة أو لم تستحق ضريبة شركات.",
      },
      {
        title: "مثال افتراضي لمسار المستندات",
        body: "يفكّر «ماركو»، وهو متعاقد برمجيات يقيم في ميلانو، في شركة بريطانية للعقود الخارجية مع الإبقاء على أي partita IVA أو وضع غرفة تجارية إيطالي ضمن المراجعة. يطابق الاسم ذا العلامات في جوازه الصادر مع كشف الحساب، ويؤكد مع ACSP أن Codice Fiscale لا يحل محل مجموعة الهوية المصوّرة المطلوبة، ثم يراجع مع commercialista مكان تنفيذ العمل، والجهة التي ينبغي أن تصدر الفاتورة، وما إذا كانت ضريبة القيمة المضافة الإيطالية أو التصفية الذاتية أو OSS تنطبق. وإذا طلبت جهة إيطالية لاحقًا شهادة الشركة البريطانية، يحصل على متطلبات التصديق والترجمة الدقيقة قبل طلب الأبوستيل البريطاني. هذا مثال افتراضي موضّح، وليس نتيجة لعميل حقيقي.",
      },
      {
        title: "خطّط لطلبك",
        body: "أخبرنا بمكان إقامتك في إيطاليا، وجنسيتك، ومكان تنفيذ العمل، وهل لديك partita IVA أو قيد في Registro Imprese أصلًا، قبل الدفع. راجع [الباقات](/packages) أو [تواصل مع Eteform](/contact). واتساب: +44 7418 316616 — [محادثة مع Eteform](https://wa.me/447418316616).",
      },
    ],
    sectionsEn: [
      {
        title: "A UK Ltd is not a ditta individuale, an impresa or an Italian p.IVA",
        body: "A UK Ltd is registered with Companies House. In Italy, a natural person who carries on a professional activity that does not require inscription in the Registro delle Imprese (or REA) typically opens, varies or closes a partita IVA with the Agenzia delle Entrate using modello AA9/12. Where the activity is an impresa or artigianale activity that must be entered in the Registro delle Imprese or REA, Italian guidance directs founders to Infocamere’s Comunicazione Unica d’impresa, which handles the partita IVA steps together with chamber registration: [Agenzia delle Entrate — Partita IVA persone fisiche](https://www.agenziaentrate.gov.it/portale/schede/istanze/aa9_11-apertura-variazione-chiusura-pf/scheda-informativa-aa9_11) and [Registro Imprese](https://www.registroimprese.it/). A UK Ltd does not allocate an Italian partita IVA, create a ditta individuale, enrol you in the Registro Imprese, or register an Italian branch. Plain Italian terms matter: impresa individuale / ditta individuale describe Italian sole-trader business forms; partita IVA is the VAT/tax identifier opened through the Italian channels above. Remote UK contracting does not mean every founder must open an Italian p.IVA. Whether Italian local registration or social-contribution questions arise depends on where and how you actually work—not on Companies House incorporation alone. Ask an Italian commercialista before changing contracts or assuming Italian enrolments. Eteform does not provide Italian local registration, INPS enrolment or gestione separata filings. Living in Milan or Rome is compatible with being a director. [UK guidance](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries) does not demand a UK home. What the company must have is a physical registered office in its UK registration area: [company address](https://www.gov.uk/limited-company-formation/company-address). A studio address in Italy is a different thing.",
      },
      {
        title: "Passport names and Codice Fiscale",
        body: "Use the name fields on your issued passport, including accents and particles as printed, and compare them with the machine-readable zone (MRZ). Do not invent an “English name” by stripping accents. If the visible line and the MRZ differ, show both to the checker before filing. The [Companies House verification standard](https://www.gov.uk/guidance/how-to-meet-companies-house-identity-verification-standard) confirms name and date of birth; it has no Italian-letter conversion rule. The Italian Codice Fiscale is a 16-character tax identifier used in dealings with Italian public administrations. Only a Codice Fiscale issued through the official Agenzia delle Entrate system is valid—not a code generated by unofficial software: [Agenzia delle Entrate — Codice Fiscale](https://www.agenziaentrate.gov.it/portale/codice-fiscale-e-tessera-sanitaria/che-cos-cittadini). A Codice Fiscale is not a passport and does not automatically replace the photographic identity documents Companies House expects. Bring the combination the ACSP confirms for your route.",
      },
      {
        title: "Identity checks and documents",
        body: "Prepare the Italian file in this order: the issued passport, including accents and particles as printed; former names, date of birth, the home address in Italy and the previous twelve months; the extra papers the checker asks for; and the proposed directors, shareholders and people with significant control, plus where the work is done and who the customers are. A founder in Italy can use Eteform’s ACSP check for any nationality, including a passport that has no chip, and the file can still be refused. The manual set is two photo documents from group A, or one from group A and one from group B, and a person outside the UK includes at least one government document. The missing chip is only a question about the route. Screening still happens, and help is not an approval. [Companies House requires identity verification](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house) for directors and people with significant control (PSCs). Link the verified identity to each relevant role; verifying as a director does not replace a separate PSC linkage where that role applies. Not every shareholder is automatically a PSC—rights and circumstances matter.",
      },
      {
        title: "Apostilles and EU public-document rules",
        body: "The [HCCH status table](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41) records the Apostille Convention in force for Italy from 11 February 1978 and for the United Kingdom from 24 January 1965 (both by ratification). If an Italian recipient requests your UK company certificate, ask whether it needs an original or certified copy, a paper or accepted electronic apostille, and an Italian translation. The [UK Legalisation Office](https://www.gov.uk/get-document-legalised) apostilles eligible UK documents, including certain Companies House certificates, and cannot legalise Italian-issued documents. Italian-issued public documents for use abroad follow Italy’s divided competent authorities. For judicial documents and notarial acts, the public prosecutor (Procura) at the courts where the documents were issued is designated. For other administrative documents covered by the Convention—and, under the HCCH notification effective from 31 March 2011, for civil-status documents—the territorially competent Prefetto acts (with special arrangements for Valle d’Aosta and the provinces of Trento and Bolzano): [HCCH Italy authority](https://www.hcch.net/en/states/authorities/details3/?aid=327). Between EU authorities, [Regulation (EU) 2016/1191](https://eur-lex.europa.eu/EN/legal-content/summary/simplifying-the-circulation-of-certain-public-documents-within-the-eu.html) drops the apostille for some personal public documents. A UK Companies House certificate is outside that waiver. That apostille speaks to the signature or the seal. It says nothing about an Italian bank file or Italian tax residence.",
      },
      {
        title: "Accounts, cross-border receipts and VAT",
        body: "An account decision is not the incorporation. Match the provider’s questions to the owners, life in Italy, the work and the payments before you rely on an account. In the agreed service we prepare and send a WorldFirst application. WorldFirst chooses eligibility, currencies and any Italian route. No account is promised. Italian VAT is not settled because the buyer is abroad or the invoice is in euro. Eligible B2C services and EU distance sales of goods may use the optional OSS — one Member State registration and one electronic return: [Your Europe OSS](https://europa.eu/youreurope/business/finance-and-tax/vat/one-stop-shop/index_en.htm). The Italian identification and regimes stay with Agenzia delle Entrate. OSS is a choice. It is not the B2B reverse charge and it is not domestic Italian VAT. Ask an Italian adviser before the invoicing entity changes.",
      },
      {
        title: "Tax, permanent establishment and UK filings",
        body: "Italian personal tax residence, local activity registration and any permanent-establishment analysis turn on where you live and where the activity is carried on, not on UK incorporation alone. Mere UK company registration, or a director who lives in Italy, is not by itself an automatic Italian PE conclusion. Fixed place of business, dependent-agent facts and activity in Italy need Italian professional advice. We do not prescribe a UK-parent structure, and we do not claim automatic INPS, gestione separata or chamber duties from UK formation alone. Britain and Italy coordinate taxing rights in the [UK–Italy double taxation convention](https://www.gov.uk/government/publications/italy-tax-treaties): the 1988 text, in force on 31 December 1990. That convention is not a waiver of Italian or UK tax. Keep the UK company’s yearly accounts and confirmation statement on the Companies House calendar. A notice from HMRC to deliver a [Company Tax Return](https://www.gov.uk/company-tax-returns) still requires the return when the year is a loss or no Corporation Tax is due.",
      },
      {
        title: "A hypothetical document journey",
        body: "Marco, a software contractor based in Milan, considers a UK Ltd for overseas retainers while keeping any Italian partita IVA or chamber status in view. He matches the accented name on his issued passport with his bank statement, confirms with the ACSP that his Codice Fiscale does not replace the required photographic identity set, and reviews with a commercialista where the work is performed, which entity should invoice, and whether Italian VAT, reverse charge or OSS applies. If an Italian body later requests his UK certificate, he confirms certification and translation needs before a UK apostille. This is a labelled hypothetical, not a client result.",
      },
      {
        title: "Plan your application",
        body: "Tell us where you live in Italy, your nationality, where the work is done, and whether a partita IVA or a Registro Imprese entry already exists, before you pay. See [packages](/packages) or [contact Eteform](/contact). WhatsApp: +44 7418 316616 — [chat with Eteform](https://wa.me/447418316616).",
      },
    ],
    faqsAr: [
      {
        id: "italy-copy-faq-1",
        question: "هل يمكنني أن أكون مديرًا بريطانيًا وأنا مقيم في إيطاليا؟",
        answer: "نعم، مع استيفاء أهلية المدير والتحقق من الهوية؛ فالإقامة في بريطانيا ليست شرطًا. لكن تنفيذ العمل من إيطاليا يستدعي تقييمًا إيطاليًا للضريبة والتسجيل.",
      },
      {
        id: "italy-copy-faq-2",
        question: "هل تمنحني الشركة البريطانية partita IVA أو ditta individuale إيطالية؟",
        answer: "لا. فهذان ينشآن عبر Agenzia delle Entrate، وحيث يلزم عبر Registro Imprese / Comunicazione Unica. وتسجيل Companies House حدث قانوني مختلف.",
      },
      {
        id: "italy-copy-faq-3",
        question: "هل يمكنني استخدام Codice Fiscale بدل جواز السفر في فحوص Companies House؟",
        answer: "ليس تلقائيًا. فـ Codice Fiscale معرّف ضريبي إيطالي؛ ولا يزال التحقق يحتاج المستندات المصوّرة والحكومية التي يؤكدها ACSP لمسارك.",
      },
      {
        id: "italy-copy-faq-4",
        question: "هل أُلزم تلقائيًا بـ INPS أو gestione separata لأنني أسّست شركة بريطانية؟",
        answer: "لا توجد قاعدة تلقائية من هذا النوع هنا. فأسئلة الاشتراكات الاجتماعية الإيطالية تعتمد على نشاطك ووضعك—اسأل مستشارًا إيطاليًا؛ وEteform لا تقدّم تلك القيود.",
      },
      {
        id: "italy-copy-faq-5",
        question: "من يضع الأبوستيل على مستند عام إيطالي للاستخدام في الخارج؟",
        answer: "يعتمد على نوع المستند: Procura للمستندات القضائية والأعمال التوثيقية؛ وPrefetto (مع استثناءات إقليمية) لسائر المستندات الإدارية، ومنذ 31 مارس 2011 لمستندات الأحوال المدنية أيضًا. والمستندات البريطانية عبر مكتب التصديق البريطاني.",
      },
      {
        id: "italy-copy-faq-6",
        question: "هل تعني اتفاقية الضرائب بين البلدين انعدام الضريبة الإيطالية؟",
        answer: "لا. فهي توزّع حقوق الفرض وتخفيف الازدواج؛ وتظل الإقامة ومكان العمل والمنشأة الدائمة والدخل المعني خاضعة لمراجعة على الوقائع.",
      },
    ],
    faqsEn: [
      {
        id: "italy-copy-faq-1",
        question: "Can I be a UK director while living in Italy?",
        answer: "Yes, subject to director eligibility and identity checks; UK residence is not required. Work from Italy still needs Italian tax and registration review.",
      },
      {
        id: "italy-copy-faq-2",
        question: "Does a UK Ltd give me an Italian partita IVA or ditta individuale?",
        answer: "No. Those arise through Agenzia delle Entrate and, where required, Registro Imprese / Comunicazione Unica channels. Companies House registration is a different legal event.",
      },
      {
        id: "italy-copy-faq-3",
        question: "Can I use my Codice Fiscale instead of my passport for Companies House checks?",
        answer: "Not automatically. The Codice Fiscale is an Italian tax identifier; verification still needs the photographic and government documents your ACSP confirms for the route.",
      },
      {
        id: "italy-copy-faq-4",
        question: "Do I automatically owe INPS or gestione separata because I formed a UK company?",
        answer: "No automatic rule of that kind is stated here. Italian social-contribution questions depend on your activity and status—ask an Italian adviser; Eteform does not file those enrolments.",
      },
      {
        id: "italy-copy-faq-5",
        question: "Who apostilles an Italian public document for use abroad?",
        answer: "It depends on the document type: Procura for judicial documents and notarial acts; Prefetto (with regional exceptions) for other administrative documents and, since 31 March 2011, civil-status documents. UK documents use the UK Legalisation Office.",
      },
      {
        id: "italy-copy-faq-6",
        question: "Does the UK–Italy tax treaty mean no Italian tax?",
        answer: "No. It allocates taxing rights and relief; residence, place of work, permanent establishment and income still need a fact-based review.",
      },
    ],
  },

  singapore: {
    h1Ar: "شركة UK Ltd من سنغافورة: ابدأ من مكان عملك وإقامتك",
    h1En: "Form a UK company from Singapore: start from where you work and live",
    metaAr: "هل تفكر في شركة بريطانية محدودة من سنغافورة؟ الفرق بين ACRA والفرع الأجنبي، إقامة IRAS ونطاق GST، SingPass/FIN، أبوستيل SAL ودعم طلب الحساب.",
    metaEn: "Considering a UK Ltd from Singapore? ACRA vs foreign branch, IRAS residency and GST scope, SingPass/FIN naming, SAL apostille and account-application support.",
    leadAr: "مهندس منتجات في بونغول يفوتر لعميل SaaS أمريكي، أو مشغّل تجارة إلكترونية يجهّز الطلبات من جورونغ ويبيع للخارج، أو مهني على تصريح عمل يدير عقودًا عن بُعد؛ قد يفكر كلٌّ منهم في شركة بريطانية خاصة محدودة بالأسهم. هذه أمثلة موسومة، وليست ملفات عملاء ولا نتائج موعودة. الشركة البريطانية قد توقّع وتفوتر. وإذا أُنجز العمل فعلًا في سنغافورة فقد يبقى تسجيل [ACRA](https://www.acra.gov.sg/) لازمًا؛ والشهادة البريطانية لا تسوّي IRAS ولا تفتح حساب أعمال. تسأل Eteform عما يُباع من بونغول أو جورونغ، وأين يقيم الملّاك، وكيف تتحرك الأموال. هذه معلومات عامة، وليست استشارة ضريبية أو قانونية شخصية.",
    leadEn: "A product engineer in Punggol billing a US SaaS client, an ecommerce operator fulfilling from Jurong while selling overseas, or a professional on a work pass managing remote retainers may each consider a UK private company limited by shares. These are labelled hypotheticals, not client files and not promised results. The UK company can sign and invoice. Where the work is actually done in Singapore, an [ACRA](https://www.acra.gov.sg/) registration may still be required; the UK certificate does not settle IRAS and does not open a business account. Eteform asks what is sold from Punggol or Jurong, where the owners live, and how the money moves. This is general information, not personal tax or legal advice.",
    sectionsAr: [
      {
        title: "الشركة البريطانية ليست تسجيلًا تجاريًا في سنغافورة",
        body: "توضّح ACRA عدة هياكل محلية: المنشأة الفردية، والشراكة، والشراكة المحدودة، وشراكة المسؤولية المحدودة، والشركة (مثل الشركة الخاصة المحدودة). و[المنشأة الفردية](https://www.acra.gov.sg/register/business/choosing-business-structure/) ليست كيانًا قانونيًا منفصلًا عن المالك، بينما الشركة السنغافورية كيان منفصل. ولا يُنشئ أيًّا من ذلك شهادة تأسيس بريطانية. وإذا كانت شركة أجنبية ستقيم مكان عمل أو تمارس أعمالًا في سنغافورة، فمسار ACRA هو [تسجيل فرع شركة أجنبية](https://www.acra.gov.sg/register/foreign-business/foreign-company-branch/). ويتطلب ذلك مقدم خدمات شركات للتسجيل، وعنوان مكتب مسجَّل في سنغافورة، وممثلًا مفوضًا واحدًا على الأقل يستوفي متطلبات الإقامة المحلية. تأسيس شركة بريطانية لعقود خارجية لا يعني أن كل مؤسس يجب أن يسجّل فرعًا أجنبيًا في سنغافورة—اسأل مستشارًا سنغافوريًا هل يثير نشاطك المحلي الفعلي ذلك. قد تناسب الشركة البريطانية البرمجة أو التصميم أو التسويق الرقمي أو SaaS أو الدعم عن بُعد لعملاء في الخارج حين تريد جهة تعاقد واضحة. توسيع الخدمات عبر شركة سبب تجاري معتاد؛ ولا يحدد وحده أين تُفرض الضريبة على العمل. [القواعد البريطانية](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries) تسمح بإقامة المديرين خارج المملكة المتحدة مع عنوان مسجل مناسب هناك. والأسهم أو منصب المدير ليسا تأشيرة أو إقامة أو حق عمل بريطانيًا، والتأسيس ليس ترخيصًا قطاعيًا سنغافوريًا ولا موافقة على تصريح عمل. قبل الطلب، وضّح من يملك الأسهم، ومن يدير القرارات اليومية، ومن يتابع الإقرارات والمحاسبة—بما في ذلك أي شخص ذي سيطرة جوهرية.",
      },
      {
        title: "العناوين والأسماء والهوية الرقمية ليست بدائل لبعضها",
        body: "يجب أن يكون المكتب المسجَّل لدى ACRA عنوانًا في سنغافورة يمكنه استلام المراسلات الرسمية؛ وتوضّح ACRA أنه لا يلزم أن يكون مقر التشغيل ولا يجوز أن يكون صندوق بريد. ويقدّم المسؤولون أيضًا عناوين سكنية (مع عنوان اتصال اختياري للعرض العام). وهذا المكتب السنغافوري لا يحل محل المكتب المسجَّل البريطاني للشركة، كما أن مكتبًا افتراضيًا بريطانيًا لا يصبح عنوان عمل سنغافوريًا. طابق الأسماء مع جواز السفر حرفيًا، بما في ذلك أي أسماء بديلة في صفحة البيانات. ولا تخترع اسمًا قصيرًا «غربيًا» لـ Companies House. SingPass (ومعها MyInfo حيث تُستخدم) هوية رقمية وطنية لخدمات حكومية وخاصة—وقد تساعد في إكمال ملف رقمي سنغافوري حيث يلزم ذلك الملف، لكنها ليست استبدالًا تلقائيًا للجواز في التحقق من الهوية لدى Companies House. ورقم التعريف للأجانب (FIN) يعرّف فئات معيّنة من الأجانب لأغراض الهجرة والتسجيل المحلي؛ وهو كذلك ليس استبدالًا تلقائيًا للجواز لدى Companies House. أحضر التركيبة التي يؤكّدها مقدم الخدمات المعتمد لمسارك.",
      },
      {
        title: "الضريبة وGST باختصار — النطاق لا النسب",
        body: "وفق [قواعد إقامة الشركات لدى IRAS](https://www.iras.gov.sg/taxes/corporate-income-tax/basics-of-corporate-income-tax/tax-residency-of-a-company-certificate-of-residence)، تكون الشركة مقيمة ضريبيًا في سنغافورة لسنة تقدير معيّنة إذا مُورس التحكم والإدارة في سنغافورة خلال السنة التقويمية السابقة. والتحكم والإدارة يعنيان القرارات الاستراتيجية (مثل سياسة مجلس الإدارة). ومحل التأسيس ليس بالضرورة مؤشرًا. وفرع سنغافورة لشركة أجنبية لا يُعامل عمومًا كمقيم ضريبيًا في سنغافورة. والشركة المؤسسة في المملكة المتحدة مقيمة ضريبيًا فيها عادة وتحتاج سجلات وإقرارات بريطانية؛ وإن اتُّخذت القرارات الاستراتيجية من سنغافورة فخذ مسألة الإقامة المزدوجة إلى مستشارين قبل الاعتماد على أي هيكل. وللأفراد، تذكر [IRAS](https://www.iras.gov.sg/taxes/individual-income-tax/basics-of-individual-income-tax/tax-residency-and-tax-rates/working-out-my-tax-residency) أن كل دخل مكتسب في سنغافورة خاضع للضريبة. وتؤثر صفة المقيم الضريبي (مواطن/مقيم دائم يقيم عادة، أو أجنبي يستوفي اختبارات الأيام/العمل) في الشرائح والإعفاءات. وتشير IRAS إلى أن المقيمين يُفرض عليهم الدخل المكتسب في سنغافورة، وأن الدخل ذي المصدر الأجنبي المُدخل إلى سنغافورة معفى عمومًا للأفراد (مع استثناء الشراكات). والدخل الذي تكسبه وأنت تعمل من سنغافورة لا يصبح «أجنبيًا» تلقائيًا لأن الفاتورة بريطانية. اسأل مستشارًا عن الرواتب والأرباح وإدارة الشركة البريطانية من سنغافورة. وضريبة السلع والخدمات (GST) مسألة منفصلة. و[التسجيل الإلزامي لـ GST](https://www.iras.gov.sg/taxes/goods-services-tax-%28gst%29/gst-registration-deregistration/do-i-need-to-register-for-gst) يعتمد على رقم الأعمال الخاضع وفق الرؤية الرجعية أو الاستشرافية لدى IRAS (أكثر من مليون دولار سنغافوري). ويشمل رقم الأعمال الخاضع التوريدات الخاضعة في سنغافورة في سياق الأعمال (بالسعر القياسي والصفرية)، لا كل فاتورة خارجية. لا تفترض أن شركة بريطانية تبيع خدمات دولية فقط خارج نطاق GST—أو داخله تلقائيًا. أكّد مع إرشادات IRAS أو مستشار GST. وهذه الصفحة لا تذكر نسب GST أو ضريبة الشركات. و[اتفاقية الازدواج الضريبي بين المملكة المتحدة وسنغافورة](https://www.gov.uk/government/publications/singapore-tax-treaties) قد توزع حقوق الفرض؛ وليست إعفاءً تلقائيًا.",
      },
      {
        title: "الأبوستيل عندما تطلبه الجهة المستلمة",
        body: "أودعت سنغافورة وثيقة انضمامها إلى اتفاقية الأبوستيل في 18 يناير 2021؛ و[دخلت الاتفاقية حيز النفاذ لسنغافورة في 16 سبتمبر 2021](https://www.hcch.net/en/news-archive/details/?varevent=781). والمملكة المتحدة وسنغافورة كلتاهما في [جدول حالة مؤتمر لاهاي](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41). و[أكاديمية القانون السنغافورية (SAL)](https://www.hcch.net/en/states/authorities/details3/?aid=1156) هي السلطة المختصة المعيَّنة؛ وتتم الطلبات والتحقق عبر [legalisation.sal.sg](https://legalisation.sal.sg/)، بما في ذلك التحقق من e-Apostille / Apostille. والمستندات البريطانية العامة للاستخدام في سنغافورة تمر عبر [خدمة التصديق البريطانية](https://www.gov.uk/get-document-legalised). والأبوستيل يثبت التوقيع أو الختم لا المضمون. اسأل الجهة أولًا—فكثير من خطوات التأسيس لا تحتاجه.",
      },
      {
        title: "الحساب: مساعدة في الطلب لا موافقة",
        body: "المساعدة في [الباقات الحالية](/packages) مساعدة في الطلب. وعند شمولها نُعد طلب WorldFirst ونقدّمه. ويقرر WorldFirst الأهلية والمسارات والموافقة. والإقامة في سنغافورة لا تضمن حسابًا. أكّد الملاءمة قبل الدفع. وحساب الأعمال وبوابة الدفع منتجان مختلفان. والجنسية وحدها لا تُقدّم ملفًا ولا تستبعده.",
      },
      {
        title: "المستندات والهوية لدى Companies House",
        body: "[Companies House](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house) تشترط التحقق من هوية المديرين وأصحاب السيطرة الجوهرية (PSC). ويجب ربط الهوية المتحقَّق منها بكل دور ذي صلة؛ فالتحقق بصفة مدير لا يغني عن ربط منفصل لدور PSC حيث ينطبق. وليس كل مساهم PSC. يمكن لـ Eteform إجراء فحص ACSP من سنغافورة لأي جنسية، بما فيها جواز بلا شريحة قابلة للقراءة. وتبقى المستندات خاضعة للفحص، والموافقة غير مضمونة. راجع [التحقق من الهوية](/identity-verification).",
      },
      {
        title: "تواصل معنا قبل الدفع",
        body: "أخبرنا بنشاطك، وأين تقيم أنت وفريقك، وأسواق عملائك، وتدفق الأموال المتوقع. نشرح الخطوات والمستندات وحدود مساعدتنا. واتساب: +44 7418 316616 — [تواصل مع Eteform](https://wa.me/447418316616).",
      },
    ],
    sectionsEn: [
      {
        title: "A UK Ltd is not a Singapore business registration",
        body: "ACRA describes several Singapore structures: sole proprietorship, partnership, limited partnership, limited liability partnership and company (such as a private limited company). A [sole proprietorship](https://www.acra.gov.sg/register/business/choosing-business-structure/) is not a separate legal entity from the owner. A Singapore company is. None of these is created by a UK certificate of incorporation. If a foreign company will establish a place of business or carry on business in Singapore, ACRA’s path is to [register as a foreign company branch](https://www.acra.gov.sg/register/foreign-business/foreign-company-branch/). That route needs a corporate service provider to file, a Singapore registered office address, and at least one authorised representative who meets local residency requirements. Forming a UK Ltd for overseas contracts does not itself mean every founder must register a Singapore foreign branch—ask a Singapore adviser whether your actual local activity triggers that. A UK company can still suit software, design, digital marketing, SaaS or remote support for overseas clients when you want a clear contracting entity. Using a UK company for overseas software or support is a commercial choice. It does not decide whether work done in Singapore is taxed there. A director may live in Singapore. [UK rules](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries) still require an appropriate registered office in the UK. Shares or a directorship are not a UK visa, residence or work right, and incorporation is not a Singapore sector licence or work-pass approval. Before you apply, note who owns the shares, who runs day-to-day decisions, and who will handle filings and accounting—including any person with significant control.",
      },
      {
        title: "Addresses, names and digital identity are not interchangeable",
        body: "A Singapore ACRA registered office must be a Singapore address that can receive official communications; ACRA notes it does not need to be your place of operation and cannot be a P.O. box. Officers also file residential addresses (with an optional contact address for public display). That Singapore registered office does not replace the company’s UK registered office, and a UK virtual office does not become a Singapore business address. Use passport names exactly, including any aliases shown on the biodata page. Do not invent a “Western” short name for Companies House. SingPass (with MyInfo where used) is Singapore’s national digital identity for government and private services—it can help complete a Singapore digital profile where that profile is needed, but it is never an automatic passport replacement for UK Companies House identity verification. A Foreign Identification Number (FIN) identifies certain foreigners for Singapore immigration and local registration; it is likewise not an automatic passport substitute for Companies House. Bring the combination your ACSP confirms for your route.",
      },
      {
        title: "Tax and GST in brief — scope, not rates",
        body: "Under [IRAS company tax residency rules](https://www.iras.gov.sg/taxes/corporate-income-tax/basics-of-corporate-income-tax/tax-residency-of-a-company-certificate-of-residence), a company is a Singapore tax resident for a Year of Assessment when its control and management were exercised in Singapore in the preceding calendar year. Control and management means strategic decisions (for example board policy). Place of incorporation is not necessarily indicative. A Singapore branch of a foreign company is generally not treated as Singapore tax resident. A UK-incorporated company is usually UK tax resident and still needs UK records and filings; if strategic decisions are made in Singapore, take the dual-residence question to advisers before you rely on any structure. For individuals, [IRAS](https://www.iras.gov.sg/taxes/individual-income-tax/basics-of-individual-income-tax/tax-residency-and-tax-rates/working-out-my-tax-residency) states that all income earned in Singapore is taxable. Tax residency (citizen/PR who normally resides, or foreigner meeting day/work tests) affects rates and reliefs. IRAS notes that tax residents are taxed on income earned in Singapore, and that foreign-sourced income brought into Singapore is generally tax-exempt for individuals (with a partnership exception). Income you earn while working from Singapore is not automatically “foreign” because the invoice is British. Ask an adviser about salary, dividends and UK-company management from Singapore. GST is a separate question. [Compulsory GST registration](https://www.iras.gov.sg/taxes/goods-services-tax-%28gst%29/gst-registration-deregistration/do-i-need-to-register-for-gst) turns on taxable turnover under IRAS’s retrospective or prospective views (more than S$1 million). Taxable turnover covers taxable supplies made in Singapore in the course of business (standard-rated and zero-rated), not every overseas invoice. Do not assume a UK Ltd selling only international services is automatically outside—or inside—GST. Confirm with IRAS guidance or a Singapore GST adviser. This page does not quote GST or corporate tax rates. The [UK–Singapore tax treaty](https://www.gov.uk/government/publications/singapore-tax-treaties) can allocate taxing rights; it is not automatic relief.",
      },
      {
        title: "Apostilles when a recipient asks",
        body: "Singapore deposited its accession to the Apostille Convention on 18 January 2021; the Convention [entered into force for Singapore on 16 September 2021](https://www.hcch.net/en/news-archive/details/?varevent=781). The UK and Singapore both appear on the [HCCH status table](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41). The [Singapore Academy of Law](https://www.hcch.net/en/states/authorities/details3/?aid=1156) is Singapore’s designated competent authority; applications and verification run through [legalisation.sal.sg](https://legalisation.sal.sg/), which also supports e-Apostille / Apostille verification. UK public documents for use in Singapore go through the [UK legalisation service](https://www.gov.uk/get-document-legalised). The apostille speaks to the signature or the seal, not to the document’s contents. Ask the Singapore or UK recipient before you order one. Plenty of formation files never need it.",
      },
      {
        title: "Banking: application help, not approval",
        body: "The account help in [current packages](/packages) is application help. Where it is included, we prepare and submit a WorldFirst application. WorldFirst decides eligibility, routes and approval. Living in Singapore does not guarantee an account. Confirm the fit before you pay. A business account and a payment gateway are different products. Nationality by itself neither prefers nor excludes a file.",
      },
      {
        title: "Documents and identity for Companies House",
        body: "[Companies House](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house) requires identity verification for directors and people with significant control (PSCs). The verified identity must be linked to each relevant role; verifying as a director does not replace a separate PSC linkage where that role applies. Not every shareholder is a PSC. Eteform can run the ACSP check from Singapore for any nationality, including a passport with no readable chip. The documents still have to pass the check, and approval is not guaranteed. See [identity verification](/identity-verification).",
      },
      {
        title: "Talk to us before you pay",
        body: "Tell us your activity, where you and your team live, your customer markets and expected money flow. We will explain the steps, documents and the limits of our help. WhatsApp: +44 7418 316616 — [Contact Eteform](https://wa.me/447418316616).",
      },
    ],
    faqsAr: [
      {
        id: "singapore-copy-faq-1",
        question: "هل تحل الشركة البريطانية محل تسجيل ACRA أو شركة Pte Ltd سنغافورية؟",
        answer: "لا. تسجّل ACRA المنشآت الفردية والشراكات وLLP والشركات في سنغافورة. وقد تحتاج الشركة الأجنبية التي ستمارس أعمالًا في سنغافورة إلى فرع أجنبي مسجَّل. اسأل مستشارًا سنغافوريًا عن نشاطك المحلي الفعلي.",
      },
      {
        id: "singapore-copy-faq-2",
        question: "إذا أدير الشركة البريطانية من سنغافورة، هل تصبح مقيمة ضريبيًا هناك؟",
        answer: "تنظر IRAS إلى مكان ممارسة التحكم والإدارة، لا إلى التأسيس البريطاني وحده. وإن اتُّخذت القرارات الاستراتيجية في سنغافورة فقد تثار إقامة مزدوجة واتفاقية. خذ النصيحة قبل الاعتماد على أي نتيجة.",
      },
      {
        id: "singapore-copy-faq-3",
        question: "هل أستخدم SingPass أو MyInfo بدل جواز السفر لدى Companies House؟",
        answer: "لا. قد تساعد SingPass/MyInfo في خدمات سنغافورة الرقمية وملف محلي حيث يلزم، لكنهما لا تحلّان محل الجواز في التحقق البريطاني من الهوية. وFIN كذلك ليس استبدالًا تلقائيًا للجواز لهذا الفحص.",
      },
      {
        id: "singapore-copy-faq-4",
        question: "هل يجب التسجيل في GST لأن لدي شركة بريطانية؟",
        answer: "ليس تلقائيًا. التسجيل الإلزامي يعتمد على رقم الأعمال للتوريدات في سنغافورة وفق قواعد IRAS. أكّد هل توريداتك ضمن النطاق.",
      },
      {
        id: "singapore-copy-faq-5",
        question: "هل سأحصل حتمًا على حساب WorldFirst؟",
        answer: "لا. نساعد في الطلب؛ والمزوّد يقرر الأهلية والخدمات المتاحة لأصحاب الملك المقيمين في سنغافورة.",
      },
      {
        id: "singapore-copy-faq-6",
        question: "هل أحتاج أبوستيلًا دائمًا للتأسيس أو فتح الحساب؟",
        answer: "لا. استخدم الأبوستيل فقط عندما تطلب الجهة مستندًا عامًا من البلد الآخر. وسنغافورة والمملكة المتحدة طرفان في اتفاقية الأبوستيل؛ فأكّد مع الجهة قبل أي تصديق.",
      },
    ],
    faqsEn: [
      {
        id: "singapore-copy-faq-1",
        question: "Does a UK Ltd replace ACRA registration or a Singapore Pte Ltd?",
        answer: "No. ACRA registers Singapore sole proprietorships, partnerships, LLPs and companies. A foreign company that will carry on business in Singapore may need a registered foreign branch. Ask a Singapore adviser about your actual local activity.",
      },
      {
        id: "singapore-copy-faq-2",
        question: "If I manage the UK company from Singapore, is it Singapore tax resident?",
        answer: "IRAS looks at where control and management are exercised, not only at UK incorporation. If strategic decisions are made in Singapore, dual residence and treaty questions can arise. Get advice before you rely on any outcome.",
      },
      {
        id: "singapore-copy-faq-3",
        question: "Can I use SingPass or MyInfo instead of my passport for Companies House?",
        answer: "No. SingPass/MyInfo can help with Singapore digital services and a local profile where needed, but they never replace a passport for UK identity verification. A FIN likewise is not an automatic passport substitute for that check.",
      },
      {
        id: "singapore-copy-faq-4",
        question: "Must I register for GST because I have a UK company?",
        answer: "Not automatically. Compulsory GST registration depends on taxable turnover of supplies made in Singapore under IRAS rules. Confirm whether your supplies fall in scope.",
      },
      {
        id: "singapore-copy-faq-5",
        question: "Will I definitely get a WorldFirst account?",
        answer: "No. We assist with the application; the provider decides eligibility and available services for Singapore-resident owners.",
      },
      {
        id: "singapore-copy-faq-6",
        question: "Do I always need an apostille to form the company or open an account?",
        answer: "No. Use an apostille only when a recipient requires a public document from the other country. Singapore and the UK both participate in the Apostille Convention; confirm with the recipient before you legalise anything.",
      },
    ],
  },

  netherlands: {
    h1Ar: "شركة UK Ltd من هولندا: دليل عملي للمؤسسين",
    h1En: "Forming a UK company from the Netherlands: a practical guide for founders",
    metaAr: "دليلك لتسجيل شركة Ltd وأنت في هولندا: eenmanszaak مقابل BV مقابل UK Ltd، وقواعد فرع KVK، ومكان توريد BTW، والتحقق عبر ACSP، والأبوستيل والضريبة الهولندية الأساسية.",
    metaEn: "Forming a UK Ltd while living in the Netherlands? Understand eenmanszaak vs BV vs UK Ltd, KVK branch rules, BTW place of supply, ACSP checks, apostille and Dutch tax basics.",
    leadAr: "تختلف احتياجات متعاقد برمجيات في أوتريخت عن احتياجات مستشار تسويق في أمستردام، أو مواطن هولندي ما زال ينفّذ عمله من روتردام. سمِّ من سيوقّع: شركة بريطانية، أم eenmanszaak، أم BV. دوّن أين يُنجز العمل داخل هولندا، ومن يملك الملكية الفكرية، وأي حساب يقبض. الشركة البريطانية قد تمسك عقدًا خارجيًا. وهي لا تنقل العمل خارج هولندا، ولا تقوم مقام تسجيل هولندي قد يحتاجه النشاط أصلًا. تقدّم Eteform خدمات تأسيس الشركات البريطانية عن بُعد والتحقق من الهوية. قارن [الباقات](/packages) و[خدمة التحقق من الهوية](/identity-verification) قبل اختيار المسار. ولا يضمن التأسيس فتح حساب بنكي أو حساب دفع، أو تبرئة ضريبية هولندية، أو اكتساب حق في الهجرة أو الإقامة.",
    leadEn: "A software contractor in Utrecht, a marketing consultant in Amsterdam and a Dutch national still delivering work from Rotterdam face different pressures. Name who would sign: a UK Ltd, a Dutch eenmanszaak, or a BV. Note where the work is done in the Netherlands, who holds the IP, and which account is paid. A UK Ltd can carry a foreign contract. It does not move that work out of the Netherlands, and it does not replace a Dutch registration the activity may already need. Eteform supports remote UK formation and identity verification. Compare [packages](/packages) and [identity verification](/identity-verification). Formation does not guarantee a bank or payment account, Dutch tax clearance or immigration rights.",
    sectionsAr: [
      {
        title: "الشركة البريطانية ليست eenmanszaak أو BV أو قيدًا تلقائيًا في KVK",
        body: "تُسجَّل الشركة البريطانية الخاصة المحدودة، UK Ltd، لدى Companies House. أما في هولندا فتقع الأشكال القانونية المحلية وسجل الأعمال على مسارات مختلفة. يسجّل معظم المبتدئين الذين يعملون كمستقلين أو zzp-ers أنفسهم كـ eenmanszaak (منشأة فردية). وتوضّح KVK أن eenmanszaak بلا شخصية قانونية منفصلة، وأن المالك مسؤول شخصيًا، وأن «freelancer» و«zzp-er» ليسا شكلين قانونيين بذاتهما: [eenmanszaak](https://www.kvk.nl/en/starting/eenmanszaak-sole-proprietorship/). وتدخل الأرباح في الصندوق 1 (box 1) من ضريبة الدخل الهولندية (inkomstenbelasting) عندما تعتبرك Belastingdienst رائد أعمال لأغراض ضريبة الدخل. والشركة البريطانية لا تنشئ eenmanszaak. أما besloten vennootschap (BV) فشركة هولندية محدودة منفصلة تُؤسَّس عبر موثّق. وتصف Belastingdienst ضريبة الشركات على أرباح BV، وصفة رائد الأعمال لـ BTW، وخصم الرواتب للموظفين ولـ directeur-grootaandeelhouder (DGA)، وقواعد الراتب المعتاد (gebruikelijk loon) التي قد تنطبق عندما يدفع DGA راتبًا منعدمًا أو منخفضًا بشكل غير معتاد: [آثار BV الضريبية](https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/ondernemen/onderneming_starten/rechtsvorm/besloten-vennootschap-bv). والشركة البريطانية ليست BV، وقواعد DGA أو الرواتب الهولندية لا تنطبق تلقائيًا لمجرد أن المدير يقيم في هولندا. ويجب على الشركات الأجنبية ذات فرع هولندي (منشأة دائمة) التسجيل في سجل أعمال KVK؛ وقد تحتاج غيرها التسجيل عند وجود أنشطة أعمال في هولندا، ويكون التسجيل إلزاميًا للشركات الأجنبية التي توفّر عمالًا بمقابل في هولندا أو إليها: [تسجيل الشركات الأجنبية](https://www.kvk.nl/en/registration/foreign-company-registration/). ولأن المملكة المتحدة خارج المنطقة الاقتصادية الأوروبية بعد Brexit، قد تنطبق واجبات إضافية لـ الشركة الأجنبية الشكلية (formeel buitenlandse vennootschap) عندما تعمل شركة من خارج المنطقة الاقتصادية الأوروبية بالكامل في هولندا بلا صلة حقيقية ببلد التأسيس—فاسأل KVK أو مستشارًا هولنديًا إن كان هذا النظام يناسب وقائعك. والتعاقد عن بُعد عبر شركة بريطانية لا يعني أن كل مؤسس ملزم بفتح eenmanszaak أو BV أو فرع هولندي. يجوز أن يعيش المدير في أوتريخت أو أمستردام. [الإرشادات البريطانية](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries) لا تطلب سكنًا في بريطانيا. وتبقى الشركة بحاجة إلى مكتب مسجّل فعلي في نطاق تسجيلها داخل المملكة المتحدة: [قواعد العنوان](https://www.gov.uk/limited-company-formation/company-address). وعنوان زيارة هولندي، أو BSN، أو DigiD، لا يحل محل ذلك المكتب، والإقامة الهولندية ليست واجبًا لدى Companies House.",
      },
      {
        title: "كتابة الاسم: احتفظ بالعلامات الهولندية كما في الجواز",
        body: "راجع حقول الاسم في جواز سفرك الصادر فعليًا، بما فيها العلامات مثل ë وé وö حيث تظهر، واحتفظ بترتيب الاسم كما طُبع. قارنها بالمنطقة المقروءة آليًا، MRZ. لا تنشئ «اسمًا إنجليزيًا» بحذف العلامات. إذا اختلف السطر الظاهر عن صيغة المنطقة المقروءة آليًا، فاعرض الصيغتين على جهة التحقق قبل الإرسال. ويلزم [معيار Companies House للتحقق](https://www.gov.uk/guidance/how-to-meet-companies-house-identity-verification-standard) بالتأكد من الاسم وتاريخ الميلاد؛ وليس لديه قاعدة عامة لتحويل كل حرف هولندي.",
      },
      {
        title: "مستندات الهوية والتحقق عبر ACSP",
        body: "رتّب ملف هولندا بهذا الترتيب: جواز السفر الصادر مع العلامات مثل ë وé وö حيث تظهر؛ والأسماء السابقة وتاريخ الميلاد وعنوان السكن في هولندا وسجل الاثني عشر شهرًا والبريد الخاص؛ والأوراق المساندة التي تطلبها جهة التحقق؛ وبيانات المديرين والمساهمين وتوزيع الأسهم والأشخاص ذوي السيطرة الجوهرية مع مكان العمل والعملاء. فحص Eteform عبر ACSP مفتوح لمؤسس في هولندا من أي جنسية، ومنها جواز بلا شريحة. في المسار اليدوي تكون المجموعة وثيقتين مصوّرتين من المجموعة A، أو واحدة منها مع وثيقة من المجموعة B، ويضم المقيم خارج بريطانيا وثيقة حكومية واحدة على الأقل. غياب الشريحة سؤال عن المسار. وتبقى الأوراق والفحوص واجبة، والدعم ليس موافقة. وتبقى مراجعة الامتثال البريطانية للمالكين والمسيطرين والنشاط ومسار المدفوعات. [تطلب Companies House التحقق من الهوية](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house) للمديرين وللأشخاص ذوي السيطرة الجوهرية (PSC). اربط الهوية المُتحقَّق منها بكل دور ذي صلة؛ فالتحقق بصفتك مديرًا لا يغني عن ربط منفصل لدور PSC حيث ينطبق. وليس كل مساهم PSC تلقائيًا—فالحقوق والظروف هي التي تحدّد ذلك.",
      },
      {
        title: "الأبوستيل: اسأل الجهة المستقبِلة أولًا",
        body: "يسجّل [جدول الحالة لدى مؤتمر لاهاي](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41) سريان اتفاقية الأبوستيل لهولندا منذ 8 أكتوبر 1965 (بالتصديق) وللمملكة المتحدة منذ 24 يناير 1965 (بالتصديق). إذا طلبت جهة هولندية شهادة شركتك البريطانية، فاسأل هل تحتاج الأصل أم نسخة مصدقة، وأبوستيل ورقيًا أم إلكترونيًا مقبولًا لديها، وترجمة هولندية. يضيف [مكتب التصديق البريطاني](https://www.gov.uk/get-document-legalised) الأبوستيل إلى المستندات البريطانية المؤهلة، بما فيها بعض شهادات Companies House، ولا يصدّق المستندات الصادرة من هولندا. أما المستندات العامة الهولندية للاستخدام في الخارج فتتلقى أبوستيلًا ورقيًا من محكمة المقاطعة؛ وهولندا لا تصدر بعد أبوستيلًا إلكترونيًا لمستنداتها: [Netherlands Worldwide](https://www.netherlandsworldwide.nl/legalisation/apostille). والأبوستيل مفيد حيث تعترف الوجهة باتفاقية لاهاي؛ وهو ليس اختصارًا أوروبيًا تلقائيًا، وقد تحتاج الوجهات الخارجية أو غير المنضمة إلى التصديق مسارًا مختلفًا—فاسأل الجهة المستقبِلة: [الدول التي يُقبل فيها الأبوستيل](https://www.netherlandsworldwide.nl/legalisation/countries-apostille). وبين دول الاتحاد الأوروبي، يمكن أن يُلغي [التنظيم (EU) 2016/1191](https://online-forms.e-justice.europa.eu/public-documents_en) شرط الأبوستيل لفئات محددة من المستندات العامة داخل الاتحاد؛ وهو لا يحوّل شهادة Companies House البريطانية إلى مستند عام للاتحاد الأوروبي. وهذا الأبوستيل يخص التوقيع أو الختم، ولا يحسم ملف بنك هولندي أو الإقامة الضريبية في هولندا.",
      },
      {
        title: "الحسابات والإيصالات عبر الحدود وصياغة BTW",
        body: "الحساب قرار منفصل عن قيد Companies House. وضمن الخدمة المتفق عليها نُعد طلب WorldFirst ونقدّمه. ويقرر WorldFirst الأهلية والعملات وأي مسار يتصل بهولندا. والجنسية أو الإقامة الهولندية ليستا ضمانًا، وفتح الحساب غير موعود. وليست إيصالات الاستشارات عبر الحدود قصة ضريبة قيمة مضافة هولندية واحدة تلقائية. وبعد تسجيل KVK، تقيّم Belastingdienst صفة رائد الأعمال لضريبة القيمة المضافة وتصدر معرّفات BTW عند الاقتضاء: [نظرة عامة على VAT](https://business.gov.nl/regulations/vat/). وقد تواجه الأعمال غير المقيمة التي تورّد في هولندا نتائج تصفية ذاتية أو تقديم محلي تختلف عن المنشأة الهولندية: [ضريبة القيمة المضافة للأعمال خارج هولندا](https://business.gov.nl/regulations/vat-businesses-outside-netherlands/). وتختلف قواعد مكان التوريد لخدمات B2B وB2C داخل الاتحاد—فاطلب رأي مستشار ضريبي هولندي (belastingadviseiseur).",
      },
      {
        title: "الضرائب والتسجيل المحلي والالتزامات البريطانية",
        body: "تُبنى الإقامة الضريبية الهولندية ودخل الصندوق 1 من العمل وأي تحليل لـ BV/DGA وتسجيل BTW وأي تحليل للمنشأة الدائمة على مكان إقامتك ومكان ممارسة النشاط، لا على التأسيس البريطاني وحده. وأسئلة الإقامة الضريبية للشركة والإدارة المركزية بموجب القانون الهولندي واتفاقية المملكة المتحدة–هولندا مسألة وقائع أيضًا؛ فتأسيس شركة بريطانية لا يحسمها بذاته. ولا نوصي بهيكل شركة أم بريطانية كحل جاهز. والتأسيس البريطاني ليس إعفاءً ضريبيًا هولنديًا تلقائيًا ولا إسقاطًا لـ BTW، ووجود مؤسس مقيم في هولندا لا يخلق بذاته منشأة دائمة هولندية للشركة البريطانية. ولا تقدّم Eteform خدمات قانونية أو ضريبية أو تقديم إقرارات هولندية. توزّع [اتفاقية تجنب الازدواج الضريبي بين المملكة المتحدة وهولندا](https://www.gov.uk/government/publications/netherlands-tax-treaties) حقوق الفرض. النص هو اتفاقية 2008 كما عُدّلت بالبروتوكول ثم بالأداة متعددة الأطراف. وهي ليست تنازلًا عن الضريبة الهولندية أو البريطانية. وتبقى حسابات الشركة وبيان التأكيد لدى Companies House. وإذا أرسلت HMRC إشعارًا بتقديم [إقرار ضريبة الشركات](https://www.gov.uk/company-tax-returns)، فالإقرار واجب حتى مع خسارة أو عدم استحقاق ضريبة شركات.",
      },
      {
        title: "رحلة مستندات افتراضية",
        body: "يدرس يوست، متعاقد برمجيات في أوتريخت، تأسيس شركة بريطانية لعقود خارجية مع الإبقاء على أي سؤال عن eenmanszaak أو BV أو فرع KVK قيد النظر. يطابق الاسم في جوازه الصادر مع كشف حسابه، ويطلب من ACSP حل أي اختلاف في المنطقة المقروءة آليًا، ويراجع مع belastingadviseiseur الجهة التي ينبغي أن تفوتر وما إذا كانت صياغة BTW الهولندية أو التصفية الذاتية داخل الاتحاد تنطبق. وإذا طلبت جهة هولندية لاحقًا شهادته البريطانية، يؤكد متطلبات التصديق والترجمة قبل أبوستيل بريطاني. هذا مثال افتراضي معلَّم، وليس نتيجة عميل.",
      },
      {
        title: "خطّط لطلبك",
        body: "أخبرنا بمكان إقامتك في هولندا، وجنسيتك، ومكان تنفيذ العمل، وهل eenmanszaak أو BV أو فرع KVK مطروح أصلًا، قبل الدفع. راجع [الباقات](/packages) أو [تواصل مع Eteform](/contact). واتساب: +44 7418 316616 — [محادثة مع Eteform](https://wa.me/447418316616).",
      },
    ],
    sectionsEn: [
      {
        title: "A UK Ltd is not an eenmanszaak, BV or automatic KVK entry",
        body: "A UK Ltd is registered with Companies House. In the Netherlands, local legal forms and the Business Register sit on different tracks. Most starters who register as freelancers or zzp-ers do so as an eenmanszaak (sole proprietorship). KVK explains that an eenmanszaak has no separate legal personality, that the owner is privately liable, and that “freelancer” and “zzp-er” are not themselves legal forms: [eenmanszaak](https://www.kvk.nl/en/starting/eenmanszaak-sole-proprietorship/). Profits fall in box 1 of Dutch income tax (inkomstenbelasting) when Belastingdienst treats you as an entrepreneur for income-tax purposes. A UK Ltd does not create an eenmanszaak. A Dutch besloten vennootschap (BV) is a separate Dutch limited company formed with a civil-law notary. Belastingdienst describes corporation tax on BV profits, BTW entrepreneur status, payroll withholding for staff and for a directeur-grootaandeelhouder (DGA), and customary-salary (gebruikelijk loon) rules that can apply when a DGA pays no or unusually low salary: [BV tax consequences](https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/ondernemen/onderneming_starten/rechtsvorm/besloten-vennootschap-bv). A UK Ltd is not a BV, and Dutch DGA or payroll rules do not automatically attach merely because a director lives in the Netherlands. Foreign companies with a Dutch branch (permanent establishment) must register in the KVK Business Register; others may still need registration when they have Dutch business activities, and registration is mandatory for foreign businesses that provide workers on a paid basis in or to the Netherlands: [foreign company registration](https://www.kvk.nl/en/registration/foreign-company-registration/). Because the United Kingdom is outside the EEA after Brexit, additional formal foreign company (formeel buitenlandse vennootschap) duties can apply where a non-EEA company operates entirely in the Netherlands with no real connection to the country of incorporation—ask KVK or a Dutch adviser whether that regime fits your facts. Remote UK contracting does not automatically mean every founder must open an eenmanszaak, BV or Dutch branch. A director can live in Utrecht or Amsterdam. [UK guidance](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries) does not require a UK home. The company still needs a physical registered office in its UK registration area: [company address](https://www.gov.uk/limited-company-formation/company-address). A Dutch visiting address, a BSN, or DigiD does not take that office’s place, and Dutch residence is not a Companies House duty.",
      },
      {
        title: "Passport names: keep Dutch diacritics as issued",
        body: "Use the name fields on your issued passport, including accents such as ë, é and ö where they appear, and keep the name order as printed. Compare them with the machine-readable zone (MRZ). Do not invent an “English name” by stripping diacritics. If the visible line and the MRZ differ, show both to the checker before filing. The [Companies House verification standard](https://www.gov.uk/guidance/how-to-meet-companies-house-identity-verification-standard) confirms name and date of birth; it has no Dutch-letter conversion rule.",
      },
      {
        title: "Identity checks and documents",
        body: "Lay out the Dutch file in this order: the issued passport, keeping diacritics such as ë, é and ö; former names, date of birth, the home address in the Netherlands and the previous twelve months; the extra papers the checker asks for; and the proposed directors, shareholders, the share split and people with significant control, plus where the work is done and who the customers are. Eteform’s ACSP check is open to a founder in the Netherlands of any nationality, including a passport with no chip. The manual set is two photographic documents from group A, or one from group A and one from group B, and someone living outside the UK includes at least one government document. A missing chip is a route question. The papers and the checks still have to pass, and support is not an approval. Ordinary UK screening of owners, controllers, the activity and payment routes still applies. [Companies House requires identity verification](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house) for directors and people with significant control (PSCs). Link the verified identity to each relevant role; verifying as a director does not replace a separate PSC linkage where that role applies. Not every shareholder is automatically a PSC—rights and circumstances matter.",
      },
      {
        title: "Apostilles: ask the recipient first",
        body: "The [HCCH status table](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41) records the Apostille Convention in force for the Netherlands from 8 October 1965 (ratification) and for the United Kingdom from 24 January 1965 (ratification). If a Dutch recipient requests your UK company certificate, ask whether it needs an original or certified copy, a paper or accepted electronic apostille, and a Dutch translation. The [UK Legalisation Office](https://www.gov.uk/get-document-legalised) apostilles eligible UK documents, including certain Companies House certificates, and cannot legalise Dutch-issued documents. Dutch public documents for use abroad receive a paper apostille from a district court; the Netherlands does not yet issue e-apostilles for Dutch documents: [Netherlands Worldwide](https://www.netherlandsworldwide.nl/legalisation/apostille). An apostille is useful where the destination recognises the Convention; it is not an automatic EU-wide shortcut, and overseas or non-Convention destinations can still need different legalisation—confirm with the recipient: [countries where apostilles are valid](https://www.netherlandsworldwide.nl/legalisation/countries-apostille). Between EU Member States, [Regulation (EU) 2016/1191](https://online-forms.e-justice.europa.eu/public-documents_en) can remove the apostille for certain listed public documents inside the EU; it does not turn a UK Companies House certificate into an EU public document. The apostille speaks to the signature or the seal. It does not decide a Dutch bank file or Dutch tax residence.",
      },
      {
        title: "Accounts, cross-border receipts and BTW wording",
        body: "An account is a separate decision from Companies House. Within the agreed service we prepare and submit a WorldFirst application. WorldFirst decides eligibility, currencies and any route connected to the Netherlands. Dutch nationality or residence is not a guarantee, and an account is not promised. Cross-border consultancy receipts are not one automatic BTW story. After KVK registration, Belastingdienst assesses entrepreneur status for VAT and issues BTW identifiers where applicable: [VAT overview](https://business.gov.nl/regulations/vat/). Non-resident businesses supplying in the Netherlands may face reverse-charge or local filing outcomes: [VAT for businesses outside the Netherlands](https://business.gov.nl/regulations/vat-businesses-outside-netherlands/). Intra-EU B2B and B2C place-of-supply rules differ—ask a Dutch tax adviser (belastingadviseiseur).",
      },
      {
        title: "Tax, local registration and UK filings",
        body: "Dutch tax residence, box 1 income from work, any BV/DGA analysis, BTW registration and any permanent-establishment analysis turn on where you live and where the activity is carried on, not on UK incorporation alone. Corporate residence and central management questions under Dutch law and the UK–Netherlands treaty are likewise fact-specific; founding a UK company does not by itself settle them. We do not prescribe a UK-parent structure. UK incorporation is not an automatic Dutch tax holiday or BTW waiver, and living in the Netherlands as a founder does not by itself create a Dutch permanent establishment of a UK company. Eteform does not offer Dutch legal, tax or filing services. The [UK–Netherlands double taxation convention](https://www.gov.uk/government/publications/netherlands-tax-treaties) allocates taxing rights. The text is the 2008 convention, as amended by protocol and modified by the Multilateral Instrument. It is not a waiver of Dutch or UK tax. The UK company still needs its Companies House accounts and confirmation statement. If HMRC sends a notice to deliver a [Company Tax Return](https://www.gov.uk/company-tax-returns), the return is due even when the year shows a loss or no Corporation Tax to pay.",
      },
      {
        title: "A hypothetical document journey",
        body: "Joost, a software contractor based in Utrecht, considers a UK Ltd for overseas retainers while keeping any Dutch eenmanszaak, BV or KVK branch question in view. He matches the name on his issued passport with his bank statement, asks the ACSP to resolve any MRZ mismatch, and reviews with a belastingadviseiseur which entity should invoice and whether Dutch BTW wording or an intra-EU reverse charge applies. If a Dutch body later requests his UK certificate, he confirms certification and translation needs before a UK apostille. This is a labelled hypothetical, not a client result.",
      },
      {
        title: "Plan your application",
        body: "Tell us where you live in the Netherlands, your nationality, where the work is done, and whether an eenmanszaak, a BV or a KVK branch is already in view, before you pay. See [packages](/packages) or [contact Eteform](/contact). WhatsApp: +44 7418 316616 — [chat with Eteform](https://wa.me/447418316616).",
      },
    ],
    faqsAr: [
      {
        id: "netherlands-copy-faq-1",
        question: "هل يمكنني أن أكون مديرًا بريطانيًا وأنا مقيم في هولندا؟",
        answer: "نعم، بشرط أهلية المدير والتحقق من الهوية؛ والإقامة في بريطانيا غير مطلوبة. والعمل من هولندا يحتاج مراجعة ضريبية واجتماعية وتسجيلية هولندية.",
      },
      {
        id: "netherlands-copy-faq-2",
        question: "هل تنشئ الشركة البريطانية eenmanszaak أو تعادل BV هولندية؟",
        answer: "لا. eenmanszaak وBV شكلان هولنديان بمساري KVK / التوثيق الخاصين بهما. والشركة البريطانية حدث منفصل في Companies House وليست مكافئة تلقائيًا لـ BV.",
      },
      {
        id: "netherlands-copy-faq-3",
        question: "هل تنطبق قواعد DGA أو الرواتب الهولندية تلقائيًا على شركتي البريطانية؟",
        answer: "ليس تلقائيًا. إرشاد DGA / gebruikelijk loon مكتوب لعلاقات العمل في BV الهولندية. وأي تحليل رواتب هولندي يحتاج رأيًا مبنيًا على الوقائع.",
      },
      {
        id: "netherlands-copy-faq-4",
        question: "هل يجب أن تظهر كل فاتورة ضريبة BTW هولندية أو أن تكون صفرية؟",
        answer: "لا. المعاملة تعتمد على المنشأة وحالة العميل ومكان التوريد، بما يشمل إمكان التصفية الذاتية لبعض التوريدات غير المقيمة.",
      },
      {
        id: "netherlands-copy-faq-5",
        question: "هل يُشترط BSN أو DigiD لتأسيس الشركة البريطانية؟",
        answer: "لا. هذان المعرّفان الهولنديان يدعمان الخدمات الحكومية والتسجيل الهولنديين، وليسا متطلبات تأسيس لدى Companies House.",
      },
      {
        id: "netherlands-copy-faq-6",
        question: "هل الأبوستيل مطلوب دائمًا؟",
        answer: "فقط عندما تطلبه الجهة المستقبِلة. أكّد نوع النسخة والترجمة وما إذا كانت الوجهة تعترف باتفاقية الأبوستيل—فقد تختلف المسارات الخارجية أو غير المنضمة. المستندات البريطانية عبر مكتب التصديق البريطاني؛ والمستندات الهولندية عبر أبوستيل ورقي من محكمة المقاطعة. ويمكن أن يلغي التنظيم (EU) 2016/1191 الأبوستيل لفئات محددة بين دول الاتحاد؛ وهو لا يغطي شهادات الشركات البريطانية بوصفها مستندات للاتحاد الأوروبي.",
      },
    ],
    faqsEn: [
      {
        id: "netherlands-copy-faq-1",
        question: "Can I be a UK director while living in the Netherlands?",
        answer: "Yes, subject to director eligibility and identity checks; UK residence is not required. Work from the Netherlands still needs Dutch tax, social and registration review.",
      },
      {
        id: "netherlands-copy-faq-2",
        question: "Does a UK Ltd create an eenmanszaak or equal a Dutch BV?",
        answer: "No. An eenmanszaak and a BV are Dutch forms with their own KVK / notarial routes. A UK Ltd is a separate Companies House event and is not automatically equivalent to a BV.",
      },
      {
        id: "netherlands-copy-faq-3",
        question: "Do Dutch DGA or payroll rules automatically apply to my UK Ltd?",
        answer: "Not automatically. DGA / gebruikelijk loon guidance is written for Dutch BV employment relationships. Any Dutch payroll analysis needs fact-specific advice.",
      },
      {
        id: "netherlands-copy-faq-4",
        question: "Must every invoice show Dutch BTW or be zero-rated?",
        answer: "No. Treatment depends on establishment, client status and place of supply, including reverse-charge possibilities for some non-resident supplies.",
      },
      {
        id: "netherlands-copy-faq-5",
        question: "Is a BSN or DigiD required for UK formation?",
        answer: "No. Those Dutch identifiers support Dutch government and registration processes. They are not UK Companies House formation requirements.",
      },
      {
        id: "netherlands-copy-faq-6",
        question: "Is an apostille always required?",
        answer: "Only when the recipient asks for one. Confirm copy type, translation and whether the destination recognises the Apostille Convention—overseas or non-Convention routes can differ. UK documents use the UK Legalisation Office; Dutch-issued documents use a district-court paper apostille. Regulation (EU) 2016/1191 can remove apostille for certain listed EU-to-EU public documents; it does not cover UK company certificates as EU documents.",
      },
    ],
  },

  australia: {
    h1Ar: "شركة UK Ltd من أستراليا: ابدأ من مكان العمل الفعلي",
    h1En: "Forming a UK company from Australia: start from where the work is done",
    metaAr: "تفكّر في تأسيس UK Ltd وأنت في أستراليا؟ تعرّف على الفرق بين ABN والهوية، ومسارات ASIC، وإقامة الشركة لدى ATO، وضريبة GST، وأبوستيل DFAT، والمساعدة في طلب الحساب.",
    metaEn: "Forming a UK Ltd while living in Australia? Understand ABN versus identity, ASIC Pty Ltd or foreign-company paths, ATO residence and GST questions, DFAT apostilles and account-application help.",
    leadAr: "قد يفكر مطوّر برمجيات في ملبورن يفوتر لعملاء خارجيين، وبائع تجارة إلكترونية في سيدني لديه مخزون محلي، ومستشار في بريسبان يخدم عملاء بريطانيين فقط، في تأسيس شركة بريطانية خاصة محدودة. أسئلتهم الأسترالية مختلفة، ولا تجيب شهادة التأسيس البريطانية وحدها عن أي منها. شركة UK Ltd يمكنها توقيع العقود وإصدار الفواتير، لكنها لا تُنشئ [رقم أعمال أسترالي ABN](https://www.abr.gov.au/business-super-funds-charities/applying-abn)، ولا تغني عن تسجيل الشركة أو الشركة الأجنبية لدى [ASIC](https://www.asic.gov.au/for-business-and-companies/companies/register-a-company) حين يقتضي القانون الأسترالي ذلك، ولا تحسم وحدها أين تخضع الشركة للضريبة إذا اتُّخذت القرارات أو نُفِّذ العمل من أستراليا. لذلك نبدأ في Eteform بمكان إقامتك، ومكان اتخاذ القرارات، وهوية عملائك، ومسار الأموال. راجع [الباقات الحالية](/packages) و[التحقق من الهوية](/identity-verification) قبل الدفع. هذه الصفحة معلومات عامة وليست استشارة ضريبية أو قانونية شخصية.",
    leadEn: "A Melbourne software contractor billing overseas clients, a Sydney ecommerce seller with local stock, and a Brisbane consultant serving only UK customers may all consider a UK private limited company. Their Australian questions differ. A UK certificate answers none of them on its own. A UK Ltd can sign contracts and issue invoices. It does not create an [Australian Business Number (ABN)](https://www.abr.gov.au/business-super-funds-charities/applying-abn), does not replace [ASIC](https://www.asic.gov.au/for-business-and-companies/companies/register-a-company) company or foreign-company registration where Australian law requires it, and does not settle where the company is taxed when decisions or work take place in Australia. Eteform starts with where you live, where decisions are made, who your clients are and how money moves. Compare the [current packages](/packages) and [identity verification](/identity-verification) before you pay. This page is general information, not personal tax or legal advice.",
    sectionsAr: [
      {
        title: "ABN وTFN ليسا بديلاً عن جواز السفر",
        body: "يعرّف رقم الأعمال الأسترالي (ABN) المنشأة أمام الحكومة والمجتمع. والاستحقاق منفصل عن حمل جواز سفر. ويحذّر [سجل الأعمال الأسترالي](https://www.abr.gov.au/business-super-funds-charities/applying-abn) من أن التقديم دون استحقاق قد يعرّض للملاحقة. أما [رقم الملف الضريبي TFN](https://www.ato.gov.au/individuals-and-families/tax-file-number) فمعرّف ضريبي لدى مكتب الضرائب الأسترالي (ATO). وقد يسرّع ذكر TFN في طلب ABN المعالجة، لكنه ليس إلزامياً قانوناً وليس بديلاً عن إثبات الهوية بجواز السفر حيث يُطلب إثبات الهوية. وبالنسبة لغير المقيمين، توضّح قواعد [إثبات الهوية لدى ABR](https://www.abr.gov.au/general-information/proof-identity-non-residents) أن جواز السفر الأجنبي وثيقة هوية أساسية—لا أنه يمنح ABN تلقائياً. ولا يغني أي من هذه الأرقام الأسترالية عن الاسم بالحروف اللاتينية في جوازك الصادر لتسجيلات Companies House. اكتب الاسم كما في صفحة بيانات الجواز، وقارنه بالمنطقة المقروءة آلياً، وأخبرنا مبكراً بأي اختلاف مع رخصة أسترالية أو كشف حساب. ولا تعدّل صورة مستند لتتطابق الأسماء.",
      },
      {
        title: "ASIC: التاجر الفرد وPty Ltd والشركة الأجنبية مسارات مختلفة",
        body: "تسجّل [ASIC](https://www.asic.gov.au/for-business-and-companies/companies/register-a-company) الشركات الأسترالية. أما التاجر الفرد والشراكات والصناديق فلا تُسجَّل كشركات. وشركة Pty Ltd شركة أسترالية مستقلة بعناوين أسترالية ومسؤولين والتزامات بموجب قانون الشركات—ولا تُكمّلها شهادة بريطانية. والشركة المسجَّلة خارج أستراليا شركة أجنبية. وتؤكّد [ASIC](https://www.asic.gov.au/for-business-and-companies/foreign-companies/register-a-foreign-company-in-australia) أن الشركات الأجنبية يجب أن تُسجَّل لدى ASIC لمزاولة الأعمال في أستراليا، وأنها تحصل عندئذٍ على رقم هيئة مسجَّلة أسترالي (ARBN). وإذا أُسِّست شركة تابعة أسترالية ولم تزاول الشركة الأجنبية نفسها أعمالاً في أستراليا، تشير ASIC إلى أن تسجيل الشركة الأجنبية غير مطلوب. فتأسيس UK Ltd لعقود خارجية لا يُلزم بذاته كل مؤسس مقيم في أستراليا بإيداع النموذج 402—راجع مستشاراً أسترالياً حول وقائعك. أما ABN وضريبة GST وPty Ltd أو الشركة الأجنبية فمع مستشار محلي؛ وهي خارج هذه الباقة البريطانية.",
      },
      {
        title: "الإقامة الضريبية—وقائع لا تسميات",
        body: "وفق [إرشاد ATO حول تحديد الإقامة](https://www.ato.gov.au/businesses-and-organisations/international-tax-for-business/working-out-your-residency) تُعد الشركة مقيمة في أستراليا إذا أُسِّست فيها، أو—إن أُسِّست في الخارج—إذا كانت تزاول أعمالاً في أستراليا ولها إما إدارتها المركزية والسيطرة فيها أو سيطرة تصويتية لمساهمين مقيمين في أستراليا. ويوضّح [TR 2018/5](https://www.ato.gov.au/law/view/document?docid=TXR/TR20185/NAT/ATO/00001) و[PCG 2018/9](https://www.ato.gov.au/law/view/document?DocID=COG/PCG20189/NAT/ATO/00001&PiT=99991231235958) أن الإدارة المركزية والسيطرة تعني التوجيه والسيطرة على مستوى عالٍ لعمليات الشركة وفق الوقائع—لا الإدارة اليومية وحدها. وإقامة المدير في أستراليا لا تجعل تلقائياً كل شركة بريطانية مقيمة ضريبياً هناك ولا تنشئ [منشأة دائمة](https://www.ato.gov.au/about-ato/international-tax-agreements/income-tax-treaties/permanent-establishments). وتتضمن [مجموعة اتفاقيات الضرائب بين بريطانيا وأستراليا](https://www.gov.uk/government/publications/australia-tax-treaties) قواعد للإقامة والمنشأة الدائمة؛ وهذه الصفحة لا تحسم نتيجتك. وإقامة المؤسس الشخصية منفصلة عن إقامة الشركة—راجع الوقائع مع مستشار ضريبي أسترالي مستقل قبل التأسيس.",
      },
      {
        title: "ضريبة GST: الارتباط بأستراليا",
        body: "يعتمد انطباق ضريبة السلع والخدمات الأسترالية (GST) على ارتباط المبيعات بأستراليا وعلى قواعد التسجيل للمنشأة—لا على مجرد إصدار الفواتير من UK Ltd. راجع صفحات ATO عن [كيف تعمل GST لغير المقيمين](https://www.ato.gov.au/businesses-and-organisations/international-tax-for-business/gst-for-non-resident-businesses/how-australian-gst-works) و[معاملات الأعمال العابرة للحدود](https://www.ato.gov.au/businesses-and-organisations/international-tax-for-business/gst-for-non-resident-businesses/gst-cross-border-transactions-between-businesses). لا تفترض أن كل فاتورة خارجية خارج نطاق GST، ولا تخترع نسبة أو حدّاً للإيرادات من الذاكرة—اقرأ النص الحالي مع مستشارك. وأي تسجيل لـ GST خطوة أسترالية خارج هذه الباقة البريطانية.",
      },
      {
        title: "المديرون والمكتب المسجَّل البريطاني وحق العمل",
        body: "[يجوز أن يقيم مديرو الشركات البريطانية خارج بريطانيا](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries)، لكن الشركة تحتاج مع ذلك إلى [مكتب مسجَّل بريطاني](https://www.gov.uk/limited-company-formation/company-address) فعلي مناسب. وإقامة أستراليا ليست شرطاً لدى Companies House. فالشركة البريطانية لا تمنح إقامة أسترالية ولا حق عمل، كما لا يمنح منصب المدير تأشيرة بريطانية. ولا تغني الشهادة البريطانية عن التراخيص القطاعية المحلية.",
      },
      {
        title: "الأبوستيل بين بريطانيا وأستراليا",
        body: "بريطانيا وأستراليا طرفان في [اتفاقية الأبوستيل](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41). وتُصدَّق الأوراق البريطانية عبر [خدمة التصديق لدى FCDO](https://www.gov.uk/get-document-legalised). أما الأوراق العامة الأسترالية فتوضّح [وزارة الشؤون الخارجية والتجارة DFAT](https://www.dfat.gov.au/about-us/our-services/apostilles-authentications-certificates-of-no-impediment-to-marriage/Pages/apostilles-authentications-and-certificates-of-no-impediment-to-marriage) أن الأبوستيل يُقدَّم عبر مكاتب الجوازات الأسترالية في عواصم الولايات ([تفاصيل Smartraveller](https://www.smartraveller.gov.au/consular-services/notarial-services/documents-in-australia))؛ ويسجّل [إشعار HCCH للسلطة المختصة في أستراليا](https://www.hcch.net/en/states/authorities/details3/?aid=307) دور DFAT، بما في ذلك أن بعض البعثات الأسترالية في الخارج يمكنها إصدار أبوستيل على أوراق أسترالية عامة. اسأل الجهة المستلِمة أولاً. والتصديق يؤكد التوقيع أو الختم لا المضمون—وليس تلقائياً لكل إيداع.",
      },
      {
        title: "التحقق من الهوية لدى Companies House",
        body: "[تطلب Companies House](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house) تحقق هوية المديرين وأصحاب السيطرة الجوهرية (PSC). اربط الهوية المتحقَّق منها بكل دور ذي صلة؛ فتحقق المدير لا يغني عن ربط منفصل لدور PSC حيث ينطبق. وليس كل مساهم تلقائياً صاحب سيطرة جوهرية. ويمكن لمقدّم خدمة شركات معتمد (ACSP) التحقق من أشخاص في أي بلد. وتدعم Eteform هذا المسار لجميع الجنسيات، بما في ذلك الجوازات بلا شريحة، رهناً بفحوصات المستندات—والموافقة غير مضمونة. وABN أو TFN ليسا بديلاً موعوداً عن جواز السفر. راجع [خدمة التحقق من الهوية](/identity-verification).",
      },
      {
        title: "الحسابات البنكية: مساعدة في الطلب لا ضمان للموافقة",
        body: "حيث يشمل باقتك WorldFirst، نساعدك في إعداد الطلب وتقديمه ضمن ذلك النطاق المتفق عليه. وتقرر WorldFirst الأهلية والعملات ومسارات الدفع؛ وقد تطلب مستندات إضافية أو ترفض. راجع [الباقات الحالية](/packages) لما هو مشمول.",
      },
      {
        title: "مثال افتراضي (وهمي)",
        body: "جوردان، مصمم منتجات متخيَّل في ملبورن، يريد التعاقد مع استوديوهات أوروبية عبر UK Ltd وهو مقيم في أستراليا. قبل التأسيس يسأل مستشاراً ضريبياً أسترالياً عن مخاطر إقامة الشركة أو المنشأة الدائمة من قرارات تُتَّخذ في ملبورن، وما إذا كانت الوقائع المحلية تتطلب ABN أو GST أو خطوة لدى ASIC، وكيف تُعالَج فواتير العملاء الأستراليين مقابل الخارجيين—ثم يختار بين UK Ltd أو Pty Ltd أسترالية أو مسار آخر. هذا يوضح عمليةً، لا حالة عميل ولا نتيجة موعودة.",
      },
      {
        title: "تواصل معنا قبل الدفع",
        body: "أخبرنا بنشاطك ومكان إقامتك وعملائك ومسار الأموال المتوقع، ونوضح الخطوات وحدود مساعدتنا. راجع [الباقات الحالية](/packages). واتساب: +44 7418 316616 — [تواصل مع Eteform](https://wa.me/447418316616)",
      },
    ],
    sectionsEn: [
      {
        title: "ABN and TFN are not passport substitutes",
        body: "An ABN identifies a business to government and the community. Entitlement is separate from holding a passport. The [Australian Business Register](https://www.abr.gov.au/business-super-funds-charities/applying-abn) warns that applying when you are not entitled can lead to prosecution. A [tax file number (TFN)](https://www.ato.gov.au/individuals-and-families/tax-file-number) is a tax identifier used with the ATO. Providing a TFN on an ABN application can speed processing, but it is not required by law and is not a passport substitute where proof of identity is needed. For non-residents, the ABR’s [proof-of-identity rules](https://www.abr.gov.au/general-information/proof-identity-non-residents) treat a foreign passport as a primary identity document—not as an automatic ABN. None of these Australian numbers replaces the Latin-script name on your issued passport for Companies House. Enter that name exactly, compare it with the machine-readable zone, and flag differences with Australian licences or bank statements early. Never edit a document image to force a match.",
      },
      {
        title: "ASIC: sole trader, Pty Ltd and foreign company are different paths",
        body: "[ASIC](https://www.asic.gov.au/for-business-and-companies/companies/register-a-company) registers Australian companies. Sole traders, partnerships and trusts do not register as companies. A proprietary limited company (Pty Ltd) is a separate Australian company with Australian addresses, officeholders and Corporations Act obligations—a UK certificate does not complete those steps. A company registered outside Australia is a foreign company. [ASIC states](https://www.asic.gov.au/for-business-and-companies/foreign-companies/register-a-foreign-company-in-australia) that foreign companies must register with ASIC to conduct business in Australia and then receive an Australian Registered Body Number (ARBN). If instead an Australian subsidiary conducts the local business and the foreign company itself does not carry on business in Australia, ASIC notes foreign-company registration is not required. Forming a UK Ltd for overseas contracts does not, by itself, force every Australian-resident founder to lodge Form 402—ask an Australian adviser about your facts. ABN, GST, Pty Ltd or foreign-company filings stay with a local adviser; they are not in this UK package.",
      },
      {
        title: "Tax residence — facts, not labels",
        body: "[ATO residency guidance](https://www.ato.gov.au/businesses-and-organisations/international-tax-for-business/working-out-your-residency) treats a company as Australian-resident if it is incorporated in Australia, or—if foreign-incorporated—it carries on business in Australia and has either central management and control in Australia or voting power controlled by Australian-resident shareholders. [TR 2018/5](https://www.ato.gov.au/law/view/document?docid=TXR/TR20185/NAT/ATO/00001) and [PCG 2018/9](https://www.ato.gov.au/law/view/document?DocID=COG/PCG20189/NAT/ATO/00001&PiT=99991231235958) explain central management and control as high-level control and direction of the company’s operations, assessed on the facts—not day-to-day administration alone. Living in Australia as a director does not automatically make every UK company an Australian tax resident or create a [permanent establishment](https://www.ato.gov.au/about-ato/international-tax-agreements/income-tax-treaties/permanent-establishments). The [UK–Australia tax treaty collection](https://www.gov.uk/government/publications/australia-tax-treaties) has residence and PE rules; this page does not decide your outcome. A founder’s personal tax residence is separate from the company’s—review the facts with an independent Australian tax adviser before you incorporate.",
      },
      {
        title: "GST: connection with Australia",
        body: "Whether Australian GST applies depends on sales connected with Australia and on registration rules for the enterprise—not on invoices merely issuing from a UK Ltd. See the ATO on [how Australian GST works for non-resident businesses](https://www.ato.gov.au/businesses-and-organisations/international-tax-for-business/gst-for-non-resident-businesses/how-australian-gst-works) and [cross-border B2B GST](https://www.ato.gov.au/businesses-and-organisations/international-tax-for-business/gst-for-non-resident-businesses/gst-cross-border-transactions-between-businesses). Do not assume every offshore invoice is outside GST, and do not invent a rate or turnover threshold from memory—read the current ATO pages with your adviser. Any GST registration is an Australian step outside this UK package.",
      },
      {
        title: "Directors, UK registered office and work rights",
        body: "[UK company directors may live outside the UK](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries), but the company still needs an appropriate physical [UK registered office](https://www.gov.uk/limited-company-formation/company-address). Australian residence is not a Companies House requirement. A UK company creates neither Australian residence nor a right to work, and a directorship grants no UK visa. Local sector licences are not replaced by a UK certificate.",
      },
      {
        title: "Apostilles between the UK and Australia",
        body: "The UK and Australia are both parties to the [Apostille Convention](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41). UK documents go through the [FCDO legalisation service](https://www.gov.uk/get-document-legalised). Australian public documents use [DFAT](https://www.dfat.gov.au/about-us/our-services/apostilles-authentications-certificates-of-no-impediment-to-marriage/Pages/apostilles-authentications-and-certificates-of-no-impediment-to-marriage) apostilles via Australian Passport Offices in capital cities ([Smartraveller lodging detail](https://www.smartraveller.gov.au/consular-services/notarial-services/documents-in-australia)); the [HCCH Australia notice](https://www.hcch.net/en/states/authorities/details3/?aid=307) also records that some Australian missions abroad can issue apostilles on Australian public documents. Ask the recipient first. Authentication confirms a signature or seal, not the content—and is not automatic for every filing.",
      },
      {
        title: "Identity verification for Companies House",
        body: "[Companies House requires](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house) directors and people with significant control (PSCs) to verify their identity. Link the verified identity to each relevant role; verifying as a director does not replace a separate PSC linkage where that role applies. Not every shareholder is automatically a PSC. An authorised corporate service provider (ACSP) can verify people in any country. Eteform supports that route for all nationalities, including passports without a chip, subject to document checks—approval is not guaranteed. An ABN or TFN is not a passport substitute. See our [identity verification service](/identity-verification).",
      },
      {
        title: "Banking: help with the application, not a guarantee",
        body: "Where WorldFirst is included in your package, we help prepare and submit the application within that agreed scope. WorldFirst decides eligibility, currencies and payment routes; it may request more documents or decline. Check the [current packages](/packages) for what is included.",
      },
      {
        title: "Hypothetical example (fictitious)",
        body: "Jordan, an imaginary product designer in Melbourne, wants to contract with European studios through a UK Ltd while living in Australia. Before incorporating, Jordan asks an Australian tax adviser about company residence or permanent-establishment risk from decisions made in Melbourne, whether any ABN, GST or ASIC step fits the local facts, and how Australian versus overseas invoices should be treated—then chooses between a UK Ltd, an Australian Pty Ltd or another path. This illustrates a process, not a client case or promised result.",
      },
      {
        title: "Talk to us before you pay",
        body: "Tell us about your activity, residence, clients and expected money flow, and we will explain the steps and the limits of our help. Check our [current packages](/packages). WhatsApp: +44 7418 316616 — [Contact Eteform](https://wa.me/447418316616)",
      },
    ],
    faqsAr: [
      {
        id: "australia-copy-faq-1",
        question: "إذا أدير شركتي البريطانية من سيدني، هل تُفرَض عليها ضريبة في أستراليا؟",
        answer: "قد يحدث ذلك بحسب الوقائع. ينظر ATO إلى ما إذا كانت الشركة الأجنبية تزاول أعمالاً في أستراليا مع إدارة مركزية وسيطرة (أو سيطرة تصويتية أسترالية) هناك. وإقامة المدير في أستراليا لا تجعل تلقائياً كل شركة بريطانية خاضعة للضريبة الأسترالية ولا تنشئ منشأة دائمة. احصل على استشارة ضريبية أسترالية مستقلة قبل التأسيس.",
      },
      {
        id: "australia-copy-faq-2",
        question: "هل تمنحني UK Ltd رقم ABN أو تغني عن Pty Ltd؟",
        answer: "لا. ABN معرّف أعمال أسترالي بشروط استحقاق خاصة، وPty Ltd شركة أسترالية في سجل ASIC، وUK Ltd ليست أياً منهما.",
      },
      {
        id: "australia-copy-faq-3",
        question: "هل يمكن استخدام جواز السفر بدل TFN مع ABR؟",
        answer: "قد يكون جواز السفر الأجنبي إثبات هوية أساسياً لمسارات غير المقيمين لـ ABN، لكنه لا ينشئ استحقاق ABN تلقائياً وليس رقم TFN. ولا تعامل الجواز وTFN وABN كبدائل متطابقة.",
      },
      {
        id: "australia-copy-faq-4",
        question: "هل يجب تسجيل شركتي البريطانية كشركة أجنبية لدى ASIC؟",
        answer: "فقط إذا كنت ستزاول أعمالاً في أستراليا كشركة أجنبية بموجب القواعد الأسترالية. تسجيل الشركة الأجنبية مسار محدد برقم ARBN؛ والشركة التابعة الأسترالية مسار مختلف. وتأسيس UK Ltd لعمل خارجي لا يحسم الجواب وحده—راجع مستشاراً أسترالياً حول وقائعك.",
      },
      {
        id: "australia-copy-faq-5",
        question: "هل تحتاج وثيقة بين أستراليا وبريطانيا تصديقاً قنصلياً؟",
        answer: "للأوراق العامة المشمولة يكفي أبوستيل من السلطة المختصة بدل التصديق القنصلي. أبوستيل أستراليا عبر قنوات DFAT / مكاتب الجوازات، والأوراق البريطانية عبر FCDO. أكّد مع الجهة المستلِمة قبل الطلب.",
      },
      {
        id: "australia-copy-faq-6",
        question: "هل توافق WorldFirst مضمونة مع الباقة؟",
        answer: "لا. حيث تكون WorldFirst ضمن باقتك نساعد في الطلب، والجهة المقدِّمة تقرر الأهلية والخدمات. راجع الباقات الحالية لمعرفة ما هو مشمول.",
      },
    ],
    faqsEn: [
      {
        id: "australia-copy-faq-1",
        question: "If I manage my UK Ltd from Sydney, is it taxed in Australia?",
        answer: "It might be, depending on the facts. The ATO looks at whether a foreign-incorporated company carries on business in Australia with central management and control (or Australian-controlled voting power) there. A director living in Australia does not automatically make every UK company an Australian taxpayer or create a permanent establishment. Get independent Australian tax advice before you incorporate.",
      },
      {
        id: "australia-copy-faq-2",
        question: "Does a UK Ltd give me an ABN or replace a Pty Ltd?",
        answer: "No. An ABN is an Australian business identifier with its own entitlement rules. A Pty Ltd is an Australian company on the ASIC register. A UK Ltd is neither.",
      },
      {
        id: "australia-copy-faq-3",
        question: "Can I use my passport instead of a TFN when dealing with the ABR?",
        answer: "A foreign passport can be primary proof of identity for non-resident ABN paths, but it does not automatically create ABN entitlement and is not a TFN. Do not treat passport, TFN and ABN as interchangeable.",
      },
      {
        id: "australia-copy-faq-4",
        question: "Do I need to register my UK company as an ASIC foreign company?",
        answer: "Only if you will conduct business in Australia as a foreign company under Australian rules. Registration as a foreign company is a specific path with an ARBN; an Australian subsidiary can be a different path. Forming a UK Ltd for overseas work does not by itself decide the answer—get Australian advice on your facts.",
      },
      {
        id: "australia-copy-faq-5",
        question: "Does a document between Australia and the UK need consular legalisation?",
        answer: "For covered public documents, an apostille from the competent authority replaces consular legalisation. Australian apostilles go through DFAT / Passport Office channels; UK documents use the FCDO service. Confirm with the recipient before you order.",
      },
      {
        id: "australia-copy-faq-6",
        question: "Does WorldFirst approval come with the package?",
        answer: "No. Where WorldFirst is in your package, we help with the application. The provider decides eligibility and available services. Check the current packages for what is included.",
      },
    ],
  },

  canada: {
    h1Ar: "شركة UK Ltd من كندا: الهيكل أولاً ثم الأوراق",
    h1En: "Forming a UK company from Canada: structure first, paperwork second",
    metaAr: "تفكّر في تأسيس UK Ltd وأنت في كندا؟ تعرّف على الشركات الاتحادية والإقليمية، والتسجيل خارج المقاطعة، وإقامة الشركة لدى CRA، وGST/HST، والأبوستيل، والمساعدة في طلب الحساب.",
    metaEn: "Forming a UK Ltd while living in Canada? Understand federal vs provincial corporations, extraprovincial registration, CRA residence, GST/HST place of supply, apostilles and account-application help.",
    leadAr: "قد يفكر مطوّر برمجيات في تورونتو يفوتر لعملاء أمريكيين، وبائع تجارة إلكترونية في فانكوفر يخدم عملاء داخل المقاطعة، ومستشار في مونتريال يعمل لعملاء خارجيين فقط، في تأسيس شركة بريطانية خاصة محدودة. فاتورة من تورونتو، وبيع داخل المقاطعة من فانكوفر، وعقد خارجي من مونتريال ليست ملفاً واحداً. الشهادة البريطانية قد توقّع وتفوتر، لكنها لا تُنشئ شركة كندية اتحادية أو إقليمية، ولا تغني عن [التسجيل خارج المقاطعة أو الإقليم](https://ised-isde.canada.ca/site/corporations-canada/en/register-federal-corporation-province-or-territory) حين تزاول أعمالاً في مقاطعة ما، ولا تحسم وحدها أين تخضع الشركة للضريبة إذا اتُّخذت القرارات أو نُفِّذ العمل من كندا. تسأل Eteform عن المقاطعة، وأين يجتمع المجلس فعلياً، ومن العملاء، وكيف تتحرك الأموال. انظر [الباقات الحالية](/packages) و[التحقق من الهوية](/identity-verification) قبل الدفع. هذه معلومات عامة وليست رأياً ضريبياً كندياً شخصياً.",
    leadEn: "A Toronto software contractor billing US clients, a Vancouver ecommerce seller with provincial customers, and a Montreal consultant working only for overseas businesses may all consider a UK private limited company. A Toronto invoice, a Vancouver provincial sale and a Montreal overseas retainer are not the same file. The UK certificate can sign and bill. It does not answer the Canadian registration or tax question by itself. It does not create a federal or provincial Canadian corporation, does not replace [extraprovincial or extra-territorial registration](https://ised-isde.canada.ca/site/corporations-canada/en/register-federal-corporation-province-or-territory) where you carry on business in a province, and does not by itself settle where the company is taxed when decisions or work take place in Canada. Eteform asks which province you live in, where the board would actually meet, who the clients are and how the money moves. See the [current packages](/packages) and [identity verification](/identity-verification) before you pay. This is general information, not a personal Canadian tax opinion.",
    sectionsAr: [
      {
        title: "شركة اتحادية أم إقليمية أم بريطانية؟",
        body: "لكندا أكثر من سجل شركات. يمكنك [التأسيس اتحادياً عبر Corporations Canada](https://www.canada.ca/en/services/business/start/register-with-gov/register-corp/register-corp-fed.html) أو [التأسيس في مقاطعة أو إقليم](https://www.canada.ca/en/services/business/start/register-with-gov/register-corp/register-corp-prov.html). و[إرشاد حكومة كندا](https://www.canada.ca/en/services/business/start/register-with-gov/register-corp/register-corp-fed-or-prov.html) يقارن حماية الاسم الاتحادية ومزاولة الأعمال عبر كندا بخيارات التأسيس الإقليمي أو الإقليمي الشمالي. ولا يُنشئ أيٌّ من هذه المسارات بشهادة بريطانية. وحتى الشركة الاتحادية قد تحتاج إلى [التسجيل في كل مقاطعة أو إقليم تزاول فيه الأعمال](https://ised-isde.canada.ca/site/corporations-canada/en/register-federal-corporation-province-or-territory). وتشير Corporations Canada إلى أن «مزاولة الأعمال» تشمل عادة وجود عنوان أو صندوق بريد أو رقم هاتف هناك، أو عرض خدمات أو منتجات—وأن القواعد والرسوم تختلف بين المسجّلين. والشركة البريطانية التي تعمل محلياً غالباً ما تُعامَل كشركة أجنبية أو خارج المقاطعة؛ فأونتاريو مثلاً لديها مسار منفصل لـ[الشركات خارج المقاطعة](https://www.ontario.ca/page/extra-provincial-corporations-doing-business-ontario). وتأسيس UK Ltd لعقود خارجية لا يعني بذاته أن كل مؤسس مقيم في كندا ملزم بإتمام تسجيل خارج المقاطعة—اسأل مستشاراً كندياً عن عملياتك المحلية الفعلية. وتختلف التراخيص البلدية أو الإقليمية بحسب المكان والنشاط وهي خارج هذه الباقة البريطانية.",
      },
      {
        title: "اسم الجواز ورقم SIN: أبقِهما منفصلين",
        body: "اكتب اسمك تماماً كما يظهر بالحروف اللاتينية في صفحة بيانات جوازك الصادر. وقارنه بالمنطقة المقروءة آلياً. وأخبرنا مبكراً بأي اختلاف مع هوية إقليمية أو كشف حساب؛ ولا تعدّل صورة مستند لتتطابق الأسماء. و[رقم التأمين الاجتماعي SIN](https://www.canada.ca/en/employment-social-development/services/sin.html) مخصّص للتوظيف والضرائب وبرامج المنافع في كندا. وهو ليس بديلاً عن جواز السفر لدى Companies House. عامله كمعلومة حسّاسة: لا ترسله إلا إذا تطلبت عملية كندية مشروعة ذلك صراحة. ولأغراض التأسيس البريطاني والتحقق عبر ACSP نعمل من الجواز—ولا نعتبر SIN إلزامياً لتلك الخطوات البريطانية.",
      },
      {
        title: "إقامة الشركة الضريبية والإقامة الشخصية—سؤالان منفصلان",
        body: "يوضّح [إرشاد CRA حول إقامة الشركة](https://www.canada.ca/en/revenue-agency/services/tax/international-non-residents/businesses-international-non-resident-taxes/residency-a-corporation.html) أن قانون ضريبة الدخل لا يعرّف إقامة الشركة بجملة قصيرة واحدة. فالشركات المؤسَّسة في كندا بعد 26 أبريل 1965 تُعد عموماً مقيمة بحكم المادة 250(4). وقد تظل الشركات الأجنبية مقيمة بموجب مبادئ القانون العام إذا مورست الإدارة المركزية والسيطرة فيها—عادة حيث يجتمع مجلس الإدارة ويقرر فعلياً، لا حيث تقول النظام الأساسي فقط. وإقامة المؤسس أو المدير في كندا لا تجعل تلقائياً كل شركة بريطانية شركة مقيمة كندياً. وقد يثير ازدواج الإقامة المعاهدات الضريبية والمادة 250(5)؛ وتتضمن [مجموعة اتفاقيات الضرائب بين بريطانيا وكندا](https://www.gov.uk/government/publications/canada-tax-treaties) قواعد للإقامة والمنشأة الدائمة، لكن هذه الصفحة لا تحسم نتيجتك. والإقامة الشخصية منفصلة—راجع وقائع الشركة مع مستشار ضريبي كندي مستقل قبل التأسيس.",
      },
      {
        title: "GST/HST: مكان التوريد والتسجيل",
        body: "يعتمد انطباق GST/HST على طبيعة التوريد وقواعد مكان التوريد وما إذا كان يجب على المورّد التسجيل—لا على مجرد إصدار الفواتير من UK Ltd. راجع [RC4027 لغير المقيمين](https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/rc4027/doing-business-canada-gst-hst-information-non-residents.html) و[إرشاد مكان التوريد](https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-place-supply.html) لدى CRA. لا تفترض أن كل فاتورة عابرة للحدود خارج GST/HST، ولا تذكر نسبة أو حدّ مورّد صغير من الذاكرة—أكّد المواد الحالية مع مستشارك. وأي تسجيل لـ GST/HST خارج هذه الباقة البريطانية.",
      },
      {
        title: "المديرون والمكتب المسجَّل البريطاني وحق العمل",
        body: "يجوز أن يعيش المدير في تورونتو أو فانكوفر. [الإرشادات البريطانية](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries) لا تطلب سكناً في بريطانيا. وتبقى الشركة بحاجة إلى [مكتب مسجَّل بريطاني](https://www.gov.uk/limited-company-formation/company-address) فعلي. والإقامة في كندا ليست شرطاً لدى Companies House. فالشركة البريطانية لا تمنح إقامة دائمة كندية ولا حق عمل، كما لا يمنح منصب المدير تأشيرة بريطانية.",
      },
      {
        title: "الأبوستيل: انضمام كندا في 11 يناير 2024",
        body: "في [11 يناير 2024 دخلت اتفاقية الأبوستيل حيّز النفاذ لكندا](https://www.hcch.net/en/news-archive/details/?varevent=953). فللأوراق العامة المشمولة يُستخدم أبوستيل حيث تنطبق الاتفاقية. أما الأوراق العامة البريطانية فتُصدَّق عبر [خدمة التصديق لدى FCDO](https://www.gov.uk/get-document-legalised)—وهذا مسار شهادة بريطانية، لا أبوستيل كندي. أما الأوراق الكندية فالسلطات المختصة مقسَّمة بحسب نوع الوثيقة والجهة المصدِرة. ويسرد [إشعار HCCH لكندا وفق المادة 6](https://www.hcch.net/en/states/authorities/details3/?aid=1199) وزارة الشؤون العالمية الكندية (Global Affairs Canada) وسلطات إقليمية معيَّنة: كولومبيا البريطانية (وزارة المدعي العام)، وألبرتا (وزارة العدل)، وساسكاتشوان (وزارة العدل والمدعي العام)، وأونتاريو (وزارة تقديم الخدمات العامة والتجارية والمشتريات)، وكيبيك (وزير العدل)—وليس «وزارة أبوستيل» واحدة. وتوضح [Global Affairs Canada](https://international.canada.ca/en/global-affairs/services/document-authentication) أن بعض المقاطعات تصدر أبوستيلاً لوثائق ولايتها؛ فأرسِل الوثيقة إلى السلطة الصحيحة (واستخدم سلطة كولومبيا البريطانية فقط حين تسلك الوثيقة ذلك المسار). أكّد الجهة المستلِمة والجهة المصدِرة أولاً. والتصديق يؤكد التوقيع أو الختم لا المضمون.",
      },
      {
        title: "التحقق من الهوية لدى Companies House",
        body: "[تطلب Companies House](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house) تحقق هوية المديرين وأصحاب السيطرة الجوهرية (PSC). اربط الهوية المتحقَّق منها بكل دور ذي صلة؛ فتحقق المدير لا يغني عن ربط منفصل لدور PSC حيث ينطبق. وليس كل مساهم تلقائياً صاحب سيطرة جوهرية. ويمكن لمقدّم خدمة شركات معتمد (ACSP) التحقق من أشخاص في أي بلد. وتدعم Eteform هذا المسار لجميع الجنسيات، بما في ذلك الجوازات بلا شريحة، رهناً بفحوصات المستندات—والموافقة غير مضمونة. ورقم SIN غير مقبول بديلاً عن الجواز. راجع [خدمة التحقق من الهوية](/identity-verification).",
      },
      {
        title: "الحسابات البنكية: مساعدة في الطلب لا ضمان للموافقة",
        body: "إذا شملت باقتك WorldFirst فالمساعدة هي إعداد ذلك الطلب وإرساله. وتقرر WorldFirst الأهلية والعملات والمسارات، وقد تطلب أوراقاً إضافية أو ترفض. والإقامة في كندا ليست وعداً بحساب. وتبيّن [الباقات الحالية](/packages) ما هو مشمول.",
      },
      {
        title: "مثال افتراضي (وهمي)",
        body: "سام، متعاقد تجربة مستخدم متخيَّل في تورونتو، يريد فوترة وكالات أوروبية عبر UK Ltd وهو مقيم في أونتاريو. قبل التأسيس يسأل محاسباً كندياً عن مخاطر إقامة الشركة من قرارات تُتَّخذ في تورونتو، وما إذا كانت الوقائع المحلية تتطلب خطوة اتحادية أو تسجيلاً خارج المقاطعة في أونتاريو أو ترخيصاً بلدياً، وكيف تعامل قواعد مكان توريد GST/HST العملاء الكنديين مقابل الخارجيين—ثم يختار بين UK Ltd أو شركة اتحادية أو أونتارية أو مسار آخر. سام ليس عميلاً، وهذا الرسم ليس نتيجة كندية موعودة.",
      },
      {
        title: "تواصل معنا قبل الدفع",
        body: "أخبرنا بالمقاطعة والنشاط، وهل العملاء في كندا أو خارجها، وكيف تتوقع القبض. نوضح الخطوات البريطانية وأين يبقى الجواب لمستشار كندي. راجع [الباقات الحالية](/packages). واتساب: +44 7418 316616 — [تواصل مع Eteform](https://wa.me/447418316616)",
      },
    ],
    sectionsEn: [
      {
        title: "Federal corporation, provincial corporation, or UK Ltd?",
        body: "Canada has more than one corporate register. You can [incorporate federally with Corporations Canada](https://www.canada.ca/en/services/business/start/register-with-gov/register-corp/register-corp-fed.html) or [incorporate in a province or territory](https://www.canada.ca/en/services/business/start/register-with-gov/register-corp/register-corp-prov.html). [Government of Canada guidance](https://www.canada.ca/en/services/business/start/register-with-gov/register-corp/register-corp-fed-or-prov.html) contrasts federal name protection and carrying on business across Canada with provincial or territorial choices. None of those paths is created by a UK certificate. Even a federal corporation may still need to [register in each province or territory where it conducts business](https://ised-isde.canada.ca/site/corporations-canada/en/register-federal-corporation-province-or-territory). Corporations Canada notes that “conducting business” typically includes having an address, post office box or phone number there, or offering services or products—and that rules and fees differ by registrar. A UK company operating locally is often treated as a foreign or extraprovincial corporation; Ontario, for example, has a distinct [extra-provincial corporations](https://www.ontario.ca/page/extra-provincial-corporations-doing-business-ontario) path. Forming a UK Ltd for overseas contracts does not, by itself, mean every Canadian-resident founder must complete extraprovincial registration—ask a Canadian adviser about your actual local operations. Provincial or municipal licences likewise vary by place and activity and are outside this UK package.",
      },
      {
        title: "Passport names and SIN: keep them distinct",
        body: "Enter your name exactly as on the Latin-script data page of your issued passport. Compare it with the machine-readable zone. Flag differences with provincial ID or bank statements early; never edit a document image to force a match. A [Social Insurance Number (SIN)](https://www.canada.ca/en/employment-social-development/services/sin.html) is for employment, tax and benefit programs in Canada. It is not a passport substitute for Companies House. Treat it as sensitive: do not send it unless a legitimate Canadian process specifically requires it. UK formation and ACSP checks use passport evidence—we do not treat a SIN as compulsory for those UK steps.",
      },
      {
        title: "Corporate tax residence and personal residence — separate questions",
        body: "[CRA guidance on residency of a corporation](https://www.canada.ca/en/revenue-agency/services/tax/international-non-residents/businesses-international-non-resident-taxes/residency-a-corporation.html) explains that the Income Tax Act does not define corporate residence in one short sentence. Corporations incorporated in Canada after April 26, 1965 are generally deemed resident under subsection 250(4). Foreign-incorporated companies may still be resident under common-law principles if their central management and control is exercised in Canada—usually where the board actually meets and decides, not merely where articles say control should sit. Living in Canada as a founder or director does not automatically make every UK company a Canadian-resident corporation. Dual residence may engage tax treaties and subsection 250(5); the [UK–Canada tax treaty collection](https://www.gov.uk/government/publications/canada-tax-treaties) has residence and PE rules, but this page does not decide your outcome. Personal tax residence is separate—review the company facts with an independent Canadian tax adviser before you incorporate.",
      },
      {
        title: "GST/HST: place of supply and registration",
        body: "Whether GST/HST applies depends on the supply, the place-of-supply rules and whether the supplier must register—not on invoices merely issuing from a UK Ltd. See CRA [RC4027 for non-residents](https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/rc4027/doing-business-canada-gst-hst-information-non-residents.html) and [place-of-supply guidance](https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-place-supply.html). Do not assume every cross-border invoice is outside GST/HST, and do not quote a rate or small-supplier threshold from memory—confirm current CRA materials with your adviser. Any GST/HST registration is outside this UK package.",
      },
      {
        title: "Directors, UK registered office and work rights",
        body: "A director may live in Toronto or Vancouver. [UK guidance](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries) does not require a UK home. The company still needs a real [UK registered office](https://www.gov.uk/limited-company-formation/company-address). Living in Canada is not a Companies House condition. A UK company does not create Canadian permanent residence or a right to work, and a directorship grants no UK visa.",
      },
      {
        title: "Apostilles: Canada joined on 11 January 2024",
        body: "On [11 January 2024 the Apostille Convention entered into force for Canada](https://www.hcch.net/en/news-archive/details/?varevent=953). Covered public documents now use an apostille where the Convention applies. British public documents go through the [FCDO legalisation service](https://www.gov.uk/get-document-legalised)—a UK certificate route, not a Canadian apostille. For Canadian documents, competent authorities are split by document type and issuer. The [HCCH Canada Art. 6 notice](https://www.hcch.net/en/states/authorities/details3/?aid=1199) lists Global Affairs Canada and designated provincial authorities: British Columbia (Ministry of the Attorney General), Alberta (Ministry of Justice), Saskatchewan (Ministry of Justice and Attorney General), Ontario (Ministry of Public and Business Service Delivery and Procurement) and Quebec (Minister of Justice)—not a single “Ministry of Apostille.” [Global Affairs Canada](https://international.canada.ca/en/global-affairs/services/document-authentication) explains that some provinces issue apostilles for documents from their jurisdiction; send the document to the correct authority (use British Columbia only when that document routes there). Confirm the recipient and issuer first. Authentication confirms a signature or seal, not the content.",
      },
      {
        title: "Identity verification for Companies House",
        body: "[Companies House requires](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house) directors and people with significant control (PSCs) to verify their identity. Link the verified identity to each relevant role; verifying as a director does not replace a separate PSC linkage where that role applies. Not every shareholder is automatically a PSC. An authorised corporate service provider (ACSP) can verify people in any country. Eteform supports that route for all nationalities, including passports without a chip, subject to document checks—approval is not guaranteed. A SIN is not accepted as a passport substitute. See our [identity verification service](/identity-verification).",
      },
      {
        title: "Banking: help with the application, not a guarantee",
        body: "If your package includes WorldFirst, the help is preparing and sending that application. WorldFirst decides eligibility, currencies and routes, and it may ask for more papers or refuse. Canadian residence is not an account promise. The [current packages](/packages) show what is included.",
      },
      {
        title: "Hypothetical example (fictitious)",
        body: "Sam, an imaginary UX contractor in Toronto, wants to bill European agencies through a UK Ltd while living in Ontario. Before incorporating, Sam asks a Canadian accountant about corporate residence risk from decisions made in Toronto, whether any federal, Ontario extraprovincial or municipal licence step fits the local facts, and how GST/HST place-of-supply rules treat Canadian versus overseas clients—then chooses between a UK Ltd, a federal or Ontario corporation, or another path. Sam is not a client, and this sketch is not a promised Canadian result.",
      },
      {
        title: "Talk to us before you pay",
        body: "Tell us the province, the activity, whether clients are in Canada or abroad, and how you expect to be paid. We will explain the UK steps and where a Canadian adviser still has to answer. See the [current packages](/packages). WhatsApp: +44 7418 316616 — [Contact Eteform](https://wa.me/447418316616)",
      },
    ],
    faqsAr: [
      {
        id: "canada-copy-faq-1",
        question: "إذا أدير شركتي البريطانية من تورونتو، هل تُفرَض عليها ضريبة في كندا؟",
        answer: "قد يحدث ذلك بحسب الوقائع. تنظر CRA إلى الإقامة الحكمية للشركات المؤسَّسة في كندا وإلى الإدارة المركزية والسيطرة لغيرها. وإقامة المؤسس في كندا لا تجعل تلقائياً كل شركة بريطانية مقيمة كندياً. احصل على استشارة ضريبية كندية مستقلة قبل التأسيس.",
      },
      {
        id: "canada-copy-faq-2",
        question: "هل الشركة الاتحادية هي نفسها الإقليمية؟",
        answer: "لا. التأسيس الاتحادي عبر Corporations Canada، والتأسيس الإقليمي أو الإقليمي الشمالي عبر مسجّل تلك الجهة. وUK Ltd ليست أياً منهما.",
      },
      {
        id: "canada-copy-faq-3",
        question: "إذا أسّست UK Ltd، هل ما زلت أحتاج تسجيلاً خارج المقاطعة؟",
        answer: "ربما، إذا كنت ستزاول أعمالاً في مقاطعة أو إقليم بموجب قواعد تلك الجهة. وتأسيس UK Ltd لعمل خارجي لا يجيب وحده—اسأل مستشاراً كندياً عن وقائعك.",
      },
      {
        id: "canada-copy-faq-4",
        question: "هل يمكن استخدام SIN بدل الجواز لدى Companies House؟",
        answer: "لا. استخدم اسم الجواز بالحروف اللاتينية وإثبات الجواز. ورقم SIN لبرامج التوظيف والضرائب والمنافع الكندية؛ وليس بديلاً عن الجواز، ولا نعتبره إلزامياً لفحوصات التأسيس البريطانية.",
      },
      {
        id: "canada-copy-faq-5",
        question: "هل ما زالت الوثائق الكندية لبريطانيا تحتاج تصديقاً سفاريًا؟",
        answer: "للأوراق العامة المشمولة بعد 11 يناير 2024 يكفي أبوستيل من السلطة الكندية المختصة الصحيحة (Global Affairs Canada أو السلطة الإقليمية المعيَّنة لتلك الوثيقة) بدل التصديق القنصلي. والأوراق البريطانية عبر FCDO. أكّد الجهة المستلِمة والجهة المصدِرة أولاً.",
      },
      {
        id: "canada-copy-faq-6",
        question: "هل تضمن الباقة حساب WorldFirst؟",
        answer: "لا. حيث تكون WorldFirst ضمن باقتك نساعد في الطلب، والجهة المقدِّمة تقرر الأهلية والخدمات. راجع الباقات الحالية لمعرفة ما هو مشمول.",
      },
    ],
    faqsEn: [
      {
        id: "canada-copy-faq-1",
        question: "If I run my UK Ltd from Toronto, is the company taxed in Canada?",
        answer: "It might be, depending on the facts. CRA looks at deemed residence for Canadian-incorporated companies and at central management and control for others. A founder living in Canada does not automatically make every UK company a Canadian-resident corporation. Get independent Canadian tax advice before you incorporate.",
      },
      {
        id: "canada-copy-faq-2",
        question: "Is a federal corporation the same as a provincial one?",
        answer: "No. Federal incorporation is with Corporations Canada; provincial or territorial incorporation uses that jurisdiction’s registrar. A UK Ltd is neither.",
      },
      {
        id: "canada-copy-faq-3",
        question: "If I form a UK Ltd, do I still need extraprovincial registration?",
        answer: "Possibly, if you will carry on business in a province or territory under that jurisdiction’s rules. Forming a UK Ltd for overseas work does not by itself answer it—ask a Canadian adviser about your facts.",
      },
      {
        id: "canada-copy-faq-4",
        question: "Can I use my SIN instead of my passport for Companies House?",
        answer: "No. Use the Latin-script passport name and passport evidence. A SIN is for Canadian employment, tax and benefits programs; it is not a passport substitute, and we do not treat it as compulsory for UK formation checks.",
      },
      {
        id: "canada-copy-faq-5",
        question: "Do Canadian documents for the UK still need embassy legalisation?",
        answer: "For covered public documents after 11 January 2024, an apostille from the correct Canadian competent authority (Global Affairs Canada or the designated provincial authority for that document) replaces consular legalisation. UK documents use the FCDO service. Confirm the recipient and issuer first.",
      },
      {
        id: "canada-copy-faq-6",
        question: "Does the package guarantee a WorldFirst account?",
        answer: "No. Where WorldFirst is in your package, we help with the application. The provider decides eligibility and available services. Check the current packages for what is included.",
      },
    ],
  },

  brazil: {
    h1Ar: "شركة UK Ltd من البرازيل: افصل السجل البرازيلي عن البريطاني",
    h1En: "Forming a UK company from Brazil: separate the Brazilian register from the British one",
    metaAr: "تفكّر في تأسيس UK Ltd وأنت في البرازيل؟ تعرّف على الفرق بين CPF والجواز، وCNPJ للكيانات الأجنبية، ومسارات Junta Comercial، وقواعد الصرف، وأبوستيل CNJ، والمساعدة في طلب الحساب.",
    metaEn: "Forming a UK Ltd while living in Brazil? Understand CPF versus passport, CNPJ for foreign entities, Junta Comercial paths, FX rules, CNJ apostilles and account-application help.",
    leadAr: "قد يفكر مطوّر برمجيات في ساو باولو يفوتر لعملاء خارجيين، وبائع تجارة إلكترونية في ريو لديه مخزون محلي، ومستشار في بيلو هوريزونتي يخدم عملاء غير برازيليين فقط، في تأسيس شركة بريطانية خاصة محدودة. فاتورة من ساو باولو، ومخزون في ريو، وعقد لعملاء غير برازيليين من بيلو هوريزونتي ليست ملفاً واحداً. الشهادة البريطانية قد توقّع وتفوتر، لكنها لا تُنشئ [CPF](https://www.gov.br/receitafederal/pt-br/assuntos/meu-cpf) ولا [CNPJ](https://www.gov.br/receitafederal/pt-br/assuntos/cadastros-e-registros-especiais/cnpj)، ولا تُدخلك في [Simples Nacional](https://www8.receita.fazenda.gov.br/SimplesNacional/) أو MEI، ولا تحسم وحدها الضريبة البرازيلية إذا نُفِّذ العمل أو وُجِدت السيطرة من البرازيل. تسأل Eteform عن المدينة البرازيلية، وأين تُتخذ القرارات، ومن العملاء، وكيف تتحرك الريالات. انظر [الباقات الحالية](/packages) و[التحقق من الهوية](/identity-verification) قبل الدفع. هذه معلومات عامة وليست رأياً ضريبياً برازيلياً شخصياً.",
    leadEn: "A São Paulo software contractor billing overseas clients, a Rio ecommerce seller with local stock, and a Belo Horizonte consultant serving only non-Brazilian customers may all consider a UK private limited company. A São Paulo invoice, a Rio stock sale and a Belo Horizonte overseas retainer are not the same file. The UK certificate can sign and bill. It does not answer the Brazilian register or tax question by itself. It does not create a [CPF](https://www.gov.br/receitafederal/pt-br/assuntos/meu-cpf) or [CNPJ](https://www.gov.br/receitafederal/pt-br/assuntos/cadastros-e-registros-especiais/cnpj), does not enrol you in [Simples Nacional](https://www8.receita.fazenda.gov.br/SimplesNacional/) or MEI, and does not by itself settle Brazilian tax when work or control sits in Brazil. Eteform asks which Brazilian city you live in, where decisions are made, who the clients are and how reais would move. See the [current packages](/packages) and [identity verification](/identity-verification) before you pay. This is general information, not a personal Brazilian tax opinion.",
    sectionsAr: [
      {
        title: "CPF وCNPJ معرّفان برازيليان—وليسا إثبات هوية بريطانياً",
        body: "[CPF](https://www.gov.br/receitafederal/pt-br/assuntos/meu-cpf) (Cadastro de Pessoas Físicas) هو سجل دافعي الضرائب للأفراد في البرازيل. وتوضّح Receita Federal أن البرازيليين والأجانب يمكنهم التسجيل، داخل البرازيل أو خارجها، وأن الرقم فريد ودائم. وCPF ليس بديلاً عن جواز السفر لدى Companies House وليس إلزامياً لتأسيس الشركة البريطانية أو فحوصات هوية ACSP. أما [CNPJ](https://www.gov.br/receitafederal/pt-br/assuntos/cadastros-e-registros-especiais/cnpj) (Cadastro Nacional da Pessoa Jurídica) فيعرّف الكيان القانوني أمام النظام الضريبي والتسجيلي البرازيلي. وليس إثبات هوية بريطانياً. ولا تعامل مستخرج CNPJ كإثبات لمن أنت أمام Companies House. اكتب اسمك كما في صفحة البيانات بالحروف اللاتينية في جوازك الصادر، وقارنه بالمنطقة المقروءة آلياً، وأخبرنا مبكراً بأي اختلاف مع RG أو CNH أو كشف حساب برازيلي. ولا تعدّل صورة مستند لتتطابق الأسماء.",
      },
      {
        title: "شركة أجنبية في البرازيل، أو شركة برازيلية، أو UK Ltd؟",
        body: "تأسيس UK Ltd لعقود خارجية ليس إنشاء شركة برازيلية عبر [Junta Comercial](https://www.gov.br/empresas-e-negocios/pt-br/redesim) وRedesim، وليس تسجيل كيان أجنبي ملزم بحيازة CNPJ لأصول أو عمليات برازيلية. وتسرد [إرشادات Receita Federal للكيانات القانونية المقيمة في الخارج](https://www.gov.br/receitafederal/pt-br/assuntos/orientacao-tributaria/cadastros/cnpj/solicitacao-de-atos-perante-o-cnpj-por-meio-da-internet/orientacoes-para-pessoa-juridica-domiciliada-no-exterior) حالات يُلزم فيها الكيان الأجنبي بالحصول على CNPJ—مثل حيازة عقارات أو مركبات أو سفن أو طائرات أو حسابات جارية برازيلية، أو عمليات استثمار أو تمويل أو تأجير معيّنة ترتبط أيضاً بـ Cadastro Declaratório de Não Residente (CDNR) لدى Banco Central. وتُقدَّم طلبات المنشأة الأولى عبر حدث FCPJ رقم 107 في Redesim، مع التحليل لدى جهة التسجيل المختصة (Junta Comercial أو RCPJ أو OAB حيث يوجد تكامل) أو لدى Receita عبر e-CAC. ويتوافق [FAQ Banco Central](https://www.bcb.gov.br/meubc/faqs/p/como-faco-para-obter-o-cnpj-para-empresa-estrangeira) مع هذا التقسيم. فتأسيس UK Ltd لا يُلزم بذاته كل مؤسس مقيم في البرازيل بتسجيل شركة أجنبية وCNPJ. وهل تحتاج Ltda برازيلية أو تسجيلاً أجنبياً أو CPF فقط أو لا شيء من ذلك يعتمد على ما تفعله فعلياً في البرازيل—راجع مستشاراً برازيلياً. أما التراخيص البلدية والتسجيلات الولائية وأهلية Simples/MEI فخطوات برازيلية خارج هذه الباقة البريطانية. وشهادة بريطانية لا تجعل شركة أجنبية مؤهلة لـ Simples Nacional.",
      },
      {
        title: "الضريبة والصرف: وقائع في البرازيل وشهادة في بريطانيا",
        body: "تعتمد ضريبة الدخل البرازيلية وضريبة الخدمات البلدية وأي تحليل لمنشأة دائمة على مكان إقامتك ومكان إدارة الشركة وما يُنفَّذ في البرازيل—لا على الشهادة البريطانية وحدها. وإقامة المدير في البرازيل لا تجعل تلقائياً كل شركة بريطانية خاضعة للضريبة البرازيلية. وإقامة المؤسس الشخصية منفصلة عن وضع الشركة. ويعرض [مركز معاهدات الضرائب البريطانية–البرازيلية على GOV.UK](https://www.gov.uk/government/publications/brazil-tax-treaties) حالياً اتفاقات قطاعية للشحن والطيران سارية، واتفاقية ازدواج ضريبي شاملة لعام 2022 غير سارية—فلا تفترض إعفاءً معاهدياً واسعاً. راجع الوقائع مع مستشار ضريبي برازيلي مستقل قبل التأسيس. وتجري المدفوعات العابرة للحدود التي تشمل البرازيل عبر سوق الصرف المنظّم. ويتوقع [مواد FAQ لدى Banco Central](https://www.bcb.gov.br/estabilidadefinanceira/faq-legislacao-cambio-e-capitais-internacionais) تنفيذ عمليات الصرف عبر مؤسسات مرخَّصة؛ وقد تطلب تلك المؤسسات مستندات داعمة وفق تقييم المخاطر لديها. وUK Ltd لا تتجاوز امتثال الصرف البرازيلي حين تعبر الريالات الحدود. والشهادات الرقمية البرازيلية (إطار ICP-Brasil / أسلوب e-CNPJ) تدعم الإيداعات الإلكترونية البرازيلية—وليست تحققاً من الهوية لدى Companies House.",
      },
      {
        title: "المديرون والمكتب المسجَّل البريطاني وحق العمل",
        body: "يجوز أن يعيش المدير في ساو باولو أو ريو. [الإرشادات البريطانية](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries) لا تطلب سكناً في بريطانيا. وتبقى الشركة بحاجة إلى [مكتب مسجَّل بريطاني](https://www.gov.uk/limited-company-formation/company-address) فعلي. والإقامة في البرازيل ليست شرطاً لدى Companies House. فالشركة البريطانية لا تمنح إقامة برازيلية ولا حق عمل، كما لا يمنح منصب المدير تأشيرة بريطانية.",
      },
      {
        title: "الأبوستيل بين بريطانيا والبرازيل",
        body: "بريطانيا والبرازيل طرفان في [اتفاقية الأبوستيل](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41) (سارية للبرازيل منذ 14 آب/أغسطس 2016). وتُصدَّق الأوراق البريطانية العامة عبر [خدمة التصديق لدى FCDO](https://www.gov.uk/get-document-legalised). أما الأوراق العامة البرازيلية، فيسجّل [HCCH](https://www.hcch.net/en/states/authorities/details3/?aid=1043) أن القضاء يشرف على النشاط التوثيقي وأن السلطات القانونية والتوثيقية والتسجيلية تصدر الأبوستيل؛ وينسّق المجلس الوطني للعدالة (CNJ) الشبكة وينشر [قائمة cartórios المصرَّح لها حسب الولاية والمدينة](https://www.cnj.jus.br/poder-judiciario/relacoes-internacionais/apostila-da-haia/cartorios-autorizados/). اسأل الجهة المستلِمة أي مستند برازيلي وأي مسار cartório تحتاج. والتصديق يؤكد التوقيع أو الختم لا المضمون—وليس تلقائياً لكل إيداع.",
      },
      {
        title: "التحقق من الهوية لدى Companies House",
        body: "[تطلب Companies House](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house) تحقق هوية المديرين وأصحاب السيطرة الجوهرية (PSC). اربط الهوية المتحقَّق منها بكل دور ذي صلة؛ فتحقق المدير لا يغني عن ربط منفصل لدور PSC حيث ينطبق. وليس كل مساهم تلقائياً صاحب سيطرة جوهرية. ويمكن لمقدّم خدمة شركات معتمد (ACSP) التحقق من أشخاص في أي بلد. وتدعم Eteform هذا المسار لجميع الجنسيات، بما في ذلك الجوازات بلا شريحة، رهناً بفحوصات المستندات—والموافقة غير مضمونة. وCPF أو CNPJ ليسا بديلاً عن جواز السفر. راجع [خدمة التحقق من الهوية](/identity-verification).",
      },
      {
        title: "الحسابات البنكية: مساعدة في الطلب لا ضمان للموافقة",
        body: "إذا شملت باقتك WorldFirst فالمساعدة هي إعداد ذلك الطلب وإرساله. وتقرر WorldFirst الأهلية والعملات والمسارات، وقد تطلب أوراقاً إضافية أو ترفض. والإقامة في البرازيل ليست وعداً بحساب. وتبيّن [الباقات الحالية](/packages) ما هو مشمول.",
      },
      {
        title: "مثال افتراضي (وهمي)",
        body: "مارينا، مصممة منتجات متخيَّلة في ساو باولو، تريد التعاقد مع استوديوهات أوروبية عبر UK Ltd وهي مقيمة في البرازيل. قبل التأسيس تسأل مستشاراً ضريبياً برازيلياً عن مخاطر إقامة الشركة أو المنشأة الدائمة من قرارات تُتَّخذ في ساو باولو، وما إذا كانت الوقائع المحلية تناسب مساراً بـ CPF فقط أو Ltda برازيلية أو CNPJ لكيان أجنبي أو ترخيصاً بلدياً، وكيف تُعالَج قواعد الصرف للمدفوعات الواردة—ثم تختار بين UK Ltd أو شركة برازيلية أو مسار آخر. مارينا ليست عميلة، وهذا الرسم ليس نتيجة برازيلية موعودة.",
      },
      {
        title: "تواصل معنا قبل الدفع",
        body: "أخبرنا بالمدينة البرازيلية والنشاط، وهل العملاء في البرازيل أو خارجها، وكيف تتوقع القبض. نوضح الخطوات البريطانية وأين يبقى الجواب لمستشار برازيلي. راجع [الباقات الحالية](/packages). واتساب: +44 7418 316616 — [تواصل مع Eteform](https://wa.me/447418316616)",
      },
    ],
    sectionsEn: [
      {
        title: "CPF and CNPJ are Brazilian identifiers — not UK identity proof",
        body: "A [CPF](https://www.gov.br/receitafederal/pt-br/assuntos/meu-cpf) (Cadastro de Pessoas Físicas) is Brazil’s individual taxpayer register. Receita Federal states that Brazilians and foreigners may enrol, in Brazil or abroad, and that the number is unique and permanent. A CPF is not a passport substitute for Companies House and is not compulsory for UK company formation or ACSP identity checks. A [CNPJ](https://www.gov.br/receitafederal/pt-br/assuntos/cadastros-e-registros-especiais/cnpj) (Cadastro Nacional da Pessoa Jurídica) identifies a legal entity to the Brazilian tax and registration system. It is not UK identity evidence. Never treat a CNPJ extract as proof of who you are for Companies House. Enter your name exactly as on the Latin-script data page of your issued passport. Compare it with the machine-readable zone. Flag differences with Brazilian RG, CNH or bank statements early; never edit a document image to force a match.",
      },
      {
        title: "Foreign company in Brazil, Brazilian company, or UK Ltd?",
        body: "Opening a UK Ltd for overseas contracts is not the same as creating a Brazilian company at a [Junta Comercial](https://www.gov.br/empresas-e-negocios/pt-br/redesim) through Redesim, and it is not the same as registering a foreign legal entity that must hold a CNPJ for Brazilian assets or operations. [Receita Federal guidance for pessoas jurídicas domiciliadas no exterior](https://www.gov.br/receitafederal/pt-br/assuntos/orientacao-tributaria/cadastros/cnpj/solicitacao-de-atos-perante-o-cnpj-por-meio-da-internet/orientacoes-para-pessoa-juridica-domiciliada-no-exterior) lists situations in which a foreign legal entity must obtain a CNPJ — for example holding Brazilian real estate, vehicles, vessels, aircraft or bank current accounts, or certain investment, financing or leasing operations that also engage Banco Central’s Cadastro Declaratório de Não Residente (CDNR). First-establishment requests go through FCPJ event 107 on Redesim, with analysis by the competent registration body (Junta Comercial, RCPJ or OAB where integrated) or by Receita via e-CAC. [Banco Central’s FAQ](https://www.bcb.gov.br/meubc/faqs/p/como-faco-para-obter-o-cnpj-para-empresa-estrangeira) aligns with that split. Forming a UK Ltd does not, by itself, force every Brazil-resident founder into foreign-company CNPJ registration. Whether you need a Brazilian Ltda, a branch-style foreign registration, only a CPF, or no Brazilian corporate enrolment depends on what you actually do in Brazil — ask a Brazilian adviser. Local municipal licences, state registrations and Simples/MEI eligibility are Brazilian steps outside this UK package. A UK certificate does not make a foreign company eligible for Simples Nacional.",
      },
      {
        title: "Tax and exchange: facts in Brazil, certificate in the UK",
        body: "Brazilian income tax, municipal service tax and any permanent-establishment analysis turn on where you live, where the company is managed and what is done in Brazil — not on the UK certificate alone. Living in Brazil as a director does not automatically make every UK company a Brazilian taxpayer. Personal tax residence is separate from the company’s position. The [GOV.UK Brazil tax treaties hub](https://www.gov.uk/government/publications/brazil-tax-treaties) currently lists sectoral shipping and aircrew agreements in force and a 2022 comprehensive double taxation convention that is not in force — do not assume broad treaty relief. Review the facts with an independent Brazilian tax adviser before you incorporate. Cross-border payments involving Brazil run through the regulated foreign-exchange market. [Banco Central FAQ material](https://www.bcb.gov.br/estabilidadefinanceira/faq-legislacao-cambio-e-capitais-internacionais) expects FX operations with institutions authorised to operate in that market; those institutions may request supporting documents under their risk rules. A UK Ltd does not bypass Brazilian FX compliance when reais cross the border. Brazilian digital certificates (ICP-Brasil / e-CNPJ style) support Brazilian electronic filings — they are not Companies House identity verification.",
      },
      {
        title: "Directors, UK registered office and work rights",
        body: "A director may live in São Paulo or Rio. [UK guidance](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries) does not require a UK home. The company still needs a real [UK registered office](https://www.gov.uk/limited-company-formation/company-address). Living in Brazil is not a Companies House condition. A UK company creates neither Brazilian residence nor a right to work, and a directorship grants no UK visa.",
      },
      {
        title: "Apostilles between the UK and Brazil",
        body: "The UK and Brazil are both parties to the [Apostille Convention](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41) (in force for Brazil since 14 August 2016). UK public documents go through the [FCDO legalisation service](https://www.gov.uk/get-document-legalised). For Brazilian public documents, [HCCH records](https://www.hcch.net/en/states/authorities/details3/?aid=1043) that the Judiciary supervises notarial activity and that legal, notarial and registration authorities issue apostilles; the National Council of Justice (CNJ) coordinates the network and publishes [authorised cartórios by state and city](https://www.cnj.jus.br/poder-judiciario/relacoes-internacionais/apostila-da-haia/cartorios-autorizados/). Ask the recipient which Brazilian document and which cartório path they need. Authentication confirms a signature or seal, not the content — and is not automatic for every filing.",
      },
      {
        title: "Identity verification for Companies House",
        body: "[Companies House requires](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house) directors and people with significant control (PSCs) to verify their identity. Link the verified identity to each relevant role; verifying as a director does not replace a separate PSC linkage where that role applies. Not every shareholder is automatically a PSC. An authorised corporate service provider (ACSP) can verify people in any country. Eteform supports that route for all nationalities, including passports without a chip, subject to document checks — approval is not guaranteed. A CPF or CNPJ is not a passport substitute. See our [identity verification service](/identity-verification).",
      },
      {
        title: "Banking: help with the application, not a guarantee",
        body: "If your package includes WorldFirst, the help is preparing and sending that application. WorldFirst decides eligibility, currencies and routes, and it may ask for more papers or refuse. Living in Brazil is not an account promise. The [current packages](/packages) show what is included.",
      },
      {
        title: "Hypothetical example (fictitious)",
        body: "Marina, an imaginary product designer in São Paulo, wants to contract with European studios through a UK Ltd while living in Brazil. Before incorporating, Marina asks a Brazilian tax adviser about company or permanent-establishment risk from decisions made in São Paulo, whether any CPF-only path, Brazilian Ltda, foreign-entity CNPJ or municipal licence fits the local facts, and how Brazilian FX rules treat inbound client payments — then chooses between a UK Ltd, a Brazilian company or another path. Marina is not a client, and this sketch is not a promised Brazilian result.",
      },
      {
        title: "Talk to us before you pay",
        body: "Tell us the Brazilian city, the activity, whether clients are in Brazil or abroad, and how you expect to be paid. We will explain the UK steps and where a Brazilian adviser still has to answer. See the [current packages](/packages). WhatsApp: +44 7418 316616 — [Contact Eteform](https://wa.me/447418316616)",
      },
    ],
    faqsAr: [
      {
        id: "brazil-copy-faq-1",
        question: "إذا أدير شركتي البريطانية من ساو باولو، هل تُفرَض عليها ضريبة في البرازيل؟",
        answer: "قد يحدث ذلك بحسب الوقائع—مكان اتخاذ القرارات، وما يُنفَّذ في البرازيل، وكيف تنطبق القواعد الضريبية البرازيلية عليك وعلى الشركة. وإقامة المدير في البرازيل لا تجعل تلقائياً كل شركة بريطانية خاضعة للضريبة البرازيلية. احصل على استشارة ضريبية برازيلية مستقلة قبل التأسيس.",
      },
      {
        id: "brazil-copy-faq-2",
        question: "هل تمنحني UK Ltd رقم CNPJ أو تغني عن شركة برازيلية؟",
        answer: "لا. CNPJ معرّف كيان قانوني برازيلي بقواعد تسجيل خاصة، والشركة البرازيلية تُنشأ عبر قنوات التسجيل البرازيلية مثل Redesim / Junta Comercial، وUK Ltd ليست أياً منهما.",
      },
      {
        id: "brazil-copy-faq-3",
        question: "هل يكفي CPF لفحوصات الهوية لدى Companies House؟",
        answer: "لا. استخدم الاسم بالحروف اللاتينية في الجواز وأدلة الجواز. CPF رقم ضريبي فردي برازيلي؛ ليس بديلاً عن الجواز وليس إلزامياً لفحوصات التأسيس البريطانية.",
      },
      {
        id: "brazil-copy-faq-4",
        question: "هل يجب تسجيل شركتي البريطانية ككيان أجنبي بـ CNPJ برازيلي؟",
        answer: "فقط إذا دخلت وقائعك البرازيلية ضمن الحالات التي تصفها Receita Federal، وحيث يلزم Banco Central—مثل حيازة أصول برازيلية معيّنة أو عمليات استثمار أو تمويل مدرجة. وتأسيس UK Ltd لعمل خارجي لا يحسم الجواب وحده—راجع مستشاراً برازيلياً حول وقائعك.",
      },
      {
        id: "brazil-copy-faq-5",
        question: "هل تحتاج وثيقة بين البرازيل وبريطانيا تصديقاً قنصلياً؟",
        answer: "للأوراق العامة المشمولة يكفي أبوستيل من السلطة المختصة بدل التصديق القنصلي. أبوستيل البرازيل عبر شبكة cartórios الخاضعة لإشراف CNJ، والأوراق البريطانية عبر FCDO. أكّد مع الجهة المستلِمة قبل الطلب.",
      },
      {
        id: "brazil-copy-faq-6",
        question: "هل توافق WorldFirst مضمونة مع الباقة؟",
        answer: "لا. حيث تكون WorldFirst ضمن باقتك نساعد في الطلب، والجهة المقدِّمة تقرر الأهلية والخدمات. راجع الباقات الحالية لمعرفة ما هو مشمول.",
      },
    ],
    faqsEn: [
      {
        id: "brazil-copy-faq-1",
        question: "If I manage my UK Ltd from São Paulo, is it taxed in Brazil?",
        answer: "It might be, depending on the facts — where decisions are taken, what activity happens in Brazil and how Brazilian tax rules apply to you and the company. A director living in Brazil does not automatically make every UK company a Brazilian taxpayer. Get independent Brazilian tax advice before you incorporate.",
      },
      {
        id: "brazil-copy-faq-2",
        question: "Does a UK Ltd give me a CNPJ or replace a Brazilian company?",
        answer: "No. A CNPJ is a Brazilian legal-entity identifier with its own enrolment rules. A Brazilian company is formed through Brazilian registration channels such as Redesim / Junta Comercial. A UK Ltd is neither.",
      },
      {
        id: "brazil-copy-faq-3",
        question: "Is my CPF enough for Companies House identity checks?",
        answer: "No. Use the Latin-script passport name and passport evidence. A CPF is a Brazilian individual taxpayer number; it is not a passport substitute and is not compulsory for UK formation checks.",
      },
      {
        id: "brazil-copy-faq-4",
        question: "Do I need to register my UK company as a foreign entity with a Brazilian CNPJ?",
        answer: "Only if your Brazilian facts fall within the situations Receita Federal and, where relevant, Banco Central describe — for example holding certain Brazilian assets or carrying out listed investment or financing operations. Forming a UK Ltd for overseas work does not by itself answer it — get Brazilian advice on your facts.",
      },
      {
        id: "brazil-copy-faq-5",
        question: "Do documents between Brazil and the UK still need consular legalisation?",
        answer: "For covered public documents, an apostille from the competent authority replaces consular legalisation. Brazilian apostilles are issued through the CNJ-supervised cartório network; UK documents use the FCDO service. Confirm with the recipient before you order.",
      },
      {
        id: "brazil-copy-faq-6",
        question: "Does WorldFirst approval come with the package?",
        answer: "No. Where WorldFirst is in your package, we help with the application. The provider decides eligibility and available services. Check the current packages for what is included.",
      },
    ],
  },

  mexico: {
    h1Ar: "شركة UK Ltd من المكسيك: النشاط الاقتصادي المحلي مسار منفصل",
    h1En: "Forming a UK company from Mexico: local economic activity is a separate track",
    metaAr: "تفكّر في تأسيس UK Ltd وأنت في المكسيك؟ تعرّف على الفرق بين RFC وe.firma والهوية، وواجبات SIEM وRNIE المحلية، وأبوستيل اتحادي مقابل ولائي، والمساعدة في طلب الحساب.",
    metaEn: "Forming a UK Ltd while living in Mexico? Understand RFC and e.firma versus identity, SIEM and RNIE local duties, federal versus state apostilles and account-application help.",
    leadAr: "قد يفكر مطوّر برمجيات في مكسيكو سيتي يفوتر لعملاء أمريكيين، وبائع تجارة إلكترونية في غوادالاخارا لديه عملاء مكسيكيون، ومستشار في مونتيري يعمل فقط لجهات خارجية، في تأسيس شركة بريطانية خاصة محدودة. فاتورة من مكسيكو سيتي، وبيع لعملاء مكسيكيين من غوادالاخارا، وعقد خارجي من مونتيري ليست ملفاً واحداً. الشهادة البريطانية قد توقّع وتفوتر، لكنها لا تُنشئ قيداً في [RFC](https://www.sat.gob.mx/portal/public/tramites/inscripcion-y-aviso-al-rfc)، ولا تغني عن تسجيل المنشآت في [SIEM](https://siem.economia.gob.mx/) حين يقتضي قانون الغرف المكسيكي ذلك، ولا تُكمّل إيداعات [RNIE](https://rnie.economia.gob.mx/RNIE/faces/obligaciones.xhtml) للاستثمار الأجنبي، ولا تحسم وحدها أين تخضع الشركة للضريبة إذا اتُّخذت القرارات أو نُفِّذ العمل من المكسيك. تسأل Eteform عن المدينة المكسيكية، وأين تُتخذ القرارات، ومن العملاء، وكيف تتحرك الأموال. انظر [الباقات الحالية](/packages) و[التحقق من الهوية](/identity-verification) قبل الدفع. هذه معلومات عامة وليست رأياً ضريبياً مكسيكياً شخصياً.",
    leadEn: "A Mexico City software contractor billing US clients, a Guadalajara ecommerce seller with Mexican customers, and a Monterrey consultant working only for overseas businesses may all consider a UK private limited company. A Mexico City invoice, a Guadalajara sale to Mexican customers and a Monterrey overseas retainer are not the same file. The UK certificate can sign and bill. It does not answer the Mexican tax or investment question by itself. It does not create an [RFC](https://www.sat.gob.mx/portal/public/tramites/inscripcion-y-aviso-al-rfc) inscription, does not replace [SIEM](https://siem.economia.gob.mx/) establishment registration where Mexican chamber law requires it, does not complete [RNIE](https://rnie.economia.gob.mx/RNIE/faces/obligaciones.xhtml) foreign-investment filings, and does not by itself settle where the company is taxed when decisions or work take place in Mexico. Eteform asks which Mexican city you live in, where decisions are made, who the clients are and how the money moves. See the [current packages](/packages) and [identity verification](/identity-verification) before you pay. This is general information, not a personal Mexican tax opinion.",
    sectionsAr: [
      {
        title: "RFC وe.firma أدوات ضريبية مكسيكية—وليسا إثبات هوية بريطانياً",
        body: "[Registro Federal de Contribuyentes (RFC)](https://www.sat.gob.mx/portal/public/tramites/inscripcion-y-aviso-al-rfc) هو سجل دافعي الضرائب الاتحادي لدى SAT. أما [e.firma](https://www.gob.mx/sat/acciones-y-programas/como-obtener-tu-e-firma) (التوقيع الإلكتروني المتقدم) فتوقيع رقمي تصدره SAT للإجراءات الضريبية وكثير من المعاملات الحكومية؛ ويتطلب الحصول عليه عادة موعداً لدى SAT مع هوية رسمية وCURP حيث ينطبق ومستندات ذات صلة. وكلاهما قوي للامتثال المكسيكي. وليس أي منهما بديلاً عن جواز السفر لدى Companies House، ولا يُطلب أي منهما لتأسيس الشركة البريطانية أو فحوصات هوية ACSP. اكتب اسمك كما في صفحة البيانات بالحروف اللاتينية في جوازك الصادر، وقارنه بالمنطقة المقروءة آلياً، وأخبرنا مبكراً بأي اختلاف مع بطاقة INE أو مستخرج CURP أو كشف حساب مكسيكي. ولا تعدّل صورة مستند لتتطابق الأسماء.",
      },
      {
        title: "شركة مكسيكية، أو واجبات استثمار أجنبي، أو UK Ltd؟",
        body: "تُنشأ sociedad مكسيكية (مثل S.A. de C.V. أو S. de R.L.) بموجب قانون الشركات المكسيكي بعقود تأسيس وعناوين وإيداعات مكسيكية. أما UK Ltd فشركة بريطانية في سجل Companies House. وإنشاء إحداهما لا يُنشئ الأخرى. وإذا كنت ستزاول نشاطاً اقتصادياً محلياً في المكسيك، فقد تنطبق مسارات مكسيكية منفصلة. فـ[Sistema de Información Empresarial Mexicano (SIEM)](https://siem.economia.gob.mx/)، ضمن إطار Secretaría de Economía وقانون غرف الأعمال واتحاداتها، هو قناة تسجيل المنشآت لدى الغرف المصرَّح لها—خطوة نشاط اقتصادي محلي، لا خطوة تأسيس بريطانية. وبشكل منفصل، يفرض [Registro Nacional de Inversiones Extranjeras (RNIE)](https://rnie.economia.gob.mx/RNIE/faces/obligaciones.xhtml)—بموجب قانون الاستثمار الأجنبي ولائحته—القيد في حالات محدَّدة: الأشخاص الطبيعيون أو المعنويون الأجانب (والمكسيكيون الذين يحملون جنسية أخرى ومقيمون خارج المكسيك) الذين يزاولون عادة أعمال تجارة في المكسيك؛ والشركات المكسيكية التي يدخلها استثمار أجنبي أو محايد في رأس المال؛ وبعض صناديق الائتمان على الأسهم أو الحصص أو العقارات أو الاستثمار المحايد التي تنشئ حقوقاً للاستثمار الأجنبي. ويصف RNIE أيضاً إشعارات لاحقة وتقارير اقتصادية سنوية عند تجاوز عتبات تحدِّدها اللجنة الوطنية للاستثمار الأجنبي. فتأسيس UK Ltd لعقود خارجية لا يعني بذاته أن كل مؤسس مقيم في المكسيك ملزم بـ RNIE أو SIEM—راجع مستشاراً مكسيكياً حول عملياتك المحلية الفعلية. أما التراخيص البلدية والقطاعية فتختلف حسب المكان والنشاط وهي خارج هذه الباقة البريطانية.",
      },
      {
        title: "الإقامة الضريبية والمعاهدة البريطانية–المكسيكية—منفصلتان عن الشهادة",
        body: "يعتمد خضوع الشركة أو المؤسس للضريبة في المكسيك على القواعد الضريبية المكسيكية والوقائع—مكان الإدارة ومصدر الدخل والإقامة الشخصية—لا على مجرد إصدار الفواتير من UK Ltd. وإقامة المدير في المكسيك لا تجعل تلقائياً كل شركة بريطانية مقيمة ضريبياً هناك. وإقامة المؤسس الشخصية منفصلة عن وضع الشركة. وتتضمن [مجموعة معاهدات الضرائب بين بريطانيا والمكسيك](https://www.gov.uk/government/publications/mexico-tax-treaties) اتفاقية الازدواج الضريبي لعام 1994 المعدَّلة ببروتوكول 2011 (سارية) ونصاً مركَّباً ذا صلة بـ MLI؛ وهذه الصفحة لا تحسم نتيجتك المعاهدية. راجع الوقائع مع مستشار ضريبي مكسيكي مستقل قبل التأسيس.",
      },
      {
        title: "المديرون والمكتب المسجَّل البريطاني وحق العمل",
        body: "يجوز أن يعيش المدير في مكسيكو سيتي أو غوادالاخارا. [الإرشادات البريطانية](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries) لا تطلب سكناً في بريطانيا. وتبقى الشركة بحاجة إلى [مكتب مسجَّل بريطاني](https://www.gov.uk/limited-company-formation/company-address) فعلي. والإقامة في المكسيك ليست شرطاً لدى Companies House. فالشركة البريطانية لا تمنح إقامة مكسيكية ولا حق عمل، كما لا يمنح منصب المدير تأشيرة بريطانية.",
      },
      {
        title: "الأبوستيل: SEGOB الاتحادية، وسلطات الولايات، وFCDO البريطانية",
        body: "بريطانيا والمكسيك طرفان في [اتفاقية الأبوستيل](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41) (سارية للمكسيك منذ 14 آب/أغسطس 1995). وتُصدَّق الأوراق البريطانية العامة عبر [خدمة التصديق لدى FCDO](https://www.gov.uk/get-document-legalised)—كما توضّح أيضاً [القسم القنصلي المكسيكي في لندن](https://consulmex.sre.gob.mx/reinounido/index.php/es/contenido/140) عند الحديث عن الأوراق البريطانية. أما الأوراق العامة المكسيكية، فيعيّن [إشعار HCCH للمادة 6](https://www.hcch.net/en/states/authorities/details3/?aid=333) وحدة Secretaría de Gobernación (SEGOB) للأوراق الاتحادية، وسلطات مختصة منفصلة في كل ولاية (ومكسيكو سيتي) للأوراق الولائية. وتشرح صفحات SRE القنصلية الاتفاقية وتوجِّه المتقدِّمين إلى تلك الجهات المصدِرة؛ وليست SRE بذاتها مكتب الأبوستيل العام للأوراق العامة المكسيكية. أرسل المستند إلى السلطة الاتحادية أو الولائية الصحيحة بحسب جهة إصداره. وهذا الأبوستيل يخص التوقيع أو الختم على الورقة المكسيكية أو البريطانية. وهو لا يثبت المضمون، وكثير من الإيداعات لا تحتاجه.",
      },
      {
        title: "التحقق من الهوية لدى Companies House",
        body: "يجب على المديرين وأصحاب السيطرة الجوهرية إتمام [تحقق الهوية لدى Companies House](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house). اربط الهوية المتحقَّق منها بكل دور ذي صلة؛ فتحقق المدير لا يغني عن ربط منفصل لدور PSC حيث ينطبق. ومجرد المساهمة لا يجعل الشخص صاحب سيطرة. ومن المكسيك يمكن لـ Eteform إجراء فحص ACSP لأي جنسية، ومنها جواز بلا شريحة. وتبقى المستندات خاضعة للفحص، والموافقة غير مضمونة. وRFC أو e.firma ليسا بديلاً عن جواز السفر. راجع [خدمة التحقق من الهوية](/identity-verification).",
      },
      {
        title: "الحسابات البنكية: مساعدة في الطلب لا ضمان للموافقة",
        body: "إذا شملت باقتك WorldFirst فالمساعدة هي إعداد ذلك الطلب وإرساله. وتقرر WorldFirst الأهلية والعملات والمسارات، وقد تطلب أوراقاً إضافية أو ترفض. والإقامة في المكسيك ليست وعداً بحساب. وتبيّن [الباقات الحالية](/packages) ما هو مشمول.",
      },
      {
        title: "مثال افتراضي (وهمي)",
        body: "لويس، مصمم تجربة مستخدم متخيَّل في غوادالاخارا، يريد فوترة وكالات أوروبية عبر UK Ltd وهو مقيم في خاليسكو. قبل التأسيس يسأل محاسباً مكسيكياً عن مخاطر إقامة الشركة أو المنشأة الدائمة من قرارات تُتَّخذ في غوادالاخارا، وما إذا كانت الوقائع المحلية تتطلب RFC فقط أو شركة مكسيكية أو تسجيل منشأة في SIEM أو قيداً في RNIE، وكيف تُعالَج فواتير العملاء المكسيكيين مقابل الخارجيين—ثم يختار بين UK Ltd أو sociedad مكسيكية أو مسار آخر. لويس ليس عميلاً، وهذا الرسم ليس نتيجة مكسيكية موعودة.",
      },
      {
        title: "تواصل معنا قبل الدفع",
        body: "أخبرنا بالمدينة المكسيكية والنشاط، وهل العملاء في المكسيك أو خارجها، وكيف تتوقع القبض. نوضح الخطوات البريطانية وأين يبقى الجواب لمستشار مكسيكي. راجع [الباقات الحالية](/packages). واتساب: +44 7418 316616 — [تواصل مع Eteform](https://wa.me/447418316616)",
      },
    ],
    sectionsEn: [
      {
        title: "RFC and e.firma are Mexican tax tools — not UK identity proof",
        body: "The [Registro Federal de Contribuyentes (RFC)](https://www.sat.gob.mx/portal/public/tramites/inscripcion-y-aviso-al-rfc) is Mexico’s federal taxpayer register administered by SAT. The [e.firma](https://www.gob.mx/sat/acciones-y-programas/como-obtener-tu-e-firma) (firma electrónica avanzada) is the digital signature SAT issues for tax and many government procedures; obtaining it typically requires a SAT appointment with official ID, CURP where applicable, and related materials. Both are powerful for Mexican compliance. Neither is a passport substitute for Companies House, and neither is required for UK company formation or ACSP identity checks. Enter your name exactly as on the Latin-script data page of your issued passport. Compare it with the machine-readable zone. Flag differences with INE credential, CURP extract or Mexican bank statements early; never edit a document image to force a match.",
      },
      {
        title: "Mexican company, foreign investment duties, or UK Ltd?",
        body: "A Mexican sociedad (for example an S.A. de C.V. or S. de R.L.) is formed under Mexican corporate law with Mexican articles, addresses and filings. A UK Ltd is a British company on the Companies House register. Creating one does not create the other. If you will carry on local economic activity in Mexico, separate Mexican tracks may apply. The [Sistema de Información Empresarial Mexicano (SIEM)](https://siem.economia.gob.mx/), operated under the Secretaría de Economía framework and the Law of Business Chambers and their Confederations, is the channel for registering establishments with authorised chambers — a local economic-activity step, not a UK formation step. Separately, the [Registro Nacional de Inversiones Extranjeras (RNIE)](https://rnie.economia.gob.mx/RNIE/faces/obligaciones.xhtml) — under the Foreign Investment Law and its Regulations — requires inscription in defined cases: foreign individuals or entities (and Mexicans with another nationality who are domiciled abroad) that habitually carry out acts of commerce in Mexico; Mexican companies that receive foreign or neutral investment in their capital; and certain trusts over shares, real estate or neutral investment that create rights for foreign investment. RNIE also describes follow-on notices and annual economic reports when thresholds set by the National Foreign Investment Commission apply. Forming a UK Ltd for overseas contracts does not, by itself, mean every Mexico-resident founder must complete RNIE or SIEM — ask a Mexican adviser about your actual local operations. Municipal licences and industry permits likewise vary by place and activity and are outside this UK package.",
      },
      {
        title: "Tax residence and the UK–Mexico treaty — separate from the certificate",
        body: "Whether a company or founder is taxed in Mexico depends on Mexican tax rules and the facts — place of management, source of income and personal residence — not on invoices merely issuing from a UK Ltd. Living in Mexico as a director does not automatically make every UK company a Mexican-resident taxpayer. Personal tax residence is separate from the company’s position. The [UK–Mexico tax treaty collection](https://www.gov.uk/government/publications/mexico-tax-treaties) includes the 1994 Double Taxation Convention as amended by the 2011 Protocol (in force) and related MLI synthesised text; this page does not decide your treaty outcome. Review the facts with an independent Mexican tax adviser before you incorporate.",
      },
      {
        title: "Directors, UK registered office and work rights",
        body: "A director may live in Mexico City or Guadalajara. [UK guidance](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries) does not require a UK home. The company still needs a real [UK registered office](https://www.gov.uk/limited-company-formation/company-address). Living in Mexico is not a Companies House condition. A UK company creates neither Mexican residence nor a right to work, and a directorship grants no UK visa.",
      },
      {
        title: "Apostilles: federal SEGOB, state authorities, and UK FCDO",
        body: "The UK and Mexico are both parties to the [Apostille Convention](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41) (in force for Mexico since 14 August 1995). UK public documents go through the [FCDO legalisation service](https://www.gov.uk/get-document-legalised) — as the [Mexican Consular Section in London](https://consulmex.sre.gob.mx/reinounido/index.php/es/contenido/140) also explains when describing British documents. For Mexican public documents, [HCCH Art. 6 notice](https://www.hcch.net/en/states/authorities/details3/?aid=333) designates the Secretaría de Gobernación (SEGOB) unit for federal documents, and separate competent authorities in each state (and Mexico City) for state documents. SRE consular pages explain the Convention and point applicants to those issuers; they are not themselves the general apostille office for Mexican public documents. Send the document to the correct federal or state authority for its issuer. The apostille speaks only to the signature or the seal on that Mexican or UK paper. It does not prove the contents, and many filings never need one.",
      },
      {
        title: "Identity verification for Companies House",
        body: "Directors and people with significant control must complete [Companies House identity verification](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house). Link the verified identity to each relevant role; verifying as a director does not replace a separate PSC linkage where that role applies. Shareholding alone does not make someone a PSC. From Mexico, Eteform can run the ACSP check for any nationality, including a passport with no chip. The documents still have to pass, and approval is not guaranteed. An RFC or e.firma is not a passport substitute. See our [identity verification service](/identity-verification).",
      },
      {
        title: "Banking: help with the application, not a guarantee",
        body: "If your package includes WorldFirst, the help is preparing and sending that application. WorldFirst decides eligibility, currencies and routes, and it may ask for more papers or refuse. Living in Mexico is not an account promise. The [current packages](/packages) show what is included.",
      },
      {
        title: "Hypothetical example (fictitious)",
        body: "Luis, an imaginary UX contractor in Guadalajara, wants to bill European agencies through a UK Ltd while living in Jalisco. Before incorporating, Luis asks a Mexican accountant about corporate or permanent-establishment risk from decisions made in Guadalajara, whether any RFC-only path, Mexican company, SIEM establishment registration or RNIE inscription fits the local facts, and how Mexican versus overseas invoices should be treated — then chooses between a UK Ltd, a Mexican sociedad or another path. Luis is not a client, and this sketch is not a promised Mexican result.",
      },
      {
        title: "Talk to us before you pay",
        body: "Tell us the Mexican city, the activity, whether clients are in Mexico or abroad, and how you expect to be paid. We will explain the UK steps and where a Mexican adviser still has to answer. See the [current packages](/packages). WhatsApp: +44 7418 316616 — [Contact Eteform](https://wa.me/447418316616)",
      },
    ],
    faqsAr: [
      {
        id: "mexico-copy-faq-1",
        question: "إذا أدير شركتي البريطانية من مكسيكو سيتي، هل تُفرَض عليها ضريبة في المكسيك؟",
        answer: "قد يحدث ذلك بحسب الوقائع. ينظر النظام الضريبي المكسيكي إلى الإقامة والمصدر ومفاهيم المنشأة الدائمة وفق نمط النشاط الفعلي. وإقامة المؤسس في المكسيك لا تجعل تلقائياً كل شركة بريطانية مقيمة ضريبياً هناك. احصل على استشارة ضريبية مكسيكية مستقلة قبل التأسيس.",
      },
      {
        id: "mexico-copy-faq-2",
        question: "هل تمنحني UK Ltd رقم RFC أو تغني عن شركة مكسيكية؟",
        answer: "لا. RFC قيد دافع ضرائب مكسيكي لدى SAT، والشركة المكسيكية تُنشأ بموجب قانون الشركات المكسيكي، وUK Ltd ليست أياً منهما.",
      },
      {
        id: "mexico-copy-faq-3",
        question: "هل أحتاج e.firma لـ Companies House؟",
        answer: "لا. e.firma التوقيع الإلكتروني المتقدم لدى SAT للإجراءات المكسيكية. وتستخدم فحوصات التأسيس البريطانية وACSP أدلة الجواز—ولا نعدّ RFC أو e.firma إلزاميين لتلك الخطوات البريطانية.",
      },
      {
        id: "mexico-copy-faq-4",
        question: "إذا أسّست UK Ltd، هل ما زلت أحتاج SIEM أو RNIE؟",
        answer: "ربما، إذا كنت ستزاول تجارة محلية أو تدخل استثماراً أجنبياً في مركبة مكسيكية بموجب القواعد التي تديرها تلك السجلات. وتأسيس UK Ltd لعمل خارجي لا يحسم الجواب وحده—راجع مستشاراً مكسيكياً حول وقائعك.",
      },
      {
        id: "mexico-copy-faq-5",
        question: "هل تحتاج الأوراق المكسيكية لبريطانيا تصديقاً سفارة؟",
        answer: "للأوراق العامة المشمولة يكفي أبوستيل من السلطة المكسيكية المختصة الصحيحة (SEGOB للأوراق الاتحادية؛ السلطة الولائية المعيَّنة للأوراق الولائية) بدل التصديق القنصلي. والأوراق البريطانية عبر FCDO. أكّد الجهة المستلِمة وجهة الإصدار أولاً.",
      },
      {
        id: "mexico-copy-faq-6",
        question: "هل تضمن الباقة حساب WorldFirst؟",
        answer: "لا. حيث تكون WorldFirst ضمن باقتك نساعد في الطلب، والجهة المقدِّمة تقرر الأهلية والخدمات. راجع الباقات الحالية لمعرفة ما هو مشمول.",
      },
    ],
    faqsEn: [
      {
        id: "mexico-copy-faq-1",
        question: "If I run my UK Ltd from Mexico City, is the company taxed in Mexico?",
        answer: "It might be, depending on the facts. Mexican tax looks at residence, source and permanent-establishment concepts on the actual pattern of activity. A founder living in Mexico does not automatically make every UK company a Mexican-resident taxpayer. Get independent Mexican tax advice before you incorporate.",
      },
      {
        id: "mexico-copy-faq-2",
        question: "Does a UK Ltd give me an RFC or replace a Mexican company?",
        answer: "No. An RFC is a Mexican taxpayer registration with SAT. A Mexican company is formed under Mexican corporate law. A UK Ltd is neither.",
      },
      {
        id: "mexico-copy-faq-3",
        question: "Do I need e.firma for Companies House?",
        answer: "No. e.firma is SAT’s advanced electronic signature for Mexican procedures. UK formation and ACSP checks use passport evidence — we do not treat RFC or e.firma as compulsory for those UK steps.",
      },
      {
        id: "mexico-copy-faq-4",
        question: "If I form a UK Ltd, do I still need SIEM or RNIE?",
        answer: "Possibly, if you will carry on local commerce or bring foreign investment into a Mexican vehicle under the rules those registries administer. Forming a UK Ltd for overseas work does not by itself answer it — ask a Mexican adviser about your facts.",
      },
      {
        id: "mexico-copy-faq-5",
        question: "Do Mexican documents for the UK still need embassy legalisation?",
        answer: "For covered public documents, an apostille from the correct Mexican competent authority (SEGOB for federal documents; the designated state authority for state documents) replaces consular legalisation. UK documents use the FCDO service. Confirm the recipient and issuer first.",
      },
      {
        id: "mexico-copy-faq-6",
        question: "Does the package guarantee a WorldFirst account?",
        answer: "No. Where WorldFirst is in your package, we help with the application. The provider decides eligibility and available services. Check the current packages for what is included.",
      },
    ],
  },

  "south-africa": {
    h1Ar: "شركة UK Ltd من جنوب أفريقيا: ابدأ من مكان اتخاذ القرارات",
    h1En: "Forming a UK company from South Africa: start from where decisions are made",
    metaAr: "تفكّر في تأسيس UK Ltd وأنت في جنوب أفريقيا؟ تعرّف على شركات CIPC مقابل الشركة الخارجية، ومكان الإدارة الفعلية لدى SARS، وضريبة القيمة المضافة، ورقابة SARB FinSurv، وأبوستيل DIRCO أو المحكمة العليا، والمساعدة في طلب الحساب.",
    metaEn: "Forming a UK Ltd while living in South Africa? Understand CIPC companies versus external companies, SARS place of effective management, VAT questions, SARB FinSurv, DIRCO or High Court apostilles and account-application help.",
    leadAr: "قد يفكر متعاقد برمجيات في كيب تاون يفوتر لعملاء أوروبيين، وبائع تجارة إلكترونية في جوهانسبرغ يخدم عملاء داخل جنوب أفريقيا، ومستشار في ديربان يعمل لعملاء خارجيين فقط، في تأسيس شركة بريطانية خاصة محدودة. فاتورة من كيب تاون إلى أوروبا، وبيع محلي من جوهانسبرغ، وعقد خارجي من ديربان ليست ملفاً واحداً. الشهادة البريطانية قد توقّع وتفوتر، لكنها لا تُنشئ شركة جنوب أفريقية لدى [CIPC](https://www.cipc.co.za/)، ولا تُكمل تلقائياً [تسجيل الشركة الخارجية](https://www.cipc.co.za/?page_id=2185) حيث يقتضي قانون الشركات ذلك، ولا تحسم وحدها أين تخضع الشركة للضريبة إذا اتُّخذت قرارات الإدارة الجوهرية من جنوب أفريقيا. تسأل Eteform عن المدينة في جنوب أفريقيا، وأين تُتخذ القرارات الجوهرية، ومن العملاء، وكيف تتحرك الأموال. انظر [الباقات الحالية](/packages) و[التحقق من الهوية](/identity-verification) قبل الدفع. هذه معلومات عامة وليست رأياً ضريبياً جنوب أفريقي شخصياً.",
    leadEn: "A Cape Town contractor billing Europe, a Johannesburg seller with local customers, and a Durban consultant serving only overseas clients may all consider a UK private limited company. A Cape Town invoice to Europe, a Johannesburg sale to local customers and a Durban overseas retainer are not the same file. The UK certificate can sign and bill. It does not answer the South African registration or tax question by itself. It does not create a [CIPC](https://www.cipc.co.za/) South African company, does not automatically complete [external-company registration](https://www.cipc.co.za/?page_id=2185) where company law requires it, and does not settle where the company is taxed when key management decisions are taken in South Africa. Eteform asks which South African city you live in, where the key decisions would be made, who the clients are and how the money moves. See the [current packages](/packages) and [identity verification](/identity-verification) before you pay. This is general information, not a personal South African tax opinion.",
    sectionsAr: [
      {
        title: "شركة CIPC أم شركة خارجية أم بريطانية؟",
        body: "تسجّل لجنة الشركات والملكية الفكرية الشركات المحلية بموجب قانون الشركات رقم 71 لسنة 2008. ولا تُكمل الشهادة البريطانية ذلك التأسيس. والشركة المؤسَّسة خارج جنوب أفريقيا شركة أجنبية. وبموجب [المادة 23 من قانون الشركات رقم 71 لسنة 2008 (بصيغته المعدَّلة)](https://lawlibrary.org.za/akn/za/act/2008/71/eng@2026-05-22)، يجب على الشركة الخارجية التسجيل لدى CIPC خلال 20 يوم عمل من بدء مزاولة الأعمال في الجمهورية. وهذا التسجيل يقيّد الشركة الأجنبية في السجل الجنوب أفريقي؛ وليس تأسيس شركة فرعية جنوب أفريقية جديدة. وتعتبر المادة 23(2) الشركة الأجنبية مزاوِلة للأعمال إذا كانت طرفاً في عقود عمل داخل الجمهورية، أو—مع مراعاة المادة 23(2A)—إذا كان مسار سلوك على مدى ستة أشهر على الأقل يظهر لشخص عاقل نية الاستمرار في مزاولة الأعمال هناك. وتسرد المادة 23(2A) أنشطة لا تكفي وحدها (مثل اجتماعات داخلية، أو حساب مصرفي، أو مصلحة في ممتلكات). وتصف [صفحة الشركة الخارجية](https://www.cipc.co.za/?page_id=2185) وعملية CoR20.1 الإلكترونية مسار الإيداع. اسأل مستشار قانون شركات جنوب أفريقيا عن وقائعك. والتراخيص المحلية خارج هذه الباقة البريطانية. ويجب على الشركة الجنوب أفريقية—وعلى الشركة الخارجية المسجَّلة بموجب المادة 33—تقديم [عوائد سنوية](https://www.cipc.co.za/?p=22211) لدى CIPC؛ وتؤكد CIPC أيضاً إفصاحات الملكية المستفيدة للشركات والشركات المغلقة. وقد يؤدي عدم الامتثال إلى شطب بسبب العوائد السنوية ثم شطب نهائي. وهذه الالتزامات تنطبق على الكيانات التي تبقيها في سجل CIPC—لا على هذه الباقة البريطانية، ولا تلقائياً على UK Ltd لم تُسجَّل لدى CIPC.",
      },
      {
        title: "اسم الجواز وبطاقة Smart ID: أبقِهما منفصلين",
        body: "اكتب اسمك تماماً كما يظهر بالحروف اللاتينية في صفحة بيانات جوازك الصادر. وقارنه بالمنطقة المقروءة آلياً. وأخبرنا مبكراً بأي اختلاف مع [بطاقة Smart ID](https://www.gov.za/services/services-residents/citizenship/personal-identification/apply-for-identity-document) أو الهوية الخضراء ذات الرمز الشريطي أو كشف حساب؛ ولا تعدّل صورة مستند لتتطابق الأسماء. ووثيقة الهوية الجنوب أفريقية ورقم الهوية للاستخدام المدني والمصرفي داخل جنوب أفريقيا. وهما ليسا بديلاً عن جواز السفر لدى Companies House. عامل رقم الهوية كمعلومة حسّاسة. ولأغراض التأسيس البريطاني والتحقق عبر ACSP نعمل من الجواز—ولا نعتبر Smart ID إلزامياً لتلك الخطوات البريطانية.",
      },
      {
        title: "إقامة الشركة الضريبية والإقامة الشخصية—سؤالان منفصلان",
        body: "بموجب قانون ضريبة الدخل رقم 58 لسنة 1962، تُعد الشركة «مقيمة» ضريبياً في جنوب أفريقيا إذا أُسِّست أو شُكِّلت فيها، أو إذا كان مكان إدارتها الفعلية فيها—مع مراعاة أحكام المعاهدات. ويشرح [تفسير SARS رقم 6 (الإصدار 3)](https://www.sars.gov.za/wp-content/uploads/Legal/Notes/Legal-IntR-IN-06-Resident-Place-of-effective-management-Companies.pdf) مكان الإدارة الفعلية بأنه حيث تُتَّخذ جوهرياً قرارات الإدارة والتجارة الأساسية لأعمال الشركة ككل. وإقامة المؤسس في جنوب أفريقيا لا تجعل تلقائياً كل شركة بريطانية مقيمة جنوب أفريقيا، ولا تنشئ منشأة دائمة، ولا تحسم أسئلة الشركات الأجنبية المسيطر عليها. وقد يثير ازدواج الإقامة [مجموعة اتفاقيات الضرائب بين بريطانيا وجنوب أفريقيا](https://www.gov.uk/government/publications/south-africa-tax-treaties)؛ وهذه الصفحة لا تحسم نتيجتك. والإقامة الشخصية منفصلة—راجع الوقائع مع مستشار ضريبي جنوب أفريقي مستقل قبل التأسيس.",
      },
      {
        title: "ضريبة القيمة المضافة: المنشأة والخدمات الإلكترونية",
        body: "يعتمد انطباق ضريبة القيمة المضافة على قواعد المنشأة والتوريد—لا على مجرد إصدار الفواتير من UK Ltd. راجع [التسجيل لضريبة القيمة المضافة](https://www.sars.gov.za/types-of-tax/value-added-tax/register-for-vat/) لدى SARS وإرشاد مورّدي الخدمات الإلكترونية غير المقيمين. لا تفترض أن كل فاتورة عابرة للحدود خارج الضريبة، ولا تذكر نسبة أو حد تسجيل من الذاكرة—أكّد المواد الحالية مع مستشارك. وأي تسجيل لضريبة القيمة المضافة خارج هذه الباقة البريطانية.",
      },
      {
        title: "رقابة الصرف: الرقابة المالية لدى SARB",
        body: "تدير جنوب أفريقيا قواعد رقابة الصرف عبر [إدارة الرقابة المالية](https://www.resbank.co.za/en/home/what-we-do/financial-surveillance) في بنك الاحتياطي الجنوب أفريقي، التي تعيّن المتعاملين المصرح لهم (Authorised Dealers). والمدفوعات عبر الحدود والوثائق المرتبطة بها تمر عادة عبر مصرفك وفق قواعد FinSurv—لا عبر شهادة بريطانية. وUK Ltd لا تلغي امتثال رقابة الصرف للمقيمين أو للتدفقات ذات المصدر الجنوب أفريقي. أكّد المتطلبات الحالية مع المتعامل المصرح له ومستشارك؛ وهذه الباقة البريطانية لا تدير موافقات SARB.",
      },
      {
        title: "المديرون والمكتب المسجَّل البريطاني وحق العمل",
        body: "يجوز أن يعيش المدير في كيب تاون أو جوهانسبرغ. [الإرشادات البريطانية](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries) لا تطلب سكناً في بريطانيا. وتبقى الشركة بحاجة إلى [مكتب مسجَّل بريطاني](https://www.gov.uk/limited-company-formation/company-address) فعلي. والإقامة في جنوب أفريقيا ليست شرطاً لدى Companies House. فالشركة البريطانية لا تمنح إقامة دائمة جنوب أفريقية ولا حق عمل، كما لا يمنح منصب المدير تأشيرة بريطانية.",
      },
      {
        title: "الأبوستيل: جنوب أفريقيا وبريطانيا طرفان في الاتفاقية",
        body: "تظهر جنوب أفريقيا والمملكة المتحدة معاً في [جدول حالة اتفاقية الأبوستيل لدى HCCH](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41) (جنوب أفريقيا نافذة من 30 أبريل 1995؛ والمملكة المتحدة من 24 يناير 1965). فللأوراق العامة المشمولة يُستخدم أبوستيل حيث تنطبق الاتفاقية. أما الأوراق البريطانية فتُصدَّق عبر [خدمة التصديق لدى FCDO](https://www.gov.uk/get-document-legalised)—لا عبر أبوستيل جنوب أفريقي. أما الأوراق الجنوب أفريقية فيسرد [إشعار HCCH للمادة 6](https://www.hcch.net/en/states/authorities/details3/?aid=345) قضاة الصلح، ومسجّلي المحكمة العليا، ومن يعيّنهم المدير العام للعدل، والمدير العام للعلاقات الدولية والتعاون. وتتولى [قسم التصديق في DIRCO](https://dirco.gov.za/legalisation-services/) كثيراً من الوثائق العامة الأصلية للاستخدام خارج البلاد؛ وبعض الوثائق الموثَّقة تسلك مسار مسجّل المحكمة العليا، وتؤكد DIRCO أن أبوستيل المحكمة العليا لتلك الأنواع لا يُعاد تقديمه إلى DIRCO. أكّد الجهة المستلِمة والجهة المصدِرة أولاً. والتصديق يؤكد التوقيع أو الختم لا المضمون.",
      },
      {
        title: "التحقق من الهوية لدى Companies House",
        body: "[تطلب Companies House](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house) تحقق هوية المديرين وأصحاب السيطرة الجوهرية (PSC). اربط الهوية المتحقَّق منها بكل دور ذي صلة؛ فتحقق المدير لا يغني عن ربط منفصل لدور PSC حيث ينطبق. وليس كل مساهم تلقائياً صاحب سيطرة جوهرية. ويمكن لمقدّم خدمة شركات معتمد (ACSP) التحقق من أشخاص في أي بلد. وتدعم Eteform هذا المسار لجميع الجنسيات، بما في ذلك الجوازات بلا شريحة، رهناً بفحوصات المستندات—والموافقة غير مضمونة. وبطاقة Smart ID ليست بديلاً عن الجواز. راجع [خدمة التحقق من الهوية](/identity-verification).",
      },
      {
        title: "الحسابات البنكية: مساعدة في الطلب لا ضمان للموافقة",
        body: "إذا شملت باقتك WorldFirst فالمساعدة هي إعداد ذلك الطلب وإرساله. وتقرر WorldFirst الأهلية والعملات والمسارات، وقد تطلب أوراقاً إضافية أو ترفض. والإقامة في جنوب أفريقيا ليست وعداً بحساب. وتبيّن [الباقات الحالية](/packages) ما هو مشمول.",
      },
      {
        title: "مثال افتراضي (وهمي)",
        body: "ليراتو، مصممة منتجات متخيَّلة في كيب تاون، تريد فوترة استوديوهات أوروبية عبر UK Ltd وهي مقيمة في جنوب أفريقيا. قبل التأسيس تسأل مستشاراً ضريبياً جنوب أفريقيا عن مخاطر مكان الإدارة الفعلية من قرارات تُتَّخذ في كيب تاون، وما إذا كانت الوقائع تتطلب خطوة شركة لدى CIPC أو تسجيلاً كشركة خارجية، وكيف تعامل ضريبة القيمة المضافة وقواعد FinSurv العملاء المحليين مقابل الخارجيين—ثم تختار بين UK Ltd أو شركة CIPC أو مساراً آخر. ليراتو ليست عميلة، وهذا الرسم ليس نتيجة جنوب أفريقية موعودة.",
      },
      {
        title: "تواصل معنا قبل الدفع",
        body: "أخبرنا بالمدينة في جنوب أفريقيا والنشاط، وهل العملاء داخلها أو خارجها، وكيف تتوقع القبض. نوضح الخطوات البريطانية وأين يبقى الجواب لمستشار جنوب أفريقي. راجع [الباقات الحالية](/packages). واتساب: +44 7418 316616 — [تواصل مع Eteform](https://wa.me/447418316616)",
      },
    ],
    sectionsEn: [
      {
        title: "CIPC company, external company, or UK Ltd?",
        body: "The Companies and Intellectual Property Commission registers local companies under the Companies Act 71 of 2008. A UK certificate does not complete that incorporation. A company incorporated outside South Africa is a foreign company. Under [section 23 of the Companies Act 71 of 2008 (as amended)](https://lawlibrary.org.za/akn/za/act/2008/71/eng@2026-05-22), an external company must register with CIPC within 20 business days after it first begins to conduct business in the Republic. That filing records the foreign company on the South African register; it is not a new South African subsidiary. Section 23(2) treats a foreign company as conducting business if it is party to employment contracts in the Republic, or—subject to section 23(2A)—if a course of conduct over at least six months would reasonably show an intention to engage continually in business there. Section 23(2A) lists activities that are not, alone, enough (for example internal meetings, a bank account, or an interest in property). CIPC’s [external-company page](https://www.cipc.co.za/?page_id=2185) and CoR20.1 e-Services describe the online filing. Ask a South African company-law adviser about your facts. Local licences stay outside this UK package. A South African company—and a registered external company under section 33—must file [annual returns](https://www.cipc.co.za/?p=22211) with CIPC; CIPC also emphasises beneficial-ownership filings for companies and close corporations. Non-compliance can lead to annual-return deregistration and final deregistration. Those duties apply to entities you keep on the CIPC register—not to this UK package, and not automatically to a UK Ltd that never registers with CIPC.",
      },
      {
        title: "Passport names and Smart ID: keep them distinct",
        body: "Enter your name exactly as on the Latin-script data page of your issued passport, and compare it with the machine-readable zone. Flag differences with a [Smart ID card](https://www.gov.za/services/services-residents/citizenship/personal-identification/apply-for-identity-document), green bar-coded ID or bank statement early; never edit a document image to force a match. A South African identity document and ID number are for civic and banking use in South Africa—not passport substitutes for Companies House. Treat the ID number as sensitive. UK formation and ACSP checks use passport evidence; we do not treat a Smart ID as compulsory for those UK steps.",
      },
      {
        title: "Corporate tax residence and personal residence — separate questions",
        body: "Under the Income Tax Act 58 of 1962, a company is a South African tax “resident” if it is incorporated, established or formed in South Africa, or if its place of effective management is in South Africa—subject to tax-treaty deeming. [SARS Interpretation Note 6 (Issue 3)](https://www.sars.gov.za/wp-content/uploads/Legal/Notes/Legal-IntR-IN-06-Resident-Place-of-effective-management-Companies.pdf) treats place of effective management as where key management and commercial decisions for the business as a whole are in substance made. Living in South Africa as a founder does not automatically make every UK company South African-resident, create a permanent establishment, or settle CFC questions. Dual residence may engage the [UK–South Africa tax treaty collection](https://www.gov.uk/government/publications/south-africa-tax-treaties); this page does not decide your outcome. Personal residence is separate—review the facts with an independent South African tax adviser before you incorporate.",
      },
      {
        title: "VAT: enterprise and electronic services",
        body: "Whether South African VAT applies depends on enterprise and supply rules—not on invoices merely issuing from a UK Ltd. See SARS [Register for VAT](https://www.sars.gov.za/types-of-tax/value-added-tax/register-for-vat/) and its electronic-services guidance for non-residents. Do not assume every cross-border invoice is outside VAT, and do not quote rates or thresholds from memory—confirm current SARS materials with your adviser. Any VAT registration is outside this UK package.",
      },
      {
        title: "Exchange control: SARB Financial Surveillance",
        body: "South Africa administers exchange-control rules through the South African Reserve Bank’s [Financial Surveillance Department](https://www.resbank.co.za/en/home/what-we-do/financial-surveillance) and its Authorised Dealers. Cross-border payments typically run through your bank under FinSurv rules—not through a UK certificate. A UK Ltd does not remove exchange-control compliance for South African residents or South African-source flows. Confirm current requirements with your Authorised Dealer and adviser; this UK package does not administer SARB approvals.",
      },
      {
        title: "Directors, UK registered office and work rights",
        body: "A director may live in Cape Town or Johannesburg. [UK guidance](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries) does not require a UK home. The company still needs a real [UK registered office](https://www.gov.uk/limited-company-formation/company-address). Living in South Africa is not a Companies House condition. A UK company does not create South African permanent residence or a right to work, and a directorship grants no UK visa.",
      },
      {
        title: "Apostilles: South Africa and the UK are both Convention parties",
        body: "South Africa and the United Kingdom both appear on the [HCCH Apostille status table](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41) (South Africa in force 30 April 1995; the UK 24 January 1965). Covered public documents can use an apostille where the Convention applies. British documents go through the [FCDO legalisation service](https://www.gov.uk/get-document-legalised)—not a South African apostille. For South African documents, the [HCCH Art. 6 notice](https://www.hcch.net/en/states/authorities/details3/?aid=345) lists magistrates, High Court registrars, Justice Department designees, and the Director-General: International Relations and Cooperation. [DIRCO Legalisation](https://dirco.gov.za/legalisation-services/) handles many original public documents for use abroad; certain notarised documents use the High Court registrar route, and DIRCO states those High Court apostilles must not be re-submitted to DIRCO. Confirm the recipient and issuer first. Authentication confirms a signature or seal, not the content.",
      },
      {
        title: "Identity verification for Companies House",
        body: "[Companies House requires](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house) directors and people with significant control (PSCs) to verify their identity. Link the verified identity to each relevant role; a director verification does not replace a separate PSC linkage where that role applies. Not every shareholder is automatically a PSC. An authorised corporate service provider (ACSP) can verify people in any country. Eteform supports that route for all nationalities, including passports without a chip, subject to document checks—approval is not guaranteed. A Smart ID is not a passport substitute. See our [identity verification service](/identity-verification).",
      },
      {
        title: "Banking: help with the application, not a guarantee",
        body: "If your package includes WorldFirst, the help is preparing and sending that application. WorldFirst decides eligibility, currencies and routes, and it may ask for more papers or refuse. Living in South Africa is not an account promise. The [current packages](/packages) show what is included.",
      },
      {
        title: "Hypothetical example (fictitious)",
        body: "Lerato, an imaginary Cape Town designer, wants to bill European studios through a UK Ltd while living in South Africa. Before incorporating, Lerato asks a South African tax adviser about place-of-effective-management risk from Cape Town decisions, whether any CIPC company or external-company step fits the facts, and how VAT and FinSurv treat local versus overseas clients—then chooses between a UK Ltd, a CIPC company or another path. Lerato is not a client, and this sketch is not a promised South African result.",
      },
      {
        title: "Talk to us before you pay",
        body: "Tell us the South African city, the activity, whether clients are in South Africa or abroad, and how you expect to be paid. We will explain the UK steps and where a South African adviser still has to answer. See the [current packages](/packages). WhatsApp: +44 7418 316616 — [Contact Eteform](https://wa.me/447418316616)",
      },
    ],
    faqsAr: [
      {
        id: "south-africa-copy-faq-1",
        question: "إذا أدير شركتي البريطانية من جوهانسبرغ، هل تُفرَض عليها ضريبة في جنوب أفريقيا؟",
        answer: "قد يحدث ذلك بحسب الوقائع. تنظر SARS إلى مكان الإدارة الفعلية للشركات الأجنبية التأسيس. وإقامة المؤسس في جنوب أفريقيا لا تجعل تلقائياً كل شركة بريطانية مقيمة جنوب أفريقيا. احصل على استشارة ضريبية جنوب أفريقية مستقلة قبل التأسيس.",
      },
      {
        id: "south-africa-copy-faq-2",
        question: "هل شركة CIPC هي نفسها الشركة الخارجية؟",
        answer: "لا. شركة CIPC المؤسَّسة محلياً شركة جنوب أفريقية. والشركة الخارجية شركة أجنبية مقيَّدة لأنها تزاول أعمالاً في جنوب أفريقيا بموجب قانون الشركات. وUK Ltd ليست أياً منهما حتى تنطبق تلك الخطوات.",
      },
      {
        id: "south-africa-copy-faq-3",
        question: "إذا أسّست UK Ltd، هل يجب تسجيلها كشركة خارجية؟",
        answer: "فقط إذا كانت تزاول أعمالاً في جنوب أفريقيا بموجب المادة 23—بما فيها اختبارات المادة 23(2) واستثناءات المادة 23(2A). والعمل الخارجي وحده لا يجيب—اسأل مستشاراً جنوب أفريقيا عن وقائعك.",
      },
      {
        id: "south-africa-copy-faq-4",
        question: "هل يمكن استخدام Smart ID بدل الجواز لدى Companies House؟",
        answer: "لا. استخدم اسم الجواز بالحروف اللاتينية وإثبات الجواز. وبطاقة Smart ID وثيقة هوية جنوب أفريقية؛ وليست بديلاً عن الجواز، ولا نعتبرها إلزامية لفحوصات التأسيس البريطانية.",
      },
      {
        id: "south-africa-copy-faq-5",
        question: "هل ما زالت الوثائق الجنوب أفريقية لبريطانيا تحتاج تصديقاً سفاريًا؟",
        answer: "للأوراق العامة المشمولة بين طرفي اتفاقية الأبوستيل يكفي أبوستيل من السلطة الجنوب أفريقية المختصة الصحيحة (DIRCO أو مسار المحكمة العليا/المسجّل المناسب) بدل التصديق القنصلي. والأوراق البريطانية عبر FCDO. أكّد الجهة المستلِمة والجهة المصدِرة أولاً.",
      },
      {
        id: "south-africa-copy-faq-6",
        question: "هل تضمن الباقة حساب WorldFirst؟",
        answer: "لا. حيث تكون WorldFirst ضمن باقتك نساعد في الطلب، والجهة المقدِّمة تقرر الأهلية والخدمات. راجع الباقات الحالية لمعرفة ما هو مشمول.",
      },
    ],
    faqsEn: [
      {
        id: "south-africa-copy-faq-1",
        question: "If I run my UK Ltd from Johannesburg, is the company taxed in South Africa?",
        answer: "It might be, depending on the facts. SARS looks at place of effective management for foreign-incorporated companies. A founder living in South Africa does not automatically make every UK company a South African-resident corporation. Get independent South African tax advice before you incorporate.",
      },
      {
        id: "south-africa-copy-faq-2",
        question: "Is a CIPC company the same as an external company?",
        answer: "No. A CIPC-incorporated company is a South African company. An external company is a foreign company registered because it conducts business in South Africa under the Companies Act. A UK Ltd is neither until those steps apply.",
      },
      {
        id: "south-africa-copy-faq-3",
        question: "If I form a UK Ltd, must I register it as an external company?",
        answer: "Only if it conducts business in South Africa under section 23—including the section 23(2) tests and the section 23(2A) carve-outs. Overseas-only work does not by itself answer it—ask a South African adviser about your facts.",
      },
      {
        id: "south-africa-copy-faq-4",
        question: "Can I use my Smart ID instead of my passport for Companies House?",
        answer: "No. Use the Latin-script passport name and passport evidence. A Smart ID is a South African identity document; it is not a passport substitute, and we do not treat it as compulsory for UK formation checks.",
      },
      {
        id: "south-africa-copy-faq-5",
        question: "Do South African documents for the UK still need embassy legalisation?",
        answer: "For covered public documents between two Apostille Convention parties, an apostille from the correct South African competent authority (DIRCO or the matching High Court/registrar route) replaces consular legalisation. UK documents use the FCDO service. Confirm the recipient and issuer first.",
      },
      {
        id: "south-africa-copy-faq-6",
        question: "Does the package guarantee a WorldFirst account?",
        answer: "No. Where WorldFirst is in your package, we help with the application. The provider decides eligibility and available services. Check the current packages for what is included.",
      },
    ],
  },

  kenya: {
    h1Ar: "شركة UK Ltd من كينيا: الهيكل أولاً ثم الإيداعات المحلية",
    h1En: "Forming a UK company from Kenya: structure first, local filings second",
    metaAr: "تفكّر في تأسيس UK Ltd وأنت في كينيا؟ تعرّف على مسارات BRS وeCitizen، وتسجيل الشركة الأجنبية، وPIN لدى KRA مقابل الهوية، وإقامة الإدارة والسيطرة، وتوثيق وزارة الخارجية، والمساعدة في طلب الحساب.",
    metaEn: "Forming a UK Ltd while living in Kenya? Understand BRS and eCitizen paths, foreign-company registration, KRA PIN versus identity, management-and-control tax residence, MFA authentication and account-application help.",
    leadAr: "قد يفكر متعاقد برمجيات في نيروبي يفوتر لعملاء بريطانيين، وبائع تجارة إلكترونية في مومباسا يخدم عملاء كينيين، ومستشار في كيسومو يعمل لعملاء خارجيين فقط، في تأسيس شركة بريطانية خاصة محدودة. أسئلتهم الكينية مختلفة، ولا تجيب شهادة التأسيس البريطانية وحدها عن أي منها. شركة UK Ltd يمكنها توقيع العقود وإصدار الفواتير، لكنها لا تُنشئ شركة كينية لدى [خدمة تسجيل الأعمال](https://brs.go.ke/companies-registry/)، ولا تُكمل تلقائياً تسجيل الشركة الأجنبية حيث يقتضي قانون الشركات لسنة 2015 ذلك، ولا تحسم وحدها أين تخضع الشركة للضريبة إذا مورست الإدارة والسيطرة من كينيا. لذلك نبدأ في Eteform بمكان إقامتك، ومكان اتخاذ القرارات، وهوية عملائك، ومسار الأموال. راجع [الباقات الحالية](/packages) و[التحقق من الهوية](/identity-verification) قبل الدفع. هذه الصفحة معلومات عامة وليست استشارة ضريبية أو قانونية شخصية.",
    leadEn: "A Nairobi contractor billing UK clients, a Mombasa seller with Kenyan customers, and a Kisumu consultant working only for overseas businesses may all consider a UK private limited company. Their Kenyan questions differ. A UK certificate answers none of them on its own. A UK Ltd can sign contracts and issue invoices. It does not create a Kenyan company at the [Business Registration Service](https://brs.go.ke/companies-registry/), does not automatically complete foreign-company registration where the Companies Act 2015 requires it, and does not by itself settle where the company is taxed when management and control sit in Kenya. Eteform starts with where you live, where decisions are made, who your clients are and how money moves. Compare the [current packages](/packages) and [identity verification](/identity-verification) before you pay. General information only—not personal tax or legal advice.",
    sectionsAr: [
      {
        title: "شركة BRS أم شركة أجنبية أم بريطانية؟",
        body: "تدير خدمة تسجيل الأعمال قانون الشركات لسنة 2015. وتُسجَّل الشركات الخاصة المحلية عبر أنظمة BRS المتاحة من [eCitizen](https://accounts.ecitizen.go.ke/login) باستخدام نماذج مثل CR1. ولا تُكمل الشهادة البريطانية ذلك التأسيس الكيني. والشركة المؤسَّسة خارج كينيا شركة أجنبية. وبموجب [المادة 974](https://new.kenyalaw.org/akn/ke/act/2015/17) من قانون الشركات، لا يجوز لشركة أجنبية مزاولة الأعمال في كينيا ما لم تكن مسجَّلة بموجب الجزء السابع والثلاثين أو كان لديها طلب معلّق خلال المدة المقررة. ويتم التسجيل بنموذج FC1 (طلب التسجيل كشركة أجنبية بموجب المادة 975) والنماذج ذات الصلة في [قائمة نماذج BRS](https://brs.go.ke/forms/). ويجب أن يكون للشركة الأجنبية المسجَّلة ممثل محلي ومكتب مسجَّل في كينيا. وتأسيس UK Ltd لعقود خارجية لا يعني بذاته أن كل مؤسس مقيم في كينيا ملزم بتقديم FC1—اسأل مستشار قانون شركات كينيا عما إذا كان نشاطك «مزاولة أعمال في كينيا» بموجب القانون. والتراخيص القطاعية وتصاريح المقاطعات خارج هذه الباقة البريطانية.",
      },
      {
        title: "اسم الجواز والهوية الوطنية: أبقِهما منفصلين",
        body: "اكتب اسمك تماماً كما يظهر بالحروف اللاتينية في صفحة بيانات جوازك الصادر. وقارنه بالمنطقة المقروءة آلياً. وأخبرنا مبكراً بأي اختلاف مع بطاقة الهوية الوطنية الكينية أو كشف حساب؛ ولا تعدّل صورة مستند لتتطابق الأسماء. والهوية الوطنية الكينية و[رقم PIN لدى KRA](https://www.kra.go.ke/individual/individual-pin-registration/learn-about-pin/about-pin) (الرقم الشخصي للتعريف) لعمليات مدنية ومصرفية وضريبية كينية. وتصف KRA الرقم بأنه يُستخدم عند التعامل مع هيئة الإيرادات الكينية وجهات حكومية ومقدّمي خدمات. وليس أيٌّ من الهوية الوطنية أو رقم PIN بديلاً عن جواز السفر لدى Companies House. عاملهما كمعلومات حسّاسة. ولأغراض التأسيس البريطاني والتحقق عبر ACSP نعمل من الجواز—ولا نعتبر PIN إلزامياً لتلك الخطوات البريطانية.",
      },
      {
        title: "إقامة الشركة الضريبية والإقامة الشخصية—سؤالان منفصلان",
        body: "يعامل [قانون ضريبة الدخل (الفصل 470)](https://new.kenyalaw.org/akn/ke/act/1973/16/eng@2026-07-01) هيئة الأشخاص كمقيمة إذا كانت شركة مؤصَّلة بموجب قانون كيني، أو إذا مورست إدارة شؤونها وسيطرتها في كينيا في سنة الدخل قيد النظر، أو إذا أعلنها أمين مجلس الوزراء مقيمة بإشعار في الجريدة الرسمية. وإقامة المؤسس أو المدير في كينيا لا تجعل تلقائياً كل شركة بريطانية شركة مقيمة كينيا، ولا تنشئ منشأة دائمة، ولا تحسم أسئلة الشركات الأجنبية المسيطر عليها. وقد يثير ازدواج الإقامة [مجموعة اتفاقيات الضرائب بين بريطانيا وكينيا](https://www.gov.uk/government/publications/kenya-tax-treaties)؛ وهذه الصفحة لا تحسم نتيجتك. والإقامة الشخصية منفصلة—راجع وقائع الشركة مع مستشار ضريبي كيني مستقل قبل التأسيس. وإجراءات الضريبة وتسجيل PIN تتبع مسارات KRA ضمن إطار قانون الإجراءات الضريبية؛ وهي لا تغني عن التحقق من الهوية البريطانية.",
      },
      {
        title: "المديرون والمكتب المسجَّل البريطاني وحق العمل",
        body: "[يجوز أن يقيم مديرو الشركات البريطانية خارج بريطانيا](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries)، لكن الشركة تحتاج مع ذلك إلى [مكتب مسجَّل بريطاني](https://www.gov.uk/limited-company-formation/company-address) فعلي مناسب. وإقامة كينيا ليست شرطاً لدى Companies House. فالشركة البريطانية لا تمنح إقامة دائمة كينية ولا حق عمل، كما لا يمنح منصب المدير تأشيرة بريطانية.",
      },
      {
        title: "التوثيق: كينيا ليست طرفاً في اتفاقية الأبوستيل",
        body: "لا تظهر كينيا في [جدول حالة اتفاقية الأبوستيل لدى HCCH](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41). وليس لديها سلطة مختصة بإصدار أبوستيل بموجب الاتفاقية، والمدعي العام ليس سلطة بموجب المادة 6 من اتفاقية الأبوستيل لكينيا. أما الأوراق العامة البريطانية فيمكن [تصديقها لدى FCDO](https://www.gov.uk/get-document-legalised) بأبوستيل على وثيقة صادرة في بريطانيا؛ وما إذا طلب مستلم كيني خطوة إضافية بعد ذلك يقرره ذلك المستلم. أما الأوراق الكينية للاستخدام خارج البلاد فالمسار الموثَّق للشؤون الخارجية هو التوثيق لدى [وزارة الخارجية وشؤون المهجر](https://www.mfa.go.ke/documents-authentication)، عبر [mfa.ecitizen.go.ke](https://mfa.ecitizen.go.ke/) (وليس أبوستيلاً). وتصف إرشادات بعثات كينية رسمية لاستخدام الوثائق الكينية في الخارج تصديق الجهة المصدِرة ثم توثيق الوزارة على تلك البوابة، ثم—حيث تطلب دولة الوجهة ذلك—التصديق القنصلي لدى بعثتها. وتختلف الخطوات السابقة للوثائق الخاصة الموثَّقة بحسب نوع الوثيقة والجهة المستلِمة. ولا تضيف هذه الصفحة خطوة لمسجّل المحكمة العليا. أكّد سلسلة الجهة المستلِمة، أو اطلب استشارة قانونية كينية، قبل دفع الرسوم. والتوثيق يؤكد التوقيع أو الختم لا المضمون.",
      },
      {
        title: "التحقق من الهوية لدى Companies House",
        body: "[تطلب Companies House](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house) تحقق هوية المديرين وأصحاب السيطرة الجوهرية (PSC). اربط الهوية المتحقَّق منها بكل دور ذي صلة؛ فتحقق المدير لا يغني عن ربط منفصل لدور PSC حيث ينطبق. وليس كل مساهم تلقائياً صاحب سيطرة جوهرية. ويمكن لمقدّم خدمة شركات معتمد (ACSP) التحقق من أشخاص في أي بلد. وتدعم Eteform هذا المسار لجميع الجنسيات، بما في ذلك الجوازات بلا شريحة، رهناً بفحوصات المستندات—والموافقة غير مضمونة. ورقم PIN أو الهوية الوطنية ليسا بديلاً عن الجواز. راجع [خدمة التحقق من الهوية](/identity-verification).",
      },
      {
        title: "الحسابات البنكية: مساعدة في الطلب لا ضمان للموافقة",
        body: "حيث يشمل باقتك WorldFirst، نساعدك في إعداد الطلب وتقديمه ضمن ذلك النطاق المتفق عليه. وتقرر WorldFirst الأهلية والعملات ومسارات الدفع؛ وقد تطلب مستندات إضافية أو ترفض. راجع [الباقات الحالية](/packages) لما هو مشمول.",
      },
      {
        title: "مثال افتراضي (وهمي)",
        body: "أمينة، متعاقدة تجربة مستخدم متخيَّلة في نيروبي، تريد فوترة وكالات أوروبية عبر UK Ltd وهي مقيمة في كينيا. قبل التأسيس تسأل محاسباً كينياً عن مخاطر الإدارة والسيطرة من قرارات تُتَّخذ في نيروبي، وما إذا كانت الوقائع تتطلب شركة محلية لدى BRS أو تسجيلاً أجنبياً بنموذج FC1، وكيف يرتبط رقم PIN بهوية ضريبية كينية فقط، وما سلسلة توثيق وزارة الخارجية—وأي خطوات قنصلية إضافية يطلبها المستلم—لأي وثيقة كينية—ثم تختار بين UK Ltd أو شركة كينية أو مسار آخر. هذا يوضح عمليةً، لا حالة عميل ولا نتيجة موعودة.",
      },
      {
        title: "تواصل معنا قبل الدفع",
        body: "أخبرنا بنشاطك ومكان إقامتك وعملائك ومسار الأموال المتوقع، ونوضح الخطوات وحدود مساعدتنا. راجع [الباقات الحالية](/packages). واتساب: +44 7418 316616 — [تواصل مع Eteform](https://wa.me/447418316616)",
      },
    ],
    sectionsEn: [
      {
        title: "BRS company, foreign company, or UK Ltd?",
        body: "Kenya’s Business Registration Service administers the Companies Act, 2015. Local private companies are registered through BRS systems accessed via [eCitizen](https://accounts.ecitizen.go.ke/login) using forms such as CR1. A UK certificate does not complete that Kenyan incorporation. A company incorporated outside Kenya is a foreign company. Under [section 974](https://new.kenyalaw.org/akn/ke/act/2015/17) of the Companies Act, a foreign company must not carry on business in Kenya unless it is registered under Part XXXVII or has a pending application within the prescribed period. Registration uses Form FC1 (application for registration as a foreign company under section 975) and related FC forms on the [BRS forms list](https://brs.go.ke/forms/). A registered foreign company must have a local representative and a Kenyan registered office. Forming a UK Ltd for overseas contracts does not, by itself, mean every Kenya-resident founder must lodge FC1—ask a Kenyan company-law adviser whether your activity is “carrying on business in Kenya” under the Act. Sector licences and county permits are outside this UK package.",
      },
      {
        title: "Passport names and national ID: keep them distinct",
        body: "Enter your name exactly as on the Latin-script data page of your issued passport. Compare it with the machine-readable zone. Flag differences with a Kenyan national identity card or bank statement early; never edit a document image to force a match. A Kenyan national ID and a [KRA PIN](https://www.kra.go.ke/individual/individual-pin-registration/learn-about-pin/about-pin) (Personal Identification Number) are for Kenyan civic, banking and tax processes. KRA describes the PIN as used when dealing with the Kenya Revenue Authority, other government agencies and various service providers. Neither the national ID nor the PIN is a passport substitute for Companies House. Treat both as sensitive. UK formation and ACSP checks use passport evidence—we do not treat a KRA PIN as compulsory for those UK steps.",
      },
      {
        title: "Corporate tax residence and personal residence — separate questions",
        body: "Kenya’s [Income Tax Act (Cap.470)](https://new.kenyalaw.org/akn/ke/act/1973/16/eng@2026-07-01) treats a body of persons as resident if it is a company incorporated under a law of Kenya, or if the management and control of its affairs was exercised in Kenya in the year of income under consideration, or if the Cabinet Secretary has declared it resident by notice in the Gazette. Living in Kenya as a founder or director does not automatically make every UK company a Kenyan-resident corporation, create a permanent establishment, or settle controlled-foreign-company questions. Dual residence may engage the [UK–Kenya tax treaty collection](https://www.gov.uk/government/publications/kenya-tax-treaties); this page does not decide your outcome. Personal tax residence is separate—review the company facts with an independent Kenyan tax adviser before you incorporate. Tax administration and PIN registration follow KRA processes under the Tax Procedures Act framework; they do not replace UK identity verification.",
      },
      {
        title: "Directors, UK registered office and work rights",
        body: "[UK company directors may live outside the UK](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries), but the company still needs an appropriate physical [UK registered office](https://www.gov.uk/limited-company-formation/company-address). Kenyan residence is not a Companies House requirement. A UK company does not create Kenyan permanent residence or a right to work, and a directorship grants no UK visa.",
      },
      {
        title: "Legalisation: Kenya is not an Apostille Convention party",
        body: "Kenya does not appear on the [HCCH Apostille status table](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41). There is no Kenyan apostille competent authority under the Convention, and the Attorney-General is not an Apostille Article 6 authority for Kenya. For British public documents, the [FCDO legalisation service](https://www.gov.uk/get-document-legalised) can attach an apostille to a UK-issued document; whether a Kenyan recipient then requires a further step is for that recipient to confirm. For Kenyan documents for use abroad, the documented foreign-affairs route is authentication by the [Ministry of Foreign and Diaspora Affairs](https://www.mfa.go.ke/documents-authentication), accessed through [mfa.ecitizen.go.ke](https://mfa.ecitizen.go.ke/) (not an apostille). Official Kenyan mission guidance for use of Kenyan documents abroad describes issuer certification and MFDA authentication on that portal, then—where the destination state requires it—consular legalisation by that state’s mission. Exact pre-steps for a notarised private document vary by document type and recipient. This page does not add a High Court registrar step. Confirm the receiving authority’s chain, or take Kenyan legal advice, before you pay for stamps. Authentication confirms a signature or seal, not the content.",
      },
      {
        title: "Identity verification for Companies House",
        body: "[Companies House requires](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house) directors and people with significant control (PSCs) to verify their identity. Link the verified identity to each relevant role; verifying as a director does not replace a separate PSC linkage where that role applies. Not every shareholder is automatically a PSC. An authorised corporate service provider (ACSP) can verify people in any country. Eteform supports that route for all nationalities, including passports without a chip, subject to document checks—approval is not guaranteed. A KRA PIN or national ID is not a passport substitute. See our [identity verification service](/identity-verification).",
      },
      {
        title: "Banking: help with the application, not a guarantee",
        body: "Where WorldFirst is included in your package, we help prepare and submit the application within that agreed scope. WorldFirst decides eligibility, currencies and payment routes; it may request more documents or decline. Check the [current packages](/packages) for what is included.",
      },
      {
        title: "Hypothetical example (fictitious)",
        body: "Amina, an imaginary UX contractor in Nairobi, wants to bill European agencies through a UK Ltd while living in Kenya. Before incorporating, Amina asks a Kenyan accountant about management-and-control risk from decisions made in Nairobi, whether any BRS local-company or FC1 foreign-company step fits the local facts, how a KRA PIN relates only to Kenyan tax identity, and what MFA authentication—and any further consular steps the recipient requires—any Kenyan document would need—then chooses between a UK Ltd, a Kenyan company or another path. This illustrates a process, not a client case or promised result.",
      },
      {
        title: "Talk to us before you pay",
        body: "Tell us about your activity, residence, clients and expected money flow, and we will explain the steps and the limits of our help. Check our [current packages](/packages). WhatsApp: +44 7418 316616 — [Contact Eteform](https://wa.me/447418316616)",
      },
    ],
    faqsAr: [
      {
        id: "kenya-copy-faq-1",
        question: "إذا أدير شركتي البريطانية من نيروبي، هل تُفرَض عليها ضريبة في كينيا؟",
        answer: "قد يحدث ذلك بحسب الوقائع. ينظر قانون ضريبة الدخل إلى ما إذا مورست إدارة شؤون الشركة وسيطرتها في كينيا. وإقامة المؤسس في كينيا لا تجعل تلقائياً كل شركة بريطانية مقيمة كينيا. احصل على استشارة ضريبية كينية مستقلة قبل التأسيس.",
      },
      {
        id: "kenya-copy-faq-2",
        question: "هل شركة BRS هي نفسها تسجيل الشركة الأجنبية؟",
        answer: "لا. الشركة الكينية تُؤسَّس بموجب القانون الكيني (مثلاً عبر CR1). وتسجيل الشركة الأجنبية (FC1 وما يتصل به) يقيّد شركة أجنبية تزاول أعمالاً في كينيا. وUK Ltd ليست أياً منهما حتى تنطبق تلك الخطوات الكينية.",
      },
      {
        id: "kenya-copy-faq-3",
        question: "إذا أسّست UK Ltd، هل يجب تسجيلها كشركة أجنبية لدى BRS؟",
        answer: "فقط إذا كانت ستزاول أعمالاً في كينيا بموجب المادة 974. والتعاقد الخارجي وحده لا يجيب—اسأل مستشاراً كينياً عن وقائعك.",
      },
      {
        id: "kenya-copy-faq-4",
        question: "هل يمكن استخدام رقم PIN بدل الجواز لدى Companies House؟",
        answer: "لا. استخدم اسم الجواز بالحروف اللاتينية وإثبات الجواز. ورقم PIN هوية ضريبية كينية لعمليات KRA وما يتصل بها؛ وليس بديلاً عن الجواز، ولا نعتبره إلزامياً لفحوصات التأسيس البريطانية.",
      },
      {
        id: "kenya-copy-faq-5",
        question: "هل تستخدم الوثائق الكينية لبريطانيا أبوستيلاً؟",
        answer: "لا. كينيا ليست طرفاً في اتفاقية الأبوستيل. وتحتاج الوثائق الكينية عادةً إلى توثيق وزارة الخارجية، ثم تصديقاً قنصلياً حيث يطلب المستلم ذلك. والأوراق البريطانية عبر FCDO. أكّد سلسلة الجهة المستلِمة أولاً.",
      },
      {
        id: "kenya-copy-faq-6",
        question: "هل تضمن الباقة حساب WorldFirst؟",
        answer: "لا. حيث تكون WorldFirst ضمن باقتك نساعد في الطلب، والجهة المقدِّمة تقرر الأهلية والخدمات. راجع الباقات الحالية لمعرفة ما هو مشمول.",
      },
    ],
    faqsEn: [
      {
        id: "kenya-copy-faq-1",
        question: "If I run my UK Ltd from Nairobi, is the company taxed in Kenya?",
        answer: "It might be, depending on the facts. The Income Tax Act looks at whether management and control of the company’s affairs were exercised in Kenya. A founder living in Kenya does not automatically make every UK company Kenyan-resident. Get independent Kenyan tax advice before you incorporate.",
      },
      {
        id: "kenya-copy-faq-2",
        question: "Is a BRS company the same as a foreign-company registration?",
        answer: "No. A Kenyan company is incorporated under Kenyan law (for example via CR1). Foreign-company registration (FC1 and related forms) records an overseas company that carries on business in Kenya. A UK Ltd is neither until those Kenyan steps apply.",
      },
      {
        id: "kenya-copy-faq-3",
        question: "If I form a UK Ltd, must I register it as a foreign company at BRS?",
        answer: "Only if the company will carry on business in Kenya under section 974. Overseas-only contracting does not by itself answer it—ask a Kenyan adviser about your facts.",
      },
      {
        id: "kenya-copy-faq-4",
        question: "Can I use my KRA PIN instead of my passport for Companies House?",
        answer: "No. Use the Latin-script passport name and passport evidence. A KRA PIN is a Kenyan tax identity for KRA and related processes; it is not a passport substitute, and we do not treat it as compulsory for UK formation checks.",
      },
      {
        id: "kenya-copy-faq-5",
        question: "Do Kenyan documents for the UK use an apostille?",
        answer: "No. Kenya is not an Apostille Convention party. Kenyan documents typically need Ministry of Foreign and Diaspora Affairs authentication (via the MFA eCitizen channel) and, where the recipient requires it, further consular legalisation. UK documents use the FCDO service. Confirm the recipient’s chain first.",
      },
      {
        id: "kenya-copy-faq-6",
        question: "Does the package guarantee a WorldFirst account?",
        answer: "No. Where WorldFirst is in your package, we help with the application. The provider decides eligibility and available services. Check the current packages for what is included.",
      },
    ],
  },

  argentina: {
    h1Ar: "شركة UK Ltd من الأرجنتين: مساران منفصلان بين ARCA وCompanies House",
    h1En: "Forming a UK company from Argentina: separate ARCA and Companies House tracks",
    metaAr: "تفكّر في تأسيس UK Ltd وأنت في الأرجنتين؟ تعرّف على الفرق بين CUIT وCUIL والهوية، ومسارات IGJ والمقاطعات للشركات الأجنبية، والإقامة الضريبية لدى ARCA، والوصول إلى سوق الصرف لدى BCRA، والأبوستيل.",
    metaEn: "Forming a UK Ltd while living in Argentina? Understand CUIT and CUIL versus passport identity, IGJ and provincial foreign-company tracks, ARCA tax residence, BCRA FX access and apostilles.",
    leadAr: "قد يفكر مطوّر برمجيات في بوينس آيرس يفوتر لعملاء في الخارج، وبائع تجارة إلكترونية في قرطبة لديه عملاء أرجنتينيون، ومستشار في روساريو يعمل فقط لجهات غير أرجنتينية، في تأسيس شركة بريطانية خاصة محدودة. أسئلتهم الأرجنتينية مختلفة، ولا تجيب شهادة التأسيس البريطانية وحدها عن أي منها. شركة UK Ltd يمكنها توقيع العقود وإصدار الفواتير، لكنها لا تُنشئ [CUIT](https://www.argentina.gob.ar/servicio/obtener-cuit-por-internet) لدى [ARCA](https://www.afip.gob.ar/) (Agencia de Recaudación y Control Aduanero، التي تواصل بوابات AFIP السابقة)، ولا تُصدر [CUIL](https://www.argentina.gob.ar/servicio/solicitar-constancia-de-cuil) عبر ANSES، ولا تُقيد شركة أجنبية لدى [Inspección General de Justicia (IGJ)](https://www.argentina.gob.ar/justicia/igj) أو سجل مقاطعي، ولا تحسم وحدها الضريبة الأرجنتينية إذا اتُّخذت القرارات أو نُفِّذ العمل من الأرجنتين. لذلك نبدأ في Eteform بمكان إقامتك، ومكان اتخاذ القرارات، وهوية عملائك، ومسار الأموال. راجع [الباقات الحالية](/packages) و[التحقق من الهوية](/identity-verification) قبل الدفع. هذه الصفحة معلومات عامة وليست استشارة ضريبية أو قانونية شخصية.",
    leadEn: "A Buenos Aires contractor billing overseas clients, a Córdoba seller with Argentine customers, and a Rosario consultant serving only non-Argentine businesses may all consider a UK private limited company. Their Argentine questions differ. A UK certificate answers none of them on its own. A UK Ltd can sign contracts and issue invoices. It does not create a [CUIT](https://www.argentina.gob.ar/servicio/obtener-cuit-por-internet) with [ARCA](https://www.afip.gob.ar/) (Agencia de Recaudación y Control Aduanero — continuing former AFIP portals), does not issue a [CUIL](https://www.argentina.gob.ar/servicio/solicitar-constancia-de-cuil) through ANSES, does not enrol a foreign company at the [Inspección General de Justicia (IGJ)](https://www.argentina.gob.ar/justicia/igj) or a provincial registry, and does not by itself settle Argentine tax when decisions or work sit in Argentina. Eteform starts with where you live, where decisions are made, who your clients are and how money moves. Compare the [current packages](/packages) and [identity verification](/identity-verification) before you pay. This page is general information, not personal tax or legal advice.",
    sectionsAr: [
      {
        title: "CUIT وCUIL معرّفان أرجنتينيان—وليسا إثبات هوية بريطانياً",
        body: "[CUIT](https://www.argentina.gob.ar/servicio/obtener-cuit-por-internet) (Clave Única de Identificación Tributaria) هو الرمز الضريبي الذي تستخدمه ARCA للعاملين لحسابهم وللـmonotributistas والتجار والمهنيين والشركات. وهو ليس بديلاً عن جواز السفر لدى Companies House، ولا يُطلب لتأسيس الشركة البريطانية أو فحوصات هوية ACSP. أما [CUIL](https://www.argentina.gob.ar/servicio/solicitar-constancia-de-cuil) (Código Único de Identificación Laboral) فرقم ANSES لاشتراكات التقاعد والتعويضات العائلية وكثير من الإجراءات العامة والمصرفية؛ وقد يحتاج الأجانب الذين سيعملون في الأرجنتين إلى CUIL مؤقت ثم نهائي بعد خطوات الهجرة وDNI. وCUIL كذلك ليس إثبات هوية بريطانياً. اكتب اسمك كما في صفحة البيانات بالحروف اللاتينية في جوازك الصادر، وقارنه بالمنطقة المقروءة آلياً، وأخبرنا مبكراً بأي اختلاف مع DNI أو مستخرج CUIT/CUIL أو كشف حساب أرجنتيني. ولا تعدّل صورة مستند لتتطابق الأسماء.",
      },
      {
        title: "شركة أرجنتينية محلية، أو مسار شركة أجنبية لدى IGJ، أو UK Ltd؟",
        body: "تُنشأ sociedad أرجنتينية بموجب Ley General de Sociedades ككيان محلي. أما UK Ltd فشركة بريطانية في سجل Companies House. وإنشاء إحداهما لا يُنشئ الأخرى. وإذا كانت شركة أجنبية ستزاول عادة أعمالاً في الأرجنتين أو تشارك في شركة محلية، فقد ينطبق التسجيل الشركاتي الأرجنتيني. وفي Ciudad Autónoma de Buenos Aires تسجّل [IGJ](https://www.argentina.gob.ar/justicia/igj) الشركات التجارية ذات الموطن القانوني هناك، وتُدير مسار الشركات الأجنبية في CABA بموجب المادتين 118 (مزاولة التجارة المحلية عادة) و123 (المشاركة في شركة محلية) من القانون 19.550. وأدلة IGJ ونماذجها مقصورة على CABA—وليست نظاماً وطنياً عاماً للشركات الأجنبية، وليست بديلاً عن كيان أرجنتيني محلي. أما المقاطعات الأخرى فتستخدم سجلات وإجراءات تجارية خاصة بها. وصفحة دليل المادة 123 لدى IGJ نفسها تنص على أن محتوياتها قيد التحديث وفق المعايير السارية بعد [RG IGJ 4/2026](https://www.argentina.gob.ar/noticias/igj-desburocratiza-el-regimen-registral-de-sociedades-constituidas-en-el-extranjero)، التي تبسّط متطلبات وثائق الشركات الأجنبية (بما فيها المواد المُصدَّقة رقمياً بأبوستيل) مع الإبقاء على ضوابط للولايات غير المتعاونة؛ لذلك تظل واجبات الإيداع بعد هذه اللائحة مشروطة. فتأسيس UK Ltd لعقود خارجية لا يُجبر بذاته كل مؤسس مقيم في الأرجنتين على قيد IGJ أو السجل المقاطعي للشركات الأجنبية—راجع مستشاراً أرجنتينياً حول عملياتك المحلية الفعلية. والتراخيص البلدية خارج هذه الباقة البريطانية.",
      },
      {
        title: "الإقامة الضريبية والمنشأة الدائمة وسوق الصرف—وقائع في الأرجنتين",
        body: "تعالج [إرشادات ARCA للإقامة في ضريبة Ganancias](https://www.afip.gob.ar/gananciasYBienes/ganancias/conceptos-basicos/residencia.asp)، ضمن آخرين، الشركات المكوَّنة في الأرجنتين والمنشآت الدائمة كمقيمين للضريبة. وإقامة المدير في الأرجنتين لا تجعل تلقائياً كل شركة بريطانية مقيمة ضريبياً هناك. وإقامة المؤسس الشخصية منفصلة عن وضع الشركة. ويعتمد خضوعك لضريبة الدخل الأرجنتينية أو monotributo أو تحليل المنشأة الدائمة على الوقائع—لا على الشهادة البريطانية وحدها. وتتضمن [مجموعة معاهدات الضرائب بين بريطانيا والأرجنتين](https://www.gov.uk/government/publications/argentina-tax-treaties) اتفاقية الازدواج الضريبي لعام 1996 (سارية من 1 آب/أغسطس 1997) ونصاً مركَّباً ذا صلة بـ MLI؛ وهذه الصفحة لا تحسم نتيجتك المعاهدية. راجع الوقائع مع مستشار ضريبي أرجنتيني مستقل قبل التأسيس. وتجري المدفوعات العابرة للحدود التي تشمل الأرجنتين ضمن إطار الصرف الأجنبي المنظَّم بإشراف [Banco Central (BCRA)](https://www.bcra.gob.ar/). ويضع النص الموحَّد لـ[Exterior y Cambios](https://www.bcra.gob.ar/archivos/Pdfs/Texord/t-excbio.pdf) (مرتَّب حتى 14 أيلول/سبتمبر 2026) قواعد لتحصيل الصادرات ومدفوعات الخدمات والأرباح وغيرها من العمليات مع مؤسسات مصرَّح لها. وUK Ltd لا تتجاوز تلك القواعد، ويظل الوصول إلى الصرف مشروطاً—لا مضموناً بشهادة بريطانية. وقد يهمّ تيسير تجارة MERCOSUR السلع أو الخدمات الإقليمية؛ لكنه لا يغني عن التأسيس البريطاني ولا عن خطوات الضريبة والصرف الأرجنتينية.",
      },
      {
        title: "المديرون والمكتب المسجَّل البريطاني وحق العمل",
        body: "[يجوز أن يقيم مديرو الشركات البريطانية خارج بريطانيا](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries)، لكن الشركة تحتاج مع ذلك إلى [مكتب مسجَّل بريطاني](https://www.gov.uk/limited-company-formation/company-address) فعلي مناسب. وإقامة الأرجنتين ليست شرطاً لدى Companies House. فالشركة البريطانية لا تمنح إقامة أرجنتينية ولا حق عمل، كما لا يمنح منصب المدير تأشيرة بريطانية.",
      },
      {
        title: "الأبوستيل بين بريطانيا والأرجنتين",
        body: "بريطانيا والأرجنتين طرفان في [اتفاقية الأبوستيل](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41) (سارية للأرجنتين منذ 18 شباط/فبراير 1988). وتُصدَّق الأوراق البريطانية العامة عبر [خدمة التصديق لدى FCDO](https://www.gov.uk/get-document-legalised). أما الأوراق العامة الأرجنتينية، فيعيّن [إشعار HCCH للمادة 6](https://www.hcch.net/en/states/authorities/details3/?aid=306) Ministerio de Relaciones Exteriores y Culto. وبموجب اتفاق مع المجلس الاتحادي للكتّاب العدل، أُذن أيضاً لكليات الكتّاب العدل بإصدار الأبوستيل منذ 1 كانون الأول/ديسمبر 2003؛ وتظل الوزارة سلطة تطبيق الاتفاقية. وتنشر Cancillería قنوات الأبوستيل الإلكتروني والتحقق للمستندات المؤهلة—ويعتمد التوافر على فئة المستند وجهة إصداره، فأكّد القناة قبل الطلب. والتصديق يؤكد التوقيع أو الختم لا المضمون—وليس تلقائياً لكل إيداع.",
      },
      {
        title: "التحقق من الهوية لدى Companies House",
        body: "[تطلب Companies House](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house) تحقق هوية المديرين وأصحاب السيطرة الجوهرية (PSC). اربط الهوية المتحقَّق منها بكل دور ذي صلة؛ فتحقق المدير لا يغني عن ربط منفصل لدور PSC حيث ينطبق. وليس كل مساهم تلقائياً صاحب سيطرة جوهرية. ويمكن لمقدّم خدمة شركات معتمد (ACSP) التحقق من أشخاص في أي بلد. وتدعم Eteform هذا المسار لجميع الجنسيات، بما في ذلك الجوازات بلا شريحة، رهناً بفحوصات المستندات—والموافقة غير مضمونة. وCUIT أو CUIL ليسا بديلاً عن جواز السفر. راجع [خدمة التحقق من الهوية](/identity-verification).",
      },
      {
        title: "الحسابات البنكية: مساعدة في الطلب لا ضمان للموافقة",
        body: "حيث يشمل باقتك WorldFirst، نساعدك في إعداد الطلب وتقديمه ضمن ذلك النطاق المتفق عليه. وتقرر WorldFirst الأهلية والعملات ومسارات الدفع؛ وقد تطلب مستندات إضافية أو ترفض. راجع [الباقات الحالية](/packages) لما هو مشمول.",
      },
      {
        title: "مثال افتراضي (وهمي)",
        body: "صوفيا، مصممة منتجات متخيَّلة في بوينس آيرس، تريد التعاقد مع استوديوهات أوروبية عبر UK Ltd وهي مقيمة في الأرجنتين. قبل التأسيس تسأل مستشاراً ضريبياً أرجنتينياً عن مخاطر إقامة الشركة أو المنشأة الدائمة من قرارات تُتَّخذ في CABA، وما إذا كانت الوقائع المحلية تتطلب CUIT فقط أو sociedad أرجنتينية أو قيداً لشركة أجنبية لدى IGJ أو السجل المقاطعي، وكيف تعامل قواعد BCRA للصرف مدفوعات العملاء الواردة—ثم تختار بين UK Ltd أو شركة أرجنتينية أو مسار آخر. هذا يوضح عمليةً، لا حالة عميل ولا نتيجة موعودة.",
      },
      {
        title: "تواصل معنا قبل الدفع",
        body: "أخبرنا بنشاطك وإقامتك وعملائك ومسار الأموال المتوقع، وسنوضّح الخطوات وحدود مساعدتنا. راجع [الباقات الحالية](/packages). واتساب: +44 7418 316616 — [تواصل مع Eteform](https://wa.me/447418316616)",
      },
    ],
    sectionsEn: [
      {
        title: "CUIT and CUIL are Argentine identifiers — not UK identity proof",
        body: "A [CUIT](https://www.argentina.gob.ar/servicio/obtener-cuit-por-internet) (Clave Única de Identificación Tributaria) is the tax code ARCA uses for autónomos, monotributistas, merchants, professionals and companies. It is not a passport substitute for Companies House and is not compulsory for UK formation or ACSP identity checks. A [CUIL](https://www.argentina.gob.ar/servicio/solicitar-constancia-de-cuil) (Código Único de Identificación Laboral) is the ANSES labour number for contributions, family allowances and many public or banking procedures; foreigners who will work in Argentina may need a provisional then definitive CUIL after migration and DNI steps. A CUIL is likewise not UK identity evidence. Enter your name exactly as on the Latin-script data page of your issued passport. Compare it with the machine-readable zone. Flag differences with DNI, CUIT/CUIL extracts or Argentine bank statements early; never edit a document image to force a match.",
      },
      {
        title: "Local Argentine company, IGJ foreign-company track, or UK Ltd?",
        body: "An Argentine sociedad under the Ley General de Sociedades is a local vehicle. A UK Ltd is a British company on the Companies House register. Creating one does not create the other. If a foreign company will habitually do business in Argentina or participate in a local company, Argentine corporate registration may apply. In Ciudad Autónoma de Buenos Aires, the [IGJ](https://www.argentina.gob.ar/justicia/igj) registers commercial companies domiciled there and administers the CABA foreign-company track under Law 19.550 arts.118 (habitual local commerce) and 123 (participation in a local company). Those IGJ guides and forms are CABA-scoped — not a nationwide foreign-company regime, and not a local Argentine vehicle. Other provinces use their own commercial registries. The IGJ art.123 guide itself says its contents are updating after [RG IGJ 4/2026](https://www.argentina.gob.ar/noticias/igj-desburocratiza-el-regimen-registral-de-sociedades-constituidas-en-el-extranjero), which simplifies foreign-company documents (including digital apostilled materials) while retaining controls for non-cooperating jurisdictions; exact post-RG duties remain conditional. Forming a UK Ltd for overseas contracts does not, by itself, force every Argentina-resident founder into IGJ or provincial foreign-company inscription — ask an Argentine adviser about your local operations. Municipal licences sit outside this UK package.",
      },
      {
        title: "Tax residence, permanent establishment and FX — facts in Argentina",
        body: "[ARCA’s Ganancias residence guidance](https://www.afip.gob.ar/gananciasYBienes/ganancias/conceptos-basicos/residencia.asp) treats, among others, companies constituted in Argentina and permanent establishments as residents for the tax. Living in Argentina as a director does not automatically make every UK company an Argentine-resident taxpayer. Personal tax residence is separate from the company’s position. Whether Argentine income tax, monotributo or a permanent-establishment analysis applies turns on the facts — not the UK certificate alone. The [UK–Argentina tax treaty collection](https://www.gov.uk/government/publications/argentina-tax-treaties) includes the 1996 Double Taxation Convention (in force from 1 August 1997) and MLI synthesised text; this page does not decide your treaty outcome. Review the facts with an independent Argentine tax adviser before you incorporate. Cross-border payments involving Argentina run through the regulated FX framework supervised by the [Banco Central (BCRA)](https://www.bcra.gob.ar/). The consolidated [Exterior y Cambios](https://www.bcra.gob.ar/archivos/Pdfs/Texord/t-excbio.pdf) text (ordered to 14 September 2026) sets rules for export collections, service payments, dividends and other operations with authorised institutions. A UK Ltd does not bypass those rules, and FX access remains conditional — never guaranteed by a British certificate. MERCOSUR facilitation does not replace UK formation or Argentine tax and FX steps.",
      },
      {
        title: "Directors, UK registered office and work rights",
        body: "[UK company directors may live outside the UK](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries), but the company still needs an appropriate physical [UK registered office](https://www.gov.uk/limited-company-formation/company-address). Argentine residence is not a Companies House requirement. A UK company creates neither Argentine residence nor a right to work, and a directorship grants no UK visa.",
      },
      {
        title: "Apostilles between the UK and Argentina",
        body: "The UK and Argentina are both parties to the [Apostille Convention](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41) (in force for Argentina since 18 February 1988). UK public documents go through the [FCDO legalisation service](https://www.gov.uk/get-document-legalised). For Argentine public documents, [HCCH Art.6](https://www.hcch.net/en/states/authorities/details3/?aid=306) designates the Ministerio de Relaciones Exteriores y Culto. Under an agreement with the Federal Board of Notariat, notarial colleges have also been authorised to issue apostilles since 1 December 2003; the Ministry remains the Convention authority of application. Cancillería publishes electronic apostille and verification channels for eligible documents — confirm the channel and document class before you order. Authentication confirms a signature or seal, not the content — and is not automatic for every filing.",
      },
      {
        title: "Identity verification for Companies House",
        body: "[Companies House requires](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house) directors and people with significant control (PSCs) to verify their identity. Link the verified identity to each relevant role; verifying as a director does not replace a separate PSC linkage where that role applies. Not every shareholder is automatically a PSC. An authorised corporate service provider (ACSP) can verify people in any country. Eteform supports that route for all nationalities, including passports without a chip, subject to document checks — approval is not guaranteed. A CUIT or CUIL is not a passport substitute. See our [identity verification service](/identity-verification).",
      },
      {
        title: "Banking: help with the application, not a guarantee",
        body: "Where WorldFirst is included in your package, we help prepare and submit the application within that agreed scope. WorldFirst decides eligibility, currencies and payment routes; it may request more documents or decline. Check the [current packages](/packages) for what is included.",
      },
      {
        title: "Hypothetical example (fictitious)",
        body: "Sofía, an imaginary product designer in Buenos Aires, wants to contract with European studios through a UK Ltd while living in Argentina. Before incorporating, Sofía asks an Argentine tax adviser about permanent-establishment risk from decisions made in CABA, whether a CUIT-only path, Argentine sociedad, IGJ or provincial foreign-company inscription fits the facts, and how BCRA FX rules treat inbound payments — then chooses between a UK Ltd, an Argentine company or another path. This illustrates a process, not a client case or promised result.",
      },
      {
        title: "Talk to us before you pay",
        body: "Tell us about your activity, residence, clients and expected money flow, and we will explain the steps and the limits of our help. Check our [current packages](/packages). WhatsApp: +44 7418 316616 — [Contact Eteform](https://wa.me/447418316616)",
      },
    ],
    faqsAr: [
      {
        id: "argentina-copy-faq-1",
        question: "إذا أدِرْتُ UK Ltd من بوينس آيرس، هل تُفرض عليها الضريبة في الأرجنتين؟",
        answer: "قد يحدث ذلك بحسب الوقائع—أين تُتَّخذ القرارات، وما النشاط في الأرجنتين، وكيف تنطبق مفاهيم الإقامة والمنشأة الدائمة في Ganancias لدى ARCA. وإقامة المدير في الأرجنتين لا تجعل تلقائياً كل شركة بريطانية مقيمة ضريبياً هناك. احصل على استشارة ضريبية أرجنتينية مستقلة قبل التأسيس.",
      },
      {
        id: "argentina-copy-faq-2",
        question: "هل تمنحني UK Ltd رقماً CUIT أو تغني عن شركة أرجنتينية؟",
        answer: "لا. CUIT معرّف ضريبي أرجنتيني لدى ARCA. والشركة الأرجنتينية تُنشأ بموجب قانون الشركات الأرجنتيني والسجلات المحلية. وUK Ltd ليست أياً منهما.",
      },
      {
        id: "argentina-copy-faq-3",
        question: "هل يكفي CUIL لفحوصات الهوية لدى Companies House؟",
        answer: "لا. استخدم اسم جواز السفر بالحروف اللاتينية وإثبات الجواز. CUIL معرّف عمالي لدى ANSES؛ وليس بديلاً عن الجواز ولا يُطلب لفحوصات التأسيس البريطانية.",
      },
      {
        id: "argentina-copy-faq-4",
        question: "هل يجب قيد شركتي البريطانية لدى IGJ ككيان أجنبي؟",
        answer: "فقط إذا دخلت وقائعك الأرجنتينية الحالات التي تديرها IGJ في CABA بموجب المادتين 118/123 من القانون 19.550، أو المسار المكافئ لدى السجل المقاطعي المختص—مثل مزاولة الأعمال محلياً عادة أو المشاركة في شركة محلية. ونماذج IGJ ليست عامة خارج CABA، وما زال دليل المادة 123 المنشورة معلَّماً بأنه قيد التحديث بعد RG 4/2026. فتأسيس UK Ltd لعمل خارجي لا يجيب بذاته—راجع مستشاراً أرجنتينياً حول وقائعك.",
      },
      {
        id: "argentina-copy-faq-5",
        question: "هل ما زالت المستندات بين الأرجنتين وبريطانيا تحتاج تصديقاً قنصلياً؟",
        answer: "للأوراق العامة المشمولة، يحلّ أبوستيل من السلطة المختصة محل التصديق القنصلي. وتُصدر أبوستيلات الأرجنتين عبر Cancillería وكليات الكتّاب العدل المصرَّح لها؛ والمستندات البريطانية عبر FCDO. أكّد مع الجهة المستلمة قبل الطلب.",
      },
      {
        id: "argentina-copy-faq-6",
        question: "هل تأتي موافقة WorldFirst مع الباقة؟",
        answer: "لا. حيث يشمل باقتك WorldFirst، نساعد في الطلب. ويقرر المزود الأهلية والخدمات المتاحة. راجع الباقات الحالية لمعرفة ما هو مشمول.",
      },
    ],
    faqsEn: [
      {
        id: "argentina-copy-faq-1",
        question: "If I manage my UK Ltd from Buenos Aires, is it taxed in Argentina?",
        answer: "It might be, depending on the facts — where decisions are taken, what activity happens in Argentina and how ARCA Ganancias residence and permanent-establishment concepts apply. A director living in Argentina does not automatically make every UK company an Argentine-resident taxpayer. Get independent Argentine tax advice before you incorporate.",
      },
      {
        id: "argentina-copy-faq-2",
        question: "Does a UK Ltd give me a CUIT or replace an Argentine company?",
        answer: "No. A CUIT is an Argentine tax identifier with ARCA. An Argentine company is formed under Argentine corporate law and local registries. A UK Ltd is neither.",
      },
      {
        id: "argentina-copy-faq-3",
        question: "Is my CUIL enough for Companies House identity checks?",
        answer: "No. Use the Latin-script passport name and passport evidence. A CUIL is an ANSES labour identifier; it is not a passport substitute and is not compulsory for UK formation checks.",
      },
      {
        id: "argentina-copy-faq-4",
        question: "Do I need to register my UK company with IGJ as a foreign entity?",
        answer: "Only if your facts fall within what IGJ administers for CABA under Law 19.550 arts.118/123, or the equivalent provincial registry track — for example habitual local business or participation in a local company. IGJ forms are not universal outside CABA, and the art.123 guide remains marked as updating after RG 4/2026. A UK Ltd for overseas work does not by itself answer it — get Argentine advice on your facts.",
      },
      {
        id: "argentina-copy-faq-5",
        question: "Do documents between Argentina and the UK still need consular legalisation?",
        answer: "For covered public documents, an apostille from the competent authority replaces consular legalisation. Argentine apostilles are issued through Cancillería and authorised notarial colleges; UK documents use the FCDO service. Confirm with the recipient before you order.",
      },
      {
        id: "argentina-copy-faq-6",
        question: "Does WorldFirst approval come with the package?",
        answer: "No. Where WorldFirst is in your package, we help with the application. The provider decides eligibility and available services. Check the current packages for what is included.",
      },
    ],
  },

  chile: {
    h1Ar: "شركة UK Ltd من تشيلي: RUT وCompanies House نظامان مختلفان",
    h1En: "Forming a UK company from Chile: RUT and Companies House are different systems",
    metaAr: "تفكّر في تأسيس UK Ltd وأنت في تشيلي؟ تعرّف على الفرق بين RUT وإخطار بدء النشاط والهوية، وEmpresa en un Día مقابل UK Ltd، ومفاهيم المنشأة الدائمة لدى SII، والأبوستيل متعدد السلطات.",
    metaEn: "Forming a UK Ltd while living in Chile? Understand RUT and Iniciación de Actividades versus identity, Empresa en un Día versus UK Ltd, SII permanent-establishment concepts and multi-authority apostilles.",
    leadAr: "قد يفكر مطوّر برمجيات في سانتياغو يفوتر لعملاء في الخارج، وبائع تجارة إلكترونية في فالباريسو لديه عملاء تشيليون، ومستشار في كونسيبسيون يعمل فقط لجهات غير تشيلية، في تأسيس شركة بريطانية خاصة محدودة. أسئلتهم التشيلية مختلفة، ولا تجيب شهادة التأسيس البريطانية وحدها عن أي منها. شركة UK Ltd يمكنها توقيع العقود وإصدار الفواتير، لكنها لا تُنشئ [RUT](https://www.sii.cl/servicios_online/1031-1032.html) لدى [Servicio de Impuestos Internos (SII)](https://www.sii.cl/)، ولا تُكمل [Iniciación de Actividades](https://www.sii.cl/contribuyentes/contribuyentes_individuales/chilenos_extranjero/iniciacion_de_actividades.htm)، ولا تؤسس sociedad تشيلية عبر [Registro de Empresas y Sociedades (RES) / Tu Empresa en un Día](https://www.registrodeempresasysociedades.cl/)، ولا تحسم وحدها الضريبة التشيلية إذا اتُّخذت القرارات أو نُفِّذ العمل من تشيلي. لذلك نبدأ في Eteform بمكان إقامتك، ومكان اتخاذ القرارات، وهوية عملائك، ومسار الأموال. راجع [الباقات الحالية](/packages) و[التحقق من الهوية](/identity-verification) قبل الدفع. هذه الصفحة معلومات عامة وليست استشارة ضريبية أو قانونية شخصية.",
    leadEn: "A Santiago contractor billing overseas clients, a Valparaíso seller with Chilean customers, and a Concepción consultant serving only non-Chilean businesses may all consider a UK Ltd. Their Chilean questions differ. A UK certificate answers none of them on its own. A UK Ltd can sign contracts and issue invoices. It does not create a [RUT](https://www.sii.cl/servicios_online/1031-1032.html) with the [Servicio de Impuestos Internos (SII)](https://www.sii.cl/), does not complete [Iniciación de Actividades](https://www.sii.cl/contribuyentes/contribuyentes_individuales/chilenos_extranjero/iniciacion_de_actividades.htm), does not constitute a Chilean sociedad through [RES / Tu Empresa en un Día](https://www.registrodeempresasysociedades.cl/), and does not by itself settle Chilean tax when work or control sits in Chile. Eteform starts with where you live, where decisions are made, who your clients are and how money moves. Compare [current packages](/packages) and [identity verification](/identity-verification) before you pay. This page is general information, not personal tax or legal advice.",
    sectionsAr: [
      {
        title: "RUT وإخطار بدء النشاط أدوات ضريبية تشيلية—وليسا إثبات هوية بريطانياً",
        body: "[Rol Único Tributario (RUT)](https://www.sii.cl/servicios_online/1031-1032.html) هو رقم دافع الضرائب التشيلي لدى SII. وتشمل المسارات الإلكترونية الشركات التشيلية والمستثمرين الأجانب الطبيعيين و[sociedades extranjeras](https://www.sii.cl/servicios_online/1031-1032.html) ضمن فئات أخرى. وRUT ليس بديلاً عن جواز السفر لدى Companies House، ولا يُطلب لتأسيس الشركة البريطانية أو فحوصات هوية ACSP. أما [Iniciación de Actividades](https://www.sii.cl/contribuyentes/contribuyentes_individuales/chilenos_extranjero/iniciacion_de_actividades.htm) فإخطار SII يُطلب عموماً عند بدء أعمال أو مهن تُنتج دخولاً خاضعاً معيَّناً في تشيلي، بما في ذلك الخدمات المهنية المستقلة. والأشخاص المقيمون في الخارج يتصرفون عموماً عبر ممثل قانوني مقيم في تشيلي. ولوكالة ممنوحة في الخارج، ما زالت صفحة SII الحالية توجّه إلى تأشيرة قنصلية تشيلية ثم تصديق وزارة الخارجية، وتشير إلى [Formulario 4415](https://www.sii.cl/formularios/imagen/4415.PDF). وسريان اتفاقية لاهاي للأبوستيل في تشيلي (30 آب/أغسطس 2016) يعني أن أبوستيلاً تشيلياً من السلطة المحلية المختصة الصحيحة يمكن أن يصدّق كثيراً من الوثائق العامة التشيلية بين أطراف الأبوستيل—لكن ذلك لا يعني أن SII تقبل تلقائياً كل وكالة أجنبية بأبوستيل وحده، ولا أن صيغة التصديق القنصلي/الخارجية المنشورة أصبحت مهجورة لكل إيداع. أكّد القبول الحالي مع مكتب SII أو المستشار الذي يتولى التقديم. والعاملون بأجر والشركاء المجردون في شركات ليست منشآت دائمة لشركات أجنبية لا يلزمهم هذا الإخطار لتلك الأدوار وحدها. وليس أي من ذلك خطوة تأسيس بريطانية. اكتب اسمك كما في صفحة البيانات بالحروف اللاتينية في جوازك الصادر، وقارنه بالمنطقة المقروءة آلياً، وأخبرنا مبكراً بأي اختلاف مع cédula أو مستخرج RUT أو كشف حساب تشيلي. ولا تعدّل صورة مستند لتتطابق الأسماء.",
      },
      {
        title: "sociedad أو agencia تشيلية، أو UK Ltd؟",
        body: "تُنشأ sociedad تشيلية عبر [RES / Tu Empresa en un Día](https://www.registrodeempresasysociedades.cl/) (أو النظام التوثيقي العادي) كشركة تشيلية بعقود وإيداعات تشيلية. وهذه البوابة السجل الإلكتروني الرسمي للشركات في تشيلي—وليست بديلاً عن التأسيس لدى Companies House. وتشير RES إلى أن تمثيل شركة تشيلية كمدير أو مسؤول يتطلب عموماً الجنسية التشيلية أو أجنبياً بتأشيرة نهائية أو مؤقتة تسمح بالنشاط المشروع؛ وبعض فئات التأشيرات لا تجيز التمثيل القانوني لشركة تشيلية. وتعيين UK Ltd لا يُنشئ تلك الحقوق التشيلية. وبشكل منفصل، يعالج القانون الضريبي التشيلي agencias وsucursales وغيرها من أشكال المنشآت الدائمة للمنشآت الأجنبية التي تعمل في تشيلي. وتوضح [اجتهادات SII](https://www.sii.cl/pagina/jurisprudencia/adminis/2016/renta/ja3217.htm) أن قانون ضريبة الدخل يضرب أمثلة على الوكالات والفروع والمكاتب والممثلين، وينظر—ضمن وقائع أخرى—إلى ما إذا كان للوكيل في تشيلي سلطة إبرام الأعمال أو إغلاقها لصالح الأصيل الأجنبي. فتأسيس UK Ltd لعقود خارجية لا يُنشئ بذاته منشأة دائمة تشيلية ولا يُجبر كل مؤسس مقيم في تشيلي على قيد RUT لشركة أجنبية—راجع مستشاراً تشيلياً حول وقائعك. وتراخيص patente البلدية والقطاعية خارج هذه الباقة البريطانية.",
      },
      {
        title: "الإقامة الضريبية والمعاهدة البريطانية–التشيلية—منفصلتان عن الشهادة",
        body: "يعتمد خضوع الشركة أو المؤسس للضريبة في تشيلي على القواعد الضريبية التشيلية والوقائع—مكان الإدارة ومصدر الدخل والموطن أو الإقامة الشخصية—لا على مجرد إصدار الفواتير من UK Ltd. وإقامة المدير في تشيلي لا تجعل تلقائياً كل شركة بريطانية مقيمة ضريبياً هناك أو منشأة دائمة. وإقامة المؤسس الشخصية منفصلة عن وضع الشركة. وتتضمن [مجموعة معاهدات الضرائب بين بريطانيا وتشيلي](https://www.gov.uk/government/publications/chile-tax-treaties) اتفاقية الازدواج الضريبي لعام 2003 (سارية؛ نافذة من 1 كانون الثاني/يناير 2005 للضرائب المذكورة هناك) ونصاً مركَّباً لعام 2022 ذا صلة بـ MLI؛ وهذه الصفحة لا تحسم نتيجتك المعاهدية. راجع الوقائع مع مستشار ضريبي تشيلي مستقل قبل التأسيس.",
      },
      {
        title: "المديرون والمكتب المسجَّل البريطاني وحق العمل",
        body: "[يجوز أن يقيم مديرو الشركات البريطانية خارج بريطانيا](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries)، لكن الشركة تحتاج مع ذلك إلى [مكتب مسجَّل بريطاني](https://www.gov.uk/limited-company-formation/company-address) فعلي. وإقامة تشيلي ليست شرطاً لدى Companies House. فالشركة البريطانية لا تمنح إقامة تشيلية ولا حق عمل، كما لا يمنح منصب المدير تأشيرة بريطانية.",
      },
      {
        title: "الأبوستيل بين بريطانيا وتشيلي",
        body: "بريطانيا وتشيلي طرفان في [اتفاقية الأبوستيل](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41) (سارية لتشيلي منذ 30 آب/أغسطس 2016—اتفاقية لاهاي 1961 للأبوستيل، وليست أداة «نيروبي» منفصلة). وتُصدَّق الأوراق البريطانية العامة عبر [خدمة التصديق لدى FCDO](https://www.gov.uk/get-document-legalised). أما الأوراق العامة التشيلية، فيعيّن [إشعار HCCH للمادة 6](https://www.hcch.net/en/states/authorities/details3/?aid=1047) سلطات مختصة متعددة—وليست الخارجية وحدها: العدل (وكيل الوزارة والأمناء الإقليميون)، والتعليم، والصحة، وخدمة السجل المدني وتحديد الهوية، إضافة إلى الأشخاص المصرَّح لهم تحت تلك الوزارات. وتُصدِّق [صفحة أبوستيل وزارة العدل](https://www.minjusticia.gob.cl/conoce-mas-sobre-nuestro-servicio-de-apostilla/) الأدوات الموثَّقة وبعض نسخ المحاكم وسجل العقارات ووثائق خدمات العدل؛ ويتولى التعليم والصحة والسجل المدني فئاتهم. وتتولى الخارجية الوثائق الصادرة في الخارج والقنصلية، وتبقى مسار التصديق للوجهات غير الأطراف في الأبوستيل. وتشغّل تشيلي أيضاً أبوستيلاً إلكترونياً وسجلاً إلكترونياً للتحقق. والتصديق يؤكد التوقيع أو الختم لا المضمون—وليس تلقائياً لكل إيداع.",
      },
      {
        title: "التحقق من الهوية لدى Companies House",
        body: "[تطلب Companies House](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house) تحقق هوية المديرين وأصحاب السيطرة الجوهرية (PSC). اربط الهوية المتحقَّق منها بكل دور ذي صلة؛ فتحقق المدير لا يغني عن ربط منفصل لدور PSC حيث ينطبق. وليس كل مساهم تلقائياً صاحب سيطرة جوهرية. ويمكن لمقدّم خدمة شركات معتمد (ACSP) التحقق من أشخاص في أي بلد. وتدعم Eteform هذا المسار لجميع الجنسيات، بما في ذلك الجوازات بلا شريحة، رهناً بفحوصات المستندات—والموافقة غير مضمونة. وRUT ليس بديلاً عن جواز السفر. راجع [خدمة التحقق من الهوية](/identity-verification).",
      },
      {
        title: "الحسابات البنكية: مساعدة في الطلب لا ضمان للموافقة",
        body: "حيث يشمل باقتك WorldFirst، نساعدك في إعداد الطلب وتقديمه ضمن ذلك النطاق المتفق عليه. وتقرر WorldFirst الأهلية والعملات ومسارات الدفع؛ وقد تطلب مستندات إضافية أو ترفض. راجع [الباقات الحالية](/packages) لما هو مشمول.",
      },
      {
        title: "مثال افتراضي (وهمي)",
        body: "ماتيو، مصمم تجربة مستخدم متخيَّل في سانتياغو، يريد فوترة وكالات أوروبية عبر UK Ltd وهو مقيم في تشيلي. قبل التأسيس يسأل محاسباً تشيلياً عن مخاطر المنشأة الدائمة من قرارات تُتَّخذ في سانتياغو، وما إذا كانت الوقائع المحلية تتطلب RUT فقط أو SpA تشيلية عبر RES أو قيداً لشركة أجنبية أو Iniciación de Actividades، وكيف تُعالَج فواتير العملاء التشيليين مقابل الخارجيين—ثم يختار بين UK Ltd أو sociedad تشيلية أو مسار آخر. هذا يوضح عمليةً، لا حالة عميل ولا نتيجة موعودة.",
      },
      {
        title: "تواصل معنا قبل الدفع",
        body: "أخبرنا بنشاطك وإقامتك وعملائك ومسار الأموال المتوقع، وسنوضّح الخطوات وحدود مساعدتنا. راجع [الباقات الحالية](/packages). واتساب: +44 7418 316616 — [تواصل مع Eteform](https://wa.me/447418316616)",
      },
    ],
    sectionsEn: [
      {
        title: "RUT and Iniciación de Actividades are Chilean tax tools — not UK identity proof",
        body: "The [Rol Único Tributario (RUT)](https://www.sii.cl/servicios_online/1031-1032.html) is Chile's taxpayer number administered by SII. Online paths cover Chilean companies, foreign natural-person investors and [sociedades extranjeras](https://www.sii.cl/servicios_online/1031-1032.html). A RUT is not a passport substitute for Companies House and is not compulsory for UK formation or ACSP identity checks. [Iniciación de Actividades](https://www.sii.cl/contribuyentes/contribuyentes_individuales/chilenos_extranjero/iniciacion_de_actividades.htm) is the SII notice generally required when starting businesses or occupations that produce certain Chilean taxable income, including independent professional services. Persons domiciled abroad generally act through a Chile-resident representative. For a power granted abroad, the current SII page still instructs Chilean consular visa plus Ministry of Foreign Affairs legalisation and points to [Formulario 4415](https://www.sii.cl/formularios/imagen/4415.PDF). Chile's Hague Apostille Convention entry into force (30 August 2016) means a Chilean apostille from the correct domestic competent authority can authenticate many Chilean public documents between Apostille parties — but that does not mean SII automatically accepts every foreign-granted power with an apostille alone, or that the published consular/MinRel wording is obsolete for every filing. Confirm current acceptance with the SII office or adviser handling the filing. Dependent employees and mere partners of companies that are not foreign-company permanent establishments need not file Iniciación for those roles alone. None of this is a UK formation step. Enter your name exactly as on the Latin-script data page of your issued passport. Compare it with the machine-readable zone. Flag differences with cédula, RUT extracts or Chilean bank statements early; never edit a document image to force a match.",
      },
      {
        title: "Chilean sociedad or agencia, or UK Ltd?",
        body: "A Chilean sociedad constituted through [RES / Tu Empresa en un Día](https://www.registrodeempresasysociedades.cl/) (or the ordinary notarial regime) is a Chilean company with Chilean articles and filings. That portal is Chile's official electronic company register — not a substitute for UK Companies House. RES notes that representing a Chilean company as administrator, manager or director generally requires Chilean nationality or a foreigner with definitive or temporary visa allowing lawful activity; some visa classes cannot represent. A UK Ltd appointment does not create those rights. Separately, Chilean tax law addresses agencias, sucursales u otras formas de establecimientos permanentes of foreign enterprises operating in Chile. [SII jurisprudence](https://www.sii.cl/pagina/jurisprudencia/adminis/2016/renta/ja3217.htm) notes the Income Tax Law exemplifies agencies, branches, offices and representatives and looks at whether an agent in Chile can conclude or close business for the foreign principal. A UK Ltd for overseas contracts does not, by itself, create a Chilean permanent establishment or force every Chile-resident founder into foreign-company RUT enrolment — ask a Chilean adviser. Municipal patente and industry permits sit outside this UK package.",
      },
      {
        title: "Tax residence and the UK–Chile treaty — separate from the certificate",
        body: "Whether a company or founder is taxed in Chile depends on Chilean tax rules and the facts — management place, income source and personal domicile or residence — not on invoices merely issuing from a UK Ltd. Living in Chile as a director does not automatically make every UK company a Chilean-resident taxpayer or a permanent establishment. Personal tax residence is separate from the company's position. The [UK–Chile tax treaty collection](https://www.gov.uk/government/publications/chile-tax-treaties) includes the 2003 Double Taxation Convention (in force; effective 1 January 2005 for the taxes listed there) and 2022 MLI synthesised text; this page does not decide your treaty outcome. Get independent Chilean tax advice before you incorporate.",
      },
      {
        title: "Directors, UK registered office and work rights",
        body: "[UK company directors may live outside the UK](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries), but the company still needs a physical [UK registered office](https://www.gov.uk/limited-company-formation/company-address). Chilean residence is not a Companies House requirement. A UK company creates neither Chilean residence nor work rights, and a directorship grants no UK visa.",
      },
      {
        title: "Apostilles between the UK and Chile",
        body: "The UK and Chile are both parties to the [Apostille Convention](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41) (in force for Chile since 30 August 2016 — Hague 1961 Apostille, not a separate Nairobi instrument). UK public documents go through the [FCDO legalisation service](https://www.gov.uk/get-document-legalised). For Chilean public documents, [HCCH Art.6](https://www.hcch.net/en/states/authorities/details3/?aid=1047) designates multiple competent authorities — not Foreign Affairs alone: Justice (Under-Secretary and regional ministerial secretaries), Education, Health and Civil and Identification Registration Service, plus authorised persons under those ministries. The [Ministry of Justice apostille page](https://www.minjusticia.gob.cl/conoce-mas-sobre-nuestro-servicio-de-apostilla/) covers notarised instruments and certain court, property-registry and Justice-service documents; Education, Health and Registro Civil handle their own classes. Foreign Affairs handles foreign-issued and consular documents and remains legalisation for non-Apostille destinations. Chile also runs an e-Apostille / e-Register. Authentication confirms a signature or seal, not content — and is not automatic for every filing.",
      },
      {
        title: "Identity verification for Companies House",
        body: "[Companies House requires](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house) directors and people with significant control (PSCs) to verify their identity. Link the verified identity to each relevant role; director verification does not replace a separate PSC linkage where that role applies. Not every shareholder is automatically a PSC. An authorised corporate service provider (ACSP) can verify people in any country. Eteform supports that route for all nationalities, including chipless passports, subject to document checks — approval is not guaranteed. A RUT is not a passport substitute. See [identity verification](/identity-verification).",
      },
      {
        title: "Banking: help with the application, not a guarantee",
        body: "Where WorldFirst is included in your package, we help prepare and submit the application within that agreed scope. WorldFirst decides eligibility, currencies and payment routes; it may request more documents or decline. Check the [current packages](/packages).",
      },
      {
        title: "Hypothetical example (fictitious)",
        body: "Mateo, an imaginary UX contractor in Santiago, wants to bill European agencies through a UK Ltd while living in Chile. Before incorporating, Mateo asks a Chilean accountant about permanent-establishment risk from Santiago decisions, whether a RUT-only path, Chilean SpA via RES, foreign-company inscription or Iniciación fits, and how Chilean versus overseas invoices should be treated — then chooses a path. This illustrates a process, not a client case or promised result.",
      },
      {
        title: "Talk to us before you pay",
        body: "Tell us about your activity, residence, clients and money flow, and we will explain the steps and the limits of our help. Check the [current packages](/packages). WhatsApp: +44 7418 316616 — [Contact Eteform](https://wa.me/447418316616)",
      },
    ],
    faqsAr: [
      {
        id: "chile-copy-faq-1",
        question: "إذا أدِرْتُ UK Ltd من سانتياغو، هل تُفرض عليها الضريبة في تشيلي؟",
        answer: "قد يحدث ذلك بحسب الوقائع. تنظر الضريبة التشيلية إلى الموطن والإقامة والمصدر ومفاهيم المنشأة الدائمة وفق نمط النشاط الفعلي. وإقامة المؤسس في تشيلي لا تجعل تلقائياً كل شركة بريطانية خاضعة للضريبة التشيلية أو منشأة دائمة. احصل على استشارة ضريبية تشيلية مستقلة قبل التأسيس.",
      },
      {
        id: "chile-copy-faq-2",
        question: "هل تمنحني UK Ltd رقماً RUT أو تغني عن Empresa en un Día؟",
        answer: "لا. RUT رقم دافع ضرائب تشيلي لدى SII. وRES / Tu Empresa en un Día تؤسس الشركات التشيلية. وUK Ltd ليست أياً منهما ولا تغني عن ذلك السجل التشيلي.",
      },
      {
        id: "chile-copy-faq-3",
        question: "هل أحتاج Iniciación de Actividades لـCompanies House؟",
        answer: "لا. Iniciación de Actividades إخطار ضريبي تشيلي لدى SII. وتأسيس بريطانيا وفحوصات ACSP تستخدمان إثبات الجواز—ولا نعدّ RUT أو Iniciación إلزاميين لتلك الخطوات البريطانية.",
      },
      {
        id: "chile-copy-faq-4",
        question: "إذا أسّستُ UK Ltd، هل ما زلت أحتاج agencia تشيلية أو RUT لشركة أجنبية؟",
        answer: "ربما، إذا أنشأت وقائعك التشيلية منشأة دائمة أو حالة قيد أخرى لدى SII—مثل وكيل في تشيلي مخوَّل بإبرام الأعمال لصالح الشركة الأجنبية. فتأسيس UK Ltd لعمل خارجي لا يجيب بذاته—راجع مستشاراً تشيلياً حول وقائعك.",
      },
      {
        id: "chile-copy-faq-5",
        question: "هل ما زالت المستندات التشيلية لبريطانيا تحتاج تصديقاً سفارياً؟",
        answer: "للأوراق العامة المشمولة بين أطراف الأبوستيل، يحلّ أبوستيل من السلطة التشيلية المختصة الصحيحة (العدل أو التعليم أو الصحة أو السجل المدني بحسب جهة الإصدار—وليست الخارجية وحدها للوثائق العامة المحلية) محل التصديق القنصلي. والمستندات البريطانية عبر FCDO. أكّد الجهة المستلمة وجهة الإصدار أولاً.",
      },
      {
        id: "chile-copy-faq-6",
        question: "هل تضمن الباقة حساب WorldFirst؟",
        answer: "لا. حيث يشمل باقتك WorldFirst، نساعد في الطلب. ويقرر المزود الأهلية والخدمات المتاحة. راجع الباقات الحالية لمعرفة ما هو مشمول.",
      },
    ],
    faqsEn: [
      {
        id: "chile-copy-faq-1",
        question: "If I run my UK Ltd from Santiago, is the company taxed in Chile?",
        answer: "It might be, depending on the facts. Chilean tax looks at domicile, residence, source and permanent-establishment concepts on the actual activity pattern. A founder living in Chile does not automatically make every UK company a Chilean taxpayer or PE. Get independent Chilean tax advice before you incorporate.",
      },
      {
        id: "chile-copy-faq-2",
        question: "Does a UK Ltd give me a RUT or replace Empresa en un Día?",
        answer: "No. A RUT is a Chilean taxpayer number with SII. RES / Tu Empresa en un Día constitutes Chilean companies. A UK Ltd is neither and does not replace that Chilean register.",
      },
      {
        id: "chile-copy-faq-3",
        question: "Do I need Iniciación de Actividades for Companies House?",
        answer: "No. Iniciación de Actividades is an SII Chilean tax notice. UK formation and ACSP checks use passport evidence — we do not treat RUT or Iniciación as compulsory for those UK steps.",
      },
      {
        id: "chile-copy-faq-4",
        question: "If I form a UK Ltd, do I still need a Chilean agencia or foreign-company RUT?",
        answer: "Possibly, if your Chilean facts create a permanent establishment or other SII enrolment — for example an agent in Chile authorised to conclude business for the foreign company. A UK Ltd for overseas work does not by itself answer it — ask a Chilean adviser.",
      },
      {
        id: "chile-copy-faq-5",
        question: "Do Chilean documents for the UK still need embassy legalisation?",
        answer: "For covered public documents between Apostille parties, an apostille from the correct Chilean competent authority (Justice, Education, Health or Registro Civil by issuer — not Foreign Affairs alone for domestic public documents) replaces consular legalisation. UK documents use FCDO. Confirm the recipient and issuer first.",
      },
      {
        id: "chile-copy-faq-6",
        question: "Does the package guarantee a WorldFirst account?",
        answer: "No. Where WorldFirst is in your package, we help with the application. The provider decides eligibility and services. Check the current packages for what is included.",
      },
    ],
  },

  colombia: {
    h1Ar: "شركة UK Ltd من كولومبيا: نظامان منفصلان بين DIAN وCompanies House",
    h1En: "Forming a UK company from Colombia: DIAN and Companies House are different systems",
    metaAr: "تفكّر في تأسيس UK Ltd وأنت في كولومبيا؟ تعرّف على فرق RUT وNIT لدى DIAN عن جواز السفر، ومسار sucursal لدى Cámara de Comercio، وتصريحات الصرف لدى BanRep، وأبوستيل Cancillería، ومعاهدة الضرائب البريطانية–الكولومبية.",
    metaEn: "Forming a UK Ltd while living in Colombia? Understand DIAN RUT and NIT versus passport identity, Cámara de Comercio foreign-branch tracks, BanRep FX declarations, Cancillería apostille and the UK–Colombia tax treaty.",
    leadAr: "قد يفكر مؤسس برمجيات SaaS في بوغوتا يفوتر لعملاء في الخارج، ومطوّر مستقل في ميديلين بعملاء مختلطين، وبائع في كالي يركّز على السوق الكولومبي، في تأسيس شركة بريطانية خاصة محدودة. أسئلتهم الكولومبية مختلفة، ولا تجيب شهادة التأسيس البريطانية وحدها عن أي منها. شركة UK Ltd يمكنها توقيع العقود وإصدار الفواتير، لكنها لا تُنشئ [RUT](https://www.dian.gov.co/tramitesservicios/tramites-y-servicios/tributarios/Paginas/RUT.aspx) أو [NIT](https://www.dian.gov.co/tramitesservicios/tramites-y-servicios/tributarios/Paginas/RUT.aspx) لدى [DIAN](https://www.dian.gov.co/)، ولا تُقيد فرعاً لشركة أجنبية (sucursal) لدى [Cámara de Comercio](https://www.minjusticia.gov.co/programas-co/LegalApp/Paginas/Que-hacer-para-realizar-la-apertura-de-la-sucursal-de-una-sociedad-extranjera-en-Colombia.aspx)، ولا تحسم وحدها الضريبة الكولومبية إذا اتُّخذت القرارات أو نُفِّذ العمل من كولومبيا. لذلك نبدأ في Eteform بمكان إقامتك، ومكان اتخاذ القرارات، وهوية عملائك، ومسار الأموال. راجع [الباقات الحالية](/packages) و[التحقق من الهوية](/identity-verification) قبل الدفع. هذه الصفحة معلومات عامة وليست استشارة ضريبية أو قانونية شخصية.",
    leadEn: "A Bogotá SaaS founder billing overseas customers, a Medellín freelance developer with mixed clients, and a Cali seller focused on the Colombian market may all consider a UK private limited company. Their Colombian questions differ. A UK certificate answers none of them on its own. A UK Ltd can sign contracts and issue invoices. It does not create a [RUT](https://www.dian.gov.co/tramitesservicios/tramites-y-servicios/tributarios/Paginas/RUT.aspx) or [NIT](https://www.dian.gov.co/tramitesservicios/tramites-y-servicios/tributarios/Paginas/RUT.aspx) with [DIAN](https://www.dian.gov.co/), does not enrol a foreign-company branch (sucursal) at a [Cámara de Comercio](https://www.minjusticia.gov.co/programas-co/LegalApp/Paginas/Que-hacer-para-realizar-la-apertura-de-la-sucursal-de-una-sociedad-extranjera-en-Colombia.aspx), and does not by itself settle Colombian tax when decisions or work sit in Colombia. Eteform starts with where you live, where decisions are made, who your clients are and how money moves. Compare the [current packages](/packages) and [identity verification](/identity-verification) before you pay. This page is general information, not personal tax or legal advice.",
    sectionsAr: [
      {
        title: "RUT وNIT أداتان ضريبيتان كولومبيتان—وليسا إثبات هوية بريطانياً",
        body: "تدير DIAN [RUT](https://www.dian.gov.co/tramitesservicios/tramites-y-servicios/tributarios/Paginas/RUT.aspx) لتحديد الأشخاص والكيانات ذات الالتزامات أمامها وتحديد موقعهم وتصنيفهم. أما [NIT](https://www.dian.gov.co/tramitesservicios/tramites-y-servicios/tributarios/Paginas/RUT.aspx) فهو الرقم الفريد المستخدم للإقرارات الضريبية والجمركية ومراقبة الصرف في كولومبيا. ولكثير من الأشخاص الطبيعيين يرتبط NIT برقم الهوية الوطنية (cédula) (وغالباً يُعرض مع رقم تحقق)—وهذا لا يجعله رقم جواز سفر، وليس رقم جواز كل كولومبي. وRUT/NIT ليسا بديلاً عن جواز السفر لدى Companies House، ولا يُطلبان لتأسيس الشركة البريطانية أو فحوصات هوية ACSP. وقد يحتاج الأجانب والشركات الأجنبية مع ذلك إلى قيد في RUT عندما تنطبق التزامات ضريبية أو جمركية كولومبية—بما فيها، حيث ينطبق، الدخل من مصدر وطني غير منسوب إلى منشأة دائمة أو فرع في كولومبيا. وفروع الشركات الأجنبية الملزمة أمام DIAN يجب قيدها أيضاً. وليس أيٌّ من ذلك خطوة هوية بريطانية. اكتب اسمك كما في صفحة البيانات بالحروف اللاتينية في جوازك الصادر، وقارنه بالمنطقة المقروءة آلياً، وأخبرنا مبكراً بأي اختلاف مع cédula أو مستخرج RUT أو كشف حساب كولومبي. ولا تعدّل صورة مستند لتتطابق الأسماء.",
      },
      {
        title: "شركة كولومبية محلية، أو مسار فرع أجنبي لدى الغرفة التجارية، أو UK Ltd؟",
        body: "تُنشأ sociedad كولومبية (مثل SAS أو غيرها) بموجب قانون الشركات الكولومبي وتُسجَّل محلياً. أما UK Ltd فشركة بريطانية في سجل Companies House. وإنشاء إحداهما لا يُنشئ الأخرى. وتنص إرشادات LegalApp الرسمية على أن الشركة المكوَّنة في الخارج التي تريد مزاولة أعمال دائمة في كولومبيا يجب أن تفتح sucursal—منشأة تجارية بلا شخصية قانونية منفصلة عن الشركة الأجنبية—بتوثيق قرار الافتتاح لدى كاتب عدل ثم إتمام matrícula mercantil لدى Cámara de Comercio ذات الاختصاص حيث ستجري النشاط. ويغطي القرار الأعمال ورأس المال المخصَّص والموطن والمدة وممثّلاً عاماً (mandatario) مع بدلاء ومراجعاً نظامياً (revisor fiscal) يجب أن يقيم إقامة دائمة في كولومبيا. وشرط الجنسية الكولومبية لذلك الممثّل ينطبق فقط عندما يكون النشاط خدمة عامة أو نشاطاً مُعلَناً ذا أهمية للأمن الوطني—وليس قاعدة عامة لكل مدير بريطاني. ويمكن بدلاً من ذلك تأسيس شركة كولومبية جديدة. فتأسيس UK Ltd لعقود خارجية لا يُجبر بذاته كل مؤسس مقيم في كولومبيا على قيد فرع أجنبي لدى الغرفة—راجع مستشاراً كولومبياً حول عملياتك المحلية. والتراخيص البلدية خارج هذه الباقة البريطانية.",
      },
      {
        title: "الضريبة وSuperintendencia de Sociedades والصرف—وقائع في كولومبيا",
        body: "تنظر الضريبة الكولومبية إلى الوقائع—مكان الإدارة ومصدر الدخل الوطني وما إذا وُجدت [منشأة دائمة أو فرع](https://normograma.dian.gov.co/dian/compilacion/docs/oficio_dian_905180_2021.htm)—لا إلى مجرد إصدار فواتير من UK Ltd. وإقامة المدير في كولومبيا لا تجعل تلقائياً كل شركة بريطانية مقيمة ضريبياً هناك أو منشأة دائمة. وإقامة المؤسس الشخصية منفصلة عن وضع الشركة. وتشمل مواد DIAN أماكن عمل ثابتة ووكلاء معيَّنين يبرمون عادة عقوداً ملزمة؛ وتُستثنى الأنشطة التحضيرية أو المساعدة البحتة. وتتضمن [مجموعة معاهدات الضرائب بين بريطانيا وكولومبيا](https://www.gov.uk/government/publications/colombia-tax-treaties) اتفاقية الازدواج الضريبي لعام 2016، السارية منذ 13 كانون الأول/ديسمبر 2019 (آثار من 2020 وفق GOV.UK)؛ وهذه الصفحة لا تحسم نتيجتك. احصل على استشارة ضريبية كولومبية مستقلة قبل التأسيس. وإشراف [Superintendencia de Sociedades](https://www.supersociedades.gov.co/web/supervision-societaria/grupo-de-inspeccion-vigilancia-y-control) (تفتيش/رقابة/تحكم) على الشركات التجارية والمؤسسات الفردية وفروع الشركات الأجنبية مشروط بمحفّزات قانونية—وليس تلقائياً لكل UK Ltd لمؤسس كولومبي. ويتطلب إطار الصرف لدى BanRep تقديم declaración de cambio (بيانات دنيا) عبر وسطاء سوق الصرف المصرَّح لهم (IMC) أو حسابات التعويض عند تمرير العمليات عبر سوق الصرف؛ وهذا واجب معلوماتي وليس تفويضاً مصرفياً، والوصول إلى سوق الصرف نفسه يبقى مشروطاً بالوسيط. وUK Ltd لا تتجاوز تلك القواعد.",
      },
      {
        title: "المديرون والمكتب المسجَّل البريطاني وحق العمل",
        body: "[يجوز أن يقيم مديرو الشركات البريطانية خارج بريطانيا](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries)، لكن الشركة تحتاج مع ذلك إلى [مكتب مسجَّل بريطاني](https://www.gov.uk/limited-company-formation/company-address) فعلي مناسب. وإقامة كولومبيا ليست شرطاً لدى Companies House. فالشركة البريطانية لا تمنح إقامة كولومبية ولا حق عمل، كما لا يمنح منصب المدير تأشيرة بريطانية.",
      },
      {
        title: "الأبوستيل بين بريطانيا وكولومبيا",
        body: "بريطانيا وكولومبيا طرفان في [اتفاقية الأبوستيل](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41) (سارية لكولومبيا منذ 30 كانون الثاني/يناير 2001). وتُصدَّق الأوراق البريطانية العامة عبر [خدمة التصديق لدى FCDO](https://www.gov.uk/get-document-legalised). أما الأوراق العامة الكولومبية، فيعيّن [إشعار HCCH للمادة 6](https://www.hcch.net/en/states/authorities/details3/?aid=363) وزارة الخارجية—تنسيق الأبوستيل والتصديقات. وتشغّل Cancillería [منصة أبوستيل وتصديق إلكترونية كاملة](https://www.cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/apostilla-y-legalizacion-en-linea) مع سجل إلكتروني. وبين أطراف الاتفاقية، يكفي أبوستيل كولومبي عادةً للمستندات العامة المشمولة الموجَّهة إلى بريطانيا عندما تتأهل فئة المستند—فأكّد القناة والمستلم أولاً. والتصديق يؤكد التوقيع أو الختم لا المضمون.",
      },
      {
        title: "التحقق من الهوية لدى Companies House",
        body: "[تطلب Companies House](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house) تحقق هوية المديرين وأصحاب السيطرة الجوهرية (PSC). اربط الهوية المتحقَّق منها بكل دور ذي صلة؛ فتحقق المدير لا يغني عن ربط منفصل لدور PSC حيث ينطبق. وليس كل مساهم تلقائياً صاحب سيطرة جوهرية. ويمكن لمقدّم خدمة شركات معتمد (ACSP) التحقق من أشخاص في أي بلد. وتدعم Eteform هذا المسار لجميع الجنسيات، بما في ذلك الجوازات بلا شريحة، رهناً بفحوصات المستندات—والموافقة غير مضمونة. وRUT أو NIT ليسا بديلاً عن جواز السفر. راجع [خدمة التحقق من الهوية](/identity-verification).",
      },
      {
        title: "الحسابات البنكية: مساعدة في الطلب لا ضمان للموافقة",
        body: "حيث يشمل باقتك WorldFirst، نساعدك في إعداد الطلب وتقديمه ضمن ذلك النطاق المتفق عليه. وتقرر WorldFirst الأهلية والعملات ومسارات الدفع؛ وقد تطلب مستندات إضافية أو ترفض. راجع [الباقات الحالية](/packages) لما هو مشمول.",
      },
      {
        title: "مثال افتراضي (وهمي)",
        body: "أندريس، مؤسس SaaS متخيَّل في بوغوتا، يريد فوترة عملاء في الخارج عبر UK Ltd وهو مقيم في كولومبيا. قبل التأسيس يسأل مستشاراً ضريبياً كولومبياً عن مخاطر المنشأة الدائمة من قرارات تُتَّخذ في بوغوتا، وما إذا كانت الوقائع تناسب مساراً عبر RUT فقط أو SAS كولومبية أو matrícula لفرع أجنبي لدى الغرفة، وكيف تتفاعل تصريحات BanRep للصرف مع مدفوعات العملاء الواردة—ثم يختار مساراً. هذا يوضح عمليةً، لا حالة عميل ولا نتيجة موعودة.",
      },
      {
        title: "تواصل معنا قبل الدفع",
        body: "أخبرنا بنشاطك وإقامتك وعملائك ومسار الأموال المتوقع، وسنوضّح الخطوات وحدود مساعدتنا. راجع [الباقات الحالية](/packages). واتساب: +44 7418 316616 — [تواصل مع Eteform](https://wa.me/447418316616)",
      },
    ],
    sectionsEn: [
      {
        title: "RUT and NIT are Colombian tax tools — not UK identity proof",
        body: "DIAN administers the [RUT](https://www.dian.gov.co/tramitesservicios/tramites-y-servicios/tributarios/Paginas/RUT.aspx) to identify, locate and classify persons and entities with DIAN obligations. The [NIT](https://www.dian.gov.co/tramitesservicios/tramites-y-servicios/tributarios/Paginas/RUT.aspx) is the unique number used for Colombian tax, customs and FX-control filings. For many natural persons the NIT is linked to the cédula (often shown with a verification digit) — that does not make it a passport number, and it is not every Colombian passport number. A RUT/NIT is not a passport substitute for Companies House and is not compulsory for UK formation or ACSP identity checks. Foreign persons and foreign companies may still need RUT enrolment when Colombian tax, customs or related duties apply — including, where relevant, national-source income not attributable to a Colombian permanent establishment or branch. Foreign-company branches that are DIAN obligation-holders must also enrol. None of that is a UK identity step. Enter your name exactly as on the Latin-script data page of your issued passport. Compare it with the machine-readable zone. Flag differences with cédula, RUT extracts or Colombian bank statements early; never edit a document image to force a match.",
      },
      {
        title: "Colombian company, Cámara foreign-branch track, or UK Ltd?",
        body: "A Colombian sociedad (for example an SAS or other local company) is formed under Colombian corporate law and registered locally. A UK Ltd is a British company on the Companies House register. Creating one does not create the other. Colombia's LegalApp guidance states that a company constituted abroad that wants to do business permanently in Colombia must open a sucursal (a commercial establishment without separate personality from the foreign company): notarise the opening decision, then complete matrícula mercantil at the Cámara de Comercio where the activity will run. The resolution covers the businesses, assigned capital, domicile, duration, a general attorney (mandatario) with substitutes, and a statutory auditor (revisor fiscal) who must reside permanently in Colombia. A Colombian-nationality rule for that attorney applies only for public-service or national-security activities — not a blanket rule for every UK director. Founders may instead form a new Colombian company. A UK Ltd for overseas contracts does not, by itself, force Cámara foreign-branch inscription — ask a Colombian adviser. Municipal licences sit outside this UK package.",
      },
      {
        title: "Tax, Superintendencia de Sociedades and FX — facts in Colombia",
        body: "Colombian tax looks at the facts — management place, national-source income and whether a [permanent establishment or branch](https://normograma.dian.gov.co/dian/compilacion/docs/oficio_dian_905180_2021.htm) exists — not on invoices merely issuing from a UK Ltd. Living in Colombia as a director does not automatically make every UK company a Colombian-resident taxpayer or PE. Personal tax residence is separate. DIAN materials include fixed places of business and certain dependent agents who habitually conclude binding contracts; purely preparatory or auxiliary activity is carved out. The [UK–Colombia treaty collection](https://www.gov.uk/government/publications/colombia-tax-treaties) includes the 2016 Double Taxation Convention, in force from 13 December 2019 (effects from 2020 as listed on GOV.UK); this page does not decide your outcome. Get independent Colombian tax advice before you incorporate. [Superintendencia de Sociedades](https://www.supersociedades.gov.co/web/supervision-societaria/grupo-de-inspeccion-vigilancia-y-control) inspection, vigilance and control over commercial companies, sole proprietorships and foreign-company branches is conditional on legal triggers — not automatic for every UK Ltd with a Colombian founder. BanRep's FX framework requires a declaración de cambio (minimum data) through authorised FX-market intermediaries (IMC) or compensation accounts when operations are channelled through the FX market; that is an information duty, not bank authorisation, and FX-market access itself remains conditional on the intermediary. A UK Ltd does not bypass those rules.",
      },
      {
        title: "Directors, UK registered office and work rights",
        body: "[UK company directors may live outside the UK](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries), but the company still needs an appropriate physical [UK registered office](https://www.gov.uk/limited-company-formation/company-address). Colombian residence is not a Companies House requirement. A UK company creates neither Colombian residence nor a right to work, and a directorship grants no UK visa.",
      },
      {
        title: "Apostilles between the UK and Colombia",
        body: "The UK and Colombia are both parties to the [Apostille Convention](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41) (in force for Colombia since 30 January 2001). UK public documents go through the [FCDO legalisation service](https://www.gov.uk/get-document-legalised). For Colombian public documents, [HCCH Art.6](https://www.hcch.net/en/states/authorities/details3/?aid=363) designates the Ministry of Foreign Affairs — Apostille Coordination and Legalizations. Cancillería runs a fully online [apostille and legalisation platform](https://www.cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/apostilla-y-legalizacion-en-linea) with an e-Register. Between Apostille parties, a Colombian apostille is generally legally sufficient for covered public documents destined for the UK when the class qualifies — confirm the channel and recipient first. Authentication confirms a signature or seal, not content.",
      },
      {
        title: "Identity verification for Companies House",
        body: "[Companies House requires](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house) directors and people with significant control (PSCs) to verify their identity. Link the verified identity to each relevant role; verifying as a director does not replace a separate PSC linkage where that role applies. Not every shareholder is automatically a PSC. An authorised corporate service provider (ACSP) can verify people in any country. Eteform supports that route for all nationalities, including passports without a chip, subject to document checks — approval is not guaranteed. A RUT or NIT is not a passport substitute. See our [identity verification service](/identity-verification).",
      },
      {
        title: "Banking: help with the application, not a guarantee",
        body: "Where WorldFirst is included in your package, we help prepare and submit the application within that agreed scope. WorldFirst decides eligibility, currencies and payment routes; it may request more documents or decline. Check the [current packages](/packages) for what is included.",
      },
      {
        title: "Hypothetical example (fictitious)",
        body: "Andrés, an imaginary Bogotá SaaS founder, wants to bill overseas customers through a UK Ltd while living in Colombia. Before incorporating, Andrés asks a Colombian tax adviser about permanent-establishment risk from Bogotá decisions, whether a DIAN RUT-only path, Colombian SAS or Cámara foreign-branch matrícula fits, and how BanRep declaraciones de cambio interact with inbound payments — then chooses a path. This illustrates a process, not a client case or promised result.",
      },
      {
        title: "Talk to us before you pay",
        body: "Tell us about your activity, residence, clients and expected money flow, and we will explain the steps and the limits of our help. Check our [current packages](/packages). WhatsApp: +44 7418 316616 — [Contact Eteform](https://wa.me/447418316616)",
      },
    ],
    faqsAr: [
      {
        id: "colombia-copy-faq-1",
        question: "إذا أدِرْتُ UK Ltd من بوغوتا، هل تُفرض عليها الضريبة في كولومبيا؟",
        answer: "قد يحدث ذلك بحسب الوقائع—أين تُتَّخذ القرارات، وما النشاط في كولومبيا، وكيف تنطبق مفاهيم المنشأة الدائمة ومصدر الدخل الوطني لدى DIAN. وإقامة المدير في كولومبيا لا تجعل تلقائياً كل شركة بريطانية مقيمة ضريبياً هناك. احصل على استشارة ضريبية كولومبية مستقلة قبل التأسيس.",
      },
      {
        id: "colombia-copy-faq-2",
        question: "هل تمنحني UK Ltd رقماً RUT/NIT أو تغني عن شركة كولومبية؟",
        answer: "لا. RUT/NIT نظام تعريف ضريبي كولومبي لدى DIAN. والشركة الكولومبية تُنشأ بموجب قانون الشركات الكولومبي والسجلات المحلية. وUK Ltd ليست أياً منهما.",
      },
      {
        id: "colombia-copy-faq-3",
        question: "هل يكفي NIT أو RUT لفحوصات الهوية لدى Companies House؟",
        answer: "لا. استخدم اسم جواز السفر بالحروف اللاتينية وإثبات الجواز. NIT معرّف ضريبي كولومبي (غالباً مرتبط بالـcédula للأشخاص الطبيعيين)؛ وليس بديلاً عن الجواز، وليس رقم كل جواز، ولا يُطلب لفحوصات التأسيس البريطانية.",
      },
      {
        id: "colombia-copy-faq-4",
        question: "هل يجب قيد شركتي البريطانية كفرع أجنبي لدى Cámara de Comercio؟",
        answer: "فقط إذا دخلت وقائعك مسار الأعمال الدائمة في كولومبيا—افتتاح موثَّق، ورأس مال مخصَّص، وممثّل محلي، وmatrícula mercantil لدى الغرفة المختصة. فتأسيس UK Ltd لعمل خارجي لا يجيب بذاته—راجع مستشاراً كولومبياً حول وقائعك.",
      },
      {
        id: "colombia-copy-faq-5",
        question: "هل ما زالت المستندات بين كولومبيا وبريطانيا تحتاج تصديقاً قنصلياً؟",
        answer: "للأوراق العامة المشمولة، يحلّ أبوستيل من Cancillería (وزارة الخارجية) محل التصديق القنصلي بين أطراف الاتفاقية. والمستندات البريطانية عبر FCDO. أكّد مع الجهة المستلمة قبل الطلب.",
      },
      {
        id: "colombia-copy-faq-6",
        question: "هل تأتي موافقة WorldFirst مع الباقة؟",
        answer: "لا. حيث يشمل باقتك WorldFirst، نساعد في الطلب. ويقرر المزود الأهلية والخدمات المتاحة. راجع الباقات الحالية لمعرفة ما هو مشمول.",
      },
    ],
    faqsEn: [
      {
        id: "colombia-copy-faq-1",
        question: "If I manage my UK Ltd from Bogotá, is it taxed in Colombia?",
        answer: "It might be, depending on the facts — where decisions are taken, what activity happens in Colombia and how DIAN permanent-establishment and national-source concepts apply. A director living in Colombia does not automatically make every UK company a Colombian-resident taxpayer. Get independent Colombian tax advice before you incorporate.",
      },
      {
        id: "colombia-copy-faq-2",
        question: "Does a UK Ltd give me a RUT/NIT or replace a Colombian company?",
        answer: "No. The RUT/NIT pair is Colombia's DIAN tax identification system. A Colombian company is formed under Colombian corporate law and local registries. A UK Ltd is neither.",
      },
      {
        id: "colombia-copy-faq-3",
        question: "Is my NIT or RUT enough for Companies House identity checks?",
        answer: "No. Use the Latin-script passport name and passport evidence. A NIT is a Colombian tax identifier (often linked to the cédula for natural persons); it is not a passport substitute, not every passport number, and is not compulsory for UK formation checks.",
      },
      {
        id: "colombia-copy-faq-4",
        question: "Do I need to register my UK company as a foreign sucursal at a Cámara de Comercio?",
        answer: "Only if your facts involve permanent business in Colombia under the commercial-code foreign-branch track — notarised opening, assigned capital, local mandatario and matrícula mercantil at the competent Cámara. A UK Ltd for overseas work does not by itself answer it — get Colombian advice on your facts.",
      },
      {
        id: "colombia-copy-faq-5",
        question: "Do documents between Colombia and the UK still need consular legalisation?",
        answer: "For covered public documents, an apostille from Cancillería (Ministry of Foreign Affairs) replaces consular legalisation between Apostille parties. UK documents use the FCDO service. Confirm with the recipient before you order.",
      },
      {
        id: "colombia-copy-faq-6",
        question: "Does WorldFirst approval come with the package?",
        answer: "No. Where WorldFirst is in your package, we help with the application. The provider decides eligibility and available services. Check the current packages for what is included.",
      },
    ],
  },

  peru: {
    h1Ar: "شركة UK Ltd من بيرو: نظامان منفصلان بين SUNAT وCompanies House",
    h1En: "Forming a UK company from Peru: SUNAT and Companies House are different systems",
    metaAr: "تفكّر في تأسيس UK Ltd وأنت في بيرو؟ تعرّف على فرق RUC لدى SUNAT عن جواز السفر، ومسار الشركة المحلية مقابل sucursal الأجنبية لدى SUNARP، وواقع الصرف، وأبوستيل وزارة الخارجية، واتفاقية الضرائب البريطانية–البيروفية السارية.",
    metaEn: "Forming a UK Ltd while living in Peru? Understand SUNAT RUC versus passport identity, SUNARP local company versus foreign branch, BCRP FX reality, MFA apostille and the UK–Peru tax convention now in force.",
    leadAr: "قد تفكر وكالة رقمية مستقلة في ليما تفوتر لعملاء في الخارج، ومستقل في أريكويبا يصدّر خدماته، ومؤسس يبني مشروعاً موجَّهاً إلى السوق البيروفي، في تأسيس شركة بريطانية خاصة محدودة. أسئلتهم البيروفية مختلفة، ولا تجيب شهادة التأسيس البريطانية وحدها عن أي منها. شركة UK Ltd يمكنها توقيع العقود وإصدار الفواتير، لكنها لا تُنشئ [RUC](https://www.gob.pe/284-inscripcion-en-el-ruc) لدى [SUNAT](https://www.sunat.gob.pe/)، ولا [تكوّن شركة بيروفية](https://www.gob.pe/269-registro-o-constitucion-de-empresa) عبر المسار العدلي و[SUNARP](https://www.sunarp.gob.pe/)، ولا تفتح بذاتها فرعاً لشركة أجنبية (sucursal) في بيرو، ولا تحسم الضريبة البيروفية إذا اتُّخذت القرارات أو نُفِّذ العمل من بيرو. لذلك نبدأ في Eteform بمكان إقامتك، ومكان اتخاذ القرارات، وهوية عملائك، ومسار الأموال. راجع [الباقات الحالية](/packages) و[التحقق من الهوية](/identity-verification) قبل الدفع. هذه الصفحة معلومات عامة وليست استشارة ضريبية أو قانونية شخصية.",
    leadEn: "A Lima independent digital agency billing overseas clients, an Arequipa freelancer exporting services, and a founder building a Peru-facing startup may all consider a UK private limited company. Their Peruvian questions differ. A UK certificate answers none of them on its own. A UK Ltd can sign contracts and issue invoices. It does not create a [Registro Único de Contribuyentes (RUC)](https://www.gob.pe/284-inscripcion-en-el-ruc) with [SUNAT](https://www.sunat.gob.pe/), does not [constitute a Peruvian company](https://www.gob.pe/269-registro-o-constitucion-de-empresa) through the notarial and [SUNARP](https://www.sunarp.gob.pe/) path, does not by itself open a foreign-company branch (sucursal) in Peru, and does not settle Peruvian tax when decisions or work sit in Peru. Eteform starts with where you live, where decisions are made, who your clients are and how money moves. Compare the [current packages](/packages) and [identity verification](/identity-verification) before you pay. This page is general information, not personal tax or legal advice.",
    sectionsAr: [
      {
        title: "RUC معرّف ضريبي بيروفي—وليس إثبات هوية بريطانياً",
        body: "[RUC](https://www.gob.pe/284-inscripcion-en-el-ruc) رقم مساهم من أحد عشر خانة تديره SUNAT للأشخاص الطبيعيين والاعتباريين. وهو يعرّف المكلَّف ويحمل بيانات النشاط الاقتصادي ويُستخدم إلزامياً في إقرارات SUNAT وكثير من الإجراءات المحلية. وهو ليس بديلاً عن جواز السفر لدى Companies House، ولا يُطلب لتأسيس الشركة البريطانية أو فحوصات هوية ACSP. وتوجد مسارات قيد عبر الإنترنت (Sunat Virtual / App Personas) وحضورياً؛ وقد تقيّد SUNAT أيضاً بعض الملزمين من تلقاء نفسها. وليس أيٌّ من ذلك خطوة هوية بريطانية. اكتب اسمك كما في صفحة البيانات بالحروف اللاتينية في جوازك الصادر، وقارنه بالمنطقة المقروءة آلياً، وأخبرنا مبكراً بأي اختلاف مع DNI أو carné de extranjería أو مستخرج RUC أو كشف حساب بيروفي. ولا تعدّل صورة مستند لتتطابق الأسماء.",
      },
      {
        title: "شركة بيروفية، أو sucursal أجنبية، أو UK Ltd؟",
        body: "الـsociedad البيروفية المكوَّنة عبر المسار الرسمي لـ[تسجيل أو تأسيس شركة](https://www.gob.pe/269-registro-o-constitucion-de-empresa)—حجز الاسم، وعقد التأسيس، ورأس المال، والكتابة العامة، والقيد لدى SUNARP، ثم RUC للشخص الاعتباري—هي شركة بيروفية. وهذا المسار هو طريق التأسيس المحلي في بيرو، وليس بديلاً عن Companies House. وبشكل منفصل يعترف قانون الشركات البيروفي بـsucursal لشركة أجنبية: منشأة محلية للشركة الأم، تُقيد عادة في سجل الأشخاص الاعتباريين لدى SUNARP لمكان عمل الفرع، مع رأس مال مخصَّص وموطن وممثّل قانوني دائم وأنشطة ضمن غرض الشركة الأم. واستخدام UK Ltd لعقود خارجية فقط لا يُنشئ بذاته فرعاً بيروفياً ولا يُجبر كل مؤسس مقيم في بيرو على قيد فرع أجنبي لدى SUNARP—راجع مستشاراً بيروفياً حول عملياتك المحلية. والتراخيص البلدية والقطاعية خارج هذه الباقة البريطانية. ولا تؤكد هذه الصفحة شرطاً عاماً للجنسية البيروفية لمديري الشركة البريطانية أو المديرين المحليين؛ راجع أي قاعدة خاصة بالدور قبل الاعتماد عليها.",
      },
      {
        title: "الموطن الضريبي والمنشأة الدائمة والصرف—وقائع في بيرو",
        body: "يعتمد خضوع الشركة أو المؤسس للضريبة في بيرو على القواعد البيروفية والوقائع—الموطن والإقامة ومصدر الدخل وما إذا وُجدت منشأة دائمة—لا على مجرد إصدار فواتير من UK Ltd. وإقامة المدير في بيرو لا تجعل تلقائياً كل شركة بريطانية مقيمة ضريبياً هناك أو منشأة دائمة. وإقامة المؤسس الشخصية منفصلة عن وضع الشركة. وأبقِ أي تحليل للمنشأة الدائمة عالي المستوى ومربوطاً بالوقائع مع مستشار بيروفي؛ وهذه الصفحة لا تحسم النتيجة. وتتضمن [مجموعة معاهدات الضرائب بين بريطانيا وبيرو](https://www.gov.uk/government/publications/peru-tax-treaties) الآن اتفاقية الازدواج الضريبي لعام 2025، الموقَّعة في لندن في 20 آذار/مارس 2025 والسارية منذ 21 كانون الثاني/يناير 2026. وتدرج GOV.UK تواريخ أثر متدرّجة: في بريطانيا من 1 نيسان/أبريل 2026 (ضريبة الشركات) و6 نيسان/أبريل 2026 (ضريبة الدخل وأرباح رأس المال) و1 كانون الثاني/يناير 2027 (الاستقطاع)؛ وفي بيرو من 1 كانون الثاني/يناير 2027 لضرائب الدخل والمبالغ المدفوعة. وسريان الاتفاقية لا يعني أن كل مؤسس يحصل تلقائياً على كل منافعها لكل فترة—فلا تُفرط في الوعود. احصل على استشارة ضريبية بيروفية وبريطانية مستقلة. وتضمن دستور بيرو (المادة 64) حرية حيازة العملات الأجنبية والتصرف فيها؛ فلا تخترع قيود صرف لدى BCRP لا تذكرها المواد الرسمية. ومع ذلك لا تضمن UK Ltd أهلية أي بنك أو قائمة عملاته أو مسارات الدفع.",
      },
      {
        title: "المديرون والمكتب المسجَّل البريطاني وحق العمل",
        body: "[يجوز أن يقيم مديرو الشركات البريطانية خارج بريطانيا](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries)، لكن الشركة تحتاج مع ذلك إلى [مكتب مسجَّل بريطاني](https://www.gov.uk/limited-company-formation/company-address) فعلي. وإقامة بيرو ليست شرطاً لدى Companies House. فالشركة البريطانية لا تمنح إقامة بيروفية ولا حق عمل، كما لا يمنح منصب المدير تأشيرة بريطانية.",
      },
      {
        title: "الأبوستيل بين بريطانيا وبيرو",
        body: "بريطانيا وبيرو طرفان في [اتفاقية الأبوستيل](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41). وتاريخ سريانها لبيرو هو 30 أيلول/سبتمبر 2010 (انضمام 13 كانون الثاني/يناير 2010)—مؤكَّد في جدول حالة HCCH. وتُصدَّق الأوراق البريطانية العامة عبر [خدمة التصديق لدى FCDO](https://www.gov.uk/get-document-legalised). أما الأوراق العامة البيروفية، فيعيّن [إشعار HCCH للمادة 6](https://www.hcch.net/en/states/authorities/details3/?aid=847) Ministerio de Relaciones Exteriores (Dirección de Política Consular في ليما، مع مكاتب لامركزية). فالوزارة هي السلطة المختصة—وليست SUNARP أو PRODUCE جهات إصدار أبوستيل. وتنشر gob.pe قناة أبوستيل/تصديق رقمية للمستندات العامة الموقَّعة إلكترونياً المؤهلة عبر [بوابة خدمات وزارة الخارجية](https://www.gob.pe/37302-apostilla-y-legalizacion-apostillar-y-legalizar-documentos-digitales)، ومسارات حضورية للمستندات ذات التوقيع اليدوي بعد أي سلسلة تصديق مطلوبة. استخدم الأبوستيل لوجهات أطراف الاتفاقية مثل بريطانيا؛ والتصديق التقليدي لغير الأطراف. والتصديق يؤكد التوقيع أو الختم لا المضمون—وليس تلقائياً لكل إيداع. وتُحذف الرسوم هنا؛ راجع صفحة الوزارة الحالية.",
      },
      {
        title: "التحقق من الهوية لدى Companies House",
        body: "[تطلب Companies House](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house) تحقق هوية المديرين وأصحاب السيطرة الجوهرية (PSC). اربط الهوية المتحقَّق منها بكل دور ذي صلة؛ فتحقق المدير لا يغني عن ربط منفصل لدور PSC حيث ينطبق. وليس كل مساهم تلقائياً صاحب سيطرة جوهرية. ويمكن لمقدّم خدمة شركات معتمد (ACSP) التحقق من أشخاص في أي بلد. وتدعم Eteform هذا المسار لجميع الجنسيات، بما في ذلك الجوازات بلا شريحة، رهناً بفحوصات المستندات—والموافقة غير مضمونة. وRUC ليس بديلاً عن جواز السفر. راجع [التحقق من الهوية](/identity-verification).",
      },
      {
        title: "الحسابات البنكية: مساعدة في الطلب لا ضمان للموافقة",
        body: "حيث يشمل باقتك WorldFirst، نساعدك في إعداد الطلب وتقديمه ضمن ذلك النطاق المتفق عليه. وتقرر WorldFirst الأهلية والعملات ومسارات الدفع؛ وقد تطلب مستندات إضافية أو ترفض. راجع [الباقات الحالية](/packages).",
      },
      {
        title: "مثال افتراضي (وهمي)",
        body: "فالنتينا، مؤسسة وكالة رقمية متخيَّلة في ليما، تريد فوترة عملاء أوروبيين وأميركيين عبر UK Ltd وهي مقيمة في بيرو، بمعزل عن فكرة شركة ناشئة موجَّهة إلى بيرو قد تحتاج RUC وشركة SUNARP محلية. قبل التأسيس تسأل محاسباً بيروفياً عن مخاطر المنشأة الدائمة من قرارات ليما، وما إذا كان مسار RUC فقط أو sociedad بيروفية أو sucursal أجنبية يناسب كل مجموعة عملاء، وكيف تتفاعل تواريخ أثر اتفاقية بريطانيا–بيرو المتدرّجة مع وقائعها—ثم تختار مساراً. هذا يوضح عمليةً، لا حالة عميل ولا نتيجة موعودة.",
      },
      {
        title: "تواصل معنا قبل الدفع",
        body: "أخبرنا بنشاطك وإقامتك وعملائك ومسار الأموال، وسنوضّح الخطوات وحدود مساعدتنا. راجع [الباقات الحالية](/packages). واتساب: +44 7418 316616 — [تواصل مع Eteform](https://wa.me/447418316616)",
      },
    ],
    sectionsEn: [
      {
        title: "RUC is a Peruvian tax identifier — not UK identity proof",
        body: "The [RUC](https://www.gob.pe/284-inscripcion-en-el-ruc) is Peru's eleven-digit taxpayer number administered by SUNAT for natural persons and legal persons. It identifies the taxpayer, carries economic-activity data and is mandatory for SUNAT declarations and many local filings. A RUC is not a passport substitute for Companies House and is not compulsory for UK formation or ACSP identity checks. Enrolment paths exist online (Sunat Virtual / App Personas) and in person; SUNAT may also enrol certain obligated parties of its own motion. None of that is a UK identity step. Enter your name exactly as on the Latin-script data page of your issued passport. Compare it with the machine-readable zone. Flag differences with DNI, carné de extranjería, RUC extracts or Peruvian bank statements early; never edit a document image to force a match.",
      },
      {
        title: "Peruvian company, foreign sucursal, or UK Ltd?",
        body: "A Peruvian sociedad constituted through the official [registro o constitución de empresa](https://www.gob.pe/269-registro-o-constitucion-de-empresa) path — name reservation, constitutive act, capital, escritura pública, SUNARP inscription, then RUC for the legal person — is a Peruvian company. That track is Peru's domestic incorporation route, not a substitute for UK Companies House. Separately, Peruvian company law recognises a sucursal of a foreign company: a local establishment of the foreign principal, typically inscribed in the Registro de Personas Jurídicas at SUNARP for the place where the branch will operate, with assigned capital, domicile, permanent legal representative and activities within the parent's object. A UK Ltd used only for overseas contracts does not, by itself, create a Peruvian branch or force every Peru-resident founder into SUNARP foreign-branch inscription — ask a Peruvian adviser about local operations. Municipal licences and sector permits sit outside this UK package. This page does not assert a general Peruvian nationality requirement for UK directors or local administrators; check any role-specific rule that applies to your facts before you rely on it.",
      },
      {
        title: "Tax domicile, permanent establishment and FX — facts in Peru",
        body: "Whether a company or founder is taxed in Peru depends on Peruvian tax rules and the facts — domicile, residence, income source and whether a permanent establishment exists — not on invoices merely issuing from a UK Ltd. Living in Peru as a director does not automatically make every UK company a Peruvian-resident taxpayer or a permanent establishment. Personal tax residence is separate from the company's position. Keep any PE analysis high-level and fact-specific with a Peruvian adviser; this page does not decide your outcome. The [UK–Peru tax treaty collection](https://www.gov.uk/government/publications/peru-tax-treaties) now includes the 2025 Double Taxation Convention, signed in London on 20 March 2025 and entered into force on 21 January 2026. GOV.UK lists staggered effect dates: in the UK from 1 April 2026 (corporation tax), 6 April 2026 (income tax and CGT) and 1 January 2027 (withholding); in Peru from 1 January 2027 for taxes on income and amounts paid. The convention being in force does not mean every founder already obtains every treaty benefit for every period — do not overpromise. Get independent Peruvian and UK tax advice. Peru's Constitution (Art.64) guarantees free holding and disposal of foreign currency; do not invent BCRP exchange-control barriers official materials do not state. A UK Ltd still does not guarantee any bank's eligibility, currencies or payout routes.",
      },
      {
        title: "Directors, UK registered office and work rights",
        body: "[UK company directors may live outside the UK](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries), but the company still needs a physical [UK registered office](https://www.gov.uk/limited-company-formation/company-address). Peruvian residence is not a Companies House requirement. A UK company creates neither Peruvian residence nor work rights, and a directorship grants no UK visa.",
      },
      {
        title: "Apostilles between the UK and Peru",
        body: "The UK and Peru are both parties to the [Apostille Convention](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41). Peru's entry into force date is 30 September 2010 (accession 13 January 2010) — confirmed on the HCCH status table. UK public documents go through the [FCDO legalisation service](https://www.gov.uk/get-document-legalised). For Peruvian public documents, [HCCH Art.6](https://www.hcch.net/en/states/authorities/details3/?aid=847) designates the Ministerio de Relaciones Exteriores (Dirección de Política Consular in Lima, with decentralised offices). The Ministry is the competent authority — not SUNARP or PRODUCE as apostille issuers. gob.pe publishes digital apostille/legalisation for eligible electronically signed public documents via the [MRE citizen-services portal](https://www.gob.pe/37302-apostilla-y-legalizacion-apostillar-y-legalizar-documentos-digitales), and in-person routes for manuscript-signed documents after any required certification chain. Use apostille for Apostille-party destinations such as the UK; use legalisation for non-party destinations. Authentication confirms a signature or seal, not content — and is not automatic for every filing. Fees are omitted here; check the current MRE page.",
      },
      {
        title: "Identity verification for Companies House",
        body: "[Companies House requires](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house) directors and people with significant control (PSCs) to verify their identity. Link the verified identity to each relevant role; director verification does not replace a separate PSC linkage where that role applies. Not every shareholder is automatically a PSC. An authorised corporate service provider (ACSP) can verify people in any country. Eteform supports that route for all nationalities, including chipless passports, subject to document checks — approval is not guaranteed. A RUC is not a passport substitute. See [identity verification](/identity-verification).",
      },
      {
        title: "Banking: help with the application, not a guarantee",
        body: "Where WorldFirst is included in your package, we help prepare and submit the application within that agreed scope. WorldFirst decides eligibility, currencies and payment routes; it may request more documents or decline. Check the [current packages](/packages).",
      },
      {
        title: "Hypothetical example (fictitious)",
        body: "Valentina, an imaginary Lima digital-agency founder, wants to bill European and US clients through a UK Ltd while living in Peru, separately from a Peru-facing startup idea that may need a local RUC and SUNARP company. Before incorporating, Valentina asks a Peruvian accountant about permanent-establishment risk from Lima decisions, whether a RUC-only path, Peruvian sociedad or foreign sucursal fits each client set, and how the UK–Peru convention's staggered effect dates interact with her facts — then chooses a path. This illustrates a process, not a client case or promised result.",
      },
      {
        title: "Talk to us before you pay",
        body: "Tell us about your activity, residence, clients and money flow, and we will explain the steps and the limits of our help. Check the [current packages](/packages). WhatsApp: +44 7418 316616 — [Contact Eteform](https://wa.me/447418316616)",
      },
    ],
    faqsAr: [
      {
        id: "peru-copy-faq-1",
        question: "إذا أدِرْتُ UK Ltd من ليما، هل تُفرض عليها الضريبة في بيرو؟",
        answer: "قد يحدث ذلك بحسب الوقائع. تنظر الضريبة البيروفية إلى الموطن والإقامة والمصدر ومفاهيم المنشأة الدائمة وفق نمط النشاط الفعلي. وإقامة المؤسس في بيرو لا تجعل تلقائياً كل شركة بريطانية مكلَّفاً بيروفياً أو منشأة دائمة. احصل على استشارة ضريبية بيروفية مستقلة قبل التأسيس.",
      },
      {
        id: "peru-copy-faq-2",
        question: "هل تمنحني UK Ltd رقماً RUC أو تغني عن قيد الشركة لدى SUNARP؟",
        answer: "لا. RUC رقم مساهم لدى SUNAT. ومسار التأسيس الرسمي (كتابة عامة وقيد SUNARP ثم RUC للشخص الاعتباري) يُنشئ شركة بيروفية. وUK Ltd ليست أياً منهما.",
      },
      {
        id: "peru-copy-faq-3",
        question: "هل أحتاج RUC لفحوصات الهوية لدى Companies House؟",
        answer: "لا. يعتمد التأسيس البريطاني وفحوصات ACSP على إثبات جواز السفر. ولا نعدّ RUC إلزامياً لتلك الخطوات البريطانية.",
      },
      {
        id: "peru-copy-faq-4",
        question: "إذا أسّستُ UK Ltd، هل ما زلت أحتاج sucursal بيروفية؟",
        answer: "ربما، إذا أنشأت وقائعك البيروفية فرعاً أو منشأة محلية يجب قيدها—مثل عمليات محلية دائمة للشركة الأجنبية. فتأسيس UK Ltd لعمل خارجي لا يجيب بذاته—راجع مستشاراً بيروفياً.",
      },
      {
        id: "peru-copy-faq-5",
        question: "هل ما زالت المستندات البيروفية لبريطانيا تحتاج تصديقاً سفارياً؟",
        answer: "للأوراق العامة المشمولة بين أطراف الأبوستيل، يحلّ أبوستيل وزارة الخارجية محل التصديق القنصلي. وتوجد قنوات رقمية للمستندات الموقَّعة إلكترونياً المؤهلة؛ والمستندات ذات التوقيع اليدوي عبر المسارات الحضورية. والمستندات البريطانية عبر FCDO. أكّد المستلم والجهة المُصدرة أولاً.",
      },
      {
        id: "peru-copy-faq-6",
        question: "هل تضمن الباقة حساب WorldFirst؟",
        answer: "لا. حيث يشمل باقتك WorldFirst، نساعد في الطلب. ويقرر المزود الأهلية والخدمات. راجع الباقات الحالية لمعرفة ما هو مشمول.",
      },
    ],
    faqsEn: [
      {
        id: "peru-copy-faq-1",
        question: "If I run my UK Ltd from Lima, is the company taxed in Peru?",
        answer: "It might be, depending on the facts. Peruvian tax looks at domicile, residence, source and permanent-establishment concepts on the actual activity pattern. A founder living in Peru does not automatically make every UK company a Peruvian taxpayer or PE. Get independent Peruvian tax advice before you incorporate.",
      },
      {
        id: "peru-copy-faq-2",
        question: "Does a UK Ltd give me a RUC or replace SUNARP company registration?",
        answer: "No. A RUC is a SUNAT taxpayer number. The official constitución path (escritura pública and SUNARP inscription, then RUC for the legal person) creates a Peruvian company. A UK Ltd is neither.",
      },
      {
        id: "peru-copy-faq-3",
        question: "Do I need a RUC for Companies House identity checks?",
        answer: "No. UK formation and ACSP checks use passport evidence. We do not treat RUC as compulsory for those UK steps.",
      },
      {
        id: "peru-copy-faq-4",
        question: "If I form a UK Ltd, do I still need a Peruvian sucursal?",
        answer: "Possibly, if your Peruvian facts create a branch or other local establishment that must be inscribed — for example permanent local operations of the foreign company. A UK Ltd for overseas work does not by itself answer it — ask a Peruvian adviser.",
      },
      {
        id: "peru-copy-faq-5",
        question: "Do Peruvian documents for the UK still need embassy legalisation?",
        answer: "For covered public documents between Apostille parties, an apostille from the Ministry of Foreign Affairs replaces consular legalisation. Digital channels exist for eligible electronically signed documents; manuscript documents use in-person routes. UK documents use FCDO. Confirm the recipient and issuer first.",
      },
      {
        id: "peru-copy-faq-6",
        question: "Does the package guarantee a WorldFirst account?",
        answer: "No. Where WorldFirst is in your package, we help with the application. The provider decides eligibility and services. Check the current packages for what is included.",
      },
    ],
  },

  germany: {
    h1Ar: "شركة UK Ltd من ألمانيا: الهيكل أولاً ثم الأوراق",
    h1En: "Forming a UK company from Germany: structure first, paperwork second",
    metaAr: "تدير نشاطك من ألمانيا عبر شركة UK Ltd؟ تعرّف على مكان الإدارة والإقامة الضريبية، والتسجيلات الألمانية، وضريبة القيمة المضافة، والتحقق من الهوية، والأبوستيل، والمساعدة في طلب الحساب.",
    metaEn: "Forming a UK Ltd while living in Germany? Understand management and tax residence, German registrations, VAT, identity checks, apostilles and account application help.",
    leadAr: "قد يفكر مطوّر برمجيات مستقل في لايبزيغ، ووكالة تسويق في هامبورغ، ومتجر إلكتروني في ميونخ في تأسيس شركة بريطانية خاصة محدودة. لكن لكل منهم أسئلة مختلفة في ألمانيا، ولا تجيب شهادة التأسيس البريطانية وحدها عن أي منها. شركة UK Ltd كيان قانوني مستقل يمكنه توقيع العقود وإصدار الفواتير، لكنها لا تُغني عن التسجيلات الألمانية التي قد تحتاجها، ولا تحسم وحدها أين تخضع الشركة للضريبة إذا اتُّخذت القرارات أو نُفِّذ العمل من ألمانيا. لذلك نبدأ في Eteform بمكان إقامتك، ومكان اتخاذ القرارات، وهوية عملائك، ومسار الأموال. راجع [الباقات الحالية](/packages) و[التحقق من الهوية](/identity-verification) قبل الدفع.",
    leadEn: "A Leipzig software contractor, a Hamburg marketing agency and a Munich online shop may all consider a UK private limited company. Each faces different questions in Germany. A UK certificate of incorporation answers none of them on its own. A UK Ltd is a separate legal entity that can sign contracts and issue invoices. It does not replace German registrations you may need, and it does not by itself settle where the company is taxed when decisions or work take place in Germany. Eteform starts with where you live, where decisions are made, who your clients are and how money moves. Compare the [current packages](/packages) and [identity verification](/identity-verification) before you pay.",
    sectionsAr: [
      {
        title: "أين تُدار الشركة فعلياً؟",
        body: "يجعل التأسيس في بريطانيا الشركةَ مقيمة ضريبياً هناك كقاعدة عامة. وينظر القانون الألماني أيضاً إلى مكان الإدارة (Ort der Geschäftsleitung). فوفق [المادة 10 من قانون الضرائب العام AO](https://www.gesetze-im-internet.de/ao_1977/__10.html) يكون مكان الإدارة مركز الإدارة العليا للنشاط، ووفق [المادة 1 من قانون ضريبة الشركات KStG](https://www.gesetze-im-internet.de/kstg_1977/__1.html) قد تخضع الشركة التي تقع إدارتها أو مقرها في ألمانيا لالتزام ضريبي غير محدود بضريبة الشركات الألمانية. هذه نقاط انطلاق في القانون المحلي، وليست تصنيفاً تلقائياً لكل شركة بريطانية يعيش مديرها في ألمانيا. النتيجة مسألة وقائع: من يقرر، وأين، وكيف، وهل تُدار الشركة فعلياً من ألمانيا أم أنها في الغالب شركة قابضة. فإدارة التداول اليومي أو الموظفين أو عمل العملاء من ألمانيا تطرح أسئلة ضريبية وقانونية وتسجيلية مختلفة عن ترتيب قابض محدود النشاط داخل ألمانيا. وقد تنشأ ادعاءات ازدواج في الإقامة الضريبية في بعض الوقائع، كما أن تجنّبها ليس تلقائياً. وتتضمن [مجموعة اتفاقيات الضرائب بين بريطانيا وألمانيا](https://www.gov.uk/government/publications/germany-tax-treaties) قواعد للإقامة والمنشأة الدائمة، بما في ذلك الشركات التي تُدعى مقيمة في الدولتين. وقد تتدخل السلطات المختصة في إجراءات الاتفاق المتبادل. هذه الصفحة لا تحسم إقامة شركتك بموجب الاتفاقية ولا وضع المنشأة الدائمة. راجع الوقائع مع مستشار ضريبي ألماني مستقل (Steuerberater) قبل التأسيس، وحرص على أن تتطابق قرارات الإدارة والسجلات والأدوار مع الواقع الفعلي.",
      },
      {
        title: "شركة بريطانية أم فرع أم شركة تابعة أم عمل حر؟",
        body: "هذه هياكل مختلفة لكل منها تسجيلاته: تغطي هذه الصفحة وباقة التأسيس البريطانية تأسيس الشركة في بريطانيا وما يتصل به من التحقق من الهوية. أما تسجيل النشاط أو الفرع أو السجل التجاري في ألمانيا فيُراجع مع مستشار محلي؛ وهو خارج هذه الباقة. شركة UK Ltd دون منشأة في ألمانيا: الشركة مسجَّلة في بريطانيا فقط. ويظل وضعك الضريبي الشخصي في ألمانيا، وأي منشأة دائمة ألمانية تنشأ من طريقة مزاولة النشاط فعلياً، بحاجة إلى مراجعة ألمانية. والعمل عن بُعد عبر UK Ltd لا يعني بذاته وجوب القيد في السجل التجاري الألماني. فرع ألماني للشركة البريطانية (Zweigniederlassung): عند إنشاء فرع محلي، توجِّه [المادة 13d من القانون التجاري HGB](https://www.gesetze-im-internet.de/hgb/__13d.html) الإيداعات إلى المحكمة المحلية في دائرة الفرع. ويظهر الفرع في [السجل التجاري Handelsregister](https://www.handelsregister.de/)، وتُتاح بياناته عبر [سجل الشركات Unternehmensregister](https://www.unternehmensregister.de/). اعتبر قيد الفرع مثالاً على هيكل يحتاج تسجيلات ألمانية، لا مساراً افتراضياً لكل مؤسس يعمل عن بُعد من ألمانيا. شركة تابعة ألمانية مثل GmbH: كيان ألماني مستقل له تأسيسه وقيده والتزاماته. عامل مستقل أو تاجر فرد: تتطلب بعض الأنشطة تسجيل مزاولة نشاط تجاري (Gewerbeanmeldung، [المادة 14 من قانون تنظيم المهن GewO](https://www.gesetze-im-internet.de/gewo/__14.html))، بينما لا تتطلبه بعض المهن الحرة. وتقدّم [غرفة الصناعة والتجارة IHK](https://www.ihk.de/) المحلية توجيهاً مفيداً، لكن القرار للجهات البلدية والضريبية المختصة.",
      },
      {
        title: "العملاء في الاتحاد الأوروبي وضريبة القيمة المضافة: لا توجد قاعدة واحدة",
        body: "تعتمد معالجة الضريبة في الفاتورة على هوية مقدّم الخدمة، ومكان التوريد ([المادة 3a من قانون ضريبة المبيعات UStG](https://www.gesetze-im-internet.de/ustg_1980/__3a.html))، وما إذا كان العميل منشأة أم مستهلكاً، وقد تنطبق آلية الاحتساب العكسي ([المادة 13b](https://www.gesetze-im-internet.de/ustg_1980/__13b.html)). ولا يعني ذلك أن كل فاتورة عابرة للحدود معفاة أو بنسبة صفر. وإذا احتاجت المنشأة الألمانية رقم تعريف ضريبي لضريبة القيمة المضافة، فتُقدَّم الطلبات إلى [المكتب الاتحادي المركزي للضرائب BZSt](https://www.bzst.de/DE/Unternehmen/Identifikationsnummern/Umsatzsteuer-Identifikationsnummer/umsatzsteuer-identifikationsnummer_node.html). راجع معالجة كل عقد مع مستشارك. أما نظام المشروعات الصغيرة الألماني (Kleinunternehmerregelung، [المادة 19 من UStG](https://www.gesetze-im-internet.de/ustg_1980/__19.html)) فله شروطه الخاصة وقد عُدِّل مؤخراً. لذا راجع النص الحالي مع مستشارك بدلاً من الاعتماد على أرقام قديمة للإيرادات. وهو نظام ألماني يخص المنشأة المشمولة به، وليس قاعدة بريطانية.",
      },
      {
        title: "المديرون والإقامة وحق العمل",
        body: "[يجوز أن يقيم مديرو الشركات البريطانية خارج بريطانيا](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries). وإقامة الاتحاد الأوروبي ليست شرطاً لدى Companies House للمدير غير المقيم. وبشكل منفصل، قد يثير العيش أو العمل في ألمانيا أسئلة عن سند الإقامة لغير مواطني الاتحاد الأوروبي؛ فالشركة البريطانية لا تمنح إقامة ألمانية ولا حق عمل، كما لا يمنح منصب المدير تأشيرة بريطانية. وتوجد إرشادات رسمية عن العمل الحر على [Make it in Germany](https://www.make-it-in-germany.com/en/visa-residence/types/self-employment). تفاصيل الهجرة خارج نطاق هذا الدليل؛ راجع مستشاراً مؤهلاً إذا احتجت إلى تقييم وضعك الشخصي.",
      },
      {
        title: "الاسم في الجواز والحروف الألمانية والتحقق من الهوية",
        body: "اكتب اسمك تماماً كما يظهر بالحروف اللاتينية في صفحة بيانات جوازك الصادر. وقارن السطر المرئي بالمنطقة المقروءة آلياً (MRZ). وقد يُظهر الجواز الألماني شكلاً فيه علامات تشكيل في الجزء المرئي وشكلاً لاتينياً مختلفاً في MRZ؛ وكيف تظهر الحروف المنقوطة أو ß يعتمد على الوثيقة التي تحملها، لا على جدول تحويل عام. أخبرنا بأي اختلاف بين الجواز وشهادة تسجيل السكن (Meldebescheinigung) وكشوف الحساب، ولا تعدّل صورة أي مستند لتتطابق الأسماء. [تشترط Companies House](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house) التحقق من هوية المديرين وأصحاب السيطرة الجوهرية، ويمكن لمزود خدمات الشركات المعتمد (ACSP) التحقق من الأشخاص في أي بلد. وتدعم Eteform مسار ACSP لجميع الجنسيات، بما في ذلك الجوازات غير المزودة بشريحة، بشرط صحة المستندات وكفاية الأدلة والفحوصات المطلوبة. ولا نضمن الموافقة. وتُراجع الطلبات وفق قواعد الامتثال البريطانية المعتادة للملاك والمتحكمين والنشاط ومسارات الدفع. اطّلع على [خدمة التحقق من الهوية](/identity-verification).",
      },
      {
        title: "الأبوستيل بين بريطانيا وألمانيا",
        body: "بريطانيا وألمانيا كلتاهما طرف في [اتفاقية الأبوستيل](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41)، لذلك تحتاج الوثائق العامة المشمولة بها إلى أبوستيل بدلاً من التصديق القنصلي بين الدولتين. وتُصدَّق الوثائق البريطانية عبر [خدمة التصديق التابعة لـFCDO](https://www.gov.uk/get-document-legalised). أما الوثائق الألمانية، فيوضِّح [مكتب الخارجية الاتحادي](https://www.auswaertiges-amt.de/en/visa-service/konsularisches/urkundenverkehrallgemeines-node/urkundenverkehrteila-node) أن الجهة المختصة بإصدار الأبوستيل تختلف حسب الوثيقة: فوثائق الاتحاد ووثائق الولايات تسلك مسارات مختلفة، ويسجِّل [إشعار السلطات المختصة لألمانيا لدى HCCH](https://www.hcch.net/en/states/authorities/details3/?aid=322) هذا التوزيع. ولا توجد جهة ألمانية واحدة تُصدر كل أبوستيل. واسأل الجهة المستلمة أولاً هل تحتاج أبوستيل أصلاً، أم نسخة مصدقة، أم ترجمة.",
      },
      {
        title: "الحساب البنكي: مساعدة في الطلب لا ضمان",
        body: "يقيّم المزودون إقامة المدير ونشاطه وعملاءه ومصدر أمواله. وإذا كانت خدمة WorldFirst مشمولة في باقتك، فسنساعدك في تجهيز الطلب وتقديمه ضمن ذلك النطاق المتفق عليه. ويبقى قرار الأهلية والعملات ومسارات الدفع لـWorldFirst، وقد تطلب مستندات إضافية أو ترفض الطلب. كما أن فتح الحساب لا يضمن الموافقة على بوابة الدفع. راجع [الباقات الحالية](/packages) لمعرفة ما تشمله بالضبط.",
      },
      {
        title: "مثال افتراضي (شخصية خيالية)",
        body: "آنا، مطوّرة برمجيات مستقلة خيالية في لايبزيغ، تريد توقيع عقود مع شركات هولندية وفرنسية عبر شركة UK Ltd. قبل التأسيس، تسأل مستشاراً ضريبياً أين تُدار الشركة فعلياً، وهل تبدو وقائعها أقرب إلى إدارة نشطة من ألمانيا أم إلى ترتيب قابض، وهل تحتاج إلى أي تسجيل ألماني، وكيف تعالج ضريبة القيمة المضافة في فواتيرها. ثم تقرر ما يناسبها: UK Ltd أم GmbH أم تسجيل عمل حر. هذا مثال توضيحي، وليس حالة عميل أو نتيجة موعودة.",
      },
      {
        title: "تواصل معنا قبل الدفع",
        body: "أخبرنا بنشاطك ومكان إقامتك وعملائك ومسار الأموال المتوقع، وسنوضح لك الخطوات وحدود مساعدتنا. راجع [الباقات الحالية](/packages). واتساب: +44 7418 316616 — [تواصل مع Eteform](https://wa.me/447418316616)",
      },
    ],
    sectionsEn: [
      {
        title: "Where is the company actually managed?",
        body: "UK incorporation generally makes a company UK tax-resident. German law also looks at the place of management (Ort der Geschäftsleitung). Under [§ 10 of the Fiscal Code (AO)](https://www.gesetze-im-internet.de/ao_1977/__10.html), that place is the centre of top-level business management. Under [§ 1 of the Corporation Tax Act (KStG)](https://www.gesetze-im-internet.de/kstg_1977/__1.html), a corporation with its management or seat in Germany can have unlimited German corporation-tax liability. These are domestic starting points, not an automatic label for every UK company whose director lives in Germany. The outcome depends on the facts: who decides, where and how, and whether the company is actively run from Germany or is mainly a holding vehicle. Managing day-to-day trading, staff or client work from Germany raises different tax, legal and local-registration questions from a pure holding arrangement with limited German activity. Dual residence claims are possible on some facts; avoiding them is not automatic either. The [UK–Germany tax treaty collection](https://www.gov.uk/government/publications/germany-tax-treaties) contains residence and permanent-establishment rules, including rules for companies claimed as resident in both states. Competent authorities can become involved in mutual-agreement cases. This page does not decide your company's treaty residence or permanent-establishment position. Review the facts with an independent German Steuerberater before you incorporate, and keep board decisions, records and roles consistent with what actually happens.",
      },
      {
        title: "UK Ltd, German branch, subsidiary or self-employment?",
        body: "These are different structures with different filings: This page and the UK formation package cover UK company formation and related UK identity checks. German trade, branch or commercial-register filings are verified with a local adviser; they are not handled in this package. UK Ltd without a German establishment: The company exists on the UK register. Your personal German tax position, and any German permanent establishment created by how the business is actually carried on, still need a German review. Remote freelancing through a UK Ltd does not by itself mean a German commercial-register filing is required. German branch of the UK company (Zweigniederlassung): Where a domestic branch is created, [§ 13d HGB](https://www.gesetze-im-internet.de/hgb/__13d.html) points filings to the local court of the branch's district. The branch appears in the [Handelsregister](https://www.handelsregister.de/), and publications are available through the [Unternehmensregister](https://www.unternehmensregister.de/). Treat branch registration as an example of a structure that needs German filings, not as a default for every founder who works remotely from Germany. German subsidiary such as a GmbH: A separate German company with its own formation, register entry and obligations. Freelancer or sole trader: Some activities need a trade registration (Gewerbeanmeldung, [§ 14 GewO](https://www.gesetze-im-internet.de/gewo/__14.html)); some liberal professions do not. Your local [IHK](https://www.ihk.de/) can offer orientation; the competent municipal and tax offices decide.",
      },
      {
        title: "EU clients and VAT: no single rule",
        body: "Whether an invoice carries German VAT depends on who supplies the service, the place of supply ([§ 3a UStG](https://www.gesetze-im-internet.de/ustg_1980/__3a.html)), and whether the customer is a business or a consumer. Reverse-charge rules ([§ 13b UStG](https://www.gesetze-im-internet.de/ustg_1980/__13b.html)) can apply. None of this makes every cross-border invoice zero-rated or VAT-free. A German establishment that needs a VAT identification number applies to the [Federal Central Tax Office (BZSt)](https://www.bzst.de/EN/Businesses/VAT/VAT_ID/vat_id_node.html). Check each contract with an adviser. The German small-business scheme (Kleinunternehmerregelung, [§ 19 UStG](https://www.gesetze-im-internet.de/ustg_1980/__19.html)) has its own conditions and was reformed recently. Read the current statute with your adviser rather than relying on older turnover figures. The scheme applies to the German business it covers. It is not a UK rule.",
      },
      {
        title: "Directors, residence and work rights",
        body: "[UK company directors may live outside the UK](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries). EU residence is not a Companies House requirement for a non-resident director. Separately, living or working in Germany may raise German residence-title questions for non-EU nationals; a UK company does not create German residence or a right to work, and a directorship grants no UK visa. Official self-employment guidance sits on [Make it in Germany](https://www.make-it-in-germany.com/en/visa-residence/types/self-employment). Immigration detail is outside this formation guide—ask a qualified adviser if your personal status needs review.",
      },
      {
        title: "Passport names, umlauts and identity verification",
        body: "Enter your name exactly as it appears on the Latin-script data page of your issued passport. Compare that visible line with the machine-readable zone (MRZ). German passports sometimes show a diacritic form in the visual zone and a different ASCII form in the MRZ; how umlauts or ß appear depends on the document you hold, not on a universal conversion table. Tell us about any differences between the passport, a registration certificate (Meldebescheinigung) and bank statements. Never edit a document image to force the names to match. [Companies House requires](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house) directors and people with significant control to verify their identity. An authorised corporate service provider (ACSP) can verify people in any country. Eteform supports the ACSP route for all nationalities, including passports without a chip, subject to valid documents, sufficient evidence and required checks. Approval is not guaranteed. Applications are screened under ordinary UK compliance rules for owners, controllers, activity and payment routes. See our [identity verification service](/identity-verification).",
      },
      {
        title: "Apostilles between the UK and Germany",
        body: "The UK and Germany are both parties to the [Apostille Convention](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41), so covered public documents use an apostille rather than consular legalisation between the two states. UK documents are apostilled through the [FCDO legalisation service](https://www.gov.uk/get-document-legalised). For German documents, [the Federal Foreign Office explains](https://www.auswaertiges-amt.de/en/visa-service/konsularisches/urkundenverkehrallgemeines-node/urkundenverkehrteila-node) that the competent apostille authority depends on the document: federal documents and Land documents follow different routes, and the [HCCH Germany authority notice](https://www.hcch.net/en/states/authorities/details3/?aid=322) records that split. No single German agency issues every apostille. Ask the recipient first whether they need an apostille, a certified copy or a translation.",
      },
      {
        title: "Banking: help with the application, not a guarantee",
        body: "Providers assess the director's residence, activities, customers and funds. Where WorldFirst is included in your package, we help you prepare and submit the application within that agreed scope. WorldFirst decides eligibility, currencies and payment routes; it may request more documents or decline. Opening an account does not guarantee payment-gateway approval. Check the [current packages](/packages) for exactly what is included.",
      },
      {
        title: "Hypothetical example (fictitious)",
        body: "Anna, an imaginary software contractor in Leipzig, wants to sign contracts with Dutch and French businesses through a UK Ltd. Before incorporating, she asks a Steuerberater where the company would really be managed, whether her facts look more like active management from Germany or a holding setup, whether any German registration is needed, and how her invoices should handle VAT. She then decides whether a UK Ltd, a GmbH or freelance registration fits best. This illustrates a process, not a client case or promised result.",
      },
      {
        title: "Talk to us before you pay",
        body: "Tell us about your activity, residence, clients and expected money flow, and we will explain the steps and the limits of our help. Check our [current packages](/packages). WhatsApp: +44 7418 316616 — [Contact Eteform](https://wa.me/447418316616)",
      },
    ],
    faqsAr: [
      {
        id: "germany-copy-faq-1",
        question: "إذا أدرت شركتي البريطانية من برلين، هل تخضع للضريبة في ألمانيا؟",
        answer: "قد يحدث ذلك بحسب الوقائع. فالقانون الألماني ينظر إلى مكان الإدارة والمفاهيم المرتبطة به، ولا يجعل مجرد إقامة المدير في ألمانيا كل شركة بريطانية خاضعة تلقائياً للضريبة الألمانية أو منشأة دائمة. وتتضمن اتفاقية بريطانيا وألمانيا قواعد للازدواج في الإقامة والمنشأة الدائمة، لكن هذه الصفحة لا تحسم نتيجتك. احصل على استشارة ضريبية ألمانية مستقلة قبل التأسيس.",
      },
      {
        id: "germany-copy-faq-2",
        question: "هل يلزم القيد في السجل التجاري الألماني؟",
        answer: "ليس تلقائياً. ففرع ألماني (Zweigniederlassung) أو شركة تابعة ألمانية يحتاجان تسجيلاتهما الألمانية؛ وكثير من المستقلين الذين يعملون عن بُعد عبر UK Ltd دون منشأة ألمانية لا يبدأون من قيد فرع. ويمكن للمحكمة المحلية أو كاتب العدل أو المستشار تأكيد ما تتطلبه وقائعك. وهذه التسجيلات الألمانية خارج باقة التأسيس البريطانية هذه.",
      },
      {
        id: "germany-copy-faq-3",
        question: "هل يمكنني إصدار فواتير لعملاء أوروبيين دون ضريبة ألمانية؟",
        answer: "قد تنطبق آلية الاحتساب العكسي أو نتائج أخرى لمكان التوريد أحياناً، لكن لا توجد قاعدة عامة. فالأمر يعتمد على المورّد والعميل ومكان التوريد، فاطلب مراجعة كل عقد.",
      },
      {
        id: "germany-copy-faq-4",
        question: "هل ينطبق نظام Kleinunternehmer على شركتي البريطانية؟",
        answer: "هو نظام ألماني لضريبة القيمة المضافة له شروطه الخاصة. وقد تغيّرت حدوده وقواعده مؤخراً، فراجع النص الحالي للمادة 19 من UStG مع مستشارك قبل الاعتماد عليه. وهو ليس قاعدة تأسيس بريطانية.",
      },
      {
        id: "germany-copy-faq-5",
        question: "يختلف الاسم المرئي في جوازي عن المنطقة المقروءة آلياً؛ ماذا أسجّل؟",
        answer: "استخدم صفحة البيانات اللاتينية في الجواز الصادر، وأرِ جهة التحقق السطر المرئي وMRZ معاً. ولا تخترع نقحرة قياسية لكل حرف منقوط أو ß. وقد يُطلب مستند داعم إذا اختلفت وثائق أخرى.",
      },
      {
        id: "germany-copy-faq-6",
        question: "هل تحتاج الوثيقة الألمانية الموجهة إلى بريطانيا إلى تصديق قنصلي؟",
        answer: "بالنسبة إلى الوثائق العامة المشمولة بالاتفاقية بين ألمانيا وبريطانيا، يحل أبوستيل الجهة الألمانية المختصة محل التصديق القنصلي. وتختلف الجهة حسب نوع الوثيقة ومصدرها، فتحقق منها قبل الطلب.",
      },
    ],
    faqsEn: [
      {
        id: "germany-copy-faq-1",
        question: "If I run my UK Ltd from Berlin, is it taxed in Germany?",
        answer: "It might be, depending on the facts. German law looks at place of management and related concepts; a director living in Germany does not automatically make every UK company a German taxpayer or create a permanent establishment. The UK–Germany treaty has dual-residence and permanent-establishment rules, but this page does not decide your outcome. Get independent German tax advice before you incorporate.",
      },
      {
        id: "germany-copy-faq-2",
        question: "Do I need a German Handelsregister entry?",
        answer: "Not automatically. A German branch (Zweigniederlassung) or German subsidiary needs its own German filings; many remote freelancers working only through a UK Ltd without a German establishment do not start from a branch registration. Your local court, a notary or an adviser can confirm what your facts require. Those German filings are outside this UK package.",
      },
      {
        id: "germany-copy-faq-3",
        question: "Can I invoice EU clients without German VAT?",
        answer: "Sometimes reverse charge or other place-of-supply outcomes apply, but there is no general rule. It depends on the supplier, the customer and the place of supply. Have each contract reviewed.",
      },
      {
        id: "germany-copy-faq-4",
        question: "Does the Kleinunternehmer scheme apply to my UK Ltd?",
        answer: "It is a German VAT scheme with its own conditions. Thresholds and rules have changed recently, so check the current § 19 UStG with an adviser before relying on it. It is not a UK formation rule.",
      },
      {
        id: "germany-copy-faq-5",
        question: "My passport's visual name and MRZ look different. What should I file?",
        answer: "Use the Latin-script data page of the issued passport and show the checker both the visible line and the MRZ. Do not invent a standard transliteration for every umlaut or ß. Supporting evidence may be requested if other documents differ.",
      },
      {
        id: "germany-copy-faq-6",
        question: "Does a German document for the UK need consular legalisation?",
        answer: "For covered public documents between Germany and the UK, an apostille from the competent German authority replaces consular legalisation. The competent authority depends on the document type and issuer, so confirm the office before ordering.",
      },
    ],
  },
  malaysia: {
    h1Ar: "شركة UK Ltd من ماليزيا: ابدأ من مكان عملك وإقامتك",
    h1En: "Form a UK company from Malaysia: start from where you work and live",
    metaAr: "هل تفكر في شركة بريطانية محدودة من ماليزيا؟ الفرق بين تسجيل SSM وSdn Bhd والشركة الأجنبية، إقامة LHDN، الأسماء، تصديق الخارجية ودعم طلب الحساب.",
    metaEn: "Considering a UK Ltd from Malaysia? SSM business vs Sdn Bhd vs foreign company, LHDN residence basics, naming, MFA attestation and account-application support.",
    leadAr: "مطوّر في سايبرجيا يفوتر لعميل أوروبي، أو بائع تجارة إلكترونية في كوالالمبور يشحن إقليميًا، أو مهني ماليزي يعمل في الخارج؛ قد يفكر كلٌّ منهم في شركة بريطانية خاصة محدودة بالأسهم. أوضاعهم مختلفة. (أمثلة افتراضية فقط—ليست قصص عملاء ولا وعود نتائج.) الشركة البريطانية قد توقّع العقود وتصدر الفواتير. لكنها لا تحلّ محل تسجيل [SSM](https://www.ssm.com.my/) حيث يلزم نشاطك في ماليزيا، ولا تحسم الضريبة هناك، ولا تضمن حساب أعمال. نبدأ في Eteform بما تبيع، وأين يُنجَز العمل، وأين يقيم الملّاك، وكيف تتحرك الأموال. هذه الصفحة معلومات عامة، وليست استشارة ضريبية أو قانونية شخصية.",
    leadEn: "A developer in Cyberjaya billing a European client, a Kuala Lumpur ecommerce seller shipping regionally, or a Malaysian professional working abroad may each consider a UK private company limited by shares. Their situations differ. (Hypothetical examples only—not client stories or promised outcomes.) A UK Ltd can hold contracts and issue invoices. It does not replace [SSM](https://www.ssm.com.my/) registration where your Malaysian activity needs it, does not settle Malaysian tax for you, and does not guarantee a business account. Eteform starts with what you sell, where the work is done, where owners live, and how money moves. This page is general information, not personal tax or legal advice.",
    sectionsAr: [
      {
        title: "الشركة البريطانية ليست منشأة SSM ولا Sdn Bhd ولا شركة أجنبية ماليزية",
        body: "تفصل مقارنة كيانات SSM المسارات بوضوح. تُسجَّل المنشأة الفردية أو الشراكة بموجب قانون تسجيل الأعمال 1956. وتُؤسَّس الشركة مثل Sendirian Berhad (Sdn.Bhd.) بموجب قانون الشركات 2016. وتتبع LLP قانون شراكات المسؤولية المحدودة 2012. ولا يُنشئ أيًّا من ذلك شهادة بريطانية. ويذكر [MalaysiaBiz](https://malaysiabiz.gov.my/en/portal/pendaftaran-perniagaan) أن تسجيل المنشأة الفردية/الشراكة بموجب ROBA 1956 يشترط أن يكون المالك مواطنًا ماليزيًا أو مقيمًا دائمًا (وعمره 18 فأكثر). وقاعدة المواطن/المقيم الدائم هذه لمسار ROBA—وليست تلقائية لكل شركة بموجب قانون الشركات 2016. ومنشآت الاسم الشخصي تستخدم الاسم كما في بطاقة الهوية؛ والأسماء التجارية تتبع مبادئ تسمية منفصلة. والشركة البريطانية لا تعفي من تراخيص التجارة المحلية—راجع معلومات الترخيص في MalaysiaBiz والجهة المختصة لنشاطك. وإذا كانت شركة أجنبية ستمارس أعمالًا في ماليزيا، فتقول [إرشادات SSM لتسجيل الشركة الأجنبية](https://www.ssm.com.my/Pages/Legal_Framework/GUIDELINES/gl6_bi_guidelines_for_registration_of_foreign_company_201117_0.pdf) إنها قد تؤسّس شركة محلية أو تسجّل الشركة الأجنبية. تأسيس شركة بريطانية لعقود خارجية لا يعني بذاته أن كل مؤسس يجب أن يسجّل شركة أجنبية في ماليزيا—اسأل مستشارًا ماليزيًا هل يثير نشاطك المحلي الفعلي ذلك. قد تناسب الشركة البريطانية البرمجة أو التصميم أو التسويق الرقمي أو الدعم عن بُعد لعملاء في الخارج حين تريد جهة تعاقد واضحة. توسيع الخدمات عبر شركة سبب تجاري معتاد؛ ولا يحدد وحده أين تُفرض الضريبة على العمل. [القواعد البريطانية](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries) تسمح بإقامة المديرين خارج المملكة المتحدة مع عنوان مسجل مناسب هناك. والأسهم أو منصب المدير ليسا تأشيرة أو إقامة أو حق عمل بريطانيًا، والتأسيس ليس تصريحًا قطاعيًا ماليزيًا. قبل الطلب، وضّح من يملك الأسهم، ومن يدير القرارات اليومية، ومن يتابع الإقرارات والمحاسبة—بما في ذلك أي شخص ذي سيطرة جوهرية.",
      },
      {
        title: "الأسماء وMyKad والجواز: حافظ على الترتيب الرسمي",
        body: "كثيرًا ما تستخدم الأسماء الملايوية bin أو binti بدل لقب غربي. استخدم التهجئة اللاتينية والترتيب كما في جواز السفر أو MyKad حرفيًا. ولا تحذف «bin/binti»، ولا تعكس عناصر الاسم لـ«تبدو إنجليزية»، ولا تخترع لقبًا لـ Companies House. وإن اختلفت تهجئة MyKad والجواز، فنبّه مبكرًا—ولا تعدّل صور المستندات لفرض التطابق. ومعظم المستندات الرسمية الماليزية المستخدمة للهوية تحمل الاسم باللاتينية أصلًا؛ فاسأل قبل طلب الترجمة.",
      },
      {
        title: "الإقامة الضريبية والدخل الأجنبي — وقائع لا إعفاءات عامة",
        body: "وفق [الممارسة الماليزية المبلَّغ عنها لـ OECD](https://www.oecd.org/content/dam/oecd/en/topics/policy-issue-focus/aeoi/malaysia-residency.pdf) (انعكاسًا لقانون ضريبة الدخل 1967)، تُحدَّد إقامة الفرد الضريبية أساسًا باختبارات الحضور الفعلي (ومنها عتبة 182 يومًا الشائعة والظروف النظامية ذات الصلة)—لا بالجنسية وحدها. والمواطنون الماليزيون ليسوا مقيمين ضريبيًا تلقائيًا. وللشركات، تعامل الممارسة الماليزية (قانون ضريبة الدخل 1967، كما تلخّصه [ملاحظة إقامة OECD نفسها](https://www.oecd.org/content/dam/oecd/en/topics/policy-issue-focus/aeoi/malaysia-residency.pdf)) الإقامة على أنها تدور حول الإدارة والتحكم الممارَسَين في ماليزيا—لا محل التأسيس وحده. وشركة بريطانية يتخذ مديروها قرارات استراتيجية في ماليزيا قد تثير إقامة مزدوجة—فاطلب نصيحة ماليزية وبريطانية قبل الاعتماد على أي هيكل. وفي الدخل الأجنبي، تنص [إرشادات LHDN المعدَّلة في 20 يونيو 2024 بشأن الدخل المستلم من الخارج](https://www.hasil.gov.my/wp-content/uploads/20240620-guidelines-tax-treatment-in-relation-to-income-received-from-abroad-amendment-june-2024.pdf) على أنه اعتبارًا من 1 يناير 2022 يخضع الدخل الأجنبي المستلم في ماليزيا من مقيم للضريبة عمومًا، مع إعفاءات محدودة بشروط ونوافذ زمنية في الإرشاد نفسه. لا تفترض أن فاتورة بريطانية أو عنوان شركة بريطانية يلغي الضريبة الماليزية. سجّل وقدّم لدى [LHDN](https://www.hasil.gov.my/) حيث يلزم. و[اتفاقية الازدواج الضريبي بين المملكة المتحدة وماليزيا](https://www.gov.uk/government/publications/malaysia-tax-treaties) (اتفاق 1996 المعدَّل ببروتوكول 2010، سارية) قد توزع حقوق الفرض؛ وليست إعفاءً تلقائيًا. والشركة المؤسسة في المملكة المتحدة مقيمة ضريبيًا فيها عادة وتحتاج سجلات وإقرارات بريطانية.",
      },
      {
        title: "حركة الأموال: سياسة بنك نيجارا دون قواعد مخترعة",
        body: "يصف [بنك نيجارا ماليزيا](https://www.bnm.gov.my/fep) سياسة الصرف الأجنبي بأنها ليبرالية ضمن إطار احترازي، مع قواعد منشورة بحسب الإقامة. وهذا لا يعني أن كل مسار وارد أو منتج بنكي متاح عالميًا، ولا يلغي طلبات مستندات البنك ولا القواعد الضريبية. اسأل بنكك كيف تُسوَّى المدفوعات الواردة وما المستندات التي يطلبها قبل أن تعد عملاءك بمسار تحصيل. والحساب البريطاني لا يحل محل التعامل المصرفي الماليزي.",
      },
      {
        title: "التصديق: ماليزيا ليست طرفًا في اتفاقية الأبوستيل",
        body: "ماليزيا غير مدرجة في [جدول حالة اتفاقية الأبوستيل لدى مؤتمر لاهاي](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41) (وفق الجدول الحالي). فلا تطلب أبوستيلًا متوقعًا أن يُكمل استخدام مستند بريطاني عام في ماليزيا، أو مستند ماليزي عام في المملكة المتحدة، بموجب الاتفاقية. وللمستندات الماليزية التي تحتاج تصديقًا للاستخدام في الخارج، تقوم وزارة الخارجية (Wisma Putra) بـ[تصديق المستندات](https://www.kln.gov.my/web/guest/attestation-of-documents) عبر الإدارة القنصلية قبل أن تؤيّدها البعثات الأجنبية. وللمستندات البريطانية، تتولى [خدمة التصديق البريطانية](https://www.gov.uk/get-document-legalised) الأوراق الصادرة في المملكة المتحدة؛ وقد تطلب جهة ماليزية أو بعثة ماليزية خطوات إضافية. اسأل الجهة المستلمة أولًا—فكثير من خطوات التأسيس والحساب لا تحتاج شيئًا. والتصديق يثبت التوقيع أو الختم لا المضمون.",
      },
      {
        title: "الحساب: مساعدة في الطلب لا موافقة",
        body: "راجع [الباقات الحالية](/packages) لخدمة الحساب المشمولة. نساعد عند الاقتضاء في إعداد وتقديم طلب WorldFirst. المزوّد يقرر الأهلية والمسارات والموافقة؛ ولا نضمن القبول بحسب الإقامة في ماليزيا. أكّد معنا ملاءمة حالتك قبل الدفع. وحساب الأعمال وبوابة الدفع منتجان منفصلان. والجنسية وحدها ليست امتيازًا ولا استبعادًا.",
      },
      {
        title: "المستندات والهوية لدى Companies House",
        body: "[Companies House](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house) تشترط التحقق من هوية المديرين وأصحاب السيطرة الجوهرية (PSC). ويجب ربط الهوية المتحقَّق منها بكل دور ذي صلة؛ فالتحقق بصفة مدير لا يغني عن ربط منفصل لدور PSC حيث ينطبق. وليس كل مساهم PSC. والتحقق عن بُعد عبر مقدم خدمات شركات معتمد (ACSP) متاح من أي دولة. تدعم Eteform هذا المسار لجميع الجنسيات، بما في ذلك الجواز بلا شريحة قابلة للقراءة، مع فحص المستندات—من دون ضمان الموافقة. وقد يدعم MyKad ملفًا ماليزيًا حيث يسمح المسار، لكنه ليس استبدالًا تلقائيًا للجواز في كل خطوة لدى Companies House. راجع [التحقق من الهوية](/identity-verification).",
      },
      {
        title: "تواصل معنا قبل الدفع",
        body: "أخبرنا بنشاطك، وأين تقيم أنت وفريقك، وأسواق عملائك، وتدفق الأموال المتوقع. نشرح الخطوات والمستندات وحدود مساعدتنا. واتساب: +44 7418 316616 — [تواصل مع Eteform](https://wa.me/447418316616).",
      },
    ],
    sectionsEn: [
      {
        title: "A UK Ltd is not an SSM business, an Sdn Bhd or a Malaysian foreign company",
        body: "SSM’s comparison of entities separates paths clearly. A sole proprietorship or partnership is registered under the Registration of Businesses Act 1956. A company such as a Sendirian Berhad (Sdn.Bhd.) is incorporated under the Companies Act 2016. An LLP follows the Limited Liability Partnerships Act 2012. None of these is created by a UK certificate. [MalaysiaBiz](https://malaysiabiz.gov.my/en/portal/pendaftaran-perniagaan) states that sole proprietorship / partnership registration under ROBA 1956 requires the owner to be a Malaysian citizen or permanent resident (age 18+). That citizen/PR rule applies to that ROBA path—not automatically to every Companies Act 2016 company. Personal-name businesses use the name as on the identity card; trade names follow separate naming principles. A UK Ltd does not waive local business or trade licensing—check MalaysiaBiz licensing information and the relevant agency for your activity. If a foreign company will carry on business in Malaysia, SSM’s [Guidelines for Registration of Foreign Company](https://www.ssm.com.my/Pages/Legal_Framework/GUIDELINES/gl6_bi_guidelines_for_registration_of_foreign_company_201117_0.pdf) state it may incorporate a local company or register the foreign company. Forming a UK Ltd for overseas contracts does not, by itself, mean every founder must register a Malaysian foreign company—ask a Malaysian adviser whether your actual local operations trigger that. A UK company can still suit software, design, digital marketing or remote support for overseas clients when you want a clear contracting entity. Expanding services through a company is a normal commercial reason; it does not decide where the work is taxed. [UK rules](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries) allow directors to live abroad, with an appropriate UK registered office. Shares or a directorship are not a UK visa, residence or work right, and incorporation is not a Malaysian sector permit. Before you apply, note who owns the shares, who runs day-to-day decisions, and who will handle filings and accounting—including any person with significant control.",
      },
      {
        title: "Names, MyKad and passport: keep the official order",
        body: "Malay naming often uses bin or binti rather than a Western surname. Use the Latin spelling and order exactly as on your passport or MyKad. Do not drop “bin/binti”, reverse given and family elements to “look English”, or invent a surname for Companies House. If MyKad and passport spellings differ, flag both early—do not edit document images to force a match. Most official Malaysian documents used for identity are already in Latin script for the name line; ask before ordering translations.",
      },
      {
        title: "Tax residence and foreign income — facts, not blanket exemptions",
        body: "[OECD-reported Malaysian practice](https://www.oecd.org/content/dam/oecd/en/topics/policy-issue-focus/aeoi/malaysia-residency.pdf) (reflecting the Income Tax Act 1967) determines individual tax residence mainly by physical presence tests (including the common 182-day threshold and related statutory circumstances)—not by citizenship alone. Malaysian citizens are not automatically tax residents. For companies, Malaysian practice (Income Tax Act 1967, as summarised in the same [OECD residency note](https://www.oecd.org/content/dam/oecd/en/topics/policy-issue-focus/aeoi/malaysia-residency.pdf)) treats residence as turning on management and control exercised in Malaysia—not place of incorporation alone. A UK Ltd whose directors take strategic decisions in Malaysia can raise dual-residence questions—get Malaysian and UK advice before you rely on any structure. On foreign income, LHDN’s [June 2024 guidelines on income received from abroad](https://www.hasil.gov.my/wp-content/uploads/20240620-guidelines-tax-treatment-in-relation-to-income-received-from-abroad-amendment-june-2024.pdf) state that, from 1 January 2022, foreign income received in Malaysia by a resident is generally subject to tax, with limited exemptions under conditions and time windows in that guideline. Do not assume a UK invoice or company address removes Malaysian tax. File with [LHDN](https://www.hasil.gov.my/) where required. The [UK–Malaysia tax treaty](https://www.gov.uk/government/publications/malaysia-tax-treaties) (1996 agreement as amended by the 2010 protocol, in force) can allocate taxing rights; it is not automatic relief. A UK-incorporated company is usually UK tax resident and still needs UK records and filings.",
      },
      {
        title: "Money movement: Bank Negara policy without invented rules",
        body: "[Bank Negara Malaysia](https://www.bnm.gov.my/fep) describes Malaysia’s foreign exchange policy as liberal within a prudential framework, with published rules by residency. That does not mean every inbound route or bank product is universally available, and it does not cancel bank document requests or tax rules. Ask your bank how inbound payments are settled and which documents it needs before promising clients a collection path. A UK account does not replace Malaysian banking practice.",
      },
      {
        title: "Legalisation: Malaysia is not an Apostille Convention party",
        body: "Malaysia does not appear on the [HCCH Apostille Convention status table](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41) (checked against the current table). Do not order an apostille expecting it to complete Malaysian use of a UK public document, or UK use of a Malaysian public document, under the Convention. For Malaysian documents that need authentication for use abroad, the Ministry of Foreign Affairs (Wisma Putra) [attests documents](https://www.kln.gov.my/web/guest/attestation-of-documents) through its Consular Division before foreign missions endorse them. For UK documents, the [UK legalisation service](https://www.gov.uk/get-document-legalised) handles UK-issued papers; a Malaysian recipient or Malaysian mission may still require further steps. Always ask the receiving body first—many formation and banking steps need none. Authentication confirms a signature or seal, not the content.",
      },
      {
        title: "Banking: application help, not approval",
        body: "Check [current packages](/packages) for the account service included. Where applicable, we help prepare and submit a WorldFirst application. The provider decides eligibility, routes and approval; we give no Malaysia-locale guarantee. The formation order is open to any nationality. A business account and a payment gateway are separate products. Nationality alone is neither a privilege nor an exclusion.",
      },
      {
        title: "Documents and identity for Companies House",
        body: "[Companies House](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house) requires identity verification for directors and people with significant control (PSCs). The verified identity must be linked to each relevant role; verifying as a director does not replace a separate PSC linkage where that role applies. Not every shareholder is a PSC. Remote verification through an authorised corporate service provider (ACSP) is available from any country. Eteform supports that route for all nationalities, including passports without a readable chip, subject to document checks—approval is not guaranteed. MyKad may support a Malaysian file where the route allows, but it is never an automatic passport replacement for every Companies House step. See [identity verification](/identity-verification).",
      },
      {
        title: "Talk to us before you pay",
        body: "Tell us your activity, where you and your team live, your customer markets and expected money flow. We will explain the steps, documents and the limits of our help. WhatsApp: +44 7418 316616 — [Contact Eteform](https://wa.me/447418316616).",
      },
    ],
    faqsAr: [
      {
        id: "malaysia-copy-faq-1",
        question: "هل أسجّل شركتي البريطانية اسمًا تجاريًا فرديًا لدى SSM؟",
        answer: "لا. تسجيل المنشأة الفردية/الشراكة بموجب ROBA 1956 مسار ماليزي لمالك مواطن أو مقيم دائم. والشركات المحلية تمر عبر قانون الشركات 2016. تأسيس شركة بريطانية لا يسجّل شيئًا لدى SSM بذاته؛ اسأل مستشارًا فقط إن كان نشاطك الماليزي الفعلي يستدعي شركة محلية أو تسجيل شركة أجنبية.",
      },
      {
        id: "malaysia-copy-faq-2",
        question: "أنا مواطن ماليزي. هل أصبح مقيمًا ضريبيًا تلقائيًا؟",
        answer: "لا. إقامة الأفراد تدور حول اختبارات الحضور الفعلي النظامية، لا الجنسية وحدها. أكّد مع إرشادات LHDN أو مستشار ماليزي.",
      },
      {
        id: "malaysia-copy-faq-3",
        question: "إذا أدير الشركة البريطانية من ماليزيا، أين تُفرض الضريبة؟",
        answer: "تنظر إقامة الشركات الماليزية إلى الإدارة والتحكم في ماليزيا. وقد تثار إقامة مزدوجة واتفاقية. خذ النصيحة قبل التأسيس.",
      },
      {
        id: "malaysia-copy-faq-4",
        question: "هل يجب إعادة كتابة أسماء bin/binti كلقب غربي؟",
        answer: "لا. استخدم تهجئة وترتيب الجواز / MyKad. نبّه للاختلافات مبكرًا؛ ولا تعدّل المستندات.",
      },
      {
        id: "malaysia-copy-faq-5",
        question: "هل سأحصل حتمًا على حساب WorldFirst؟",
        answer: "لا. نساعد في الطلب؛ والمزوّد يقرر الأهلية والخدمات المتاحة لأصحاب الملك المقيمين في ماليزيا.",
      },
      {
        id: "malaysia-copy-faq-6",
        question: "هل يمكن استخدام الأبوستيل بين ماليزيا والمملكة المتحدة؟",
        answer: "ليس بموجب اتفاقية الأبوستيل: ماليزيا غير مدرجة كطرف في جدول حالة مؤتمر لاهاي. استخدم تصديق الخارجية / تأييد البعثة أو التصديق البريطاني كما تطلب الجهة، وأكّد قبل دفع أي خطوة.",
      },
    ],
    faqsEn: [
      {
        id: "malaysia-copy-faq-1",
        question: "Can I put my UK Ltd on SSM as a sole-proprietor business name?",
        answer: "No. Sole proprietorship / partnership registration under ROBA 1956 is a Malaysian path for citizen/PR owners. Local companies use the Companies Act 2016. Forming a UK Ltd does not itself register anything at SSM; ask an adviser only if your actual Malaysian activity triggers a local company or foreign-company registration.",
      },
      {
        id: "malaysia-copy-faq-2",
        question: "I’m a Malaysian citizen. Am I automatically a Malaysian tax resident?",
        answer: "No. Residence for individuals turns on statutory physical-presence tests, not citizenship alone. Confirm with LHDN guidance or a Malaysian adviser.",
      },
      {
        id: "malaysia-copy-faq-3",
        question: "If I manage the UK company from Malaysia, where is it taxed?",
        answer: "Malaysian company residence looks at management and control in Malaysia. Dual residence and treaty questions can arise. Get advice before you incorporate.",
      },
      {
        id: "malaysia-copy-faq-4",
        question: "Do bin/binti names need to be rewritten as a Western surname?",
        answer: "No. Use the passport / MyKad spelling and order. Flag differences early; do not edit documents.",
      },
      {
        id: "malaysia-copy-faq-5",
        question: "Will I definitely get a WorldFirst account?",
        answer: "No. We assist with the application; the provider decides eligibility and available services for Malaysia-resident owners.",
      },
      {
        id: "malaysia-copy-faq-6",
        question: "Can I use an apostille between Malaysia and the UK?",
        answer: "Not under the Apostille Convention: Malaysia is not listed as a party on the HCCH status table. Use MFA attestation / mission endorsement or UK legalisation as the recipient requires, and confirm before you pay for any step.",
      },
    ],
  },
  portugal: {
    h1Ar: "شركة UK Ltd من البرتغال: دليل عملي للمؤسسين",
    h1En: "Forming a UK company from Portugal: a practical guide for founders",
    metaAr: "دليلك لتسجيل شركة Ltd وأنت في البرتغال: NIF مقابل الجواز، والعامل المستقل مقابل unipessoal Lda، وضريبة IVA، والتحقق عبر ACSP، والأبوستيل والضرائب بين البلدين.",
    metaEn: "Forming a UK Ltd while living in Portugal? Understand NIF vs passport, trabalhador independente vs unipessoal Lda, IVA, ACSP checks, apostille and UK–Portugal tax obligations.",
    leadAr: "تختلف احتياجات مصمم منتجات في بورتو يبيع عقودًا متكررة لعملاء أوروبيين عن احتياجات مستشار تقني في لشبونة، أو مواطن برتغالي ما زال ينفّذ عمله من الغارف. ابدأ بالصورة التشغيلية الحقيقية: أي جهة ستوقّع العقود، وأين يُنفَّذ العمل فعليًا، ومن يملك حقوق الملكية الفكرية، وإلى أي حساب تصل الأتعاب؟ يمكن أن تدعم الشركة البريطانية الخاصة المحدودة التعاقد الدولي، لكنها لا تعيد كتابة مكان عملك الفعلي، ولا تحل محل تسجيل برتغالي قد يحتاجه نشاطك أصلًا. تقدّم Eteform خدمات تأسيس الشركات البريطانية عن بُعد والتحقق من الهوية. قارن [الباقات](/packages) و[خدمة التحقق من الهوية](/identity-verification) قبل اختيار المسار. ولا يضمن التأسيس فتح حساب بنكي أو حساب دفع، أو تبرئة ضريبية برتغالية، أو اكتساب حق في الهجرة أو الإقامة.",
    leadEn: "A product designer in Porto, a technical consultant in Lisbon and a Portuguese national still delivering work from the Algarve face different pressures. Start with the operating picture: which entity signs contracts, where the work is performed, who owns the IP, and which account receives the fees? A UK private limited company can support international contracting; it does not rewrite where you work or replace a Portuguese registration your activity already requires. Eteform supports remote UK formation and identity verification. Compare [packages](/packages) and [identity verification](/identity-verification). Formation does not guarantee a bank or payment account, Portuguese tax clearance or immigration rights.",
    sectionsAr: [
      {
        title: "الشركة البريطانية ليست NIF أو unipessoal Lda أو عاملًا مستقلًا",
        body: "تُسجَّل الشركة البريطانية الخاصة المحدودة، UK Ltd، لدى Companies House. أما في البرتغال فتقع الهوية الضريبية الشخصية والأشكال التجارية على مسارات مختلفة. يمثّل رقم التعريف الضريبي، NIF — ويُعرف أيضًا بـ número de contribuinte — هوية الشخص لأغراض الضرائب البرتغالية. ويُمنح حاملو Cartão de Cidadão من المواطنين البرتغاليين رقم NIF تلقائيًا؛ بينما يطلبه غيرهم عبر قنوات هيئة الضرائب والجمارك، Autoridade Tributária e Aduaneira (AT)، الموضّحة على [gov.pt](https://www.gov.pt/servicos/pedir-o-numero-de-identificacao-fiscal-para-pessoa-singular). ولا تصدر الشهادة البريطانية رقم NIF، ولا يغني الجواز عن NIF حين تطلبه الإجراءات البرتغالية. وتختلف أشكال الشركات البرتغالية أيضًا. يغطي مسار Empresa Online أشكال sociedade unipessoal por quotas وsociedade por quotas وsociedade anónima: [أنواع الشركات](https://justica.gov.pt/Como-criar-uma-empresa-online/Tipo-de-empresa). وللشركة ذات الشريك الواحد، unipessoal por quotas، شريك واحد ومسؤولية محدودة برأس مال الشركة، ويجب أن يتضمن اسمها «unipessoal» مع «Lda.»: [التأسيس](https://www.gov.pt/servicos/sociedade-unipessoal-por-quotas-constituicao). وتلك الشركة البرتغالية من نوع Lda ليست شركة بريطانية، والشركة البريطانية لا تنشئ unipessoal أو شركة حصص أو SA برتغالية. والعمل por conta própria بوصفك trabalhador independente (وكثيرًا ما يُذكر مع recibos verdes) مسار ثالث: فتح نشاط لدى Finanças، وإصدار إيصالات إلكترونية، والوفاء بواجبات IRS وIVA وSegurança Social وفق [دليل العامل المستقل على gov.pt](https://www.gov.pt/guias/trabalhar-por-conta-propria-guia-para-trabalhadores-independentes) و[فصله الضريبي](https://www.gov.pt/guias/trabalhar-por-conta-propria-guia-para-trabalhadores-independentes/obrigacoes-fiscais-e-pagamentos-impostos-e-contribuicoes). والتعاقد عن بُعد عبر شركة بريطانية لا يفتح ذلك النشاط البرتغالي تلقائيًا، ولا يحوّلك إلى unipessoal Lda. إذا كان لديك نشاط قائم في البرتغال، فحدّد علاقته بالشركة البريطانية قبل نقل العقود، واستشر محاسبًا برتغاليًا (contabilista certificado). وتسمح [الإرشادات البريطانية](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries) بأن يقيم المدير خارج بريطانيا، مع ضرورة وجود مكتب مسجّل مادي مناسب في نطاق تسجيل الشركة داخل المملكة المتحدة: [قواعد العنوان](https://www.gov.uk/limited-company-formation/company-address). والعنوان المهني البرتغالي لا يغني عن ذلك المكتب البريطاني، كما أن المكتب المسجّل البريطاني ليس إقامة ضريبية برتغالية ولا تأشيرة ولا حق عمل.",
      },
      {
        title: "كتابة الاسم: احتفظ بالعلامات البرتغالية والأسماء الكاملة كما في الجواز",
        body: "راجع حقول الاسم في جواز سفرك الصادر فعليًا، بما فيها العلامات مثل ã وç وó وá وé، واحتفظ بترتيب الأسماء والألقاب كما طُبعت. قارنها بالمنطقة المقروءة آليًا، MRZ. لا تنشئ «اسمًا إنجليزيًا» بحذف العلامات أو إسقاط لقب الأم أو الأب. إذا اختلف السطر الظاهر عن صيغة المنطقة المقروءة آليًا، فاعرض الصيغتين على جهة التحقق قبل الإرسال. وضّح اختلاف التهجئة أو تغيير الاسم بمستند داعم، لا بتعديل صورة الوثيقة. ويلزم [معيار Companies House للتحقق](https://www.gov.uk/guidance/how-to-meet-companies-house-identity-verification-standard) بالتأكد من الاسم وتاريخ الميلاد؛ وليس لديه قاعدة عامة لتحويل كل حرف برتغالي.",
      },
      {
        title: "مستندات الهوية والتحقق عبر ACSP",
        body: "جهّز للمراجعة: جواز السفر وأدلة هوية واضحة؛ والاسم الكامل والأسماء السابقة وتاريخ الميلاد وعنوان السكن وسجل العناوين خلال الاثني عشر شهرًا الماضية وبريدك الإلكتروني الخاص؛ والمستندات المساندة التي تطلبها جهة التحقق؛ وبيانات المديرين والمساهمين وتوزيع الأسهم والأشخاص ذوي السيطرة الجوهرية، مع وصف واضح للنشاط ومكان العمل ومواقع العملاء. يلتزم مزوّد خدمات الشركات المعتمد، ACSP، بمعيار Companies House. وفي مسار الفحص البشري يطلب المعيار وثيقتين مؤهلتين: وثيقتين مصوّرتين من المجموعة A، أو وثيقة منها وأخرى من المجموعة B. ويجب على المقيم خارج بريطانيا تقديم وثيقة حكومية واحدة على الأقل. والجواز غير البيومتري سبب لمناقشة المسار المتاح، لا لوعد بقبول ملف بعينه. توفّر Eteform دعم التحقق عبر ACSP لجميع الجنسيات، بما يشمل جوازات السفر غير المزودة بشريحة، بشرط صلاحية المستندات وكفاية الأدلة واجتياز الفحوص المطلوبة، دون ضمان النجاح. وتخضع الطلبات للمراجعة الاعتيادية للامتثال البريطاني بشأن المالكين والمسيطرين والنشاط ومسار المدفوعات؛ والدعم لا يضمن القبول. [تطلب Companies House التحقق من الهوية](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house) للمديرين وللأشخاص ذوي السيطرة الجوهرية (PSC). اربط الهوية المُتحقَّق منها بكل دور ذي صلة؛ فالتحقق بصفتك مديرًا لا يغني عن ربط منفصل لدور PSC حيث ينطبق. وليس كل مساهم PSC تلقائيًا—فالحقوق والظروف هي التي تحدّد ذلك.",
      },
      {
        title: "الأبوستيل: اسأل الجهة المستقبِلة أولًا",
        body: "يسجّل [جدول الحالة لدى مؤتمر لاهاي](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41) سريان اتفاقية الأبوستيل للبرتغال منذ 4 فبراير 1969 (بالتصديق) وللمملكة المتحدة منذ 24 يناير 1965 (بالتصديق). إذا طلبت جهة برتغالية شهادة شركتك البريطانية، فاسأل هل تحتاج الأصل أم نسخة مصدقة، وأبوستيل ورقيًا أم إلكترونيًا مقبولًا لديها، وترجمة برتغالية. يضيف [مكتب التصديق البريطاني](https://www.gov.uk/get-document-legalised) الأبوستيل إلى المستندات البريطانية المؤهلة، بما فيها بعض شهادات Companies House، ولا يصدّق المستندات الصادرة من البرتغال. أما المستند العام البرتغالي المطلوب استخدامه في الخارج، فتصدر أبوستيله السلطة البرتغالية المختصة: مكتب المدعي العام للجمهورية في لشبونة، مع اختصاص مفوّض لنواب المدعي العام في مقاطعات بورتو وكويمبرا وإيفورا ولمكاتب المقاطعات في ماديرا (فونشال) والأزور (بونتا ديلغادا): [أسئلة الأبوستيل](https://en.ministeriopublico.pt/en/perguntas-frequentes/apostile). وبين دول الاتحاد الأوروبي، يمكن أن يُلغي [التنظيم (EU) 2016/1191](https://online-forms.e-justice.europa.eu/public-documents_en) شرط الأبوستيل لفئات محددة من المستندات العامة المتداولة داخل الاتحاد؛ وهو لا يحوّل شهادة Companies House البريطانية إلى مستند عام للاتحاد الأوروبي. والأبوستيل يوثّق التوقيع أو الختم المعني، ولا يثبت أهلية الحساب أو الإقامة الضريبية.",
      },
      {
        title: "الحسابات والإيصالات عبر الحدود وصياغة IVA",
        body: "اعتبر أهلية الحساب قرارًا مستقلًا عن التأسيس. ونساعدك، ضمن نطاق الخدمة المتفق عليه، في تجهيز طلب WorldFirst وتقديمه؛ ويحدّد المزوّد الأهلية والعملات ومسارات الدفع المرتبطة بالبرتغال، دون ضمان فتح الحساب. وليست إيصالات الاستشارات عبر الحدود قصة ضريبة قيمة مضافة برتغالية واحدة تلقائية. ويتبع العمال المستقلون الذين يصدرون recibos verdes لعملاء في الاتحاد الأوروبي قواعد Portal das Finanças للتمييز بين العملاء المحليين وداخل الاتحاد وغيرهم، بما يشمل التحقق عبر VIES عند الاقتضاء: [الواجبات الضريبية](https://www.gov.pt/guias/trabalhar-por-conta-propria-guia-para-trabalhadores-independentes/obrigacoes-fiscais-e-pagamentos-impostos-e-contribuicoes). وتختلف قواعد مكان التوريد لخدمات B2B وB2C داخل الاتحاد—فاطلب رأي مستشار ضريبي برتغالي.",
      },
      {
        title: "الضرائب والتسجيل المحلي والالتزامات البريطانية",
        body: "تُبنى الإقامة الضريبية البرتغالية وتصنيف IRS للدخل الأجنبي وSegurança Social وأي تحليل للمنشأة الدائمة على مكان إقامتك ومكان ممارسة النشاط، لا على التأسيس البريطاني وحده. راجع [دليل IRS على gov.pt](https://www.gov.pt/guias/imposto-sobre-o-rendimento-das-pessoas-singulares-irs-em-portugal) و[Portal das Finanças](https://www.portaldasfinancas.gov.pt/). ولا نوصي بهيكل شركة أم بريطانية كحل جاهز. والتأسيس البريطاني ليس إعفاءً ضريبيًا برتغاليًا تلقائيًا ولا إسقاطًا لـ IVA أو Segurança Social، ووجود مؤسس مقيم في البرتغال لا يخلق بذاته منشأة دائمة برتغالية للشركة البريطانية. ولا تقدّم Eteform خدمات قانونية أو ضريبية أو تقديم إقرارات برتغالية. وُقِّعت [اتفاقية تجنب الازدواج الضريبي بين المملكة المتحدة والبرتغال](https://www.gov.uk/government/publications/portugal-tax-treaties) في لندن في 15 سبتمبر 2025 ودخلت حيّز النفاذ في 29 ديسمبر 2025، وتحل محل اتفاقية 1968. وتسجّل HMRC سريانها في البرتغال من 1 يناير 2026، وفي المملكة المتحدة من 1 يناير 2026 للضرائب المقتطعة عند المصدر، ومن 1 أبريل 2026 لضريبة الشركات، ومن 6 أبريل 2026 لضريبة الدخل وضريبة الأرباح الرأسمالية. والاتفاقيات توزّع حقوق الفرض؛ وليست إعفاءً شاملًا. خطّط لحسابات Companies House وبيانات التأكيد. ويُطلب [إقرار ضريبة الشركات](https://www.gov.uk/company-tax-returns) عندما تصدر HMRC إشعارًا بتقديمه، حتى مع الخسارة أو دون ضريبة مستحقة.",
      },
      {
        title: "رحلة مستندات افتراضية",
        body: "تدرس إينيس، مصممة منتجات في بورتو، تأسيس شركة بريطانية لعقود خارجية مع الإبقاء على أي نشاط مستقل أو شركة برتغالية قيد النظر. تطابق الاسم الكامل ذي العلامات في جوازها الصادر مع كشف حسابها وسجلات NIF، وتطلب من ACSP حل أي اختلاف في المنطقة المقروءة آليًا، وتراجع مع contabilista certificado مكان تنفيذ العمل والجهة التي ينبغي أن تفوتر وما إذا كانت صياغة IVA البرتغالية أو التصفية الذاتية داخل الاتحاد تنطبق. وإذا طلبت جهة برتغالية لاحقًا شهادتها البريطانية، تؤكد متطلبات التصديق والترجمة قبل أبوستيل بريطاني. هذا مثال افتراضي معلَّم، وليس نتيجة عميل.",
      },
      {
        title: "خطّط لطلبك",
        body: "راجع الباقات، ثم [تواصل مع Eteform](/contact) مع بيانات الإقامة والجنسية ومكان العمل والنشاط قبل الدفع. واتساب: +44 7418 316616 — [محادثة مع Eteform](https://wa.me/447418316616).",
      },
    ],
    sectionsEn: [
      {
        title: "A UK Ltd is not a NIF, unipessoal Lda or trabalhador independente",
        body: "A UK Ltd is registered with Companies House. In Portugal, personal tax identity and commercial vehicles sit on different tracks. The Número de Identificação Fiscal (NIF) — also called número de contribuinte — identifies a person for Portuguese tax purposes. Portuguese citizens with a Cartão de Cidadão receive a NIF automatically; others request one through Autoridade Tributária e Aduaneira (AT) channels on [gov.pt](https://www.gov.pt/servicos/pedir-o-numero-de-identificacao-fiscal-para-pessoa-singular). A UK certificate does not issue a NIF. Portuguese company forms are also separate. Empresa Online covers sociedade unipessoal por quotas, sociedade por quotas and sociedade anónima: [tipos de empresa](https://justica.gov.pt/Como-criar-uma-empresa-online/Tipo-de-empresa). A unipessoal por quotas has a single shareholder, liability limited to company capital, and a firm name that must include “unipessoal” plus “Lda.”: [constituição](https://www.gov.pt/servicos/sociedade-unipessoal-por-quotas-constituicao). That Portuguese Lda is not a UK Ltd. Working por conta própria as a trabalhador independente (often with recibos verdes) is another path: opening activity with Finanças, issuing electronic receipts, and meeting IRS, IVA and Segurança Social duties in the [gov.pt independent-worker guide](https://www.gov.pt/guias/trabalhar-por-conta-propria-guia-para-trabalhadores-independentes) and its [tax chapter](https://www.gov.pt/guias/trabalhar-por-conta-propria-guia-para-trabalhadores-independentes/obrigacoes-fiscais-e-pagamentos-impostos-e-contribuicoes). Remote UK contracting does not automatically open that Portuguese activity or convert you into a unipessoal Lda. If you already trade in Portugal, map how the UK company relates to that status before moving contracts, and ask a Portuguese accountant (contabilista certificado). [Directors may live abroad](https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries), but the company needs an appropriate physical registered office in its UK registration jurisdiction: [company address](https://www.gov.uk/limited-company-formation/company-address). A Portuguese professional address is not a substitute for that UK office, and a UK registered office is not Portuguese tax residence, a visa or a work right.",
      },
      {
        title: "Passport names: keep Portuguese accents and full surnames as issued",
        body: "Use the name fields on your issued passport, including accents such as ã, ç, ó, á and é, and keep given names and surnames as printed. Compare them with the machine-readable zone (MRZ). Do not invent an “English name” by stripping accents or dropping a surname. If the visible line and the MRZ differ, show both to the checker before filing. Explain differences with evidence, not by editing a document image. The [Companies House verification standard](https://www.gov.uk/guidance/how-to-meet-companies-house-identity-verification-standard) confirms name and date of birth; it has no Portuguese-letter conversion rule.",
      },
      {
        title: "Identity checks and documents",
        body: "Prepare for review: passport and clear identity evidence; full and former names, date of birth, home address, the previous 12 months’ address history and your own email; supporting documents the checker requests; and proposed directors, shareholders, share allocation, people with significant control, plus a clear account of the business, place of work and customers. An Authorised Corporate Service Provider (ACSP) must meet Companies House’s verification standard. Manually checked route: two Group A photographic documents, or one Group A plus one Group B; non-UK residents need at least one government-issued document. A non-biometric passport is a reason to discuss the route, not a promise of acceptance. Eteform supports ACSP verification for all nationalities, including chipless passports, subject to valid documents, sufficient evidence and required checks, without guaranteeing success. Ordinary UK compliance screening applies to owners, controllers, activity and payment routes; support does not guarantee acceptance. [Companies House requires identity verification](https://www.gov.uk/guidance/verifying-your-identity-for-companies-house) for directors and people with significant control (PSCs). Link the verified identity to each relevant role; verifying as a director does not replace a separate PSC linkage where that role applies. Not every shareholder is automatically a PSC—rights and circumstances matter.",
      },
      {
        title: "Apostilles: ask the recipient first",
        body: "The [HCCH status table](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41) records the Apostille Convention in force for Portugal from 4 February 1969 (ratification) and for the United Kingdom from 24 January 1965 (ratification). If a Portuguese recipient requests your UK company certificate, ask whether it needs an original or certified copy, a paper or accepted electronic apostille, and a Portuguese translation. The [UK Legalisation Office](https://www.gov.uk/get-document-legalised) apostilles eligible UK documents, including certain Companies House certificates, and cannot legalise Portuguese-issued documents. Portuguese public documents for use abroad are apostilled by Portugal’s competent authority: the Prosecutor General’s Office in Lisbon, with delegated competence to the District Deputy Prosecutors General of Porto, Coimbra and Évora and to the county offices of Madeira (Funchal) and the Azores (Ponta Delgada): [apostille FAQ](https://en.ministeriopublico.pt/en/perguntas-frequentes/apostile). Between EU Member States, [Regulation (EU) 2016/1191](https://online-forms.e-justice.europa.eu/public-documents_en) can remove the apostille for certain listed public documents inside the EU; it does not turn a UK Companies House certificate into an EU public document. An apostille authenticates a signature or seal, not banking eligibility or tax residence.",
      },
      {
        title: "Accounts, cross-border receipts and IVA wording",
        body: "Treat account eligibility as separate from formation. Within agreed scope we help prepare and submit a WorldFirst application; WorldFirst decides eligibility, currencies and Portugal-related routes—no account guarantee. Cross-border consultancy receipts are not one automatic IVA story. Independent workers issuing recibos verdes for EU clients follow Portal das Finanças rules for domestic, intra-EU and other foreign clients, including VIES checks where relevant: [obrigações fiscais](https://www.gov.pt/guias/trabalhar-por-conta-propria-guia-para-trabalhadores-independentes/obrigacoes-fiscais-e-pagamentos-impostos-e-contribuicoes). Intra-EU B2B and B2C place-of-supply rules differ—ask a Portuguese tax adviser.",
      },
      {
        title: "Tax, local registration and UK filings",
        body: "Portuguese tax residence, IRS categorisation of foreign-source income, Segurança Social and any permanent-establishment analysis turn on where you live and where the activity is carried on, not on UK incorporation alone. See [gov.pt’s IRS guide](https://www.gov.pt/guias/imposto-sobre-o-rendimento-das-pessoas-singulares-irs-em-portugal) and the AT [Portal das Finanças](https://www.portaldasfinancas.gov.pt/). We do not prescribe a UK-parent structure. UK incorporation is not an automatic Portuguese tax holiday or IVA / Segurança Social waiver, and living in Portugal as a founder does not by itself create a Portuguese permanent establishment of a UK company. Eteform does not offer Portuguese legal, tax or filing services. The [UK–Portugal double taxation convention](https://www.gov.uk/government/publications/portugal-tax-treaties) was signed in London on 15 September 2025 and entered into force on 29 December 2025, replacing the 1968 convention. HMRC records it as effective in Portugal from 1 January 2026, and in the UK from 1 January 2026 for taxes withheld at source, 1 April 2026 for Corporation Tax and 6 April 2026 for Income Tax and Capital Gains Tax. Treaties allocate taxing rights; they are not a blanket exemption. Plan Companies House accounts and confirmation statements. A [Company Tax Return](https://www.gov.uk/company-tax-returns) is required when HMRC issues a notice to deliver one, even on a loss or with no Corporation Tax payable.",
      },
      {
        title: "A hypothetical document journey",
        body: "Inês, a product designer based in Porto, considers a UK Ltd for overseas retainers while keeping any Portuguese independent activity or company status in view. She matches the accented full name on her issued passport with her bank statement and NIF records, asks the ACSP to resolve any MRZ mismatch, and reviews with a contabilista certificado where the work is performed, which entity should invoice, and whether Portuguese IVA wording or an intra-EU reverse charge applies. If a Portuguese body later requests her UK certificate, she confirms certification and translation needs before a UK apostille. This is a labelled hypothetical, not a client result.",
      },
      {
        title: "Plan your application",
        body: "Review packages, then [contact Eteform](/contact) with residence, nationality, place of work and activity before payment. WhatsApp: +44 7418 316616 — [chat with Eteform](https://wa.me/447418316616).",
      },
    ],
    faqsAr: [
      {
        id: "portugal-copy-faq-1",
        question: "هل يمكنني أن أكون مديرًا بريطانيًا وأنا مقيم في البرتغال؟",
        answer: "نعم، بشرط أهلية المدير والتحقق من الهوية؛ والإقامة في بريطانيا غير مطلوبة. والعمل من البرتغال يحتاج مراجعة ضريبية واجتماعية وتسجيلية برتغالية.",
      },
      {
        id: "portugal-copy-faq-2",
        question: "هل تمنحني الشركة البريطانية رقم NIF أو تنشئ unipessoal Lda؟",
        answer: "لا. NIF معرّف ضريبي برتغالي عبر AT / gov.pt. وunipessoal Lda شركة برتغالية—وليست حدث تسجيل في Companies House.",
      },
      {
        id: "portugal-copy-faq-3",
        question: "هل الشركة البريطانية هي نفسها فتح نشاط trabalhador independente؟",
        answer: "لا. النشاط المستقل يشمل Finanças وrecibos verdes وIRS وIVA وSegurança Social وفق الإرشاد البرتغالي.",
      },
      {
        id: "portugal-copy-faq-4",
        question: "هل يجب أن تظهر كل فاتورة ضريبة IVA برتغالية أو أن تكون صفرية؟",
        answer: "لا. المعاملة تعتمد على النظام وحالة العميل والموقع، بما يشمل قواعد داخل الاتحاد.",
      },
      {
        id: "portugal-copy-faq-5",
        question: "ماذا لو احتوى الجواز على علامات أو ألقاب متعددة واختلفت مستندات أخرى؟",
        answer: "قدّم الملف وفق الجواز الصادر واعرض السطر الظاهر والمنطقة المقروءة آليًا. لا تحذف العلامات أو الألقاب بنفسك.",
      },
      {
        id: "portugal-copy-faq-6",
        question: "هل الأبوستيل مطلوب دائمًا، وهل يلغي تنظيم المستندات العامة الأوروبي الحاجة إليه؟",
        answer: "فقط عندما تطلبه الجهة المستقبِلة. أكّد نوع النسخة والترجمة أولًا. المستندات البريطانية عبر مكتب التصديق البريطاني؛ والمستندات البرتغالية عبر مكتب المدعي العام للجمهورية (مع الخدمات المفوّضة في المقاطعات والمناطق المستقلة). ويمكن أن يلغي التنظيم (EU) 2016/1191 الأبوستيل لفئات محددة بين دول الاتحاد؛ وهو لا يغطي شهادات الشركات البريطانية بوصفها مستندات للاتحاد الأوروبي.",
      },
    ],
    faqsEn: [
      {
        id: "portugal-copy-faq-1",
        question: "Can I be a UK director while living in Portugal?",
        answer: "Yes, subject to director eligibility and identity checks; UK residence is not required. Work from Portugal still needs Portuguese tax, social and registration review.",
      },
      {
        id: "portugal-copy-faq-2",
        question: "Does a UK Ltd give me a NIF or create a unipessoal Lda?",
        answer: "No. A NIF is a Portuguese tax identifier via AT / gov.pt. A unipessoal Lda is a Portuguese company—not a Companies House event.",
      },
      {
        id: "portugal-copy-faq-3",
        question: "Is a UK Ltd the same as opening trabalhador independente activity?",
        answer: "No. Independent activity involves Finanças, recibos verdes, IRS, IVA and Segurança Social under Portuguese guidance.",
      },
      {
        id: "portugal-copy-faq-4",
        question: "Must every invoice show Portuguese IVA or be zero-rated?",
        answer: "No. Treatment depends on regime, client status and location, including intra-EU rules.",
      },
      {
        id: "portugal-copy-faq-5",
        question: "What if my passport has accents or multiple surnames but other documents differ?",
        answer: "File from the issued passport and show both the visual line and the MRZ. Do not strip accents or drop surnames yourself.",
      },
      {
        id: "portugal-copy-faq-6",
        question: "Is an apostille always required, and does the EU public-documents regulation remove it?",
        answer: "Only when the recipient asks. Confirm copy type and translation first. UK documents use the UK Legalisation Office; Portuguese-issued documents use the Prosecutor General’s Office (with delegated district and autonomous-region services). Regulation (EU) 2016/1191 can remove apostille for certain listed EU-to-EU public documents; it does not cover UK company certificates as EU documents.",
      },
    ],
  },
};

export function isPriorityCountrySlug(slug: string): slug is PriorityCountrySlug {
  return (PRIORITY_COUNTRY_SLUGS as readonly string[]).includes(slug);
}

export function getPriorityCountryCopy(slug: string): PriorityCountryCopy | null {
  if (!isPriorityCountrySlug(slug)) return null;
  return priorityCountryCopy[slug];
}

export function priorityCountryFaqs(
  slug: string,
  locale: SiteLocale,
): { id: string; question: string; answer: string }[] | null {
  const copy = getPriorityCountryCopy(slug);
  if (!copy) return null;
  return locale === "en" ? copy.faqsEn : copy.faqsAr;
}
