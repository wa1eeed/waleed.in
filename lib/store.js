'use strict';
/* Embedded SQLite data store (Node built-in node:sqlite, zero external
   dependencies), seeded on first run. The database file lives at
   DATA_DIR/waleed.db, in production DATA_DIR=/app/data on a Coolify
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
     capability facts only, no fabricated personal opinions or claims.
   - Social/calendar seeds are tied to those drafts and sit in review:
     the approval gate is never bypassed by seed data.
   - Requests keep new door intents (venture, market-entry, transform,
     collaboration, media). */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const contentOps = require('./content-ops');

const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, '..', 'data');
const DB_FILE = path.join(DATA_DIR, 'waleed.db');
const LEGACY_JSON = path.join(DATA_DIR, 'db.json');
const id = () => crypto.randomBytes(6).toString('hex');
const daysFromNow = (n, hour = 10) => {
  const d = new Date(); d.setDate(d.getDate() + n); d.setHours(hour, 0, 0, 0);
  return d.toISOString();
};
const VERSION = 2;
const EXPERT_TITLE_EN = 'Co-founder of NX Solutions; product, operations and transformation leadership';
const EXPERT_TITLE_AR = 'شارك في تأسيس NX Solutions، وقيادة منتج وتشغيل وتحول';
const LEGACY_INTENT_MAP = { partnership: 'venture', advisory: 'collaboration', 'nx-service': 'transform', service: 'transform' };

/* NX-copy settings defaults: MCP, AI and publishing hubs (settings tabs).
   Secrets never live here, tokens/keys are environment variables only;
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
    { id: id(), textEn: 'Working on KYA verification and agent permission limits, for establishments preparing to deal with customer agents.',
      textAr: 'أعمل على التحقق من الوكيل KYA وحدود إذن الوكلاء، للمنشآت التي تستعد للتعامل مع وكلاء العملاء.', at: daysFromNow(-2, 9) },
    { id: id(), textEn: 'Building out the trust, payments, open banking and platform work across ten sectors, through NX, Orbit, Business Hub and NX Trust.',
      textAr: 'أوسع عمل الثقة والمدفوعات والمصرفية المفتوحة والمنصات في عشرة قطاعات، عبر NX وOrbit وBusiness Hub وNX Trust.', at: daysFromNow(-5, 9) },
    { id: id(), textEn: 'Writing about verification, customer agents and platforms in regulated sectors.',
      textAr: 'أكتب عن التحقق ووكلاء العملاء ومنصات القطاعات المنظمة.', at: daysFromNow(-9, 9) }
  ];
}

function seedArticles() {
  const mk = (a) => ({ id: id(), status: 'draft', demo: true, publishedAt: null,
    createdAt: daysFromNow(-3), summary: a.answerSummary, pillar: a.category, ...a });
  return [
    mk({ slug: 'what-kyc-kyb-verification-checks', lang: 'en', category: 'trust',
      title: 'What KYC and KYB verification actually checks',
      body: 'Verification is not a form to fill in. KYC checks that a person is who they say they are. KYB checks that an establishment exists and is registered, and that the person signing for it is allowed to. Checking the commercial registration and the IBAN through official channels and licensed providers, as each sector requires, closes the gap between what a customer typed and what is actually true.\n\nPlatforms that leave verification to a final checkbox end up with fraud, failed payments and findings from the regulator. Platforms that build it into onboarding, identity, establishment, bank account, money-laundering and sanctions screening in one journey, give every later step something solid to stand on.',
      seoTitle: 'What KYC and KYB Verification Actually Checks, Waleed Al Harbi',
      seoDescription: 'KYC and KYB, commercial registration and IBAN checks through official channels and licensed providers, and money-laundering screening. How verification works inside regulated platforms.',
      answerSummary: 'KYC verifies a person. KYB verifies an establishment and the person representing it. Commercial registration and IBAN checks through official channels and licensed providers, with money-laundering and sanctions screening, put verification inside the onboarding journey instead of after it.',
      faq: [
        { q: 'What is the difference between KYC and KYB?', a: 'KYC verifies one person. KYB verifies an establishment: its registration, its status, and whether the person acting for it is authorised to do so.' },
        { q: 'Why check through official channels and licensed providers?', a: 'What a customer types can be wrong, or made up. Checking the registration and the bank account through official channels and licensed providers, as each sector requires, confirms the facts the platform will rely on when it takes payments and answers to the regulator.' }
      ] }),
    mk({ slug: 'escrow-hold-capture-marketplace-payments', lang: 'en', category: 'trust',
      title: 'Escrow, hold and capture: how money should move in a marketplace',
      body: 'In a marketplace, the dangerous moment is payment before delivery. The answer is to authorise, hold, then capture. The money is authorised and held when the deal starts, split between the parties who have to be paid, and captured only once delivery or the transfer of ownership is confirmed.\n\nOpen banking adds account-to-account payment to the same pattern, and blockchain can make the release programmable where that genuinely helps. The principle stays the same either way: money moves when the fact it depends on becomes true, not before.',
      seoTitle: 'Escrow, Hold and Capture: Marketplace Payment Design, Waleed Al Harbi',
      seoDescription: 'Authorise, hold, split, capture and escrow: how these steps protect a marketplace deal, and where open banking and blockchain help.',
      answerSummary: 'In a marketplace, authorise and hold the money when the deal starts, split it between the parties, and capture it or release it from escrow only when delivery or the transfer of ownership is confirmed.',
      faq: [
        { q: 'What is the difference between hold and capture?', a: 'A hold reserves funds without moving them. Capture settles the payment. Separating the two lets a platform confirm delivery before money finally moves.' },
        { q: 'Where does escrow fit?', a: 'Escrow keeps the money with a neutral party until the agreed conditions are met, then releases it. It is the same hold-and-release idea, applied to the whole deal.' }
      ] }),
    mk({ slug: 'regulated-sector-platforms-many-parties-hard-rules', lang: 'en', category: 'platforms',
      title: 'Regulated-sector platforms: many parties, hard rules',
      body: 'Insurance, real estate, logistics and automotive have the same shape: many parties, hard rules, and official systems your platform has to agree with. A brokerage platform connects insurers, customers and financial controls. A property platform has to match the registration and leasing systems. A freight platform checks its carriers before it moves any money.\n\nThe platforms that last are built as orderly workflows, not as screens. Verification, payments and compliance are designed into every journey from the first step.',
      seoTitle: 'Regulated-Sector Platforms: Many Parties, Hard Rules, Waleed Al Harbi',
      seoDescription: 'Insurance, property, logistics and automotive platforms all have many parties and hard rules. Orderly workflows, with verification, payments and compliance built in, are what last.',
      answerSummary: 'Platforms in regulated sectors work when verification, payments and compliance are built into the workflow itself, because many parties and official systems have to agree at every step.',
      faq: [
        { q: 'Which sectors count as regulated?', a: 'Insurance, real estate, logistics, automotive and financial services. Anywhere registration, licensing or compliance rules shape how the work is done.' },
        { q: 'What breaks first in these platforms?', a: 'Usually trust. Parties nobody checked, payments released before the facts were confirmed, and integrations left as an afterthought instead of designed in from the start.' }
      ] }),
    mk({ slug: 'agents-inside-operations-approval-gates', lang: 'en', category: 'agentic',
      title: 'Automating operations with AI agents, and where a person still decides',
      body: 'An agent in a chat box answers questions. An agent inside operations does work: it prepares drafts, sorts requests, schedules content, and coordinates between systems. It works inside limits set in advance, and anything binding or public stops for the person responsible to approve.\n\nOpening a platform through MCP takes the same idea outward. Other agents can find what it offers, ask questions and send structured requests, while commitments stay with people.',
      seoTitle: 'Automating Operations With AI Agents, Waleed Al Harbi',
      seoDescription: 'AI agents doing real work inside operations, content and social publishing that waits for approval, and MCP tools other agents can call.',
      answerSummary: 'Operations automation gives specialised agents the routine work: preparing, sorting and coordinating. The person responsible approves anything important or binding, and MCP lets other agents use defined tools.',
      faq: [
        { q: 'Where does approval come in?', a: 'Automation stops, and the person responsible approves, before anything is published, paid or committed to. Drafts can be automatic. Commitments cannot.' },
        { q: 'What does MCP add?', a: 'A standard way for other agents to find a platform’s tools, read what it can do, and send it structured requests.' }
      ] }),
    mk({ slug: 'ma-yatahaqqaq-minhu-kyc-kyb', lang: 'ar', category: 'trust',
      title: 'ماذا يتحقق منه فحص الهوية والمنشأة فعلا؟',
      body: 'التحقق ليس نموذجا يملأ. فحص الهوية يتأكد أن الشخص هو من يقول إنه هو، وفحص المنشأة يتأكد أنها قائمة ومسجلة وأن من يوقع عنها مخول بذلك. والتحقق من السجل التجاري والحساب البنكي عبر القنوات الرسمية والمزودين المرخصين، بحسب ما يشترطه كل قطاع، يغلق الفجوة بين ما كتبه العميل وما هو صحيح فعلا.\n\nالمنصة التي تترك التحقق خانة أخيرة ينتهي بها الأمر إلى احتيال ومدفوعات فاشلة وملاحظات من الجهة المنظمة. أما التي تبنيه داخل رحلة إنشاء الحساب، هوية ومنشأة وحسابا بنكيا وفحص غسل أموال وعقوبات في رحلة واحدة، فتعطي كل خطوة بعدها أساسا يعتمد عليه.',
      seoTitle: 'ماذا يتحقق منه فحص الهوية والمنشآت؟, وليد الحربي',
      seoDescription: 'التحقق من الهوية والمنشأة والسجل التجاري والحساب البنكي عبر القنوات الرسمية والمزودين المرخصين، مع فحص غسل الأموال والعقوبات. كيف يعمل التحقق داخل المنصات المنظمة.',
      answerSummary: 'فحص الهوية يتحقق من الشخص، وفحص المنشأة يتحقق من قيامها ومن يمثلها. والتحقق من السجل التجاري والحساب البنكي عبر القنوات الرسمية والمزودين المرخصين، مع فحص غسل الأموال والعقوبات، يضع التحقق داخل رحلة إنشاء الحساب لا بعدها.',
      faq: [
        { q: 'ما الفرق بين فحص الهوية وفحص المنشأة؟', a: 'فحص الهوية يتحقق من شخص واحد. وفحص المنشأة يتحقق من تسجيلها وحالتها، ومن أن من يتصرف عنها مخول بذلك.' },
        { q: 'لماذا التحقق عبر القنوات الرسمية والمزودين المرخصين؟', a: 'ما يكتبه العميل قد يكون خطأ، وقد يكون مختلقا. والتحقق من السجل والحساب البنكي عبر القنوات الرسمية والمزودين المرخصين، بحسب ما يشترطه كل قطاع، يؤكد الحقائق التي ستعتمد عليها المنصة في المدفوعات وأمام الجهة المنظمة.' }
      ] }),
    mk({ slug: 'al-wukala-dakhil-al-amaliyat', lang: 'ar', category: 'agentic',
      title: 'أتمتة العمليات بوكلاء الذكاء الاصطناعي',
      body: 'الوكيل في نافذة محادثة يجيب عن الأسئلة. أما الوكيل داخل العمليات فيعمل: يجهز المسودات، ويصنف الطلبات، ويجدول المحتوى، وينسق بين الأنظمة. يعمل ضمن حدود وضعت قبل أن يبدأ، وكل خطوة ملزمة أو منشورة تتوقف عند المسؤول عنها ليعتمدها.\n\nوفتح المنصة عبر MCP يأخذ الفكرة نفسها إلى الخارج. تصل وكلاء أخرى إلى ما تقدمه المنصة، وتسأل، وترسل طلبات منظمة، وتبقى الالتزامات عند أصحابها.',
      seoTitle: 'أتمتة العمليات بوكلاء الذكاء الاصطناعي, وليد الحربي',
      seoDescription: 'وكلاء ذكاء اصطناعي يعملون داخل التشغيل فعلا، ونشر محتوى وتواصل ينتظر الاعتماد، وأدوات MCP تصل إليها وكلاء أخرى.',
      answerSummary: 'تسند أتمتة العمليات الأعمال الروتينية إلى وكلاء متخصصين: التجهيز والتصنيف والتنسيق. ويعتمد المسؤول كل خطوة مهمة أو ملزمة.',
      faq: [
        { q: 'أين يأتي الاعتماد؟', a: 'تتوقف الأتمتة، ويعتمد المسؤول، قبل أن ينشر شيء أو يدفع أو يرتب التزام. المسودات يمكن أن تكون تلقائية. أما الالتزامات فلا.' },
        { q: 'ماذا يضيف MCP؟', a: 'طريقة موحدة تصل بها وكلاء أخرى إلى أدوات المنصة، وتقرأ ما تستطيع فعله، وترسل إليها طلبات منظمة.' }
      ] }),
    mk({ slug: 'kya-verification-agents-as-customers', lang: 'en', category: 'agentic',
      title: 'KYA verification: when the customer sends an agent',
      body: 'Customers are starting to arrive through agents. The agent compares, requests, books and pays, inside limits its owner set. For the establishment the question changes. It is no longer who is this customer, but whose agent is this, what was it allowed to do, and can the transaction be proven later.\n\nKYC verifies the person and KYB verifies the establishment, through official channels and licensed providers as each sector requires. KYA sits above both. It verifies the agent itself: its identity, its owner, and the authority that owner granted. Permission limits then set what the agent may view, request, book or pay for. Binding steps stop for the person responsible to approve, and every transaction leaves a record. That is what turns agent demand into business an establishment can accept with confidence.',
      seoTitle: 'KYA Verification: When the Customer Sends an Agent, Waleed Al Harbi',
      seoDescription: 'KYA verifies the agent, its owner and its authority, above KYC and KYB. Permission limits, approval for binding steps, and a record of every transaction.',
      answerSummary: 'KYA checks the agent itself: its identity, its owner and its authority. It sits above KYC for the person and KYB for the establishment, so an establishment can deal with customer agents inside clear permission limits, with a complete record.',
      faq: [
        { q: 'What does KYA verify?', a: 'The agent itself: who it is, who owns it, and what authority that owner granted, including limits on what it may do and spend.' },
        { q: 'Where should an establishment start?', a: 'With its services and terms in structured form, its systems connected, clear permission rules and proper records, before it opens any channel to agents.' }
      ] }),
    mk({ slug: 'al-tahaqquq-min-al-wakil-kya', lang: 'ar', category: 'agentic',
      title: 'التحقق من الوكيل KYA: عندما يرسل العميل وكيله',
      body: 'بدأ العملاء يصلون عبر وكلائهم. يقارن الوكيل ويطلب ويحجز ويدفع، ضمن حدود وضعها مالكه. وعند المنشأة يتغير السؤال. لم يعد من هذا العميل، بل وكيل من هذا، وما المسموح له، وهل يمكن إثبات المعاملة بعد ذلك.\n\nيتحقق KYC من الشخص وKYB من المنشأة عبر القنوات الرسمية والمزودين المرخصين، بحسب ما يشترطه كل قطاع. وفوقهما يأتي KYA، فيتحقق من الوكيل نفسه: هويته ومالكه والصلاحية التي منحها له. ثم تحدد حدود الإذن ما يجوز للوكيل الاطلاع عليه أو طلبه أو حجزه أو دفع قيمته. والخطوات الملزمة تتوقف عند المسؤول ليعتمدها، وكل معاملة تترك سجلا. بهذا يتحول طلب الوكلاء إلى عمل تستطيع المنشأة قبوله بثقة.',
      seoTitle: 'التحقق من الوكيل KYA: عندما يرسل العميل وكيله، وليد الحربي',
      seoDescription: 'يتحقق KYA من الوكيل ومالكه وصلاحيته، فوق KYC وKYB. حدود إذن واضحة، واعتماد للخطوات الملزمة، وسجل لكل معاملة.',
      answerSummary: 'يتحقق KYA من الوكيل نفسه: هويته ومالكه وصلاحيته. وهو فوق KYC للشخص وKYB للمنشأة، حتى تتعامل المنشأة مع وكلاء العملاء ضمن حدود إذن واضحة وسجل كامل.',
      faq: [
        { q: 'ما الذي يتحقق منه KYA؟', a: 'الوكيل نفسه: من هو، ومن مالكه، وما الصلاحية الممنوحة له، بما فيها حدود ما يجوز له فعله وإنفاقه.' },
        { q: 'من أين تبدأ المنشأة؟', a: 'من خدماتها وشروطها في صورة منظمة، وأنظمتها مترابطة، وقواعد إذن واضحة وسجلات سليمة، قبل أن تفتح أي قناة للوكلاء.' }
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
      'Verification is not a form. KYC checks the person, KYB checks the establishment, and checking the official record closes the gap between what was typed and what is true.',
      { x: '', linkedin: 'Verification belongs inside onboarding: identity, establishment, bank account and money-laundering screening in one journey, not a checkbox at the end.', instagram: 'Verification is not a checkbox at the end.' }, 1),
    mk('linkedin', 'escrow-hold-capture-marketplace-payments',
      'In a marketplace, money should move when the fact it depends on becomes true. Authorise, hold, split, then capture on delivery or transfer of ownership.',
      { x: 'Authorise. Hold. Split. Capture on delivery. That is how marketplace money should move.', linkedin: '', instagram: 'Money moves when the fact becomes true, not before.' }, 3),
    mk('instagram', 'agents-inside-operations-approval-gates',
      'AI agents in operations: drafts can be automatic. Commitments still need a person to approve them.',
      { x: 'Drafts can be automatic. Commitments cannot.', linkedin: 'Agents can carry the routine work and prepare the decisions. Anything binding or public should still be approved by the person responsible.', instagram: '' }, 5)
  ];
}

function seedCalendar(articles) {
  const t = slug => { const a = articles.find(x => x.slug === slug); return a ? a.title : slug; };
  return [
    { id: id(), title: t('what-kyc-kyb-verification-checks'), titleAr: 'ماذا يتحقق منه فحص الهوية والمنشأة؟', channel: 'blog', status: 'review', date: daysFromNow(1, 9), pillar: 'trust', articleSlug: 'what-kyc-kyb-verification-checks', notes: 'مسودة تجريبية تنتظر الاعتماد' },
    { id: id(), title: t('escrow-hold-capture-marketplace-payments'), titleAr: 'الضمان والحجز والتسوية: كيف تتحرك أموال الأسواق', channel: 'blog', status: 'drafting', date: daysFromNow(4, 9), pillar: 'trust', articleSlug: 'escrow-hold-capture-marketplace-payments', notes: '' },
    { id: id(), title: t('regulated-sector-platforms-many-parties-hard-rules'), titleAr: 'منصات القطاعات المنظمة: أطراف كثيرة وقواعد صارمة', channel: 'blog', status: 'drafting', date: daysFromNow(7, 9), pillar: 'platforms', articleSlug: 'regulated-sector-platforms-many-parties-hard-rules', notes: '' },
    { id: id(), title: t('agents-inside-operations-approval-gates'), titleAr: 'أتمتة العمليات بوكلاء الذكاء الاصطناعي', channel: 'blog', status: 'idea', date: daysFromNow(10, 9), pillar: 'agentic', articleSlug: 'agents-inside-operations-approval-gates', notes: '' },
    { id: id(), title: t('kya-verification-agents-as-customers'), titleAr: 'التحقق من الوكيل KYA: عندما يرسل العميل وكيله', channel: 'blog', status: 'idea', date: daysFromNow(13, 9), pillar: 'agentic', articleSlug: 'kya-verification-agents-as-customers', notes: '' },
    { id: id(), title: 'X thread: checking through official channels and licensed providers', titleAr: 'سلسلة: التحقق عبر القنوات الرسمية والمزودين المرخصين', channel: 'x', status: 'review', date: daysFromNow(1, 13), pillar: 'trust', articleSlug: 'what-kyc-kyb-verification-checks', notes: 'تنتظر اعتماد وليد' }
  ];
}

function seedStats() {
  return {
    demo: true,
    visits30d: 4820, visitors30d: 3615, avgSessionSec: 214,
    sources: [ { name: 'Organic search', visits: 1735 }, { name: 'X', visits: 964 }, { name: 'LinkedIn', visits: 771 }, { name: 'Direct', visits: 868 }, { name: 'AI search engines', visits: 482 } ],
    topPages: [ { path: '/en/', views: 1490 }, { path: '/ar/', views: 1105 }, { path: '/en/capabilities/', views: 642 }, { path: '/en/projects/', views: 518 }, { path: '/en/partner/', views: 391 } ],
    content: [ { title: 'What KYC and KYB verification actually checks', views: 0, shares: 0 }, { title: 'Automating operations with AI agents, and where a person still decides', views: 0, shares: 0 } ]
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
        titleSuffixEn: 'Waleed Al Harbi, Co-founder of NX Solutions, Platform and Operations Leadership, Riyadh',
        titleSuffixAr: 'وليد الحربي، شارك في تأسيس NX Solutions، قيادة منصات وتشغيل، الرياض',
        descriptionEn: 'Waleed co-founded NX Solutions, where he has worked on building the team and the products and technical solutions that help companies and establishments, through platform building, operations automation, technical integration with government systems, compliance, modernisation and scale, in addition to strategic partnerships with government organisations and companies. He leads product, operations, transformation and business development: platforms, integration, modernisation and scale; verification (KYC, KYB, KYA), payments and open banking; automation and the agent economy. Deepest in insurance, logistics, automotive and finance.',
        descriptionAr: 'شارك وليد في تأسيس NX Solutions، وعمل فيها على تشكيل الفريق وبناء المنتجات والحلول التقنية التي تساعد الشركات والمنشآت، عبر بناء المنصات وأتمتة العمليات والربط التقني مع الأنظمة الحكومية والامتثال والتطوير والتوسع، إضافة إلى الشراكات الاستراتيجية مع الجهات الحكومية والشركات. ويقود المنتج والتشغيل والتحول وتطوير الأعمال: منصات وتكامل وتطوير وتوسع، وتحقق KYC وKYB وKYA ومدفوعات ومصرفية مفتوحة، وأتمتة واقتصاد وكلاء. أكثر عمله في التأمين واللوجستك والسيارات والمالية.',
        siteNameEn: 'Waleed Al Harbi', siteNameAr: 'وليد الحربي',
        keywordsEn: 'Waleed Al Harbi, co-founder NX Solutions, product leadership, operations leadership, transformation, areas of expertise, KYC, KYB, KYA, agentic economy, agent-ready, NX Trust, open banking, escrow, InsurTech, PropTech, HealthTech, logistics, FinTech, automotive, AI operations automation, Riyadh',
        keywordsAr: 'وليد الحربي, مجالات الخبرة, التحقق من العميل, التحقق من المنشأة, التحقق من الوكيل, اقتصاد الوكلاء, NX Trust, المصرفية المفتوحة, الضمان, تقنية التأمين, التقنية العقارية, التقنية الصحية, اللوجستك, التقنية المالية, السيارات, أتمتة العمليات, الرياض',
        ogImageEn: '/img/og-en-v3.jpg', ogImageAr: '/img/og-ar-v3.jpg',
        favicon: '', logo: '', robotsDefault: 'index,follow',
        llmsEnabled: true, llmsFullEnabled: true,
        knowsAbout: 'Product and platform leadership, Operations governance, Digital transformation, Business development, Insurance operations and claims, Trust and compliance, KYC verification, KYB verification, KYA verification, Customer agents, Establishments ready for customer agents, FinTech and open banking, Payment infrastructure and escrow, Blockchain and digital assets, Business operating systems, On-demand platforms, Enterprise e-commerce, InsurTech, PropTech, HealthTech, Logistics and supply chain, Automotive platforms, AI operations automation, Digital platform development, Integration and connectivity, Existing-system modernisation, Scale and growth readiness, Saudi and Gulf market entry',
        pages: {}
      },
      ...defaultHubSettings(),
      contentGuides: contentOps.defaultGuides(),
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
    notifications: [], mailEvents: [], mcpKeys: [], contentRuns: [], shareLinks: [],
    /* Seeded DEMO statistics, clearly labelled in the admin UI, never real. */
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
  if (['/img/og.png','/img/og-en.jpg'].includes(seo.ogImageEn)) set(seo, 'ogImageEn', '/img/og-en-v3.jpg');
  if (['/img/og.png','/img/og-ar.jpg'].includes(seo.ogImageAr)) set(seo, 'ogImageAr', '/img/og-ar-v3.jpg');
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
  for (const coll of ['notifications', 'mailEvents', 'mcpKeys', 'contentRuns', 'shareLinks'])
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
      'Article: escrow, insurance, ownership, one journey']);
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

  /* 2026-12-31 expertise batch: five areas incl. agentic-economy
     readiness and KYA, formal selective opportunity naming, no
     venture-builder wording, sectors as context. Only exact legacy
     seed strings are replaced; Waleed's own edits stay. New KYA demo
     drafts are added once if absent, never published by migration. */
  const LEGACY_20261231 = [
    [/Waleed Al Harbi founded NX Solutions in Riyadh and leads/g, 'Waleed co-founded NX Solutions, where he has worked on building the team and the products and technical solutions that help companies and establishments, through platform building, operations automation, technical integration with government systems, compliance, modernisation and scale, in addition to strategic partnerships with government organisations and companies. He leads'],
    [/أسس وليد الحربي NX Solutions في الرياض ويقود/g, 'شارك وليد في تأسيس NX Solutions، وعمل فيها على تشكيل الفريق وبناء المنتجات والحلول التقنية التي تساعد الشركات والمنشآت، عبر بناء المنصات وأتمتة العمليات والربط التقني مع الأنظمة الحكومية والامتثال والتطوير والتوسع، إضافة إلى الشراكات الاستراتيجية مع الجهات الحكومية والشركات. ويقود'],
    [/Founder of NX Solutions/g, 'Co-founder of NX Solutions'],
    [/مؤسس NX Solutions/g, 'شارك في تأسيس NX Solutions'],
    [/founder NX Solutions/g, 'co-founder NX Solutions'],
    [/عمل هذه الصفحة يوميا/g, 'عمل هذه الصفحة'],
    [/expert and venture builder/gi, 'expert'],
    [/خبير وباني مشاريع/g, 'خبير'],
    [/باني منصات/g, 'خبير في بناء المنصات الرقمية'],
    [/Expert in trust and payments for regulated sectors/g, EXPERT_TITLE_EN],
    [/خبير في الثقة والمدفوعات للقطاعات المنظمة/g, EXPERT_TITLE_AR],
    [/Expert — trust, payments & regulated-sector platforms/g, EXPERT_TITLE_EN],
    [/خبير — الثقة والمدفوعات ومنصات القطاعات المنظمة/g, EXPERT_TITLE_AR],
    [/وحركة المال والمصرفية المفتوحة/g, 'والمدفوعات والمصرفية المفتوحة'],
    [/حركة الأموال/g, 'المدفوعات والمصرفية المفتوحة'],
    [/حركة المال/g, 'المدفوعات والمصرفية المفتوحة'],
    [/money movement and open banking/gi, 'payments and open banking'],
    [/Money Movement/g, 'Payments and Open Banking'],
    [/money movement/gi, 'payments and open banking'],
    /* 2027-01-01 approved partnership wording + CTA. */
    [/شراكات يقدم فيها كل طرف ما ينقص الطرف الآخر\.?/g, 'شراكة في بناء عمل'],
    [/قد يكون عندك السوق أو الترخيص أو عملاء تستطيع الوصول إليهم\. وما أقدمه هو المنصة وتصميم الامتثال وتشغيل يدير العمل بثبات\. وأوضح ما يكون هذا في التحقق والمدفوعات والقطاعات المنظمة، حيث أكثر الأدوات قائمة وتعمل\./g,
     'أدخل الشراكات من جهة المنتج والتشغيل وتطوير الأعمال: منصات وأتمتة وربط وامتثال وشراكات مع جهات حكومية وشركات. والطرف الآخر يأتي بالسوق أو الترخيص أو العملاء.'],
    [/Partnerships where each side brings what the other lacks\.?/g, 'Partnership in building a business'],
    [/You may have the market, a licence, or customers you can already reach\. What I bring is the platform, the compliance design, and an operation that runs reliably\. It works best in verification, payments and regulated sectors, where much of the machinery already exists\./g,
     'I come into partnerships on the product, operations and business development side: platforms, automation, integration, compliance, and partnerships with government organisations and companies. The other side brings the market, the licence or the customers.'],
    [/التعريف بالشراكة/g, 'لنتواصل'],
    [/Introduce the partnership/g, 'Let’s talk']
  ];
  const fix20261231 = (obj) => {
    if (!obj || typeof obj !== 'object') return;
    for (const k of Object.keys(obj)) {
      if (typeof obj[k] === 'string') {
        let v = obj[k];
        for (const [re, to] of LEGACY_20261231) v = v.replace(re, to);
        if (v !== obj[k]) set(obj, k, v);
      } else fix20261231(obj[k]);
    }
  };
  fix20261231(d.settings);
  for (const coll of ['articles', 'social', 'calendar'])
    for (const item of (d[coll] || [])) if (item.demo === true) fix20261231(item);
  /* Refresh SEO fields that still carry the pre-2026-12-31 narrow
     positioning (payments/verification only, no KYA) to the fresh seed. */
  for (const k of ['descriptionEn','descriptionAr','keywordsEn','keywordsAr','knowsAbout']) {
    if (typeof seo[k] === 'string' && seo[k] && !/KYA|وكلاء العملاء|التحقق من الوكيل|customer agents|agentic/i.test(seo[k])) set(seo, k, freshSeo[k]);
  }
  if (p.titleEn && !/Co-founder of NX/i.test(p.titleEn)) set(p, 'titleEn', EXPERT_TITLE_EN);
  if (p.titleAr && !/شارك في تأسيس NX/.test(p.titleAr)) set(p, 'titleAr', EXPERT_TITLE_AR);
  /* Now-log: replace only entries matching the old seed texts. */
  if (Array.isArray(d.settings.nowLog)) {
    const freshNow = seedNowLog();
    const oldNow = /Building NX Trust|Shipping Orbit|Writing on trust infrastructure|بناء NX Trust|إطلاق Orbit|الكتابة عن بنية الثقة/;
    d.settings.nowLog = d.settings.nowLog.map((n, i) =>
      (oldNow.test(n.textEn || '') || oldNow.test(n.textAr || '')) && freshNow[i]
        ? { ...n, textEn: freshNow[i].textEn, textAr: freshNow[i].textAr } : n);
    if (!d.settings.nowLog.some(n => /KYA/.test(n.textEn || ''))) {
      d.settings.nowLog.unshift(freshNow[0]); changed = true;
    }
  }
  /* Add KYA demo drafts + calendar idea once, as drafts only. */
  const seedArts = seedArticles();
  for (const a of seedArts.filter(x => x.category === 'agentic' && /kya/i.test(x.slug))) {
    if (!d.articles.some(x => x.slug === a.slug)) { d.articles.push(a); changed = true; }
  }
  if (Array.isArray(d.calendar) && !d.calendar.some(c => c.pillar === 'agentic' && /KYA/.test(c.titleAr || ''))) {
    const cal = seedCalendar(seedArts).find(c => c.pillar === 'agentic' && /KYA/.test(c.titleAr || ''));
    if (cal) { d.calendar.push(cal); changed = true; }
  }
  /* 2026-12-31 human-copy sweep: public copy rewritten in plain human
     Arabic and English (Waleed: phrasing read as machine-written).
     Persisted demo seeds and exact legacy settings strings are refreshed
     from the new seeds; anything Waleed wrote himself (demo !== true,
     published articles, custom SEO text) is left untouched. */
  const fresh = seed();
  for (const k of ['titleSuffixEn', 'titleSuffixAr', 'descriptionEn', 'descriptionAr', 'knowsAbout']) {
    if (typeof seo[k] === 'string' && /agentic-economy readiness|الجاهزية لاقتصاد الوكلاء|Agent-ready establishments|considered selectively|بانتقائية/.test(seo[k]))
      set(seo, k, fresh.settings.seo[k]);
  }
  if (Array.isArray(d.settings.nowLog)) {
    const freshNow = seedNowLog();
    const oldNowCopy = /Advancing KYA|Deepening trust|Writing on verification, the agentic|تطوير التحقق من الوكيل|تعميق أعمال الثقة|الكتابة عن التحقق واقتصاد الوكلاء/;
    d.settings.nowLog = d.settings.nowLog.map((n, i) =>
      (oldNowCopy.test(n.textEn || '') || oldNowCopy.test(n.textAr || '')) && freshNow[i]
        ? { ...n, textEn: freshNow[i].textEn, textAr: freshNow[i].textAr } : n);
  }
  const freshArts = Object.fromEntries(seedArticles().map(a => [a.slug, a]));
  for (const a of d.articles) {
    const f = freshArts[a.slug];
    if (a.demo === true && a.status === 'draft' && f) {
      for (const k of ['title', 'body', 'seoTitle', 'seoDescription', 'answerSummary', 'summary', 'faq'])
        if (JSON.stringify(a[k]) !== JSON.stringify(f[k])) set(a, k, f[k]);
    }
  }
  const freshSocial = seedSocial(seedArticles());
  for (const item of d.social) {
    if (item.demo !== true || item.status !== 'review') continue;
    const f = freshSocial.find(x => x.channel === item.channel && x.articleSlug === item.articleSlug);
    if (f) { if (item.text !== f.text) set(item, 'text', f.text);
      if (JSON.stringify(item.variants) !== JSON.stringify(f.variants)) set(item, 'variants', f.variants); }
  }
  const freshCal = seedCalendar(seedArticles());
  const oldCalTitles = new Set(['Escrow, hold and capture: how marketplace money should move',
    'Automating operations with AI agents, with human approval',
    'KYA verification: accepting agents as customers',
    'X thread: verification through official channels and licensed providers, as each sector requires']);
  for (const c of d.calendar) {
    const f = freshCal.find(x => x.channel === c.channel && x.articleSlug === c.articleSlug);
    if (!f) continue;
    if (oldCalTitles.has(c.title)) set(c, 'title', f.title);
    if (/قبول الوكلاء عملاء|فحص الهوية والمنشآت\؟|بحسب متطلبات كل قطاع/.test(c.titleAr || '')) set(c, 'titleAr', f.titleAr);
    if (c.notes === 'Demo draft awaiting approval' || c.notes === 'Waiting for Waleed approval') set(c, 'notes', f.notes);
  }
  if (d.statsDemo && Array.isArray(d.statsDemo.content)) {
    for (const c of d.statsDemo.content)
      if (c.title === 'Automating operations with AI agents, with human approval')
        set(c, 'title', 'Automating operations with AI agents, and where a person still decides');
  }
  const beforeGuides = JSON.stringify(d.settings.contentGuides || null);
  contentOps.ensure(d);
  if (JSON.stringify(d.settings.contentGuides) !== beforeGuides) changed = true;
  /* 2026-12-31 expertise restructure: four leadership groups replace
     five narrow areas. Remap persisted blog categories/pillars and
     refresh exact legacy SEO/now strings; Waleed's edits stay. */
  const CATMAP = { money: 'trust', 'agent-ready': 'agentic' };
  for (const a of (d.articles || [])) if (CATMAP[a.category]) set(a, 'category', CATMAP[a.category]);
  for (const c of (d.calendar || [])) if (CATMAP[c.pillar]) set(c, 'pillar', CATMAP[c.pillar]);
  for (const k of ['titleSuffixEn', 'titleSuffixAr', 'descriptionEn', 'descriptionAr', 'knowsAbout']) {
    if (typeof seo[k] === 'string' && /expert based in Riyadh|خبير مقيم في الرياض|across ten sectors|عبر عشرة قطاعات|Expert in Platforms, Trust|خبير في المنصات والثقة|^Trust and compliance, KYC verification/.test(seo[k]))
      set(seo, k, fresh.settings.seo[k]);
  }
  if (Array.isArray(d.settings.nowLog)) {
    const freshNow2 = seedNowLog();
    d.settings.nowLog = d.settings.nowLog.map((n, i) =>
      (/trust, payments, open banking and platform work|أعمال الثقة والمدفوعات والمصرفية المفتوحة والمنصات/.test(n.textEn || '') ||
       /أعمال الثقة والمدفوعات/.test(n.textAr || '')) && freshNow2[i]
        ? { ...n, textEn: freshNow2[i].textEn, textAr: freshNow2[i].textAr } : n);
  }
  /* 2026-12-31 humble copy: refresh persisted seed SEO/now strings that
     still carry boastful or limited-number selectivity phrasing. */
  for (const k of ['titleSuffixEn', 'titleSuffixAr', 'descriptionEn', 'descriptionAr', 'knowsAbout']) {
    if (typeof seo[k] === 'string' && /أعمق عمله|عدد محدود|عددا محدودا|small number|deepest sector/i.test(seo[k]))
      set(seo, k, fresh.settings.seo[k]);
  }
  if (Array.isArray(d.settings.nowLog)) {
    const freshNow3 = seedNowLog();
    d.settings.nowLog = d.settings.nowLog.map((n, i) =>
      (/small number/i.test(n.textEn || '') || /عدد محدود/.test(n.textAr || '')) && freshNow3[i]
        ? { ...n, textEn: freshNow3[i].textEn, textAr: freshNow3[i].textAr } : n);
  }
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
const COLLECTIONS = ['articles', 'calendar', 'social', 'requests', 'pageEvents', 'notifications', 'mailEvents', 'mcpKeys', 'contentRuns', 'shareLinks'];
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
