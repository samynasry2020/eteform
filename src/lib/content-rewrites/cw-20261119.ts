/**
 * 19 Nov 2026 — Content Writer batches 1–3 (GM approved «نزّل») + country ID-check breakdown.
 * Applied to the FINAL guide post (after content-final ops and applyContentRewrites), so every
 * old string below is exactly what the live page rendered on 19 Nov 2026. Wording only.
 * Remove the call in wordpress.ts (and this file) to revert.
 */
import type { GuidePost } from "@/lib/guide-types";

type Pair = [string | RegExp, string];

const IDV_AR = "تحقق الهوية (تحقق مدير واحد بجواز ذي شريحة مشمول في الباقة؛ £30 لكل شخص إضافي، و£120 للجواز بلا شريحة)";

const POST_CONTENT: Record<string, Pair[]> = {
  "change-director-service-address-uk": [
    ["TM01", "CH01"],
  ],
  "en:how-to-change-uk-company-directors-2026": [
    ["<li><strong>Wise / Revolut:</strong> They will need to perform identity checks (KYC) on the new director.</li>\n", ""],
    ["and how to update Wise and Stripe in 2026.", "and the 14-day Companies House deadline."],
  ],
  "en:uk-sic-codes-selection-guide-2026": [
    [
      "For Arab founders, choosing the right SIC code is not just a formality; it&#8217;s a critical part of your &#8220;Identity&#8221; that banks like <strong>Wise</strong> and <strong><a href=\"/activity/stripe-payment-gateways\">Stripe</a></strong> use to assess your risk profile. In 2026, using a code that accurately reflects your digital business model is the foundation of a healthy compliance status.",
      "Companies House uses the SIC code as the company&#8217;s nature of business on the public register. Choose the code that matches what the company actually does.",
    ],
    [
      "For Arab founders, choosing the right SIC code is not just a formality; it's a critical part of your \"Identity\" that banks like <strong>Wise</strong> and <strong><a href=\"/activity/stripe-payment-gateways\">Stripe</a></strong> use to assess your risk profile. In 2026, using a code that accurately reflects your digital business model is the foundation of a healthy compliance status.",
      "Companies House uses the SIC code as the company's nature of business on the public register. Choose the code that matches what the company actually does.",
    ],
    [
      "Using these codes incorrectly can lead to instant bank account closures.",
      "Use only a code from the condensed Companies House list. A filing that uses a code outside that list may be rejected.",
    ],
    [
      "<h2>How Your SIC Code Affects Your Bank Account</h2>",
      "<h2>What the SIC code records</h2>",
    ],
    [
      "<p>Banks like <a href=\"/guide/open-wise-revolut-business-uk-guide-2026\">Wise Business and Revolut</a> perform automated reviews. If you choose a code related to financial services (like 64990) or real estate when you are actually selling clothes, you will be flagged as &#8220;High Risk,&#8221; and you will be asked for impossible documentation or rejected outright.</p>",
      "<p>The SIC code is the nature-of-business code on the Companies House register. If the activity is financial intermediation not elsewhere classified, the condensed list checked on 25 December 2026 uses 64999. The code should describe the activity the company actually carries on.</p>",
    ],
    [
      "<p>Banks like <a href=\"/guide/open-wise-revolut-business-uk-guide-2026\">Wise Business and Revolut</a> perform automated reviews. If you choose a code related to financial services (like 64990) or real estate when you are actually selling clothes, you will be flagged as \"High Risk,\" and you will be asked for impossible documentation or rejected outright.</p>",
      "<p>The SIC code is the nature-of-business code on the Companies House register. If the activity is financial intermediation not elsewhere classified, the condensed list checked on 25 December 2026 uses 64999. The code should describe the activity the company actually carries on.</p>",
    ],
    [
      "<p><strong>Golden Rule:</strong> Your business description on your website must match the SIC code registered with <strong>Companies House</strong>.</p>",
      "<p>The public register should describe the company&#8217;s current activity. If the activity changes, the SIC code can be updated on a confirmation statement.</p>",
    ],
    [
      "<h2>The Impact of SIC Codes on VAT</h2>",
      "<h2>SIC code and VAT registration</h2>",
    ],
    [
      "<p>When you apply for <a href=\"/guide/common-uk-vat-mistakes-arab-founders-2026\">VAT registration</a>, HMRC looks at the activity code to determine if you qualify for certain tax schemes (like the Flat Rate Scheme). A mismatch between the code and your actual sales invoices raises red flags and may lead to a tax audit.</p>",
      "<p>A SIC code describes the nature of business at Companies House. It is not a VAT number. VAT registration is a separate HMRC application.</p>",
    ],
    [
      "<h2>Safe vs. High-Risk Codes</h2>",
      "<h2>Example SIC codes</h2>",
    ],
    [
      "<h2>Comparison Table: \"Safe\" vs. \"High Risk\" Codes</h2>",
      "<h2>Example SIC codes by activity</h2>",
    ],
    ["<th>Bank Acceptance Level</th>", "<th>Condensed list description</th>"],
    ["<td>Online Clothing Store</td>\n<td>47910</td>\n<td>✅ Very High</td>", "<td>Online Clothing Store</td>\n<td>47910</td>\n<td>Retail sale via mail order houses or via Internet</td>"],
    ["<td>App Development</td>\n<td>62012</td>\n<td>✅ Very High</td>", "<td>App Development</td>\n<td>62012</td>\n<td>Business and domestic software development</td>"],
    ["<td>❌ Very Low (Requires Licenses)</td>", "<td>Financial intermediation not elsewhere classified</td>"],
    ["<td>⚠️ Moderate (Requires Extra Documentation)</td>", "<td>Other letting and operating of own or leased real estate</td>"],
    ["70222 (or 70229)", "70229"],
    [
      "If you start a new business line, you can add up to three more codes.",
      "A company can have up to 4 SIC codes in total.",
    ],
    [
      "There are over 700 codes to choose from.",
      "The condensed Companies House list checked on 25 December 2026 contains 731 codes.",
    ],
    [
      "<li><strong>Banking Accuracy:</strong> Banks like <strong>Wise</strong> or <strong>Revolut</strong> monitor your activity. If your code says &#8220;Education&#8221; but your bank statements show &#8220;Shoe Sales,&#8221; your account may be flagged for review.</li>",
      "<li><strong>Public record:</strong> The SIC code is the nature of business shown for the company. It should match the activity the company now carries on.</li>",
    ],
    [
      "<li><strong>Banking Accuracy:</strong> Banks like <strong>Wise</strong> or <strong>Revolut</strong> monitor your activity. If your code says \"Education\" but your bank statements show \"Shoe Sales,\" your account may be flagged for review.</li>",
      "<li><strong>Public record:</strong> The SIC code is the nature of business shown for the company. It should match the activity the company now carries on.</li>",
    ],
    ["to ensure your banking success.", "if you want help choosing a code that matches the activity."],
  ],
  "en:how-to-file-cs01-guide-2026": [
    [
      "In this guide from <strong>Eteform.com</strong>, we explain what the CS01 is and how to file it correctly.",
      "What is a confirmation statement? It is the annual CS01 filing that confirms the company details Companies House holds. This guide explains how to file it.",
    ],
    [
      "<h2>What is the Confirmation Statement?</h2>",
      "<h2>What is a confirmation statement?</h2>",
    ],
    [
      "<h1>How to File Your UK Confirmation Statement (CS01) — 2026 Guide</h1>",
      "",
    ],
    [
      "<h2>How to File Your UK Confirmation Statement (CS01) — 2026 Guide</h2>",
      "",
    ],
    [
      "In 2026, the process is fully digital and takes less than 5 minutes if your records are organized.",
      "You can file online or by post. Online filing costs £50. Filing form CS01 by post costs £110. Source: <a href=\"https://www.gov.uk/running-a-limited-company/confirmation-statement\">GOV.UK confirmation statement guidance</a>, checked 25 December 2026.",
    ],
    [
      "You must file a Confirmation Statement at least <strong>once every 12 months</strong>. You have a 14-day \"grace period\" after the anniversary of your incorporation to submit it.",
      "You must review the company records and file at least <strong>one confirmation statement every 12 months</strong>. The review period ends 12 months after the confirmation statement date on the last statement, or 12 months after incorporation if this is the first statement. You can file up to 14 days after the review period ends. You must file even if the company is dormant or nothing has changed.",
    ],
    [
      "<strong>Warning:</strong> Missing the CS01 deadline is a criminal offense. Companies House will eventually assume the company is no longer trading and will start the process to dissolve it forcibly.",
      "<strong>Warning:</strong> GOV.UK says you can be fined up to £5,000 and the company may be struck off if you do not file the confirmation statement.",
    ],
    [
      "If details have changed, you must file the update forms (like AD01 for address or AP01 for directors) <strong>before</strong> or at the same time as the CS01.",
      "A confirmation statement can report some changes, such as the SIC code, the statement of capital, and shareholder information. Other changes, such as a registered office change on <a href=\"/en/guide/change-registered-office-ad01\">form AD01</a> or a director appointment on AP01, must be filed separately. See the <a href=\"/en/guide/how-to-change-uk-company-directors-2026\">director appointment and removal guide</a>.",
    ],
    [
      "There is a small annual filing fee paid to Companies House. At <strong>Eteform</strong>, we include this fee in our <a href=\"/service/confirmation_statement\">CS01 Filing Service</a>.",
      "The Companies House fee is £50 online or £110 by post. The <a href=\"/en/service/confirmation-statement\">confirmation statement filing service</a> is £189 a year and includes the Companies House filing fee.",
    ],
    [
      "<p>A: Unlike accounts, there is no automatic \"monetary fine\" for a late CS01, but the threat of company strike-off is very real and happens quickly.</p>",
      "<p>A: GOV.UK says you can be fined up to £5,000 and the company may be struck off if the confirmation statement is not filed.</p>",
    ],
    [
      "<p>A: Yes! Our <strong>Renewal Packages</strong> include the automatic filing of your Confirmation Statement so you never have to worry about missing the deadline.</p>",
      "<p>A: The <a href=\"/en/service/confirmation-statement\">confirmation statement filing service</a> prepares and files the CS01 for £189 a year, including the Companies House filing fee.</p>",
    ],
    [
      /<h2>Who is a "Person with Significant Control" \(PSC\)\?<\/h2>[\s\S]*$/,
      "<h2>Persons with significant control</h2>\n<p>The confirmation statement includes people with significant control. Who counts as a PSC, and what the register records, is explained in the <a href=\"/en/guide/psc-register-uk\">UK PSC register guide</a>.</p>",
    ],
  ],
  "en:uk-corporation-tax-guide-2026": [
    ["<h1>Understanding UK Corporation Tax — A Founder's Guide 2026</h1>", ""],
    ["<h2>Understanding UK Corporation Tax — A Founder's Guide 2026</h2>", ""],
    [
      "Paying your taxes on time and maintaining clean accounts is what allows you to maintain premium services like <strong><a href=\"/activity/stripe-payment-gateways\">Stripe</a></strong> and <strong>Wise</strong>. It is the price of participating in the world's most trusted economy.",
      "Corporation tax is charged on the company's profits. The Company Tax Return is due 12 months after the accounting period ends. Payment is usually due 9 months and 1 day after the accounting period ends. If you need the return prepared and filed, see the <a href=\"/en/service/ct600-filing\">CT600 Corporation Tax return</a> service. Registration and the company UTR are covered on the <a href=\"/en/service/corporation-tax\">Corporation Tax registration</a> page.",
    ],
    [
      "\"headline\": \"Understanding UK Corporation Tax — A Founder's Guide 2026\"",
      "\"headline\": \"Corporation tax: UK rates and deadlines\"",
    ],
  ],
  "en:uk-paye-and-hiring-guide-2026": [
    ["<h1>PAYE and Hiring Your First UK Employee from the Gulf — 2026 Guide</h1>", ""],
    ["<h2>PAYE and Hiring Your First UK Employee from the Gulf — 2026 Guide</h2>", ""],
    [
      "You must register as an employer if your employee earns more than <strong>£123 per week</strong> (2026 figures). Even if the employee works part-time, the responsibility lies with the UK company.",
      "PAYE is HMRC's system for collecting Income Tax and National Insurance from employment. GOV.UK says you must register for PAYE if, in the current tax year, an employee is paid £96 or more a week, gets expenses and benefits, gets a pension, has had another job, or has received Jobseeker's Allowance, Employment and Support Allowance or Incapacity Benefit. You normally must register before the first payday. You cannot register more than 2 months before you start paying people. A limited company must register even if it is only paying a director. Sources: <a href=\"https://www.gov.uk/paye-for-employers\">PAYE and payroll for employers</a> and <a href=\"https://www.gov.uk/register-employer\">Register as an employer</a>, checked 25 December 2026.",
    ],
    [
      "Neglecting this can lead to fines of up to £60,000 per worker.",
      "GOV.UK says a civil penalty can be up to £60,000 for each illegal worker if the correct right to work checks were not made. Source: <a href=\"https://www.gov.uk/penalties-for-employing-illegal-workers\">Penalties for employing illegal workers</a>, checked 25 December 2026.",
    ],
    [
      "<strong>Eteform</strong> can assist you with <a href=\"/service/paye_setup\">PAYE registration service</a>. You will receive an Employer Reference Number (ERN) to use in all correspondence.",
      "If you need the company registered as an employer, see <a href=\"/en/service/paye-setup\">PAYE registration and employer setup</a>. HMRC sends the employer PAYE reference after registration.",
    ],
    [
      "<strong>Eteform</strong> can assist you with <a href=\"/en/service/paye-setup\">PAYE registration service</a>. You will receive an Employer Reference Number (ERN) to use in all correspondence.",
      "If you need the company registered as an employer, see <a href=\"/en/service/paye-setup\">PAYE registration and employer setup</a>. HMRC sends the employer PAYE reference after registration.",
    ],
    [
      /<strong>Eteform<\/strong> can assist you with <a href="[^"]+">PAYE registration service<\/a>\. You will receive an Employer Reference Number \(ERN\) to use in all correspondence\./,
      "If you need the company registered as an employer, see <a href=\"/en/service/paye-setup\">PAYE registration and employer setup</a>. HMRC sends the employer PAYE reference after registration.",
    ],
    ["~13.8% (above a certain threshold)", "15% on earnings above £96 a week for 2026 to 2027"],
    ["3% of qualifying earnings", "Employer contribution for eligible staff"],
    ["£150 - £300 per year", "Depends on the insurer"],
    [
      "<h2>Employee vs. Independent Contractor (Freelancer)</h2>",
      "<p>GOV.UK says an employer must enrol staff aged 22 to State Pension age who earn at least £10,000 a year and normally work in the UK, and must pay an employer contribution. Employers' liability insurance is usually required once you employ staff. The insurance cost depends on the insurer.</p>\n<h2>Employee vs. Independent Contractor (Freelancer)</h2>",
    ],
    [
      "If your team is located in the Arab world and you are just paying them via <strong>Wise</strong> or <strong>Deel</strong>, you are NOT a UK employer. These rules only apply if you hire people who are tax-resident in the UK.",
      "PAYE applies when the company pays employees. It does not apply only because the company pays a contractor who works outside the UK.",
    ],
    [
      "\"headline\": \"PAYE and Hiring Your First UK Employee from the Gulf — 2026 Guide\"",
      "\"headline\": \"PAYE for employers\"",
    ],
  ],
  "skilled-worker-visa-uk-guide-for-employers-2026": [
    [
      "يجب أن تكون الشركة نشطة، تمتلك حساباً بنكياً بريطانياً (مثل Wise أو Revolut)، وتلتزم بتقديم الحسابات السنوية و",
      "يجب أن تكون الشركة مؤهلة للحصول على رخصة كفالة من وزارة الداخلية، وتلتزم بتقديم الحسابات السنوية و",
    ],
    [
      "يجب ألا يقل الراتب عن £38,700 سنوياً (أو الراتب السائد للمهنة، أيهما أعلى)، مع وجود استثناءات لبعض المهن الطبية والناشئين.",
      "الراتب المعتاد لا يقل عن £41,700 سنوياً أو الراتب السائد للمهنة، أيهما أعلى. المصدر: <a href=\"https://www.gov.uk/skilled-worker-visa/your-job\">GOV.UK Skilled Worker visa: Your job</a>، وتم التحقق في 25 ديسمبر 2026.",
    ],
    [
      "يجب على الموظف إثبات كفاءته في اللغة (مستوى B1).",
      "يجب عادة إثبات الإنجليزية، واختبار اللغة المعتمد للطلبات الجديدة يكون بمستوى B2 على الأقل ما لم ينطبق إعفاء. المصدر: <a href=\"https://www.gov.uk/skilled-worker-visa/knowledge-of-english\">GOV.UK Skilled Worker visa: Knowledge of English</a>، وتم التحقق في 25 ديسمبر 2026.",
    ],
    [
      "إذا كنت تمتلك شركة UK Ltd بنسبة 100%، يمكنك كفالة نفسك كمدير، بشرط أن تحقق الشركة أرباحاً كافية لتغطية راتبك والرسوم الحكومية، وأن تتبع الشركة إجراءات \"التعيين العادل\".",
      "امتلاك الشركة وحده لا يمنح تأشيرة عمل. يلزم رخصة كفالة، ووظيفة مؤهلة، وراتب يستوفي قواعد الوظيفة. قرار الرخصة والتأشيرة لوزارة الداخلية.",
    ],
    [
      "يجب أن تكون الشركة قد أمضت فترة في العمل (يفضل 6 أشهر على الأقل) ولديها سجل محاسبي نظيف عبر <strong>Eteform</strong>.",
      "يجب أن تستوفي الشركة شروط رخصة الكفالة. لا يوجد في صفحات GOV.UK التي روجعت في 25 ديسمبر 2026 شرط عام بأن تكون الشركة قد عملت 6 أشهر.",
    ],
    [
      "تستغرق المعالجة من 4 إلى 8 أسابيع.",
      "تقول GOV.UK إن معظم طلبات رخصة الكفالة تُعالج في أقل من 8 أسابيع.",
    ],
    ["£536", "£611 للكفيل الصغير أو الخيري، و£1,682 للكفيل المتوسط أو الكبير"],
    ["£239", "£525"],
    [
      "<td>£364 عن كل سنة للموظف</td>",
      "<td>قد تُستحق رسوم مهارات الهجرة. لم يُدرج مبلغ هنا لأن جدول الرسوم يحتاج مراجعة منفصلة.</td>",
    ],
    [
      "نعم، بعد 5 سنوات من العمل المستمر، يحق للموظف وعائلته التقديم على \"الاستقرار\" (ILR) ثم الجنسية البريطانية.",
      "تقول GOV.UK إنه بعد 5 سنوات قد يمكن التقديم للاستقرار إذا استوفيت الشروط الأخرى. هذا ليس حقاً تلقائياً.",
    ],
    [
      "نحن نضمن لك <strong>الامتثال الضريبي والمحاسبي</strong>، وهو الركن الأساسي لقبول طلب رخصة الكفالة. كما نوفر لك خطابات التأكيد المطلوبة للبنوك والجهات الرسمية.",
      "يمكن لـ ETEFORM تجهيز الشركة وطلب رخصة الكفالة وطلب التأشيرة ضمن نطاق الخدمة. قرار الرخصة والتأشيرة يصدر من الجهة البريطانية المختصة.",
    ],
  ],
  "innovator-founder-visa-uk-guide-2026": [
    [
      "هذه التأشيرة هي المسار الأسرع لرواد الأعمال العرب الراغبين في الانتقال للعيش وإدارة مشاريعهم من قلب لندن، مع إمكانية الحصول على الإقامة الدائمة (ILR) بعد 3 سنوات فقط.",
      "هذه التأشيرة لمن يريد تأسيس عمل مبتكر وإدارته في بريطانيا، بعد اعتماد جهة معتمدة. تقول GOV.UK إنه قد يمكن التقديم للاستقرار بعد 3 سنوات إذا استوفيت الشروط الأخرى.",
    ],
    [
      "<strong>لا يوجد حد أدنى للاستثمار المالي:</strong> تم إلغاء شرط الـ £50,000 القديم؛ التركيز الآن هو على \"جودة الفكرة\" وليس فقط حجم المال.",
      "<strong>لا يوجد حد استثمار ثابت مثل الشرط القديم:</strong> ألغت GOV.UK شرط الاستثمار السابق. ما زال المتقدم يحتاج عادة إلى £1,270 في حسابه لمدة 28 يوماً، ورسوم الاعتماد £1,000، ورسوم التأشيرة £1,357 عند التقديم من خارج بريطانيا. المصدر: <a href=\"https://www.gov.uk/innovator-founder-visa\">Innovator Founder visa</a>، وتم التحقق في 25 ديسمبر 2026.",
    ],
    [
      "<h3>الخطوة 1: تأسيس الشركة وبناء النموذج الأولي</h3>",
      "<h3>الخطوة 1: اعتماد الفكرة قبل طلب التأشيرة</h3>",
    ],
    [
      "ابدأ بتأسيس شركتك الـ UK عبر Eteform لتبدأ في بناء \"سجل أعمال\" (Track Record) وتجربة فكرتك في السوق البريطاني فعلياً.",
      "تقول GOV.UK إن الفكرة يجب أن تكون جديدة، ولا يمكن الانضمام إلى عمل يتداول بالفعل. الاعتماد من الجهة المعتمدة يسبق طلب التأشيرة.",
    ],
  ],
  "en:uk-global-talent-visa-guide-2026": [
    [
      "Once you have your endorsement letter, the actual visa application with the Home Office is a simple formality. Approval rates for endorsed candidates are nearly 100%.",
      "GOV.UK says you will not automatically get a visa if you have been endorsed. The visa application is a separate decision. Source: <a href=\"https://www.gov.uk/global-talent-digital-technology/apply-for-endorsement\">Global Talent digital technology endorsement</a>, checked 25 December 2026.",
    ],
    [
      "If you are endorsed as a \"Talent\" (leader), you can apply for permanent residency (ILR) after just <strong>3 years</strong>.",
      "GOV.UK says you may be able to apply for indefinite leave to remain after 3 or 5 years, depending on the field and how you apply.",
    ],
  ],
  "uk-paye-and-employment-guide-for-arab-founders-2026": [
    ["<h1>نظام PAYE وتوظيف أول موظف في بريطانيا وأنت في الخليج — دليل 2026</h1>", ""],
    ["<h2>نظام PAYE وتوظيف أول موظف في بريطانيا وأنت في الخليج — دليل 2026</h2>", ""],
    [
      "يجب عليك التسجيل كصاحب عمل (Employer) إذا كان موظفك يتقاضى أكثر من <strong>£123 أسبوعياً</strong> (أرقام 2026).",
      "نظام PAYE هو نظام HMRC لتحصيل ضريبة الدخل والتأمين الوطني من أجر الموظف. وفق GOV.UK يجب التسجيل إذا كان الموظف، في سنة الضريبة الحالية، يتقاضى £96 أو أكثر أسبوعياً، أو يحصل على مصروفات ومزايا، أو معاش، أو كانت له وظيفة أخرى، أو حصل على بعض الإعانات المذكورة في الدليل الرسمي. المصدر: <a href=\"https://www.gov.uk/paye-for-employers\">PAYE and payroll for employers</a>، وتم التحقق في 25 ديسمبر 2026.",
    ],
    ["~13.8% (فوق حد معين)", "15% على الأجر فوق £96 أسبوعياً لسنة 2026 إلى 2027"],
    ["3% من الراتب المؤهل", "مساهمة صاحب العمل للموظفين المؤهلين"],
    ["£150 - £300 سنوياً", "تعتمد على شركة التأمين"],
    [
      "ستحصل على رقم مرجعي (Employer Reference Number) تستخدمه في كافة المراسلات.",
      "بعد التسجيل ترسل HMRC رقم PAYE الخاص بصاحب العمل.",
    ],
    [
      "<h2>الفرق بين \"الموظف\" و \"المقاول المستقل\" (Freelancer)</h2>",
      "<p>يقول GOV.UK إن صاحب العمل يجب أن يسجل الموظفين بين سن 22 وسن معاش الدولة الذين يتقاضون £10,000 سنوياً على الأقل ويعملون عادة في بريطانيا، وأن يدفع مساهمة صاحب العمل. تأمين مسؤولية صاحب العمل مطلوب عادة عند توظيف عامل، وتكلفته تعتمد على شركة التأمين.</p>\n<h2>الفرق بين \"الموظف\" و \"المقاول المستقل\" (Freelancer)</h2>",
    ],
  ],
  "en:how-to-change-uk-company-name-2026": [
    ["<h1>How to Change Your UK Company Name — Step-by-Step Guide 2026</h1>", ""],
    ["<h2>How to Change Your UK Company Name — Step-by-Step Guide 2026</h2>", ""],
    [
      "In 2026, maintaining consistency across all digital platforms is vital for <strong><a href=\"/activity/stripe-payment-gateways\">Stripe</a></strong> and bank stability.",
      "The company number stays the same. The new name takes effect only when Companies House registers it.",
    ],
    [
      "<p>The process involves filing form <strong>NM01</strong> and requires the following:</p>",
      "<p>A company can change its name by a special resolution, or by a method set out in its articles of association. The name must follow the Companies House rules for company names. The name does not officially change until Companies House registers it. Source: <a href=\"https://www.gov.uk/make-changes-to-your-limited-company/company-name\">GOV.UK company name guidance</a>, checked 25 December 2026.</p>\n<p>If the change is by special resolution, the paper notice is form <strong>NM01</strong>. If the articles allow the change without that resolution, the paper form is NM04.</p>",
    ],
    [
      "<li><strong>Government Fees:</strong> Fees vary depending on whether you choose standard or <a href=\"/service/same_day\">same-day</a> processing.</li>",
      "<li><strong>Companies House fees:</strong> Filing a change of name online costs £20. Filing the paper form costs £30. Two GOV.UK pages showed different same-day fees on 25 December 2026, so check the fee on the filing service before you pay. Sources: <a href=\"https://www.gov.uk/government/publications/change-a-company-name-nm01\">NM01</a> and the company name guidance.</li>",
    ],
    [
      "<h2>How to Change Your Name with Eteform (How-To)</h2>",
      "<h2>How to change the company name</h2>",
    ],
    [
      "<p>We ensure your new name is available and does not infringe on registered trademarks. See our <a href=\"/guide\">Naming Guidelines</a>.</p>",
      "<p>Check that the proposed name is available and that it follows the naming rules. See the <a href=\"/en/guide/uk-company-name-guidelines-2026\">UK company name guidelines</a>.</p>",
    ],
    [
      "<p>We file the name change electronically for speed. The \"Certificate of Incorporation on Change of Name\" is usually issued within 24-48 hours.</p>",
      "<p>File the change with Companies House. The online service is for a change of name by special resolution. Companies House issues a certificate of incorporation on change of name when it registers the new name.</p>",
    ],
    [
      "<li><strong>Banks (Wise / Revolut):</strong> Your account may be frozen if the bank detects a mismatch with Companies House.</li>\n<li><strong>Stripe / PayPal:</strong> To ensure uninterrupted payment processing.</li>\n<li><strong>HMRC:</strong> To update your tax and VAT records.</li>",
      "<li><strong>Banks and payment providers:</strong> Update the company name on the accounts and payment profiles after the certificate is issued.</li>\n<li><strong>HMRC:</strong> Update the company name on the tax and VAT records.</li>",
    ],
    [
      /<h2>Estimated Costs Table 2026<\/h2>[\s\S]*?<\/table>/,
      "<h2>Companies House fees</h2>\n<p>Online filing of a change of name by special resolution costs £20. The paper NM01 or NM04 fee is £30. These are Companies House fees, checked on 25 December 2026. This page does not list an ETEFORM fee for a name change, because that filing is not a listed service.</p>",
    ],
    [
      "The <strong>Eteform.com</strong> team is ready to handle all legal formalities on your behalf.",
      "After the certificate is issued, update the records that still show the old name.",
    ],
    [
      "<p><strong>Ready to rebrand?</strong> <a href=\"/services\" class=\"btn btn-gold\">Order Company Detail Update Now</a>.</p>",
      "<p>For other company filings, see the <a href=\"/en/services\">services</a> page.</p>",
    ],
    [
      /<p><strong>Ready to rebrand\?<\/strong> <a href="[^"]+" class="btn btn-gold">Order Company Detail Update Now<\/a>\.<\/p>/,
      "<p>For other company filings, see the <a href=\"/en/services\">services</a> page.</p>",
    ],
    [
      "\"headline\": \"How to Change Your UK Company Name — Step-by-Step Guide 2026\"",
      "\"headline\": \"Change a UK company name\"",
    ],
  ],
  "en:is-company-secretary-mandatory-uk-2026": [
    ["<h1>Do You Need a Company Secretary for Your UK Ltd? — 2026 Guide</h1>", ""],
    ["<h2>Do You Need a Company Secretary for Your UK Ltd? — 2026 Guide</h2>", ""],
    [
      "<h2>Company Secretarial Services from Eteform</h2>\n<p>At <strong>Eteform.com</strong>, we provide \"Professional Company Secretarial\" services for our Arab clients. We act as your legal secretary to ensure your company always remains in good standing. Explore our <a href=\"/pricing\">Comprehensive Compliance Packages</a>.</p>",
      "<h2>Who does the work if there is no secretary</h2>\n<p>GOV.UK says that even if the company has a secretary, the directors are legally responsible for the company. A private company does not need a secretary unless its articles require one. Source: <a href=\"https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries\">Appoint directors and a company secretary</a>, checked 25 December 2026.</p>",
    ],
    [
      /<h2>Company Secretarial Services from Eteform<\/h2>\s*<p>At <strong>Eteform\.com<\/strong>, we provide "Professional Company Secretarial" services[\s\S]*?<\/p>/,
      "<h2>Who does the work if there is no secretary</h2>\n<p>GOV.UK says that even if the company has a secretary, the directors are legally responsible for the company. A private company does not need a secretary unless its articles require one. Source: <a href=\"https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries\">Appoint directors and a company secretary</a>, checked 25 December 2026.</p>",
    ],
    [
      "<strong>Q: Must the Secretary be a UK resident?</strong>\n<p>A: No. There are no nationality or residency requirements, though it is helpful if they are familiar with English law and Companies House procedures.</p>",
      "",
    ],
    [
      "<strong>Q: Does not having a secretary affect opening a Wise or Revolut account?</strong>\n<p>A: No. Digital banks understand the simple structure of startups (sole director) and do not require a secretary to approve a business account.</p>",
      "",
    ],
    [
      "<p>If your company is a startup managed solely by you, there is no need to complicate things by appointing a secretary. However, as your business grows, utilizing professional secretarial services is a wise step to protect your legal entity. </p>",
      "<p>A private limited company does not need a company secretary unless its articles of association require one. The directors remain responsible for the company.</p>",
    ],
    [
      "<p><strong>Want to delegate administrative tasks to experts?</strong> <a href=\"/contact\" class=\"btn btn-gold\">Talk to us about Company Management Services</a> from <strong>Eteform.com</strong>.</p>",
      "<p>Yearly filings are covered on the <a href=\"/en/guide/file-company-accounts-uk\">company accounts guide</a> and the <a href=\"/en/service/confirmation-statement\">confirmation statement service</a>.</p>",
    ],
    [
      /<p><strong>Want to delegate administrative tasks to experts\?<\/strong> <a href="[^"]+" class="btn btn-gold">Talk to us about Company Management Services<\/a> from <strong>Eteform\.com<\/strong>\.<\/p>/,
      "<p>Yearly filings are covered on the <a href=\"/en/guide/file-company-accounts-uk\">company accounts guide</a> and the <a href=\"/en/service/confirmation-statement\">confirmation statement service</a>.</p>",
    ],
    [
      "\"headline\": \"Do You Need a Company Secretary for Your UK Ltd? — 2026 Guide\"",
      "\"headline\": \"Company secretary for a UK Ltd\"",
    ],
  ],
  // batch 1 C2 [16] (CONTENT-FINAL delete; the 12 Nov op text no longer matched after the Founder price rewrite)
  "uk-dissolution-vs-liquidation-2026": [
    [/<p>مقارنة مع خدمات المنافسين العرب<br\s*\/?>بينما تركز منصات مثل Eteform[\s\S]*?<\/p>\s*/, ""],
  ],
  // batch 2 item 2
  "uk-holding-company-guide-for-arabs-2026": [
    [
      "من £450 خدمة (+ £100 Companies House + £30 تحقق هوية) مقابل تكرار الرسوم لكل شركة منفصلة.",
      "من £450 خدمة، مع تحقق هوية مدير واحد مشمول في الباقة (£30 لكل شخص إضافي، و£120 للجواز بلا شريحة)، ورسم Companies House £100 منفصل، مقابل تكرار الرسوم لكل شركة منفصلة.",
    ],
  ],
  // batch 1 (CONTENT-FINAL 607) + batch 2 item 3 + batch 3 item 2
  "british-certificate-of-origin-2026": [
    [
      "تقدم Eteform خدمات توثيق وترجمة معتمدة لهذه الشهادة بأسعار شفافة تبدأ من £450 (باقة Essential) بالإضافة إلى رسوم حكومية تبلغ حوالي £100، مقابل سرعة الإنجاز والامتثال الكامل مع متطلبات HMRC وشركات الشحن.",
      "تقدم Eteform خدمة استخراج شهادة منشأ لشحناتك من بريطانيا. سعر الخدمة £129 شاملاً رسم الغرفة التجارية.",
    ],
    [
      "إذا لم تكن قد أسست شركتك بعد، ننصح باختيار باقة التأسيس من Eteform التي تبدأ من £450 والتي تشمل كل شيء (تسجيل، عنوان، مدير، ومستندات).",
      "إذا لم تكن قد أسست شركتك بعد، يمكنك البدء بباقة التأسيس من Eteform. تبدأ الباقات من £450 وتشمل عنواناً مسجلاً في لندن. رسم Companies House £100 والتحقق من الهوية يظهران في بنود منفصلة قبل الدفع.",
    ],
    ["يتم إرسال الطلب إلكترونياً (مع خيار السرعة الفورية).", "يتم إرسال الطلب إلكترونياً."],
    ["تصلك نسخة رقمية خلال 24 ساعة، ونسخة ورقية معتمدة بالبريد.", "تصلك الشهادة بعد إصدارها."],
    [
      /<h3>أمثلة من دول عربية:<\/h3>\s*<ul><li><strong>عميل من السعودية<\/strong>[\s\S]*?<\/ul>/,
      '<p>تجد تفاصيل الخدمة وسعرها في <a href="/service/certificate-of-origin">صفحة شهادة المنشأ</a>.</p>',
    ],
    // duplicate note: keep the first, drop the second with its empty wrapper
    [
      /(<p class="eteform-compare-note">اختر من <a href="\/packages">الباقات<\/a>[\s\S]*?<\/p>)\s*<p>\s*<p class="eteform-compare-note">اختر من <a href="\/packages">الباقات<\/a>[\s\S]*?<\/p>\s*<\/p>/,
      "$1",
    ],
  ],
};

/** FAQ edits (visible FAQ + FAQPage JSON-LD both read post.faqs). */
const POST_FAQ: Record<string, { del?: string[]; q?: Pair[]; a?: Pair[] }> = {
  "change-director-service-address-uk": {
    q: [["TM01", "CH01"]],
    a: [["TM01", "CH01"]],
  },
  "british-certificate-of-origin-2026": {
    del: ["كم يستغرق إصدار الشهادة عبر Eteform؟", "ماذا يحدث إذا رفضت غرفة التجارة طلبي؟"],
    q: [["هل السعر يشمل رسوم الحكومة؟", "هل سعر شهادة المنشأ يشمل رسم الغرفة التجارية؟"]],
    a: [[
      "لا، أسعار Eteform لا تشمل رسوم الحكومة (حوالي £100) التي تُدفع مباشرة لغرفة التجارة. نحن نضمن الشفافية الكاملة.",
      "نعم. سعر شهادة المنشأ £129 شاملاً رسم الغرفة التجارية.",
    ]],
  },
};

/** Country / one-founder breakdown fix: old "£30 ID check added" wording in guide copy and excerpts. */
const ALL_GUIDES: Pair[] = [
  ["+ £30 تحقق هوية + £100", `+ ${IDV_AR} + £100`],
  ["من £450 + £30 + £100 (حسب الباقة)", `من £450 + ${IDV_AR} + £100 (حسب الباقة)`],
  ["، و£30 تحقق هوية، ورسوم Companies House £100 منفصلة", `، و${IDV_AR}، ورسوم Companies House £100 منفصلة`],
  ["مع £30 تحقق هوية و£100", `مع ${IDV_AR} و£100`],
  ["مع £30 تحقق هوية منفصل و£100", `مع ${IDV_AR} و£100`],
  // country page copy from the DB (e.g. /en/india)
  ["Identity verification is £30 for each person who must verify.", "Identity verification: one director with a chip passport included in the package; £30 per additional person, £120 without a chip."],
];

function sub(s: string, pairs: Pair[]): string {
  let out = s;
  for (const [o, n] of pairs) out = typeof o === "string" ? out.split(o).join(n) : out.replace(o, n);
  return out;
}

export function rewriteCw20261119(s: string): string;
export function rewriteCw20261119(s: string | null | undefined): string | null | undefined;
export function rewriteCw20261119(s: string | null | undefined) {
  if (!s || !s.includes("£30")) return s;
  return sub(s, ALL_GUIDES);
}

export function applyCw20261119ToPost(post: GuidePost): GuidePost {
  const key = post.locale === "en" ? `en:${post.slug}` : post.slug;
  let content = rewriteCw20261119(post.content || "") as string;
  let excerpt = rewriteCw20261119(post.excerpt || "") as string;
  const c = POST_CONTENT[key];
  if (c) {
    content = sub(content, c);
    excerpt = sub(excerpt, c);
  }
  let faqs = post.faqs?.map((f) => ({ ...f, question: rewriteCw20261119(f.question) as string, answer: rewriteCw20261119(f.answer) as string }));
  const fq = POST_FAQ[key];
  if (fq && faqs) {
    const del = new Set(fq.del ?? []);
    faqs = faqs
      .filter((f) => !del.has(f.question.trim()))
      .map((f) => ({ ...f, question: sub(f.question, fq.q ?? []), answer: sub(f.answer, fq.a ?? []) }));
  }
  return { ...post, content, excerpt, faqs };
}
