'use strict';
/* waleed.in: single approved content source for the public site.
   Positioning: Waleed as an expert across five areas. Show the work
   running. He considers a small number of opportunities at a time.
   No portrait, no employment framing, no employer names on public pages. */

const profile = {
  name: { en: 'Waleed Al Harbi', ar: 'وليد الحربي' },
  city: { en: 'Riyadh, Saudi Arabia', ar: 'الرياض، السعودية' },
  email: 'w@waleed.in',
  phone: '+966570009449', // vCard only; never rendered as page text
  positioning: {
    en: 'Expert in digital platforms, trust, payments, open banking and customer agents, based in Riyadh.',
    ar: 'خبير في المنصات الرقمية والثقة والمدفوعات والمصرفية المفتوحة ووكلاء العملاء، مقيم في الرياض.'
  },
  description: {
    en: 'Waleed Al Harbi works from Riyadh on the systems regulated businesses depend on: verifying people, companies and agents (KYC, KYB and KYA), payments and open banking, platforms for regulated sectors, and automation that leaves decisions with people. A growing part of the work is preparing establishments to deal with customer agents safely, with clear permissions and a record of every transaction. His experience covers ten sectors, from insurance and logistics to property, health and cars. He considers a small number of leadership mandates, partnerships and training invitations at a time.',
    ar: 'يعمل وليد الحربي من الرياض على الأنظمة التي تعتمد عليها الأعمال المنظمة: التحقق من الأشخاص والمنشآت والوكلاء (KYC وKYB وKYA)، والمدفوعات والمصرفية المفتوحة، ومنصات القطاعات المنظمة، وأتمتة تبقي القرار بيد الإنسان. ويتوسع عمله اليوم في تجهيز المنشآت للتعامل مع وكلاء العملاء بأمان، بصلاحيات واضحة وسجل لكل معاملة. خبرته تمتد إلى عشرة قطاعات، من التأمين واللوجستك إلى العقار والصحة والسيارات. ويدرس عددا محدودا من المهام القيادية والشراكات ودعوات التدريب في كل مرة.'
  }
};

const capabilities = [
  {
    id: 'trust',
    name: { en: 'Trust & Compliance', ar: 'الثقة والامتثال' },
    tagline: { en: 'Know who is on the other side before money moves.', ar: 'اعرف الطرف الثاني قبل أن يتحرك المال.' },
    answer: {
      en: 'Through NX Trust, Waleed builds the checks a platform runs before it trusts a new customer or partner. Is this person who they say they are (KYC)? Is the company registered, and who owns it (KYB)? Does the IBAN belong to the name on the account? The checks run through official channels and licensed providers, as each sector requires, and names are screened for money laundering, sanctions and politically exposed persons. What comes back is a clear answer, and a record of what was checked and when.',
      ar: 'من خلال NX Trust يبني وليد الفحوص التي تجريها المنصة قبل أن تثق بعميل أو شريك جديد. هل هذا الشخص هو فعلا من يقول إنه هو (KYC)؟ هل الشركة مسجلة، ومن يملكها (KYB)؟ وهل الآيبان يعود لصاحب الحساب؟ تجري الفحوص عبر القنوات الرسمية والمزودين المرخصين بحسب متطلبات كل قطاع، وتفحص الأسماء من غسل الأموال والعقوبات وذوي المناصب الحساسة. وتصل النتيجة إجابة واضحة، مع سجل بما فحص ومتى.'
    },
    points: [
      { en: 'Identity check (KYC) for a person, done with their consent and kept in an audit log', ar: 'فحص هوية الشخص (KYC) بموافقته، مع حفظ النتيجة في سجل تدقيق' },
      { en: 'For a company, KYB shows whether its commercial registration is active and who owns it', ar: 'فحص المنشأة KYB يبين هل السجل التجاري ساريا، ومن هم الملاك' },
      { en: 'IBAN check: does this account belong to the name you were given?', ar: 'فحص الآيبان: هل هذا الحساب يعود للاسم الذي وصلك؟' },
      { en: 'AML, sanctions and PEP screening happens during sign-up, not days later', ar: 'فحص غسل الأموال والعقوبات وذوي المناصب الحساسة وقت التسجيل، لا بعد أيام' },
      { en: 'Only the data the check needs is collected, and it is kept under clear rules.', ar: 'لا تجمع إلا البيانات التي يحتاجها الفحص، وتحفظ وفق قواعد واضحة.' },
      { en: 'Checks are read together, so patterns show up: one customer behind two companies, or the same IBAN appearing in several companies', ar: 'تقرأ الفحوص معا فتظهر الصلات: عميل واحد خلف شركتين، أو آيبان واحد يتكرر في عدة شركات' }
    ],
    proofProject: 'nx-trust',
    evidence: { en: ['Integration and connectivity', 'Trust and compliance design'], ar: ['الربط والتكامل', 'تصميم الثقة والامتثال'] },
    faq: [
      { q: { en: 'What does NX Trust actually verify?', ar: 'ما الذي يتحقق منه NX Trust بالضبط؟' },
        a: { en: 'Three things, mainly: a person’s identity (KYC), a company’s registration and owners (KYB), and whether an IBAN belongs to the account holder. Checks run through official channels and licensed providers, as each sector requires, and names are screened for money laundering, sanctions and politically exposed persons. The product gets one clear answer it can act on.',
             ar: 'ثلاثة أمور أساسا: هوية الشخص (KYC)، وسجل الشركة وملاكها (KYB)، وهل الآيبان يعود لصاحب الحساب. تجري الفحوص عبر القنوات الرسمية والمزودين المرخصين بحسب متطلبات كل قطاع، وتفحص الأسماء من غسل الأموال والعقوبات وذوي المناصب الحساسة. وتصل المنتج إجابة واحدة واضحة يبني عليها.' } },
      { q: { en: 'What does it catch beyond a single check?', ar: 'ما الذي يكتشفه فوق الفحص الواحد؟' },
        a: { en: 'It notices when records connect. The same customer behind two companies. One IBAN used by several companies. Read together, the checks show how parties are linked and where the risk sits, instead of stamping one form at a time.',
             ar: 'يلاحظ صلة السجلات ببعضها. العميل نفسه خلف شركتين، أو آيبان واحد تستخدمه عدة شركات. فحين تقرأ الفحوص معا تظهر علاقة الأطراف وموضع الخطر، بدل ختم نموذج واحد في كل مرة.' } },
      { q: { en: 'Can this sit inside an existing product?', ar: 'هل يمكن دمجه داخل منتج قائم؟' },
        a: { en: 'Yes. It fits into sign-up or checkout as an API call. Privacy and record-keeping are handled inside the flow itself, so you do not have to add them later.',
             ar: 'نعم. يربط بخطوة التسجيل أو الدفع عبر واجهة برمجية (API)، وتتم حماية البيانات وحفظ السجل داخل الخطوة نفسها، فلا تضاف لاحقا على عجل.' } }
    ]
  },
  {
    id: 'money',
    name: { en: 'Payments and Open Banking', ar: 'المدفوعات والمصرفية المفتوحة' },
    tagline: { en: 'Split a payment. Hold it. Release it when the deal is done.', ar: 'قسم الدفعة، أو احجزها، وحررها عند إتمام الصفقة.' },
    answer: {
      en: 'Waleed designs how money moves inside a product, and the open-banking connections behind it. One payment can be split between a seller, the platform and a partner. Money can wait in escrow until a car changes hands, or be held and released in stages as work is delivered. And where several parties need to agree on one settlement record, blockchain and encryption can keep that record straight.',
      ar: 'يصمم وليد حركة المال داخل المنتج، ووصلات المصرفية المفتوحة التي تقف خلفها. دفعة واحدة يمكن أن تتقسم بين البائع والمنصة وشريك آخر. ويمكن أن ينتظر المال في حساب ضمان حتى تنتقل ملكية السيارة، أو يحجز ويفرج عنه على مراحل مع تسليم العمل. وحين تحتاج أطراف عدة إلى سجل تسوية واحد تتفق عليه، يحفظ البلوك تشين والتشفير هذا السجل من العبث.'
    },
    points: [
      { en: 'Open-banking products that read account data with the customer’s permission', ar: 'منتجات مصرفية مفتوحة تقرأ بيانات الحساب بإذن العميل' },
      { en: 'One payment, split between seller, platform and partner at checkout', ar: 'دفعة واحدة تتقسم بين البائع والمنصة والشريك وقت الدفع' },
      { en: 'Hold the money first, capture it when the agreed step is finished', ar: 'يحجز المبلغ أولا، ولا يحصل إلا عند إتمام الخطوة المتفق عليها' },
      { en: 'Escrow when buyer and seller are strangers', ar: 'حساب ضمان حين لا يعرف البائع والمشتري بعضهما' },
      { en: 'A shared settlement record where parties must agree, with the sensitive parts encrypted', ar: 'سجل تسوية مشترك حين يجب أن تتفق الأطراف، مع تشفير الأجزاء الحساسة' }
    ],
    proofProject: 'nx',
    evidence: { en: ['Integration and connectivity', 'Digital platform development'], ar: ['الربط والتكامل', 'بناء المنصات الرقمية'] },
    faq: [
      { q: { en: 'Why escrow and holds instead of a simple checkout?', ar: 'لماذا الضمان والحجز بدل دفع مباشر بسيط؟' },
        a: { en: 'Not every deal finishes in one click. A car sale takes days, and so do a property contract and a freight delivery. If the money waits in escrow until transfer or delivery is confirmed, neither side has to trust a stranger.',
             ar: 'ليست كل صفقة تنتهي بضغطة زر. بيع السيارة يستغرق أياما، وكذلك العقد العقاري وتسليم الشحنة. فإذا انتظر المال في حساب ضمان حتى يتأكد نقل الملكية أو التسليم، لم يحتج أي طرف إلى الثقة بغريب.' } },
      { q: { en: 'Where does blockchain genuinely help?', ar: 'أين يفيد البلوك تشين فعلا؟' },
        a: { en: 'When several parties settle with each other and each keeps its own record, arguments follow. One shared record that is hard to alter ends most of them. A simple card payment does not need it, and should not carry it.',
             ar: 'حين تسوي جهات عدة حساباتها وكل جهة تحتفظ بسجلها، يبدأ الخلاف على أي سجل هو الصحيح. سجل مشترك واحد يصعب العبث به يحسم أكثر هذا الخلاف. أما الدفع العادي بالبطاقة فلا يحتاجه، ولا ينبغي أن يحمله.' } }
    ]
  },
  {
    id: 'platforms',
    name: { en: 'Regulated-Sector Platforms', ar: 'منصات القطاعات المنظمة' },
    tagline: { en: 'Old procedures, rebuilt as systems that run in order.', ar: 'إجراءات قديمة يعاد بناؤها أنظمة تعمل بترتيب واضح.' },
    answer: {
      en: 'Some sectors answer to a regulator, and their procedures carry legal weight. Waleed rebuilds those procedures as working systems: the request comes in, identity is checked, approvals follow, money is paid or held, documents are signed, the work is carried out and followed up, and every step leaves a record. Insurance, property, logistics and cars are where this has been done in practice. The sector rules sit inside the flow, so compliance is not a check added at the end.',
      ar: 'بعض القطاعات تخضع لجهة منظمة، وإجراءاتها لها أثر قانوني. يعيد وليد بناء هذه الإجراءات أنظمة تعمل: يصل الطلب، فيتحقق من الهوية، ثم تأتي الموافقات، ويدفع المبلغ أو يحجز، وتوقع المستندات، وينفذ العمل ويتابع، ويترك كل خطوة سجلا. طبق هذا عمليا في التأمين والعقار واللوجستك والسيارات. وقواعد القطاع داخل سير العمل نفسه، فلا يكون الالتزام فحصا يضاف في النهاية.'
    },
    points: [
      { en: 'Insurance priced and issued while the customer is buying something else', ar: 'تأمين يسعر ويصدر والعميل يشتري شيئا آخر' },
      { en: 'Property listings under REGA rules, contracts through Ejar', ar: 'إعلانات عقارية تلتزم بقواعد الهيئة العامة للعقار، وعقود عبر إيجار' },
      { en: 'Shipment tracking, and loads matched to trucks that are actually free', ar: 'متابعة الشحنة لحظة بلحظة، ومطابقة الحمولات مع شاحنات متاحة فعلا' },
      { en: 'The whole procedure in one place, from request to follow-up', ar: 'الإجراء كاملا في مكان واحد، من الطلب إلى المتابعة' },
      { en: 'A record of every step that a regulator or auditor can follow', ar: 'سجل لكل خطوة تستطيع الجهة المنظمة أو المدقق تتبعه' }
    ],
    proofProject: 'ibp',
    evidence: { en: ['Digital platform development', 'Existing-system modernisation', 'Scale and growth readiness'], ar: ['بناء المنصات الرقمية', 'تطوير الأنظمة القائمة', 'التوسع والجاهزية للنمو'] },
    faq: [
      { q: { en: 'What makes a regulated-sector platform different?', ar: 'ما الفرق في منصة قطاع منظم؟' },
        a: { en: 'Every step is read three ways: by the customer, by an auditor, and by the regulator. So the correct path has to be the easy path. If staff can skip a step, one day someone will.',
             ar: 'كل خطوة تقرأ بثلاث عيون: عين العميل، وعين المدقق، وعين الجهة المنظمة. لذلك يجب أن يكون الطريق الصحيح هو الطريق الأسهل. فإذا أمكن تجاوز خطوة، تجاوزها أحدهم يوما ما.' } },
      { q: { en: 'Which sectors has this been proven in?', ar: 'في أي قطاعات طبق هذا فعليا؟' },
        a: { en: 'Insurance brokerage, with cover issued inside other purchases. Real-estate brokerage under REGA, with contracts through Ejar. Logistics and freight. Car transactions where escrow, insurance and ownership transfer happen in the right order. In each case a manual procedure became a system that runs the steps itself.',
             ar: 'وساطة تأمين تصدر فيها التغطية داخل عمليات شراء أخرى. ووساطة عقارية وفق قواعد الهيئة العامة للعقار، بعقود تمر عبر إيجار. ولوجستك وشحن. ومعاملات سيارات يتم فيها الضمان والتأمين ونقل الملكية بالترتيب الصحيح. وفي كل حالة تحول إجراء يدوي إلى نظام يدير خطواته بنفسه.' } }
    ]
  },
  {
    id: 'agentic',
    name: { en: 'AI Operations Automation', ar: 'أتمتة العمليات بالذكاء الاصطناعي' },
    tagline: { en: 'Agents carry the routine work. People keep the decisions.', ar: 'الوكلاء يحملون العمل المتكرر، والقرار يبقى للناس.' },
    answer: {
      en: 'Waleed sets AI agents to work inside real operations, with limits set before they start. Each agent has a defined job and defined permissions. It prepares, follows up and carries out the routine steps, and it stops where a decision would commit the business. That decision stays with the person responsible for it. Everything the agent does is recorded, and the connections to existing systems run through defined interfaces, including MCP.',
      ar: 'يوظف وليد وكلاء الذكاء الاصطناعي داخل التشغيل الفعلي، بحدود توضع قبل أن يبدأوا. لكل وكيل مهمة محددة وصلاحيات محددة. يجهز العمل ويتابع وينفذ الخطوات المتكررة، ويتوقف عند القرار الذي يلزم المنشأة بشيء. فهذا القرار يبقى عند المسؤول عنه. وكل ما يفعله الوكيل مسجل، واتصاله بالأنظمة القائمة يمر عبر واجهات محددة، منها MCP.'
    },
    points: [
      { en: 'An agent for each recurring job, with limits set in advance', ar: 'وكيل لكل عمل متكرر، بحدود توضع من البداية' },
      { en: 'Drafts and follow-ups prepared for a person to review', ar: 'مسودات ومتابعات تجهز ليراجعها المسؤول عنها' },
      { en: 'Through MCP, an agent gets named tools and nothing beyond them', ar: 'عبر MCP يحصل الوكيل على أدوات مسماة، ولا شيء بعدها' },
      { en: 'What the agent did can be read back afterwards', ar: 'ما فعله الوكيل يمكن الرجوع إليه وقراءته لاحقا' },
      { en: 'Limits, approval and a record on every task the agent touches', ar: 'حدود واعتماد وسجل في كل مهمة يمسها الوكيل' }
    ],
    proofProject: 'business-hub',
    evidence: { en: ['Operations automation', 'Integration and connectivity'], ar: ['أتمتة العمليات', 'الربط والتكامل'] },
    faq: [
      { q: { en: 'Do agents act without human approval?', ar: 'هل يتصرف الوكلاء دون اعتماد بشري؟' },
        a: { en: 'An agent works inside limits set before it starts. It prepares the work and carries out the steps it is allowed to carry out. A decision that commits the business, pays money out, or speaks in its name is approved by the person responsible for it, before it happens. That is not a safeguard added later. It is how the work is set up.',
             ar: 'يعمل الوكيل ضمن حدود توضع قبل أن يبدأ. يجهز العمل وينفذ الخطوات المسموحة له، أما القرار الذي يرتب التزاما على المنشأة أو يصرف مبلغا أو يتكلم باسمها فيعتمده المسؤول عنه قبل تنفيذه. وليس هذا احتياطا يضاف لاحقا، بل هو أساس ترتيب العمل من أول يوم.' } },
      { q: { en: 'What is MCP doing here?', ar: 'ما دور MCP هنا؟' },
        a: { en: 'MCP gives an agent a defined way to use real tools. It can read a profile, check whether a partnership fits, or submit a request, and it can do only what it was given permission to do. It does not scrape pages and guess.',
             ar: 'يمنح MCP الوكيل طريقة محددة لاستخدام أدوات حقيقية. يقرأ ملفا، أو يفحص ملاءمة شراكة، أو يرسل طلبا، ولا يفعل إلا ما سمح له به. فلا يكشط الصفحات ويخمن.' } }
    ]
  },
  {
    id: 'agent-ready',
    name: { en: 'Agentic Economy and Agent-Ready', ar: 'اقتصاد الوكلاء والجاهزية لهم' },
    tagline: { en: 'Ready for the customer who arrives through an agent.', ar: 'جاهزية للعميل الذي يصل عبر وكيله.' },
    answer: {
      en: 'Customers are starting to arrive through agents. The agent compares, asks, books and pays, within limits its owner set. Waleed prepares establishments for that customer. KYC verifies the person and KYB the establishment. KYA verifies the agent itself: who it is, who owns it, and what it was authorised to do. Add clear permission limits, approval for binding steps, and a record of the whole transaction, and the establishment can accept the agent’s business with confidence.',
      ar: 'بدأ العملاء يصلون عبر وكلائهم. يقارن الوكيل ويسأل ويحجز ويدفع، ضمن حدود وضعها صاحبه. ويجهز وليد المنشآت لهذا العميل. يتحقق KYC من الشخص وKYB من المنشأة، ويتحقق KYA من الوكيل نفسه: من هو، ومن يملكه، وما الذي سمح له بفعله. فإذا أضيفت حدود واضحة للإذن واعتماد للخطوات الملزمة وسجل كامل للمعاملة، استطاعت المنشأة قبول أعمال الوكيل وهي مطمئنة.'
    },
    points: [
      { en: 'Before it acts, the agent is checked: identity, owner, authority (KYA)', ar: 'قبل أن يتصرف الوكيل يفحص: هويته ومالكه وصلاحيته (KYA)' },
      { en: 'Clear limits on what the agent may see, request, book or pay for', ar: 'حدود واضحة لما يجوز للوكيل الاطلاع عليه أو طلبه أو حجزه أو دفعه' },
      { en: 'Services, terms and prices written so an agent reads them correctly', ar: 'خدمات وشروط وأسعار مكتوبة بصيغة يقرأها الوكيل قراءة صحيحة' },
      { en: 'A binding or expensive step waits for approval, on both sides', ar: 'الخطوة الملزمة أو عالية القيمة تنتظر الاعتماد لدى الطرفين' },
      { en: 'Every transaction can be traced: who authorised it, what was allowed, what happened', ar: 'كل معاملة يمكن تتبعها: من أذن بها، وما سمح به، وما تم فعلا' }
    ],
    proofProject: 'nx-agent-ready',
    evidence: { en: ['Readiness for customer agents', 'Integration and connectivity', 'Trust and compliance'], ar: ['الجاهزية لوكلاء العملاء', 'الربط والتكامل', 'الثقة والامتثال'] },
    faq: [
      { q: { en: 'What is KYA, and how does it differ from KYC and KYB?', ar: 'ما التحقق من الوكيل KYA، وما فرقه عن KYC وKYB؟' },
        a: { en: 'KYC checks a person. KYB checks an establishment. Both run through official channels and licensed providers, as each sector requires. KYA sits above them and checks the agent: its identity, its owner, and the authority the owner gave it. That is how an establishment knows whose instructions it is following.',
             ar: 'يفحص KYC الشخص، ويفحص KYB المنشأة، وكلاهما عبر القنوات الرسمية والمزودين المرخصين بحسب متطلبات كل قطاع. أما KYA فيأتي فوقهما ويفحص الوكيل: هويته ومالكه والصلاحية التي منحها إياه. وبذلك تعرف المنشأة تعليمات من تنفذ.' } },
      { q: { en: 'What does it mean to deal with customer agents?', ar: 'ما معنى التعامل مع وكلاء العملاء؟' },
        a: { en: 'The customer’s agent finds the service, compares the terms, then requests, books and pays, all within limits the customer set. The establishment checks the agent, applies its own rules and records what happened. The customer is still the customer. The agent is simply a verified way of reaching them.',
             ar: 'يجد وكيل العميل الخدمة ويقارن شروطها، ثم يطلب ويحجز ويدفع ضمن حدود وضعها العميل. وتفحص المنشأة الوكيل وتطبق قواعدها وتسجل ما حدث. ويبقى العميل هو العميل، والوكيل مجرد طريق موثق للوصول إليه.' } },
      { q: { en: 'Where should an establishment start?', ar: 'من أين تبدأ المنشأة؟' },
        a: { en: 'At home. Services and terms written clearly, systems that talk to each other, permission rules people understand, and records that hold up. Agent readiness on scattered data and manual exceptions will not last. On a sound operation, it brings in customers the establishment could not reach before.',
             ar: 'من داخلها. خدمات وشروط مكتوبة بوضوح، وأنظمة تتحدث مع بعضها، وقواعد إذن يفهمها الناس، وسجلات تصمد عند المراجعة. فالجاهزية للوكلاء فوق بيانات مبعثرة واستثناءات يدوية لا تدوم، أما فوق تشغيل سليم فتجلب عملاء لم تكن المنشأة تصل إليهم.' } }
    ]
  }
];

/* Sector depth as context for the expertise, not a service catalogue. */
const sectors = [
  { id: 'erp', name: { en: 'Business operating systems (ERP)', ar: 'أنظمة تشغيل الأعمال ERP' }, note: { en: 'Finance, people, stock and reports that agree with each other.', ar: 'مالية وموارد ومخزون وتقارير متفقة مع بعضها.' } },
  { id: 'blockchain', name: { en: 'Blockchain and digital assets', ar: 'البلوك تشين والأصول الرقمية' }, note: { en: 'Shared records and verifiable certificates, used only where they help.', ar: 'سجلات مشتركة وشهادات قابلة للتحقق، حيث تنفع فعلا.' } },
  { id: 'on-demand', name: { en: 'On-demand platforms and dispatch', ar: 'منصات الطلب عند الحاجة والإسناد' }, note: { en: 'Matching, dispatch and pricing for work done on the ground.', ar: 'مطابقة وإسناد وتسعير لعمل ينفذ على الأرض.' } },
  { id: 'logistics', name: { en: 'Logistics and supply chain', ar: 'اللوجستك وسلاسل الإمداد' }, note: { en: 'Knowing where a shipment is, running warehouses, matching freight.', ar: 'معرفة موقع الشحنة، وتشغيل المستودعات، ومطابقة الحمولات.' } },
  { id: 'ecommerce', name: { en: 'Enterprise e-commerce', ar: 'التجارة الإلكترونية المؤسسية' }, note: { en: 'Stores and marketplaces that survive campaigns and audits.', ar: 'متاجر وأسواق تصمد في الحملات وأمام التدقيق.' } },
  { id: 'proptech', name: { en: 'PropTech and real estate', ar: 'التقنية العقارية والعقار' }, note: { en: 'Listings, contracts and brokerage that follow the sector rules.', ar: 'إعلانات وعقود ووساطة تلتزم بقواعد القطاع.' } },
  { id: 'insurtech', name: { en: 'InsurTech and insurance', ar: 'تقنية التأمين والتأمين' }, note: { en: 'Pricing, issuing and claims inside purchases customers already make.', ar: 'تسعير وإصدار ومطالبات داخل عمليات شراء يقوم بها العميل أصلا.' } },
  { id: 'healthtech', name: { en: 'HealthTech', ar: 'التقنية الصحية' }, note: { en: 'Appointments, records and cover, with privacy protected from the start.', ar: 'مواعيد وسجلات وتغطية، وخصوصية محمية من البداية.' } },
  { id: 'fintech', name: { en: 'FinTech and open banking', ar: 'التقنية المالية والمصرفية المفتوحة' }, note: { en: 'Wallets, collection, settlement, and account data shared with consent.', ar: 'محافظ وتحصيل وتسوية، وبيانات حساب تشارك بإذن صاحبها.' } },
  { id: 'automotive', name: { en: 'Automotive', ar: 'السيارات' }, note: { en: 'Escrow, insurance and transfer, in the right order.', ar: 'ضمان وتأمين ونقل ملكية، بالترتيب الصحيح.' } }
];

/* Expertise fields drawn from live venture work. Presented as depth of
   expertise, never as offers or a price list. */
const expertiseFields = [
  { en: 'Digital platform development', ar: 'بناء المنصات الرقمية' },
  { en: 'Operations automation', ar: 'أتمتة العمليات' },
  { en: 'Integration and connectivity', ar: 'الربط والتكامل' },
  { en: 'Existing-system modernisation', ar: 'تطوير الأنظمة القائمة' },
  { en: 'Scale and growth readiness', ar: 'التوسع والجاهزية للنمو' },
  { en: 'Readiness for customer agents', ar: 'الجاهزية لوكلاء العملاء' }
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
  { en: 'Customer agents and readiness for them', ar: 'وكلاء العملاء والجاهزية لهم' },
  { en: 'Digital platform development', ar: 'بناء المنصات الرقمية' },
  { en: 'Existing-system modernisation', ar: 'تطوير الأنظمة القائمة' },
  { en: 'Integration, APIs and connectivity', ar: 'الربط والتكامل وواجهات البرمجة' },
  { en: 'Scale and growth readiness', ar: 'التوسع والجاهزية للنمو' },
  { en: 'Blockchain, encryption and digital assets', ar: 'البلوك تشين والتشفير والأصول الرقمية' }
];

const projects = [
  { id: 'nx', engine: 'agentic', primary: true, url: 'https://nx.sa',
    name: { en: 'NX', ar: 'NX' },
    tagline: { en: 'Where this expertise is put to work every day', ar: 'حيث تعمل هذه الخبرة كل يوم' },
    body: { en: 'NX is where the work happens day to day: building digital platforms, automating operations, connecting systems, improving what already exists, preparing businesses to grow, and getting establishments ready for customer agents. Ten sectors, one way of working.',
            ar: 'في NX يجري العمل يوما بيوم: بناء منصات رقمية، وأتمتة عمليات، وربط أنظمة، وتطوير ما هو قائم، وتجهيز المنشآت للنمو ولاستقبال وكلاء العملاء. عشرة قطاعات، ومنهج واحد.' },
    status: { en: 'Live platform', ar: 'منصة تعمل الآن' } },
  { id: 'orbit', engine: 'agentic', primary: true, url: 'https://orbit.nx.sa',
    name: { en: 'Orbit', ar: 'Orbit' },
    tagline: { en: 'Full automation for digital products and services', ar: 'أتمتة كاملة للمنتجات والخدمات الرقمية' },
    body: { en: 'Orbit runs a digital business end to end: products and subscriptions, orders and payment, client accounts kept strictly separate, content and blog, social publishing, and analytics. Agents connect through MCP and work within the permissions they were given. No client ever sees another client’s world.',
            ar: 'يدير Orbit العمل الرقمي من أوله إلى آخره: منتجات واشتراكات، وطلبات ودفع، وحسابات عملاء منفصلة انفصالا تاما، ومحتوى ومدونة، ونشرا في منصات التواصل، وإحصائيات. ويتصل الوكلاء عبر MCP ويعملون ضمن الصلاحيات الممنوحة لهم. ولا يرى أي عميل عالم عميل آخر.' },
    status: { en: 'Live platform', ar: 'منصة تعمل الآن' } },
  { id: 'business-hub', engine: 'agentic', primary: true,
    name: { en: 'Business Hub', ar: 'Business Hub' },
    tagline: { en: 'The establishment’s automated front, and the operation behind it', ar: 'واجهة المنشأة المؤتمتة، والتشغيل الذي خلفها' },
    body: { en: 'Business Hub is what the customer meets, and the operation behind it: the website and presence, requests and bookings, payments, blog and social posts published on schedule, replies and follow-up, and reports. One system, running around the clock, on settings the owner chose.',
            ar: 'Business Hub هو ما يقابله العميل، والتشغيل الذي يقف خلفه: الموقع والحضور، والطلبات والحجوزات، والمدفوعات، ومقالات ومنشورات تنشر في مواعيدها، وردود ومتابعة، وتقارير. نظام واحد يعمل ليل نهار، وفق إعدادات اختارها المالك.' },
    status: { en: 'Live platform', ar: 'منصة تعمل الآن' } },
  { id: 'nx-trust', engine: 'trust', primary: true,
    name: { en: 'NX Trust', ar: 'NX Trust' },
    tagline: { en: 'Checks that also notice how parties are connected', ar: 'فحوص تلاحظ أيضا صلة الأطراف ببعضها' },
    body: { en: 'Before money moves, NX Trust checks the other side: identity (KYC), company registration and owners (KYB), an agent’s identity and authority (KYA), and IBAN ownership, through official channels and licensed providers as each sector requires. Names are screened for money laundering, sanctions and politically exposed persons. And because the checks are read together, connections surface: one customer behind two companies, or one IBAN turning up in several.',
            ar: 'قبل أن يتحرك المال، يفحص NX Trust الطرف الثاني: الهوية (KYC)، وسجل الشركة وملاكها (KYB)، وهوية الوكيل وصلاحيته (KYA)، وملكية الآيبان، عبر القنوات الرسمية والمزودين المرخصين بحسب متطلبات كل قطاع. وتفحص الأسماء من غسل الأموال والعقوبات وذوي المناصب الحساسة. ولأن الفحوص تقرأ معا، تظهر الصلات: عميل واحد خلف شركتين، أو آيبان واحد يظهر في عدة شركات.' },
    status: { en: 'Live capability', ar: 'قدرة تعمل الآن' } },
  { id: 'nx-agent-ready', engine: 'agent-ready', primary: false,
    name: { en: 'NX Agent-Ready', ar: 'NX Agent-Ready' },
    tagline: { en: 'Preparing establishments to deal with customer agents', ar: 'تجهيز المنشآت للتعامل مع وكلاء العملاء' },
    body: { en: 'Work in progress on the trust layer for agents: checking an agent’s identity, owner and authority (KYA), setting what it may do, approval for binding steps, and a full record of every transaction.',
            ar: 'عمل جار على طبقة الثقة للوكلاء: فحص هوية الوكيل ومالكه وصلاحيته (KYA)، وتحديد ما يجوز له، واعتماد الخطوات الملزمة، وسجل كامل لكل معاملة.' },
    status: { en: 'Live capability', ar: 'قدرة تعمل الآن' } },
  { id: 'ibp', engine: 'platforms', primary: false,
    name: { en: 'IBP', ar: 'IBP' },
    tagline: { en: 'Insurance brokerage, quote to policy', ar: 'وساطة تأمين، من التسعير إلى الوثيقة' },
    body: { en: 'Brokers price, issue and service policies in one place. Cover can also be issued inside another purchase, while a customer is buying a car for instance, so they do not have to go elsewhere for insurance.',
            ar: 'يسعر الوسطاء الوثائق ويصدرونها ويخدمونها في مكان واحد. ويمكن إصدار التغطية داخل عملية شراء أخرى، عند شراء سيارة مثلا، فلا يضطر العميل للذهاب إلى مكان آخر من أجل التأمين.' },
    status: { en: 'Capability proof', ar: 'مشروع منجز' } },
  { id: 'nx-lam', engine: 'platforms', primary: false,
    name: { en: 'NX-LAM', ar: 'NX-LAM' },
    tagline: { en: 'Fleet and warehouse tracking', ar: 'تتبع الأساطيل والمستودعات' },
    body: { en: 'NX-LAM follows vehicles, stock and cold-chain shipments for fleets and warehouses. A manager opens one screen instead of calling drivers to ask where things are.',
            ar: 'يتابع NX-LAM المركبات والمخزون وشحنات سلسلة التبريد للأساطيل والمستودعات. يفتح المدير شاشة واحدة بدل الاتصال بالسائقين للسؤال عن موقع الأشياء.' },
    status: { en: 'Capability proof', ar: 'مشروع منجز' } },
  { id: 'naqla', engine: 'platforms', primary: false,
    name: { en: 'Naqla', ar: 'نقلة' },
    tagline: { en: 'Matching loads with trucks', ar: 'مطابقة الحمولات مع الشاحنات' },
    body: { en: 'Naqla finds a truck for a load, prices the trip, assigns it and follows delivery. The customer watches the shipment on a screen, without a chain of phone calls.',
            ar: 'تجد نقلة شاحنة للحمولة، وتسعر الرحلة، وتسندها، وتتابع التسليم. ويشاهد العميل شحنته على الشاشة، دون سلسلة مكالمات.' },
    status: { en: 'Capability proof', ar: 'مشروع منجز' } },
  { id: 'real-estate-brokerage', engine: 'platforms', primary: false,
    name: { en: 'Real Estate Brokerage', ar: 'الوساطة العقارية' },
    tagline: { en: 'Listings and contracts that follow REGA and Ejar', ar: 'إعلانات وعقود تلتزم بقواعد الهيئة العامة للعقار وإيجار' },
    body: { en: 'Listings follow REGA rules from the moment they are created, and rental contracts go through Ejar. Nobody re-checks compliance by hand afterwards, because the system only allows the correct path.',
            ar: 'تلتزم الإعلانات بقواعد الهيئة العامة للعقار من لحظة إنشائها، وتمر عقود الإيجار عبر إيجار. ولا يعيد أحد فحص الالتزام يدويا بعد ذلك، لأن النظام لا يسمح إلا بالطريق الصحيح.' },
    status: { en: 'Capability proof', ar: 'مشروع منجز' } }
];

const doorGroups = [
  { id: 'leadership', name: { en: 'Senior leadership mandates', ar: 'مهام قيادية عليا' } },
  { id: 'business', name: { en: 'Business partnerships and collaboration', ar: 'شراكات وتعاون تجاري' } },
  { id: 'knowledge', name: { en: 'Knowledge presence and training', ar: 'حضور معرفي وتدريب' } }
];

const doors = [
  { id: 'leadership', group: 'leadership',
    name: { en: 'Senior leadership mandates', ar: 'مهام قيادية عليا' },
    headline: { en: 'Leading where platforms, rules and operations meet.', ar: 'قيادة في النقطة التي تلتقي فيها المنصات والأنظمة والتشغيل.' },
    body: { en: 'Now and then I consider a senior role: leading a platform, a transformation programme, or a build in a regulated sector. It has to be work where my experience is central, and the scope and timing have to fit. Introduce it with clear context and you will get a direct answer.',
            ar: 'أدرس بين حين وآخر مهمة قيادية عليا: قيادة منصة، أو برنامج تحول، أو بناء في قطاع منظم. ويشترط أن تكون خبرتي في صلب العمل، وأن يناسبني النطاق والتوقيت. عرف بالمهمة وسياقها بوضوح، وسيصلك رد صريح.' },
    cta: { en: 'Introduce the mandate', ar: 'التعريف بالمهمة' } },
  { id: 'venture', group: 'business',
    name: { en: 'Strategic partnerships', ar: 'شراكات استراتيجية' },
    headline: { en: 'Partnerships where each side brings what the other lacks.', ar: 'شراكات يقدم فيها كل طرف ما ينقص الطرف الآخر.' },
    body: { en: 'You may have the market, a licence, or customers you can already reach. What I bring is the platform, the compliance design, and an operation that runs day to day. It works best in verification, payments and regulated sectors, where much of the machinery already exists.',
            ar: 'قد يكون عندك السوق أو الترخيص أو عملاء تستطيع الوصول إليهم. وما أقدمه هو المنصة وتصميم الامتثال وتشغيل يدير العمل يوما بيوم. وأوضح ما يكون هذا في التحقق والمدفوعات والقطاعات المنظمة، حيث أكثر الأدوات قائمة وتعمل.' },
    cta: { en: 'Introduce the partnership', ar: 'التعريف بالشراكة' } },
  { id: 'market-entry', group: 'business',
    name: { en: 'Saudi and Gulf market entry', ar: 'دخول سوق السعودية والخليج' },
    headline: { en: 'Entering the Gulf? Understand the rules before you launch.', ar: 'تدخل سوق الخليج؟ افهم الأنظمة قبل الإطلاق.' },
    body: { en: 'Platforms coming from outside usually stall in the same places: identity checks, local payments, sector rules, and how business is actually done here. Those are the parts I build every day, inside these rules, from Riyadh.',
            ar: 'تتعثر المنصات القادمة من الخارج في المواضع نفسها غالبا: التحقق من الهوية، والمدفوعات المحلية، وقواعد القطاع، وطريقة إنجاز العمل هنا فعلا. وهذه هي الأجزاء التي أبنيها كل يوم، داخل هذه الأنظمة، ومن الرياض.' },
    cta: { en: 'Introduce your market entry', ar: 'التعريف بخطة الدخول' } },
  { id: 'transform', group: 'business',
    name: { en: 'Operational transformation', ar: 'التحول التشغيلي' },
    headline: { en: 'When the same manual work keeps coming back.', ar: 'حين يتكرر العمل اليدوي نفسه كل يوم.' },
    body: { en: 'If a team retypes the same requests, chases bookings and matches payments by hand, that work belongs in a system. Agents can carry the routine part. People keep the decisions, and every step is recorded.',
            ar: 'إذا كان الفريق يعيد كتابة الطلبات نفسها ويلاحق الحجوزات ويطابق المدفوعات يدويا، فمكان هذا العمل في نظام. يستطيع الوكلاء حمل الجزء المتكرر، وتبقى القرارات للناس، وتسجل كل خطوة.' },
    cta: { en: 'Introduce the operation', ar: 'التعريف بالتشغيل' } },
  { id: 'collaboration', group: 'business',
    name: { en: 'Product and platform collaboration', ar: 'تعاون في بناء منتج ومنصة' },
    headline: { en: 'A defined problem in a product or platform.', ar: 'مشكلة محددة في منتج أو منصة.' },
    body: { en: 'A verification step that loses customers. Payments in a marketplace that do not fit how deals close. Agents that need proper limits, or a regulated launch with a fixed date. The scope is agreed first, and the work ends with something customers actually use.',
            ar: 'خطوة تحقق تخسرك عملاء. أو مدفوعات في سوق إلكتروني لا تناسب طريقة إغلاق الصفقات. أو وكلاء يحتاجون حدودا صحيحة، أو إطلاق في قطاع منظم له موعد ثابت. يتفق على النطاق أولا، وينتهي العمل بشيء يستخدمه العملاء فعلا.' },
    cta: { en: 'Introduce the product', ar: 'التعريف بالمنتج' } },
  { id: 'media', group: 'knowledge',
    name: { en: 'Knowledge presence and training', ar: 'حضور معرفي وتدريب' },
    headline: { en: 'Lectures and training from work that is running today.', ar: 'محاضرات وتدريب من عمل قائم اليوم.' },
    body: { en: 'Lectures, workshops and training for leadership teams and specialists: verification, payments and open banking, regulated platforms, automation, and readiness for customer agents. Each session is built around the audience and the decisions in front of it, and it draws on platforms that are running now, not theory.',
            ar: 'محاضرات وورش وبرامج تدريبية للقيادات والمختصين في التحقق والمدفوعات والمصرفية المفتوحة والمنصات المنظمة والأتمتة والجاهزية لوكلاء العملاء. تبنى كل مشاركة على الجمهور والقرارات التي أمامه، وتستند إلى منصات تعمل اليوم، لا إلى نظريات.' },
    cta: { en: 'Introduce the invitation', ar: 'التعريف بالدعوة أو البرنامج' } }
];

const nowItems = {
  en: [
    'KYA verification and agent permissions, for establishments starting to deal with customer agents',
    'Trust, payments, open banking and platform work across ten sectors, through NX, Orbit, Business Hub and NX Trust',
    'Writing about verification, customer agents and platforms in regulated sectors',
    'Considering a small number of leadership mandates, partnerships and training invitations'
  ],
  ar: [
    'التحقق من الوكيل KYA وصلاحيات الوكلاء، للمنشآت التي بدأت التعامل مع وكلاء العملاء',
    'أعمال الثقة والمدفوعات والمصرفية المفتوحة والمنصات عبر عشرة قطاعات، من خلال NX وOrbit وBusiness Hub وNX Trust',
    'أكتب عن التحقق ووكلاء العملاء ومنصات القطاعات المنظمة',
    'دراسة عدد محدود من المهام القيادية والشراكات ودعوات التدريب'
  ]
};

const homeFaq = [
  { q: { en: 'Who is Waleed Al Harbi?', ar: 'من هو وليد الحربي؟' },
    a: { en: 'Waleed works from Riyadh on verification, payments and open banking, platforms for regulated sectors, operations automation, and readiness for customer agents. NX, Orbit, Business Hub and NX Trust are running today. His experience covers ten sectors, from finance and insurance to logistics and cars.',
         ar: 'يعمل وليد من الرياض على التحقق والمدفوعات والمصرفية المفتوحة ومنصات القطاعات المنظمة وأتمتة العمليات والجاهزية لوكلاء العملاء. وتعمل NX وOrbit وBusiness Hub وNX Trust اليوم. وتمتد خبرته إلى عشرة قطاعات، من المالية والتأمين إلى اللوجستك والسيارات.' } },
  { q: { en: 'What are KYC, KYB and KYA?', ar: 'ما التحقق من العميل والمنشأة والوكيل؟' },
    a: { en: 'KYC checks a person and KYB checks an establishment, through official channels and licensed providers as each sector requires. KYA checks the agent: who it is, who owns it, and what it was allowed to do. Together they let an establishment deal with customer agents safely, with clear limits and a full record.',
         ar: 'يفحص KYC الشخص ويفحص KYB المنشأة، عبر القنوات الرسمية والمزودين المرخصين بحسب متطلبات كل قطاع. ويفحص KYA الوكيل: من هو، ومن يملكه، وما الذي سمح له بفعله. وبذلك تستطيع المنشأة التعامل مع وكلاء العملاء بأمان، بحدود واضحة وسجل كامل.' } },
  { q: { en: 'What kinds of opportunities does he consider?', ar: 'ما أنواع الفرص التي يدرسها؟' },
    a: { en: 'A small number at a time. Senior leadership mandates. Partnerships and business collaboration, including entering the Saudi and Gulf market, operational transformation, and work on a defined product problem. And lectures, workshops and training. Introduce one with clear context and the reply will be direct.',
         ar: 'عدد محدود في كل مرة. مهام قيادية عليا، وشراكات وتعاون تجاري يشمل دخول السوق السعودي والخليجي والتحول التشغيلي والعمل على مشكلة محددة في منتج، ومحاضرات وورش وتدريب. عرف بفرصة وسياقها بوضوح، وسيكون الرد صريحا.' } },
  { q: { en: 'What does knowledge presence and training include?', ar: 'ما الذي يشمله الحضور المعرفي والتدريب؟' },
    a: { en: 'Lectures, workshops and training for leadership teams and specialists. Each one is shaped around the audience, and the examples come from platforms running today: verification, payments, regulated sectors and customer agents.',
         ar: 'محاضرات وورش وبرامج تدريبية للقيادات والمختصين. تصمم كل مشاركة على الجمهور، وتأتي أمثلتها من منصات تعمل اليوم في التحقق والمدفوعات والقطاعات المنظمة ووكلاء العملاء.' } },
  { q: { en: 'How is an opportunity introduced?', ar: 'كيف تعرف الفرصة؟' },
    a: { en: 'Use the contact page. Keep it brief, choose the type, and give enough context to judge it. Waleed reads every introduction himself. Basic questions can go to the agent on this site first.',
         ar: 'من صفحة التواصل. اكتب باختصار واختر النوع، واذكر من السياق ما يكفي للحكم عليها. يقرأ وليد كل تعريف بنفسه. والأسئلة الأساسية يمكن أن توجه أولا إلى وكيل الموقع.' } }
];

const focusCopy = {
  partnership: {
    status: { en: 'A small number of opportunities at a time', ar: 'عدد محدود من الفرص في كل مرة' },
    headline: { en: 'Partnerships, market entry, leadership mandates. A few at a time.', ar: 'شراكات ودخول أسواق ومهام قيادية. عدد محدود في كل مرة.' }
  },
  building: {
    status: { en: 'Running today: NX, Orbit, Business Hub, NX Trust', ar: 'تعمل اليوم: NX وOrbit وBusiness Hub وNX Trust' },
    headline: { en: 'Platforms built in Riyadh, running today.', ar: 'منصات بنيت في الرياض وتعمل اليوم.' }
  },
  visibility: {
    status: { en: 'Writing and lectures on trust, payments and customer agents', ar: 'كتابة ومحاضرات عن الثقة والمدفوعات ووكلاء العملاء' },
    headline: { en: 'Notes from regulated platforms, verification and customer agents.', ar: 'ملاحظات من المنصات المنظمة والتحقق ووكلاء العملاء.' }
  }
};

module.exports = { profile, capabilities, sectors, expertiseFields, capabilityThemes, projects, doorGroups, doors, nowItems, homeFaq, focusCopy };
