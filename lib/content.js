'use strict';
/* waleed.in: single approved content source for the public site.
   Positioning: co-founder and leader across four groups of expertise. Show the work
   running. Open to serious opportunities.
   No portrait, no employment framing, no employer names on public pages. */

const profile = {
  name: { en: 'Waleed Al Harbi', ar: 'وليد الحربي' },
  city: { en: 'Riyadh, Saudi Arabia', ar: 'الرياض، السعودية' },
  email: 'w@waleed.in',
  phone: '+966570009449', // vCard only; never rendered as page text
  heroBio: {
    en: 'I lead products and operating systems in regulated sectors, with a focus on the agent economy and preparing establishments for it.',
    ar: 'أقود منتجات وأنظمة تشغيل في قطاعات منظمة، وأهتم باقتصاد الوكلاء وجاهزية المنشآت له.'
  },
  positioning: {
    en: 'Co-founder of NX Solutions in Riyadh. He leads product, operations and transformation, and builds platforms for regulated sectors.',
    ar: 'شارك في تأسيس NX Solutions في الرياض. يقود المنتج والتشغيل والتحول، ويبني منصات للقطاعات المنظمة.'
  },
  description: {
    en: 'Waleed co-founded NX Solutions, where he has worked on building the team and the products and technical solutions that help companies and establishments, through platform building, operations automation, technical integration with government systems, compliance, modernisation and scale, in addition to strategic partnerships with government organisations and companies. He leads its product, operations and business development. His work covers building and modernising platforms, connecting them to government and financial systems, verification and payments, and automating operations with AI agents. Most of this work has been in insurance, logistics, automotive, property and finance, with further application in health, commerce and on-demand services. He is now preparing establishments to deal with customer agents. Serious leadership mandates, partnerships and training invitations are welcome.',
    ar: 'شارك وليد في تأسيس NX Solutions، وعمل فيها على تشكيل الفريق وبناء المنتجات والحلول التقنية التي تساعد الشركات والمنشآت، عبر بناء المنصات وأتمتة العمليات والربط التقني مع الأنظمة الحكومية والامتثال والتطوير والتوسع، إضافة إلى الشراكات الاستراتيجية مع الجهات الحكومية والشركات. ويقود منتجها وتشغيلها وتطوير أعمالها. يشمل عمله بناء المنصات وتطوير القائم منها، وربطها بالأنظمة الحكومية والمالية، والتحقق والمدفوعات، وأتمتة العمليات بوكلاء الذكاء الاصطناعي. وأكثر هذا العمل في التأمين واللوجستك والسيارات والعقار والمالية، مع تطبيق أيضا في الصحة والتجارة وخدمات الطلب عند الحاجة. ويجهز اليوم المنشآت للتعامل مع وكلاء العملاء. ويرحب بالمهام القيادية والشراكات ودعوات التدريب الجادة.'
  }
};

const capabilities = [
  {
    id: 'leadership',
    name: { en: 'Product, Operations and Transformation Leadership', ar: 'قيادة المنتج والتشغيل والتحول' },
    tagline: { en: 'From a hard operational problem to a system people actually run.', ar: 'من مشكلة تشغيل صعبة إلى نظام يعمل به الناس فعلا.' },
    answer: {
      en: 'Waleed co-founded NX Solutions, where he has worked on building the team and the products and technical solutions that help companies and establishments, through platform building, operations automation, technical integration with government systems, compliance, modernisation and scale, in addition to strategic partnerships with government organisations and companies. He leads product, operations and business development there. The pattern of the work: find where an operation loses time or money, decide what the product must do about it, build or reshape the system, then run it with measures the owner can read. Insurance claims, car purchase journeys, freight and brokerage are the grounds where this has been done, not in presentations but in live operations with regulators, partners and customers attached.',
      ar: 'شارك وليد في تأسيس NX Solutions، وعمل فيها على تشكيل الفريق وبناء المنتجات والحلول التقنية التي تساعد الشركات والمنشآت، عبر بناء المنصات وأتمتة العمليات والربط التقني مع الأنظمة الحكومية والامتثال والتطوير والتوسع، إضافة إلى الشراكات الاستراتيجية مع الجهات الحكومية والشركات. ويقود فيها المنتج والتشغيل وتطوير الأعمال. وطريقة العمل ثابتة: يحدد أين يخسر التشغيل وقته أو ماله، ويقرر ما يجب أن يفعله المنتج حيال ذلك، ثم يبني النظام أو يعيد تشكيله، ويديره بمؤشرات يقرأها صاحب العمل. طبقت هذه الطريقة في مطالبات التأمين ورحلات شراء السيارات والشحن والوساطة، لا في عروض تقديمية بل في تشغيل قائم تتصل به جهات منظمة وشركاء وعملاء.'
    },
    subfields: [
      { name: { en: 'Product and platform leadership', ar: 'قيادة المنتج والمنصة' }, detail: { en: 'Deciding what to build, in what order, and what to refuse. Roadmaps tied to an operation, not to a feature list.', ar: 'قرار ما يبنى وبأي ترتيب وما يرفض. خطط مرتبطة بالتشغيل، لا بقائمة مزايا.' } },
      { name: { en: 'Operations governance and KPI frameworks', ar: 'حوكمة التشغيل ومؤشرات الأداء' }, detail: { en: 'Who owns each step, how long it may take, and the numbers that show trouble before customers feel it.', ar: 'من صاحب كل خطوة، وكم يجوز أن تستغرق، والأرقام التي تظهر الخلل قبل أن يشعر به العميل.' } },
      { name: { en: 'Digital transformation of manual procedures', ar: 'تحويل الإجراءات اليدوية' }, detail: { en: 'Approvals, documents and follow-up that lived in inboxes and phone calls, rebuilt as one tracked flow.', ar: 'موافقات ومستندات ومتابعة كانت تعيش في البريد والمكالمات، يعاد بناؤها سير عمل واحدا متابعا.' } },
      { name: { en: 'Business development and partnerships', ar: 'تطوير الأعمال والشراكات' }, detail: { en: 'Opening sectors and partners where a platform needs a licence, distribution or local trust to move.', ar: 'فتح قطاعات وشركاء حيث تحتاج المنصة ترخيصا أو توزيعا أو ثقة محلية لتتحرك.' } },
      { name: { en: 'Insurance operations and claims', ar: 'عمليات التأمين والمطالبات' }, detail: { en: 'Claims intake, assessment and settlement run as a measured operation, including clearing accumulated backlogs.', ar: 'استقبال المطالبات وتقييمها وتسويتها تشغيلا مقاسا، ومنه تصفية متراكمات قديمة.' } },
      { name: { en: 'Marketplace and journey design', ar: 'تصميم الأسواق ورحلات الشراء' }, detail: { en: 'The full car purchase journey: reservation, escrow, insurance, financing, inspection, transfer and delivery.', ar: 'رحلة شراء السيارة كاملة: الحجز والضمان والتأمين والتمويل والفحص ونقل الملكية والتسليم.' } }
    ],
    points: [
      { en: 'A mandate starts from the operation: where it leaks, what it costs, who waits', ar: 'تبدأ المهمة من التشغيل: أين التسرب، وكم يكلف، ومن ينتظر' },
      { en: 'Product decisions made with the regulator, the partner and the customer in the room', ar: 'قرارات منتج تتخذ والجهة المنظمة والشريك والعميل حاضرون في الحساب' },
      { en: 'Backlogs treated as a system fault, cleared by redesigning the flow, not by overtime alone', ar: 'المتراكمات تعالج خللا في النظام، وتصفى بإعادة تصميم السير لا بساعات إضافية وحدها' },
      { en: 'Measures an owner reads weekly: cycle time, exceptions, cost per case', ar: 'مؤشرات يقرأها المالك أسبوعيا: زمن الإنجاز والاستثناءات وكلفة الحالة' }
    ],
    proofProject: 'nx',
    evidence: { en: ['Product leadership', 'Operations governance', 'Business development'], ar: ['قيادة المنتج', 'حوكمة التشغيل', 'تطوير الأعمال'] },
    faq: [
      { q: { en: 'What kind of leadership mandate fits?', ar: 'ما نوع المهمة القيادية المناسبة؟' },
        a: { en: 'Leading a platform, a transformation programme, or a build in a regulated sector, where product, operations and compliance have to move together. A real problem and a clear scope matter more than a title.',
             ar: 'قيادة منصة أو برنامج تحول أو بناء في قطاع منظم، حيث يجب أن يتحرك المنتج والتشغيل والامتثال معا. مشكلة حقيقية ونطاق واضح أهم من المسمى.' } },
      { q: { en: 'How does he run an operation?', ar: 'كيف يدير التشغيل؟' },
        a: { en: 'Every step has an owner and a time limit, exceptions surface early, and the weekly numbers show cycle time and cost per case. What can be automated is automated; decisions stay with named people.',
             ar: 'لكل خطوة صاحب وحد زمني، والاستثناءات تظهر مبكرا، وأرقام الأسبوع تبين زمن الإنجاز وكلفة الحالة. ما يمكن أتمتته يؤتمت، وتبقى القرارات عند أشخاص مسمين.' } }
    ]
  },
  {
    id: 'platforms',
    name: { en: 'Platforms, Integration, Modernisation and Scale', ar: 'بناء المنصات والتكامل والتطوير والتوسع' },
    tagline: { en: 'Build it, connect it, improve what exists, prepare it to grow.', ar: 'بناء جديد، وربط بالأنظمة، وتطوير للقائم، وتجهيز للنمو.' },
    answer: {
      en: 'This is the engineering core of NX, and Waleed leads it: building digital platforms from zero, connecting them to government and financial systems, modernising systems that already run a business without stopping it, and preparing a platform to scale or to face investor and partner scrutiny. Regulated sectors are the home ground, insurance, property, logistics, automotive and finance, because there the procedure itself carries legal weight and the system has to get it right every time.',
      ar: 'هذا هو قلب العمل الهندسي في NX ويقوده وليد: بناء منصات رقمية من الصفر، وربطها بالأنظمة الحكومية والمالية، وتطوير أنظمة تدير عملا قائما دون إيقافه، وتجهيز المنصة للتوسع أو لفحص مستثمر وشريك. والقطاعات المنظمة هي الميدان الأصلي، التأمين والعقار واللوجستك والسيارات والمالية، لأن الإجراء فيها له أثر قانوني ويجب أن يصيب النظام في كل مرة.'
    },
    subfields: [
      { name: { en: 'Building platforms', ar: 'بناء المنصات' }, detail: { en: 'Marketplaces, brokerage systems, operating platforms and customer fronts, designed around the procedure they must carry.', ar: 'أسواق وأنظمة وساطة ومنصات تشغيل وواجهات عملاء، تصمم حول الإجراء الذي يجب أن تحمله.' } },
      { name: { en: 'Integration and connectivity', ar: 'الربط والتكامل' }, detail: { en: 'Government and financial systems, insurers, payment providers and sector platforms connected through defined APIs, with failure handling, not hopeful calls.', ar: 'أنظمة حكومية ومالية وشركات تأمين ومزودو دفع ومنصات قطاعية تربط بواجهات محددة ومعالجة للفشل، لا بمحاولات على أمل النجاح.' } },
      { name: { en: 'Modernising existing systems', ar: 'تطوير الأنظمة القائمة' }, detail: { en: 'Replacing the weak parts of a running system in stages, keeping data, customers and ongoing work intact.', ar: 'استبدال أجزاء ضعيفة من نظام يعمل على مراحل، مع بقاء البيانات والعملاء والعمل القائم سليمة.' } },
      { name: { en: 'Scale and growth readiness', ar: 'التوسع والجاهزية للنمو' }, detail: { en: 'Architecture, records and numbers prepared for growth, partnership, investment review or merger questions.', ar: 'بنية وسجلات وأرقام تجهز للنمو والشراكة وفحص الاستثمار وأسئلة الاندماج.' } },
      { name: { en: 'Regulated-sector procedures as systems', ar: 'إجراءات القطاعات المنظمة أنظمة' }, detail: { en: 'Request, verification, approvals, payment or hold, signing, execution, follow-up and audit record in one flow.', ar: 'طلب وتحقق وموافقات ودفع أو حجز وتوقيع وتنفيذ ومتابعة وسجل تدقيق في سير واحد.' } },
      { name: { en: 'Multi-tenant operation', ar: 'تشغيل متعدد العملاء' }, detail: { en: 'Many establishments on one platform, each isolated, as Orbit runs today.', ar: 'منشآت كثيرة على منصة واحدة، كل منها معزولة، كما يعمل Orbit اليوم.' } }
    ],
    points: [
      { en: 'Insurance priced and issued while the customer is buying something else', ar: 'تأمين يسعر ويصدر والعميل يشتري شيئا آخر' },
      { en: 'Property listings under REGA rules, contracts through Ejar', ar: 'إعلانات عقارية تلتزم بقواعد الهيئة العامة للعقار، وعقود عبر إيجار' },
      { en: 'Freight matched to available trucks, shipments followed without phone chains', ar: 'حمولات تطابق مع شاحنات متاحة، وشحنات تتابع دون سلاسل مكالمات' },
      { en: 'A record of every step that a regulator or auditor can follow', ar: 'سجل لكل خطوة تستطيع الجهة المنظمة أو المدقق تتبعه' }
    ],
    proofProject: 'orbit',
    evidence: { en: ['Digital platform development', 'Integration and connectivity', 'Existing-system modernisation', 'Scale and growth readiness'], ar: ['بناء المنصات الرقمية', 'الربط والتكامل', 'تطوير الأنظمة القائمة', 'التوسع والجاهزية للنمو'] },
    faq: [
      { q: { en: 'Build new or improve what exists?', ar: 'بناء جديد أم تطوير القائم؟' },
        a: { en: 'Whichever the operation can bear. A running business is rarely stopped for a rewrite; the weak parts are replaced in stages while customers keep working. New platforms start from the procedure, not from a template.',
             ar: 'ما يتحمله التشغيل. نادرا ما يوقف عمل قائم لإعادة كتابة كاملة، بل تستبدل الأجزاء الضعيفة على مراحل والعملاء يعملون. والمنصات الجديدة تبدأ من الإجراء لا من قالب جاهز.' } },
      { q: { en: 'What does scale readiness cover?', ar: 'ما الذي تشمله الجاهزية للتوسع؟' },
        a: { en: 'Whether the architecture holds more customers, whether records answer an investor or partner review, and whether the numbers describe the operation honestly. It is preparation before the questions arrive.',
             ar: 'هل تتحمل البنية عملاء أكثر، وهل تجيب السجلات عن فحص مستثمر أو شريك، وهل تصف الأرقام التشغيل بصدق. تجهيز قبل أن تصل الأسئلة.' } }
    ]
  },
  {
    id: 'trust',
    name: { en: 'Trust, Compliance, Payments and Open Banking', ar: 'الثقة والامتثال والمدفوعات والمصرفية المفتوحة' },
    tagline: { en: 'Know the other side, then move the money the way the deal requires.', ar: 'اعرف الطرف الثاني، ثم حرك المال كما تتطلب الصفقة.' },
    answer: {
      en: 'Through NX Trust, Waleed builds the checks a platform runs before it trusts a customer, a company or an agent: identity (KYC), registration and owners (KYB), the agent and its authority (KYA), and IBAN ownership, through official channels and licensed providers as each sector requires, with screening for money laundering, sanctions and politically exposed persons. On the money side he designs how payment moves: open banking with consent, one payment split between parties, holds and escrow until a step completes, settlement and reconciliation, and what happens when a payment fails or is disputed.',
      ar: 'من خلال NX Trust يبني وليد الفحوص التي تجريها المنصة قبل أن تثق بعميل أو شركة أو وكيل: الهوية (KYC)، والسجل والملاك (KYB)، والوكيل وصلاحيته (KYA)، وملكية الآيبان، عبر القنوات الرسمية والمزودين المرخصين بحسب متطلبات كل قطاع، مع فحص غسل الأموال والعقوبات وذوي المناصب الحساسة. وفي جانب المال يصمم حركته: مصرفية مفتوحة بإذن العميل، ودفعة تتقسم بين أطراف، وحجز وضمان حتى تكتمل خطوة، وتسوية ومطابقة، ومعالجة فشل الدفع ونزاعاته.'
    },
    subfields: [
      { name: { en: 'Verification design: KYC, KYB, KYA', ar: 'تصميم التحقق من العميل والمنشأة والوكيل' }, detail: { en: 'What is checked, in what order, and what answer the product acts on: accept, refuse, or send to a person for review.', ar: 'ما يفحص وبأي ترتيب، وما الإجابة التي يبني عليها المنتج: قبول أو رفض أو إحالة لمراجعة بشرية.' } },
      { name: { en: 'Risk screening and connected records', ar: 'فحص المخاطر وصلة السجلات' }, detail: { en: 'AML, sanctions and PEP screening, and patterns across records: one customer behind two companies, one IBAN in several.', ar: 'فحص غسل الأموال والعقوبات وذوي المناصب، وأنماط عبر السجلات: عميل خلف شركتين، وآيبان في عدة شركات.' } },
      { name: { en: 'Payments: split, hold, escrow, capture', ar: 'المدفوعات: تقسيم وحجز وضمان وتحصيل' }, detail: { en: 'Money shaped to the deal: marketplaces, car sales, freight and staged work.', ar: 'مال يشكل على مقاس الصفقة: أسواق وبيع سيارات وشحن وعمل على مراحل.' } },
      { name: { en: 'Open banking', ar: 'المصرفية المفتوحة' }, detail: { en: 'Account data and account-to-account payment with the customer’s consent, inside a product people trust.', ar: 'بيانات حساب ودفع من حساب إلى حساب بإذن العميل، داخل منتج يثق به الناس.' } },
      { name: { en: 'Settlement, reconciliation, failure', ar: 'التسوية والمطابقة والفشل' }, detail: { en: 'Matching what was charged with what settled, refunds and disputes handled as designed paths, not surprises.', ar: 'مطابقة المحصل بالمسوى، واسترداد ونزاعات تعالج مسارات مصممة لا مفاجآت.' } },
      { name: { en: 'Blockchain and encryption where they earn it', ar: 'البلوك تشين والتشفير حيث يستحقان' }, detail: { en: 'Shared settlement records and verifiable certificates when several parties must agree on one record.', ar: 'سجلات تسوية مشتركة وشهادات قابلة للتحقق حين يجب أن تتفق أطراف على سجل واحد.' } }
    ],
    points: [
      { en: 'Checks read together, so connections and risk show up early', ar: 'فحوص تقرأ معا فتظهر الصلات والمخاطر مبكرا' },
      { en: 'Only the data a check needs, kept under clear rules', ar: 'لا تجمع إلا بيانات يحتاجها الفحص، وتحفظ بقواعد واضحة' },
      { en: 'Escrow when buyer and seller are strangers and the deal takes days', ar: 'ضمان حين لا يعرف البائع والمشتري بعضهما وتستغرق الصفقة أياما' },
      { en: 'A clear decision for the product, with the record behind it', ar: 'قرار واضح للمنتج، وسجل يقف خلفه' }
    ],
    proofProject: 'nx-trust',
    evidence: { en: ['Trust and compliance design', 'Payments and open banking', 'Integration and connectivity'], ar: ['تصميم الثقة والامتثال', 'المدفوعات والمصرفية المفتوحة', 'الربط والتكامل'] },
    faq: [
      { q: { en: 'What does NX Trust actually verify?', ar: 'ما الذي يتحقق منه NX Trust بالضبط؟' },
        a: { en: 'A person’s identity (KYC), a company’s registration and owners (KYB), an agent’s identity and authority (KYA), and whether an IBAN belongs to the account holder, through official channels and licensed providers as each sector requires, with AML, sanctions and PEP screening.',
             ar: 'هوية الشخص (KYC)، وسجل الشركة وملاكها (KYB)، وهوية الوكيل وصلاحيته (KYA)، وهل الآيبان لصاحب الحساب، عبر القنوات الرسمية والمزودين المرخصين بحسب متطلبات كل قطاع، مع فحص غسل الأموال والعقوبات وذوي المناصب الحساسة.' } },
      { q: { en: 'Why escrow and holds instead of simple checkout?', ar: 'لماذا الضمان والحجز بدل دفع مباشر؟' },
        a: { en: 'A car sale, a property contract and a freight delivery take days. If money waits until transfer or delivery is confirmed, neither side has to trust a stranger, and failure has a designed exit.',
             ar: 'بيع السيارة والعقد العقاري وتسليم الشحنة تستغرق أياما. فإذا انتظر المال حتى يتأكد النقل أو التسليم، لم يحتج طرف إلى الثقة بغريب، وكان للفشل مخرج مصمم.' } }
    ]
  },
  {
    id: 'agentic',
    name: { en: 'Automation and the Agent Economy', ar: 'الأتمتة واقتصاد الوكلاء' },
    tagline: { en: 'Agents inside the operation, and establishments ready for customers’ agents.', ar: 'وكلاء داخل التشغيل، ومنشآت جاهزة لوكلاء عملائها.' },
    answer: {
      en: 'Two sides of one change. Inside the establishment, Waleed puts AI agents to work on routine operations with limits set in advance: each agent prepares, follows up and carries out allowed steps, and stops where a decision would commit the business. Outside, customers are starting to arrive through their own agents, and establishments need to check that agent, set what it may do, and record the transaction. That check is KYA: the agent’s identity, its owner, and the authority the owner gave it. NX runs this way itself, and Business Hub and Orbit carry it to other establishments.',
      ar: 'وجهان لتغير واحد. داخل المنشأة يوظف وليد وكلاء الذكاء الاصطناعي في العمليات المتكررة بحدود توضع مقدما: يجهز كل وكيل ويتابع وينفذ الخطوات المسموحة، ويتوقف عند قرار يلزم المنشأة. وخارجها بدأ العملاء يصلون عبر وكلائهم، وتحتاج المنشأة إلى فحص ذلك الوكيل وتحديد ما يجوز له وتسجيل المعاملة. وهذا الفحص هو KYA: هوية الوكيل ومالكه والصلاحية التي منحها إياه. تعمل NX نفسها بهذه الطريقة، ويحملها Business Hub وOrbit إلى منشآت أخرى.'
    },
    subfields: [
      { name: { en: 'Operations automation', ar: 'أتمتة العمليات' }, detail: { en: 'Requests, bookings, payments, content and follow-up carried by agents inside owner-set rules.', ar: 'طلبات وحجوزات ومدفوعات ومحتوى ومتابعة يحملها وكلاء داخل قواعد وضعها المالك.' } },
      { name: { en: 'Agent permissions and approval gates', ar: 'صلاحيات الوكلاء وبوابات الاعتماد' }, detail: { en: 'Named tools through MCP, limits per agent, and a person approving anything binding.', ar: 'أدوات مسماة عبر MCP وحدود لكل وكيل، وشخص يعتمد كل ما هو ملزم.' } },
      { name: { en: 'Readiness for customer agents', ar: 'الجاهزية لوكلاء العملاء' }, detail: { en: 'Services, terms and prices written so an agent reads them correctly, and channels an agent can actually use.', ar: 'خدمات وشروط وأسعار مكتوبة بصيغة يقرأها الوكيل صح، وقنوات يستطيع الوكيل استخدامها فعلا.' } },
      { name: { en: 'KYA: verifying the customer’s agent', ar: 'التحقق من وكيل العميل KYA' }, detail: { en: 'Identity, owner and authority checked before the agent books or pays.', ar: 'الهوية والمالك والصلاحية تفحص قبل أن يحجز الوكيل أو يدفع.' } },
      { name: { en: 'Content and social automation', ar: 'أتمتة المحتوى والتواصل' }, detail: { en: 'Articles and posts prepared and scheduled, published only after approval, with a run record.', ar: 'مقالات ومنشورات تجهز وتجدول، ولا تنشر إلا بعد اعتماد، مع سجل تشغيل.' } },
      { name: { en: 'Agent-readable presence', ar: 'حضور يقرأه الوكيل' }, detail: { en: 'Structured facts and MCP tools so other agents find the establishment and get its picture right.', ar: 'حقائق منظمة وأدوات MCP تصل بها وكلاء أخرى إلى المنشأة وتفهم صورتها صح.' } }
    ],
    points: [
      { en: 'An agent for each recurring job, with limits set before it starts', ar: 'وكيل لكل عمل متكرر، بحدود توضع قبل أن يبدأ' },
      { en: 'Binding steps wait for the person responsible, on both sides', ar: 'الخطوات الملزمة تنتظر المسؤول عنها لدى الطرفين' },
      { en: 'Every agent action can be read back afterwards', ar: 'كل فعل للوكيل يمكن الرجوع إليه لاحقا' },
      { en: 'Readiness starts at home: clear terms, connected systems, sound records', ar: 'الجاهزية تبدأ من الداخل: شروط واضحة وأنظمة متصلة وسجلات سليمة' }
    ],
    proofProject: 'business-hub',
    evidence: { en: ['Operations automation', 'Readiness for customer agents', 'Integration and connectivity'], ar: ['أتمتة العمليات', 'الجاهزية لوكلاء العملاء', 'الربط والتكامل'] },
    faq: [
      { q: { en: 'Do agents act without human approval?', ar: 'هل يتصرف الوكلاء دون اعتماد بشري؟' },
        a: { en: 'An agent works inside limits set before it starts. It prepares the work and carries out the steps it is allowed to carry out. A decision that commits the business, pays money out, or speaks in its name is approved by the person responsible for it, before it happens.',
             ar: 'يعمل الوكيل ضمن حدود توضع قبل أن يبدأ. يجهز العمل وينفذ الخطوات المسموحة له، أما القرار الذي يرتب التزاما على المنشأة أو يصرف مبلغا أو يتكلم باسمها فيعتمده المسؤول عنه قبل تنفيذه.' } },
      { q: { en: 'What is KYA, and how does it differ from KYC and KYB?', ar: 'ما KYA وما فرقه عن KYC وKYB؟' },
        a: { en: 'KYC checks a person and KYB an establishment, through official channels and licensed providers as each sector requires. KYA checks the agent above them: its identity, its owner, and the authority the owner gave it.',
             ar: 'يفحص KYC الشخص وKYB المنشأة، عبر القنوات الرسمية والمزودين المرخصين بحسب متطلبات كل قطاع. ويفحص KYA الوكيل فوقهما: هويته ومالكه والصلاحية التي منحها إياه.' } }
    ]
  }
];

/* Sector depth as context for the expertise, not a service catalogue. */
const sectors = [
  { id: 'insurtech', tier: 'lead', name: { en: 'Insurance and InsurTech', ar: 'التأمين وتقنية التأمين' }, note: { en: 'Claims operations, brokerage, embedded cover issued inside other purchases, insurer integrations.', ar: 'عمليات مطالبات ووساطة وتغطية مدمجة تصدر داخل عمليات شراء أخرى، وربط بشركات التأمين.' } },
  { id: 'logistics', tier: 'lead', name: { en: 'Logistics and supply chain', ar: 'اللوجستك وسلاسل الإمداد' }, note: { en: 'Fleets, warehouses, cold chain, freight matching and shipment follow-up.', ar: 'أساطيل ومستودعات وسلسلة تبريد ومطابقة حمولات ومتابعة شحنات.' } },
  { id: 'automotive', tier: 'lead', name: { en: 'Automotive', ar: 'السيارات' }, note: { en: 'Marketplaces and the full purchase journey: escrow, insurance, financing, inspection, transfer, delivery.', ar: 'أسواق ورحلة شراء كاملة: ضمان وتأمين وتمويل وفحص ونقل ملكية وتسليم.' } },
  { id: 'fintech', tier: 'lead', name: { en: 'FinTech and open banking', ar: 'التقنية المالية والمصرفية المفتوحة' }, note: { en: 'Payments, split and escrow, settlement, account data shared with consent.', ar: 'مدفوعات وتقسيم وضمان وتسوية، وبيانات حساب تشارك بإذن صاحبها.' } },
  { id: 'proptech', tier: 'build', name: { en: 'PropTech and real estate', ar: 'التقنية العقارية والعقار' }, note: { en: 'Brokerage listings under REGA rules, rental contracts through Ejar.', ar: 'إعلانات وساطة بقواعد الهيئة العامة للعقار، وعقود إيجار عبر إيجار.' } },
  { id: 'erp', tier: 'build', name: { en: 'Business operating systems (ERP)', ar: 'أنظمة تشغيل الأعمال ERP' }, note: { en: 'Finance, people, stock and reports that agree with each other.', ar: 'مالية وموارد ومخزون وتقارير متفقة مع بعضها.' } },
  { id: 'blockchain', tier: 'build', name: { en: 'Blockchain and digital assets', ar: 'البلوك تشين والأصول الرقمية' }, note: { en: 'Shared settlement records and verifiable certificates, only where they help.', ar: 'سجلات تسوية مشتركة وشهادات قابلة للتحقق، حيث تنفع فعلا.' } },
  { id: 'healthtech', tier: 'apply', name: { en: 'HealthTech', ar: 'التقنية الصحية' }, note: { en: 'Appointments, records and cover, with privacy protected from the start.', ar: 'مواعيد وسجلات وتغطية، وخصوصية محمية من البداية.' } },
  { id: 'ecommerce', tier: 'apply', name: { en: 'Enterprise e-commerce', ar: 'التجارة الإلكترونية المؤسسية' }, note: { en: 'Stores and marketplaces that survive campaigns and audits.', ar: 'متاجر وأسواق تصمد في الحملات وأمام التدقيق.' } },
  { id: 'on-demand', tier: 'apply', name: { en: 'On-demand platforms and dispatch', ar: 'منصات الطلب عند الحاجة والإسناد' }, note: { en: 'Matching, dispatch and pricing for work done on the ground.', ar: 'مطابقة وإسناد وتسعير لعمل ينفذ على الأرض.' } }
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
    tagline: { en: 'Platforms, automation, integration and compliance for companies and establishments', ar: 'منصات وأتمتة وربط وامتثال للشركات والمنشآت' },
    body: { en: 'Waleed co-founded NX Solutions, where he has worked on building the team and the products and technical solutions that help companies and establishments, through platform building, operations automation, technical integration with government systems, compliance, modernisation and scale, in addition to strategic partnerships with government organisations and companies.',
            ar: 'شارك وليد في تأسيس NX Solutions، وعمل فيها على تشكيل الفريق وبناء المنتجات والحلول التقنية التي تساعد الشركات والمنشآت، عبر بناء المنصات وأتمتة العمليات والربط التقني مع الأنظمة الحكومية والامتثال والتطوير والتوسع، إضافة إلى الشراكات الاستراتيجية مع الجهات الحكومية والشركات.' },
    status: { en: 'Live platform', ar: 'منصة تعمل الآن' },
    role: { en: 'Co-founder; leads product, operations and business development', ar: 'شارك في تأسيسها، ويقود المنتج والتشغيل وتطوير الأعمال' }, problem: { en: 'Establishments needed platforms that carry regulated procedures, not websites', ar: 'منشآت تحتاج منصات تحمل إجراءات منظمة، لا مواقع فقط' }, built: { en: 'NX itself: platform building, integration, automation and agent readiness under one roof', ar: 'NX نفسها: بناء منصات وربط وأتمتة وجاهزية للوكلاء تحت سقف واحد' } },
  { id: 'orbit', engine: 'agentic', primary: true, url: 'https://orbit.nx.sa',
    name: { en: 'Orbit', ar: 'Orbit' },
    tagline: { en: 'Full automation for digital products and services', ar: 'أتمتة كاملة للمنتجات والخدمات الرقمية' },
    body: { en: 'Orbit runs a digital business end to end: products and subscriptions, orders and payment, client accounts kept strictly separate, content and blog, social publishing, and analytics. Agents connect through MCP and work within the permissions they were given. No client ever sees another client’s world.',
            ar: 'يدير Orbit العمل الرقمي من أوله إلى آخره: منتجات واشتراكات، وطلبات ودفع، وحسابات عملاء منفصلة انفصالا تاما، ومحتوى ومدونة، ونشرا في منصات التواصل، وإحصائيات. ويتصل الوكلاء عبر MCP ويعملون ضمن الصلاحيات الممنوحة لهم. ولا يرى أي عميل عالم عميل آخر.' },
    status: { en: 'Live platform', ar: 'منصة تعمل الآن' },
    role: { en: 'Co-founder and product lead', ar: 'شارك في تأسيسه وقائد المنتج' }, problem: { en: 'Digital businesses stitching together store, content, social and analytics tools', ar: 'أعمال رقمية تلصق أدوات متجر ومحتوى وتواصل وإحصائيات ببعضها' }, built: { en: 'One multi-tenant platform: products, orders, payment, content, MCP agents, analytics', ar: 'منصة واحدة متعددة العملاء: منتجات وطلبات ودفع ومحتوى ووكلاء MCP وإحصائيات' } },
  { id: 'business-hub', engine: 'agentic', primary: true,
    name: { en: 'Business Hub', ar: 'Business Hub' },
    tagline: { en: 'The establishment’s automated front, and the operation behind it', ar: 'واجهة المنشأة المؤتمتة، والتشغيل الذي خلفها' },
    body: { en: 'Business Hub is what the customer meets, and the operation behind it: the website and presence, requests and bookings, payments, blog and social posts published on schedule, replies and follow-up, and reports. One system, running around the clock, on settings the owner chose.',
            ar: 'Business Hub هو ما يقابله العميل، والتشغيل الذي يقف خلفه: الموقع والحضور، والطلبات والحجوزات، والمدفوعات، ومقالات ومنشورات تنشر في مواعيدها، وردود ومتابعة، وتقارير. نظام واحد يعمل ليل نهار، وفق إعدادات اختارها المالك.' },
    status: { en: 'Live platform', ar: 'منصة تعمل الآن' },
    role: { en: 'Co-founder and product lead', ar: 'شارك في تأسيسه وقائد المنتج' }, problem: { en: 'Small establishments losing requests between website, messages and manual follow-up', ar: 'منشآت صغيرة تضيع طلباتها بين الموقع والرسائل والمتابعة اليدوية' }, built: { en: 'Automated front and operation: presence, bookings, payments, publishing, replies, reports', ar: 'واجهة وتشغيل مؤتمتان: حضور وحجوزات ومدفوعات ونشر وردود وتقارير' } },
  { id: 'nx-trust', engine: 'trust', primary: true,
    name: { en: 'NX Trust', ar: 'NX Trust' },
    tagline: { en: 'Checks that also notice how parties are connected', ar: 'فحوص تلاحظ أيضا صلة الأطراف ببعضها' },
    body: { en: 'Before money moves, NX Trust checks the other side: identity (KYC), company registration and owners (KYB), an agent’s identity and authority (KYA), and IBAN ownership, through official channels and licensed providers as each sector requires. Names are screened for money laundering, sanctions and politically exposed persons. And because the checks are read together, connections surface: one customer behind two companies, or one IBAN turning up in several.',
            ar: 'قبل أن يتحرك المال، يفحص NX Trust الطرف الثاني: الهوية (KYC)، وسجل الشركة وملاكها (KYB)، وهوية الوكيل وصلاحيته (KYA)، وملكية الآيبان، عبر القنوات الرسمية والمزودين المرخصين بحسب متطلبات كل قطاع. وتفحص الأسماء من غسل الأموال والعقوبات وذوي المناصب الحساسة. ولأن الفحوص تقرأ معا، تظهر الصلات: عميل واحد خلف شركتين، أو آيبان واحد يظهر في عدة شركات.' },
    status: { en: 'Live capability', ar: 'قدرة تعمل الآن' },
    role: { en: 'Co-founder and product lead', ar: 'شارك في تأسيسه وقائد المنتج' }, problem: { en: 'Platforms trusting new customers, companies and agents on thin checks', ar: 'منصات تثق بعملاء وشركات ووكلاء جدد بفحوص رقيقة' }, built: { en: 'Verification layer: KYC, KYB, KYA, IBAN, screening, connected-record patterns', ar: 'طبقة تحقق: KYC وKYB وKYA وآيبان وفحص مخاطر وأنماط صلة السجلات' } },
  { id: 'nx-agent-ready', engine: 'agentic', primary: false,
    name: { en: 'NX Agent-Ready', ar: 'NX Agent-Ready' },
    tagline: { en: 'Preparing establishments to deal with customer agents', ar: 'تجهيز المنشآت للتعامل مع وكلاء العملاء' },
    body: { en: 'Work in progress on the trust layer for agents: checking an agent’s identity, owner and authority (KYA), setting what it may do, approval for binding steps, and a full record of every transaction.',
            ar: 'عمل جار على طبقة الثقة للوكلاء: فحص هوية الوكيل ومالكه وصلاحيته (KYA)، وتحديد ما يجوز له، واعتماد الخطوات الملزمة، وسجل كامل لكل معاملة.' },
    status: { en: 'Live capability', ar: 'قدرة تعمل الآن' },
    role: { en: 'Co-founder and product lead', ar: 'شارك في تأسيسه وقائد المنتج' }, problem: { en: 'Customer agents arriving at establishments with no way to check them', ar: 'وكلاء عملاء يصلون إلى منشآت لا تملك فحصهم' }, built: { en: 'Trust layer for agents: KYA, permission limits, approval, transaction record', ar: 'طبقة ثقة للوكلاء: KYA وحدود إذن واعتماد وسجل معاملة' } },
  { id: 'ibp', engine: 'platforms', primary: false,
    name: { en: 'IBP', ar: 'IBP' },
    tagline: { en: 'Insurance brokerage, quote to policy', ar: 'وساطة تأمين، من التسعير إلى الوثيقة' },
    body: { en: 'Brokers price, issue and service policies in one place. Cover can also be issued inside another purchase, while a customer is buying a car for instance, so they do not have to go elsewhere for insurance.',
            ar: 'يسعر الوسطاء الوثائق ويصدرونها ويخدمونها في مكان واحد. ويمكن إصدار التغطية داخل عملية شراء أخرى، عند شراء سيارة مثلا، فلا يضطر العميل للذهاب إلى مكان آخر من أجل التأمين.' },
    status: { en: 'Capability proof', ar: 'مشروع منجز' },
    role: { en: 'Product and operations lead', ar: 'قائد المنتج والتشغيل' }, problem: { en: 'Brokers pricing and issuing across disconnected tools', ar: 'وسطاء يسعرون ويصدرون عبر أدوات منفصلة' }, built: { en: 'Brokerage system, quote to policy, with embedded cover inside other purchases', ar: 'نظام وساطة من التسعير إلى الوثيقة، بتغطية مدمجة داخل عمليات شراء أخرى' } },
  { id: 'nx-lam', engine: 'platforms', primary: false,
    name: { en: 'NX-LAM', ar: 'NX-LAM' },
    tagline: { en: 'Fleet and warehouse tracking', ar: 'تتبع الأساطيل والمستودعات' },
    body: { en: 'NX-LAM follows vehicles, stock and cold-chain shipments for fleets and warehouses. A manager opens one screen instead of calling drivers to ask where things are.',
            ar: 'يتابع NX-LAM المركبات والمخزون وشحنات سلسلة التبريد للأساطيل والمستودعات. يفتح المدير شاشة واحدة بدل الاتصال بالسائقين للسؤال عن موقع الأشياء.' },
    status: { en: 'Capability proof', ar: 'مشروع منجز' },
    role: { en: 'Product lead', ar: 'قائد المنتج' }, problem: { en: 'Managers phoning drivers to learn where vehicles and stock are', ar: 'مديرون يتصلون بالسائقين لمعرفة مواقع المركبات والمخزون' }, built: { en: 'Fleet, warehouse and cold-chain tracking on one screen', ar: 'تتبع أساطيل ومستودعات وسلسلة تبريد في شاشة واحدة' } },
  { id: 'naqla', engine: 'platforms', primary: false,
    name: { en: 'Naqla', ar: 'نقلة' },
    tagline: { en: 'Matching loads with trucks', ar: 'مطابقة الحمولات مع الشاحنات' },
    body: { en: 'Naqla finds a truck for a load, prices the trip, assigns it and follows delivery. The customer watches the shipment on a screen, without a chain of phone calls.',
            ar: 'تجد نقلة شاحنة للحمولة، وتسعر الرحلة، وتسندها، وتتابع التسليم. ويشاهد العميل شحنته على الشاشة، دون سلسلة مكالمات.' },
    status: { en: 'Capability proof', ar: 'مشروع منجز' },
    role: { en: 'Product lead', ar: 'قائد المنتج' }, problem: { en: 'Loads and empty trucks finding each other by phone', ar: 'حمولات وشاحنات فارغة تبحث عن بعضها بالمكالمات' }, built: { en: 'Matching, pricing, assignment and delivery follow-up for freight', ar: 'مطابقة وتسعير وإسناد ومتابعة تسليم للشحن' } },
  { id: 'real-estate-brokerage', engine: 'platforms', primary: false,
    name: { en: 'Real Estate Brokerage', ar: 'الوساطة العقارية' },
    tagline: { en: 'Listings and contracts that follow REGA and Ejar', ar: 'إعلانات وعقود تلتزم بقواعد الهيئة العامة للعقار وإيجار' },
    body: { en: 'Listings follow REGA rules from the moment they are created, and rental contracts go through Ejar. Nobody re-checks compliance by hand afterwards, because the system only allows the correct path.',
            ar: 'تلتزم الإعلانات بقواعد الهيئة العامة للعقار من لحظة إنشائها، وتمر عقود الإيجار عبر إيجار. ولا يعيد أحد فحص الالتزام يدويا بعد ذلك، لأن النظام لا يسمح إلا بالطريق الصحيح.' },
    status: { en: 'Capability proof', ar: 'مشروع منجز' },
    role: { en: 'Product lead', ar: 'قائد المنتج' }, problem: { en: 'Listings and contracts checked for compliance by hand, after the fact', ar: 'إعلانات وعقود يفحص التزامها يدويا بعد وقوعها' }, built: { en: 'Listings compliant from creation, contracts through Ejar', ar: 'إعلانات ملتزمة من إنشائها، وعقود تمر عبر إيجار' } }
];

const doorGroups = [
  { id: 'leadership', name: { en: 'Senior leadership mandates', ar: 'مهام قيادية عليا' } },
  { id: 'business', name: { en: 'Business partnerships and collaboration', ar: 'شراكات وتعاون تجاري' } },
  { id: 'knowledge', name: { en: 'Knowledge presence and training', ar: 'حضور معرفي وتدريب' } }
];

const doors = [
  { id: 'leadership', group: 'leadership',
    name: { en: 'Senior leadership mandates', ar: 'مهام قيادية عليا' },
    headline: { en: 'I lead platform building and operations change in regulated sectors.', ar: 'أقود بناء المنصات وتحويل التشغيل في القطاعات المنظمة.' },
    body: { en: 'Product, operations, transformation and business development, from the first product decision to a system that runs and can be reviewed. The right mandate starts from a real problem and a clear scope, in insurance, finance, logistics, automotive, property, or a platform entering those worlds. Introduce it with context and the reply will be direct.',
            ar: 'منتج وتشغيل وتحول وتطوير أعمال، من قرار المنتج الأول إلى نظام يعمل ويمكن مراجعته. المهمة المناسبة تبدأ من مشكلة حقيقية ونطاق واضح، في التأمين أو المالية أو اللوجستك أو السيارات أو العقار، أو منصة تدخل هذه العوالم. عرف بها وبسياقها، وسيكون الرد صريحا.' },
    cta: { en: 'Tell me about the mandate', ar: 'حدثني عن المهمة' } },
  { id: 'venture', group: 'business',
    name: { en: 'Strategic partnerships', ar: 'شراكات استراتيجية' },
    headline: { en: 'Partnership in building a business', ar: 'شراكة في بناء عمل' },
    body: { en: 'I come into partnerships on the product, operations and business development side: platforms, automation, integration, compliance, and partnerships with government organisations and companies. The other side brings the market, the licence or the customers.',
            ar: 'أدخل الشراكات من جهة المنتج والتشغيل وتطوير الأعمال: منصات وأتمتة وربط وامتثال وشراكات مع جهات حكومية وشركات. والطرف الآخر يأتي بالسوق أو الترخيص أو العملاء.' },
    cta: { en: 'Let’s talk', ar: 'لنتواصل' } },
  { id: 'market-entry', group: 'business',
    name: { en: 'Saudi and Gulf market entry', ar: 'دخول سوق السعودية والخليج' },
    headline: { en: 'Entering the Gulf? Understand the rules before you launch.', ar: 'تدخل سوق الخليج؟ افهم الأنظمة قبل الإطلاق.' },
    body: { en: 'Platforms coming from outside usually stall in the same places: identity checks, local payments, sector rules, and how business is actually done here. Those are the parts I build, inside these rules, from Riyadh.',
            ar: 'تتعثر المنصات القادمة من الخارج في المواضع نفسها غالبا: التحقق من الهوية، والمدفوعات المحلية، وقواعد القطاع، وطريقة إنجاز العمل هنا فعلا. وهذه هي الأجزاء التي أبنيها، داخل هذه الأنظمة، ومن الرياض.' },
    cta: { en: 'Introduce your market entry', ar: 'التعريف بخطة الدخول' } },
  { id: 'transform', group: 'business',
    name: { en: 'Operational transformation', ar: 'التحول التشغيلي' },
    headline: { en: 'When the same manual work keeps coming back.', ar: 'حين يتكرر العمل اليدوي نفسه.' },
    body: { en: 'If a team retypes the same requests, chases bookings and matches payments by hand, that work belongs in a system. Agents can carry the routine part. People keep the decisions, and every step is recorded.',
            ar: 'إذا كان الفريق يعيد كتابة الطلبات نفسها ويلاحق الحجوزات ويطابق المدفوعات يدويا، فمكان هذا العمل في نظام. يستطيع الوكلاء حمل الجزء المتكرر، وتبقى القرارات للناس، وتسجل كل خطوة.' },
    cta: { en: 'Introduce the operation', ar: 'التعريف بالتشغيل' } },
  { id: 'collaboration', group: 'business',
    name: { en: 'Product and platform collaboration', ar: 'تعاون في بناء منتج ومنصة' },
    headline: { en: 'A defined problem in a product or platform.', ar: 'مشكلة محددة في منتج أو منصة.' },
    body: { en: 'A verification step that loses customers. Payments in a marketplace that do not fit how deals close. Agents that need proper limits, or a regulated launch with a fixed date. The scope is agreed first, as a partnership with a defined outcome.',
            ar: 'خطوة تحقق تخسرك عملاء. أو مدفوعات في سوق إلكتروني لا تناسب طريقة إغلاق الصفقات. أو وكلاء يحتاجون حدودا صحيحة، أو إطلاق في قطاع منظم له موعد ثابت. يتفق على النطاق أولا، شراكة نتيجتها محددة.' },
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
    'Leading NX: platforms, integration, verification, payments and automation across its sectors',
    'Writing about verification, customer agents and platforms in regulated sectors',
    'Open to leadership mandates, partnerships and training invitations'
  ],
  ar: [
    'التحقق من الوكيل KYA وصلاحيات الوكلاء، للمنشآت التي بدأت التعامل مع وكلاء العملاء',
    'قيادة NX: منصات وربط وتحقق ومدفوعات وأتمتة عبر قطاعاتها',
    'أكتب عن التحقق ووكلاء العملاء ومنصات القطاعات المنظمة',
    'مهام قيادية وشراكات ودعوات تدريب'
  ]
};

const homeFaq = [
  { q: { en: 'Who is Waleed Al Harbi?', ar: 'من هو وليد الحربي؟' },
    a: { en: 'Waleed co-founded NX Solutions, where he has worked on building the team and the products and technical solutions that help companies and establishments, through platform building, operations automation, technical integration with government systems, compliance, modernisation and scale, in addition to strategic partnerships with government organisations and companies. He leads its product, operations and business development. NX, Orbit, Business Hub and NX Trust run today. Most of his sector work is in insurance, logistics, automotive and finance, with property, health, commerce and on-demand services behind it.',
         ar: 'شارك وليد في تأسيس NX Solutions، وعمل فيها على تشكيل الفريق وبناء المنتجات والحلول التقنية التي تساعد الشركات والمنشآت، عبر بناء المنصات وأتمتة العمليات والربط التقني مع الأنظمة الحكومية والامتثال والتطوير والتوسع، إضافة إلى الشراكات الاستراتيجية مع الجهات الحكومية والشركات. ويقود منتجها وتشغيلها وتطوير أعمالها. وتعمل NX وOrbit وBusiness Hub وNX Trust اليوم. أكثر عمله القطاعي في التأمين واللوجستك والسيارات والمالية، وخلفه العقار والصحة والتجارة وخدمات الطلب عند الحاجة.' } },
  { q: { en: 'What are KYC, KYB and KYA?', ar: 'ما التحقق من العميل والمنشأة والوكيل؟' },
    a: { en: 'KYC checks a person and KYB checks an establishment, through official channels and licensed providers as each sector requires. KYA checks the agent: who it is, who owns it, and what it was allowed to do. Together they let an establishment deal with customer agents safely, with clear limits and a full record.',
         ar: 'يفحص KYC الشخص ويفحص KYB المنشأة، عبر القنوات الرسمية والمزودين المرخصين بحسب متطلبات كل قطاع. ويفحص KYA الوكيل: من هو، ومن يملكه، وما الذي سمح له بفعله. وبذلك تستطيع المنشأة التعامل مع وكلاء العملاء بأمان، بحدود واضحة وسجل كامل.' } },
  { q: { en: 'What kinds of opportunities does he consider?', ar: 'ما أنواع الفرص التي يدرسها؟' },
    a: { en: 'Senior leadership mandates. A partnership in building a business and other business collaboration, including entering the Saudi and Gulf market, operational transformation, and work on a defined product problem. And lectures, workshops and training. Introduce one with clear context and the reply will be direct.',
         ar: 'مهام قيادية عليا، وشراكة في بناء عمل وتعاون تجاري يشمل دخول السوق السعودي والخليجي والتحول التشغيلي والعمل على مشكلة محددة في منتج، ومحاضرات وورش وتدريب. حدثه عن الفرصة وسياقها بوضوح، وسيكون الرد صريحا.' } },
  { q: { en: 'What does knowledge presence and training include?', ar: 'ما الذي يشمله الحضور المعرفي والتدريب؟' },
    a: { en: 'Lectures, workshops and training for leadership teams and specialists. Each one is shaped around the audience, and the examples come from platforms running today: verification, payments, regulated sectors and customer agents.',
         ar: 'محاضرات وورش وبرامج تدريبية للقيادات والمختصين. تصمم كل مشاركة على الجمهور، وتأتي أمثلتها من منصات تعمل اليوم في التحقق والمدفوعات والقطاعات المنظمة ووكلاء العملاء.' } },
  { q: { en: 'How is an opportunity introduced?', ar: 'كيف تعرف الفرصة؟' },
    a: { en: 'Use the contact page. Keep it brief, choose the type, and give enough context to judge it. Waleed reads every introduction himself. Basic questions can go to the agent on this site first.',
         ar: 'من صفحة التواصل. اكتب باختصار واختر النوع، واذكر من السياق ما يكفي للحكم عليها. يقرأ وليد كل تعريف بنفسه. والأسئلة الأساسية يمكن أن توجه أولا إلى وكيل الموقع.' } },
  { q: { en: 'What leadership scope does he take on?', ar: 'ما نطاق القيادة الذي يتولاه؟' },
    a: { en: 'Product and platform leadership, operations, transformation, or business development, usually where several of them meet. Building from zero and fixing a running operation are both in scope.',
         ar: 'قيادة منتج ومنصة، أو تشغيل، أو تحول، أو تطوير أعمال، وغالبا حيث يجتمع أكثر من واحد منها. البناء من الصفر وإصلاح تشغيل قائم كلاهما داخل النطاق.' } },
  { q: { en: 'What are the limits of a partnership?', ar: 'ما حدود الشراكة؟' },
    a: { en: 'A partnership has a defined scope and a defined outcome, agreed before work starts. Open-ended availability and execution-only work are not the shape of it.',
         ar: 'للشراكة نطاق محدد ونتيجة محددة يتفق عليهما قبل بدء العمل. التوفر المفتوح والتنفيذ وحده ليسا شكلها.' } },
  { q: { en: 'Who is the training for?', ar: 'لمن التدريب؟' },
    a: { en: 'Leadership teams and specialists facing decisions on verification, payments, regulated platforms, automation or customer agents. Sessions are built around the audience, with examples from running platforms.',
         ar: 'للقيادات والمختصين أمام قرارات في التحقق أو المدفوعات أو المنصات المنظمة أو الأتمتة أو وكلاء العملاء. تبنى الجلسات على الجمهور، بأمثلة من منصات تعمل.' } }
];

const focusCopy = {
  partnership: {
    status: { en: 'For serious opportunities', ar: 'للفرص الجادة' },
    headline: { en: 'Partnerships, market entry and leadership mandates.', ar: 'شراكات ودخول أسواق ومهام قيادية.' }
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
