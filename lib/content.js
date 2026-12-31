'use strict';
/* waleed.in: single approved content source for the public site.
   Positioning: Waleed as an expert across five areas. Show the work
   running. Strategic opportunities are considered selectively.
   No portrait, no employment framing, no employer names on public pages. */

const profile = {
  name: { en: 'Waleed Al Harbi', ar: 'وليد الحربي' },
  city: { en: 'Riyadh, Saudi Arabia', ar: 'الرياض، السعودية' },
  email: 'w@waleed.in',
  phone: '+966570009449', // vCard only; never rendered as page text
  positioning: {
    en: 'Expert in digital platforms, trust, payments and open banking and agentic-economy readiness, based in Riyadh.',
    ar: 'خبير في المنصات الرقمية والثقة والمدفوعات والمصرفية المفتوحة والجاهزية لاقتصاد الوكلاء، مقيم في الرياض.'
  },
  description: {
    en: 'Waleed Al Harbi is an expert based in Riyadh, Saudi Arabia. His areas of expertise cover trust and compliance, including KYC, KYB and KYA, payments and open banking, regulated-sector platforms, AI operations automation, and agentic-economy readiness: preparing establishments to accept agents as customers with verified identity, owner, authority, permission scope and audit records. His sector experience spans business operating systems, blockchain and digital assets, on-demand platforms, logistics, enterprise e-commerce, PropTech, InsurTech, HealthTech, FinTech and automotive. Strategic partnerships, senior leadership mandates, product and platform collaboration, and media presence are considered selectively.',
    ar: 'وليد الحربي خبير مقيم في الرياض، السعودية. تشمل مجالات خبرته الثقة والامتثال بما فيه التحقق من العميل KYC والمنشأة KYB والوكيل KYA، والمدفوعات والمصرفية المفتوحة، ومنصات القطاعات المنظمة، وأتمتة العمليات بالذكاء الاصطناعي، والجاهزية لاقتصاد الوكلاء عبر تجهيز المنشآت لقبول الوكلاء عملاء بهوية ومالك وصلاحية ونطاق إذن وسجل تدقيق موثقة. وتمتد خبرته القطاعية إلى أنظمة تشغيل الأعمال والبلوك تشين والأصول الرقمية ومنصات الطلب عند الحاجة واللوجستك والتجارة الإلكترونية المؤسسية والتقنية العقارية وتقنية التأمين والتقنية الصحية والتقنية المالية والسيارات. وتدرس الشراكات الاستراتيجية والمهام القيادية العليا والتعاون في بناء منتج ومنصة والحضور الإعلامي بانتقائية.'
  }
};

const capabilities = [
  {
    id: 'trust',
    name: { en: 'Trust & Compliance', ar: 'الثقة والامتثال' },
    tagline: { en: 'Check who someone is before you pay them.', ar: 'تحقق من الطرف الذي تتعامل معه قبل تحويل أي مبلغ.' },
    answer: {
      en: 'Waleed Al Harbi builds verification and compliance tools through NX Trust. A check can confirm a person’s identity (KYC), a company’s registration and owners (KYB), and whether an IBAN really belongs to the name on the account, through official channels and licensed providers, as each sector requires. It also screens for AML, sanctions and PEP risk. The result comes back as a clear decision, with a record of what was checked and when.',
      ar: 'يبني وليد الحربي أدوات التحقق والامتثال من خلال NX Trust. الفحص يثبت هوية الشخص (KYC)، وسجل الشركة وملاكها (KYB)، وهل الآيبان يعود فعلا لصاحب الحساب، عبر القنوات الرسمية والمزودين المرخصين بحسب متطلبات كل قطاع. ويشمل فحص مخاطر غسل الأموال والعقوبات والأشخاص ذوي المناصب الحساسة (PEP). النتيجة تصل كقرار واضح، مع سجل بما تم فحصه ومتى.'
    },
    points: [
      { en: 'Identity check (KYC) for a person, done with their consent and kept in an audit log', ar: 'فحص هوية الشخص (KYC) بموافقته، مع حفظ النتيجة في سجل تدقيق' },
      { en: 'For a company, KYB shows whether its commercial registration is active and who owns it', ar: 'للشركات، يبين فحص KYB هل السجل التجاري ساري ومن هم الملاك' },
      { en: 'IBAN check: does this account belong to the name you were given?', ar: 'فحص الآيبان: هل هذا الحساب يعود للاسم الذي وصلك؟' },
      { en: 'Screening for AML, sanctions and PEP risk runs during sign-up, while the customer is still there', ar: 'فحص غسل الأموال والعقوبات وذوي المناصب الحساسة يتم وقت التسجيل أثناء وجود العميل' },
      { en: 'Data protection is part of the setup. You collect only what the check needs.', ar: 'حماية البيانات جزء من الإعداد من البداية. تجمع فقط ما يحتاجه الفحص.' },
      { en: 'Cross-checks surface intersections during verification: one customer behind two companies, or one IBAN shared across several companies, flagged as a relationship and risk picture, not isolated checks', ar: 'التقاطعات تظهر أثناء التحقق: عميل واحد خلف شركتين، أو آيبان مشترك بين عدة شركات، في صورة علاقات ومخاطر مترابطة لا فحوص منفصلة' }
    ],
    proofProject: 'nx-trust',
    evidence: { en: ['Integration and connectivity', 'Trust and compliance design'], ar: ['الربط والتكامل', 'تصميم الثقة والامتثال'] },
    faq: [
      { q: { en: 'What does NX Trust actually verify?', ar: 'ما الذي يتحقق منه NX Trust بالضبط؟' },
        a: { en: 'It checks identity (KYC), company registration and ownership (KYB), and IBAN ownership through official channels and licensed providers, as each sector requires. It also screens names for AML, sanctions and PEP risk. You get one decision back that your product can use right away.',
             ar: 'يتحقق من الهوية (KYC)، ومن سجل الشركة وملكيتها (KYB)، ومن ملكية الآيبان عبر القنوات الرسمية والمزودين المرخصين بحسب متطلبات كل قطاع. ويفحص الأسماء من ناحية غسل الأموال والعقوبات وذوي المناصب الحساسة. وتصل نتيجة واحدة يمكن للمنتج البناء عليها مباشرة.' } },
      { q: { en: 'What does it catch beyond a single check?', ar: 'ما الذي يكتشفه فوق الفحص الواحد؟' },
        a: { en: 'Intersections between records. The same customer appearing behind two companies, or one IBAN used across several companies, is surfaced as a connected relationship and risk picture. Verification becomes a smart system that reads how parties connect, not a stamp on one form at a time.',
             ar: 'التقاطعات بين السجلات. ظهور العميل نفسه خلف شركتين، أو استخدام آيبان واحد في عدة شركات، يعرض في صورة علاقات ومخاطر مترابطة. فيصبح التحقق نظاما ذكيا يقرأ صلة الأطراف ببعضها، لا ختما على نموذج واحد في كل مرة.' } },
      { q: { en: 'Can this sit inside an existing product?', ar: 'هل يمكن دمجه داخل منتج قائم؟' },
        a: { en: 'Yes. It fits into sign-up or checkout as an API call. Privacy and record-keeping are handled inside the flow itself, so you do not have to add them later.',
             ar: 'نعم. يدخل في التسجيل أو الدفع كطلب برمجي (API). الخصوصية وحفظ السجلات تتم داخل نفس الخطوات، فلا تحتاج تضيفها لاحقا.' } }
    ]
  },
  {
    id: 'money',
    name: { en: 'Payments and Open Banking', ar: 'المدفوعات والمصرفية المفتوحة' },
    tagline: { en: 'Split a payment. Hold it. Release it when the deal is done.', ar: 'قسم الدفعة، أو احجزها، وحررها عند إتمام الصفقة.' },
    answer: {
      en: 'Waleed Al Harbi designs FinTech and open-banking products, and the payment flows under them. A marketplace can split one payment between a seller, the platform and a partner. Funds can sit in escrow until a car changes hands, or be held and captured in stages as work is delivered. Where several parties need the same settlement record, blockchain and encryption can provide it.',
      ar: 'يصمم وليد الحربي منتجات تقنية مالية ومصرفية مفتوحة، وتدفقات الدفع التي تعمل تحتها. يمكن للسوق الإلكتروني تقسيم دفعة واحدة بين البائع والمنصة وشريك آخر. ويمكن أن يبقى المال في حساب ضمان حتى تنتقل ملكية السيارة، أو أن يحجز ويحصل على مراحل مع تسليم العمل. وإذا احتاجت أطراف عدة إلى سجل التسوية نفسه، فالبلوك تشين والتشفير يوفران ذلك.'
    },
    points: [
      { en: 'Open-banking products that read account data with the customer’s permission', ar: 'منتجات مصرفية مفتوحة تقرأ بيانات الحساب بإذن العميل' },
      { en: 'One payment, split between seller, platform and partner at checkout', ar: 'دفعة واحدة تتقسم بين البائع والمنصة والشريك وقت الدفع' },
      { en: 'Hold the money first, capture it when the agreed step is finished', ar: 'احجز المال أول، وحصله عند انتهاء الخطوة المتفق عليها' },
      { en: 'Escrow for deals where buyer and seller do not know each other yet', ar: 'حساب ضمان للصفقات التي لا يعرف فيها البائع والمشتري بعضهم بعد' },
      { en: 'Blockchain records where everyone needs to see the same settlement history, with encryption on the sensitive parts', ar: 'سجلات بلوك تشين عندما يحتاج الجميع رؤية نفس تاريخ التسوية، مع تشفير الأجزاء الحساسة' }
    ],
    proofProject: 'nx',
    evidence: { en: ['Integration and connectivity', 'Digital platform development'], ar: ['الربط والتكامل', 'بناء المنصات الرقمية'] },
    faq: [
      { q: { en: 'Why escrow and holds instead of a simple checkout?', ar: 'لماذا الضمان والحجز بدل دفع مباشر بسيط؟' },
        a: { en: 'A car sale takes days. So does a property contract or a freight delivery. If the money sits in escrow until transfer or delivery is confirmed, both sides can proceed without knowing each other first.',
             ar: 'بيع السيارة يأخذ أيام. والعقد العقاري وتسليم الشحنة كذلك. إذا بقي المال في حساب ضمان حتى يتأكد نقل الملكية أو التسليم، يستطيع الطرفان الإكمال دون معرفة سابقة بينهما.' } },
      { q: { en: 'Where does blockchain genuinely help?', ar: 'أين يفيد البلوك تشين فعلا؟' },
        a: { en: 'When three or four parties settle with each other and keep arguing about whose record is right. A shared record that is hard to tamper with settles that argument. For a simple card payment, you do not need it.',
             ar: 'عندما تسوي ثلاث أو أربع جهات حساباتها مع بعض وتختلف على أي سجل هو الصحيح. السجل المشترك الذي يصعب العبث به يحسم الخلاف. أما الدفع العادي بالبطاقة فلا يحتاجه.' } }
    ]
  },
  {
    id: 'platforms',
    name: { en: 'Regulated-Sector Platforms', ar: 'منصات القطاعات المنظمة' },
    tagline: { en: 'Traditional procedures turned into governed systems, end to end.', ar: 'إجراءات تقليدية تتحول إلى أنظمة محكومة من أول خطوة إلى آخرها.' },
    answer: {
      en: 'Waleed Al Harbi builds platforms for sectors with a regulator watching. The depth is in systematising the traditional procedure itself: request, verification, approvals, payment or amount held, signing and documentation, execution, follow-up, and an audit record for every step. Insurance, property, logistics and automotive are where that discipline has been proven, with sector rules built into the flow rather than checked afterwards.',
      ar: 'يبني وليد الحربي منصات لقطاعات عليها جهة تنظيمية تراقب. والعمق في تقنين الإجراء التقليدي نفسه وأتمتته: طلب، فتحقق، فموافقات، فدفع أو حجز مبلغ، فتوقيع وتوثيق، فتنفيذ، فمتابعة، فسجل تدقيق لكل خطوة. والتأمين والعقار واللوجستك والسيارات قطاعات طبقت فيها هذه المنهجية، بقواعد القطاع داخل سير العمل لا فحصا لاحقا عليه.'
    },
    points: [
      { en: 'A policy quoted and issued while the customer is buying something else', ar: 'وثيقة تأمين تسعر وتصدر والعميل يشتري شيئا آخر' },
      { en: 'Property listings that follow REGA rules, with contracts through Ejar', ar: 'إعلانات عقارية تلتزم بقواعد الهيئة العامة للعقار، وعقود عبر إيجار' },
      { en: 'See where a shipment is now, and match loads to available trucks', ar: 'شاهد موقع الشحنة الآن، وطابق الحمولات مع الشاحنات المتاحة' },
      { en: 'The full procedure in one system: request, verification, approvals, payment or hold, signing, execution, follow-up', ar: 'الإجراء كاملا في نظام واحد: طلب وتحقق وموافقات ودفع أو حجز وتوقيع وتنفيذ ومتابعة' },
      { en: 'Every step leaves an audit record a regulator or auditor can read', ar: 'كل خطوة تترك سجل تدقيق تستطيع الجهة التنظيمية أو المدقق قراءته' }
    ],
    proofProject: 'ibp',
    evidence: { en: ['Digital platform development', 'Existing-system modernisation', 'Scale and growth readiness'], ar: ['بناء المنصات الرقمية', 'تطوير الأنظمة القائمة', 'التوسع والجاهزية للنمو'] },
    faq: [
      { q: { en: 'What makes a regulated-sector platform different?', ar: 'ما الفرق في منصة قطاع منظم؟' },
        a: { en: 'Each step has to satisfy three readers: the regulator, the auditor and the customer. So the compliant path has to be the easiest path in the product. If staff can skip it, eventually someone will.',
             ar: 'كل خطوة يجب أن ترضي ثلاثة أطراف: الجهة التنظيمية والمدقق والعميل. لذلك يجب أن يكون المسار الملتزم بالقواعد هو الأسهل داخل المنتج. فإذا استطاع الموظف تجاوزه، فسيتجاوزه أحدهم يوما ما.' } },
      { q: { en: 'Which sectors has this been proven in?', ar: 'في أي قطاعات طبق هذا فعليا؟' },
        a: { en: 'Insurance brokerage and cover issued inside other journeys. Real-estate brokerage with REGA and Ejar. Logistics assets and freight. Automotive transactions with escrow, insurance and transfer in order. In each, the traditional procedure was rebuilt as a governed, automated flow.',
             ar: 'وساطة تأمين وتغطية تصدر داخل رحلات شراء أخرى. وساطة عقارية مع الهيئة العامة للعقار وإيجار. أصول لوجستية وشحن. ومعاملات سيارات بالضمان والتأمين ونقل الملكية بالترتيب. وفي كل منها أعيد بناء الإجراء التقليدي سير عمل محكوما ومؤتمتا.' } }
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
      { en: 'Each automated step is logged, so you can see what happened and undo it', ar: 'كل خطوة آلية مسجلة، فيمكن مشاهدة ما حدث والتراجع عنه' },
      { en: 'This site is a working example: pages for people, and an agent that answers questions from approved material', ar: 'هذا الموقع مثال عملي: صفحات للزوار، ووكيل يجيب عن الأسئلة من محتوى معتمد' }
    ],
    proofProject: 'business-hub',
    evidence: { en: ['Operations automation', 'Integration and connectivity'], ar: ['أتمتة العمليات', 'الربط والتكامل'] },
    faq: [
      { q: { en: 'Do agents act without human approval?', ar: 'هل يتصرف الوكلاء دون اعتماد بشري؟' },
        a: { en: 'Agents prepare and carry out work inside rules a person set. Anything binding goes to a person first: a commitment, a payment, a public statement. That split is how the operation is designed from the start.',
             ar: 'الوكلاء يجهزون وينفذون داخل قواعد وضعها إنسان. وأي شيء ملزم يذهب لإنسان أول: التزام، أو دفعة، أو تصريح علني. هذا التقسيم هو تصميم التشغيل من البداية.' } },
      { q: { en: 'What is MCP doing here?', ar: 'ما دور MCP هنا؟' },
        a: { en: 'MCP is how an agent uses real tools through a defined interface: read a profile, check whether a partnership fits, submit a request. Permissions are set in advance. The agent does not scrape pages and guess.',
             ar: 'MCP هو طريقة استخدام الوكيل لأدوات حقيقية عبر واجهة محددة: يقرأ ملفا، ويفحص ملاءمة شراكة، ويرسل طلبا. الصلاحيات محددة مسبقا. الوكيل لا يكشط الصفحات ويخمن.' } }
    ]
  },
  {
    id: 'agent-ready',
    name: { en: 'Agentic Economy and Agent-Ready', ar: 'اقتصاد الوكلاء والجاهزية لهم' },
    tagline: { en: 'Establishments prepared to accept agents as customers, with trust and control.', ar: 'منشآت مجهزة لقبول الوكلاء عملاء، بثقة وضبط واضحين.' },
    answer: {
      en: 'Waleed Al Harbi works on agentic-economy readiness: preparing an establishment to receive requests from a customer agent and complete them safely. The trust sequence is KYC for the person, KYB for the establishment, and KYA for the agent, meaning verification of the agent identity, its owner, and the authority it was given. Permission scope, spending and action limits, human approval for binding steps, and a complete audit record turn an agent request into a transaction the establishment can stand behind.',
      ar: 'يعمل وليد الحربي على الجاهزية لاقتصاد الوكلاء، أي تجهيز المنشأة لاستقبال طلبات وكيل العميل وإتمامها بأمان. وتسلسل الثقة هو التحقق من العميل KYC، والتحقق من المنشأة KYB، والتحقق من الوكيل KYA بمعنى إثبات هوية الوكيل ومالكه والصلاحية الممنوحة له. ويحول نطاق الإذن وحدود الإنفاق والتصرف واعتماد الإنسان للخطوات الملزمة وسجل التدقيق الكامل طلب الوكيل إلى معاملة تستطيع المنشأة الاعتماد عليها.'
    },
    points: [
      { en: 'KYA verification: agent identity, owner, and authority are checked before any action', ar: 'التحقق من الوكيل KYA: فحص هوية الوكيل ومالكه وصلاحيته قبل أي تصرف' },
      { en: 'Permission scope defines what the agent may view, request, book, or pay for', ar: 'نطاق الإذن يحدد ما يجوز للوكيل الاطلاع عليه أو طلبه أو حجزه أو دفع قيمته' },
      { en: 'Services, terms, and prices are presented in structured form agents can read accurately', ar: 'تعرض الخدمات والشروط والأسعار بصيغة منظمة يقرأها الوكيل بدقة' },
      { en: 'Binding or high-value steps stop for human approval, on either side', ar: 'الخطوات الملزمة أو عالية القيمة تتوقف لاعتماد الإنسان لدى الطرفين' },
      { en: 'Every agent transaction leaves an audit record: who authorised, what was allowed, what happened', ar: 'كل معاملة وكيل تترك سجل تدقيق يبين من أذن وما سمح به وما تم' }
    ],
    proofProject: 'nx-agent-ready',
    evidence: { en: ['Agentic-economy readiness', 'Integration and connectivity', 'Trust and compliance design'], ar: ['جاهزية اقتصاد الوكلاء', 'الربط والتكامل', 'تصميم الثقة والامتثال'] },
    faq: [
      { q: { en: 'What is KYA, and how does it differ from KYC and KYB?', ar: 'ما التحقق من الوكيل KYA، وما فرقه عن KYC وKYB؟' },
        a: { en: 'KYC verifies a person and KYB verifies an establishment, through official channels and licensed providers as each sector requires. KYA is the agent layer above them: it verifies the agent identity, who owns it, and what authority that owner granted, so an establishment knows exactly whose instructions it is acting on.',
             ar: 'يتحقق KYC من الشخص وKYB من المنشأة عبر القنوات الرسمية والمزودين المرخصين بحسب متطلبات كل قطاع. أما KYA فهو طبقة الوكيل فوقهما، إذ يثبت هوية الوكيل ومالكه والصلاحية التي منحها المالك، فتعرف المنشأة بدقة تعليمات من تنفذ.' } },
      { q: { en: 'What does it mean to accept agents as customers?', ar: 'ما معنى قبول الوكلاء عملاء؟' },
        a: { en: 'A customer agent can discover the service, compare terms, request, book, and pay within limits its owner set, while the establishment verifies the agent, applies its own rules, and records the transaction. The customer relationship stays with the person. The agent is a verified channel into it.',
             ar: 'يستطيع وكيل العميل اكتشاف الخدمة ومقارنة الشروط والطلب والحجز والدفع ضمن حدود وضعها مالكه، بينما تتحقق المنشأة من الوكيل وتطبق قواعدها وتسجل المعاملة. وتبقى علاقة العميل مع الإنسان، ويكون الوكيل قناة موثقة إليها.' } },
      { q: { en: 'Where should an establishment start?', ar: 'من أين تبدأ المنشأة؟' },
        a: { en: 'With order inside its own house: structured services and terms, connected systems, clear permission rules, and audit records. Agent readiness built on scattered data and manual exceptions does not hold. Built on a sound operating system, it becomes a new source of demand.',
             ar: 'بترتيب بيتها الداخلي أولا: خدمات وشروط منظمة، وأنظمة مترابطة، وقواعد إذن واضحة، وسجلات تدقيق. فالجاهزية للوكلاء فوق بيانات مبعثرة واستثناءات يدوية لا تصمد، أما فوق نظام تشغيل سليم فتصبح مصدر طلب جديد.' } }
    ]
  }
];

/* Sector depth as context for the expertise, not a service catalogue. */
const sectors = [
  { id: 'erp', name: { en: 'Business operating systems (ERP)', ar: 'أنظمة تشغيل الأعمال ERP' }, note: { en: 'Finance, people, inventory and reporting in one governed system.', ar: 'المالية والموارد والمخزون والتقارير في نظام واحد محكوم.' } },
  { id: 'blockchain', name: { en: 'Blockchain and digital assets', ar: 'البلوك تشين والأصول الرقمية' }, note: { en: 'Shared records, tokenisation and verifiable certificates where they earn their place.', ar: 'سجلات مشتركة وترميز أصول وشهادات قابلة للتحقق حيث تضيف قيمة حقيقية.' } },
  { id: 'on-demand', name: { en: 'On-demand platforms and dispatch', ar: 'منصات الطلب عند الحاجة والإسناد' }, note: { en: 'Matching, dispatch and pricing for services delivered in the real world.', ar: 'المطابقة والإسناد والتسعير لخدمات تنفذ على أرض الواقع.' } },
  { id: 'logistics', name: { en: 'Logistics and supply chain', ar: 'اللوجستك وسلاسل الإمداد' }, note: { en: 'Shipment visibility, warehouse operations and freight matching.', ar: 'وضوح الشحنات وتشغيل المستودعات ومطابقة الحمولات.' } },
  { id: 'ecommerce', name: { en: 'Enterprise e-commerce', ar: 'التجارة الإلكترونية المؤسسية' }, note: { en: 'Stores and marketplaces that hold up under campaigns and audit.', ar: 'متاجر وأسواق تصمد أمام الحملات والتدقيق.' } },
  { id: 'proptech', name: { en: 'PropTech and real estate', ar: 'التقنية العقارية والعقار' }, note: { en: 'Listings, contracts and brokerage inside sector rules.', ar: 'الإعلانات والعقود والوساطة داخل قواعد القطاع.' } },
  { id: 'insurtech', name: { en: 'InsurTech and insurance', ar: 'تقنية التأمين والتأمين' }, note: { en: 'Quote, issue and claims inside the journeys customers already use.', ar: 'التسعير والإصدار والمطالبات داخل رحلات يستخدمها العميل أصلا.' } },
  { id: 'healthtech', name: { en: 'HealthTech', ar: 'التقنية الصحية' }, note: { en: 'Appointments, records and cover with privacy designed in.', ar: 'المواعيد والسجلات والتغطية مع خصوصية مصممة من الأساس.' } },
  { id: 'fintech', name: { en: 'FinTech and open banking', ar: 'التقنية المالية والمصرفية المفتوحة' }, note: { en: 'Wallets, collection, settlement and account data with consent.', ar: 'المحافظ والتحصيل والتسوية وبيانات الحساب بإذن العميل.' } },
  { id: 'automotive', name: { en: 'Automotive', ar: 'السيارات' }, note: { en: 'Escrow, insurance and ownership transfer in one ordered journey.', ar: 'الضمان والتأمين ونقل الملكية في رحلة واحدة مرتبة.' } }
];

/* Expertise fields drawn from live venture work. Presented as depth of
   expertise, never as offers or a price list. */
const expertiseFields = [
  { en: 'Digital platform development', ar: 'بناء المنصات الرقمية' },
  { en: 'Operations automation', ar: 'أتمتة العمليات' },
  { en: 'Integration and connectivity', ar: 'الربط والتكامل' },
  { en: 'Existing-system modernisation', ar: 'تطوير الأنظمة القائمة' },
  { en: 'Scale and growth readiness', ar: 'التوسع والجاهزية للنمو' },
  { en: 'Agentic-economy readiness', ar: 'جاهزية اقتصاد الوكلاء' }
];

/* Capability themes: depth of expertise, complete and explicit.
   Themes only: no employers, titles, dates or employment metrics. */
const capabilityThemes = [
  { en: 'Insurance operations and claims', ar: 'عمليات التأمين والمطالبات' },
  { en: 'Insurance brokerage and embedded cover', ar: 'وساطة التأمين والتأمين المدمج' },
  { en: 'Logistics, fleets and warehouses', ar: 'اللوجستك والأساطيل والمستودعات' },
  { en: 'Automotive marketplaces and purchase journeys', ar: 'أسواق السيارات ورحلة الشراء' },
  { en: 'FinTech and open banking', ar: 'التقنية المالية والمصرفية المفتوحة' },
  { en: 'Payments, escrow, split and settlement', ar: 'المدفوعات والضمان والتقسيم والتسوية' },
  { en: 'Product and platform leadership', ar: 'قيادة المنتج والمنصة' },
  { en: 'Digital transformation', ar: 'التحول الرقمي' },
  { en: 'Operations governance and KPI frameworks', ar: 'حوكمة التشغيل وأطر مؤشرات الأداء' },
  { en: 'Business development and partnerships', ar: 'تطوير الأعمال والشراكات' },
  { en: 'Government and financial integrations', ar: 'التكامل مع الجهات الحكومية والمالية' },
  { en: 'Compliance, KYC, KYB and KYA', ar: 'الامتثال والتحقق من العميل والمنشأة والوكيل' },
  { en: 'AML, sanctions and risk screening', ar: 'مكافحة غسل الأموال والعقوبات وفحص المخاطر' },
  { en: 'AI operations automation and agents', ar: 'أتمتة العمليات بالذكاء الاصطناعي والوكلاء' },
  { en: 'Agentic-economy and agent readiness', ar: 'اقتصاد الوكلاء والجاهزية لهم' },
  { en: 'Digital platform development', ar: 'بناء المنصات الرقمية' },
  { en: 'Existing-system modernisation', ar: 'تطوير الأنظمة القائمة' },
  { en: 'Integration, APIs and connectivity', ar: 'الربط والتكامل وواجهات البرمجة' },
  { en: 'Scale and growth readiness', ar: 'التوسع والجاهزية للنمو' },
  { en: 'Blockchain, encryption and digital assets', ar: 'البلوك تشين والتشفير والأصول الرقمية' }
];

const projects = [
  { id: 'nx', engine: 'agentic', primary: true, url: 'https://nx.sa',
    name: { en: 'NX', ar: 'NX' },
    tagline: { en: 'The live venture behind this expertise', ar: 'المشروع الحي خلف هذه الخبرة' },
    body: { en: 'NX is the live venture where this expertise is exercised daily: digital platform development, operations automation, integration and connectivity, existing-system modernisation, scale and growth readiness, and agentic-economy readiness, across ten sectors.',
            ar: 'NX هو المشروع الحي الذي تمارس فيه هذه الخبرة يوميا: بناء المنصات الرقمية، وأتمتة العمليات، والربط والتكامل، وتطوير الأنظمة القائمة، والتوسع والجاهزية للنمو، وجاهزية اقتصاد الوكلاء، عبر عشرة قطاعات.' },
    status: { en: 'Live platform', ar: 'منصة تعمل الآن' } },
  { id: 'orbit', engine: 'agentic', primary: true, url: 'https://orbit.nx.sa',
    name: { en: 'Orbit', ar: 'Orbit' },
    tagline: { en: 'Full automation for digital products and services', ar: 'أتمتة كاملة للمنتجات والخدمات الرقمية' },
    body: { en: 'Orbit is a full operating platform for digital products and services: catalogue and subscriptions, orders and payment, client accounts with strict isolation, content and blog, social publishing, analytics, and MCP connections that let agents work inside set permissions. Each client sees only their own world.',
            ar: 'Orbit منصة تشغيل كاملة للمنتجات والخدمات الرقمية: كتالوج واشتراكات، وطلبات ودفع، وحسابات عملاء بعزل صارم، ومحتوى ومدونة، ونشر تواصل، وإحصائيات، ووصلات MCP يعمل بها الوكلاء داخل صلاحيات محددة. وكل عميل يشاهد عالمه فقط.' },
    status: { en: 'Live platform', ar: 'منصة تعمل الآن' } },
  { id: 'business-hub', engine: 'agentic', primary: true,
    name: { en: 'Business Hub', ar: 'Business Hub' },
    tagline: { en: 'The establishment’s automated front, and the operation behind it', ar: 'واجهة المنشأة المؤتمتة، والتشغيل الذي خلفها' },
    body: { en: 'Business Hub is the automated front of the establishment: the website and presence customers meet, with requests and bookings, payments, automatic blog and social publishing, replies and follow-up, and reports, all running in one system around the clock under settings the owner chose.',
            ar: 'Business Hub هو واجهة المنشأة المؤتمتة: الموقع والحضور الذي يقابل العميل، ومعه الطلبات والحجوزات والمدفوعات ونشر المدونة والتواصل تلقائيا والردود والمتابعة والتقارير، كلها في نظام واحد يعمل ليل نهار وفق إعدادات اختارها المالك.' },
    status: { en: 'Live platform', ar: 'منصة تعمل الآن' } },
  { id: 'nx-trust', engine: 'trust', primary: true,
    name: { en: 'NX Trust', ar: 'NX Trust' },
    tagline: { en: 'Verification that also reads how parties connect', ar: 'تحقق يقرأ أيضا صلة الأطراف ببعضها' },
    body: { en: 'Before money moves, NX Trust checks who is on the other side: identity (KYC), company registration and ownership (KYB), agent identity and authority (KYA), and IBAN ownership through official channels and licensed providers, as each sector requires, plus AML, sanctions and PEP screening. It also surfaces intersections during verification, such as one customer behind two companies or one IBAN shared across several companies, so the decision rests on the full relationship picture.',
            ar: 'قبل أن يتحرك المال، يفحص NX Trust من هو الطرف الثاني: الهوية (KYC)، وسجل الشركة وملكيتها (KYB)، وهوية الوكيل وصلاحيته (KYA)، وملكية الآيبان عبر القنوات الرسمية والمزودين المرخصين بحسب متطلبات كل قطاع، إضافة إلى فحص غسل الأموال والعقوبات وذوي المناصب الحساسة. ويكتشف أيضا التقاطعات أثناء التحقق، كعميل واحد خلف شركتين أو آيبان مشترك بين عدة شركات، فتستند النتيجة إلى صورة العلاقات كاملة.' },
    status: { en: 'Live capability', ar: 'قدرة تعمل الآن' } },
  { id: 'nx-agent-ready', engine: 'agent-ready', primary: false,
    name: { en: 'NX Agent-Ready', ar: 'NX Agent-Ready' },
    tagline: { en: 'Preparing establishments to accept agents as customers', ar: 'تجهيز المنشآت لقبول الوكلاء عملاء' },
    body: { en: 'Live work on the agent trust layer: KYA verification of agent identity, owner and authority, permission scope, human approval for binding steps, and a complete audit record for every agent transaction.',
            ar: 'عمل حي على طبقة ثقة الوكلاء: التحقق من الوكيل KYA بهويته ومالكه وصلاحيته، ونطاق الإذن، واعتماد الإنسان للخطوات الملزمة، وسجل تدقيق كامل لكل معاملة وكيل.' },
    status: { en: 'Live capability', ar: 'قدرة تعمل الآن' } },
  { id: 'ibp', engine: 'platforms', primary: false,
    name: { en: 'IBP', ar: 'IBP' },
    tagline: { en: 'Insurance brokerage, quote to policy', ar: 'وساطة تأمين، من التسعير إلى الوثيقة' },
    body: { en: 'Brokers and partners quote, issue and service policies in one workflow. Cover can also be issued inside another journey, for example while a customer is buying a car, so they never leave to buy insurance elsewhere.',
            ar: 'الوسطاء والشركاء يسعرون ويصدرون ويخدمون الوثائق في سير عمل واحد. ويمكن إصدار التغطية داخل رحلة أخرى، كما عند شراء العميل سيارة، فلا يحتاج إلى الخروج لشراء التأمين من مكان آخر.' },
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
    name: { en: 'Strategic partnerships', ar: 'شراكات استراتيجية' },
    headline: { en: 'A strategic partnership, built on complementary strengths.', ar: 'شراكة استراتيجية تقوم على تكامل نقاط القوة.' },
    body: { en: 'You bring the market, a licence, or customers you can already reach. I bring the platform, the compliance design and the day-to-day operating setup. This works best in verification, payments and other regulated sectors, because that is where I already have working pieces.',
            ar: 'يقدم الشريك السوق أو الترخيص أو قاعدة عملاء قائمة، وتقدم الخبرة هنا المنصة وتصميم الامتثال وإعداد التشغيل اليومي. ويكون الأثر أوضح في التحقق والمدفوعات والقطاعات المنظمة، حيث توجد أجزاء تعمل فعليا.' },
    cta: { en: 'Introduce the partnership', ar: 'التعريف بالشراكة' } },
  { id: 'market-entry',
    name: { en: 'Saudi and Gulf market entry', ar: 'دخول سوق السعودية والخليج' },
    headline: { en: 'Coming to the Gulf? Sort the rules before you launch.', ar: 'قادم إلى الخليج؟ رتب الجانب التنظيمي قبل الإطلاق.' },
    body: { en: 'Foreign platforms usually stall on the same things here: identity checks, local payments, sector rules, and how business actually gets done. I build those parts every day, and I have shipped inside this rulebook. You get someone on the ground in Riyadh who has shipped inside this rulebook.',
            ar: 'تتعثر المنصات القادمة من الخارج عادة في الأمور نفسها: التحقق من الهوية، والمدفوعات المحلية، وقواعد القطاع، وطريقة إنجاز العمل فعليا. وهذه الأجزاء مجال عمل يومي هنا، مع منتجات أطلقت داخل هذه القواعد ومعرفة بالسوق من الداخل.' },
    cta: { en: 'Introduce your market entry', ar: 'التعريف بخطة الدخول' } },
  { id: 'transform',
    name: { en: 'Operational transformation', ar: 'التحول التشغيلي' },
    headline: { en: 'Replace repeated manual work with a system.', ar: 'استبدل العمل اليدوي المتكرر بنظام يعمل عنك.' },
    body: { en: 'If your team retypes the same requests, chases bookings and reconciles payments by hand, that work can move into one platform. Agents carry the routine load. Your people keep the decisions, and every step leaves a record.',
            ar: 'حين يعيد الفريق كتابة الطلبات نفسها ويلاحق الحجوزات ويطابق المدفوعات يدويا، يمكن نقل هذا العمل إلى منصة واحدة. يتولى الوكلاء الأعمال الروتينية، ويحتفظ الفريق بالقرارات، وتترك كل خطوة سجلا.' },
    cta: { en: 'Introduce the operation', ar: 'التعريف بالتشغيل' } },
  { id: 'collaboration',
    name: { en: 'Product and platform collaboration', ar: 'تعاون في بناء منتج ومنصة' },
    headline: { en: 'Collaboration on a defined product or platform challenge.', ar: 'تعاون على تحد محدد في منتج أو منصة.' },
    body: { en: 'A verification flow that loses customers. A payment design for a marketplace. An agent setup, or a regulated launch with a deadline. We agree the scope, work on it together, and finish with something live that your customers can use.',
            ar: 'خطوات تحقق تخسرك عملاء. تصميم مدفوعات لسوق إلكتروني. إعداد وكلاء، أو إطلاق منظم له موعد نهائي. نتفق على النطاق، ونشتغل عليه معا، وننتهي بشيء يعمل ويستخدمه عملاؤك.' },
    cta: { en: 'Introduce the product', ar: 'التعريف بالمنتج' } },
  { id: 'service',
    name: { en: 'Service request through NX', ar: 'طلب خدمة عبر NX' },
    headline: { en: 'A defined need, handled through the platforms built for it.', ar: 'احتياج محدد، يعالج عبر المنصات المبنية له.' },
    body: { en: 'For an establishment that needs verification, payments and open banking, procedure automation, or agent readiness, the route is through NX and its live platforms, with a defined scope assessed before any commitment. This is institutional work with a system behind it, not individual execution by the hour.',
            ar: 'للمنشأة التي تحتاج تحققا، أو مدفوعات ومصرفية مفتوحة، أو أتمتة إجراءات، أو جاهزية للوكلاء، يكون المسار عبر NX ومنصاتها الحية، بنطاق محدد يدرس قبل أي التزام. هذا عمل مؤسسي خلفه نظام، لا تنفيذ فردي بالساعة.' },
    cta: { en: 'Introduce the request', ar: 'التعريف بالطلب' } },
  { id: 'leadership',
    name: { en: 'Senior leadership mandates', ar: 'مهام قيادية عليا' },
    headline: { en: 'Leadership where platforms, regulation and operations meet.', ar: 'قيادة عند تقاطع المنصات والتنظيم والتشغيل.' },
    body: { en: 'From time to time, I consider senior leadership roles, such as leading a platform, a transformation programme, or a regulated-sector build, when my areas of expertise are central to the role. The scope and timing need to fit well. Every introduction with clear context receives a direct reply.',
            ar: 'أدرس من وقت لآخر مهام قيادية عليا، مثل قيادة منصة أو برنامج تحول أو مشروع في قطاع منظم، عندما تكون مجالات خبرتي أساسية للدور. يجب أن تكون الملاءمة دقيقة من حيث النطاق والتوقيت، وكل تعريف واضح السياق يتلقى ردًا صريحًا.' },
    cta: { en: 'Introduce the mandate', ar: 'التعريف بالمهمة' } },
  { id: 'media',
    name: { en: 'Media presence and speaking', ar: 'حضور إعلامي ومتحدث' },
    headline: { en: 'A considered voice from inside the Saudi market.', ar: 'حضور مدروس من داخل السوق السعودي.' },
    body: { en: 'I speak and write about verification, payments, regulated platforms, and automating operations with AI. I draw on work that is live today and was built in Riyadh. It is useful for audiences building in these sectors.',
            ar: 'أتحدث وأكتب عن التحقق والمدفوعات والمنصات المنظمة وأتمتة العمليات بالذكاء الاصطناعي. أستند إلى عمل قائم اليوم بُني في الرياض، وهو مفيد للجمهور الذي يبني في هذه القطاعات.' },
    cta: { en: 'Introduce the invitation', ar: 'التعريف بالدعوة' } }
];

const nowItems = {
  en: [
    'Advancing KYA verification and agent permission design for establishments entering the agentic economy',
    'Deepening trust, payments and open banking and platform work across ten sectors through NX, Orbit, Business Hub and NX Trust',
    'Writing on verification, the agentic economy and regulated-sector platforms',
    'Considering select strategic partnerships, leadership mandates and media invitations'
  ],
  ar: [
    'تطوير التحقق من الوكيل KYA وتصميم صلاحيات الوكلاء للمنشآت الداخلة إلى اقتصاد الوكلاء',
    'تعميق أعمال الثقة والمدفوعات والمصرفية المفتوحة والمنصات عبر عشرة قطاعات من خلال NX وOrbit وBusiness Hub وNX Trust',
    'الكتابة عن التحقق واقتصاد الوكلاء ومنصات القطاعات المنظمة',
    'دراسة شراكات استراتيجية ومهام قيادية ودعوات إعلامية مختارة'
  ]
};

const homeFaq = [
  { q: { en: 'Who is Waleed Al Harbi?', ar: 'من هو وليد الحربي؟' },
    a: { en: 'Waleed Al Harbi is an expert based in Riyadh. His areas of expertise are trust and compliance, payments and open banking, regulated-sector platforms, AI operations automation, and agentic-economy readiness. NX, Orbit, Business Hub and NX Trust are live today, and his sector experience spans ten sectors from FinTech and InsurTech to logistics and automotive.',
         ar: 'وليد الحربي خبير مقيم في الرياض. مجالات خبرته هي الثقة والامتثال، والمدفوعات والمصرفية المفتوحة، ومنصات القطاعات المنظمة، وأتمتة العمليات بالذكاء الاصطناعي، والجاهزية لاقتصاد الوكلاء. وتعمل NX وOrbit وBusiness Hub وNX Trust اليوم، وتمتد خبرته القطاعية إلى عشرة قطاعات من التقنية المالية وتقنية التأمين إلى اللوجستك والسيارات.' } },
  { q: { en: 'What are KYC, KYB and KYA?', ar: 'ما التحقق من العميل والمنشأة والوكيل؟' },
    a: { en: 'KYC verifies a person and KYB verifies an establishment, through official channels and licensed providers as each sector requires. KYA verifies an agent: its identity, its owner, and the authority it was granted. Together they let an establishment accept agents as customers with clear permission scope and a complete audit record.',
         ar: 'يتحقق KYC من الشخص وKYB من المنشأة عبر القنوات الرسمية والمزودين المرخصين بحسب متطلبات كل قطاع. ويتحقق KYA من الوكيل بهويته ومالكه والصلاحية الممنوحة له. وباجتماعها تستطيع المنشأة قبول الوكلاء عملاء بنطاق إذن واضح وسجل تدقيق كامل.' } },
  { q: { en: 'What kinds of opportunities does he consider?', ar: 'ما أنواع الفرص التي يدرسها؟' },
    a: { en: 'A small number at a time, considered selectively: strategic partnerships, Saudi and Gulf market entry, operational transformation, product and platform collaboration, senior leadership mandates, and media presence and speaking. Introductions with clear context receive a direct reply.',
         ar: 'عدد محدود في كل مرة يدرس بانتقائية: شراكات استراتيجية، ودخول السوق السعودي والخليجي، والتحول التشغيلي، وتعاون في بناء منتج ومنصة، ومهام قيادية عليا، وحضور إعلامي ومتحدث. والتعريفات واضحة السياق تتلقى ردا صريحا.' } },
  { q: { en: 'Can an establishment request a service?', ar: 'هل تستطيع منشأة طلب خدمة؟' },
    a: { en: 'Yes, through NX and its live platforms, for verification, payments and open banking, procedure automation, or agent readiness. The request is introduced with its scope and context, assessed, and answered clearly on fit and next steps.',
         ar: 'نعم، عبر NX ومنصاتها الحية، في التحقق أو المدفوعات والمصرفية المفتوحة أو أتمتة الإجراءات أو الجاهزية للوكلاء. يعرف الطلب بنطاقه وسياقه، ويدرس، ويتلقى ردا واضحا في الملاءمة والخطوات التالية.' } },
  { q: { en: 'How is an opportunity introduced?', ar: 'كيف تعرف الفرصة؟' },
    a: { en: 'Through the contact page, briefly and with its type selected, so it arrives with context. Every introduction is reviewed personally. The agent on this site answers basic questions first, from approved material.',
         ar: 'عبر صفحة التواصل، باختصار ومع اختيار نوعها، حتى تصل مع سياقها. ويراجع كل تعريف شخصيا. ويمكن قبل ذلك سؤال وكيل الموقع عن الأمور الأساسية من محتوى معتمد.' } }
];

const focusCopy = {
  partnership: {
    status: { en: 'Strategic opportunities considered selectively', ar: 'فرص استراتيجية تدرس بانتقائية' },
    headline: { en: 'Strategic partnerships, market entry, leadership mandates. A small number at a time.', ar: 'شراكات استراتيجية ودخول أسواق ومهام قيادية. عدد محدود في كل مرة.' }
  },
  building: {
    status: { en: 'Live ventures: NX, Orbit, Business Hub, NX Trust', ar: 'مشاريع حية: NX وOrbit وBusiness Hub وNX Trust' },
    headline: { en: 'Live platforms, built in Riyadh and used beyond it.', ar: 'منصات تعمل اليوم، بنيت في الرياض وتصل إلى خارجها.' }
  },
  visibility: {
    status: { en: 'Writing and speaking on trust, payments and the agentic economy', ar: 'كتابة وحديث عن الثقة والمدفوعات واقتصاد الوكلاء' },
    headline: { en: 'Notes from regulated platforms, verification and agent readiness.', ar: 'ملاحظات من المنصات المنظمة والتحقق والجاهزية للوكلاء.' }
  }
};

module.exports = { profile, capabilities, sectors, expertiseFields, capabilityThemes, projects, doors, nowItems, homeFaq, focusCopy };
