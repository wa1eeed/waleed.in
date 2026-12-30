'use strict';
/* waleed.in: single approved content source for the public site.
   Positioning: Waleed as expert and venture builder. Show the work
   running, then invite the visitor to collaborate or partner.
   No portrait, no employment framing, no employer names on public pages. */

const profile = {
  name: { en: 'Waleed Al Harbi', ar: 'وليد الحربي' },
  city: { en: 'Riyadh, Saudi Arabia', ar: 'الرياض، السعودية' },
  email: 'w@waleed.in',
  phone: '+966570009449', // vCard only; never rendered as page text
  positioning: {
    en: 'Expert and venture builder in Riyadh. Turning complex operations into systems that run themselves.',
    ar: 'خبير وباني مشاريع في الرياض. أحوّل العمليات المعقدة إلى أنظمة تعمل بنفسها.'
  },
  description: {
    en: 'Waleed Al Harbi is an expert and venture builder based in Riyadh, Saudi Arabia. His work covers identity and company checks (KYC/KYB), commercial registration and IBAN ownership checks, and AML screening through NX Trust. He also builds open-banking and payment products, platforms for insurance, property, logistics and cars, and AI agents that handle daily operations through MCP. He considers a small number of opportunities at a time: joint ventures, Gulf market entry, operational transformation, product collaboration and senior leadership mandates, introduced to him through waleed.in.',
    ar: 'وليد الحربي خبير وباني مشاريع مقيم في الرياض، السعودية. عمله يشمل التحقق من الهوية والشركات (KYC/KYB)، والتحقق من السجل التجاري وملكية الآيبان، وفحص غسل الأموال من خلال NX Trust. ويبني أيضا منتجات مصرفية مفتوحة ومدفوعات، ومنصات للتأمين والعقار واللوجستك والسيارات، ووكلاء ذكاء اصطناعي يديرون التشغيل اليومي عبر MCP. ويدرس عددًا محدودًا من الفرص في كل مرة: مشاريع مشتركة، ودخول أسواق الخليج، وتحول تشغيلي، وتعاون على منتجات، ومهام قيادية عليا، تعرّف به عبر waleed.in.'
  }
};

const capabilities = [
  {
    id: 'trust',
    name: { en: 'Trust & Compliance', ar: 'الثقة والامتثال' },
    tagline: { en: 'Check who someone is before you pay them.', ar: 'تحقق من الطرف الذي تتعامل معه قبل تحويل أي مبلغ.' },
    answer: {
      en: 'Waleed Al Harbi builds verification and compliance tools through NX Trust. A check can confirm a person’s identity (KYC), a company’s registration and owners (KYB), and whether an IBAN really belongs to the name on the account, using official sources. It also screens for AML, sanctions and PEP risk. The result comes back as a clear decision, with a record of what was checked and when.',
      ar: 'يبني وليد الحربي أدوات التحقق والامتثال من خلال NX Trust. الفحص يثبت هوية الشخص (KYC)، وسجل الشركة وملاكها (KYB)، وهل الآيبان يعود فعلا لصاحب الحساب، بالاعتماد على مصادر رسمية. ويشمل فحص مخاطر غسل الأموال والعقوبات والأشخاص ذوي المناصب الحساسة (PEP). النتيجة تصل كقرار واضح، مع سجل بما تم فحصه ومتى.'
    },
    points: [
      { en: 'Identity check (KYC) for a person, done with their consent and kept in an audit log', ar: 'فحص هوية الشخص (KYC) بموافقته، مع حفظ النتيجة في سجل تدقيق' },
      { en: 'For a company, KYB shows whether its commercial registration is active and who owns it', ar: 'للشركات، يبين فحص KYB هل السجل التجاري ساري ومن هم الملاك' },
      { en: 'IBAN check: does this account belong to the name you were given?', ar: 'فحص الآيبان: هل هذا الحساب يعود للاسم الذي وصلك؟' },
      { en: 'Screening for AML, sanctions and PEP risk runs during sign-up, while the customer is still there', ar: 'فحص غسل الأموال والعقوبات وذوي المناصب الحساسة يتم وقت التسجيل، والعميل ما زال موجود' },
      { en: 'Data protection is part of the setup. You collect only what the check needs.', ar: 'حماية البيانات جزء من الإعداد من البداية. تجمع فقط ما يحتاجه الفحص.' }
    ],
    proofProject: 'nx-trust',
    faq: [
      { q: { en: 'What does NX Trust actually verify?', ar: 'ما الذي يتحقق منه NX Trust بالضبط؟' },
        a: { en: 'It checks identity (KYC), company registration and ownership (KYB), and IBAN ownership against official sources. It also screens names for AML, sanctions and PEP risk. You get one decision back that your product can use right away.',
             ar: 'يتحقق من الهوية (KYC)، ومن سجل الشركة وملكيتها (KYB)، ومن ملكية الآيبان مقابل مصادر رسمية. ويفحص الأسماء من ناحية غسل الأموال والعقوبات وذوي المناصب الحساسة. وتصلك نتيجة واحدة يقدر منتجك يبني عليها مباشرة.' } },
      { q: { en: 'Can this sit inside an existing product?', ar: 'هل يمكن دمجه داخل منتج قائم؟' },
        a: { en: 'Yes. It fits into sign-up or checkout as an API call. Privacy and record-keeping are handled inside the flow itself, so you do not have to add them later.',
             ar: 'نعم. يدخل في التسجيل أو الدفع كطلب برمجي (API). الخصوصية وحفظ السجلات تتم داخل نفس الخطوات، فلا تحتاج تضيفها لاحقا.' } }
    ]
  },
  {
    id: 'money',
    name: { en: 'Money Movement', ar: 'حركة المال' },
    tagline: { en: 'Split a payment. Hold it. Release it when the deal is done.', ar: 'قسم الدفعة، أو احجزها، وحررها عند إتمام الصفقة.' },
    answer: {
      en: 'Waleed Al Harbi designs FinTech and open-banking products, and the payment flows under them. A marketplace can split one payment between a seller, the platform and a partner. Funds can sit in escrow until a car changes hands, or be held and captured in stages as work is delivered. Where several parties need the same settlement record, blockchain and encryption can provide it.',
      ar: 'يصمم وليد الحربي منتجات تقنية مالية ومصرفية مفتوحة، وتدفقات الدفع التي تعمل تحتها. السوق الإلكتروني يقدر يقسم دفعة واحدة بين البائع والمنصة وشريك آخر. والمال يمكن يبقى في حساب ضمان حتى تنتقل ملكية السيارة، أو ينحجز ويتحصل على مراحل مع تسليم العمل. وإذا احتاجت أطراف عدة نفس سجل التسوية، فالبلوك تشين والتشفير يوفران ذلك.'
    },
    points: [
      { en: 'Open-banking products that read account data with the customer’s permission', ar: 'منتجات مصرفية مفتوحة تقرأ بيانات الحساب بإذن العميل' },
      { en: 'One payment, split between seller, platform and partner at checkout', ar: 'دفعة واحدة تتقسم بين البائع والمنصة والشريك وقت الدفع' },
      { en: 'Hold the money first, capture it when the agreed step is finished', ar: 'احجز المال أول، وحصله عند انتهاء الخطوة المتفق عليها' },
      { en: 'Escrow for deals where buyer and seller do not know each other yet', ar: 'حساب ضمان للصفقات التي لا يعرف فيها البائع والمشتري بعضهم بعد' },
      { en: 'Blockchain records where everyone needs to see the same settlement history, with encryption on the sensitive parts', ar: 'سجلات بلوك تشين عندما يحتاج الجميع رؤية نفس تاريخ التسوية، مع تشفير الأجزاء الحساسة' }
    ],
    proofProject: 'nx',
    faq: [
      { q: { en: 'Why escrow and holds instead of a simple checkout?', ar: 'لماذا الضمان والحجز بدل دفع مباشر بسيط؟' },
        a: { en: 'A car sale takes days. So does a property contract or a freight delivery. If the money sits in escrow until transfer or delivery is confirmed, both sides can proceed without knowing each other first.',
             ar: 'بيع السيارة يأخذ أيام. والعقد العقاري وتسليم الشحنة كذلك. إذا بقي المال في حساب ضمان حتى يتأكد نقل الملكية أو التسليم، يقدر الطرفان يكملان دون أن يعرف أحدهما الآخر من قبل.' } },
      { q: { en: 'Where does blockchain genuinely help?', ar: 'أين يفيد البلوك تشين فعلا؟' },
        a: { en: 'When three or four parties settle with each other and keep arguing about whose record is right. A shared record that is hard to tamper with settles that argument. For a simple card payment, you do not need it.',
             ar: 'عندما تسوي ثلاث أو أربع جهات حساباتها مع بعض وتختلف على أي سجل هو الصحيح. السجل المشترك الذي يصعب العبث به يحسم الخلاف. أما الدفع العادي بالبطاقة فلا يحتاجه.' } }
    ]
  },
  {
    id: 'platforms',
    name: { en: 'Regulated-Sector Platforms', ar: 'منصات القطاعات المنظمة' },
    tagline: { en: 'Insurance, property, logistics and cars, with the rules built in.', ar: 'تأمين وعقار ولوجستك وسيارات، والقواعد جزء من النظام.' },
    answer: {
      en: 'Waleed Al Harbi builds platforms for sectors with a regulator watching. In insurance, a policy can be quoted and issued inside a checkout or a car purchase. In property, listings follow REGA rules and contracts run through Ejar. Logistics work covers shipment tracking and freight matching. In automotive, escrow, insurance and ownership transfer happen in one journey, in that order.',
      ar: 'يبني وليد الحربي منصات لقطاعات عليها جهة تنظيمية تراقب. في التأمين، الوثيقة تسعر وتصدر داخل عملية شراء أو شراء سيارة. وفي العقار، الإعلانات تلتزم بقواعد الهيئة العامة للعقار والعقود تمر عبر إيجار. وفي اللوجستك، العمل يشمل تتبع الشحنات ومطابقة الحمولات. وفي السيارات، الضمان والتأمين ونقل الملكية تتم في رحلة واحدة وبهذا الترتيب.'
    },
    points: [
      { en: 'A policy quoted and issued while the customer is buying something else', ar: 'وثيقة تأمين تسعر وتصدر والعميل يشتري شيئا آخر' },
      { en: 'Property listings that follow REGA rules, with contracts through Ejar', ar: 'إعلانات عقارية تلتزم بقواعد الهيئة العامة للعقار، وعقود عبر إيجار' },
      { en: 'See where a shipment is now, and match loads to available trucks', ar: 'شاهد موقع الشحنة الآن، وطابق الحمولات مع الشاحنات المتاحة' },
      { en: 'Car purchase in order: escrow first, then insurance, then ownership transfer', ar: 'شراء السيارة بالترتيب: الضمان أول، ثم التأمين، ثم نقل الملكية' },
      { en: 'Every step leaves an audit record a regulator or auditor can read', ar: 'كل خطوة تترك سجل تدقيق تقدر الجهة التنظيمية أو المدقق قراءته' }
    ],
    proofProject: 'ibp',
    faq: [
      { q: { en: 'What makes a regulated-sector platform different?', ar: 'ما الفرق في منصة قطاع منظم؟' },
        a: { en: 'Each step has to satisfy three readers: the regulator, the auditor and the customer. So the compliant path has to be the easiest path in the product. If staff can skip it, eventually someone will.',
             ar: 'كل خطوة لازم ترضي ثلاثة: الجهة التنظيمية والمدقق والعميل. لذلك المسار الملتزم بالقواعد لازم يكون هو الأسهل داخل المنتج. إذا قدر الموظف يتجاوزه، ففي يوم ما أحد بيتجاوزه.' } },
      { q: { en: 'Which sectors has this been proven in?', ar: 'في أي قطاعات طبق هذا فعليا؟' },
        a: { en: 'Insurance brokerage and cover issued inside other journeys. Real-estate brokerage with REGA and Ejar. Logistics assets and freight. Car purchases with escrow and ownership transfer.',
             ar: 'وساطة تأمين وتغطية تصدر داخل رحلات شراء أخرى. وساطة عقارية مع الهيئة العامة للعقار وإيجار. أصول لوجستية وشحن. وشراء سيارات بالضمان ونقل الملكية.' } }
    ]
  },
  {
    id: 'agentic',
    name: { en: 'AI Operations Automation', ar: 'أتمتة العمليات بالذكاء الاصطناعي' },
    tagline: { en: 'AI agents take on routine work. People approve important decisions.', ar: 'يتولى وكلاء الذكاء الاصطناعي الأعمال الروتينية، ويعتمد الإنسان القرارات المهمة.' },
    answer: {
      en: 'Waleed Al Harbi sets up AI agents to run daily operations: answering requests, taking bookings, following up on payments, and preparing content and social posts for approval. The agents connect to real tools through MCP, with set permissions. This site works that way too. People read the pages, an agent answers questions from approved material, and publishing runs through an automated pipeline.',
      ar: 'يجهز وليد الحربي وكلاء ذكاء اصطناعي لتشغيل العمل اليومي: الرد على الطلبات، وأخذ الحجوزات، ومتابعة المدفوعات، وتجهيز المحتوى ومنشورات التواصل للاعتماد. الوكلاء يتصلون بأدوات حقيقية عبر MCP وبصلاحيات محددة. وهذا الموقع يعمل بنفس الطريقة. الإنسان يقرأ الصفحات، والوكيل يجيب عن الأسئلة من محتوى معتمد، والنشر يتم عبر خطوات آلية.'
    },
    points: [
      { en: 'Requests answered, bookings taken and payments followed up by agents', ar: 'الوكلاء يردون على الطلبات ويأخذون الحجوزات ويتابعون المدفوعات' },
      { en: 'Content and social posts drafted by agents, published after approval', ar: 'المحتوى ومنشورات التواصل يجهزها الوكلاء، وتنشر بعد الاعتماد' },
      { en: 'MCP connections give an agent specific tools, with specific permissions', ar: 'وصلات MCP تعطي الوكيل أدوات محددة وبصلاحيات محددة' },
      { en: 'Each automated step is logged, so you can see what happened and undo it', ar: 'كل خطوة آلية مسجلة، فتقدر تشاهد ما حدث وتتراجع عنه' },
      { en: 'This site is a working example: pages for people, and an agent that answers questions from approved material', ar: 'هذا الموقع مثال عملي: صفحات للزوار، ووكيل يجيب عن الأسئلة من محتوى معتمد' }
    ],
    proofProject: 'business-hub',
    faq: [
      { q: { en: 'Do agents act without human approval?', ar: 'هل يتصرف الوكلاء دون اعتماد بشري؟' },
        a: { en: 'Agents prepare and carry out work inside rules a person set. Anything binding goes to a person first: a commitment, a payment, a public statement. That split is how the operation is designed from the start.',
             ar: 'الوكلاء يجهزون وينفذون داخل قواعد وضعها إنسان. وأي شيء ملزم يذهب لإنسان أول: التزام، أو دفعة، أو تصريح علني. هذا التقسيم هو تصميم التشغيل من البداية.' } },
      { q: { en: 'What is MCP doing here?', ar: 'ما دور MCP هنا؟' },
        a: { en: 'MCP is how an agent uses real tools through a defined interface: read a profile, check whether a partnership fits, submit a request. Permissions are set in advance. The agent does not scrape pages and guess.',
             ar: 'MCP هو طريقة استخدام الوكيل لأدوات حقيقية عبر واجهة محددة: يقرأ ملفا، ويفحص ملاءمة شراكة، ويرسل طلبا. الصلاحيات محددة مسبقا. الوكيل لا يكشط الصفحات ويخمن.' } }
    ]
  }
];

const projects = [
  { id: 'nx', engine: 'agentic', primary: true, url: 'https://nx.sa',
    name: { en: 'NX', ar: 'NX' },
    tagline: { en: 'The company where most of this work happens', ar: 'الشركة التي يتم فيها أغلب هذا العمل' },
    body: { en: 'NX builds and runs operating platforms for businesses. Requests, bookings and payments sit in one system, along with verification and content publishing. Agents take the repeated tasks. A person still approves anything that commits the business.',
            ar: 'تبني NX وتشغل منصات تشغيل للمنشآت. الطلبات والحجوزات والمدفوعات في نظام واحد، مع التحقق ونشر المحتوى. الوكلاء يتولون المهام المتكررة. والإنسان ما زال يعتمد أي شيء يلزم المنشأة.' },
    status: { en: 'Live platform', ar: 'منصة تعمل الآن' } },
  { id: 'orbit', engine: 'agentic', primary: true, url: 'https://orbit.nx.sa',
    name: { en: 'Orbit', ar: 'Orbit' },
    tagline: { en: 'One panel for whatever you run', ar: 'لوحة واحدة لنشاطك، مهما كان نوعه' },
    body: { en: 'A shop, a subscription service or a booking business can run on Orbit. Each activity gets its own storefront and panel, with content and social tools included. Clients see their own data only. They do not see each other, and they do not see the platform behind it.',
            ar: 'متجر، أو خدمة اشتراكات، أو نشاط حجوزات، كلها تقدر تعمل على Orbit. كل نشاط له واجهته ولوحته الخاصة، مع أدوات المحتوى والتواصل. العميل يشاهد بياناته فقط. لا يشاهد عملاء آخرين، ولا يشاهد المنصة التي خلفه.' },
    status: { en: 'Live platform', ar: 'منصة تعمل الآن' } },
  { id: 'business-hub', engine: 'agentic', primary: true,
    name: { en: 'Business Hub', ar: 'Business Hub' },
    tagline: { en: 'The back office, running on its own', ar: 'التشغيل اليومي يعمل من نفسه' },
    body: { en: 'Business Hub starts with a smart website for the establishment. Then requests, bookings and payments come into the same system. Blog and social posts go out on schedule, day and night, following settings the owner chose.',
            ar: 'يبدأ Business Hub بموقع ذكي للمنشأة. بعدها تدخل الطلبات والحجوزات والمدفوعات في نفس النظام. ومنشورات المدونة والتواصل تخرج في مواعيدها، ليل ونهار، حسب إعدادات اختارها المالك.' },
    status: { en: 'Live platform', ar: 'منصة تعمل الآن' } },
  { id: 'nx-trust', engine: 'trust', primary: true,
    name: { en: 'NX Trust', ar: 'NX Trust' },
    tagline: { en: 'Identity, company and IBAN checks', ar: 'فحص الهوية والشركات والآيبان' },
    body: { en: 'Before money moves, NX Trust checks who is on the other side. Identity (KYC), company registration and ownership (KYB), IBAN ownership against official sources, plus AML, sanctions and PEP screening. One decision comes back.',
            ar: 'قبل ما يتحرك المال، يفحص NX Trust من هو الطرف الثاني. الهوية (KYC)، وسجل الشركة وملكيتها (KYB)، وملكية الآيبان مقابل مصادر رسمية، إضافة لفحص غسل الأموال والعقوبات وذوي المناصب الحساسة. وترجع نتيجة واحدة.' },
    status: { en: 'Live capability', ar: 'قدرة تعمل الآن' } },
  { id: 'ibp', engine: 'platforms', primary: false,
    name: { en: 'IBP', ar: 'IBP' },
    tagline: { en: 'Insurance brokerage, quote to policy', ar: 'وساطة تأمين، من التسعير إلى الوثيقة' },
    body: { en: 'Brokers and partners quote, issue and service policies in one workflow. Cover can also be issued inside another journey, for example while a customer is buying a car, so they never leave to buy insurance elsewhere.',
            ar: 'الوسطاء والشركاء يسعرون ويصدرون ويخدمون الوثائق في سير عمل واحد. والتغطية تقدر تصدر داخل رحلة أخرى، مثلا والعميل يشتري سيارة، فلا يحتاج يخرج ليشتري التأمين من مكان آخر.' },
    status: { en: 'Capability proof', ar: 'مشروع منجز' } },
  { id: 'nx-lam', engine: 'platforms', primary: false,
    name: { en: 'NX-LAM', ar: 'NX-LAM' },
    tagline: { en: 'Fleet and warehouse tracking', ar: 'تتبع الأساطيل والمستودعات' },
    body: { en: 'NX-LAM tracks vehicles, stock and cold-chain shipments for fleets and warehouses. Managers see where things are now, instead of calling drivers to ask.',
            ar: 'يتتبع NX-LAM المركبات والمخزون وشحنات سلسلة التبريد للأساطيل والمستودعات. المدير يشاهد أين الأشياء الآن، بدل الاتصال بالسائقين للسؤال.' },
    status: { en: 'Capability proof', ar: 'مشروع منجز' } },
  { id: 'naqla', engine: 'platforms', primary: false,
    name: { en: 'Naqla', ar: 'نقلة' },
    tagline: { en: 'Matching loads with trucks', ar: 'مطابقة الحمولات مع الشاحنات' },
    body: { en: 'Naqla matches a load to available capacity, prices it, assigns it and tracks delivery. The customer follows the shipment on a screen. No chain of phone calls.',
            ar: 'تطابق نقلة الحمولة مع السعة المتاحة، وتسعرها، وتسندها، وتتتبع التسليم. العميل يتابع الشحنة على الشاشة. دون سلسلة مكالمات.' },
    status: { en: 'Capability proof', ar: 'مشروع منجز' } },
  { id: 'real-estate-brokerage', engine: 'platforms', primary: false,
    name: { en: 'Real Estate Brokerage', ar: 'الوساطة العقارية' },
    tagline: { en: 'Listings and contracts that follow REGA and Ejar', ar: 'إعلانات وعقود تلتزم بقواعد الهيئة العامة للعقار وإيجار' },
    body: { en: 'Listings follow REGA rules from the moment they are created. Rental contracts run through Ejar. Staff do not re-check compliance by hand after the fact, because the system only allows the compliant path.',
            ar: 'الإعلانات تلتزم بقواعد الهيئة العامة للعقار من لحظة إنشائها. وعقود الإيجار تمر عبر إيجار. الموظف لا يعيد فحص الالتزام يدويا بعد وقوع الأمر، لأن النظام لا يسمح إلا بالمسار الملتزم.' },
    status: { en: 'Capability proof', ar: 'مشروع منجز' } }
];

const doors = [
  { id: 'venture',
    name: { en: 'Joint ventures', ar: 'مشاريع مشتركة' },
    headline: { en: 'We build a new platform together, from the first day.', ar: 'نبني منصة جديدة معا من أول يوم.' },
    body: { en: 'You bring the market, a licence, or customers you can already reach. I bring the platform, the compliance design and the day-to-day operating setup. This works best in verification, payments and other regulated sectors, because that is where I already have working pieces.',
            ar: 'أنت تأتي بالسوق، أو بترخيص، أو بعملاء تقدر توصل لهم اليوم. وأنا آتي بالمنصة وتصميم الامتثال وإعداد التشغيل اليومي. هذا ينجح أكثر في التحقق والمدفوعات والقطاعات المنظمة، لأن عندي فيها أجزاء تعمل فعليا.' },
    cta: { en: 'Introduce the venture', ar: 'التعريف بالمشروع' } },
  { id: 'market-entry',
    name: { en: 'Saudi and Gulf market entry', ar: 'دخول سوق السعودية والخليج' },
    headline: { en: 'Coming to the Gulf? Sort the rules before you launch.', ar: 'قادم إلى الخليج؟ رتب الجانب التنظيمي قبل الإطلاق.' },
    body: { en: 'Foreign platforms usually stall on the same things here: identity checks, local payments, sector rules, and how business actually gets done. I build those parts every day, and I have shipped inside this rulebook. You get someone on the ground in Riyadh who has shipped inside this rulebook.',
            ar: 'المنصات القادمة من الخارج تتعثر عادة في نفس الأشياء هنا: فحص الهوية، والمدفوعات المحلية، وقواعد القطاع، وطريقة إنجاز العمل فعليا. أنا أبني هذه الأجزاء كل يوم، وأطلقت منتجات داخل هذه القواعد. وسيكون عندك من يعرف السوق من الداخل وأطلق منتجات داخل قواعده.' },
    cta: { en: 'Introduce your market entry', ar: 'التعريف بخطة الدخول' } },
  { id: 'transform',
    name: { en: 'Operational transformation', ar: 'التحول التشغيلي' },
    headline: { en: 'Replace repeated manual work with a system.', ar: 'استبدل العمل اليدوي المتكرر بنظام يعمل عنك.' },
    body: { en: 'If your team retypes the same requests, chases bookings and reconciles payments by hand, that work can move into one platform. Agents carry the routine load. Your people keep the decisions, and every step leaves a record.',
            ar: 'إذا كان فريقك يعيد كتابة نفس الطلبات، ويلاحق الحجوزات، ويطابق المدفوعات يدويا، فهذا العمل يقدر ينتقل إلى منصة واحدة. الوكلاء يحملون الشغل الروتيني. وفريقك يحتفظ بالقرارات، وكل خطوة تترك سجلا.' },
    cta: { en: 'Introduce the operation', ar: 'التعريف بالتشغيل' } },
  { id: 'collaboration',
    name: { en: 'Product collaboration and advice', ar: 'تعاون على منتج أو استشارة' },
    headline: { en: 'Bring one hard problem. We ship a fix.', ar: 'عندك مشكلة محددة؟ نشتغل عليها ونطلق الحل.' },
    body: { en: 'A verification flow that loses customers. A payment design for a marketplace. An agent setup, or a regulated launch with a deadline. We agree the scope, work on it together, and finish with something live that your customers can use.',
            ar: 'خطوات تحقق تخسرك عملاء. تصميم مدفوعات لسوق إلكتروني. إعداد وكلاء، أو إطلاق منظم له موعد نهائي. نتفق على النطاق، ونشتغل عليه معا، وننتهي بشيء يعمل ويستخدمه عملاؤك.' },
    cta: { en: 'Introduce the product', ar: 'التعريف بالمنتج' } },
  { id: 'leadership',
    name: { en: 'Senior leadership mandates', ar: 'مهام قيادية عليا' },
    headline: { en: 'Leadership where platforms, regulation and operations meet.', ar: 'قيادة عند تقاطع المنصات والتنظيم والتشغيل.' },
    body: { en: 'From time to time, I consider senior leadership roles, such as leading a platform, a transformation programme, or a regulated-sector build, when my areas of expertise are central to the role. The scope and timing need to fit well. Every introduction with clear context receives a direct reply.',
            ar: 'أدرس من وقت لآخر مهام قيادية عليا، مثل قيادة منصة أو برنامج تحول أو مشروع في قطاع منظم، عندما تكون مجالات خبرتي أساسية للدور. يجب أن تكون الملاءمة دقيقة من حيث النطاق والتوقيت، وكل تعريف واضح السياق يتلقى ردًا صريحًا.' },
    cta: { en: 'Introduce the mandate', ar: 'التعريف بالمهمة' } },
  { id: 'media',
    name: { en: 'Media and speaking', ar: 'إعلام ومحاضرات' },
    headline: { en: 'Speaking from inside the Saudi market.', ar: 'أتحدث من داخل السوق السعودي.' },
    body: { en: 'I speak and write about verification, payments, regulated platforms, and automating operations with AI. I draw on work that is live today and was built in Riyadh. It is useful for audiences building in these sectors.',
            ar: 'أتحدث وأكتب عن التحقق والمدفوعات والمنصات المنظمة وأتمتة العمليات بالذكاء الاصطناعي. أستند إلى عمل قائم اليوم بُني في الرياض، وهو مفيد للجمهور الذي يبني في هذه القطاعات.' },
    cta: { en: 'Invite Waleed to speak', ar: 'دعوة وليد للتحدث' } }
];

const nowItems = {
  en: [
    'Adding NX Trust checks to partner sign-up and checkout flows',
    'Automating routine operations for businesses on Orbit and Business Hub',
    'Writing about verification, payments and regulated sectors',
    'Considering select joint ventures, market-entry and leadership opportunities'
  ],
  ar: [
    'أدمج فحوص NX Trust في تسجيل الشركاء وعمليات الدفع عندهم',
    'أؤتمت أعمالًا روتينية لمنشآت تستخدم Orbit وBusiness Hub',
    'أكتب عن التحقق والمدفوعات والقطاعات المنظمة',
    'أدرس فرصًا مختارة في المشاريع المشتركة ودخول الأسواق والمهام القيادية'
  ]
};

const homeFaq = [
  { q: { en: 'Who is Waleed Al Harbi?', ar: 'من هو وليد الحربي؟' },
    a: { en: 'Waleed Al Harbi is an expert and venture builder in Riyadh. He builds verification and compliance tools, payment and open-banking products, platforms for insurance, property, logistics and cars, and AI agents that run daily operations. NX, Orbit, Business Hub and NX Trust are live today.',
         ar: 'وليد الحربي خبير وباني مشاريع في الرياض. يبني أدوات تحقق وامتثال، ومنتجات مدفوعات ومصرفية مفتوحة، ومنصات للتأمين والعقار واللوجستك والسيارات، ووكلاء ذكاء اصطناعي يديرون التشغيل اليومي. وNX وOrbit وBusiness Hub وNX Trust تعمل اليوم.' } },
  { q: { en: 'What kinds of opportunities does he consider?', ar: 'ما أنواع الفرص التي يدرسها؟' },
    a: { en: 'He considers a small number at a time, including joint ventures, Gulf market entry, operational transformation, product collaboration, senior leadership mandates, and media or speaking. Send the opportunity through the site and he will review it personally. You can also check the fit first.',
         ar: 'يدرس عددًا محدودًا من الفرص في كل مرة. منها المشاريع المشتركة ودخول أسواق الخليج والتحول التشغيلي والتعاون على منتج والمهام القيادية العليا والمشاركات الإعلامية. تُرسل الفرصة عبر الموقع، ويراجعها وليد شخصيًا. ويمكنك تقييم الملاءمة أولًا قبل إرسالها.' } },
  { q: { en: 'How do I introduce an opportunity?', ar: 'كيف أعرّفه بفرصة؟' },
    a: { en: 'Introduce it briefly through the contact page and select its type, so it arrives with context. He reviews every introduction personally and replies with a clear view on fit. The agent on this site answers basic questions first, from approved material.',
         ar: 'اكتب نبذة مختصرة عن الفرصة في صفحة التواصل واختر نوعها، حتى تصل مع سياقها. يراجع وليد كل طلب شخصيًا ويرد برأي واضح في مدى الملاءمة. ويمكنك قبل ذلك سؤال وكيل الموقع عن الأمور الأساسية.' } }
];

const focusCopy = {
  partnership: {
    status: { en: 'Considering select opportunities', ar: 'أدرس فرصًا مختارة' },
    headline: { en: 'Joint ventures, market entry, leadership mandates. A small number at a time.', ar: 'مشاريع مشتركة ودخول أسواق ومهام قيادية. عدد محدود في كل مرة.' }
  },
  building: {
    status: { en: 'Building now: NX, Orbit, NX Trust', ar: 'أعمل الآن على NX وOrbit وNX Trust' },
    headline: { en: 'Live platforms, built in Riyadh and used beyond it.', ar: 'منصات تعمل اليوم، بنيت في الرياض وتصل إلى خارجها.' }
  },
  visibility: {
    status: { en: 'Writing and speaking on verification, money and agents', ar: 'أكتب وأتحدث عن التحقق والمال والوكلاء' },
    headline: { en: 'Notes from building regulated platforms and automating operations with AI.', ar: 'ملاحظات من بناء منصات منظمة وأتمتة العمليات بالذكاء الاصطناعي.' }
  }
};

module.exports = { profile, capabilities, projects, doors, nowItems, homeFaq, focusCopy };
