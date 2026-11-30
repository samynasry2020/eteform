/**
 * Non-resident hub copy — generated verbatim from Content Writer finals
 * (drafts/non-resident-hub/page-en.final.md, page-ar.final.md, meta.final.md,
 * re-read 9 Nov 2026). AR + EN hub first intro paragraph + 14 FAQs from
 * drafts/hub-uae-geo/hub-ar.final.md, hub-en.final.md + faq-plan.md (10 Nov 2026).
 * Do not hand-edit; regenerate from the finals.
 */
export type HubBlock =
  | { t: "p"; text: string }
  | { t: "strong"; text: string }
  | { t: "ul" | "ol"; items: string[] }
  | { t: "cta"; links: { label: string; href: string }[] };

export type HubCopy = {
  title: string;
  description: string;
  h1: string;
  intro: HubBlock[];
  sections: { h2: string; blocks: HubBlock[] }[];
  faqTitle: string;
  faqs: { id: string; question: string; answer: string }[];
  breadcrumb: { home: string; formation: string; self: string };
};

/** ISO date (YYYY-MM-DD) of the last real hub copy change (AR or EN); drives sitemap <lastmod>. */
export const HUB_CONTENT_UPDATED = "2026-11-10";

export const HUB_EN: HubCopy = {
  "title": "UK Ltd for Non-Residents | Eteform",
  "description": "Can a non-resident form a UK limited company? Yes, without travelling. Directors, ID checks, registered office, PSCs and tax explained, with GOV.UK sources.",
  "h1": "UK Ltd for non-residents",
  "intro": [
    {
      "t": "p",
      "text": "Yes. You can form a UK limited company without living in the UK or travelling there, whatever your nationality, because GOV.UK says directors don't have to live in the UK as long as the company has a UK registered office address. Each director and owner verifies their identity remotely, for example through a registered ACSP such as Eteform, and the company is then registered online with Companies House for a £100 fee. On our Starter package one founder with a chip e-passport pays the £450 package fee, the £30 identity check and the £100 Companies House fee, and the company is usually registered within 24 hours (per GOV.UK), though that isn't guaranteed."
    },
    {
      "t": "p",
      "text": "What you can't skip are the rules. The company needs a physical UK registered office, and every director and every person with significant control has to verify their identity. Filing duties start once the company is registered. This page sets those out in plain terms, from current GOV.UK and Companies House guidance, and explains how Eteform handles the process."
    },
    {
      "t": "strong",
      "text": "Send us your proposed name. We'll check it's available before you pay anything."
    },
    {
      "t": "p",
      "text": "On our Starter package, one founder with a chip e-passport pays the £450 service fee, the £30 identity check and the £100 Companies House fee."
    },
    {
      "t": "cta",
      "links": [
        {
          "label": "Start my company from £450",
          "href": "/en/order"
        },
        {
          "label": "Get my itemized quote on WhatsApp",
          "href": "https://wa.me/447418316616"
        }
      ]
    },
    {
      "t": "p",
      "text": "On WhatsApp you can write to us in Arabic or English. Tell us your nationality, what the business will do and how many owners there are, and we'll send you an itemized quote."
    },
    {
      "t": "ul",
      "items": [
        "Eteform.com Ltd, UK company number 09613257, incorporated in 2015",
        "registered ACSP, supervised by HMRC for anti-money laundering (XTML00000224050), so we can verify your identity remotely",
        "A London registered office is included for the first year",
        "Support in Arabic and English, with no trip to the UK"
      ]
    }
  ],
  "sections": [
    {
      "h2": "Can a non-resident form a UK limited company?",
      "blocks": [
        {
          "t": "p",
          "text": "Yes. GOV.UK states that directors do not have to live in the UK, as long as the company has a UK registered office address. The formation rules don't require British nationality or a UK visa."
        },
        {
          "t": "p",
          "text": "The minimum is simpler than many people expect. A private company limited by shares needs at least one director aged 16 or over and at least one shareholder, and they can be the same person. So a consultant living in Jeddah can own all the shares and act as the only director. A company secretary is optional. The identity checks and filing duties further down this page still apply."
        },
        {
          "t": "p",
          "text": "Some people can't simply be appointed. Anyone disqualified from acting as a director, or an undischarged bankrupt, needs permission from a court first."
        }
      ]
    },
    {
      "h2": "How Eteform forms your company from abroad",
      "blocks": [
        {
          "t": "p",
          "text": "Eteform.com Ltd is a UK company, number 09613257, incorporated on 29 May 2015, with its registered office at 167-169 Great Portland Street, 5th Floor, London, W1W 5PF. We work with founders who live outside the UK, and we give support in Arabic and English, including over WhatsApp."
        },
        {
          "t": "p",
          "text": "Before you pay, we check that your company name is available and agree the SIC codes that describe what the business actually does. A company name on the register isn't the same as a trademark, so if you later want to protect the brand you trade under, we can file a [UK trademark application](/en/uk-trademark-application) for you."
        },
        {
          "t": "p",
          "text": "The order of the next steps doesn't change. First, each director and PSC verifies their identity: we send a secure verification link, and you'll need your passport and a recent proof of address. Then the order is paid in full. Only after that do we prepare the IN01 incorporation form and file it with Companies House. We never file before full payment."
        },
        {
          "t": "p",
          "text": "Identity verification typically takes about an hour. Once the file is complete, the company is usually registered within 24 hours (per GOV.UK), depending on Companies House. GOV.UK says online registrations are usually processed within 24 hours, though Companies House can take longer if it asks for more information. These are typical times, not guarantees."
        },
        {
          "t": "p",
          "text": "Our Starter package is £450 and includes a London registered office for the first year. Identity verification is £30 per person with a chip e-passport, or £120 per person with a passport that has no chip. The Companies House incorporation fee is £100."
        },
        {
          "t": "p",
          "text": "Some founders need more than Starter. Founder (£650) adds a director service address in London, plus help preparing and submitting a WorldFirst business account application. WorldFirst makes its own decision, and approval isn't guaranteed. Business (£850) adds a full trading address. Premium (£1,600) adds UK phone answering in your company's name. The [packages page](/en/packages) compares them side by side, the [cost page](/en/uk-company-formation-cost) breaks down the fees, and the full filing path is on [UK company formation](/en/uk-company-formation)."
        },
        {
          "t": "p",
          "text": "If you're forming from a particular country, these pages cover local documents and practical points: [Egypt](/en/egypt), [Saudi Arabia](/en/saudi) and [the UAE](/en/uae). For a guide written for Arabic-speaking founders, see [UK Ltd for Arabs](/en/uk-ltd-for-arabs)."
        },
        {
          "t": "cta",
          "links": [
            {
              "label": "Start my company from £450",
              "href": "/en/order"
            },
            {
              "label": "Get my itemized quote on WhatsApp",
              "href": "https://wa.me/447418316616"
            }
          ]
        }
      ]
    },
    {
      "h2": "Do I have to be in the UK to form a company?",
      "blocks": [
        {
          "t": "p",
          "text": "No. The company is registered online, and Companies House says you can use an authorised agent to verify your identity from any country. You don't need to visit at any stage."
        },
        {
          "t": "p",
          "text": "The part that often trips people up overseas is GOV.UK One Login, which asks you to set up security codes. The text-message option needs a working UK mobile number, so an authenticator app on your phone is the practical alternative. Our [identity verification guide](/en/verify-identity) shows each screen if you'd like to do it yourself."
        }
      ]
    },
    {
      "h2": "What a UK company does not give you",
      "blocks": [
        {
          "t": "p",
          "text": "It isn't a visa, and it doesn't come with a bank account. Owning or running a UK company doesn't give you the right to live or work in the UK. Banks and payment platforms run their own checks after the company is formed and make their own decisions."
        },
        {
          "t": "p",
          "text": "The company is still a separate legal entity that can sign contracts, invoice clients and hold assets in its own name. You don't need a UK bank account to register it. From the Founder package upward, we help you prepare and submit a WorldFirst business account application once the company exists. WorldFirst decides on eligibility and approval, and we can't guarantee the outcome. Starter doesn't include this support."
        }
      ]
    },
    {
      "h2": "Identity verification for directors and owners",
      "blocks": [
        {
          "t": "p",
          "text": "[Identity verification](/en/identity-verification) is now a legal requirement for anyone who sets up, runs, owns or controls a UK company. In practice, every director and every person with significant control (PSCs are explained below) has to prove who they are."
        },
        {
          "t": "p",
          "text": "There are two ways to do it. The first is the free GOV.UK service, which lets you verify with an app, by answering security questions or at a Post Office. The Post Office is no help if you live overseas, so most non-residents use the app. The second is to ask an Authorised Corporate Service Provider (ACSP) to verify you. An ACSP is an agent registered with Companies House and supervised for anti-money laundering, and it may charge for the service."
        },
        {
          "t": "p",
          "text": "Either way you end up with a Companies House personal code. The code belongs to you, not to the company. You'll need it when the company is incorporated, if you're appointed as a director of another company, and each time a confirmation statement is filed. If an ACSP verifies you, Companies House emails you the code, usually within a few hours. The public register later shows which agent did the check."
        },
        {
          "t": "p",
          "text": "Eteform.com Ltd is a registered ACSP, supervised by HMRC for anti-money laundering (XTML00000224050), and acts as one for our clients. You can verify yourself on GOV.UK and send us your code, or let us do the check. In that case we send you a secure link and ask for your passport and a recent proof of personal address. The camera step may not work on some older phones, and a newer phone usually solves it. The steps for both routes are in the [identity verification guide](/en/verify-identity)."
        }
      ]
    },
    {
      "h2": "Who counts as a person with significant control?",
      "blocks": [
        {
          "t": "p",
          "text": "A person with significant control, or PSC, is someone who owns or controls the company. The most common example is anyone with more than 25% of the shares or voting rights. PSCs have to be named when the company is registered, and they must verify their identity as well."
        },
        {
          "t": "p",
          "text": "Take two partners, one in Riyadh and one in Alexandria, who split the shares 60/40 and both act as directors. Both are PSCs, and both need a personal code. Say they later bring in a friend who buys 10% and has no other say in running the business. That shareholding alone doesn't make the friend a PSC. Ownership through another company or a trust is more complicated, and there the full Companies House PSC guidance applies. Professional advice is worth getting in those cases."
        }
      ]
    },
    {
      "h2": "The registered office address",
      "blocks": [
        {
          "t": "p",
          "text": "Every UK company needs a registered office, and you can't use your home address abroad. GOV.UK sets out what the address must be:"
        },
        {
          "t": "ul",
          "items": [
            "a physical address in the UK",
            "in the same UK nation the company is registered in, so a company registered in England and Wales needs an address in England or Wales",
            "\"appropriate\", meaning post sent there will come to the attention of you or someone acting for the company, and the sender can get proof of delivery"
          ]
        },
        {
          "t": "p",
          "text": "PO Boxes are no longer allowed, and a company without a valid registered office can be struck off. The address is public on the register, so many founders prefer not to use a personal one."
        },
        {
          "t": "p",
          "text": "If you use our London registered office, Companies House and HMRC letters are received there and shared with you digitally. That matters because HMRC sends your company's tax reference by post. Scanning or forwarding other mail is a separate service. The address is included for the first year. From the second year you can renew it with us or appoint a different UK address, but the company must always have one."
        },
        {
          "t": "p",
          "text": "Directors also have to give a service address for correspondence, and that appears on the public register too. If you don't want your own address to show there, the Founder package and above include a director service address in London."
        }
      ]
    },
    {
      "h2": "Tax registration and your company UTR",
      "blocks": [
        {
          "t": "p",
          "text": "When you register online, the company is usually set up for Corporation Tax at the same time, unless it's going to be dormant. HMRC then posts a 10-digit Unique Taxpayer Reference (UTR) to the registered office. When the company starts doing business, you use that UTR to add Corporation Tax services to the company's business tax account. GOV.UK counts buying, selling, advertising, renting property and employing someone as doing business."
        },
        {
          "t": "p",
          "text": "A company tax return is still due even if the company makes a loss or owes nothing."
        },
        {
          "t": "p",
          "text": "A UK-incorporated company is, with certain exceptions, UK resident for tax purposes wherever its directors live. That is HMRC's guidance. How you're taxed personally on money you take out depends on the rules where you live, so speak to a tax adviser in your own country before you start paying yourself."
        },
        {
          "t": "p",
          "text": "VAT is a separate registration with HMRC and isn't part of forming the company. You might need it later, if your turnover reaches the threshold or a customer or platform asks for a VAT number. HMRC decides whether to register you."
        }
      ]
    },
    {
      "h2": "What you'll need to file each year",
      "blocks": [
        {
          "t": "p",
          "text": "These deadlines apply in exactly the same way when the directors live abroad."
        },
        {
          "t": "p",
          "text": "The confirmation statement confirms that the information Companies House holds about your company is correct. You file at least one every 12 months, with the first period counted from the date of incorporation, and you have up to 14 days after the period ends. Companies House charges £50 to file it online. A company can't file its confirmation statement unless all of its directors have verified their identity, so verification isn't something you do once and forget."
        },
        {
          "t": "p",
          "text": "The first annual accounts are due at Companies House 21 months after the company is registered. After that, accounts are due 9 months after the end of each financial year. Any Corporation Tax owed is payable 9 months and 1 day after the end of the accounting period, and the tax return is due 12 months after it ends."
        },
        {
          "t": "p",
          "text": "Directors can hire an accountant for all of this, but GOV.UK is clear that they stay legally responsible for the company's records and accounts. Our [annual compliance](/en/annual-compliance) page covers how we help with the confirmation statement and with dormant accounts if the company hasn't started trading."
        }
      ]
    },
    {
      "h2": "After you receive your certificate",
      "blocks": [
        {
          "t": "p",
          "text": "The certificate of incorporation and your core company documents arrive digitally in your client area and by email. HMRC's UTR letter follows by post to the registered office, usually about 15 days after incorporation. If you're on Founder or above, this is also when work on the WorldFirst application begins. Within the first year, plan for the first confirmation statement, your accounts and what happens to the registered office after year one. We itemize the cost of any of these for you before you commit."
        }
      ]
    },
    {
      "h2": "How to choose a UK company formation service as a non-resident",
      "blocks": [
        {
          "t": "p",
          "text": "No single company is the best UK company formation service for non-residents. A good one is careful with your file and open about what it costs. Companies House itself suggests checking an agent's reputation and experience before choosing one. Before you pay anyone, it's worth asking a few questions:"
        },
        {
          "t": "ol",
          "items": [
            "Look the company up on the Companies House register and check that the legal name, number and address match its website.",
            "Ask whether the firm is an authorised agent that can complete the Companies House identity check for you, or whether you'll have to do it yourself on GOV.UK.",
            "Check whether the £100 Companies House fee and identity checks are shown as separate lines or folded into the headline price.",
            "Find out which address is included, for how long, and what renews after the first year.",
            "Make sure you can reach a person in a language you're comfortable working in."
          ]
        }
      ]
    },
    {
      "h2": "Start your UK company",
      "blocks": [
        {
          "t": "strong",
          "text": "Send us your proposed name. We'll check it's available before you pay anything."
        },
        {
          "t": "p",
          "text": "Payment comes after identity verification and before we file. If anything is unclear, ask us on WhatsApp before you pay."
        },
        {
          "t": "cta",
          "links": [
            {
              "label": "Start my company from £450",
              "href": "/en/order"
            },
            {
              "label": "Get my itemized quote on WhatsApp",
              "href": "https://wa.me/447418316616"
            }
          ]
        }
      ]
    }
  ],
  "faqTitle": "Frequently asked questions",
  "faqs": [
    {
      "question": "Can a foreigner open a company in the UK?",
      "answer": "Yes. The formation rules don't ask for British nationality, a UK visa or UK residence. The company needs at least one director aged 16 or over, at least one shareholder, who can be the same person, a UK registered office address, and a verified identity for every director and person with significant control.",
      "id": "nr-1"
    },
    {
      "question": "Do I need a UK resident director?",
      "answer": "No. Directors can live in any country. What the company must have in the UK is its registered office address, and every Eteform package includes a London one for the first year.",
      "id": "nr-2"
    },
    {
      "question": "Can I set up a UK company online without visiting the UK?",
      "answer": "Yes. Registration with Companies House is online, and Companies House says you can have your identity verified by an authorised agent from any country. Eteform.com Ltd is a registered ACSP, supervised by HMRC for anti-money laundering (XTML00000224050), so we can verify you remotely and file the company for you.",
      "id": "nr-3"
    },
    {
      "question": "What documents do I need to start?",
      "answer": "A valid passport or other accepted ID for each person who must be verified, a recent proof of personal address, an available English company name and a short description of what the company will do. The registered office is included in our packages.",
      "id": "nr-4"
    },
    {
      "question": "Do I need a UK phone number to register a UK company?",
      "answer": "No. The text-message option in GOV.UK One Login needs a UK mobile number, but you can use an authenticator app on your phone instead. You can also skip that step entirely by letting us carry out your identity check as an ACSP.",
      "id": "nr-5"
    },
    {
      "question": "How much does it cost, and what do the first-year fees cover?",
      "answer": "For one founder with a chip e-passport on Starter: the £450 package with a London registered office for the first year, the £30 identity check and the £100 Companies House fee. It doesn't cover optional extras or filings that fall due later, such as the confirmation statement. Ask us on WhatsApp for an itemized quote that fits your case.",
      "id": "nr-6"
    },
    {
      "question": "How long does it take to register the company?",
      "answer": "Identity verification typically takes about an hour. Once the file is complete and paid, the company is usually registered within 24 hours (per GOV.UK), depending on Companies House. GOV.UK says online registrations are usually processed within 24 hours. These are typical times, not guarantees.",
      "id": "nr-7"
    },
    {
      "question": "Can I register a UK company on the same day?",
      "answer": "You can ask for it. Our optional same-day path costs £156 and runs on Companies House business days for a complete file, with the identity checks done before the cut-off, which is usually 3pm UK time. A file that misses the window is filed the next business day, and the time the certificate is issued depends on Companies House, so same-day isn't guaranteed.",
      "id": "nr-8"
    },
    {
      "question": "Will my address be public on the Companies House register?",
      "answer": "Your service address will be. Directors' names and service addresses appear on the public register, so many founders prefer not to give their home. From the Founder package (£650) upward we include a London director service address, and every package uses our London address as the company's registered office for the first year.",
      "id": "nr-9"
    },
    {
      "question": "Do I need a UK bank account before I form the company?",
      "answer": "No. A bank account isn't part of Companies House registration. It comes afterwards. From the Founder package upward, we help you with a WorldFirst business account application once the company is formed. WorldFirst makes its own decision, and approval isn't guaranteed.",
      "id": "nr-10"
    },
    {
      "question": "When will I get my company's UTR?",
      "answer": "Usually about 15 days after incorporation. HMRC posts the UTR to the registered office, and when that's our London address we scan the letter and send it to you digitally. GOV.UK says you can request the UTR online if it hasn't arrived 15 working days after registration.",
      "id": "nr-11"
    },
    {
      "question": "Do I pay UK Corporation Tax if I live abroad?",
      "answer": "With certain exceptions, a UK-incorporated company is treated as UK resident for tax, so the company itself deals with Corporation Tax in the UK. Your personal tax on salary or dividends depends on where you live, so get local advice.",
      "id": "nr-12"
    },
    {
      "question": "Does a UK company give me residency or a visa?",
      "answer": "No. Forming or owning a UK company is a registration with the company register, not an immigration application.",
      "id": "nr-13"
    },
    {
      "question": "How can I check that a UK formation agent is genuine?",
      "answer": "Look the agent up on the Companies House register and check that its legal name, number and address match its website, then check whether it's an authorised agent (ACSP). Eteform.com Ltd is UK company number 09613257, registered since 2015. Eteform.com Ltd is a registered ACSP, supervised by HMRC for anti-money laundering (XTML00000224050).",
      "id": "nr-14"
    }
  ],
  "breadcrumb": {
    "home": "Home",
    "formation": "UK Ltd registration",
    "self": "Non-residents"
  }
};

export const HUB_AR: HubCopy = {
  "title": "شركة Ltd لغير المقيمين في بريطانيا | إيتيفورم",
  "description": "هل يمكن لغير المقيم تسجيل شركة Ltd بريطانية؟ نعم ودون سفر. شروط المدير، التحقق من الهوية، العنوان المسجّل، الملكية والضرائب، مع مصادر GOV.UK الرسمية.",
  "h1": "شركة Ltd لغير المقيمين في بريطانيا",
  "intro": [
    {
      "t": "p",
      "text": "نعم، يمكنك تأسيس شركة بريطانية محدودة (Ltd) وأنت تعيش خارج بريطانيا ودون أن تسافر إليها، أياً كانت جنسيتك، فإرشادات GOV.UK تنص على أن المدير لا يُشترط أن يقيم في المملكة المتحدة ما دام للشركة عنوان مسجّل داخلها. يتحقق كل مدير ومالك من هويته عن بُعد، ومن ذلك عبر مزوّد خدمات مؤسسية مسجّل (ACSP) مثل إيتيفورم، ثم تُسجَّل الشركة إلكترونياً لدى Companies House برسم £100. وعلى باقة البداية يدفع المؤسس الواحد بجواز فيه شريحة £450 للباقة و£30 للتحقق من الهوية و£100 رسم Companies House، والشركة عادةً تُسجّل خلال 24 ساعة حسب GOV.UK، وهي مدة معتادة وليست ضماناً."
    },
    {
      "t": "p",
      "text": "لكن التأسيس عن بُعد له شروطه. تحتاج الشركة إلى عنوان مسجّل فعلي داخل بريطانيا، ويجب أن يتحقق كل مدير وكل شخص ذي سيطرة كبيرة من هويته، وتبدأ الالتزامات السنوية من يوم التسجيل. جمعنا لك في هذه الصفحة ما تقوله إرشادات GOV.UK وCompanies House عن كل نقطة، وكيف نتولى الإجراءات معك في Eteform."
    },
    {
      "t": "strong",
      "text": "أرسل لنا الاسم المقترح لشركتك، وسنتأكد من توفره قبل أن تدفع أي شيء."
    },
    {
      "t": "p",
      "text": "إذا كنت مؤسساً وحيداً بجواز سفر إلكتروني بشريحة على باقة البداية، فالرسوم: أتعاب الباقة £450، والتحقق من الهوية £30، ورسم Companies House £100."
    },
    {
      "t": "cta",
      "links": [
        {
          "label": "ابدأ تأسيس شركتك من £450",
          "href": "/order"
        },
        {
          "label": "اطلب عرض سعر مفصلاً على واتساب",
          "href": "https://wa.me/447418316616"
        }
      ]
    },
    {
      "t": "p",
      "text": "راسلنا على واتساب بالعربية أو الإنجليزية، وأخبرنا بجنسيتك ونشاط الشركة وعدد الشركاء، وسنرسل لك عرض سعر مفصلاً بنداً بنداً."
    },
    {
      "t": "ul",
      "items": [
        "Eteform.com Ltd شركة بريطانية رقمها 09613257، تأسست عام 2015",
        "مزوّد خدمات مؤسسية مسجّل (ACSP)، فنستطيع التحقق من هويتك عن بُعد",
        "عنوان مسجّل في لندن مشمول في السنة الأولى",
        "متابعة بالعربية والإنجليزية، دون حاجة إلى السفر"
      ]
    }
  ],
  "sections": [
    {
      "h2": "هل يمكن لغير المقيم تأسيس شركة بريطانية؟",
      "blocks": [
        {
          "t": "p",
          "text": "نعم. تنص إرشادات GOV.UK على أن المديرين لا يُشترط أن يعيشوا في المملكة المتحدة، ما دام للشركة عنوان مسجّل داخلها. ولا تشترط قواعد التأسيس جنسية بريطانية أو تأشيرة."
        },
        {
          "t": "p",
          "text": "والحد الأدنى أبسط مما يتوقعه كثيرون: مدير واحد لا يقل عمره عن 16 سنة، ومساهم واحد على الأقل، ويجوز أن يكون الشخص نفسه. فمصمم مستقل في الكويت يستطيع أن يملك الشركة بالكامل ويكون مديرها الوحيد. أما سكرتير الشركة فليس إلزامياً في الشركات الخاصة. ويبقى التحقق من الهوية والالتزامات المذكورة لاحقاً سارية في كل الأحوال."
        },
        {
          "t": "p",
          "text": "ويُستثنى من ذلك من صدر بحقه منع من إدارة الشركات، أو من أُعلن إفلاسه ولم يُرفع عنه الإفلاس بعد، فهذا يحتاج إلى إذن من المحكمة قبل تعيينه مديراً."
        }
      ]
    },
    {
      "h2": "كيف نؤسس شركتك من الخارج في Eteform",
      "blocks": [
        {
          "t": "p",
          "text": "Eteform.com Ltd شركة بريطانية رقمها 09613257، تأسست في 29 مايو 2015، ومكتبها المسجّل في 167-169 Great Portland Street, 5th Floor, London, W1W 5PF. نعمل مع مؤسسين يعيشون خارج بريطانيا، ونتابع معهم بالعربية والإنجليزية، ومنها عبر واتساب."
        },
        {
          "t": "p",
          "text": "قبل الدفع نتأكد من توفر اسم الشركة، ونختار معك رموز النشاط (SIC) التي تصف عملك الفعلي. واسم الشركة في السجل لا يعني علامة تجارية مسجّلة، فإن أردت لاحقاً حماية الاسم الذي تتاجر به، يمكننا تقديم [طلب علامة تجارية بريطانية](/uk-trademark-application) نيابة عنك."
        },
        {
          "t": "p",
          "text": "بعد ذلك تسير الخطوات بترتيب ثابت. أولاً يتحقق كل مدير وكل شخص ذي سيطرة كبيرة من هويته عبر رابط تحقق آمن نرسله إليه، ويحتاج إلى جواز السفر وإثبات عنوان حديث. ثم يُدفع مبلغ الطلب كاملاً. وبعدها فقط نُعدّ نموذج التأسيس IN01 ونقدّمه إلى Companies House. لا نقدّم أي طلب قبل اكتمال الدفع."
        },
        {
          "t": "p",
          "text": "يستغرق التحقق من الهوية عادةً نحو ساعة. وبعد اكتمال الملف الشركة عادةً تُسجّل خلال 24 ساعة حسب GOV.UK، بحسب معالجة Companies House. وتذكر GOV.UK أن التسجيل الإلكتروني يتم عادةً خلال 24 ساعة، وقد يطول إذا طلبت Companies House معلومات إضافية. هذه مدد معتادة وليست ضماناً."
        },
        {
          "t": "p",
          "text": "باقة البداية (Starter) بـ £450، وتشمل عنواناً مسجّلاً في لندن للسنة الأولى. رسم التحقق من الهوية £30 للشخص الذي يحمل جوازاً إلكترونياً بشريحة، و£120 للشخص الذي يحمل جوازاً بلا شريحة. ورسم التأسيس لدى Companies House £100."
        },
        {
          "t": "p",
          "text": "وإن احتجت أكثر من ذلك، فباقة المؤسس (Founder) بـ £650 تضيف عنوان مراسلات للمدير في لندن، ومساعدة في إعداد طلب حساب أعمال لدى WorldFirst وتقديمه. القرار لدى WorldFirst، والموافقة غير مضمونة. وباقة الأعمال (Business) بـ £850 تضيف عنواناً تجارياً كاملاً، وباقة Premium بـ £1,600 تضيف خدمة الرد على الهاتف البريطاني باسم شركتك. تجد المقارنة الكاملة في [صفحة الباقات](/packages)، وتفصيل تكلفة السنة الأولى في [صفحة التكلفة](/uk-company-formation-cost)، ومسار التسجيل خطوة بخطوة في [خطوات التسجيل لدى Companies House](/uk-company-formation)."
        },
        {
          "t": "p",
          "text": "وإن كنت تؤسس من بلد بعينه، فهذه الصفحات تتناول مستنداته وتفاصيله العملية: [من مصر](/egypt)، و[من السعودية](/saudi)، و[من الإمارات](/uae). وللاطلاع على دليل موجّه للمؤسسين العرب تحديداً، راجع [تأسيس شركة في بريطانيا للعرب غير المقيمين](/uk-ltd-for-arabs)."
        },
        {
          "t": "cta",
          "links": [
            {
              "label": "ابدأ تأسيس شركتك من £450",
              "href": "/order"
            },
            {
              "label": "اطلب عرض سعر مفصلاً على واتساب",
              "href": "https://wa.me/447418316616"
            }
          ]
        }
      ]
    },
    {
      "h2": "هل يلزم أن أكون في بريطانيا لتأسيس الشركة؟",
      "blocks": [
        {
          "t": "p",
          "text": "لا. التسجيل إلكتروني بالكامل، وتوضح Companies House أن بإمكانك الاستعانة بوكيل معتمد للتحقق من هويتك من أي دولة."
        },
        {
          "t": "p",
          "text": "ما يعطّل الأمر في الخارج غالباً هو حساب GOV.UK One Login. يُطلب منك اختيار طريقة لاستلام رموز الأمان، وخيار الرسائل النصية يحتاج إلى رقم جوال بريطاني يعمل. لذلك الأنسب لمن يعيش خارج بريطانيا هو تطبيق مصادقة على الهاتف. وإن أردت إنجاز التحقق بنفسك، فدليل [التحقق من الهوية](/verify-identity) يشرح الشاشات خطوة بخطوة."
        }
      ]
    },
    {
      "h2": "ما الذي لا تمنحك إياه الشركة البريطانية؟",
      "blocks": [
        {
          "t": "p",
          "text": "ليست تأشيرة، ولا تأتي ومعها حساب بنكي. امتلاك الشركة أو إدارتها لا يمنحك حق الإقامة أو العمل في بريطانيا، والبنوك ومنصات الدفع تُجري مراجعاتها الخاصة بعد التأسيس، والقرار في النهاية قرارها."
        },
        {
          "t": "p",
          "text": "والشركة مع ذلك كيان قانوني مستقل يوقّع العقود ويُصدر الفواتير ويملك الأصول باسمه، ولا تحتاج إلى حساب بنكي بريطاني لتسجيلها. ومن باقة المؤسس (Founder) فما فوق نساعدك بعد التأسيس في إعداد طلب حساب أعمال لدى WorldFirst وتقديمه. وتتخذ WorldFirst قرار الأهلية والموافقة، ولا يمكننا ضمان النتيجة. أما باقة البداية فلا تشمل هذه المساعدة."
        }
      ]
    },
    {
      "h2": "التحقق من الهوية والرمز الشخصي",
      "blocks": [
        {
          "t": "p",
          "text": "صار [التحقق من الهوية](/identity-verification) شرطاً قانونياً لكل من يؤسس شركة في المملكة المتحدة أو يديرها أو يملكها أو يسيطر عليها. وهذا يشمل كل مدير، وكل شخص ذي سيطرة كبيرة على الشركة (PSC)، وسنشرح من هو في القسم التالي."
        },
        {
          "t": "p",
          "text": "أمامك طريقان. الأول خدمة GOV.UK المجانية، وتتيح التحقق عبر تطبيق على الهاتف، أو بالإجابة عن أسئلة أمان، أو بزيارة مكتب بريد في بريطانيا، والخيار الأخير لا يناسب طبعاً من يعيش في الخارج. والثاني أن تطلب ذلك من مقدّم خدمات شركات معتمد (ACSP)، وهو وكيل مسجّل لدى Companies House وخاضع لرقابة مكافحة غسل الأموال في بريطانيا، وقد يتقاضى أتعاباً على هذه الخدمة."
        },
        {
          "t": "p",
          "text": "في الحالتين تحصل في النهاية على رمز شخصي من Companies House (Personal Code). هذا الرمز مرتبط بك أنت لا بالشركة، وستحتاجه عند تأسيس الشركة، وعند تعيينك مديراً في أي شركة أخرى، وفي كل مرة يُقدَّم فيها بيان التأكيد السنوي. وإذا تولى الوكيل التحقق، ترسل Companies House الرمز إلى بريدك الإلكتروني، وعادةً يصل خلال ساعات قليلة، ويظهر لاحقاً في السجل العام اسم الوكيل الذي أجرى التحقق وتاريخه."
        },
        {
          "t": "p",
          "text": "Eteform.com Ltd مزوّد خدمات مؤسسية مسجّل (ACSP)، ويخضع لإشراف HMRC في مكافحة غسل الأموال (رقم التسجيل XTML00000224050). يمكنك أن تتحقق بنفسك عبر GOV.UK ثم ترسل لنا الرمز، أو أن نتولى التحقق نحن: نرسل لك رابطاً آمناً، ونطلب جواز السفر وإثبات عنوان شخصي حديث. وقد لا تعمل خطوة الكاميرا على بعض الهواتف القديمة، وغالباً يحل استخدام هاتف أحدث المشكلة. وخطوات الطريقين مشروحة في دليل [التحقق من الهوية](/verify-identity)."
        }
      ]
    },
    {
      "h2": "من هو الشخص ذو السيطرة الكبيرة (PSC)؟",
      "blocks": [
        {
          "t": "p",
          "text": "الشخص ذو السيطرة الكبيرة هو من يملك الشركة أو يتحكم فيها، وأوضح مثال عليه من يملك أكثر من 25% من الأسهم أو حقوق التصويت. ويجب ذكر هؤلاء الأشخاص عند تسجيل الشركة، وعليهم كذلك التحقق من هويتهم."
        },
        {
          "t": "p",
          "text": "لنأخذ شريكين، أحدهما في الدوحة والآخر في المنصورة، قسّما الأسهم بنسبة 70% و30%، وكلاهما مدير. كلاهما هنا شخص ذو سيطرة كبيرة، وكلاهما يحتاج إلى رمز شخصي. ولو دخل معهما لاحقاً قريب لهما بحصة 10% دون أي دور في الإدارة، فهذه الحصة وحدها لا تجعله كذلك. أما إذا كانت الملكية عبر شركة أخرى أو صندوق ائتماني، فتنطبق إرشادات Companies House المفصلة، ومن الحكمة طلب استشارة مهنية."
        }
      ]
    },
    {
      "h2": "العنوان المسجّل للشركة",
      "blocks": [
        {
          "t": "p",
          "text": "لا يمكن تسجيل شركة بريطانية على عنوان منزلك في بلدك. تشترط GOV.UK أن يكون العنوان المسجّل عنواناً فعلياً داخل المملكة المتحدة، وفي الإقليم نفسه الذي سُجّلت فيه الشركة، فالشركة المسجّلة في إنجلترا وويلز تحتاج عنواناً في إنجلترا أو ويلز."
        },
        {
          "t": "p",
          "text": "ويجب أيضاً أن يكون العنوان \"مناسباً\" بالمعنى القانوني، أي أن البريد الذي يصل إليه سيصل فعلاً إلى علمك أو علم من يمثل الشركة، وأن المرسل يستطيع الحصول على ما يثبت التسليم. ولم يعد مسموحاً استخدام صناديق البريد (PO Box)، والشركة التي لا تملك عنواناً مسجّلاً مستوفياً للشروط معرّضة للشطب من السجل. ولأن العنوان يظهر للعامة في السجل، يفضّل كثير من المؤسسين ألا يكون عنواناً شخصياً."
        },
        {
          "t": "p",
          "text": "إذا استخدمت عنواننا المسجّل في لندن، تصل إليه مراسلات Companies House وHMRC ونرسلها إليك إلكترونياً. وهذا مهم لأن HMRC ترسل الرقم الضريبي للشركة بالبريد الورقي. أما مسح البريد الآخر أو إعادة توجيهه فخدمة منفصلة. العنوان مشمول في السنة الأولى، ومن السنة الثانية يمكنك تجديده معنا أو تعيين عنوان بريطاني آخر، فالمهم ألا تبقى الشركة دون عنوان مسجّل."
        },
        {
          "t": "p",
          "text": "وإلى جانب العنوان المسجّل، على كل مدير أن يقدّم عنواناً للمراسلات يظهر بدوره في السجل العام. فإن لم تُرد أن يظهر عنوانك الشخصي هناك، فباقة المؤسس (Founder) وما فوقها تتضمن عنوان مراسلات للمدير في لندن."
        }
      ]
    },
    {
      "h2": "الضرائب والرقم الضريبي للشركة (UTR)",
      "blocks": [
        {
          "t": "p",
          "text": "عند التسجيل الإلكتروني تُسجَّل الشركة عادةً في ضريبة الشركات تلقائياً، إلا إذا كانت ستبقى خاملة دون نشاط. بعد ذلك ترسل HMRC بالبريد رقماً ضريبياً من 10 أرقام يُسمى UTR إلى العنوان المسجّل. وحين تبدأ الشركة نشاطها الفعلي، وتعدّ GOV.UK من ذلك البيع والشراء والإعلان واستئجار عقار وتوظيف أحد، تضيف خدمة ضريبة الشركات إلى حساب الشركة الضريبي باستخدام هذا الرقم."
        },
        {
          "t": "p",
          "text": "ويجب تقديم الإقرار الضريبي للشركة حتى لو حققت خسارة أو لم تكن عليها ضريبة مستحقة."
        },
        {
          "t": "p",
          "text": "وسؤال يتكرر كثيراً: أين تدفع الشركة ضرائبها إن كان مديرها في الخليج؟ وفق إرشادات HMRC، الشركة المؤسسة في المملكة المتحدة تُعدّ مقيمة فيها ضريبياً، مع استثناءات محددة، بصرف النظر عن مكان إقامة مديريها. أما ما تأخذه أنت من الشركة كراتب أو أرباح، فتحكمه قوانين البلد الذي تعيش فيه، ولذلك ننصحك باستشارة مختص ضريبي في بلدك قبل أن تبدأ بسحب أي مبالغ."
        },
        {
          "t": "p",
          "text": "أما ضريبة القيمة المضافة (VAT) فتسجيلها منفصل لدى HMRC، وليس جزءاً من تأسيس الشركة. قد تحتاج إليه لاحقاً إذا بلغ حجم أعمالك الحد المعمول به، أو إذا طلب عميل أو منصة رقماً ضريبياً، والقرار في التسجيل لدى HMRC."
        }
      ]
    },
    {
      "h2": "الالتزامات السنوية بعد التأسيس",
      "blocks": [
        {
          "t": "p",
          "text": "هذه المواعيد تنطبق على الشركة بالقدر نفسه سواء كان مديرها في لندن أو في جدة."
        },
        {
          "t": "p",
          "text": "بيان التأكيد (Confirmation Statement) تؤكد فيه أن بيانات الشركة لدى Companies House صحيحة، ويجب تقديمه مرة على الأقل كل 12 شهراً، تُحسب للمرة الأولى من تاريخ التأسيس، مع مهلة تصل إلى 14 يوماً بعد نهاية الفترة. ورسم Companies House لتقديمه إلكترونياً £50. والمهم هنا أن الشركة لا تستطيع تقديم هذا البيان ما لم يكن جميع مديريها قد أكملوا التحقق من الهوية، فالتحقق ليس خطوة تنتهي يوم التأسيس."
        },
        {
          "t": "p",
          "text": "الحسابات السنوية الأولى تُقدَّم إلى Companies House خلال 21 شهراً من تاريخ التسجيل، ثم خلال 9 أشهر من نهاية كل سنة مالية بعد ذلك. وضريبة الشركات، إن وُجدت، تُدفع بعد 9 أشهر ويوم واحد من نهاية الفترة المحاسبية، بينما موعد الإقرار الضريبي 12 شهراً بعد نهايتها."
        },
        {
          "t": "p",
          "text": "يستطيع المديرون تكليف محاسب بكل ذلك، لكن GOV.UK واضحة في أن المسؤولية القانونية عن سجلات الشركة وحساباتها تبقى على المديرين. وتجد في صفحة [الالتزامات السنوية](/annual-compliance) كيف نساعدك في بيان التأكيد، وفي الحسابات الخاملة إذا لم تكن الشركة قد بدأت نشاطها بعد."
        }
      ]
    },
    {
      "h2": "بعد استلام شهادة التأسيس",
      "blocks": [
        {
          "t": "p",
          "text": "تصلك شهادة التأسيس ومستندات الشركة الأساسية إلكترونياً في حسابك لدينا وعلى بريدك الإلكتروني. ثم يصل خطاب الرقم الضريبي (UTR) من HMRC بالبريد إلى العنوان المسجّل، عادةً بعد نحو 15 يوماً من التأسيس. وإن كنت على باقة المؤسس أو ما فوقها، فهذا هو الوقت الذي نبدأ فيه العمل على طلب WorldFirst. وخلال السنة الأولى خطط لبيان التأكيد الأول والحسابات وما سيحدث للعنوان المسجّل بعد انتهاء سنته الأولى، ونحن نفصّل لك تكلفة أي من ذلك قبل أن تلتزم به."
        }
      ]
    },
    {
      "h2": "كيف تختار جهة لتأسيس شركة بريطانية وأنت غير مقيم؟",
      "blocks": [
        {
          "t": "p",
          "text": "لا توجد جهة واحدة هي الأفضل للجميع. ابحث عن جهة تتعامل مع ملفك بعناية، وتكون واضحة في التكاليف من البداية. وCompanies House نفسها تنصح بالاطلاع على سمعة الوكيل وخبرته قبل اختياره. وقبل أن تدفع لأي جهة، تأكد من هذه النقاط:"
        },
        {
          "t": "ol",
          "items": [
            "ابحث عن الشركة في سجل Companies House، وطابق الاسم القانوني والرقم والعنوان مع ما هو منشور على موقعها.",
            "اسأل هل الجهة وكيل معتمد يستطيع إتمام التحقق من الهوية نيابة عنك، أم ستحتاج إلى إنجازه بنفسك عبر GOV.UK.",
            "تأكد هل رسم Companies House البالغ £100 ورسوم التحقق ظاهرة كبنود منفصلة، أم مدمجة في سعر الباقة.",
            "اعرف أي عنوان مشمول، ولأي مدة، وما الذي يتجدد بعد السنة الأولى.",
            "تأكد أنك تستطيع التواصل مع شخص حقيقي باللغة التي ترتاح لها."
          ]
        }
      ]
    },
    {
      "h2": "ابدأ تأسيس شركتك البريطانية",
      "blocks": [
        {
          "t": "strong",
          "text": "أرسل لنا الاسم المقترح لشركتك، وسنتأكد من توفره قبل أن تدفع أي شيء."
        },
        {
          "t": "p",
          "text": "يأتي الدفع بعد التحقق من الهوية وقبل تقديم الطلب. وإن كان لديك أي سؤال، راسلنا على واتساب قبل الدفع."
        },
        {
          "t": "cta",
          "links": [
            {
              "label": "ابدأ تأسيس شركتك من £450",
              "href": "/order"
            },
            {
              "label": "اطلب عرض سعر مفصلاً على واتساب",
              "href": "https://wa.me/447418316616"
            }
          ]
        }
      ]
    }
  ],
  "faqTitle": "أسئلة شائعة",
  "faqs": [
    {
      "question": "هل يمكن للأجنبي فتح شركة في بريطانيا؟",
      "answer": "نعم. قواعد التأسيس لا تشترط الجنسية البريطانية ولا التأشيرة ولا الإقامة في بريطانيا. تحتاج الشركة إلى مدير واحد على الأقل لا يقل عمره عن 16 سنة، ومساهم واحد على الأقل ويجوز أن يكون هو المدير نفسه، وعنوان مسجّل داخل المملكة المتحدة، وتحقق من هوية كل مدير وكل شخص ذي سيطرة كبيرة.",
      "id": "nr-1"
    },
    {
      "question": "هل أحتاج إلى مدير مقيم في بريطانيا؟",
      "answer": "لا. يجوز أن يقيم المدير في أي بلد. ما يجب أن يكون داخل بريطانيا هو العنوان المسجّل للشركة، وكل باقات إيتيفورم تشمل عنواناً مسجّلاً في لندن للسنة الأولى.",
      "id": "nr-2"
    },
    {
      "question": "هل يمكن تأسيس شركة بريطانية أونلاين دون السفر إلى بريطانيا؟",
      "answer": "نعم. التسجيل لدى Companies House يتم إلكترونياً، وتذكر Companies House أنه يمكنك التحقق من هويتك عبر وكيل معتمد من أي بلد. إيتيفورم (Eteform.com Ltd) مزوّد خدمات مؤسسية مسجّل (ACSP)، ويخضع لإشراف HMRC في مكافحة غسل الأموال (رقم التسجيل XTML00000224050)، ولذلك نستطيع التحقق من هويتك عن بُعد وتقديم طلب التأسيس نيابة عنك.",
      "id": "nr-3"
    },
    {
      "question": "ما المستندات التي أحتاجها للبدء؟",
      "answer": "جواز سفر ساري أو هوية مقبولة لكل شخص يلزم التحقق منه، وإثبات عنوان شخصي حديث، واسم شركة بالإنجليزية متاح للتسجيل، ووصف مختصر لنشاط الشركة. أما العنوان المسجّل فمشمول في باقاتنا.",
      "id": "nr-4"
    },
    {
      "question": "هل أحتاج رقم هاتف بريطاني لتأسيس الشركة؟",
      "answer": "لا. خيار الرسائل النصية في GOV.UK One Login يحتاج إلى رقم جوال بريطاني، لكن يمكنك استخدام تطبيق مصادقة على هاتفك بدلاً منه. ويمكنك أيضاً تجاوز هذه الخطوة كلها إذا تولّينا نحن التحقق من هويتك بصفتنا مزوّد خدمات مؤسسية مسجّلاً (ACSP).",
      "id": "nr-5"
    },
    {
      "question": "كم التكلفة، وما الذي تشمله رسوم السنة الأولى؟",
      "answer": "لمؤسس واحد بجواز بشريحة على باقة البداية: الباقة بـ £450 مع عنوان مسجّل في لندن للسنة الأولى، والتحقق من الهوية بـ £30، ورسم Companies House بـ £100. ولا يشمل الإضافات الاختيارية ولا الالتزامات التي يحين موعدها لاحقاً مثل بيان التأكيد. اطلب منا على واتساب عرض سعر مفصلاً يناسب حالتك.",
      "id": "nr-6"
    },
    {
      "question": "كم يستغرق تسجيل الشركة؟",
      "answer": "يستغرق التحقق من الهوية عادةً نحو ساعة. وبعد اكتمال الملف والدفع الشركة عادةً تُسجّل خلال 24 ساعة حسب GOV.UK بحسب معالجة Companies House. وتذكر GOV.UK أن التسجيل الإلكتروني يتم عادةً خلال 24 ساعة. هذه مدد معتادة وليست ضماناً.",
      "id": "nr-7"
    },
    {
      "question": "هل يمكن تسجيل الشركة في اليوم نفسه؟",
      "answer": "يمكنك طلب ذلك. مسار التأسيس في اليوم نفسه اختياري برسم £156، ويعمل في أيام العمل لدى Companies House لملف مكتمل أُنجز فيه التحقق من الهوية قبل الموعد النهائي، وهو عادةً الساعة 3 عصراً بتوقيت المملكة المتحدة. والملف الذي يفوته هذا الموعد يُقدَّم في يوم العمل التالي، وموعد صدور الشهادة يعود إلى Companies House، فالتأسيس في اليوم نفسه غير مضمون.",
      "id": "nr-8"
    },
    {
      "question": "هل سيظهر عنواني في السجل العام للشركات؟",
      "answer": "عنوان المراسلة الخاص بك سيظهر. أسماء المديرين وعناوين المراسلة الخاصة بهم منشورة في السجل العام، ولذلك يفضّل كثير من المؤسسين ألا يضعوا عنوان سكنهم. ومن باقة المؤسس (£650) فما فوق نوفر عنوان مراسلة للمدير في لندن، أما العنوان المسجّل للشركة نفسها فتشمل كل الباقات عنواننا في لندن للسنة الأولى.",
      "id": "nr-9"
    },
    {
      "question": "هل أحتاج إلى حساب بنكي بريطاني قبل التأسيس؟",
      "answer": "لا. الحساب البنكي ليس جزءاً من التسجيل لدى Companies House. يأتي بعد التأسيس، ومن باقة المؤسس (Founder) فما فوق نساعدك في طلب حساب أعمال لدى WorldFirst. والقرار لدى WorldFirst، والموافقة غير مضمونة.",
      "id": "nr-10"
    },
    {
      "question": "متى يصلني الرقم الضريبي (UTR) للشركة؟",
      "answer": "عادةً بعد نحو 15 يوماً من التأسيس. ترسل HMRC الرقم بالبريد إلى العنوان المسجّل، وإذا كان عنواننا في لندن نمسح الخطاب ضوئياً ونرسله لك إلكترونياً. وتذكر GOV.UK أنه يمكنك طلب الرقم عبر الإنترنت إذا لم يصل بعد 15 يوم عمل من التسجيل.",
      "id": "nr-11"
    },
    {
      "question": "هل تدفع الشركة ضريبة في بريطانيا إذا كنت أعيش خارجها؟",
      "answer": "الشركة المؤسسة في المملكة المتحدة تُعدّ مقيمة فيها ضريبياً مع استثناءات محددة، فتتعامل مع ضريبة الشركات في بريطانيا. أما ضريبتك الشخصية على الراتب أو الأرباح فتتبع قوانين بلد إقامتك، فاستشر مختصاً محلياً.",
      "id": "nr-12"
    },
    {
      "question": "هل تمنحني الشركة البريطانية إقامة أو تأشيرة؟",
      "answer": "لا. تأسيس الشركة تسجيل في سجل الشركات، وليس طلب هجرة أو إقامة.",
      "id": "nr-13"
    },
    {
      "question": "كيف أتأكد أن شركة التأسيس موثوقة؟",
      "answer": "ابحث عنها في سجل Companies House، وتأكد أن اسمها القانوني ورقمها وعنوانها تطابق ما على موقعها، ثم تحقق هل هي وكيل معتمد (ACSP). إيتيفورم شركة بريطانية رقمها 09613257، مسجّلة منذ عام 2015. إيتيفورم (Eteform.com Ltd) مزوّد خدمات مؤسسية مسجّل (ACSP)، ويخضع لإشراف HMRC في مكافحة غسل الأموال (رقم التسجيل XTML00000224050).",
      "id": "nr-14"
    }
  ],
  "breadcrumb": {
    "home": "الرئيسية",
    "formation": "تسجيل Ltd",
    "self": "لغير المقيمين"
  }
};
