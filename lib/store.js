'use strict';
/* Embedded SQLite data store (Node built-in node:sqlite, zero external
   dependencies), seeded on first run. The database file lives at
   DATA_DIR/waleed.db — in production DATA_DIR=/app/data on a Coolify
   persistent volume, so data survives redeploys. Callers keep the same
   synchronous load()/save() interface; the in-memory object shape is
   unchanged. A legacy DATA_DIR/db.json is imported once on first boot
   (then renamed db.json.imported) if the database is still empty.
   Requires Node >= 22.13 (node:sqlite unflagged; Dockerfile pins
   node:22-alpine, which tracks the latest 22.x).

   Concept G2 seed rules:
   - No published seed articles: the public blog starts in its empty state.
     Seed articles are clearly-marked DRAFT demo explainers (one per
     capability engine, plus two Arabic) that already satisfy the publish
     gate, so Waleed can approve and publish them as-is. They state generic
     capability facts only — no fabricated personal opinions or claims.
   - Social/calendar seeds are tied to those drafts and sit in review:
     the approval gate is never bypassed by seed data.
   - Requests keep new door intents (venture, market-entry, transform,
     collaboration, media). */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, '..', 'data');
const DB_FILE = path.join(DATA_DIR, 'waleed.db');
const LEGACY_JSON = path.join(DATA_DIR, 'db.json');
const id = () => crypto.randomBytes(6).toString('hex');
const daysFromNow = (n, hour = 10) => {
  const d = new Date(); d.setDate(d.getDate() + n); d.setHours(hour, 0, 0, 0);
  return d.toISOString();
};
const VERSION = 2;
const EXPERT_TITLE_EN = 'Expert — trust, payments & regulated-sector platforms';
const EXPERT_TITLE_AR = 'خبير — الثقة والمدفوعات ومنصات القطاعات المنظمة';
const LEGACY_INTENT_MAP = { leadership: 'transform', partnership: 'venture', advisory: 'collaboration', 'nx-service': 'transform' };

/* NX-copy settings defaults: MCP, AI and publishing hubs (settings tabs).
   Secrets never live here — tokens/keys are environment variables only;
   these objects hold switches, schedules and approved knowledge text. */
function defaultHubSettings() {
  return {
    mcp: { publicEnabled: true, privateEnabled: true, disabledTools: [] },
    ai: {
      provider: '', model: '', baseUrl: '', knowledge: '',
      monthlyTokenCap: 200000, maxOutputTokens: 600, ratePerHour: 30,
      guardrails: { noCommitments: true, approvalGate: true, handoffToContact: true }
    },
    mail: { from: '', replyTo: '', customerFrom: '', inboundAddress: '',
      notifyEmail: '', notifyOnNewRequest: true, apiKeyEnc: '', webhookSecretEnc: '' },
    publishing: {
      approvalRequired: true, shareDelayHours: 2, executor: '',
      shareChannels: ['x', 'linkedin', 'instagram'],
      streams: {
        blog: { enabled: true, days: 'sun-thu', time: '09:00' },
        blog_social: { enabled: true, days: 'sun-thu', time: '13:00' },
        social: { enabled: true, days: 'daily', time: '17:00' }
      }
    }
  };
}

function seedNowLog() {
  return [
    { id: id(), textEn: 'Building NX Trust: KYC/KYB, commercial-registration and IBAN verification against official sources.',
      textAr: 'بناء NX Trust: التحقق من الهوية والمنشآت والسجل التجاري والحساب البنكي مقابل مصادر رسمية.', at: daysFromNow(-2, 9) },
    { id: id(), textEn: 'Shipping Orbit and Business Hub: operating platforms with governed agents and approval-gated publishing.',
      textAr: 'إطلاق Orbit وBusiness Hub: منصات تشغيل بوكلاء بحوكمة ونشر ببوابة اعتماد.', at: daysFromNow(-5, 9) },
    { id: id(), textEn: 'Writing on trust infrastructure, money movement and regulated-sector platforms.',
      textAr: 'الكتابة عن بنية الثقة وحركة الأموال ومنصات القطاعات المنظمة.', at: daysFromNow(-9, 9) }
  ];
}

function seedArticles() {
  const mk = (a) => ({ id: id(), status: 'draft', demo: true, publishedAt: null,
    createdAt: daysFromNow(-3), summary: a.answerSummary, pillar: a.category, ...a });
  return [
    mk({ slug: 'what-kyc-kyb-verification-checks', lang: 'en', category: 'trust',
      title: 'What KYC and KYB verification actually checks',
      body: 'Verification is not a form. KYC checks that a person is who they claim to be; KYB checks that an establishment exists, is registered, and is represented by the person signing for it. Commercial-registration and IBAN checks against official sources close the gap between what a customer typed and what is true.\n\nPlatforms that treat verification as a final checkbox inherit fraud, failed payments and regulatory findings. Platforms that build it into onboarding — identity, establishment, bank account, AML and sanctions screening in one journey — turn trust into infrastructure every later step can rely on.',
      seoTitle: 'What KYC and KYB Verification Actually Checks — Waleed Al Harbi',
      seoDescription: 'KYC, KYB, commercial-registration and IBAN verification against official sources, plus AML screening: how trust infrastructure works inside regulated platforms.',
      answerSummary: 'KYC verifies a person, KYB verifies an establishment and its representative; commercial-registration and IBAN checks against official sources, with AML and sanctions screening, make trust infrastructure inside the onboarding journey.',
      faq: [
        { q: 'What is the difference between KYC and KYB?', a: 'KYC verifies an individual identity. KYB verifies an establishment: its registration, status, and whether the person acting for it is authorised to do so.' },
        { q: 'Why verify against official sources?', a: 'Typed data can be wrong or fabricated. Checking registration and bank-account details against official sources confirms the facts a platform will rely on for payments and compliance.' }
      ] }),
    mk({ slug: 'escrow-hold-capture-marketplace-payments', lang: 'en', category: 'money',
      title: 'Escrow, hold and capture: how marketplace money should move',
      body: 'In a marketplace, the dangerous moment is payment before delivery. Authorise–hold–capture design solves it: funds are authorised and held when the deal starts, split between the parties who must be paid, and captured only when delivery or ownership transfer is confirmed.\n\nOpen banking adds account-to-account rails to the same pattern, and blockchain payment infrastructure can add programmable release where it genuinely helps. The principle does not change: money moves when the underlying fact becomes true, not before.',
      seoTitle: 'Escrow, Hold and Capture: Marketplace Payment Design — Waleed Al Harbi',
      seoDescription: 'How authorise, hold, split, capture and escrow flows protect marketplace deals, with open banking and blockchain rails where they add real trust.',
      answerSummary: 'Marketplace payments should authorise and hold funds at deal start, split them between parties, and capture or release from escrow only when delivery or ownership transfer is confirmed.',
      faq: [
        { q: 'What is the difference between hold and capture?', a: 'A hold reserves funds without moving them. Capture settles the payment. Separating the two lets a platform confirm delivery before money finally moves.' },
        { q: 'Where does escrow fit?', a: 'Escrow holds funds with a neutral arrangement until agreed conditions are met, then releases them — the same hold-and-release logic at deal level.' }
      ] }),
    mk({ slug: 'regulated-sector-platforms-many-parties-hard-rules', lang: 'en', category: 'platforms',
      title: 'Regulated-sector platforms: many parties, hard rules',
      body: 'Insurance, real estate, logistics and automotive share one structure: many parties, hard rules, and official systems that must agree with your platform. A brokerage platform must connect insurers, customers and financial controls. A property platform must agree with registration and leasing systems. A freight platform must verify carriers before it moves money.\n\nThe platforms that survive are built as governed workflows, not screens: verification, payments and compliance designed into every journey from the first step.',
      seoTitle: 'Regulated-Sector Platforms: Many Parties, Hard Rules — Waleed Al Harbi',
      seoDescription: 'InsurTech, PropTech, logistics and automotive platforms share many parties and hard rules; governed workflows with verification, payments and compliance are what survive.',
      answerSummary: 'Regulated-sector platforms succeed when verification, payments and compliance are designed into governed workflows, because many parties and official systems must agree at every step.',
      faq: [
        { q: 'Which sectors count as regulated platforms?', a: 'Insurance, real estate, logistics, automotive and financial services — anywhere official registration, licensing or compliance rules shape the workflow.' },
        { q: 'What breaks first in these platforms?', a: 'Usually trust: unverified parties, payments released before facts are confirmed, and integrations treated as an afterthought instead of the core design.' }
      ] }),
    mk({ slug: 'agents-inside-operations-approval-gates', lang: 'en', category: 'agentic',
      title: 'Automating operations with AI agents, with human approval',
      body: 'An agent in a chat box answers questions. An agent inside operations participates in execution, coordination and decision support — preparing drafts, classifying requests, scheduling content — under governance, with a human approval gate before anything binding or public happens.\n\nExposing a platform through MCP extends the same idea outward: other agents can discover capabilities, ask questions and submit structured requests, while commitments stay with people.',
      seoTitle: 'Automating Operations With AI Agents — Waleed Al Harbi',
      seoDescription: 'Governed AI agents inside real workflows, automated content and social publishing with human approval, and MCP surfaces other agents can call.',
      answerSummary: 'AI operations automation uses specialised agents for routine execution, coordination, and decision support. A person approves important or binding steps, and MCP lets other agents use defined tools.',
      faq: [
        { q: 'What is an approval gate?', a: 'A point where automation stops and a person approves before publication, payment or any binding step. Drafts can be automatic; commitments cannot.' },
        { q: 'What does MCP add?', a: 'A standard way for other agents to discover a platform’s tools, read its capabilities and submit structured requests — the agent-facing front door.' }
      ] }),
    mk({ slug: 'ma-yatahaqqaq-minhu-kyc-kyb', lang: 'ar', category: 'trust',
      title: 'ماذا يتحقق منه فحص الهوية والمنشآت فعليًا؟',
      body: 'التحقق ليس نموذجًا يُملأ. فحص الهوية يتأكد أن الشخص هو من يدّعي، وفحص المنشأة يتأكد أنها قائمة ومسجلة وأن من يوقّع عنها مخوّل بذلك. والتحقق من السجل التجاري والحساب البنكي مقابل مصادر رسمية يغلق الفجوة بين ما كتبه العميل وما هو صحيح فعلًا.\n\nالمنصات التي تعامل التحقق كخانة أخيرة ترث الاحتيال والمدفوعات الفاشلة والملاحظات التنظيمية. أما المنصات التي تبنيه داخل رحلة التأهيل — هوية ومنشأة وحساب بنكي وفحص مكافحة غسل أموال وعقوبات في رحلة واحدة — فتحوّل الثقة إلى بنية يعتمد عليها كل خطوة لاحقة.',
      seoTitle: 'ماذا يتحقق منه فحص الهوية والمنشآت؟ — وليد الحربي',
      seoDescription: 'التحقق من الهوية والمنشآت والسجل التجاري والحساب البنكي مقابل مصادر رسمية، مع فحص مكافحة غسل الأموال: كيف تعمل بنية الثقة داخل المنصات المنظمة.',
      answerSummary: 'فحص الهوية يتحقق من الشخص، وفحص المنشأة يتحقق من قيامها وممثلها؛ والتحقق من السجل التجاري والحساب البنكي مقابل مصادر رسمية مع فحص مكافحة غسل الأموال يجعل الثقة بنية داخل رحلة التأهيل.',
      faq: [
        { q: 'ما الفرق بين فحص الهوية وفحص المنشأة؟', a: 'فحص الهوية يتحقق من هوية فرد. وفحص المنشأة يتحقق من تسجيلها وحالتها وما إذا كان من يتصرف عنها مخوّلًا بذلك.' },
        { q: 'لماذا التحقق مقابل مصادر رسمية؟', a: 'البيانات المكتوبة قد تكون خاطئة أو مختلقة. التحقق من التسجيل والحساب البنكي مقابل مصادر رسمية يؤكد الحقائق التي ستعتمد عليها المنصة في المدفوعات والامتثال.' }
      ] }),
    mk({ slug: 'al-wukala-dakhil-al-amaliyat', lang: 'ar', category: 'agentic',
      title: 'أتمتة العمليات بوكلاء الذكاء الاصطناعي',
      body: 'وكيل في نافذة محادثة يجيب عن الأسئلة. أما وكيل داخل العمليات فيشارك في التنفيذ والتنسيق ودعم القرار — يجهّز المسودات ويصنّف الطلبات ويجدول المحتوى — تحت حوكمة، وببوابة اعتماد بشرية قبل أي خطوة ملزمة أو منشورة.\n\nوعرض المنصة عبر MCP يمدّ الفكرة نفسها إلى الخارج: يستطيع وكلاء آخرون اكتشاف القدرات وطرح الأسئلة وتقديم طلبات منظمة، بينما تبقى الالتزامات بيد البشر.',
      seoTitle: 'أتمتة العمليات بوكلاء الذكاء الاصطناعي — وليد الحربي',
      seoDescription: 'وكلاء ذكاء اصطناعي بحوكمة داخل سير عمل حقيقي، ونشر مؤتمت للمحتوى والسوشال باعتماد بشري، وواجهات MCP يناديها وكلاء آخرون.',
      answerSummary: 'تستخدم أتمتة العمليات بالذكاء الاصطناعي وكلاء متخصصين في الأعمال الروتينية والتنسيق ودعم القرار، مع اعتماد الإنسان للخطوات المهمة أو الملزمة.',
      faq: [
        { q: 'ما بوابة الاعتماد؟', a: 'نقطة تتوقف عندها الأتمتة ويعتمد إنسان قبل النشر أو الدفع أو أي خطوة ملزمة. المسودات يمكن أن تكون تلقائية؛ الالتزامات لا.' },
        { q: 'ماذا يضيف MCP؟', a: 'طريقة معيارية ليكتشف وكلاء آخرون أدوات المنصة ويقرؤوا قدراتها ويقدموا طلبات منظمة — الباب الأمامي الموجه للوكلاء.' }
      ] })
  ];
}

function seedSocial(articles) {
  const bySlug = Object.fromEntries(articles.map(a => [a.slug, a]));
  const mk = (channel, slug, text, variants, days) => ({
    id: id(), channel, status: 'review', scheduledAt: daysFromNow(days, 13),
    text, variants, origin: 'article', articleSlug: slug, articleId: bySlug[slug] ? bySlug[slug].id : null,
    approvedBy: null, demo: true, createdAt: daysFromNow(-1)
  });
  return [
    mk('x', 'what-kyc-kyb-verification-checks',
      'Verification is not a form. KYC checks the person, KYB checks the establishment, and official-source checks close the gap between typed data and truth.',
      { x: '', linkedin: 'Trust is infrastructure: identity, establishment, bank account and AML screening in one onboarding journey — not a checkbox at the end.', instagram: 'Trust is infrastructure, not a checkbox.' }, 1),
    mk('linkedin', 'escrow-hold-capture-marketplace-payments',
      'Marketplace money should move when the underlying fact becomes true: authorise, hold, split, then capture on delivery or ownership transfer.',
      { x: 'Authorise. Hold. Split. Capture on delivery. That is how marketplace money should move.', linkedin: '', instagram: 'Money moves when the fact becomes true.' }, 3),
    mk('instagram', 'agents-inside-operations-approval-gates',
      'Automating operations with AI agents: drafts can be automatic, but commitments need human approval.',
      { x: 'Drafts can be automatic. Commitments need human approval.', linkedin: 'AI agents can help with routine execution and decision support. People should approve anything binding or public.', instagram: '' }, 5)
  ];
}

function seedCalendar(articles) {
  const t = slug => { const a = articles.find(x => x.slug === slug); return a ? a.title : slug; };
  return [
    { id: id(), title: t('what-kyc-kyb-verification-checks'), titleAr: 'ماذا يتحقق منه فحص الهوية والمنشآت؟', channel: 'blog', status: 'review', date: daysFromNow(1, 9), pillar: 'trust', articleSlug: 'what-kyc-kyb-verification-checks', notes: 'Demo draft awaiting approval' },
    { id: id(), title: t('escrow-hold-capture-marketplace-payments'), titleAr: 'الضمان والحجز والتسوية: كيف تتحرك أموال الأسواق', channel: 'blog', status: 'drafting', date: daysFromNow(4, 9), pillar: 'money', articleSlug: 'escrow-hold-capture-marketplace-payments', notes: '' },
    { id: id(), title: t('regulated-sector-platforms-many-parties-hard-rules'), titleAr: 'منصات القطاعات المنظمة: أطراف كثيرة وقواعد صارمة', channel: 'blog', status: 'drafting', date: daysFromNow(7, 9), pillar: 'platforms', articleSlug: 'regulated-sector-platforms-many-parties-hard-rules', notes: '' },
    { id: id(), title: t('agents-inside-operations-approval-gates'), titleAr: 'أتمتة العمليات بوكلاء الذكاء الاصطناعي', channel: 'blog', status: 'idea', date: daysFromNow(10, 9), pillar: 'agentic', articleSlug: 'agents-inside-operations-approval-gates', notes: '' },
    { id: id(), title: 'X thread: verification against official sources', titleAr: 'سلسلة: التحقق مقابل مصادر رسمية', channel: 'x', status: 'review', date: daysFromNow(1, 13), pillar: 'trust', articleSlug: 'what-kyc-kyb-verification-checks', notes: 'Waiting for Waleed approval' }
  ];
}

function seedStats() {
  return {
    demo: true,
    visits30d: 4820, visitors30d: 3615, avgSessionSec: 214,
    sources: [ { name: 'Organic search', visits: 1735 }, { name: 'X', visits: 964 }, { name: 'LinkedIn', visits: 771 }, { name: 'Direct', visits: 868 }, { name: 'AI search engines', visits: 482 } ],
    topPages: [ { path: '/en/', views: 1490 }, { path: '/ar/', views: 1105 }, { path: '/en/capabilities/', views: 642 }, { path: '/en/projects/', views: 518 }, { path: '/en/partner/', views: 391 } ],
    content: [ { title: 'What KYC and KYB verification actually checks', views: 0, shares: 0 }, { title: 'Automating operations with AI agents, with human approval', views: 0, shares: 0 } ]
  };
}

function seed() {
  const articles = seedArticles();
  return {
    version: VERSION,
    settings: {
      focus: 'partnership',
      nowLog: seedNowLog(),
      profile: {
        nameEn: 'Waleed Al Harbi', nameAr: 'وليد الحربي',
        titleEn: EXPERT_TITLE_EN, titleAr: EXPERT_TITLE_AR,
        org: 'NX', cityEn: 'Riyadh, Saudi Arabia', cityAr: 'الرياض، السعودية',
        email: 'w@waleed.in', phone: '+966570009449'
      },
      social: {
        x: 'wwharbi',       // Waleed's X handle, confirmed by him 2026-12-30
        instagram: 'ww.o',  // known account
        linkedin: ''        // to be filled with Waleed's real LinkedIn slug
      },
      seo: {
        titleSuffixEn: 'Waleed Al Harbi — Expert in Trust, Payments & Regulated-Sector Platforms, Riyadh',
        titleSuffixAr: 'وليد الحربي — خبير الثقة والمدفوعات ومنصات القطاعات المنظمة، الرياض',
        descriptionEn: 'Waleed Al Harbi is an expert and venture builder based in Riyadh. He builds verification systems, open-banking and escrow payment products, platforms for regulated sectors, and AI automation for routine operations.',
        descriptionAr: 'وليد الحربي خبير وباني مشاريع مقيم في الرياض. يبني أنظمة التحقق، ومنتجات المصرفية المفتوحة ومدفوعات الضمان، ومنصات للقطاعات المنظمة، وحلولًا لأتمتة العمليات الروتينية بالذكاء الاصطناعي.',
        siteNameEn: 'Waleed Al Harbi', siteNameAr: 'وليد الحربي',
        keywordsEn: 'Waleed Al Harbi, areas of expertise, NX Trust, KYC, KYB, open banking, escrow payments, InsurTech, PropTech, logistics platforms, AI operations automation, Riyadh',
        keywordsAr: 'وليد الحربي, مجالات الخبرة, NX Trust, التحقق من الهوية والمنشآت, المصرفية المفتوحة, مدفوعات الضمان, تقنية التأمين, التقنية العقارية, منصات اللوجستك, وكلاء الذكاء الاصطناعي, الرياض',
        ogImageEn: '/img/og-en.jpg', ogImageAr: '/img/og-ar.jpg',
        favicon: '', logo: '', robotsDefault: 'index,follow',
        llmsEnabled: true, llmsFullEnabled: true,
        knowsAbout: 'Trust and compliance, KYC and KYB verification, FinTech and open banking, Payment infrastructure and escrow, Blockchain settlement, InsurTech, PropTech, Logistics platforms, Automotive platforms, AI operations automation, Digital governance and data protection, Venture building, Saudi and Gulf market entry',
        pages: {}
      },
      ...defaultHubSettings(),
      connections: {
        x: { connected: false, note: 'Not linked in preview' },
        instagram: { connected: false, note: 'Not linked in preview' },
        linkedin: { connected: false, note: 'Not linked in preview' }
      }
    },
    calendar: seedCalendar(articles),
    articles,
    social: seedSocial(articles),
    requests: [
      { id: id(), ref: 'W-1001', intent: 'venture', name: 'Demo Partner (test)', org: 'Example Ventures', email: 'demo@example.com', phone: '', message: 'TEST submission seeded for preview. Interested in co-building a verified-carrier logistics platform for the Gulf.', status: 'new', notes: [], messages: [], demo: true, createdAt: daysFromNow(-1, 12) },
      { id: id(), ref: 'W-1002', intent: 'market-entry', name: 'Demo Entrant (test)', org: 'Example Group', email: 'entrant@example.com', phone: '', message: 'TEST submission seeded for preview. Entering the Saudi market; need verification, payments and compliance layer.', status: 'reviewing', messages: [], notes: [{ body: 'Seed note: check market-entry scope before replying.', at: daysFromNow(0, 9) }], demo: true, createdAt: daysFromNow(-2, 15) },
      { id: id(), ref: 'W-1003', intent: 'media', name: 'Demo Producer (test)', org: 'Example Podcast', email: 'producer@example.com', phone: '', message: 'TEST submission seeded for preview. Invitation to discuss trust infrastructure and agents in regulated sectors.', status: 'replied', notes: [], messages: [], demo: true, createdAt: daysFromNow(-4, 10) }
    ],
    requestSeq: 1004,
    /* Real local page events (path/lang/referrer-host/day only, no IP/UA),
       recorded server-side on public page views; feeds Statistics. */
    pageEvents: [],
    notifications: [], mailEvents: [], mcpKeys: [],
    /* Seeded DEMO statistics — clearly labelled in the admin UI, never real. */
    statsDemo: seedStats()
  };
}

/* Safe migration for an existing db.json from the previous concept:
   merge new defaults, replace only demo seed content, map legacy request
   intents, and never wipe real requests or non-demo items. */
function migrate(d) {
  let changed = false;
  const set = (obj, key, value) => { obj[key] = value; changed = true; };
  d.settings = d.settings || {};
  if (!Array.isArray(d.settings.nowLog) || !d.settings.nowLog.length) set(d.settings, 'nowLog', seedNowLog());
  if (!['partnership', 'building', 'visibility'].includes(d.settings.focus)) set(d.settings, 'focus', 'partnership');
  const p = d.settings.profile = d.settings.profile || {};
  if (!p.titleEn || /Director|Manager|Chief/.test(p.titleEn)) set(p, 'titleEn', EXPERT_TITLE_EN);
  if (!p.titleAr || /مدير|رئيس/.test(p.titleAr)) set(p, 'titleAr', EXPERT_TITLE_AR);
  if (!p.org || p.org === 'NX Solutions') set(p, 'org', 'NX');
  const seo = d.settings.seo = d.settings.seo || {};
  const freshSeo = seed().settings.seo;
  for (const k of Object.keys(freshSeo)) {
    if (seo[k] === undefined || seo[k] === '' && !['favicon','logo'].includes(k) || (typeof seo[k] === 'string' && /Director|مدير التحول/.test(seo[k]))) set(seo, k, freshSeo[k]);
  }
  if (!seo.pages || typeof seo.pages !== 'object') set(seo, 'pages', {});
  if (seo.ogImageEn === '/img/og.png') set(seo, 'ogImageEn', '/img/og-en.jpg');
  if (seo.ogImageAr === '/img/og.png') set(seo, 'ogImageAr', '/img/og-ar.jpg');
  const soc = d.settings.social = d.settings.social || {};
  if (!soc.x) set(soc, 'x', 'wwharbi');
  if (!soc.instagram) set(soc, 'instagram', 'ww.o');
  const hub = defaultHubSettings();
  for (const k of Object.keys(hub)) {
    if (!d.settings[k] || typeof d.settings[k] !== 'object') set(d.settings, k, hub[k]);
    else for (const sub of Object.keys(hub[k])) if (d.settings[k][sub] === undefined) set(d.settings[k], sub, hub[k][sub]);
  }
  if (d.settings.publishing && d.settings.publishing.streams) {
    for (const k of Object.keys(hub.publishing.streams))
      if (!d.settings.publishing.streams[k]) set(d.settings.publishing.streams, k, hub.publishing.streams[k]);
  }
  if (!Array.isArray(d.pageEvents)) set(d, 'pageEvents', []);
  for (const coll of ['notifications', 'mailEvents', 'mcpKeys'])
    if (!Array.isArray(d[coll])) set(d, coll, []);
  if (!d.settings.mail || typeof d.settings.mail !== 'object')
    set(d.settings, 'mail', defaultHubSettings().mail);
  else for (const k of Object.keys(defaultHubSettings().mail))
    if (d.settings.mail[k] === undefined) set(d.settings.mail, k, defaultHubSettings().mail[k]);
  if (d.settings.publishing && d.settings.publishing.executor === undefined)
    set(d.settings.publishing, 'executor', '');
  for (const coll of ['calendar', 'articles', 'social', 'requests']) {
    if (!Array.isArray(d[coll])) set(d, coll, []);
  }
  if ((d.version || 1) < VERSION) {
    /* Replace previous-concept demo seeds with G2 demo drafts so the public
       blog starts empty; anything Waleed created (demo !== true) is kept. */
    const articles = seedArticles();
    const keptArticles = d.articles.filter(a => a.demo !== true);
    for (const a of keptArticles) if (!a.category) { a.category = a.pillar || 'platforms'; changed = true; }
    set(d, 'articles', [...articles.filter(a => !keptArticles.some(k => k.slug === a.slug)), ...keptArticles]);
    set(d, 'social', [...seedSocial(articles), ...d.social.filter(s => s.demo !== true)]);
    const oldSeedTitles = new Set(['Agents inside operations, not on top of them',
      'What regulated sectors teach you about platforms', 'X thread: clearing a 3,000-case backlog',
      'LinkedIn post: open banking in Saudi Arabia', 'Instagram clip: one platform, many sectors',
      'Article: escrow, insurance, ownership — one journey']);
    set(d, 'calendar', [...seedCalendar(articles),
      ...d.calendar.filter(c => c.demo !== true && !oldSeedTitles.has(c.title))]);
    if (!d.statsDemo || JSON.stringify(d.statsDemo.topPages || []).match(/ventures|\/cv\//)) set(d, 'statsDemo', seedStats());
    set(d, 'version', VERSION);
  }
  for (const a of d.articles) if (!a.category) { a.category = a.pillar || 'platforms'; changed = true; }
  for (const r of d.requests) {
    if (LEGACY_INTENT_MAP[r.intent]) { r.intent = LEGACY_INTENT_MAP[r.intent]; changed = true; }
    if (!Array.isArray(r.messages)) { r.messages = []; changed = true; }
    if (!Array.isArray(r.notes)) { r.notes = []; changed = true; }
  }
  const maxRef = d.requests.reduce((m, r) => {
    const n = parseInt(String(r.ref || '').replace(/\D/g, ''), 10);
    return Number.isFinite(n) ? Math.max(m, n + 1) : m;
  }, 1004);
  if (!d.requestSeq || d.requestSeq < maxRef) set(d, 'requestSeq', maxRef);
  /* 2026-12-30 copy batch: retire the awkward agentic naming and the
     llms.txt human-visible wording from persisted settings/demo seeds.
     Only exact legacy strings are replaced; Waleed's own edits stay. */
  const LEGACY_COPY = [
    [/Agentic AI operations/g, 'AI operations automation'],
    [/agentic AI/g, 'AI operations automation'],
    [/governed AI agents inside operations/g, 'AI automation for routine operations'],
    [/وكلاء ذكاء اصطناعي بحوكمة داخل العمليات/g, 'حلول لأتمتة العمليات الروتينية بالذكاء الاصطناعي'],
    [/Agents inside operations, with approval gates/g, 'Automating operations with AI agents, with human approval'],
    [/الوكلاء داخل العمليات، ببوابات اعتماد/g, 'أتمتة العمليات بوكلاء الذكاء الاصطناعي'],
    [/عمليات الوكلاء تضع وكلاء متخصصين داخل سير عمل محكوم للتنفيذ والتنسيق ودعم القرار، ببوابات اعتماد بشرية وواجهات MCP للوكلاء الآخرين/g,
     'تستخدم أتمتة العمليات بالذكاء الاصطناعي وكلاء متخصصين في الأعمال الروتينية والتنسيق ودعم القرار، مع اعتماد الإنسان للخطوات المهمة أو الملزمة']
  ];
  const fixLegacy = (obj) => {
    if (!obj || typeof obj !== 'object') return;
    for (const k of Object.keys(obj)) {
      if (typeof obj[k] === 'string') {
        let v = obj[k];
        for (const [re, to] of LEGACY_COPY) v = v.replace(re, to);
        if (v !== obj[k]) set(obj, k, v);
      } else fixLegacy(obj[k]);
    }
  };
  fixLegacy(d.settings && d.settings.seo);
  for (const coll of ['articles', 'social', 'calendar'])
    for (const item of (d[coll] || [])) if (item.demo === true) fixLegacy(item);
  if (d.statsDemo) fixLegacy(d.statsDemo);
  return changed;
}

/* ---------- SQLite persistence ----------
   Schema (docs/DATA-MODEL.md):
     meta(key, value)                       version, requestSeq, schema
     settings(key, data JSON)               one row per settings section
     documents(collection, id, position, status, slug, lang, intent,
               created_at, data JSON)       articles/calendar/social/
                                            requests/pageEvents, order kept
     singletons(key, data JSON)             statsDemo
   save() rewrites state in one transaction (WAL + synchronous=FULL):
   the dataset is one-person scale, so whole-state transactional writes
   keep the synchronous API exact and crash-safe. */
const COLLECTIONS = ['articles', 'calendar', 'social', 'requests', 'pageEvents', 'notifications', 'mailEvents', 'mcpKeys'];
let db = null;
let sql = null;

function openSql() {
  if (sql) return sql;
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const { DatabaseSync } = require('node:sqlite');
  sql = new DatabaseSync(DB_FILE);
  sql.exec(`PRAGMA journal_mode=WAL; PRAGMA synchronous=FULL;
    PRAGMA foreign_keys=ON; PRAGMA busy_timeout=5000;
    CREATE TABLE IF NOT EXISTS meta (key TEXT PRIMARY KEY, value TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, data TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS singletons (key TEXT PRIMARY KEY, data TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS documents (
      collection TEXT NOT NULL, id TEXT NOT NULL, position INTEGER NOT NULL,
      status TEXT, slug TEXT, lang TEXT, intent TEXT, created_at TEXT,
      data TEXT NOT NULL, PRIMARY KEY (collection, id));
    CREATE INDEX IF NOT EXISTS idx_documents_order ON documents(collection, position);
    CREATE INDEX IF NOT EXISTS idx_documents_status ON documents(collection, status);
    CREATE INDEX IF NOT EXISTS idx_documents_slug ON documents(collection, slug);`);
  return sql;
}

function readState() {
  const s = openSql();
  const meta = Object.fromEntries(s.prepare('SELECT key, value FROM meta').all().map(r => [r.key, r.value]));
  if (!Object.keys(meta).length) return null;
  const state = { version: Number(meta.version) || VERSION,
    requestSeq: Number(meta.requestSeq) || 1004, settings: {}, statsDemo: null };
  for (const r of s.prepare('SELECT key, data FROM settings').all()) state.settings[r.key] = JSON.parse(r.data);
  for (const r of s.prepare('SELECT key, data FROM singletons').all()) state[r.key] = JSON.parse(r.data);
  for (const coll of COLLECTIONS) {
    state[coll] = s.prepare('SELECT data FROM documents WHERE collection = ? ORDER BY position')
      .all(coll).map(r => JSON.parse(r.data));
  }
  return state;
}

function load() {
  if (db) return db;
  db = readState();
  if (!db) {
    if (fs.existsSync(LEGACY_JSON)) {
      db = JSON.parse(fs.readFileSync(LEGACY_JSON, 'utf8'));
      migrate(db); save();
      fs.renameSync(LEGACY_JSON, LEGACY_JSON + '.imported');
    } else {
      db = seed(); save();
    }
    return db;
  }
  if (migrate(db)) save();
  return db;
}

function save() {
  if (!db) return;
  const s = openSql();
  const insDoc = s.prepare(`INSERT INTO documents
    (collection, id, position, status, slug, lang, intent, created_at, data)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`);
  s.exec('BEGIN IMMEDIATE');
  try {
    s.exec('DELETE FROM documents; DELETE FROM settings; DELETE FROM singletons; DELETE FROM meta;');
    const insMeta = s.prepare('INSERT INTO meta (key, value) VALUES (?, ?)');
    insMeta.run('schema', '1');
    insMeta.run('version', String(db.version || VERSION));
    insMeta.run('requestSeq', String(db.requestSeq || 1004));
    const insSet = s.prepare('INSERT INTO settings (key, data) VALUES (?, ?)');
    for (const [k, v] of Object.entries(db.settings || {})) insSet.run(k, JSON.stringify(v));
    if (db.statsDemo) s.prepare('INSERT INTO singletons (key, data) VALUES (?, ?)')
      .run('statsDemo', JSON.stringify(db.statsDemo));
    for (const coll of COLLECTIONS) {
      (db[coll] || []).forEach((item, i) => {
        insDoc.run(coll, String(item.id || `${coll}-${i}`), i,
          item.status || null, item.slug || null, item.lang || null,
          item.intent || null, item.createdAt || item.at || item.date || null,
          JSON.stringify(item));
      });
    }
    s.exec('COMMIT');
  } catch (e) { s.exec('ROLLBACK'); throw e; }
}

function close() { if (sql) { sql.close(); sql = null; } db = null; }
function dbInfo() {
  const s = openSql();
  const counts = {};
  for (const r of s.prepare('SELECT collection, COUNT(*) AS n FROM documents GROUP BY collection').all())
    counts[r.collection] = r.n;
  return { engine: 'sqlite', file: path.basename(DB_FILE), counts };
}
module.exports = { load, save, close, dbInfo, id, DATA_DIR, DB_FILE, seed, migrate, LEGACY_INTENT_MAP, defaultHubSettings };
