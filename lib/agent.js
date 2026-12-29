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
    tagline: { en: 'Checking who you are dealing with, against official sources', ar: 'التحقق من الطرف الآخر مقابل مصادر رسمية' },
    answer: { en: 'Before a platform lets someone in, it needs to know who they are. Waleed builds that checking layer: identity and company verification (KYC and KYB), commercial registration and IBAN checks against official sources, and screening for money laundering and sanctions. He also sets the rules around the data, so an automated decision can be traced back later and explained.',
              ar: 'قبل ما تسمح المنصة لأي شخص بالدخول، لازم تعرف هو مين. وليد يبني طبقة التحقق هذي: التحقق من الهوية والمنشآت، وفحص السجل التجاري والحساب البنكي مقابل مصادر رسمية، والفحص عن غسل الأموال والعقوبات. ويضبط بعد قواعد التعامل مع البيانات، بحيث يقدر أي قرار مؤتمت يتراجع بعدين وينعرف سببه.' },
    points: { en: ['KYC and KYB checks, plus commercial registration and IBAN verification against official sources', 'Money-laundering, sanctions and PEP screening during onboarding', 'Data protection and privacy rules built into the workflow, with a record of every decision'],
              ar: ['التحقق من الهوية والمنشآت والسجل التجاري والحساب البنكي مقابل مصادر رسمية', 'الفحص عن غسل الأموال والعقوبات والأشخاص ذوي المناصب الحساسة أثناء التأهيل', 'قواعد حماية البيانات والخصوصية داخل سير العمل، مع سجل لكل قرار'] },
    proofProject: 'NX Trust',
    faq: [{ q: { en: 'What does NX Trust verify?', ar: 'وش يتحقق منه NX Trust؟' },
            a: { en: 'NX Trust checks identity and companies (KYC and KYB), commercial registration and IBAN details against official sources. It also screens for money laundering and sanctions.',
                 ar: 'يتحقق NX Trust من الهوية والمنشآت والسجل التجاري وبيانات الحساب البنكي مقابل مصادر رسمية. ويفحص بعد عن غسل الأموال والعقوبات.' } }] },
  { id: 'money', name: { en: 'Money Movement', ar: 'حركة الأموال' },
    tagline: { en: 'How money moves through a platform, and when it is released', ar: 'كيف تتحرك الأموال داخل المنصة، ومتى تنصرف' },
    answer: { en: 'A marketplace has to decide when a buyer pays, when the seller gets the money, and what happens if the deal falls through. Waleed designs those flows. That includes open banking connections, splitting one payment between several parties, and holding funds in escrow until delivery or ownership transfer is confirmed. He uses blockchain and encryption where they solve an actual problem.',
              ar: 'أي سوق رقمي لازم يقرر متى يدفع المشتري، ومتى توصل الفلوس للبائع، وش يصير إذا ما تمت الصفقة. وليد يصمم هذي التدفقات: الربط مع المصرفية المفتوحة، وتقسيم دفعة واحدة بين أكثر من طرف، وحجز المبلغ كضمان لين يتأكد التسليم أو نقل الملكية. ويستخدم البلوكتشين والتشفير إذا كانوا يحلون مشكلة فعلية.' },
    points: { en: ['Open banking connections and account-to-account payments', 'Splitting, holding and releasing payments for marketplaces', 'Blockchain-based payments and encryption, used where they fit'],
              ar: ['الربط مع المصرفية المفتوحة والدفع من حساب إلى حساب', 'تقسيم المدفوعات وحجزها وصرفها للأسواق الرقمية', 'مدفوعات بالبلوكتشين وتشفير، في المواضع اللي يناسبها'] },
    proofProject: 'NX',
    faq: [{ q: { en: 'What payment flows has he designed?', ar: 'وش تدفقات الدفع اللي صممها؟' },
            a: { en: 'Splitting payments between parties, authorising and capturing card payments, and holding money in escrow until delivery or ownership transfer. Those are the patterns his marketplace work is built on.',
                 ar: 'تقسيم المدفوعات بين الأطراف، وتفويض مدفوعات البطاقات وتسويتها، وحجز المبلغ كضمان لين يتم التسليم أو نقل الملكية. هذي هي الأنماط اللي يقوم عليها شغله في الأسواق الرقمية.' } }] },
  { id: 'platforms', name: { en: 'Regulated-Sector Platforms', ar: 'منصات القطاعات المنظمة' },
    tagline: { en: 'Platforms for insurance, property, logistics and automotive work', ar: 'منصات للتأمين والعقار واللوجستك والسيارات' },
    answer: { en: 'Some sectors come with a regulator, official systems to connect to, and several parties who all need to see the same record. Waleed builds the operating platforms for those sectors: insurance, real estate, logistics and automotive. The work covers the journey a customer or employee goes through, including the checks and payments in the middle of it.',
              ar: 'بعض القطاعات عندها جهة منظمة، وأنظمة رسمية لازم تتربط معها، وأطراف كثيرة تحتاج تشوف نفس السجل. وليد يبني منصات التشغيل لهذي القطاعات: التأمين والعقار واللوجستك والسيارات. الشغل يغطي رحلة العميل أو الموظف من أولها لآخرها، بما فيها التحقق والمدفوعات اللي في وسطها.' },
    points: { en: ['Insurance: brokerage operations, connections to insurers, issuing policies inside other products', 'Property and logistics platforms connected to official systems', 'Car marketplaces: booking a car, holding the payment, arranging insurance and transferring ownership'],
              ar: ['التأمين: عمليات الوساطة والربط مع شركات التأمين وإصدار الوثائق داخل منتجات ثانية', 'منصات عقارية ولوجستية مرتبطة بأنظمة رسمية', 'أسواق السيارات: حجز السيارة وحجز المبلغ وترتيب التأمين ونقل الملكية'] },
    proofProject: 'Business Hub',
    faq: [{ q: { en: 'Which sectors do the platforms cover?', ar: 'وش القطاعات اللي تغطيها المنصات؟' },
            a: { en: 'Insurance, real estate, logistics and automotive. In each of them, the platform stands or falls on whether its verification and payments hold up under the sector rules.',
                 ar: 'التأمين والعقار واللوجستك والسيارات. وفي كل واحد منها، نجاح المنصة يعتمد على أن التحقق والمدفوعات فيها يصمدون قدام أنظمة القطاع.' } }] },
  { id: 'agentic', name: { en: 'Agentic AI Operations', ar: 'عمليات الذكاء الاصطناعي الوكيلي' },
    tagline: { en: 'AI agents doing operational work, with approval where it counts', ar: 'وكلاء ذكاء اصطناعي يشتغلون في العمليات، والاعتماد عند الحاجة' },
    answer: { en: 'Waleed gives AI agents actual jobs inside a business: preparing work, coordinating between systems, and drafting decisions for a person to approve. Content and social publishing can run on a schedule the same way, stopping at an approval gate before anything goes out. He also exposes platforms through MCP, so other agents can find them and ask questions.',
              ar: 'وليد يعطي وكلاء الذكاء الاصطناعي مهام فعلية داخل الشغل: تجهيز الأعمال، والتنسيق بين الأنظمة، وصياغة قرارات يعتمدها الإنسان. ونشر المحتوى والسوشال يمشي بنفس الطريقة على جدول، ويوقف عند بوابة اعتماد قبل ما يطلع أي شيء. ويربط المنصات عبر MCP عشان تقدر وكلاء ثانية تكتشفها وتسألها.' },
    points: { en: ['Agents working inside business workflows, within set limits', 'Articles and social posts prepared automatically and published after human approval', 'MCP connections so other agents can discover a platform and use it'],
              ar: ['وكلاء يشتغلون داخل سير عمل الشركة، ضمن حدود محددة', 'مقالات ومنشورات سوشال تتجهز تلقائيا وتنشر بعد اعتماد بشري', 'ربط عبر MCP عشان تكتشف الوكلاء الثانية المنصة وتستخدمها'] },
    proofProject: 'Orbit',
    faq: [{ q: { en: 'What does agentic operations mean here?', ar: 'وش المقصود بعمليات الوكلاء هنا؟' },
            a: { en: 'Agents take part in the work itself. They prepare, coordinate and draft, and a person approves the steps that carry risk. What an agent is allowed to do is set in advance.',
                 ar: 'الوكلاء يشاركون في الشغل نفسه. يجهزون وينسقون ويصيغون، والإنسان يعتمد الخطوات اللي فيها مخاطرة. وحدود ما يقدر الوكيل يسويه تنحط من البداية.' } }] }
];

const FALLBACK_PROJECTS = [
  { id: 'nx', name: 'NX', tagline: { en: 'The company behind the platforms', ar: 'الشركة اللي وراء المنصات' },
    body: { en: 'NX builds verification, payments and operations systems for businesses. That covers checking customers and companies, smart websites, and automating the daily work of running a company.',
            ar: 'تبني NX أنظمة التحقق والمدفوعات والتشغيل للمنشآت. يشمل هذا التحقق من العملاء والشركات، والمواقع الذكية، وأتمتة شغل الشركة اليومي.' }, capability: 'trust' },
  { id: 'orbit', name: 'Orbit', tagline: { en: 'One platform for running a business activity', ar: 'منصة واحدة لتشغيل نشاطك' },
    body: { en: 'Orbit gives a business its own platform for products, subscriptions and bookings, along with its content and social accounts. Other agents can connect to it through MCP.',
            ar: 'يعطي Orbit المنشأة منصة خاصة فيها منتجاتها واشتراكاتها وحجوزاتها، مع محتواها وحساباتها في السوشال. وتقدر الوكلاء الثانية تتصل فيه عبر MCP.' }, capability: 'agentic' },
  { id: 'business-hub', name: 'Business Hub', tagline: { en: 'Running company operations with less manual work', ar: 'تشغيل عمليات الشركة بجهد يدوي أقل' },
    body: { en: 'Business Hub connects a company website, its applications and its internal systems so work moves between them without someone retyping it. Content and social posts are prepared automatically and go out after approval.',
            ar: 'يربط Business Hub موقع الشركة وتطبيقاتها وأنظمتها الداخلية، بحيث ينتقل الشغل بينها بدون ما أحد يعيد إدخاله. المحتوى ومنشورات السوشال تتجهز تلقائيا وتنشر بعد الاعتماد.' }, capability: 'platforms' },
  { id: 'nx-trust', name: 'NX Trust', tagline: { en: 'Verification checks in one product', ar: 'فحوصات التحقق في منتج واحد' },
    body: { en: 'NX Trust checks identity and companies, commercial registration and IBAN details against official sources. It also screens for money laundering and sanctions.',
            ar: 'يتحقق NX Trust من الهوية والمنشآت والسجل التجاري وبيانات الحساب البنكي مقابل مصادر رسمية. ويفحص بعد عن غسل الأموال والعقوبات.' }, capability: 'trust' }
];

const FALLBACK_DOORS = [
  { id: 'venture', name: { en: 'Build a venture together', ar: 'نبني مشروع مع بعض' },
    headline: { en: 'A partner who builds and operates', ar: 'شريك يبني ويشغّل' },
    body: { en: 'If you have distribution, capital or access to a market, Waleed can build the verification, payments and platform side and run it with you.',
            ar: 'إذا عندك توزيع أو رأس مال أو وصول لسوق، يقدر وليد يبني جانب التحقق والمدفوعات والمنصة ويشغله معك.' },
    cta: { en: 'Discuss a joint venture', ar: 'مناقشة مشروع مشترك' } },
  { id: 'market-entry', name: { en: 'Enter the Saudi and Gulf market', ar: 'دخول السوق السعودي والخليجي' },
    headline: { en: 'Entering a regulated market, with help from inside it', ar: 'دخول سوق منظم بمساعدة من داخله' },
    body: { en: 'Most Gulf market entries get stuck on the same things: verifying customers, taking payments, meeting compliance rules and connecting to official systems. That is the work Waleed does.',
            ar: 'أغلب محاولات دخول سوق الخليج تتعثر في نفس الأشياء: التحقق من العملاء، واستقبال المدفوعات، والالتزام بالأنظمة، والربط مع الأنظمة الرسمية. وهذا هو شغل وليد.' },
    cta: { en: 'Discuss market entry', ar: 'مناقشة دخول السوق' } },
  { id: 'transform', name: { en: 'Fix how a regulated operation runs', ar: 'تطوير تشغيل عملية منظمة' },
    headline: { en: 'Platforms and agents that do part of the work', ar: 'منصات ووكلاء يقومون بجزء من الشغل' },
    body: { en: 'If your operation runs on approvals, documents and decisions, Waleed can put a platform under it and let agents handle the repetitive parts. People keep the decisions that matter.',
            ar: 'إذا شغلك يعتمد على اعتمادات ومستندات وقرارات، يقدر وليد يبني منصة تحته ويخلي الوكلاء يتولون الأجزاء المتكررة. والقرارات المهمة تبقى عند الناس.' },
    cta: { en: 'Discuss operational transformation', ar: 'مناقشة تحول العمليات' } },
  { id: 'collaboration', name: { en: 'Collaborate or get advice', ar: 'تعاون أو استشارة' },
    headline: { en: 'Advice from someone working in these sectors', ar: 'مشورة من شخص يشتغل في هذي القطاعات' },
    body: { en: 'Waleed joins boards and committees and takes on focused work about platform strategy, verification systems and using AI agents in Saudi Arabia and the Gulf.',
            ar: 'يشارك وليد في مجالس ولجان، ويتولى أعمال محددة في استراتيجية المنصات وأنظمة التحقق واستخدام وكلاء الذكاء الاصطناعي في السعودية والخليج.' },
    cta: { en: 'Discuss your product', ar: 'مناقشة منتجك' } },
  { id: 'media', name: { en: 'Media and speaking', ar: 'إعلام ومشاركات' },
    headline: { en: 'Talking about building platforms and agents in this region', ar: 'حديث عن بناء المنصات والوكلاء في المنطقة' },
    body: { en: 'Waleed speaks on panels and podcasts about verification, payments, regulated-sector platforms and AI agents in operations. He talks about work he has actually built.',
            ar: 'يتكلم وليد في الجلسات والبودكاست عن التحقق والمدفوعات ومنصات القطاعات المنظمة ووكلاء الذكاء الاصطناعي في العمليات. ويتكلم عن شغل بناه بنفسه.' },
    cta: { en: 'Invite Waleed to speak', ar: 'دعوة وليد للتحدث' } }
];

const PROFILE = {
  name: { en: 'Waleed Al Harbi', ar: 'وليد الحربي' },
  headline: { en: 'Expert in trust and payments for regulated sectors', ar: 'خبير في الثقة والمدفوعات للقطاعات المنظمة' },
  positioning: {
    en: 'Waleed Al Harbi is an expert and venture builder based in Riyadh. His work sits where platforms meet regulation: checking identities and companies against official sources, moving money through open banking and escrow, and building the systems insurers, property firms, logistics operators and car marketplaces run on day to day. He also puts AI agents to work inside those operations, with a person approving anything that matters.',
    ar: 'وليد الحربي خبير وباني مشاريع، مقيم في الرياض. شغله في النقطة اللي تلتقي فيها المنصات بالتنظيم: التحقق من الهويات والمنشآت مقابل مصادر رسمية، وحركة الأموال عبر المصرفية المفتوحة والضمان، وبناء الأنظمة اللي تعتمد عليها شركات التأمين والعقار واللوجستك وأسواق السيارات في شغلها اليومي. ويشغّل وكلاء ذكاء اصطناعي داخل هذي العمليات، على أن يعتمد الإنسان أي خطوة مهمة قبل تنفيذها.'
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
    preview: 'Note: this is a preview agent. It answers from the approved content on this site, and Waleed confirms anything binding himself.',
    refusal: 'I cannot agree to that for him. Salary, price, acceptance and availability are decisions Waleed makes himself. Send the details through the contact form and he will reply to you directly.',
    proof: p => `Where to see it: ${p}.`,
    next: d => `Next step: ${d.cta.en}. /en/contact/?intent=${d.id}`,
    unknown: 'I only know what is published here. That covers four areas of work: trust and compliance, money movement, platforms for regulated sectors, and AI agents in operations. There are also the live projects and the ways to partner with him. Ask about any of those.',
    suggestions: ['What does NX Trust check?', 'How does escrow work in his platforms?', 'What would building a venture together look like?'],
    refusalSuggestions: ['What are the ways to partner with him?', 'What are his four areas of work?']
  },
  ar: {
    preview: 'تنبيه: هذا وكيل معاينة. يجيب من المحتوى المعتمد في هذا الموقع، وأي التزام يؤكده وليد بنفسه.',
    refusal: 'ما أقدر أوافق على هذا نيابة عنه. الراتب والسعر والقبول والإتاحة قرارات يتخذها وليد بنفسه. أرسل التفاصيل عبر نموذج التواصل وبيرد عليك مباشرة.',
    proof: p => `المشروع اللي يثبت هذا: ${p}.`,
    next: d => `الخطوة التالية: ${d.cta.ar}. /ar/contact/?intent=${d.id}`,
    unknown: 'معلوماتي محدودة بالمنشور هنا. يشمل هذا أربع مجالات شغل: الثقة والامتثال، وحركة الأموال، ومنصات القطاعات المنظمة، ووكلاء الذكاء الاصطناعي في العمليات. وفيه بعد المشاريع الحية وطرق الشراكة معه. اسأل عن أي منها.',
    suggestions: ['وش يتحقق منه NX Trust؟', 'كيف يشتغل الضمان في منصاته؟', 'كيف ممكن نبني مشروع مع بعض؟'],
    refusalSuggestions: ['وش طرق الشراكة معه؟', 'وش مجالات شغله الأربعة؟']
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
      ? `أقرب التطابقات: ${topNames.join('، ')}. هذا الملخص مبني على حقائق مجالات الخبرة المنشورة في الموقع فقط. وأي التزام يؤكده وليد بنفسه بعد التعريف بالفرصة عبر الموقع.`
      : 'ما فيه شيء في النص يطابق بوضوح مجالات شغله الأربعة. أرسل التفاصيل عبر مسار الشراكة وبيرد وليد بنفسه.')
    : (matches.length
      ? `The closest matches are ${topNames.join(', ')}. This summary uses only the expertise facts published on this site. Waleed confirms any commitment himself, after the opportunity is introduced through the site.`
      : 'Nothing in this text lines up clearly with his four areas of work. Introduce it through the site and Waleed will review it personally.');
  const signals = [
    [/market|customers|users|revenue|سوق|عملاء|مستخدم|إيراد/i,
      { en: 'Who are the first customers, and is there revenue or a licence already?', ar: 'من أول العملاء؟ وهل فيه إيراد أو ترخيص قائم؟' }],
    [/timeline|launch|deadline|month|quarter|موعد|إطلاق|شهر|ربع/i,
      { en: 'What is the timeline, and what must exist first?', ar: 'ما الجدول الزمني، وما أول شيء لازم يوجد؟' }],
    [/team|partner|founder|investor|فريق|شريك|مؤسس|مستثمر/i,
      { en: 'Who is on the other side: team, partners, investors?', ar: 'من الطرف الآخر: الفريق والشركاء والمستثمرون؟' }],
    [/scope|role|mandate|lead|نطاق|دور|مهمة|قيادة/i,
      { en: 'What exactly would Waleed own: scope, authority, and success measure?', ar: 'ما الذي سيملكه وليد بالضبط: النطاق والصلاحية ومقياس النجاح؟' }]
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

module.exports = { answer, fit, capabilities, projects, doors, profile, nowItems, rawCapability, L, Llist, clean, detectLang };
