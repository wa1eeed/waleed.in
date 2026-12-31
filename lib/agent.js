'use strict';
/* Deterministic preview agent for waleed.in.
   Retrieval only, over approved capability/project/door/blog content.
   It never commits Waleed to a salary, price, acceptance, or availability,
   and it never surfaces employers, job titles, or employment history.
   Content shapes are read defensively: lib/content.js is being rewritten
   in parallel, so every field may be a string, an {en,ar} pair, or absent. */
const C = require('./content');

/* ---------- defensive localisation helpers ---------- */
function L(v, lang) {
  if (v == null) return '';
  if (typeof v === 'string') return v;
  if (Array.isArray(v)) return v.map(x => L(x, lang)).filter(Boolean).join(' ');
  if (typeof v === 'object') return L(v[lang] ?? v.en ?? v.ar ?? '', lang);
  return String(v);
}
function Llist(v, lang) {
  if (!v) return [];
  if (Array.isArray(v)) return v.map(x => L(x, lang)).filter(Boolean);
  if (typeof v === 'object') return Llist(v[lang] ?? v.en ?? v.ar, lang);
  return [String(v)];
}
const both = v => ({ en: clean(L(v, 'en')), ar: clean(L(v, 'ar')) });
const bothList = v => ({ en: Llist(v, 'en').map(clean).filter(Boolean), ar: Llist(v, 'ar').map(clean).filter(Boolean) });

/* Strip any sentence that names a past employer or a job title, so agent
   answers and machine-readable files stay inside the approved concept
   even if a content field still carries legacy wording. */
const BANNED = /\b(MEDGULF|Al Rajhi Takaful|Director|Chief [A-Za-z]+ Officer|CTO|CEO|COO|Total Loss Manager|Product Director|Head of [A-Z])\b|ميدغلف|الراجحي تكافل|مدير التحول الرقمي|الرئيس التنفيذي|مدير المنتج|مدير الخسارة/;
function clean(text) {
  return String(text || '')
    .split(/(?<=[.!؟?])\s+|\n+/)
    .filter(s => s.trim() && !BANNED.test(s))
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/* ---------- canonical fallback content (approved concept facts) ----------
   Used only when lib/content.js does not yet export the new shapes. */
const FALLBACK_CAPABILITIES = [
  { id: 'trust', name: { en: 'Trust & Compliance', ar: 'الثقة والامتثال' },
    tagline: { en: 'Checking who you are dealing with, through official channels and licensed providers, as each sector requires', ar: 'التحقق من الطرف الآخر عبر القنوات الرسمية والمزودين المرخصين بحسب متطلبات كل قطاع' },
    answer: { en: 'Before a platform lets someone in, it needs to know who they are. Waleed builds that checking layer: identity and company verification (KYC and KYB), commercial registration and IBAN checks through official channels and licensed providers, as each sector requires, and screening for money laundering and sanctions. He also sets the rules around the data, so an automated decision can be traced back later and explained.',
              ar: 'قبل أن تسمح المنصة لأي شخص بالدخول، يجب أن تعرف هويته. يبني وليد أنظمة التحقق هذه، وتشمل التحقق من الهوية والمنشآت، وفحص السجل التجاري والحساب البنكي عبر القنوات الرسمية والمزودين المرخصين بحسب متطلبات كل قطاع، والفحص عن غسل الأموال والعقوبات. كما يضع قواعد التعامل مع البيانات، بحيث يمكن مراجعة أي قرار آلي ومعرفة سببه.' },
    points: { en: ['KYC and KYB checks, plus commercial registration and IBAN verification through official channels and licensed providers, as each sector requires', 'Money-laundering, sanctions and PEP screening during onboarding', 'Data protection and privacy rules built into the workflow, with a record of every decision'],
              ar: ['التحقق من الهوية والمنشآت والسجل التجاري والحساب البنكي عبر القنوات الرسمية والمزودين المرخصين بحسب متطلبات كل قطاع', 'الفحص عن غسل الأموال والعقوبات والأشخاص ذوي المناصب الحساسة أثناء إنشاء الحساب', 'قواعد حماية البيانات والخصوصية داخل إجراءات العمل، مع سجل لكل قرار'] },
    proofProject: 'NX Trust',
    faq: [{ q: { en: 'What does NX Trust verify?', ar: 'ما الذي يتحقق منه NX Trust؟' },
            a: { en: 'NX Trust checks identity and companies (KYC and KYB), commercial registration and IBAN details through official channels and licensed providers, as each sector requires. It also screens for money laundering and sanctions.',
                 ar: 'يتحقق NX Trust من الهوية والمنشآت والسجل التجاري وبيانات الحساب البنكي عبر القنوات الرسمية والمزودين المرخصين بحسب متطلبات كل قطاع، كما يفحص عن غسل الأموال والعقوبات.' } }] },
  { id: 'money', name: { en: 'Payments and Open Banking', ar: 'المدفوعات والمصرفية المفتوحة' },
    tagline: { en: 'How money moves through a platform, and when it is released', ar: 'كيف تتحرك الأموال داخل المنصة، ومتى تنصرف' },
    answer: { en: 'A marketplace has to decide when a buyer pays, when the seller gets the money, and what happens if the deal falls through. Waleed designs those flows. That includes open banking connections, splitting one payment between several parties, and holding funds in escrow until delivery or ownership transfer is confirmed. He uses blockchain and encryption where they solve an actual problem.',
              ar: 'يحتاج أي سوق رقمي إلى تحديد متى يدفع المشتري، ومتى يصل المبلغ إلى البائع، وما الذي يحدث إذا لم تكتمل الصفقة. يصمم وليد هذه الإجراءات، وتشمل الربط مع المصرفية المفتوحة، وتقسيم دفعة واحدة بين أكثر من طرف، وحجز المبلغ ضمانًا حتى يتأكد التسليم أو نقل الملكية. ويستخدم البلوك تشين والتشفير عندما يحلان مشكلة حقيقية.' },
    points: { en: ['Open banking connections and account-to-account payments', 'Splitting, holding and releasing payments for marketplaces', 'Blockchain-based payments and encryption, used where they fit'],
              ar: ['الربط مع المصرفية المفتوحة والدفع من حساب إلى حساب', 'تقسيم المدفوعات وحجزها وصرفها في الأسواق الرقمية', 'مدفوعات بالبلوك تشين مع التشفير، عند الحاجة إليها'] },
    proofProject: 'NX',
    faq: [{ q: { en: 'What payment flows has he designed?', ar: 'ما إجراءات الدفع التي صممها؟' },
            a: { en: 'Splitting payments between parties, authorising and capturing card payments, and holding money in escrow until delivery or ownership transfer. Those are the patterns his marketplace work is built on.',
                 ar: 'تشمل تقسيم المدفوعات بين الأطراف، وتفويض مدفوعات البطاقات وتسويتها، وحجز المبلغ ضمانًا حتى يتم التسليم أو نقل الملكية. هذه هي الأساليب التي يقوم عليها عمله في الأسواق الرقمية.' } }] },
  { id: 'platforms', name: { en: 'Regulated-Sector Platforms', ar: 'منصات القطاعات المنظمة' },
    tagline: { en: 'Platforms for insurance, property, logistics and automotive work', ar: 'منصات للتأمين والعقار واللوجستك والسيارات' },
    answer: { en: 'Some sectors come with a regulator, official systems to connect to, and several parties who all need to see the same record. Waleed builds the operating platforms for those sectors: insurance, real estate, logistics and automotive. The work covers the journey a customer or employee goes through, including the checks and payments in the middle of it.',
              ar: 'تخضع بعض القطاعات لجهة منظمة، وترتبط بأنظمة رسمية، وتشارك فيها أطراف كثيرة تحتاج إلى الاطلاع على السجل نفسه. يبني وليد منصات تشغيل لهذه القطاعات، وهي التأمين والعقار واللوجستك والسيارات. ويشمل العمل رحلة العميل أو الموظف كاملة، بما فيها خطوات التحقق والمدفوعات.' },
    points: { en: ['Insurance: brokerage operations, connections to insurers, issuing policies inside other products', 'Property and logistics platforms connected to official systems', 'Car marketplaces: booking a car, holding the payment, arranging insurance and transferring ownership'],
              ar: ['التأمين: عمليات الوساطة والربط مع شركات التأمين وإصدار الوثائق داخل منتجات أخرى', 'منصات عقارية ولوجستية مرتبطة بأنظمة رسمية', 'أسواق السيارات: حجز السيارة وحجز المبلغ وترتيب التأمين ونقل الملكية'] },
    proofProject: 'Business Hub',
    faq: [{ q: { en: 'Which sectors do the platforms cover?', ar: 'ما القطاعات التي تغطيها المنصات؟' },
            a: { en: 'Insurance, real estate, logistics and automotive. In each of them, the platform stands or falls on whether its verification and payments hold up under the sector rules.',
                 ar: 'التأمين والعقار واللوجستك والسيارات. وفي كل قطاع، يعتمد نجاح المنصة على توافق إجراءات التحقق والمدفوعات مع أنظمة القطاع.' } }] },
  { id: 'agentic', name: { en: 'AI Operations Automation', ar: 'أتمتة العمليات بالذكاء الاصطناعي' },
    tagline: { en: 'AI agents take on routine work, with human approval for important decisions', ar: 'يتولى وكلاء الذكاء الاصطناعي الأعمال الروتينية، ويعتمد الإنسان القرارات المهمة' },
    answer: { en: 'Waleed gives AI agents actual jobs inside a business: preparing work, coordinating between systems, and drafting decisions for a person to approve. Content and social publishing can run on a schedule the same way, stopping at an approval gate before anything goes out. He also exposes platforms through MCP, so other agents can find them and ask questions.',
              ar: 'يكلف وليد وكلاء الذكاء الاصطناعي بمهام حقيقية في العمل، مثل تجهيز الأعمال والتنسيق بين الأنظمة وصياغة مقترحات يعتمدها الإنسان. ويعمل نشر المحتوى ومنصات التواصل بالطريقة نفسها وفق جدول محدد، مع التوقف لاعتماد الإنسان قبل نشر أي شيء. كما يربط المنصات عبر MCP حتى تستطيع وكلاء أخرى اكتشافها واستخدام أدوات محددة فيها.' },
    points: { en: ['Agents working inside business workflows, within set limits', 'Articles and social posts prepared automatically and published after human approval', 'MCP connections so other agents can discover a platform and use it'],
              ar: ['وكلاء يعملون ضمن إجراءات الشركة وحدود صلاحيات محددة', 'مقالات ومنشورات تُجهز تلقائيًا وتُنشر بعد اعتماد الإنسان', 'ربط عبر MCP حتى تستطيع وكلاء أخرى اكتشاف المنصة واستخدام أدوات محددة'] },
    proofProject: 'Orbit',
    faq: [{ q: { en: 'What does AI operations automation mean here?', ar: 'ما المقصود بأتمتة العمليات بالذكاء الاصطناعي هنا؟' },
            a: { en: 'AI agents help with the work itself. They prepare, coordinate, and draft, while a person approves steps that carry risk. Each agent’s permissions are set in advance.',
                 ar: 'يساعد وكلاء الذكاء الاصطناعي في تنفيذ العمل نفسه، فيجهزون وينسقون ويصيغون، بينما يعتمد الإنسان الخطوات التي تنطوي على مخاطر. وتُحدد صلاحيات كل وكيل مسبقًا.' } }] },
  { id: 'agent-ready', name: { en: 'Agentic Economy and Agent-Ready', ar: 'اقتصاد الوكلاء والجاهزية لهم' },
    tagline: { en: 'Establishments prepared to accept agents as customers', ar: 'منشآت مجهزة لقبول الوكلاء عملاء' },
    answer: { en: 'Agentic-economy readiness prepares an establishment to accept agents as customers. KYC verifies the person and KYB the establishment, through official channels and licensed providers as each sector requires. KYA verifies the agent identity, its owner and its authority, with permission scope, human approval for binding steps, and a complete audit record.',
              ar: 'الجاهزية لاقتصاد الوكلاء تجهز المنشأة لقبول الوكلاء عملاء. يتحقق KYC من الشخص وKYB من المنشأة عبر القنوات الرسمية والمزودين المرخصين بحسب متطلبات كل قطاع، ويتحقق KYA من هوية الوكيل ومالكه وصلاحيته، مع نطاق إذن واعتماد إنسان للخطوات الملزمة وسجل تدقيق كامل.' },
    points: { en: ['KYA verification of agent identity, owner and authority', 'Permission scope and limits set in advance', 'Audit record for every agent transaction'],
              ar: ['التحقق من الوكيل KYA بهويته ومالكه وصلاحيته', 'نطاق إذن وحدود محددة مسبقا', 'سجل تدقيق لكل معاملة وكيل'] },
    proofProject: 'NX Agent-Ready',
    faq: [{ q: { en: 'What is KYA?', ar: 'ما التحقق من الوكيل KYA؟' },
            a: { en: 'KYA verifies an agent identity, its owner, and the authority it was granted, above KYC for the person and KYB for the establishment.',
                 ar: 'يتحقق KYA من هوية الوكيل ومالكه والصلاحية الممنوحة له، فوق KYC للشخص وKYB للمنشأة.' } }] }
];

const FALLBACK_PROJECTS = [
  { id: 'nx', name: 'NX', tagline: { en: 'The company behind the platforms', ar: 'الشركة التي تقف خلف المنصات' },
    body: { en: 'NX builds verification, payments and operations systems for businesses. That covers checking customers and companies, smart websites, and automating the daily work of running a company.',
            ar: 'تبني NX أنظمة التحقق والمدفوعات والتشغيل للمنشآت. ويشمل ذلك التحقق من العملاء والشركات، والمواقع الذكية، وأتمتة أعمال الشركة اليومية.' }, capability: 'trust' },
  { id: 'orbit', name: 'Orbit', tagline: { en: 'One platform for running a business activity', ar: 'منصة واحدة لتشغيل نشاطك' },
    body: { en: 'Orbit gives a business its own platform for products, subscriptions and bookings, along with its content and social accounts. Other agents can connect to it through MCP.',
            ar: 'يمنح Orbit المنشأة منصة خاصة لمنتجاتها واشتراكاتها وحجوزاتها، إضافة إلى محتواها وحساباتها في منصات التواصل. ويمكن لوكلاء أخرى الاتصال به عبر MCP.' }, capability: 'agentic' },
  { id: 'business-hub', name: 'Business Hub', tagline: { en: 'Running company operations with less manual work', ar: 'تشغيل عمليات الشركة بجهد يدوي أقل' },
    body: { en: 'Business Hub connects a company website, its applications and its internal systems so work moves between them without someone retyping it. Content and social posts are prepared automatically and go out after approval.',
            ar: 'يربط Business Hub موقع الشركة وتطبيقاتها وأنظمتها الداخلية، بحيث ينتقل العمل بينها دون إعادة إدخاله. ويُجهز المحتوى ومنشورات منصات التواصل تلقائيًا، ثم تُنشر بعد الاعتماد.' }, capability: 'platforms' },
  { id: 'nx-trust', name: 'NX Trust', tagline: { en: 'Verification checks in one product', ar: 'فحوصات التحقق في منتج واحد' },
    body: { en: 'NX Trust checks identity and companies, commercial registration and IBAN details through official channels and licensed providers, as each sector requires. It also screens for money laundering and sanctions.',
            ar: 'يتحقق NX Trust من الهوية والمنشآت والسجل التجاري وبيانات الحساب البنكي عبر القنوات الرسمية والمزودين المرخصين بحسب متطلبات كل قطاع، كما يفحص عن غسل الأموال والعقوبات.' }, capability: 'trust' }
];

const FALLBACK_DOORS = [
  { id: 'venture', name: { en: 'Strategic partnerships', ar: 'شراكات استراتيجية' },
    headline: { en: 'A partner who builds and operates', ar: 'شريك يبني ويشغّل' },
    body: { en: 'If you have distribution, capital or access to a market, Waleed can build the verification, payments and platform side and run it with you.',
            ar: 'إذا كان لديك قنوات توزيع أو رأس مال أو وصول إلى سوق، يستطيع وليد بناء جانب التحقق والمدفوعات والمنصة وتشغيله معك.' },
    cta: { en: 'Introduce a joint venture', ar: 'التعريف بمشروع مشترك' } },
  { id: 'market-entry', name: { en: 'Enter the Saudi and Gulf market', ar: 'دخول السوق السعودي والخليجي' },
    headline: { en: 'Entering a regulated market, with help from inside it', ar: 'دخول سوق منظم بمساعدة من داخله' },
    body: { en: 'Most Gulf market entries get stuck on the same things: verifying customers, taking payments, meeting compliance rules and connecting to official systems. That is the work Waleed does.',
            ar: 'تتعثر أغلب محاولات دخول سوق الخليج في الأمور نفسها، وهي التحقق من العملاء واستقبال المدفوعات والالتزام بالأنظمة والربط مع الأنظمة الرسمية. وهذا هو مجال عمل وليد.' },
    cta: { en: 'Introduce your market entry', ar: 'التعريف بخطة دخول السوق' } },
  { id: 'transform', name: { en: 'Operational transformation', ar: 'التحول التشغيلي' },
    headline: { en: 'Platforms and AI automation for routine work', ar: 'منصات وأتمتة بالذكاء الاصطناعي للأعمال الروتينية' },
    body: { en: 'If your operation runs on approvals, documents and decisions, Waleed can put a platform under it and let agents handle the repetitive parts. People keep the decisions that matter.',
            ar: 'إذا كان عملك يعتمد على الاعتمادات والمستندات والقرارات، يستطيع وليد بناء منصة تدعمه وتكليف الوكلاء بالأجزاء المتكررة، بينما تبقى القرارات المهمة لدى الإنسان.' },
    cta: { en: 'Introduce the operation', ar: 'التعريف بالتشغيل' } },
  { id: 'collaboration', name: { en: 'Product and platform collaboration', ar: 'تعاون في بناء منتج ومنصة' },
    headline: { en: 'Advice from someone working in these sectors', ar: 'مشورة من شخص يعمل في هذه القطاعات' },
    body: { en: 'Waleed joins boards and committees and takes on focused work about platform strategy, verification systems and using AI agents in Saudi Arabia and the Gulf.',
            ar: 'يشارك وليد في مجالس ولجان، ويتولى أعمالًا محددة في استراتيجية المنصات وأنظمة التحقق وأتمتة العمليات بالذكاء الاصطناعي في السعودية والخليج.' },
    cta: { en: 'Introduce your product', ar: 'التعريف بمنتجك' } },
  { id: 'media', name: { en: 'Knowledge presence and training', ar: 'حضور معرفي وتدريب' },
    headline: { en: 'Lectures, workshops and training programmes grounded in practice', ar: 'محاضرات وورش وبرامج تدريبية تستند إلى ممارسة عملية' },
    body: { en: 'Lectures, workshops and training programmes for leadership teams and specialists in verification, payments, regulated-sector platforms, AI operations automation and agentic-economy readiness, grounded in live platforms and current practice.',
            ar: 'محاضرات وورش عمل وبرامج تدريبية للقيادات والمختصين في التحقق والمدفوعات ومنصات القطاعات المنظمة وأتمتة العمليات بالذكاء الاصطناعي والجاهزية لاقتصاد الوكلاء، تستند إلى منصات تعمل اليوم وممارسة قائمة.' },
    cta: { en: 'Introduce the invitation or programme', ar: 'التعريف بالدعوة أو البرنامج' } }
];

const PROFILE = {
  name: { en: 'Waleed Al Harbi', ar: 'وليد الحربي' },
  headline: { en: 'Expert in platforms, trust, payments and open banking and the agentic economy', ar: 'خبير في المنصات والثقة والمدفوعات والمصرفية المفتوحة واقتصاد الوكلاء' },
  positioning: {
    en: 'Waleed Al Harbi is an expert based in Riyadh. His areas of expertise are trust and compliance across KYC, KYB and KYA, payments and open banking, regulated-sector platforms, AI operations automation, and agentic-economy readiness, preparing establishments to accept agents as customers. Sector experience spans ten sectors, from FinTech, InsurTech and PropTech to logistics, HealthTech and automotive.',
    ar: 'وليد الحربي خبير مقيم في الرياض. مجالات خبرته هي الثقة والامتثال عبر التحقق من العميل والمنشأة والوكيل، والمدفوعات والمصرفية المفتوحة، ومنصات القطاعات المنظمة، وأتمتة العمليات بالذكاء الاصطناعي، والجاهزية لاقتصاد الوكلاء عبر تجهيز المنشآت لقبول الوكلاء عملاء. وتمتد خبرته إلى عشرة قطاعات من التقنية المالية وتقنية التأمين والتقنية العقارية إلى اللوجستك والتقنية الصحية والسيارات.'
  },
  city: { en: 'Riyadh, Saudi Arabia', ar: 'الرياض، السعودية' },
  email: 'w@waleed.in'
};

/* ---------- normalised accessors ---------- */
function capabilities() {
  const src = Array.isArray(C.capabilities) && C.capabilities.length ? C.capabilities : FALLBACK_CAPABILITIES;
  const projectNames = {};
  for (const p of [...FALLBACK_PROJECTS, ...(Array.isArray(C.projects) ? C.projects : [])]) {
    if (p.id) projectNames[p.id] = clean(L(p.name, 'en'));
  }
  return src.map(c => ({
    id: c.id, name: both(c.name), tagline: both(c.tagline), answer: both(c.answer),
    points: bothList(c.points),
    evidence: c.evidence ? bothList(c.evidence) : { en: [], ar: [] },
    /* proofProject may be a project id, a name, or an object */
    proofProject: (() => {
      const raw = clean(L(c.proofProject && (c.proofProject.name || c.proofProject), 'en'));
      return projectNames[raw] || raw;
    })(),
    faq: (Array.isArray(c.faq) ? c.faq : []).map(f => ({ q: both(f.q), a: both(f.a) }))
      .filter(f => f.q.en || f.q.ar)
  })).filter(c => c.id);
}
function projects() {
  const src = Array.isArray(C.projects) && C.projects.length ? C.projects
    : (Array.isArray(C.ventures) && C.ventures.length
      ? [...FALLBACK_PROJECTS, ...C.ventures.filter(v => !FALLBACK_PROJECTS.some(p => p.id === v.id))
          .map(v => ({ id: v.id, name: v.name, tagline: v.tagline, body: v.body, capability: v.sector }))]
      : FALLBACK_PROJECTS);
  return src.map(p => ({
    id: p.id || clean(L(p.name, 'en')).toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    name: both(p.name), tagline: both(p.tagline), body: both(p.body || p.description),
    capability: p.capability || p.engine || p.category || p.sector || '',
    status: both(p.status), url: p.url || ''
  })).filter(p => p.name.en || p.name.ar);
}
function sectors() {
  return (Array.isArray(C.sectors) ? C.sectors : []).map(x => ({ id: x.id, name: both(x.name), note: both(x.note) }));
}
function expertiseFields() {
  return (Array.isArray(C.expertiseFields) ? C.expertiseFields : []).map(x => both(x));
}
function capabilityThemes() {
  return (Array.isArray(C.capabilityThemes) ? C.capabilityThemes : []).map(x => both(x));
}
function doors() {
  const src = Array.isArray(C.doors) && C.doors.length ? C.doors : FALLBACK_DOORS;
  return src.map(d => ({
    id: d.id, name: both(d.name), headline: both(d.headline), body: both(d.body), cta: both(d.cta)
  })).filter(d => d.id);
}
function profile() {
  const p = C.profile || {};
  return {
    name: both(p.name && (p.name.en || p.name.ar) ? p.name : PROFILE.name),
    headline: PROFILE.headline,
    positioning: PROFILE.positioning,
    city: both(p.city && (p.city.en || p.city.ar) ? p.city : PROFILE.city),
    email: typeof p.email === 'string' && p.email ? p.email : PROFILE.email
  };
}
function nowItems(settings, lang) {
  const log = settings && Array.isArray(settings.nowLog) ? settings.nowLog : [];
  const fromLog = log.map(e => clean(lang === 'ar' ? (e.textAr || e.textEn) : (e.textEn || e.textAr))).filter(Boolean);
  if (fromLog.length) return fromLog;
  return Llist(C.nowItems, lang).map(clean).filter(Boolean);
}

/* ---------- keyword scoring (English + Arabic) ---------- */
const SYNONYMS = {
  trust: 'kyc kyb verification verify identity compliance aml sanctions pep iban commercial registration governance privacy data protection onboarding التحقق هوية منشآت امتثال غسل الأموال عقوبات سجل تجاري حساب بنكي حوكمة خصوصية حماية البيانات تأهيل',
  money: 'fintech open banking payments payment escrow split hold capture authorisation authorization blockchain encryption wallet transfer banking finance تقنية مالية مصرفية مفتوحة مدفوعات دفع ضمان تقسيم حجز تسوية بلوكتشين تشفير محفظة تحويل بنوك تمويل',
  platforms: 'insurtech insurance proptech real estate logistics automotive cars marketplace platform sector erp blockchain on-demand dispatch ecommerce healthtech تأمين عقار لوجستك سيارات سوق منصة قطاع أنظمة تشغيل بلوك تشين طلب إسناد تجارة إلكترونية تقنية صحية شحن أسطول',
  agentic: 'ai automation automate mcp content social publishing workflow ذكاء اصطناعي أتمتة محتوى نشر سير عمل',
  'agent-ready': 'kya agent agents agentic economy agent-ready customer authority permission owner identity audit accept agents وكيل وكلاء اقتصاد الوكلاء جاهزية صلاحية مالك هوية تدقيق قبول الوكلاء عملاء',
  leadership: 'leadership mandate senior executive lead قيادة مهمة قيادية عليا تنفيذي',
  venture: 'venture partner partnership co-build cofound startup invest investment equity build together شراكة شريك مشروع استثمار تأسيس نبني',
  'market-entry': 'market entry enter saudi gulf expansion expand launch region دخول السوق سعودي خليج توسع إطلاق منطقة',
  transform: 'transformation transform operations digitise digitize modernise establishment company تحول عمليات رقمنة منشأة شركة تطوير',
  collaboration: 'collaboration collaborate advisory advise board committee consult تعاون استشارة مجلس لجنة مشورة',
  media: 'knowledge lecture workshop training speaking talk podcast panel interview conference معرفي محاضرة ورشة تدريب حديث بودكاست مقابلة مؤتمر جلسة'
};
const STOP = new Set(('the a an and or of to in for with on is are do does what how can you your he his about tell me please i we our it this that من في على إلى أن ما هل كيف عن مع هذا هذه هو هي أنا نحن لي له عند لدى أو ثم').split(' '));
const tokens = s => String(s || '').toLowerCase().replace(/[ً-ٰٟ]/g, '')
  .split(/[^a-z0-9؀-ۿ]+/).filter(t => t.length > 2 && !STOP.has(t));
function scoreText(queryTokens, text, weight = 1) {
  const hay = new Set(tokens(text));
  let score = 0; const matched = [];
  for (const t of queryTokens) {
    if (hay.has(t)) { score += weight; matched.push(t); continue; }
    for (const h of hay) if (h.length > 4 && (h.startsWith(t) || t.startsWith(h))) { score += weight * 0.6; matched.push(t); break; }
  }
  return { score, matched };
}
const detectLang = (text, lang) =>
  lang === 'ar' || lang === 'en' ? lang : (/[؀-ۿ]/.test(text || '') ? 'ar' : 'en');

/* ---------- commitment refusal ---------- */
const COMMITMENT = [
  /\b(salary|compensation package|how much (do you|would you|will you) (charge|cost)|your (rate|fee|price)|price quote|quotation|discount)\b/i,
  /\b(will you|can you|could you) (accept|agree|sign|commit|join|start)\b/i,
  /\b(are you available|your availability|start (immediately|next week|on)|sign (a|the) contract|hire you|job offer|full[- ]time (role|job|position))\b/i,
  /(راتب|كم (تاخذ|تأخذ|تكلف|سعرك|أتعابك)|سعرك|أتعاب|خصم|عرض سعر)/,
  /(هل (توافق|تقبل|توقع|تلتزم)|توافق على|تقبل العرض|توقيع العقد|متاح (للبدء|الآن)|متى (تبدأ|تقدر تبدأ)|توظيفك|عرض وظيفي|وظيفة بدوام)/
];
const isCommitment = text => COMMITMENT.some(r => r.test(text || ''));

const PARTNER_SIGNALS = /\b(partner|partnership|venture|co-?build|co-?found|invest|equity|market entry|expand into|collaborat\w*|advisory|board)\b|شراكة|شريك|مشروع مشترك|استثمار|دخول السوق|تعاون|استشارة/i;

function doorForSignal(text) {
  const t = String(text || '').toLowerCase();
  if (/market entry|expand into|enter (the )?(saudi|gulf)|دخول السوق|التوسع في/.test(t)) return 'market-entry';
  if (/transform|digit|operations|تحول|عمليات/.test(t)) return 'transform';
  if (/leadership|mandate|senior role|executive|قيادية|مهمة قيادية/.test(t)) return 'leadership';
  if (/lecture|workshop|training|media|podcast|speaking|محاضر|ورشة|تدريب|إعلام|بودكاست|متحدث/.test(t)) return 'media';
  if (/advis|board|committee|collaborat|استشارة|مجلس|تعاون/.test(t)) return 'collaboration';
  return 'venture';
}

const T = {
  en: {
    preview: 'Note: this is a preview based on information published on this site.',
    refusal: 'I cannot make that decision for Waleed. Salary, price, acceptance, and availability are for him to decide. Please send the details through the contact form, and he will reply directly.',
    proof: p => `Where to see it: ${p}.`,
    next: d => `Next step: ${d.cta.en}. /en/contact/?intent=${d.id}`,
    unknown: 'My information is limited to what is published here. It covers five areas of expertise: trust and compliance, payments and open banking, regulated-sector platforms, AI operations automation, and agentic-economy readiness including KYA verification. It also covers his current projects, sector depth across ten sectors, and the opportunities he considers selectively. Please ask about any of these.',
    suggestions: ['What is KYA verification?', 'How does an establishment accept agents as customers?', 'Which opportunities does he consider?'],
    refusalSuggestions: ['Which opportunities does he consider?', 'What are his five areas of expertise?']
  },
  ar: {
    preview: 'ملاحظة: هذه نسخة تجريبية. تعتمد الإجابات على المعلومات المنشورة في هذا الموقع، والقرارات النهائية عند وليد.',
    refusal: 'لا أستطيع اتخاذ هذا القرار نيابة عن وليد. الراتب والسعر والقبول والمواعيد قرارات تخصه. أرسل التفاصيل عبر نموذج التواصل، وسيرد عليك مباشرة.',
    proof: p => `يمكنك الاطلاع على ذلك في مشروع ${p}.`,
    next: d => `الخطوة التالية: ${d.cta.ar}. /ar/contact/?intent=${d.id}`,
    unknown: 'معلوماتي محدودة بما هو منشور هنا. تشمل خمسة مجالات خبرة، وهي الثقة والامتثال، والمدفوعات والمصرفية المفتوحة، ومنصات القطاعات المنظمة، وأتمتة العمليات بالذكاء الاصطناعي، والجاهزية لاقتصاد الوكلاء بما فيها التحقق من الوكيل KYA. وتشمل أيضا مشاريعه الحالية وعمقه القطاعي عبر عشرة قطاعات والفرص التي يدرسها بانتقائية. تفضل بالسؤال عن أي منها.',
    suggestions: ['ما التحقق من الوكيل KYA؟', 'كيف تقبل المنشأة الوكلاء عملاء؟', 'ما الفرص التي يدرسها؟'],
    refusalSuggestions: ['ما الفرص التي يدرسها؟', 'ما مجالات خبرته الخمسة؟']
  }
};

/* ---------- POST /api/agent ---------- */
function answer({ message, lang, articles = [], settings = {} } = {}) {
  const text = String(message || '').slice(0, 2000);
  const lg = detectLang(text, lang);
  const t = T[lg];
  if (isCommitment(text)) {
    const intent = doorForSignal(text);
    const door = doors().find(d => d.id === intent) || doors()[0];
    return { answer: `${t.refusal}\n\n${t.next(door)}\n\n${t.preview}`, intent, suggestions: t.refusalSuggestions };
  }
  const q = tokens(text);
  const caps = capabilities(), projs = projects(), drs = doors();
  const docs = [
    ...caps.map(c => ({ kind: 'capability', item: c, score: scoreText(q, `${c.name.en} ${c.name.ar} ${c.tagline[lg]} ${c.answer[lg]} ${c.points[lg].join(' ')} ${SYNONYMS[c.id] || ''}`, 2).score })),
    ...projs.map(p => ({ kind: 'project', item: p, score: scoreText(q, `${p.name.en} ${p.name.ar} ${p.tagline[lg]} ${p.body[lg]}`, 2).score })),
    ...drs.map(d => ({ kind: 'door', item: d, score: scoreText(q, `${d.name.en} ${d.name.ar} ${d.headline[lg]} ${d.body[lg]} ${SYNONYMS[d.id] || ''}`, 1.5).score })),
    ...articles.filter(a => a.status === 'published' && a.lang === lg)
      .map(a => ({ kind: 'article', item: a, score: scoreText(q, `${a.title} ${a.summary || ''} ${a.answerSummary || ''} ${a.category || ''}`, 1.5).score })),
    { kind: 'now', item: null, score: scoreText(q, `now currently building working الآن حاليًا يعمل يبني ${nowItems(settings, lg).join(' ')}`, 1).score }
  ].sort((a, b) => b.score - a.score);

  const partnerSignal = PARTNER_SIGNALS.test(text);
  const intent = partnerSignal ? doorForSignal(text) : null;
  const top = docs[0];
  let body;
  if (!top || top.score <= 0) {
    body = `${profile().positioning[lg]}\n\n${t.unknown}`;
  } else if (top.kind === 'capability') {
    const c = top.item;
    body = `${c.answer[lg]}\n\n${c.points[lg].slice(0, 3).map(p => `• ${p}`).join('\n')}` +
      (c.proofProject ? `\n\n${t.proof(c.proofProject)}` : '');
  } else if (top.kind === 'project') {
    const p = top.item;
    body = `${p.name[lg] || p.name.en}: ${p.tagline[lg]}\n\n${p.body[lg]}`;
  } else if (top.kind === 'door') {
    const d = top.item;
    body = `${d.headline[lg]}\n\n${d.body[lg]}`;
  } else if (top.kind === 'article') {
    const a = top.item;
    body = `${clean(a.answerSummary || a.summary || a.title)}\n\n/${lg}/blog/${a.slug}/`;
  } else {
    body = nowItems(settings, lg).map(p => `• ${p}`).join('\n') || t.unknown;
  }
  if (intent) {
    const door = drs.find(d => d.id === intent);
    if (door) body += `\n\n${t.next(door)}`;
  }
  return { answer: `${body}\n\n${t.preview}`, intent, suggestions: t.suggestions };
}

/* ---------- POST /api/fit ---------- */
function fit({ text, lang } = {}) {
  const input = String(text || '').slice(0, 8000);
  const lg = detectLang(input, lang);
  const q = tokens(input);
  const caps = capabilities(), drs = doors();
  const scored = [
    ...caps.map(c => {
      const r = scoreText(q, `${c.name.en} ${c.name.ar} ${c.tagline.en} ${c.tagline.ar} ${c.answer.en} ${c.answer.ar} ${c.points.en.join(' ')} ${c.points.ar.join(' ')} ${SYNONYMS[c.id] || ''}`, 2);
      return { id: c.id, kind: 'capability', item: c, raw: r.score, matched: r.matched };
    }),
    ...drs.map(d => {
      const r = scoreText(q, `${d.name.en} ${d.name.ar} ${d.headline.en} ${d.headline.ar} ${d.body.en} ${d.body.ar} ${SYNONYMS[d.id] || ''}`, 1.5);
      return { id: d.id, kind: 'door', item: d, raw: r.score, matched: r.matched };
    })
  ].filter(x => x.raw > 0).sort((a, b) => b.raw - a.raw);
  const max = scored.length ? scored[0].raw : 1;
  const matches = scored.slice(0, 5).map(x => ({
    id: x.id,
    score: Math.max(1, Math.round((x.raw / max) * 100)),
    reason: lg === 'ar'
      ? `${x.item.name.ar || x.item.name.en}. ${(x.item.tagline ? x.item.tagline.ar : x.item.headline.ar).replace(/\.$/, '')}.${x.matched.length ? ` نصك يذكر: ${[...new Set(x.matched)].slice(0, 5).join('، ')}.` : ''}`
      : `${x.item.name.en}. ${(x.item.tagline ? x.item.tagline.en : x.item.headline.en).replace(/\.$/, '')}.${x.matched.length ? ` Your text mentions: ${[...new Set(x.matched)].slice(0, 5).join(', ')}.` : ''}`
  }));
  const topCaps = scored.filter(x => x.kind === 'capability').slice(0, 3);
  const points = (topCaps.length ? topCaps : caps.slice(0, 2).map(c => ({ item: c })))
    .flatMap(x => x.item.points[lg].slice(0, 2)).slice(0, 6);
  const topNames = scored.slice(0, 3).map(x => (lg === 'ar' ? (x.item.name.ar || x.item.name.en) : x.item.name.en));
  const summary = lg === 'ar'
    ? (matches.length
      ? `أقرب مجالات الخبرة إلى فرصتك هي: ${topNames.join('، ')}. يعتمد هذا الملخص على المعلومات المنشورة في الموقع فقط، والقرارات النهائية عند وليد بعد مراجعة الفرصة.`
      : 'لا يظهر في النص ارتباط واضح بمجالات خبرته الخمسة. يمكنك إرسال التفاصيل عبر صفحة التعاون والفرص، وسيرد وليد بعد مراجعتها.')
    : (matches.length
      ? `The closest areas of expertise are ${topNames.join(', ')}. This summary is based only on information published on this site. Final decisions are Waleed’s, after he reviews the opportunity.`
      : 'Nothing in this text clearly matches his five areas of expertise. You can send the details through the opportunities page, and Waleed will reply after reviewing them.');
  const signals = [
    [/market|customers|users|revenue|سوق|عملاء|مستخدم|إيراد/i,
      { en: 'Who are the first customers, and is there revenue or a licence already?', ar: 'من هم العملاء الأوائل؟ وهل توجد إيرادات أو ترخيص قائم؟' }],
    [/timeline|launch|deadline|month|quarter|موعد|إطلاق|شهر|ربع/i,
      { en: 'What is the timeline, and what must exist first?', ar: 'ما الجدول الزمني؟ وما أول ما يجب بناؤه؟' }],
    [/team|partner|founder|investor|فريق|شريك|مؤسس|مستثمر/i,
      { en: 'Who is on the other side: team, partners, investors?', ar: 'من الطرف الآخر: الفريق والشركاء والمستثمرون؟' }],
    [/scope|role|mandate|lead|نطاق|دور|مهمة|قيادة/i,
      { en: 'What exactly would Waleed be responsible for: scope, authority, and success measure?', ar: 'ما المسؤوليات التي سيتولاها وليد تحديدًا من حيث النطاق والصلاحية ومقياس النجاح؟' }]
  ];
  const openQuestions = signals.filter(([re]) => !re.test(input)).map(([, q]) => q[lg]).slice(0, 3);
  const topDoor = scored.find(x => x.kind === 'door');
  return {
    matches,
    classification: topDoor ? topDoor.id : 'collaboration',
    intent: topDoor ? topDoor.id : 'collaboration',
    openQuestions,
    profile: { headline: profile().headline[lg], points },
    summary
  };
}

/* Raw content object for a capability page when lib/content.js provides
   one (preserving any extra view fields); normalised shape otherwise. */
function rawCapability(id) {
  if (Array.isArray(C.capabilities)) {
    const raw = C.capabilities.find(c => c.id === id);
    if (raw) return raw;
  }
  return capabilities().find(c => c.id === id) || null;
}

module.exports = { answer, fit, capabilities, sectors, expertiseFields, capabilityThemes, projects, doors, profile, nowItems, rawCapability, L, Llist, clean, detectLang };
