'use strict';
/* waleed.in — single approved content source for the public site.
   Positioning: Waleed as expert and venture builder. Capabilities are
   shown working; the visitor is invited to collaborate or partner.
   No portrait, no employment framing, no employer names on public pages. */

const profile = {
  name: { en: 'Waleed Al Harbi', ar: 'وليد الحربي' },
  city: { en: 'Riyadh, Saudi Arabia', ar: 'الرياض، السعودية' },
  email: 'w@waleed.in',
  phone: '+966570009449', // vCard only; never rendered as page text
  positioning: {
    en: 'Expert and venture builder. I build platforms where trust, money and regulation meet — from Riyadh to the world.',
    ar: 'خبير وباني مشاريع. أبني منصات تلتقي فيها الثقة والمال والتنظيم — من الرياض إلى العالم.'
  },
  description: {
    en: 'Waleed Al Harbi is an expert and venture builder in Riyadh, Saudi Arabia. He builds platforms where trust, money and regulation meet: verification and compliance (KYC/KYB, commercial registration and IBAN ownership checks, AML screening), FinTech and open banking with payment infrastructure and blockchain settlement, regulated-sector platforms across InsurTech, PropTech, logistics and automotive, and agentic AI operations run through MCP. Open to ventures, market entry, product collaboration and partnerships.',
    ar: 'وليد الحربي خبير وباني مشاريع في الرياض، السعودية. يبني منصات تلتقي فيها الثقة والمال والتنظيم: التحقق والامتثال (اعرف عميلك واعرف منشأتك، التحقق من السجل التجاري وملكية الآيبان، وفحص مكافحة غسل الأموال)، والتقنية المالية والمصرفية المفتوحة مع بنية مدفوعات وتسوية بالبلوك تشين، ومنصات القطاعات المنظمة في التأمين والعقار واللوجستك والسيارات، وعمليات ذكاء اصطناعي وكلائية تعمل عبر MCP. مفتوح للمشاريع المشتركة ودخول الأسواق والتعاون على المنتجات والشراكات.'
  }
};

const capabilities = [
  {
    id: 'trust',
    name: { en: 'Trust & Compliance', ar: 'الثقة والامتثال' },
    tagline: { en: 'Know who you are dealing with — before money moves.', ar: 'اعرف مع من تتعامل — قبل أن يتحرك المال.' },
    answer: {
      en: 'Waleed Al Harbi builds verification and compliance infrastructure through NX Trust: KYC and KYB checks, commercial-registration and IBAN/bank-account ownership verification against official sources, and AML, sanctions and PEP screening — wrapped in digital governance and data-protection practice, so a platform can onboard people and companies with evidence, not assumptions.',
      ar: 'يبني وليد الحربي بنية التحقق والامتثال عبر NX Trust: فحوص اعرف عميلك واعرف منشأتك، والتحقق من السجل التجاري وملكية الآيبان والحساب البنكي مقابل المصادر الرسمية، وفحص مكافحة غسل الأموال والعقوبات والأشخاص ذوي المخاطر — ضمن حوكمة رقمية وممارسات حماية بيانات، لتنضم الأفراد والشركات إلى المنصة بالأدلة لا بالافتراضات.'
    },
    points: [
      { en: 'KYC identity verification for individuals, with consent and audit trail', ar: 'التحقق من هوية الأفراد بموافقة وسجل تدقيق كامل' },
      { en: 'KYB verification for companies: commercial registration status and ownership', ar: 'التحقق من المنشآت: حالة السجل التجاري والملكية' },
      { en: 'IBAN and bank-account ownership checks against official sources', ar: 'التحقق من ملكية الآيبان والحساب البنكي مقابل المصادر الرسمية' },
      { en: 'AML, sanctions and PEP screening inside the onboarding journey', ar: 'فحص مكافحة غسل الأموال والعقوبات وذوي المخاطر داخل رحلة الانضمام' },
      { en: 'Digital governance, data protection and privacy by design', ar: 'حوكمة رقمية وحماية بيانات وخصوصية منذ التصميم' }
    ],
    proofProject: 'nx-trust',
    faq: [
      { q: { en: 'What does NX Trust actually verify?', ar: 'ما الذي يتحقق منه NX Trust فعليًا؟' },
        a: { en: 'Identity (KYC), company registration and ownership (KYB), IBAN and bank-account ownership against official sources, and AML, sanctions and PEP screening — returned as one decision your product can act on.',
             ar: 'الهوية، وسجل الشركة وملكيتها، وملكية الآيبان والحساب البنكي مقابل المصادر الرسمية، وفحص مكافحة غسل الأموال والعقوبات وذوي المخاطر — وتعود النتيجة قرارًا واحدًا يبني عليه منتجك.' } },
      { q: { en: 'Can this sit inside an existing product?', ar: 'هل يمكن دمجه داخل منتج قائم؟' },
        a: { en: 'Yes. Verification is designed as infrastructure: an API-shaped check inside your onboarding or payment journey, with governance and privacy handled as part of the design, not bolted on after launch.',
             ar: 'نعم. التحقق مصمم كبنية تحتية: فحص بواجهة برمجية داخل رحلة الانضمام أو الدفع، مع الحوكمة والخصوصية جزءًا من التصميم لا إضافة بعد الإطلاق.' } }
    ]
  },
  {
    id: 'money',
    name: { en: 'Money Movement', ar: 'حركة المال' },
    tagline: { en: 'Payments that split, hold, capture and settle — safely.', ar: 'مدفوعات تتقسم وتُحجز وتُحصّل وتُسوّى — بأمان.' },
    answer: {
      en: 'Waleed Al Harbi designs FinTech and open-banking products and the payment infrastructure beneath them: split payments between parties, holds and captures, escrow for high-trust transactions, and blockchain with encryption as a settlement and trust layer — so marketplaces and platforms move money with the same confidence they move information.',
      ar: 'يصمم وليد الحربي منتجات التقنية المالية والمصرفية المفتوحة وبنية المدفوعات تحتها: تقسيم المدفوعات بين الأطراف، والحجز والتحصيل، والضمان للمعاملات عالية الثقة، والبلوك تشين مع التشفير كطبقة تسوية وثقة — لتنقل المنصات والأسواق المال بالثقة نفسها التي تنقل بها المعلومات.'
    },
    points: [
      { en: 'FinTech products built on open-banking rails', ar: 'منتجات تقنية مالية مبنية على المصرفية المفتوحة' },
      { en: 'Split payments across sellers, platforms and partners', ar: 'تقسيم المدفوعات بين البائعين والمنصات والشركاء' },
      { en: 'Hold, capture and release flows for staged transactions', ar: 'تدفقات حجز وتحصيل وإفراج للمعاملات المرحلية' },
      { en: 'Escrow design for marketplaces and high-value deals', ar: 'تصميم الضمان للأسواق والصفقات عالية القيمة' },
      { en: 'Blockchain and encryption as settlement and trust layer', ar: 'البلوك تشين والتشفير كطبقة تسوية وثقة' }
    ],
    proofProject: 'nx',
    faq: [
      { q: { en: 'Why escrow and holds instead of a simple checkout?', ar: 'لماذا الضمان والحجز بدل دفع مباشر بسيط؟' },
        a: { en: 'Because the valuable transactions — a car, a property contract, a freight load — are rarely instant. Holding funds until the agreed condition is met turns strangers into counterparties.',
             ar: 'لأن المعاملات القيّمة — سيارة أو عقد عقاري أو شحنة — نادرًا ما تكون فورية. حجز المال حتى يتحقق الشرط المتفق عليه يحوّل الغرباء إلى أطراف موثوقة.' } },
      { q: { en: 'Where does blockchain genuinely help?', ar: 'أين يفيد البلوك تشين فعلًا؟' },
        a: { en: 'Where several parties need one shared, tamper-evident record of settlement — not as decoration. Paired with encryption, it becomes a trust layer under the payment flow.',
             ar: 'حيث تحتاج أطراف متعددة سجل تسوية واحدًا مشتركًا يقاوم العبث — لا كزخرفة. ومع التشفير يصبح طبقة ثقة تحت تدفق الدفع.' } }
    ]
  },
  {
    id: 'platforms',
    name: { en: 'Regulated-Sector Platforms', ar: 'منصات القطاعات المنظمة' },
    tagline: { en: 'Insurance, property, logistics, cars — rules included.', ar: 'تأمين وعقار ولوجستك وسيارات — والقواعد ضمن التصميم.' },
    answer: {
      en: 'Waleed Al Harbi builds platforms for regulated sectors where the rulebook is part of the product: InsurTech with policies issued inside other journeys, PropTech with REGA-aligned listings and Ejar property contracts, logistics with live shipment tracking, and automotive journeys where escrow, insurance and ownership transfer complete in one flow.',
      ar: 'يبني وليد الحربي منصات للقطاعات المنظمة حيث كتاب القواعد جزء من المنتج: تقنية تأمين تصدر الوثائق داخل رحلات أخرى، وتقنية عقارية بإعلانات متوافقة مع الهيئة العامة للعقار وعقود إيجار، ولوجستك بتتبع حي للشحنات، ورحلات سيارات يكتمل فيها الضمان والتأمين ونقل الملكية في تدفق واحد.'
    },
    points: [
      { en: 'InsurTech: cover quoted and issued inside the customer journey', ar: 'تقنية التأمين: تسعير وإصدار التغطية داخل رحلة العميل' },
      { en: 'PropTech: REGA-aligned listings and Ejar contract flow', ar: 'التقنية العقارية: إعلانات متوافقة مع الهيئة العامة للعقار وعقود إيجار' },
      { en: 'Logistics: shipment tracking, assets and freight matching', ar: 'اللوجستك: تتبع الشحنات والأصول ومطابقة الحمولات' },
      { en: 'Automotive: escrow, insurance and ownership transfer in one journey', ar: 'السيارات: الضمان والتأمين ونقل الملكية في رحلة واحدة' },
      { en: 'Compliance and audit trails designed in from day one', ar: 'الامتثال وسجلات التدقيق مصممة منذ اليوم الأول' }
    ],
    proofProject: 'ibp',
    faq: [
      { q: { en: 'What makes a regulated-sector platform different?', ar: 'ما الذي يميز منصة القطاع المنظم؟' },
        a: { en: 'Every step must satisfy a regulator, an auditor and a customer at the same time. The platforms here treat that as the design brief — the compliant path is the easy path.',
             ar: 'كل خطوة يجب أن ترضي المنظّم والمدقق والعميل في الوقت نفسه. المنصات هنا تعامل ذلك كأساس التصميم — فالمسار الممتثل هو المسار السهل.' } },
      { q: { en: 'Which sectors has this been proven in?', ar: 'في أي قطاعات ثبت هذا؟' },
        a: { en: 'Insurance brokerage and embedded cover, real-estate brokerage with REGA and Ejar, logistics assets and freight, and automotive purchase journeys with escrow and ownership transfer.',
             ar: 'وساطة التأمين والتغطية المدمجة، والوساطة العقارية مع الهيئة العامة للعقار وإيجار، وأصول اللوجستك والشحن، ورحلات شراء السيارات بالضمان ونقل الملكية.' } }
    ]
  },
  {
    id: 'agentic',
    name: { en: 'Agentic AI Operations', ar: 'عمليات الذكاء الوكلائي' },
    tagline: { en: 'Agents that run the operation — under governance.', ar: 'وكلاء يديرون التشغيل — تحت حوكمة.' },
    answer: {
      en: 'Waleed Al Harbi builds agent-run operations: AI agents that answer requests, run bookings and payments, and automate content and social publishing — connected through MCP so tools and platforms speak one language. This site is itself proof: readable by people, answerable by an agent, and published through the same automated pipeline.',
      ar: 'يبني وليد الحربي عمليات يديرها الوكلاء: وكلاء ذكاء اصطناعي يردون على الطلبات ويديرون الحجوزات والمدفوعات ويؤتمتون نشر المحتوى والتواصل الاجتماعي — متصلين عبر MCP لتتكلم الأدوات والمنصات لغة واحدة. وهذا الموقع نفسه دليل: يقرأه الإنسان، ويجيب عنه وكيل، ويُنشر عبر خط الأتمتة نفسه.'
    },
    points: [
      { en: 'Agent-run operations: requests, bookings, payments, follow-up', ar: 'عمليات بالوكلاء: طلبات وحجوزات ومدفوعات ومتابعة' },
      { en: 'Content and social automation with an approval gate', ar: 'أتمتة المحتوى والتواصل الاجتماعي مع بوابة اعتماد' },
      { en: 'MCP connectors so agents can use real tools safely', ar: 'موصلات MCP ليستخدم الوكلاء أدوات حقيقية بأمان' },
      { en: 'Governance: every automated step auditable and reversible', ar: 'حوكمة: كل خطوة مؤتمتة قابلة للتدقيق والتراجع' },
      { en: 'This site as proof — human pages, agent answers, llms.txt', ar: 'هذا الموقع دليلًا — صفحات للإنسان وإجابات للوكيل وملف llms.txt' }
    ],
    proofProject: 'business-hub',
    faq: [
      { q: { en: 'Do agents act without human approval?', ar: 'هل يتصرف الوكلاء دون اعتماد بشري؟' },
        a: { en: 'Agents prepare, draft and execute inside approved rules. Anything binding — a commitment, a payment, a public claim — passes a human gate first. That is the operating model, not an afterthought.',
             ar: 'الوكلاء يجهزون ويصيغون وينفذون داخل قواعد معتمدة. وأي شيء ملزم — التزام أو دفع أو ادعاء علني — يمر ببوابة بشرية أولًا. هذا نموذج التشغيل، لا إضافة لاحقة.' } },
      { q: { en: 'What is MCP doing here?', ar: 'ما دور MCP هنا؟' },
        a: { en: 'MCP is the connector standard that lets an AI agent use real tools — read a profile, check fit, submit a request — through a defined, permissioned interface instead of scraping pages.',
             ar: 'MCP هو معيار الموصلات الذي يتيح لوكيل الذكاء استخدام أدوات حقيقية — قراءة ملف، فحص ملاءمة، إرسال طلب — عبر واجهة محددة ومأذونة بدل كشط الصفحات.' } }
    ]
  }
];

const projects = [
  { id: 'nx', engine: 'agentic', primary: true, url: 'https://nx.sa',
    name: { en: 'NX', ar: 'NX' },
    tagline: { en: 'The platform company behind the work', ar: 'شركة المنصات خلف هذا العمل' },
    body: { en: 'NX builds and runs smart operational platforms for establishments — requests, bookings, payments, verification, content and social — as one system, with agents doing the repetitive work under governance.',
            ar: 'تبني NX وتشغّل منصات تشغيل ذكية للمنشآت — طلبات وحجوزات ومدفوعات وتحقق ومحتوى وتواصل — كنظام واحد، يتولى فيه الوكلاء العمل المتكرر تحت حوكمة.' },
    status: { en: 'Live platform', ar: 'منصة حية' } },
  { id: 'orbit', engine: 'agentic', primary: true, url: 'https://orbit.nx.sa',
    name: { en: 'Orbit', ar: 'Orbit' },
    tagline: { en: 'Any activity, one operating orbit', ar: 'أي نشاط، في مدار تشغيل واحد' },
    body: { en: 'Orbit gives any activity — products, subscriptions, bookings, a client account — its own storefront and operating panel, with content and social built in and every client seeing only their own world.',
            ar: 'يمنح Orbit أي نشاط — منتجات أو اشتراكات أو حجوزات أو حساب عميل — واجهته ولوحة تشغيله الخاصة، مع المحتوى والتواصل مدمجين، وكل عميل يرى عالمه فقط.' },
    status: { en: 'Live platform', ar: 'منصة حية' } },
  { id: 'business-hub', engine: 'agentic', primary: true,
    name: { en: 'Business Hub', ar: 'Business Hub' },
    tagline: { en: 'Operations that run around the clock', ar: 'تشغيل يعمل على مدار الساعة' },
    body: { en: 'Business Hub automates an establishment end to end: a smart website first, then requests, bookings, payments, blog and social publishing running automatically, around the clock, to the owner’s settings.',
            ar: 'يؤتمت Business Hub المنشأة من الطرف إلى الطرف: موقع ذكي أولًا، ثم طلبات وحجوزات ومدفوعات ونشر مدونة وتواصل يعمل تلقائيًا على مدار الساعة وفق إعدادات المالك.' },
    status: { en: 'Live platform', ar: 'منصة حية' } },
  { id: 'nx-trust', engine: 'trust', primary: true,
    name: { en: 'NX Trust', ar: 'NX Trust' },
    tagline: { en: 'Verification and compliance infrastructure', ar: 'بنية التحقق والامتثال' },
    body: { en: 'NX Trust verifies people and companies before money moves: KYC and KYB, commercial-registration and IBAN ownership checks against official sources, and AML, sanctions and PEP screening as one decision.',
            ar: 'يتحقق NX Trust من الأفراد والشركات قبل أن يتحرك المال: اعرف عميلك واعرف منشأتك، والتحقق من السجل التجاري وملكية الآيبان مقابل المصادر الرسمية، وفحص مكافحة غسل الأموال والعقوبات وذوي المخاطر في قرار واحد.' },
    status: { en: 'Live capability', ar: 'قدرة حية' } },
  { id: 'ibp', engine: 'platforms', primary: false,
    name: { en: 'IBP', ar: 'IBP' },
    tagline: { en: 'Insurance brokerage platform', ar: 'منصة وساطة تأمين' },
    body: { en: 'Quoting, issuance and servicing for brokers and partners in one governed workflow — including cover issued inside other people’s journeys, where the customer already is.',
            ar: 'تسعير وإصدار وخدمة للوسطاء والشركاء في سير عمل واحد محكوم — بما فيه تغطية تصدر داخل رحلات أخرى، حيث يوجد العميل أصلًا.' },
    status: { en: 'Capability proof', ar: 'دليل قدرة' } },
  { id: 'nx-lam', engine: 'platforms', primary: false,
    name: { en: 'NX-LAM', ar: 'NX-LAM' },
    tagline: { en: 'Logistics asset platform', ar: 'منصة أصول لوجستية' },
    body: { en: 'Tracking and inventory for fleets and warehouses that cannot afford blind spots — vehicles, stock and cold chain visible in one operating picture.',
            ar: 'تتبع ومخزون للأساطيل والمستودعات التي لا تحتمل النقاط العمياء — مركبات ومخزون وسلسلة تبريد في صورة تشغيل واحدة.' },
    status: { en: 'Capability proof', ar: 'دليل قدرة' } },
  { id: 'naqla', engine: 'platforms', primary: false,
    name: { en: 'Naqla', ar: 'نقلة' },
    tagline: { en: 'Freight marketplace', ar: 'سوق شحن' },
    body: { en: 'Matching loads to capacity — pricing, assignment and delivery tracking in one journey, so a shipment is a tracked commitment, not a phone call.',
            ar: 'مطابقة الحمولات مع السعة — تسعير وإسناد وتتبع تسليم في رحلة واحدة، لتكون الشحنة التزامًا متتبعًا لا مكالمة هاتفية.' },
    status: { en: 'Capability proof', ar: 'دليل قدرة' } },
  { id: 'real-estate-brokerage', engine: 'platforms', primary: false,
    name: { en: 'Real Estate Brokerage', ar: 'الوساطة العقارية' },
    tagline: { en: 'REGA and Ejar by design', ar: 'الهيئة العامة للعقار وإيجار منذ التصميم' },
    body: { en: 'A brokerage platform integrated with REGA and Ejar — listings and property contracts that respect the regulator by design, not by manual checking after the fact.',
            ar: 'منصة وساطة متكاملة مع الهيئة العامة للعقار وإيجار — إعلانات وعقود عقارية تحترم المنظّم منذ التصميم، لا بفحص يدوي بعد وقوع الأمر.' },
    status: { en: 'Capability proof', ar: 'دليل قدرة' } }
];

const doors = [
  { id: 'venture',
    name: { en: 'Build a venture with me', ar: 'ابنِ مشروعًا معي' },
    headline: { en: 'A new platform, built together from day one.', ar: 'منصة جديدة، تُبنى معًا منذ اليوم الأول.' },
    body: { en: 'You bring the market, the licence or the distribution; I bring the platform, the compliance design and the operating system. Ventures in trust, money movement and regulated sectors are where this compounds fastest.',
            ar: 'أنت تأتي بالسوق أو الترخيص أو التوزيع، وأنا آتي بالمنصة وتصميم الامتثال ونظام التشغيل. المشاريع في الثقة وحركة المال والقطاعات المنظمة هي حيث يتضاعف هذا أسرع.' },
    cta: { en: 'Propose a venture', ar: 'اقترح مشروعًا' } },
  { id: 'market-entry',
    name: { en: 'Enter the Saudi–Gulf market', ar: 'ادخل سوق السعودية والخليج' },
    headline: { en: 'Land in the Gulf with the rules already handled.', ar: 'ادخل الخليج والقواعد محسومة سلفًا.' },
    body: { en: 'Verification, payments, sector regulation and local operating reality — the parts that stall foreign platforms here are the parts I build every day. Enter with a partner who has shipped inside this rulebook.',
            ar: 'التحقق والمدفوعات وتنظيم القطاعات وواقع التشغيل المحلي — الأجزاء التي تعثّر المنصات القادمة من الخارج هي ما أبنيه كل يوم. ادخل مع شريك أطلق منتجات داخل كتاب القواعد هذا.' },
    cta: { en: 'Plan market entry', ar: 'خطط لدخول السوق' } },
  { id: 'transform',
    name: { en: 'Transform operations into a platform', ar: 'حوّل التشغيل إلى منصة' },
    headline: { en: 'Your operation, rebuilt as a system that scales.', ar: 'تشغيلك، يُعاد بناؤه كنظام يتوسع.' },
    body: { en: 'Requests, bookings, payments, verification, content — the manual work your team repeats daily becomes a governed platform with agents carrying the load and people making the decisions.',
            ar: 'طلبات وحجوزات ومدفوعات وتحقق ومحتوى — العمل اليدوي الذي يكرره فريقك يوميًا يصبح منصة محكومة يحمل فيها الوكلاء العبء ويتخذ فيها البشر القرارات.' },
    cta: { en: 'Start the transformation', ar: 'ابدأ التحول' } },
  { id: 'collaboration',
    name: { en: 'Product collaboration & advisory', ar: 'تعاون على منتج واستشارة' },
    headline: { en: 'Focused expertise, applied to your product.', ar: 'خبرة مركزة، تطبق على منتجك.' },
    body: { en: 'A defined problem — a verification flow, a payment design, an agent operation, a regulated launch — worked on together with clear scope and a shipped result, not a report that gathers dust.',
            ar: 'مشكلة محددة — تدفق تحقق، تصميم مدفوعات، تشغيل بالوكلاء، إطلاق منظم — نعمل عليها معًا بنطاق واضح ونتيجة مطلقة، لا تقرير يجمع الغبار.' },
    cta: { en: 'Discuss a collaboration', ar: 'ناقش تعاونًا' } },
  { id: 'media',
    name: { en: 'Media & speaking', ar: 'إعلام وتحدث' },
    headline: { en: 'A voice from inside the market.', ar: 'صوت من داخل السوق.' },
    body: { en: 'Speaking and media on trust infrastructure, money movement, regulated-sector platforms and agentic operations — grounded in shipped work from Riyadh, for audiences building what comes next.',
            ar: 'تحدث وإعلام عن بنية الثقة وحركة المال ومنصات القطاعات المنظمة والتشغيل الوكلائي — مستند إلى عمل مطلق من الرياض، لجمهور يبني ما هو قادم.' },
    cta: { en: 'Invite Waleed', ar: 'ادعُ وليد' } }
];

const nowItems = {
  en: [
    'Building NX Trust verification into partner journeys',
    'Shipping agent-run operations for establishments on Orbit and Business Hub',
    'Writing on trust, money movement and regulated platforms',
    'Open to ventures and market-entry partnerships in the Saudi–Gulf market'
  ],
  ar: [
    'دمج تحقق NX Trust في رحلات الشركاء',
    'إطلاق تشغيل بالوكلاء للمنشآت على Orbit وBusiness Hub',
    'الكتابة عن الثقة وحركة المال والمنصات المنظمة',
    'مفتوح لمشاريع وشراكات دخول سوق السعودية والخليج'
  ]
};

const homeFaq = [
  { q: { en: 'Who is Waleed Al Harbi?', ar: 'من هو وليد الحربي؟' },
    a: { en: 'An expert and venture builder in Riyadh who builds platforms where trust, money and regulation meet — verification and compliance, FinTech and open banking, regulated-sector platforms, and agentic AI operations. NX, Orbit, Business Hub and NX Trust are his live projects.',
         ar: 'خبير وباني مشاريع في الرياض يبني منصات تلتقي فيها الثقة والمال والتنظيم — التحقق والامتثال، والتقنية المالية والمصرفية المفتوحة، ومنصات القطاعات المنظمة، وعمليات الذكاء الوكلائي. وNX وOrbit وBusiness Hub وNX Trust مشاريعه الحية.' } },
  { q: { en: 'What kinds of partnerships is he open to?', ar: 'ما أنواع الشراكات المفتوح لها؟' },
    a: { en: 'Building a venture together, entering the Saudi–Gulf market, transforming an operation into a platform, product collaboration and advisory, and media or speaking. The partner page lets you check fit before you write.',
         ar: 'بناء مشروع معًا، ودخول سوق السعودية والخليج، وتحويل تشغيل إلى منصة، والتعاون على منتج والاستشارة، والإعلام والتحدث. وصفحة الشراكة تتيح فحص الملاءمة قبل أن تكتب.' } },
  { q: { en: 'How do I start a conversation?', ar: 'كيف أبدأ محادثة؟' },
    a: { en: 'Use the classified contact form so your request lands with its intent attached, save the QR contact card to your phone, or write to w@waleed.in. His agent on this site can also answer first questions from approved knowledge.',
         ar: 'استخدم نموذج التواصل المصنف ليصل طلبك مع نيته، أو احفظ بطاقة التواصل برمز QR في هاتفك، أو اكتب إلى w@waleed.in. ووكيله في هذا الموقع يجيب أيضًا عن الأسئلة الأولى من معرفة معتمدة.' } }
];

const focusCopy = {
  partnership: {
    status: { en: 'Open to the right partnership', ar: 'مفتوح للشراكة الصحيحة' },
    headline: { en: 'Ventures, market entry and collaborations — selectively open.', ar: 'مشاريع ودخول أسواق وتعاون — مفتوح بانتقائية.' }
  },
  building: {
    status: { en: 'Currently building — NX, Orbit, NX Trust', ar: 'يبني حاليًا — NX وOrbit وNX Trust' },
    headline: { en: 'Platforms in motion, from Riyadh to the world.', ar: 'منصات تتحرك، من الرياض إلى العالم.' }
  },
  visibility: {
    status: { en: 'Writing and speaking on trust, money and agents', ar: 'يكتب ويتحدث عن الثقة والمال والوكلاء' },
    headline: { en: 'Expert voice on regulated platforms and agentic operations.', ar: 'صوت خبير في المنصات المنظمة والتشغيل الوكلائي.' }
  }
};

module.exports = { profile, capabilities, projects, doors, nowItems, homeFaq, focusCopy };
