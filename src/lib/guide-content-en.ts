import type { LocalGuideArticle } from "@/lib/guide-content";
import { arabicSupportGuideEn } from "@/lib/guide-arabic-support-2026-11-19";
import { verifyUkFormationCompanyGuideEn } from "@/lib/guide-verify-uk-formation-company";

/** English editions of local editorial guide articles */
export const localGuideArticlesEn: LocalGuideArticle[] = [
  {
    slug: "uk-company-formation-guide",
    locale: "en",
    title:
      "UK company formation steps 2026 — documents, timeline and compliance",
    excerpt:
      "A practical step-by-step for remote UK Limited filing: documents, ACSP, timeline, then banking and annual compliance — after the commercial formation page.",
    date: "2026-07-10T12:00:00.000Z",
    modified: "2026-08-23T12:00:00.000Z",
    nextStepsHtml:
      "To order filing, start at <a href=\"/en/uk-company-formation\">UK company formation</a>, then review <a href=\"/en/uk-company-formation-cost\">cost</a> or <a href=\"/en/packages\">packages</a>.",
    faqs: [
      { question: "Do I need to visit the UK to form a company?", answer: "No, formation is entirely remote through Eteform." },
      { question: "Does the company grant UK residency?", answer: "No, incorporation is completely separate from visas and immigration." },
      { question: "How long does UK company formation take?", answer: "Usually registered within 24 hours (per GOV.UK) after a complete file and payment at Companies House." },
      { question: "Can a non-resident be a director of a UK company?", answer: "Yes, with identity verification via ACSP under ECCTA 2023 requirements." },
      { question: "What are the actual formation costs?", answer: "Eteform fees start from £450 for the digital package; Companies House government fees (£100) are separate." },
      { question: "Do I need a UK bank account?", answer: "Not required for formation, but needed afterwards for Wise Business or Revolut Business." },
    ],
    howToSteps: [
      "Check the company name using the Eteform name checker",
      "Choose your package and add-ons",
      "Enter directors, shareholders and activity details",
      "Complete ACSP identity verification",
      "Pay and receive the Certificate of Incorporation and CRN — usually registered within 24 hours (per GOV.UK)",
    ],
    sections: [
      {
        title: "Direct answer",
        body: "This guide is the step-by-step process — documents, ACSP checks and timeline — not the commercial offer. To order filing, use /uk-company-formation. You typically need a valid passport, proof of address, and an available English company name. Through an ACSP such as Eteform, the company is usually registered within 24 hours (per GOV.UK) after a complete file.",
      },
      {
        title: "What is a UK Limited company?",
        body: "A Private Limited Company (Ltd) is a separate legal entity: limited liability, an official CRN, and the ability to open accounts and payment gateways in the company name. It suits most Arabic-speaking non-resident founders better than Sole Trader or LLP — unless partners specifically want a flexible partnership structure.",
      },
      {
        title: "Why ACSP matters for non-residents",
        body: "Since ECCTA 2023, identity verification via an Authorised Corporate Service Provider is a practical requirement for many electronic filings. The authorised agent verifies identity then submits the file; DIY workarounds risk refusal or delay. See /acsp for how to verify any agent.",
      },
      {
        title: "Documents you need",
        bullets: [
          "Valid passport for each director and person with significant control",
          "Recent proof of address (utility bill or bank statement)",
          "English company name after an availability check",
          "Business activity description and a suitable SIC code",
          "A UK registered office address (available via our packages)",
        ],
      },
      {
        title: "Costs — what you actually pay",
        body: "Eteform service fees start from £450 for the digital package. Companies House government fees (£100) are separate at the official rate at filing time. Add a London address, director address protection or Same-Day if needed. Compare packages on /packages — no hidden fees after payment.",
      },
      {
        title: "Practical steps",
        bullets: [
          "Check the company name (homepage name checker)",
          "Choose your package and add-ons",
          "Enter directors, shareholders and activity details",
          "Complete ACSP identity verification",
          "Pay and receive the Certificate of Incorporation and CRN — usually registered within 24 hours (per GOV.UK)",
        ],
      },
      {
        title: "After formation: banking, Stripe and compliance",
        body: "Many non-residents start with Wise Business or Revolut Business. Stripe needs a real company, a website and matching documents — with a complete compliant file, approval is decided by the provider when all requirements are fully met. Annually: Confirmation Statement (CS01), accounts, and Corporation Tax when applicable. See our annual calendar and Stripe articles in this guide.",
      },
      {
        title: "Quick FAQ",
        bullets: [
          "Do I need to visit the UK? Not for remote formation via an ACSP.",
          "Does the company grant residency? No — formation is separate from visas.",
          "How long does it take? Usually registered within 24 hours (per GOV.UK) after a complete file and payment.",
          "Can a non-resident be a director? Yes, with identity verification.",
        ],
      },
      {
        title: "Official sources",
        body: "Companies House register: find-and-update.company-information.service.gov.uk — and GOV.UK for filing fees and compliance. Always re-check official government fees before payment because rates can change.",
      },
    ],
  },
  {
    slug: "stripe-uk-ltd-non-residents",
    locale: "en",
    title: "Opening Stripe with a UK Ltd as a non-resident — practical guide",
    excerpt:
      "How founders apply for Stripe after forming a Limited company: documents, website, Wise, and common rejection reasons.",
    date: "2026-07-01T10:00:00.000Z",
    modified: "2026-07-10T10:00:00.000Z",
    faqs: [
      { question: "Is a UK Ltd enough to apply for Stripe?", answer: "Yes, provided the company is real, the activity is clear, and documents match the register." },
      { question: "Why does Stripe reject UK company accounts?", answer: "Common reasons: name or address mismatch, empty website, or prohibited activity category." },
      { question: "Do I need a UK bank account for Stripe?", answer: "A Wise Business or Revolut Business account in the company name is recommended." },
    ],
    sections: [
      {
        title: "Why a UK Ltd for Stripe?",
        body: "In many countries such as Egypt, Libya, Yemen and Iraq, Stripe does not open accounts as easily for local individuals or companies. A UK Private Limited company lets you apply as a Stripe entity — provided the company is real, the activity is clear, and documents match.",
      },
      {
        title: "The right order of steps",
        bullets: [
          "Form the company via an ACSP and obtain the Certificate of Incorporation and CRN",
          "Provide a UK registered office address that matches Companies House",
          "Open a Wise Business account (or another accepted digital account) in the company name",
          "Prepare a website or store with product description and basic policies",
          "Apply to Stripe with data that matches the register exactly — without a VPN",
        ],
      },
      {
        title: "What does Stripe review?",
        body: "Director identity, company ownership, registered address, bank account, and the nature of the activity on the website. Name or address mismatches, an empty site, or a prohibited category are common reasons for holds. With a complete compliant file, approval is decided by the provider when all requirements are fully met.",
      },
      {
        title: "If the account is rejected or suspended",
        body: "Read the document request in the Stripe dashboard, fix the website and policies, and reply within the deadline. Do not open multiple accounts to circumvent review. Also see the Stripe questions in our FAQ.",
      },
    ],
  },
  {
    slug: "uk-company-annual-compliance-calendar",
    locale: "en",
    title: "UK company annual compliance calendar",
    excerpt:
      "CS01, accounts, Corporation Tax and VAT dates — a practical calendar for non-resident directors.",
    date: "2026-07-02T10:00:00.000Z",
    modified: "2026-07-10T10:00:00.000Z",
    sections: [
      {
        title: "Why the calendar matters",
        body: "Missing a Companies House or HMRC deadline triggers automatic penalties. Non-residents often miss reminders when email goes to spam or the registered office is not monitored.",
      },
      {
        title: "Core annual obligations",
        bullets: [
          "Confirmation Statement (CS01) every year from the incorporation anniversary",
          "Annual accounts to Companies House (even if dormant)",
          "Corporation Tax return if the company is within the charge to CT",
          "VAT returns if VAT-registered",
        ],
      },
      {
        title: "Practical tips",
        body: "Diary the incorporation date, keep a shared folder for filings, and appoint an accountant early. Eteform can file CS01 and remind you of key dates.",
      },
    ],
  },
  {
    slug: "tax-residency-central-management-uk-ltd",
    locale: "en",
    title: "Tax residency and central management of a UK Ltd",
    excerpt:
      "When a UK company may be treated as tax-resident elsewhere — and how non-resident directors should think about control.",
    date: "2026-07-03T10:00:00.000Z",
    modified: "2026-07-10T10:00:00.000Z",
    sections: [
      {
        title: "Incorporation is not the whole story",
        body: "A company registered in the UK is UK-incorporated, but tax residence can also depend on where central management and control is exercised.",
      },
      {
        title: "What to document",
        body: "Board decisions, where meetings are held, who signs contracts, and where strategic decisions are made. Speak to a qualified tax adviser for your personal residence country.",
      },
    ],
  },
  {
    slug: "acsp-identity-verification-eccta",
    locale: "en",
    title: "ACSP identity verification and ECCTA requirements",
    excerpt:
      "What Authorised Corporate Service Providers must verify before filing at Companies House — and what documents you need.",
    date: "2026-07-04T10:00:00.000Z",
    modified: "2026-07-10T10:00:00.000Z",
    faqs: [
      { question: "What is an ACSP?", answer: "An Authorised Corporate Service Provider — an agent authorised by Companies House to verify director identity." },
      { question: "Can I verify my identity without an ACSP?", answer: "No, DIY verification risks refusal or delay under ECCTA 2023 requirements." },
      { question: "What documents are needed for verification?", answer: "A valid passport, recent proof of address, and sometimes live camera verification." },
    ],
    sections: [
      {
        title: "Why ACSP exists",
        body: "From 2024, most company formations must go through an Authorised Corporate Service Provider that verifies director identity under anti-money-laundering rules.",
      },
      {
        title: "What we typically need",
        bullets: [
          "Valid passport",
          "Proof of residential address",
          "Clear photos / video verification when required",
          "Consistent spelling of names across all documents",
        ],
      },
    ],
  },
  {
    slug: "uk-ltd-vs-ireland-estonia",
    locale: "en",
    title: "UK Ltd vs Ireland vs Estonia e-Residency",
    excerpt:
      "A practical comparison for founders choosing between the UK, Ireland and Estonia.",
    date: "2026-07-05T10:00:00.000Z",
    modified: "2026-07-10T10:00:00.000Z",
    sections: [
      {
        title: "When the UK wins",
        body: "Credibility with Stripe, banks and B2B clients, English-law contracts, and a familiar structure for Gulf and diaspora founders.",
      },
      {
        title: "Ireland and Estonia",
        body: "Ireland can suit EU-facing businesses; Estonia e-Residency suits digital nomads who accept a different banking and tax path. Neither replaces advice for your specific case.",
      },
    ],
  },
  {
    slug: "dropshipping-shopify-amazon-uk-arabs",
    locale: "en",
    title: "Dropshipping, Shopify and Amazon with a UK company",
    excerpt:
      "How sellers use a UK Ltd for stores, payments and marketplaces, and the compliance traps to avoid.",
    date: "2026-07-06T10:00:00.000Z",
    modified: "2026-07-10T10:00:00.000Z",
    sections: [
      {
        title: "Why sellers form a UK Ltd",
        body: "Payment gateways, supplier contracts and marketplace accounts often prefer a UK legal entity with a clear registered office.",
      },
      {
        title: "Watch-outs",
        body: "Product compliance, VAT thresholds, and truthful store policies matter as much as incorporation. Empty stores get payment accounts frozen.",
      },
    ],
  },
  {
    slug: "uk-company-name-trademark-guide",
    locale: "en",
    title: "UK company name and trademark guide",
    excerpt:
      "How to choose a Companies House name, avoid sensitive words, and think about trademarks.",
    date: "2026-07-07T10:00:00.000Z",
    modified: "2026-07-10T10:00:00.000Z",
    sections: [
      {
        title: "Name availability",
        body: "Companies House only accepts Latin characters. Check identical and similar names before you pay. Changing a name later is possible but disrupts banking and Stripe.",
      },
      {
        title: "Trademarks",
        body: "Company registration is not a trademark. If the brand matters, search UKIPO / EUIPO and take advice before heavy marketing spend.",
      },
    ],
  },
  {
    slug: "wise-revolut-banking-non-residents",
    locale: "en",
    title: "Wise and Revolut for non-resident UK companies",
    excerpt:
      "Why traditional banks are hard, how to open a digital account, and what to do if frozen or rejected.",
    date: "2026-07-08T10:00:00.000Z",
    modified: "2026-07-10T10:00:00.000Z",
    sections: [
      {
        title: "Reality after incorporation",
        body: "For non-residents the hardest step is often banking, not Companies House. Wise Business and Revolut Business are the default path for many founders.",
      },
      {
        title: "Wise or Revolut?",
        body: "Wise is strong for multi-currency transfers; Revolut is strong for cards and team features. We prepare a complete file aligned with the provider’s requirements.",
      },
      {
        title: "If frozen or rejected",
        body: "Provide source-of-funds and contracts calmly. Do not send random transfers during review. Keep a consistent business story if you switch providers.",
      },
    ],
  },
  {
    slug: "sole-trader-vs-limited-company-uk",
    locale: "en",
    title:
      "Sole Trader vs Limited Company in the UK: Full Comparison and Which to Choose (2026)",
    excerpt:
      "The practical difference between Sole Trader and Limited Company (Ltd) in the UK: liability, tax, credibility with Stripe and Amazon, and why non-resident founders almost always choose Ltd.",
    date: "2026-07-17T12:00:00.000Z",
    modified: "2026-07-17T12:00:00.000Z",
    image: "/generated/services/formation.webp",
    imageAlt: "UK Limited company formation documents and certificate",
    faqs: [
      {
        question: "Can a non-UK resident register as a Sole Trader?",
        answer:
          "In theory you can register with HMRC as a Sole Trader without UK residency, but in practice this route is built for individuals running their business inside the UK and filing an annual Self Assessment return. It is not practical for most founders who manage their business from abroad and need an internationally recognised entity — which is why Limited Company ends up being the only realistic option.",
      },
      {
        question: "Is a Limited Company better than Sole Trader for e-commerce?",
        answer:
          "In the vast majority of cases, yes. Platforms like Shopify Payments, Stripe and Amazon Seller Central trust an entity with a registration number (CRN) and a company bank account far more than an unincorporated Sole Trader activity, which carries weaker credibility with international payment gateways.",
      },
      {
        question: "Is corporation tax lower than personal income tax in the UK?",
        answer:
          "Corporation Tax is charged at 19% on profits up to £50,000 and rises to 25% above £250,000, with a tapered rate in between — calculated only on the company's profits. A Sole Trader's personal income tax is progressive on their entire income plus National Insurance contributions. Which is better for you depends on your profit level and whether you plan to withdraw or retain earnings.",
      },
      {
        question: "Can I convert a Sole Trader business into a Limited Company later?",
        answer:
          "Yes, many founders start simple and later incorporate as revenue grows. The process involves forming a new Ltd, transferring assets and contracts, and notifying clients and your bank of the new entity — best planned with an accountant to avoid tax gaps.",
      },
      {
        question: "How much does forming a Limited Company cost compared to Sole Trader?",
        answer:
          "Registering as a Sole Trader with HMRC is free, but it gives you no separate legal entity and no limited liability. Forming a Limited Company through Eteform starts from £450 for the digital package, with Companies House government fees (£100) shown separately — a small cost for significantly stronger legal protection and international credibility.",
      },
    ],
    howToSteps: [
      "Assess your activity and audience: simple local clients, or international clients and payment gateways?",
      "Compare legal liability: do you want your personal assets protected from business debts?",
      "Estimate the rough tax difference between personal income tax and corporation tax at your profit level",
      "If Limited Company wins, check name availability and choose the right package",
      "Complete identity verification through Eteform and receive your certificate of incorporation",
    ],
    sections: [
      {
        title: "Direct answer",
        body: "Sole Trader is an unincorporated way of doing business: you and your activity are legally and tax-wise the same person, with unlimited personal liability, and it's designed mainly for people running their business inside the UK. A Limited Company (Ltd) is a separate legal entity with liability limited to share capital, its own Company Registration Number (CRN), and it can be formed remotely by anyone of any nationality. For most non-resident founders, Ltd is not just the better option but often the only one available in practice.",
      },
      {
        title: "What exactly is a Sole Trader?",
        body: "Sole Trader is the simplest way of doing business in the UK: you trade under your own name (or a simple trading name), register with HMRC to file an annual Self Assessment return, and there is no legal separation between you and your business. Any debt or liability the business takes on is entirely your personal liability, and there is no official Companies House registration number because a Sole Trader activity is simply not a company.",
      },
      {
        title: "What exactly is a Limited Company (Ltd)?",
        body: "A Private Limited Company is a legal entity entirely separate from you: it owns its own assets and liabilities, your liability as a shareholder is limited to the value of your shares, and it has an official Company Registration Number (CRN) recorded with Companies House. This legal separation is exactly what allows a UK company to be run by an owner living in Riyadh, Cairo or Dubai without UK residency ever being a requirement.",
      },
      {
        title: "The core differences",
        bullets: [
          "Legal liability: unlimited and fully personal for Sole Trader — limited to share capital for Ltd",
          "Legal identity: no separation between you and the business for Sole Trader — a separate entity with a CRN for Ltd",
          "Tax: progressive personal income tax plus National Insurance for Sole Trader — 19–25% Corporation Tax on entity profits for Ltd",
          "Credibility with banks and payment gateways: generally weaker without incorporation — clearer and stronger for Stripe, Amazon and PayPal Business with Ltd",
          "Realistic availability for non-residents: barely practical without genuine UK-based activity or residency — available remotely to any nationality with Ltd",
          "Annual admin burden: simple registration and Self Assessment — clearer but more numerous obligations (CS01, annual accounts) with Ltd",
        ],
      },
      {
        title: "Why non-resident founders almost always choose Ltd",
        body: "Because the practical Sole Trader path assumes you are running a genuine business inside the UK. A Limited Company, on the other hand, lets you open a digital business bank account in the company's name (Wise Business or Revolut Business), qualifies you to apply to Stripe, Amazon Seller Central and Shopify Payments with the credibility of a formally registered entity, and protects your personal assets if the business runs into debts or disputes. That difference alone explains why the vast majority of our clients start directly with Ltd rather than passing through a Sole Trader phase.",
      },
      {
        title: "When is Sole Trader actually the logical choice?",
        body: "If you already live in the UK on a visa or status that allows work, and you run a very small local business with no ambition to expand internationally or need for high-credibility payment gateways, Sole Trader may be enough for its early stage simply because registration is so simple. But this is a narrow case that doesn't apply to most readers of this guide who run their business from the Gulf, Egypt or North Africa for international clients.",
      },
      {
        title: "Tax by the numbers: a quick comparison",
        body: "As a Sole Trader, your entire personal income from the business is subject to progressive income tax plus National Insurance contributions. With Ltd, the company pays Corporation Tax at just 19% on profits up to £50,000 a year, rising gradually (Marginal Relief) to 25% above £250,000 — calculated on the entity's net profit after expenses, not on every pound you earn. When you later withdraw profits as salary or dividends, personal tax obligations may arise in your country of residence — see the tax residency and Central Management article in this guide for the details.",
      },
      {
        title: "The practical decision in 5 minutes",
        bullets: [
          "Do your clients or suppliers need a formal invoice from a registered company? → Ltd",
          "Do you need Stripe, Amazon Seller Central or Shopify Payments? → Ltd",
          "Do you want your personal assets protected from business debts? → Ltd",
          "Do you actually live in the UK with a very small local activity and no expansion plans? → Sole Trader may suffice for now",
          "Not sure? Start directly with Ltd — the extra cost is small next to the flexibility and credibility gained",
        ],
      },
    ],
  },
  {
    slug: "uk-corporation-tax-non-resident-guide",
    locale: "en",
    title:
      "UK Corporation Tax for Non-Resident Ltd Owners — the Complete 2026 Guide",
    excerpt:
      "UK Corporation Tax rates, thresholds, registration and filing deadlines, late-filing penalties, and the dormant-company exception — explained for UK Ltd owners running their company from the Gulf, Egypt and North Africa.",
    date: "2026-07-17T13:00:00.000Z",
    modified: "2026-07-17T13:00:00.000Z",
    image: "/generated/uk-corporation-tax.webp",
    imageAlt: "UK company tax guide — HMRC documents and calculations on desk",
    faqs: [
      {
        question: "Does a dormant company pay Corporation Tax?",
        answer:
          "No, as long as the company carries out no genuine trading transactions it does not pay Corporation Tax, but you must still notify HMRC of its dormant status and file simplified dormant accounts with Companies House every year.",
      },
      {
        question: "Is Corporation Tax the same as personal income tax?",
        answer:
          "No, they are entirely separate obligations. Corporation Tax is charged on the company's profits as an independent legal entity regardless of where you live, while personal income tax in your country of residence may later apply when you withdraw profits as a director's salary or dividends.",
      },
      {
        question: "When do I register for Corporation Tax for the first time?",
        answer:
          "You must register with HMRC within 3 months of starting genuine trading activity — not necessarily from the date of incorporation. If the company is dormant from the start, there is no immediate registration requirement.",
      },
      {
        question: "What happens if I file the Company Tax Return (CT600) late?",
        answer:
          "GOV.UK says the late filing penalty is £200 one day after the deadline, and another £200 at 3 months. At 6 months HMRC estimates the bill and adds 10% of the unpaid tax. At 12 months it adds another 10%. If the return is late 3 times in a row, the £200 penalties increase to £1,000 each. Source: GOV.UK Company Tax Return late filing penalties, checked 25 December 2026.",
      },
      {
        question: "Do I also pay tax in my own country after paying UK Corporation Tax?",
        answer:
          "The company pays UK Corporation Tax on its profits regardless of where you personally live. But when you withdraw those profits to your country of residence, additional local income tax may apply. Many countries have double-taxation treaties with the UK that reduce this overlap, though applying them correctly requires a qualified accountant.",
      },
    ],
    howToSteps: [
      "Register the company with HMRC for Corporation Tax within 3 months of starting genuine trading",
      "Keep accurate records of income and allowable expenses throughout the accounting period",
      "Calculate net taxable profit after the accounting period ends",
      "File the Company Tax Return (CT600) within 12 months of the end of the accounting period",
      "Pay the tax due within 9 months and 1 day of the end of the accounting period",
    ],
    sections: [
      {
        title: "Direct answer",
        body: "UK Corporation Tax is charged at 19% on taxable profits up to £50,000 a year, rising gradually (Marginal Relief) to 25% above £250,000. It is calculated on the company's net profit after legally allowable expenses, entirely regardless of where you personally live as a director or shareholder. A dormant company that carries out no transactions pays nothing at all.",
      },
      {
        title: "Who actually pays Corporation Tax?",
        body: "Any company incorporated with Companies House is liable for Corporation Tax on its profits, regardless of the nationality or residence of its directors and shareholders. The company itself is an independent tax entity — a completely different question from where you personally are considered tax resident, which is covered in more depth in the tax residency and Central Management article in this guide.",
      },
      {
        title: "Current rates and thresholds",
        bullets: [
          "19% on taxable profits up to £50,000 a year (Small Profits Rate)",
          "25% on profits above £250,000 a year (Main Rate)",
          "A tapered rate (Marginal Relief) applies between £50,000 and £250,000",
          "No tax at all for a dormant company that carries out no transactions",
        ],
      },
      {
        title: "What actually counts as taxable profit?",
        body: "Taxable profit is revenue minus legally allowable business expenses: cost of goods or services, professional fees, the registered office, marketing, staff salaries, and other documented operating costs. This is fundamentally different from total revenue — a company with high revenue but large expenses may pay less tax than a smaller company with a higher profit margin.",
      },
      {
        title: "When do you register and file?",
        body: "Register with HMRC within 3 months of starting genuine trading activity (not necessarily from the incorporation date). File the Company Tax Return (CT600) within 12 months of the end of the accounting period, and pay the tax due within 9 months and 1 day of the end of that same period — meaning the payment deadline usually falls before the final filing deadline.",
      },
      {
        title: "Late-filing penalties",
        bullets: [
          "£200 one day after the Company Tax Return deadline",
          "Another £200 if the return is more than 3 months late",
          "At 6 months, HMRC estimates the bill and adds 10% of the unpaid tax",
          "At 12 months, HMRC adds another 10% of any unpaid tax",
        ],
      },
      {
        title: "Dormant company — an important exception",
        body: "If the company hasn't started trading yet, or has paused temporarily, it can be kept dormant without paying Corporation Tax — but this doesn't exempt you from notifying HMRC of its dormant status and filing simplified dormant accounts with Companies House every year. See the annual compliance calendar article in this guide for the full dormant-company deadlines.",
      },
      {
        title: "After paying corporation tax: what about your personal tax?",
        body: "Paying UK Corporation Tax doesn't necessarily end the tax story. When you withdraw profits to yourself as a director's salary or dividends, personal income tax may apply in your country of residence — Egypt, Saudi Arabia, the UAE and others each have different rules, and some have signed double-taxation treaties with the UK that prevent the same income being taxed twice. This part needs a local accountant who understands British companies; Eteform explains the basics but does not provide binding personal tax advice.",
      },
      {
        title: "How Eteform helps",
        body: "We remind you of registration and filing deadlines, help file dormant accounts and CS01 within our packages, and the Complete package adds VAT and PAYE registration when needed. For full accounts and the actual CT600 filing, we refer you to trusted UK accountants experienced with non-resident company owners.",
      },
    ],
  },
  {
    slug: "uk-bank-non-resident",
    locale: "en",
    title: "UK business bank account for non-residents — Wise & Revolut 2026",
    excerpt:
      "How non-residents open a business account in a UK Ltd name: digital banks, documents, and transfers to Egypt and the Gulf.",
    date: "2026-08-25T12:00:00.000Z",
    modified: "2026-08-25T12:00:00.000Z",
    nextStepsHtml:
      "After formation see <a href=\"/en/uk-banking\">UK banking</a>, <a href=\"/en/egypt\">Egypt hub</a> or <a href=\"/en/saudi\">Saudi hub</a>, and <a href=\"/en/packages\">packages</a>.",
    faqs: [
      {
        question: "Do I need to visit a London branch?",
        answer: "Usually not — Wise Business and Revolut Business are common remote paths for non-residents.",
      },
      {
        question: "How does a bank account relate to Stripe?",
        answer: "No — Stripe reviews website, activity and documents together; banking is one requirement among several.",
      },
    ],
    sections: [
      {
        title: "Direct answer",
        body: "A non-resident can open a business account in a UK Ltd name via digital banks such as Wise Business or Revolut Business after receiving the Certificate of Incorporation and CRN. Traditional high-street accounts are harder but possible in some cases. See /en/uk-banking for the site summary.",
      },
      {
        title: "Typical documents",
        bullets: [
          "Certificate of Incorporation and CRN",
          "Director ID and proof of address",
          "Activity description consistent with Companies House",
          "Sometimes lease or utility bill for the registered office",
        ],
      },
      {
        title: "Transfers to Egypt and the Gulf",
        body: "After activation, GBP can move via SWIFT or licensed intermediaries per your local bank policy. Avoid VPNs when registering. Country hubs /en/egypt and /en/saudi explain market context.",
      },
    ],
  },
  {
    slug: "uk-company-dissolution",
    locale: "en",
    title: "Strike off a company with form DS01",
    excerpt:
      "How to strike off a UK company with form DS01, including the Companies House conditions and who must sign the application.",
    date: "2026-08-25T12:00:00.000Z",
    modified: "2026-12-25T12:00:00.000Z",
    nextStepsHtml:
      "Before closing, review <a href=\"/en/annual-compliance\">annual compliance</a> and <a href=\"/en/service/confirmation-statement\">CS01 filing</a>.",
    faqs: [
      {
        question: "Dissolution vs strike-off?",
        answer: "Voluntary dissolution via DS01 after settling obligations; administrative strike-off often follows missed CS01 or accounts.",
      },
      {
        question: "Can I close with debts outstanding?",
        answer: "Not for a clean closure — settle tax and creditors or use a formal liquidation route.",
      },
    ],
    sections: [
      {
        title: "Direct answer",
        body: "To strike off a company, Companies House says the limited company must not have traded or sold stock in the last 3 months, must not have changed its name in the last 3 months, must not be threatened with liquidation, and must have no agreements with creditors such as a Company Voluntary Arrangement. If those conditions are not met, the company has to be liquidated instead. Voluntary closure uses form DS01. Ignoring CS01 can lead to administrative strike-off. This page is educational.",
      },
      {
        title: "Who applies and who must be told",
        body: "Companies House guidance updated 4 December 2025 says the application must be made by the majority of directors. If there are two directors, both must apply. Within 7 days of applying, a copy must be sent to members, creditors, employees and the other parties named in that guidance. The online strike-off service costs £13. Sources: GOV.UK, Striking off or dissolving a limited company, updated 4 December 2025, and the Companies House online strike-off service.",
      },
      {
        title: "Before DS01",
        bullets: [
          "Notify HMRC and close the corporation tax record if there was activity",
          "File final accounts if required",
          "Pay creditors and close bank accounts",
          "Document director or shareholder resolution",
        ],
      },
      {
        title: "When not to DIY",
        body: "If the company traded actively, has employees, or legal disputes — speak to a UK accountant or solicitor before DS01.",
      },
    ],
  },

  {
    slug: "what-is-a-utr-number",
    locale: "en",
    title: "What is a UTR number? Company UTR for a UK Ltd",
    excerpt:
      "A UTR number is the 10-digit Unique Taxpayer Reference HMRC uses for tax. A limited company gets one when it is set up. This guide covers the company UTR, not a personal Self Assessment UTR.",
    date: "2026-12-25T12:00:00.000Z",
    modified: "2026-12-25T12:00:00.000Z",
    introHtml:
      "<p>A <strong>UTR number</strong> is a 10-digit Unique Taxpayer Reference. HMRC uses it to identify you or your business for tax. GOV.UK also calls it a tax reference. Source: <a href=\"https://www.gov.uk/find-utr-number\">Find your UTR number</a>, checked 25 December 2026.</p>",
    sections: [
      {
        title: "What is a UTR number?",
        body: "HMRC issues a UTR when you register for Self Assessment or set up a limited company. Those are different references. A director's personal UTR is not the company's UTR. Use the company UTR for the company's Corporation Tax.",
      },
      {
        title: "When a UK company receives its UTR",
        body: "GOV.UK says you usually get a UTR by post around 15 days after you register, and that it takes longer if you live overseas. For a limited company, HMRC sends the Corporation Tax UTR to the business address registered with Companies House. If that address is a registered office service, the letter goes there first.",
      },
      {
        title: "Where to find a company UTR number",
        body: "GOV.UK says an organisation's UTR can be found on previous tax returns and other HMRC documents, such as notices to file or payment reminders. If you cannot find it, contact HMRC. A limited company can also request its Corporation Tax UTR online. HMRC then sends it to the address registered with Companies House.",
      },
      {
        title: "What this page does not do",
        body: "HMRC issues the UTR. ETEFORM does not create the number. If you need help registering the company for Corporation Tax and obtaining the references, including the UTR, that service is on the Corporation Tax registration page.",
      },
    ],
    faqs: [
      {
        question: "What is a UTR number?",
        answer: "It is a 10-digit Unique Taxpayer Reference that HMRC uses to identify a person or business for tax. GOV.UK also calls it a tax reference.",
      },
      {
        question: "Is a company UTR the same as a director's UTR?",
        answer: "No. A personal Self Assessment UTR identifies the individual. A limited company has its own Corporation Tax UTR.",
      },
      {
        question: "How long does a company UTR take to arrive?",
        answer: "GOV.UK says a UTR usually arrives by post around 15 days after registration, and that it takes longer if you live overseas.",
      },
    ],
    nextStepsHtml:
      'If the company still needs Corporation Tax registration, see <a href="/en/service/corporation-tax">Corporation Tax registration and UTR</a>. The registered office is where HMRC sends the company UTR: <a href="/en/service/registered-office">registered office address service</a>.',
  },
  {
    slug: "companies-house-authentication-code",
    locale: "en",
    title: "Companies House authentication code: what it is and how to get one",
    excerpt:
      "The Companies House authentication code authorises online filing for a company. It is not the personal code issued after identity verification.",
    date: "2026-12-25T12:00:00.000Z",
    modified: "2026-12-25T12:00:00.000Z",
    introHtml:
      "<p>The <strong>Companies House authentication code</strong> is the code that authorises information filed online for a company. Companies House describes it as the equivalent of a company officer's signature. Source: <a href=\"https://www.gov.uk/guidance/company-authentication-codes-for-online-filing\">Company authentication codes for online filing</a>, last updated 25 September 2026 and checked 25 December 2026.</p>",
    sections: [
      {
        title: "What the authentication code is",
        body: "Companies House issues a company authentication code to each company. You need it to file online or through commercial software. Companies House describes the code as a 6 digit alphanumeric code. It is different from the Companies House personal code, which is issued to an individual after identity verification.",
      },
      {
        title: "How to get the code",
        body: "Companies House says you request the code by creating an account or signing in to WebFiling and following the steps. The code is sent by post to the company's registered office and can take up to 10 working days. If the company already has a code, Companies House sends a reminder. Companies House says it cannot send the code by email or read it out over the phone.",
      },
      {
        title: "If you cannot use the registered office",
        body: "The current Companies House guidance says that if you cannot access the registered office address, the authentication code can be sent to a home address instead. Ask for the code before accounts are due, because delivery can take longer in busy periods.",
      },
      {
        title: "Keep the code private",
        body: "Companies House says anyone who knows the code can change the company's details online. Share it only with someone you trust to file for the company, and change it if it is known by someone who should no longer use it. Companies House says it will never ask for the code over the phone.",
      },
      {
        title: "Overseas companies",
        body: "From 25 September 2026, an overseas company can request an authentication code through Find and update company information. Overseas companies cannot use WebFiling for that request. Companies House sends that code by post to the UK establishment address, and it can take up to 10 working days.",
      },
    ],
    faqs: [
      {
        question: "Is the Companies House authentication code the same as the personal code?",
        answer: "No. The authentication code belongs to the company and authorises company filings. The personal code is issued to an individual after identity verification.",
      },
      {
        question: "How long does the authentication code take to arrive?",
        answer: "Companies House says the code is posted to the registered office and can take up to 10 working days.",
      },
      {
        question: "Can Companies House email the authentication code?",
        answer: "No. Companies House says it cannot send the company authentication code by email or tell you the code over the phone.",
      },
    ],
    nextStepsHtml:
      'For the separate personal code, see <a href="/en/identity-verification">Companies House identity verification</a>. The letter is posted to the <a href="/en/service/registered-office">registered office</a>.',
  },


  {
    slug: "psc-register-uk",
    locale: "en",
    title: "Persons with significant control: UK PSC register",
    excerpt:
      "A PSC register records the people who own or control a UK company. Companies House guidance checked on 25 December 2026 explains who counts as a PSC and what must be filed.",
    date: "2026-12-25T12:00:00.000Z",
    modified: "2026-12-25T12:00:00.000Z",
    introHtml:
      "<p>People often search for <strong>persons with significant control</strong>. Companies House calls them people with significant control, and a <strong>PSC register</strong> records them. Companies House says a person with significant control is someone who owns or controls the company, sometimes called a beneficial owner. Source: <a href=\"https://www.gov.uk/guidance/people-with-significant-control-pscs\">People with significant control (PSCs)</a>, last updated 30 July 2026 and checked 25 December 2026.</p>",
    sections: [
      {
        title: "Who is usually a PSC",
        body: "Companies House says a PSC is usually anyone who has more than 25% of the shares or voting rights, can appoint or remove a majority of directors, or can influence or control the company. A company can have one or more PSCs. If you cannot identify a PSC, or the company has none, you still have to tell Companies House.",
      },
      {
        title: "What must be filed",
        body: "PSC details are included when the company is incorporated, and Companies House must be told of changes. The company must confirm the person's name, date of birth, nationality, country of residence, service address, the date they became a PSC, and the nature of control. The home address must not be disclosed. Share and voting rights are reported in bands: over 25% up to 50%, more than 50% and less than 75%, and 75% or more.",
      },
      {
        title: "Identity verification",
        body: "Companies House says PSCs must verify their identity and provide their Companies House personal code. Each PSC has a 14-day period to provide that code. The dates depend on whether the person was registered before 18 November 2025 and whether they are also a director.",
      },
      {
        title: "Changes",
        body: "If PSC information changes, Companies House must be told within 14 days of confirming the change.",
      },
    ],
    faqs: [
      {
        question: "What is a PSC register?",
        answer: "It is the record of the people who own or control a UK company. Companies House calls them people with significant control, or beneficial owners.",
      },
      {
        question: "Who is usually a PSC?",
        answer: "Usually anyone with more than 25% of the shares or voting rights, anyone who can appoint or remove a majority of directors, or anyone who can influence or control the company.",
      },
      {
        question: "Does a PSC need a personal code?",
        answer: "Yes. Companies House says PSCs must verify their identity and provide their personal code during a 14-day period.",
      },
    ],
    nextStepsHtml:
      'For identity verification, see <a href="/en/identity-verification">Companies House identity verification</a>. Formation filing starts at <a href="/en/uk-company-formation">Register a UK company</a>.',
  },


  {
    slug: "change-registered-office-ad01",
    locale: "en",
    title: "Change a registered office with form AD01",
    excerpt:
      "AD01 is the Companies House form used to change a company registered office. Companies House must be told within 14 days. Guidance checked on 25 December 2026.",
    date: "2026-12-25T12:00:00.000Z",
    modified: "2026-12-25T12:00:00.000Z",
    introHtml:
      "<p><strong>AD01</strong> is the Companies House form used to change a company’s registered office address. Companies House says you can use the online service, and that you must tell Companies House within 14 days of the change. Source: <a href=\"https://www.gov.uk/government/publications/change-a-registered-office-address-ad01\">Change a company’s registered office address (AD01)</a>, last updated 17 November 2025 and checked 25 December 2026.</p>",
    sections: [
      {
        title: "What AD01 is for",
        body: "Companies House says AD01 changes a company’s registered office address. The paper form says it is not for changing the registered office of a limited liability partnership. An LLP uses form LL AD01.",
      },
      {
        title: "How to file the change",
        body: "Companies House says you change the registered office online and that you need the company authentication code. The online change is quicker than a paper form. A paper form is needed if the company has been defaulted to the Companies House address, is in liquidation, is applying to be restored, or is an unregistered company.",
      },
      {
        title: "The new address",
        body: "The registered office must be an appropriate address: post sent there should reach someone acting for the company, and delivery can be acknowledged. A home address used as the registered office appears on the public register.",
      },
      {
        title: "If you use a registered office service",
        body: "If the company moves to a new registered office provider, the register still has to be updated. The address service and the AD01 filing are separate steps.",
      },
    ],
    faqs: [
      {
        question: "What is form AD01?",
        answer: "AD01 is the Companies House form used to change a company’s registered office address.",
      },
      {
        question: "How long do you have to tell Companies House?",
        answer: "Companies House says you must tell them within 14 days of the change taking place.",
      },
      {
        question: "Do you need an authentication code?",
        answer: "Yes. Companies House says you need the company authentication code to change the registered office online.",
      },
    ],
    nextStepsHtml:
      'For the London address service, see <a href="/en/service/registered-office">registered office address service</a>. The authentication code is explained in the <a href="/en/guide/companies-house-authentication-code">Companies House authentication code guide</a>.',
  },

  {
    slug: "what-is-a-limited-company",
    locale: "en",
    title: "What is a limited company",
    excerpt:
      "A UK limited company is legally separate from the people who own it. GOV.UK guidance checked on 25 December 2026 covers limited liability, shares, and guarantee companies.",
    date: "2026-12-25T20:00:00.000Z",
    modified: "2026-12-25T20:00:00.000Z",
    introHtml:
      "<p>A <strong>limited company</strong> is one way to set up a business in the UK. GOV.UK says it is legally separate from the people who own it. A company director is responsible for running the business. Source: <a href=\"https://www.gov.uk/limited-company-formation\">Limited companies</a>, checked 25 December 2026.</p>",
    sections: [
      {
        title: "Limited liability",
        body: "GOV.UK says a limited company has limited liability. Owners are responsible for business debts only up to the value of their financial investment. The company can own assets, keep records, and file accounts in its own name.",
      },
      {
        title: "Limited by shares or by guarantee",
        body: "GOV.UK says there are 2 types of limited company: limited by shares and limited by guarantee. Most companies are limited by shares. They are owned by shareholders, who can receive dividends. A company can have one shareholder who owns the whole company and acts as its only director. Companies limited by guarantee are usually non-profit or registered as a charity. They have guarantors instead of shareholders.",
      },
      {
        title: "What the company must do",
        body: "Directors must keep company and accounting records, check the Companies House record in a confirmation statement, and file accounts and tax returns. A private limited company pays Corporation Tax on its profits. It must have a UK registered office. Directors do not have to live in the UK.",
      },
      {
        title: "Registering the company",
        body: "A business cannot operate as a limited company until Companies House incorporates it. To register a UK company, see the formation page. This guide explains what a limited company is. It is not the formation order page.",
      },
    ],
    faqs: [
      {
        question: "What is a limited company?",
        answer: "It is a UK business that is legally separate from the people who own it. Owners of a limited company have limited liability for business debts.",
      },
      {
        question: "What is the difference between shares and guarantee?",
        answer: "A company limited by shares is owned by shareholders. A company limited by guarantee has guarantors and is usually non-profit or a charity.",
      },
      {
        question: "Does a director have to live in the UK?",
        answer: "No. GOV.UK says directors do not have to live in the UK, but the company must have a UK registered office address.",
      },
    ],
    nextStepsHtml:
      'To compare an Ltd with an LLP, a sole trader, and a PLC, see <a href="/en/guide/uk-company-types-arabs-2026">UK company types</a>. To register a company, start at <a href="/en/uk-company-formation">Register a UK company</a>.',
  },
  {
    slug: "file-company-accounts-uk",
    locale: "en",
    title: "File company accounts with Companies House",
    excerpt:
      "Company accounts are the statutory accounts of a UK company. GOV.UK guidance checked on 25 December 2026 covers what they include, the filing deadlines, and late filing penalties.",
    date: "2026-12-25T20:00:00.000Z",
    modified: "2026-12-25T20:00:00.000Z",
    introHtml:
      "<p><strong>Company accounts</strong> are the statutory accounts prepared from the company’s financial records at the end of the financial year. GOV.UK says you must send them to shareholders, Companies House, and HMRC as part of the Company Tax Return. Source: <a href=\"https://www.gov.uk/annual-accounts\">Prepare annual accounts for a private limited company</a>, checked 25 December 2026.</p>",
    sections: [
      {
        title: "What company accounts include",
        body: "GOV.UK says statutory accounts must include a balance sheet, a profit and loss account, and notes. A director’s report is required unless the company is a micro-entity. An auditor’s report depends on the size of the company. The balance sheet must show a director’s name and be signed by a director. Accounts must meet IFRS or New UK GAAP.",
      },
      {
        title: "Filing deadlines",
        body: "GOV.UK says a private company files its first accounts with Companies House 21 months after registration, and later annual accounts 9 months after the financial year ends. The Company Tax Return is a separate HMRC filing, due 12 months after the accounting period ends. Corporation Tax is usually paid 9 months and 1 day after that period ends.",
      },
      {
        title: "How to file",
        body: "Companies House says all companies must file annual accounts, even if the company is dormant or not trading. You need the company authentication code. For now, accounts can be filed online or sent on paper. The online service that filed accounts and the Company Tax Return together closed on 31 March 2026. Companies House also says that, in the future, accounts will be filed only with commercial software. Source: Filing your Companies House accounts, updated 10 December 2026 and checked 25 December 2026.",
      },
      {
        title: "Late filing penalties",
        body: "GOV.UK says a private company that files accounts late pays £150 if the accounts are up to 1 month late, £375 if 1 to 3 months late, £750 if 3 to 6 months late, and £1,500 if more than 6 months late. The penalty is doubled if accounts are late 2 years in a row. Source: Penalties for late filing, checked 25 December 2026.",
      },
    ],
    faqs: [
      {
        question: "What are company accounts?",
        answer: "They are the statutory accounts prepared from the company’s records at the end of the financial year, including a balance sheet and a profit and loss account.",
      },
      {
        question: "When are company accounts due?",
        answer: "For a private company, first accounts are due 21 months after registration. Later annual accounts are due 9 months after the financial year ends.",
      },
      {
        question: "Do dormant companies file accounts?",
        answer: "Yes. Companies House says all companies must file annual accounts, even if the company is dormant or not trading. Dormant accounts are a simpler filing.",
      },
    ],
    nextStepsHtml:
      'For the paid filing service, see <a href="/en/service/accounting-intl">company accounts filing</a>. Dormant accounts are covered on the <a href="/en/service/dormant-accounts">dormant company accounts</a> page. Micro-entity thresholds are in the <a href="/en/guide/micro-entity-accounts-uk">micro-entity accounts guide</a>.',
  },
  {
    slug: "micro-entity-accounts-uk",
    locale: "en",
    title: "Micro-entity accounts for a UK company",
    excerpt:
      "A micro-entity is a very small UK company. GOV.UK guidance checked on 25 December 2026 sets the turnover, balance sheet, and employee thresholds.",
    date: "2026-12-25T20:00:00.000Z",
    modified: "2026-12-25T20:00:00.000Z",
    introHtml:
      "<p><strong>Micro-entity accounts</strong> are the simpler accounts a very small company can prepare. GOV.UK says a company is a micro-entity if it has any 2 of these: turnover of £1 million or less, £500,000 or less on its balance sheet, and 10 employees or less. Source: <a href=\"https://www.gov.uk/annual-accounts/microentities-small-and-dormant-companies\">Micro-entities, small and dormant companies</a>, checked 25 December 2026.</p>",
    sections: [
      {
        title: "What a micro-entity can do",
        body: "GOV.UK says a micro-entity can prepare simpler accounts that meet the statutory minimum, send only its balance sheet with less information to Companies House, and use the same exemptions available to small companies.",
      },
      {
        title: "Small companies are a different test",
        body: "A company is small if it has any 2 of these: turnover of £15 million or less, £7.5 million or less on its balance sheet, and 50 employees or less. Small companies and micro-entities are not the same test. A micro-entity can also be small.",
      },
      {
        title: "Filing",
        body: "Companies House lists micro-entity accounts as filed by software or WebFiling. The company still has to file accounts. The filing deadline is the same accounts deadline as for other private companies.",
      },
    ],
    faqs: [
      {
        question: "What are micro-entity accounts?",
        answer: "They are the simpler accounts a very small company can prepare when it meets any 2 of the GOV.UK micro-entity thresholds.",
      },
      {
        question: "What are the micro-entity thresholds?",
        answer: "Turnover of £1 million or less, £500,000 or less on the balance sheet, and 10 employees or less. The company must meet any 2 of those 3.",
      },
      {
        question: "Can a micro-entity send only a balance sheet to Companies House?",
        answer: "GOV.UK says a micro-entity can send only its balance sheet with less information to Companies House.",
      },
    ],
    nextStepsHtml:
      'For the filing steps and deadlines, see <a href="/en/guide/file-company-accounts-uk">file company accounts with Companies House</a>. The paid filing service is <a href="/en/service/accounting-intl">company accounts filing</a>.',
  },

  {
    slug: "skilled-worker-visa-uk",
    locale: "en",
    title: "Skilled Worker visa for a UK company",
    excerpt:
      "A Skilled Worker visa is for an eligible job with a Home Office approved employer. GOV.UK guidance checked on 25 December 2026 covers sponsorship, salary, and English.",
    date: "2026-12-25T21:00:00.000Z",
    modified: "2026-12-25T21:00:00.000Z",
    introHtml:
      "<p>A <strong>Skilled Worker visa</strong> lets a person come to or stay in the UK to do an eligible job with an approved employer. GOV.UK says the applicant needs a certificate of sponsorship, an eligible job, and the salary for that job. Source: <a href=\"https://www.gov.uk/skilled-worker-visa\">Skilled Worker visa</a>, checked 25 December 2026.</p>",
    sections: [
      {
        title: "What the visa requires",
        body: "The employer must be approved by the Home Office and must assign a certificate of sponsorship. The job must be on the eligible occupation list. The usual salary is at least £41,700 a year or the going rate for the job, whichever is higher. GOV.UK also says the applicant must usually prove English, and a Secure English Language Test must be at least level B2 unless an exemption applies.",
      },
      {
        title: "Sponsor licence fees",
        body: "A Worker sponsor licence costs £611 for a small or charitable sponsor and £1,682 for a medium or large sponsor. A Skilled Worker certificate of sponsorship costs £525. The employer must pay the licence fee and the certificate fee. Most licence applications are dealt with in less than 8 weeks. Sources: GOV.UK sponsor licence and certificate of sponsorship pages, checked 25 December 2026.",
      },
      {
        title: "Owning the company is not enough",
        body: "A UK company does not give a work visa by itself. The file depends on the sponsor licence, the job, the salary, and the other route rules. The Home Office decides the licence and the visa. ETEFORM can prepare the company and the application. It does not issue the decision.",
      },
    ],
    faqs: [
      {
        question: "What is a Skilled Worker visa?",
        answer: "It is a UK work visa for an eligible job with an employer approved by the Home Office.",
      },
      {
        question: "What is the usual Skilled Worker salary?",
        answer: "GOV.UK says the usual minimum is £41,700 a year or the going rate for the job, whichever is higher.",
      },
      {
        question: "Does forming a company guarantee a Skilled Worker visa?",
        answer: "No. The company, the sponsor licence, the job, and the salary all have to meet the rules. The Home Office decides the application.",
      },
    ],
    nextStepsHtml:
      'For the business and work-visa service, see <a href="/en/uk-business-immigration">UK business setup and work visas</a>. Company registration starts at <a href="/en/uk-company-formation">Register a UK company</a>.',
  },

  arabicSupportGuideEn,
  verifyUkFormationCompanyGuideEn,
];
