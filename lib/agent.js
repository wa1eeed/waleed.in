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
    tagline: { en: 'Verification against official sources, built into the journey', ar: 'تحقق مقابل مصادر رسمية، مدمج في الرحلة نفسها' },
    answer: { en: 'Waleed Al Harbi builds trust infrastructure for regulated platforms: KYC and KYB verification, commercial-registration and IBAN checks against official sources, AML screening, and the governance and data-privacy controls that keep every automated step auditable.',
              ar: 'يبني وليد الحربي بنية الثقة للمنصات المنظمة: التحقق من الهوية والمنشآت، والتحقق من السجل التجاري والحساب البنكي مقابل مصادر رسمية، وفحص مكافحة غسل الأموال، وضوابط الحوكمة وخصوصية البيانات التي تجعل كل خطوة مؤتمتة قابلة للتدقيق.' },
    points: { en: ['KYC/KYB, commercial-registration and IBAN verification against official sources', 'AML, sanctions and PEP screening inside onboarding journeys', 'Digital governance, data protection and privacy by design'],
              ar: ['تحقق من الهوية والمنشآت والسجل التجاري والحساب البنكي مقابل مصادر رسمية', 'فحص مكافحة غسل الأموال والعقوبات والأشخاص ذوي المناصب الحساسة داخل رحلات التأهيل', 'حوكمة رقمية وحماية بيانات وخصوصية بالتصميم'] },
    proofProject: 'NX Trust',
    faq: [{ q: { en: 'What does NX Trust verify?', ar: 'ماذا يتحقق منه NX Trust؟' },
            a: { en: 'Identity and establishments (KYC/KYB), commercial registration and IBAN details against official sources, plus AML and sanctions screening — unified in one verification product.',
                 ar: 'الهوية والمنشآت، والسجل التجاري والحساب البنكي مقابل مصادر رسمية، إضافة إلى فحص مكافحة غسل الأموال والعقوبات — في منتج تحقق واحد.' } }] },
  { id: 'money', name: { en: 'Money Movement', ar: 'حركة الأموال' },
    tagline: { en: 'Open banking, payments, escrow and blockchain rails', ar: 'مصرفية مفتوحة ومدفوعات وضمان ومسارات بلوكتشين' },
    answer: { en: 'Waleed designs how money moves inside platforms: open-banking integrations, split payments, authorise–hold–capture–escrow flows that release funds only when the deal is real, and blockchain and encryption where they genuinely add trust.',
              ar: 'يصمم وليد كيف تتحرك الأموال داخل المنصات: تكاملات المصرفية المفتوحة، وتقسيم المدفوعات، وتدفقات التفويض والحجز والتسوية والضمان التي لا تُفرج عن الأموال إلا حين تصبح الصفقة حقيقية، والبلوكتشين والتشفير حيث يضيفان ثقة فعلية.' },
    points: { en: ['Open banking integrations and account-to-account payment journeys', 'Split, hold, capture and escrow payment design for marketplaces', 'Blockchain payment infrastructure and encryption'],
              ar: ['تكاملات المصرفية المفتوحة ورحلات الدفع من حساب إلى حساب', 'تصميم تقسيم المدفوعات وحجزها وتسويتها وضمانها للأسواق الرقمية', 'بنية مدفوعات بالبلوكتشين وتشفير'] },
    proofProject: 'NX',
    faq: [{ q: { en: 'What payment flows has he designed?', ar: 'ما تدفقات الدفع التي صممها؟' },
            a: { en: 'Split payments, authorisation and capture, and escrow-style holding that releases on delivery or ownership transfer — the pattern behind marketplace journeys he has built.',
                 ar: 'تقسيم المدفوعات والتفويض والتسوية والحجز بأسلوب الضمان الذي يُفرج عند التسليم أو نقل الملكية — وهو النمط خلف رحلات الأسواق التي بناها.' } }] },
  { id: 'platforms', name: { en: 'Regulated-Sector Platforms', ar: 'منصات القطاعات المنظمة' },
    tagline: { en: 'InsurTech, PropTech, logistics and automotive, end to end', ar: 'تقنية التأمين والعقار واللوجستك والسيارات، من الطرف إلى الطرف' },
    answer: { en: 'Waleed builds whole operating platforms for regulated sectors — InsurTech, PropTech, logistics and automotive — where many parties, hard rules and official integrations meet in one governed workflow instead of a demo that only works on stage.',
              ar: 'يبني وليد منصات تشغيل كاملة لقطاعات منظمة — تقنية التأمين والتقنية العقارية واللوجستك والسيارات — حيث تلتقي أطراف كثيرة وقواعد صارمة وتكاملات رسمية في سير عمل واحد محكوم، لا عرضًا يعمل على المسرح فقط.' },
    points: { en: ['InsurTech: brokerage operations, insurer connectivity, embedded issuance', 'PropTech and logistics platforms with official-system integrations', 'Automotive marketplace journeys: reservation, escrow, insurance, ownership transfer'],
              ar: ['تقنية التأمين: عمليات الوساطة والربط مع شركات التأمين والإصدار المدمج', 'منصات عقارية ولوجستية بتكاملات مع أنظمة رسمية', 'رحلات أسواق السيارات: الحجز والضمان والتأمين ونقل الملكية'] },
    proofProject: 'Business Hub',
    faq: [{ q: { en: 'Which sectors do the platforms cover?', ar: 'ما القطاعات التي تغطيها المنصات؟' },
            a: { en: 'Insurance, real estate, logistics and automotive — sectors where verification, payments and compliance decide whether a platform survives contact with reality.',
                 ar: 'التأمين والعقار واللوجستك والسيارات — قطاعات يقرر فيها التحقق والمدفوعات والامتثال ما إذا كانت المنصة ستنجو عند ملامسة الواقع.' } }] },
  { id: 'agentic', name: { en: 'Agentic AI Operations', ar: 'عمليات الذكاء الاصطناعي الوكيلي' },
    tagline: { en: 'Agents inside operations, under governance', ar: 'وكلاء داخل العمليات، تحت حوكمة' },
    answer: { en: 'Waleed puts agents inside real operations — execution, coordination and decision support under governance — and automates content and social publishing with an approval gate, exposing platforms to other agents through MCP.',
              ar: 'يضع وليد الوكلاء داخل العمليات الحقيقية — تنفيذًا وتنسيقًا ودعم قرار تحت حوكمة — ويؤتمت نشر المحتوى والسوشال ببوابة اعتماد، ويعرض المنصات لوكلاء آخرين عبر MCP.' },
    points: { en: ['Agent operations inside governed business workflows', 'Automated article and social publishing with human approval', 'MCP surfaces so other agents can discover, ask and act'],
              ar: ['عمليات وكلاء داخل سير عمل محكوم', 'نشر مؤتمت للمقالات والسوشال باعتماد بشري', 'واجهات MCP ليكتشف الوكلاء الآخرون ويسألوا ويتصرفوا'] },
    proofProject: 'Orbit',
    faq: [{ q: { en: 'What does agentic operations mean here?', ar: 'ماذا تعني عمليات الوكلاء هنا؟' },
            a: { en: 'Specialised agents participate in execution, coordination and decision support inside governed workflows — with approval gates — rather than answering questions in a chat box beside the work.',
                 ar: 'أن يشارك وكلاء متخصصون في التنفيذ والتنسيق ودعم القرار داخل سير عمل محكوم وببوابات اعتماد، بدل الإجابة في نافذة محادثة بجانب العمل.' } }] }
];

const FALLBACK_PROJECTS = [
  { id: 'nx', name: 'NX', tagline: { en: 'The operating company behind the platforms', ar: 'الشركة المشغّلة خلف المنصات' },
    body: { en: 'NX builds trust, payments and operations infrastructure for establishments: verification, smart websites and automated company operations.',
            ar: 'تبني NX بنية الثقة والمدفوعات والعمليات للمنشآت: التحقق والمواقع الذكية وأتمتة عمليات الشركات.' }, capability: 'trust' },
  { id: 'orbit', name: 'Orbit', tagline: { en: 'One platform, any activity', ar: 'منصة واحدة، لأي نشاط' },
    body: { en: 'Orbit gives an establishment its own operating platform — products, subscriptions, bookings, content and social — with an agent-ready MCP surface.',
            ar: 'يمنح Orbit المنشأة منصتها التشغيلية الخاصة — منتجات واشتراكات وحجوزات ومحتوى وسوشال — مع واجهة MCP جاهزة للوكلاء.' }, capability: 'agentic' },
  { id: 'business-hub', name: 'Business Hub', tagline: { en: 'Company operations, automated end to end', ar: 'عمليات الشركات، مؤتمتة من الطرف إلى الطرف' },
    body: { en: 'Business Hub automates a company’s operations across its official website, applications and internal systems, with content and social publishing running automatically under approval.',
            ar: 'يؤتمت Business Hub عمليات الشركة عبر موقعها الرسمي وتطبيقاتها وأنظمتها الداخلية، مع نشر محتوى وسوشال يعمل تلقائيًا تحت الاعتماد.' }, capability: 'platforms' },
  { id: 'nx-trust', name: 'NX Trust', tagline: { en: 'Verification and compliance, unified', ar: 'التحقق والامتثال في منتج واحد' },
    body: { en: 'NX Trust unifies KYC, KYB, commercial-registration and IBAN verification against official sources with AML and sanctions screening.',
            ar: 'يوحّد NX Trust التحقق من الهوية والمنشآت والسجل التجاري والحساب البنكي مقابل مصادر رسمية مع فحص مكافحة غسل الأموال والعقوبات.' }, capability: 'trust' }
];

const FALLBACK_DOORS = [
  { id: 'venture', name: { en: 'Build a venture together', ar: 'نبني مشروعًا معًا' },
    headline: { en: 'An operating partner, not a slide partner', ar: 'شريك تشغيل وبناء، لا شريك عروض' },
    body: { en: 'Bring distribution, capital or a market; Waleed brings the trust, payments and platform operating system to build it properly.',
            ar: 'اجلب التوزيع أو رأس المال أو السوق، ويجلب وليد نظام تشغيل الثقة والمدفوعات والمنصات لبنائه كما ينبغي.' },
    cta: { en: 'Propose a venture', ar: 'اقترح مشروعًا' } },
  { id: 'market-entry', name: { en: 'Enter the Saudi & Gulf market', ar: 'دخول السوق السعودي والخليجي' },
    headline: { en: 'Regulated-market entry, from inside the market', ar: 'دخول أسواق منظمة، من داخل السوق' },
    body: { en: 'Verification, payments, compliance and official integrations are where Gulf market entry succeeds or stalls. That layer is the specialty here.',
            ar: 'التحقق والمدفوعات والامتثال والتكاملات الرسمية هي حيث ينجح دخول سوق الخليج أو يتعثر. وهذه الطبقة هي التخصص هنا.' },
    cta: { en: 'Discuss market entry', ar: 'ناقش دخول السوق' } },
  { id: 'transform', name: { en: 'Transform a regulated operation', ar: 'تحويل عملية منظمة' },
    headline: { en: 'Platforms and agents inside real operations', ar: 'منصات ووكلاء داخل عمليات حقيقية' },
    body: { en: 'For establishments whose operations run on approvals, documents and decisions: governed platforms and agents that participate in the work itself.',
            ar: 'للمنشآت التي تعمل عملياتها بالاعتمادات والمستندات والقرارات: منصات ووكلاء بحوكمة يشاركون في العمل نفسه.' },
    cta: { en: 'Start a transformation conversation', ar: 'ابدأ حديث التحول' } },
  { id: 'collaboration', name: { en: 'Collaborate or advise', ar: 'تعاون أو استشارة' },
    headline: { en: 'Focused counsel from inside the sectors', ar: 'مشورة مركزة من داخل القطاعات' },
    body: { en: 'Boards, committees and focused collaboration on platform strategy, trust infrastructure and AI operating models in Saudi Arabia and the Gulf.',
            ar: 'مجالس ولجان وتعاون مركز في استراتيجية المنصات وبنية الثقة ونماذج تشغيل الذكاء الاصطناعي في السعودية والخليج.' },
    cta: { en: 'Request a collaboration', ar: 'اطلب تعاونًا' } },
  { id: 'media', name: { en: 'Media & speaking', ar: 'إعلام وحديث' },
    headline: { en: 'A voice from the region on building with agents', ar: 'صوت من المنطقة عن البناء بالوكلاء' },
    body: { en: 'Talks, panels and podcasts on trust infrastructure, money movement, regulated-sector platforms and agentic operations — from a builder who ships.',
            ar: 'أحاديث وجلسات وبودكاست عن بنية الثقة وحركة الأموال ومنصات القطاعات المنظمة وعمليات الوكلاء — من بانٍ يسلّم فعلًا.' },
    cta: { en: 'Invite Waleed to speak', ar: 'ادعُ وليد للحديث' } }
];

const PROFILE = {
  name: { en: 'Waleed Al Harbi', ar: 'وليد الحربي' },
  headline: { en: 'Expert — trust, payments & regulated-sector platforms', ar: 'خبير — الثقة والمدفوعات ومنصات القطاعات المنظمة' },
  positioning: {
    en: 'Waleed Al Harbi is a Riyadh-based expert and venture builder. He builds the trust, money-movement and operating platforms that regulated sectors run on — verification against official sources, open banking and escrow payments, InsurTech, PropTech, logistics and automotive platforms — and puts governed AI agents inside real operations.',
    ar: 'وليد الحربي خبير وباني مشاريع من الرياض. يبني منصات الثقة وحركة الأموال والتشغيل التي تقوم عليها القطاعات المنظمة — التحقق مقابل مصادر رسمية، والمصرفية المفتوحة ومدفوعات الضمان، ومنصات تقنية التأمين والعقار واللوجستك والسيارات — ويضع وكلاء ذكاء اصطناعي بحوكمة داخل العمليات الحقيقية.'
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
  platforms: 'insurtech insurance proptech real estate logistics automotive cars marketplace platform sector تأمين تقنية التأمين عقار عقارية لوجستك سيارات سوق منصة قطاع شحن أسطول',
  agentic: 'ai agent agents agentic automation automate mcp content social publishing workflow ذكاء اصطناعي وكيل وكلاء أتمتة محتوى سوشال نشر سير عمل',
  venture: 'venture partner partnership co-build cofound startup invest investment equity build together شراكة شريك مشروع استثمار تأسيس نبني',
  'market-entry': 'market entry enter saudi gulf expansion expand launch region دخول السوق سعودي خليج توسع إطلاق منطقة',
  transform: 'transformation transform operations digitise digitize modernise establishment company تحول عمليات رقمنة منشأة شركة تطوير',
  collaboration: 'collaboration collaborate advisory advise board committee consult تعاون استشارة مجلس لجنة مشورة',
  media: 'media speaking talk podcast panel interview conference إعلام حديث بودكاست مقابلة مؤتمر جلسة'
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
  if (/media|podcast|speaking|إعلام|بودكاست/.test(t)) return 'media';
  if (/advis|board|committee|collaborat|استشارة|مجلس|تعاون/.test(t)) return 'collaboration';
  return 'venture';
}

const T = {
  en: {
    preview: 'Preview agent: I answer only from the approved content on this site. Anything binding is confirmed by Waleed personally.',
    refusal: 'That is a commitment only Waleed can make — I never agree a salary, a price, acceptance, or availability on his behalf. Send the details through the contact form and he will reply personally.',
    proof: p => `Proof on the ground: ${p}.`,
    next: d => `Next step: ${d.cta.en} — /en/contact/?intent=${d.id}`,
    unknown: 'I can answer from what is published here: the four capability engines (trust & compliance, money movement, regulated-sector platforms, agentic AI operations), the live projects, and the partnership paths. Ask me about any of them.',
    suggestions: ['What does NX Trust verify?', 'How do escrow payments work in his platforms?', 'How could we build a venture together?'],
    refusalSuggestions: ['What partnership paths are open?', 'What are the four capability engines?']
  },
  ar: {
    preview: 'وكيل معاينة: أجيب فقط من المحتوى المعتمد في هذا الموقع. وأي التزام يؤكده وليد شخصيًا.',
    refusal: 'هذا التزام لا يقطعه إلا وليد نفسه — لا أتفق نيابة عنه على راتب أو سعر أو قبول أو إتاحة. أرسل التفاصيل عبر نموذج التواصل وسيرد عليك شخصيًا.',
    proof: p => `الدليل على الأرض: ${p}.`,
    next: d => `الخطوة التالية: ${d.cta.ar} — /ar/contact/?intent=${d.id}`,
    unknown: 'أستطيع الإجابة مما هو منشور هنا: محركات القدرات الأربعة (الثقة والامتثال، حركة الأموال، منصات القطاعات المنظمة، عمليات الوكلاء)، والمشاريع الحية، ومسارات الشراكة. اسألني عن أي منها.',
    suggestions: ['ماذا يتحقق منه NX Trust؟', 'كيف تعمل مدفوعات الضمان في منصاته؟', 'كيف نبني مشروعًا معًا؟'],
    refusalSuggestions: ['ما مسارات الشراكة المفتوحة؟', 'ما محركات القدرات الأربعة؟']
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
    body = `${p.name[lg] || p.name.en} — ${p.tagline[lg]}\n\n${p.body[lg]}`;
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
      ? `${x.item.name.ar || x.item.name.en}: ${x.item.tagline ? x.item.tagline.ar : x.item.headline.ar}${x.matched.length ? ` (طابق: ${[...new Set(x.matched)].slice(0, 5).join('، ')})` : ''}`
      : `${x.item.name.en}: ${x.item.tagline ? x.item.tagline.en : x.item.headline.en}${x.matched.length ? ` (matched: ${[...new Set(x.matched)].slice(0, 5).join(', ')})` : ''}`
  }));
  const topCaps = scored.filter(x => x.kind === 'capability').slice(0, 3);
  const points = (topCaps.length ? topCaps : caps.slice(0, 2).map(c => ({ item: c })))
    .flatMap(x => x.item.points[lg].slice(0, 2)).slice(0, 6);
  const summary = lg === 'ar'
    ? (matches.length
      ? `أقوى تطابق مع: ${matches.slice(0, 3).map(m => m.id).join('، ')}. هذا ملخص من صفحة واحدة مبني فقط على حقائق القدرات المعتمدة في الموقع؛ أي التزام يؤكده وليد شخصيًا عبر مسار الشراكة.`
      : 'لا تطابق واضح في النص مع محركات القدرات الأربعة. أرسل التفاصيل عبر مسار الشراكة وسيرد وليد شخصيًا.')
    : (matches.length
      ? `Strongest fit: ${matches.slice(0, 3).map(m => m.id).join(', ')}. This one-page profile is built only from approved capability facts on this site; any commitment is confirmed by Waleed personally through the partnership path.`
      : 'No clear match in the text against the four capability engines. Send the details through the partnership path and Waleed will reply personally.');
  return {
    matches,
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

module.exports = { answer, fit, capabilities, projects, doors, profile, nowItems, rawCapability, L, Llist, clean, detectLang };
