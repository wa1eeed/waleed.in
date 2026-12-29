'use strict';
/* waleed.in public views — Concept G2 identity (Riyadh Midnight &
   Champagne, Liquid Glass nav/island, living simulations).
   English default, Arabic full mirror. No portrait, no employment
   framing: Waleed as expert / venture builder, capabilities working. */
const C = require('./content');

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const L = (obj, lang) => (obj && typeof obj === 'object') ? (obj[lang] ?? obj.en ?? '') : (obj ?? '');
const BASE = 'https://waleed.in';
const arrow = lang => lang === 'ar' ? '←' : '→';

const UI = {
  en: {
    dir: 'ltr', langName: 'العربية', skip: 'Skip to content', menu: 'Menu',
    nav: { capabilities: 'Capabilities', projects: 'Projects', blog: 'Blog', partner: 'Partner', agent: 'Agent', contact: 'Contact' },
    islandCta: 'Start a conversation', simLabel: 'Illustrative simulation',
    footerTitleA: "Let's build", footerTitleB: "what's next.",
    footerLine: 'A venture, a market entry, or a platform that has to survive regulation — start with one conversation.',
    footerEmail: 'w@waleed.in', partnerCta: 'Partner with me',
    home: 'Home', soon: 'handle to be added',
    nowKicker: 'Now', nowTitle: 'What is moving right now.',
    faqKicker: 'Questions', faqTitle: 'Asked, answered.',
    readMore: 'Read the piece', allArticles: 'All articles',
    answerK: 'The short answer', share: 'Share',
    explore: 'Explore the capability', proofK: 'Proof, running',
    otherEngines: 'The other engines', doorCtaK: 'Where this leads'
  },
  ar: {
    dir: 'rtl', langName: 'English', skip: 'تخطَّ إلى المحتوى', menu: 'القائمة',
    nav: { capabilities: 'القدرات', projects: 'المشاريع', blog: 'المدونة', partner: 'الشراكة', agent: 'الوكيل', contact: 'تواصل' },
    islandCta: 'ابدأ محادثة', simLabel: 'محاكاة توضيحية',
    footerTitleA: 'لنبنِ', footerTitleB: 'ما هو قادم.',
    footerLine: 'مشروع مشترك، أو دخول سوق، أو منصة يجب أن تصمد أمام التنظيم — ابدأ بمحادثة واحدة.',
    footerEmail: 'w@waleed.in', partnerCta: 'شاركني البناء',
    home: 'الرئيسية', soon: 'الحساب يُضاف قريبًا',
    nowKicker: 'الآن', nowTitle: 'ما الذي يتحرك الآن.',
    faqKicker: 'أسئلة', faqTitle: 'سُئل، وأُجيب.',
    readMore: 'اقرأ المقال', allArticles: 'كل المقالات',
    answerK: 'الإجابة المختصرة', share: 'شارك',
    explore: 'استكشف القدرة', proofK: 'الدليل، يعمل',
    otherEngines: 'المحركات الأخرى', doorCtaK: 'إلى أين يقود هذا'
  }
};

function normSettings(settings) {
  const s = settings || {};
  return {
    focus: s.focus || 'partnership',
    profile: s.profile || {},
    social: s.social || {},
    seo: s.seo || {},
    nowLog: Array.isArray(s.nowLog) ? s.nowLog : null
  };
}
const focusOf = s => C.focusCopy[s.focus] || C.focusCopy.partnership; // legacy values fall back
const emailOf = s => (s.profile && s.profile.email) || C.profile.email;
const capById = id => C.capabilities.find(c => c.id === id);
const projById = id => C.projects.find(p => p.id === id);

function socialUrl(kind, handle) {
  if (!handle) return '';
  const h = String(handle).replace(/^@/, '');
  if (/^https?:\/\//.test(h)) return h;
  if (kind === 'instagram') return 'https://instagram.com/' + h;
  if (kind === 'x') return 'https://x.com/' + h;
  if (kind === 'linkedin') return 'https://www.linkedin.com/in/' + h.replace(/^in\//, '');
  return '';
}

function layout({ lang, path, title, description, settings, body, schema = [], ogType = 'website' }) {
  const s = normSettings(settings);
  const t = UI[lang] || UI.en;
  const other = lang === 'en' ? 'ar' : 'en';
  const mirror = p => p.replace(new RegExp('^/' + lang + '/'), '/' + other + '/');
  const enPath = path.replace(new RegExp('^/' + lang + '/'), '/en/');
  const arPath = path.replace(new RegExp('^/' + lang + '/'), '/ar/');
  const navItems = [
    ['capabilities', t.nav.capabilities], ['projects', t.nav.projects],
    ['blog', t.nav.blog], ['partner', t.nav.partner], ['agent', t.nav.agent]
  ];
  const navLinks = navItems.map(([p, label]) =>
    `<a href="/${lang}/${p}/"${path.startsWith(`/${lang}/${p}/`) ? ' aria-current="page"' : ''}>${esc(label)}</a>`).join('');
  const focus = focusOf(s);
  const sameAs = [
    socialUrl('instagram', s.social.instagram || 'ww.o'),
    socialUrl('x', s.social.x), socialUrl('linkedin', s.social.linkedin)
  ].filter(Boolean);
  const person = {
    '@context': 'https://schema.org', '@type': 'Person',
    name: 'Waleed Al Harbi', alternateName: 'وليد الحربي',
    description: C.profile.description.en,
    email: emailOf(s), url: BASE + '/en/', image: BASE + '/img/og.png',
    address: { '@type': 'PostalAddress', addressLocality: 'Riyadh', addressCountry: 'SA' },
    knowsAbout: ['Trust and compliance infrastructure', 'KYC and KYB verification', 'FinTech and open banking',
      'Payment infrastructure and escrow', 'Blockchain settlement', 'InsurTech', 'PropTech',
      'Logistics platforms', 'Automotive platforms', 'Agentic AI operations', 'MCP connectors',
      'Digital governance and data protection', 'Venture building', 'Saudi and Gulf market entry'],
    knowsLanguage: ['Arabic', 'English'], sameAs
  };
  const website = {
    '@context': 'https://schema.org', '@type': 'WebSite',
    name: 'Waleed Al Harbi', url: BASE + '/', inLanguage: ['en', 'ar'],
    publisher: { '@type': 'Person', name: 'Waleed Al Harbi' }
  };
  const schemas = [person, website, ...schema];
  return `<!DOCTYPE html>
<html lang="${lang}" dir="${t.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${BASE}${path}">
<link rel="alternate" hreflang="en" href="${BASE}${enPath}">
<link rel="alternate" hreflang="ar" href="${BASE}${arPath}">
<link rel="alternate" hreflang="x-default" href="${BASE}${enPath}">
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="Waleed Al Harbi">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${BASE}${path}">
<meta property="og:image" content="${BASE}/img/og.png">
<meta property="og:locale" content="${lang === 'ar' ? 'ar_SA' : 'en_US'}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${BASE}/img/og.png">
<link rel="icon" href="/img/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/css/site.css">
${schemas.map(x => `<script type="application/ld+json">${JSON.stringify(x).replace(/</g, '\\u003c')}</script>`).join('\n')}
</head>
<body>
<div class="progress" id="progress" aria-hidden="true"></div>
<a class="skip" href="#main">${esc(t.skip)}</a>
<header class="nav" id="nav">
  <a class="brand" href="/${lang}/">${esc(L(C.profile.name, lang))}</a>
  <nav class="links" aria-label="Main">${navLinks}</nav>
  <a class="ar" href="${mirror(path)}" hreflang="${other}" lang="${other}">${esc(t.langName)}</a>
  <a class="btn btn-tint btn-sm magnetic" href="/${lang}/contact/">${esc(t.nav.contact)}</a>
  <button class="menu-btn" id="menuBtn" type="button" aria-expanded="false" aria-controls="mobileMenu" aria-label="${esc(t.menu)}"><span></span><span></span></button>
</header>
<nav class="mobile-menu" id="mobileMenu" aria-label="Main">
  ${navItems.map(([p, label]) => `<a href="/${lang}/${p}/">${esc(label)}<span class="arr" aria-hidden="true">→</span></a>`).join('')}
  <a href="/${lang}/contact/">${esc(t.nav.contact)}<span class="arr" aria-hidden="true">→</span></a>
  <a href="${mirror(path)}" hreflang="${other}" lang="${other}">${esc(t.langName)}<span class="arr" aria-hidden="true">→</span></a>
</nav>
<div class="island" id="island">
  <span class="dot" aria-hidden="true"></span>
  <span class="isl-txt">${esc(L(focus.status, lang))}</span>
  <a class="btn btn-tint btn-sm magnetic" href="/${lang}/partner/">${esc(t.islandCta)}</a>
</div>
<main id="main">${body}</main>
<footer class="footer">
  <div class="wrap">
    <h2 class="split">${esc(t.footerTitleA)}<br><span class="thin">${esc(t.footerTitleB)}</span></h2>
    <p class="reveal">${esc(t.footerLine)}</p>
    <div class="hero-cta reveal">
      <a class="btn btn-tint magnetic" href="/${lang}/partner/">${esc(t.partnerCta)}</a>
      <a class="btn btn-ghost magnetic" href="mailto:${esc(emailOf(s))}" dir="ltr">${esc(emailOf(s))}</a>
    </div>
    <nav class="foot-links" aria-label="Footer">
      ${navItems.map(([p, label]) => `<a href="/${lang}/${p}/">${esc(label)}</a>`).join('')}
      <a href="/${lang}/contact/">${esc(t.nav.contact)}</a>
      <a href="/llms.txt">llms.txt</a>
      <a href="${mirror(path)}" hreflang="${other}" lang="${other}">${esc(t.langName)}</a>
    </nav>
    <div class="foot-meta">
      <span>© ${new Date().getFullYear()} ${esc(L(C.profile.name, lang))} — ${esc(L(C.profile.city, lang))}</span>
      <span dir="ltr">24.7136° N · 46.6753° E</span>
      <span><a href="mailto:${esc(emailOf(s))}" dir="ltr">${esc(emailOf(s))}</a></span>
    </div>
  </div>
</footer>
<script src="/js/vendor/gsap.min.js" defer></script>
<script src="/js/vendor/ScrollTrigger.min.js" defer></script>
<script src="/js/vendor/SplitText.min.js" defer></script>
<script src="/js/vendor/lenis.min.js" defer></script>
<script src="/js/site.js" defer></script>
</body>
</html>`;
}

const faqSchema = (lang, faq) => ({
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: faq.map(f => ({
    '@type': 'Question', name: L(f.q, lang),
    acceptedAnswer: { '@type': 'Answer', text: L(f.a, lang) }
  }))
});
const crumbsSchema = (lang, items) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({
    '@type': 'ListItem', position: i + 1, name, item: BASE + path
  }))
});
const breadcrumb = (lang, items) =>
  `<nav class="breadcrumb" aria-label="Breadcrumb">${items.map(([name, path], i) =>
    i < items.length - 1 ? `<a href="${path}">${esc(name)}</a><span aria-hidden="true">/</span>`
      : `<span aria-current="page">${esc(name)}</span>`).join('')}</nav>`;
const sectionHead = (kicker, title, lead) =>
  `<div class="sec-head"><p class="kicker reveal">${esc(kicker)}</p><h2 class="split">${esc(title).replace(/\n/g, '<br>')}</h2>${lead ? `<p class="reveal">${esc(lead)}</p>` : ''}</div>`;
const faqBlock = (lang, faq) =>
  `<div class="faq-list">${faq.map(f => `<details class="faq-item"><summary>${esc(L(f.q, lang))}</summary><div class="faq-a">${esc(L(f.a, lang))}</div></details>`).join('')}</div>`;
const simLabel = lang => `<p class="sim-tag">${esc(UI[lang].simLabel)}</p>`;
const simWrap = (lang, inner) => `<div class="sim-wrap">${inner}</div>${simLabel(lang)}`;

/* ---------- Living simulations (G2 markup, new capability content) ---------- */
function simTrust(lang, dark) {
  const s = lang === 'ar' ? {
    head: 'NX Trust — تحقق', live: 'واجهة حية', aria: 'محاكاة توضيحية لفحوص التحقق',
    checks: [['السجل التجاري — نشط', '166ms'], ['ملكية الآيبان — مطابقة', '84ms'],
      ['هوية العميل KYC', '210ms'], ['منشأة KYB — ملاك معروفون', '192ms'],
      ['مكافحة غسل الأموال والعقوبات وذوو المخاطر', '142ms']],
    foot: 'قرار واحد لمنتجك'
  } : {
    head: 'NX Trust — verify', live: 'API live', aria: 'Illustrative simulation of verification checks',
    checks: [['Commercial registration — active', '166ms'], ['IBAN ownership — match', '84ms'],
      ['KYC identity', '210ms'], ['KYB company — owners known', '192ms'],
      ['AML, sanctions & PEP screening', '142ms']],
    foot: 'One decision for your product'
  };
  return `<div class="sim ${dark ? 'sim-dark ' : ''}tilt" data-sim="trust" role="img" aria-label="${esc(s.aria)}">
    <div class="sim-head"><span>${esc(s.head)}</span><span class="sim-live"><i></i>${esc(s.live)}</span></div>
    ${s.checks.map(([label, ms]) => `<div class="check"><span class="tick">✓</span>${esc(label)}<span class="ms mono" dir="ltr">${ms}</span></div>`).join('')}
    <p class="mono hash-line" dir="ltr">POST /v1/verify → <b style="color:var(--emerald-deep)">200 verified</b></p>
    <div class="sim-foot"><span class="lbl">${esc(s.foot)}</span><span class="chip done">${lang === 'ar' ? 'موثّق' : 'Verified'}</span></div>
  </div>`;
}

function simMoney(lang, dark) {
  const s = lang === 'ar' ? {
    head: 'تدفق دفع — سوق', live: 'مباشر', aria: 'محاكاة توضيحية لتقسيم وحجز وتحصيل وضمان وتسوية',
    total: 'SAR 284,000', totalLbl: 'قيمة المعاملة',
    rows: [['البائع', 'SAR 269,800'], ['رسوم المنصة', 'SAR 8,520'], ['التأمين والفحص', 'SAR 5,680']],
    steps: ['تقسيم', 'حجز', 'تحصيل', 'إفراج الضمان'],
    settle: 'تسوية بلوك تشين', settled: 'سُوّيت ومشفّرة'
  } : {
    head: 'Payment flow — marketplace', live: 'Live', aria: 'Illustrative simulation of split, hold, capture, escrow and settlement',
    total: 'SAR 284,000', totalLbl: 'Transaction value',
    rows: [['Seller', 'SAR 269,800'], ['Platform fee', 'SAR 8,520'], ['Insurance & inspection', 'SAR 5,680']],
    steps: ['Split', 'Hold', 'Capture', 'Escrow release'],
    settle: 'Blockchain settlement', settled: 'Settled & encrypted'
  };
  return `<div class="sim ${dark ? 'sim-dark ' : ''}tilt" data-sim="money" role="img" aria-label="${esc(s.aria)}">
    <div class="sim-head"><span>${esc(s.head)}</span><span class="sim-live"><i></i>${esc(s.live)}</span></div>
    <div class="flow-amount"><span class="big" dir="ltr">${s.total}</span><span class="lbl" style="opacity:.82;font-size:11.5px">${esc(s.totalLbl)}</span></div>
    <div class="split-bar" aria-hidden="true"><i style="flex:95;background:#0A0F1E"></i><i style="flex:3;background:#B98A2F"></i><i style="flex:2;background:#0E9F7A"></i></div>
    ${s.rows.map(([a, b]) => `<div class="sim-row cyc"><span class="id">${esc(a)}</span><span class="id" dir="ltr">${b}</span></div>`).join('')}
    <div class="steps" data-steps>${s.steps.map((x, i) => `<span class="step${i === 0 ? ' done' : i === 1 ? ' on' : ''}">${esc(x)}</span>`).join('')}</div>
    <p class="mono hash-line"><span>${esc(s.settle)}</span> <span dir="ltr" data-hash>0x7f3a…c21e</span> <b style="color:var(--emerald-deep)">${esc(s.settled)}</b></p>
  </div>`;
}

function simPlatforms(lang, dark) {
  const s = lang === 'ar' ? {
    head: 'أربع رحلات منظمة', live: 'تعمل', aria: 'محاكاة توضيحية لرحلات التأمين واللوجستك والعقار والسيارات',
    minis: [
      ['وثيقة تأمين', 'تصدر داخل رحلة الشراء نفسها', 'أُصدرت'],
      ['شحنة لوجستية', 'تتبع حي من المستودع إلى العميل', 'في الطريق'],
      ['عقد عقاري', 'إعلان متوافق وعقد إيجار موقّع', 'وُقّع'],
      ['نقل ملكية سيارة', 'ضمان ثم تأمين ثم نقل ملكية', 'اكتمل']
    ], eta: 'الوصول خلال 38 دقيقة'
  } : {
    head: 'Four regulated journeys', live: 'Running', aria: 'Illustrative simulation of insurance, logistics, property and car journeys',
    minis: [
      ['Insurance policy', 'Issued inside the purchase journey itself', 'Issued'],
      ['Logistics shipment', 'Live tracking, warehouse to customer', 'In transit'],
      ['Property contract', 'Aligned listing, Ejar contract signed', 'Signed'],
      ['Car ownership transfer', 'Escrow, then insurance, then transfer', 'Complete']
    ], eta: 'ETA 38 min'
  };
  const truck = `<svg class="map-svg" viewBox="0 0 300 120" aria-hidden="true">
    <rect width="300" height="120" fill="#EFEADF"/>
    <g stroke="#fff" stroke-width="7"><path d="M0 34 H300"/><path d="M0 82 H300"/><path d="M58 0 V120"/><path d="M168 0 V120"/><path d="M244 0 V120"/></g>
    <path class="fleet-route" d="M30 98 C 90 98, 100 48, 168 48 S 240 30, 268 24" fill="none" stroke="#B98A2F" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="7 6"/>
    <circle cx="30" cy="98" r="6" fill="#0A0F1E"/><circle cx="268" cy="24" r="6" fill="#0E9F7A"/>
    <g class="truck-dot"><circle r="10" fill="#0A0F1E"/><text y="4" text-anchor="middle" font-size="10" fill="#F6F4EF" font-weight="700">▸</text></g>
  </svg>`;
  return `<div class="sim ${dark ? 'sim-dark ' : ''}tilt" data-sim="platforms" role="img" aria-label="${esc(s.aria)}">
    <div class="sim-head"><span>${esc(s.head)}</span><span class="sim-live"><i></i>${esc(s.live)}</span></div>
    <div class="mini-grid">
      ${s.minis.map(([h, p, chip], i) => `<div class="mini${i === 0 ? ' active' : ''}"><h4>${esc(h)}</h4><p>${esc(p)}</p>${i === 1 ? truck + `<p class="eta"><b data-eta>${esc(s.eta)}</b></p>` : `<span class="chip done">${esc(chip)}</span>`}</div>`).join('')}
    </div>
  </div>`;
}

function simAgentic(lang, dark) {
  const s = lang === 'ar' ? {
    head: 'تشغيل بالوكلاء', live: '4 وكلاء يعملون', aria: 'محاكاة توضيحية للوحة مهام الوكلاء',
    cols: [['في الانتظار', [['صياغة عرض', 'وكيل · مبيعات'], ['مطابقة فواتير', 'وكيل · مالية']]],
      ['قيد التنفيذ', [['الرد على 23 طلبًا', 'وكيل · دعم'], ['نشر مقال وتواصل', 'وكيل · محتوى']]],
      ['اكتمل', [['حجز 6 اجتماعات', '✓ معتمد'], ['تقرير الأسبوع', '✓ أُرسل']]]]
  } : {
    head: 'Agent operations', live: '4 agents working', aria: 'Illustrative simulation of an agent task board',
    cols: [['Queued', [['Draft proposal', 'agent · sales'], ['Reconcile invoices', 'agent · finance']]],
      ['Running', [['Answer 23 requests', 'agent · support'], ['Publish article & social', 'agent · content']]],
      ['Done', [['Book 6 meetings', '✓ approved'], ['Weekly report', '✓ sent']]]]
  };
  return `<div class="sim ${dark ? 'sim-dark ' : ''}tilt" data-sim="agentic" role="img" aria-label="${esc(s.aria)}">
    <div class="sim-head"><span>${esc(s.head)}</span><span class="sim-live"><i></i>${esc(s.live)}</span></div>
    <div class="board">${s.cols.map(([h, tasks], ci) => `<div><h4>${esc(h)}</h4>${tasks.map(([a, b]) =>
      `<div class="task${ci === 1 ? ' running' : ci === 2 ? ' done' : ''}"><p class="t">${esc(a)}</p><p class="a">${esc(b)}</p>${ci === 1 ? '<div class="meter"><i class="run-meter" style="width:58%"></i></div>' : ''}</div>`).join('')}</div>`).join('')}
    </div>
  </div>`;
}

const SIMS = { trust: simTrust, money: simMoney, platforms: simPlatforms, agentic: simAgentic };
const simFor = (lang, engine, dark) => (SIMS[engine] || simAgentic)(lang, dark);

function projectSim(lang, p, dark) {
  const rows = {
    nx: lang === 'ar' ? [['طلبات جديدة', '23 رُد عليها', 'تلقائي'], ['حجوزات', '6 مؤكدة ومدفوعة', 'مدفوع'], ['محتوى وتواصل', 'منشور مجدول 18:00', 'مجدول']]
      : [['New requests', '23 answered', 'Auto'], ['Bookings', '6 confirmed & paid', 'Paid'], ['Content & social', 'post scheduled 18:00', 'Queued']],
    orbit: lang === 'ar' ? [['منتجات واشتراكات', 'واجهة العميل حية', 'حي'], ['حساب عميل', 'يرى عالمه فقط', 'معزول'], ['حجوزات', 'تقويم ممتلئ', 'مفتوح']]
      : [['Products & subscriptions', 'client storefront live', 'Live'], ['Client account', 'sees only their world', 'Isolated'], ['Bookings', 'calendar filling', 'Open']],
    'business-hub': lang === 'ar' ? [['موقع ذكي', 'يعكس النشاط', 'حي'], ['طلبات ومدفوعات', 'تعمل 24/7', 'تلقائي'], ['مدونة وتواصل', 'نشر تلقائي', 'مجدول']]
      : [['Smart website', 'reflects the activity', 'Live'], ['Requests & payments', 'running 24/7', 'Auto'], ['Blog & social', 'publishing automatically', 'Queued']],
    'nx-trust': lang === 'ar' ? [['تحقق آيبان', '84ms', 'ناجح'], ['سجل تجاري', 'نشط', 'ناجح'], ['فحص عقوبات', 'لا مطابقات', 'نظيف']]
      : [['IBAN verify', '84ms', 'Passed'], ['Commercial registry', 'active', 'Passed'], ['Sanctions screen', '0 matches', 'Clear']],
    ibp: lang === 'ar' ? [['وثيقة أسطول', 'مركبات', 'أُصدرت'], ['وثيقة طبي', 'منشأة صغيرة', 'تسعير'], ['وثيقة عقار', 'تجديد', 'جُددت']]
      : [['Fleet policy', 'motor', 'Issued'], ['Medical policy', 'SME', 'Quoting'], ['Property policy', 'renewal', 'Renewed']],
    'nx-lam': lang === 'ar' ? [['أسطول الرياض', '148 مركبة', 'متتبع'], ['مستودع 3', '92% إشغال', 'يمتلئ'], ['سلسلة تبريد', '4.1°م', 'ضمن النطاق']]
      : [['Fleet Riyadh', '148 vehicles', 'Tracked'], ['Warehouse 3', '92% utilised', 'Filling'], ['Cold chain', '4.1°C', 'In range']],
    naqla: lang === 'ar' ? [['الرياض ← جدة', 'مبرد 26 طن', 'مطابقة'], ['الدمام ← الرياض', 'سطحية', 'أُسندت'], ['تبوك ← نيوم', '12 طن', 'مفتوح']]
      : [['Riyadh → Jeddah', '26t reefer', 'Matching'], ['Dammam → Riyadh', 'flatbed', 'Assigned'], ['Tabuk → NEOM', '12t', 'Open']],
    'real-estate-brokerage': lang === 'ar' ? [['إعلان 118', 'متزامن مع الهيئة', 'حي'], ['عقد إيجار', 'موقّع', 'موقّع'], ['معاينة', 'الخميس 16:30', 'محجوزة']]
      : [['Listing 118', 'REGA synced', 'Live'], ['Ejar contract', 'signed', 'Signed'], ['Viewing', 'Thu 16:30', 'Booked']]
  }[p.id] || [];
  return `<div class="sim ${dark ? 'sim-dark ' : ''}tilt" data-sim="project" role="img" aria-label="${esc(UI[lang].simLabel)} — ${esc(L(p.name, lang))}">
    <div class="sim-head"><span>${esc(L(p.name, lang))}</span><span class="sim-live"><i></i>${lang === 'ar' ? 'حي' : 'Live'}</span></div>
    ${rows.map(([a, b, chip]) => `<div class="sim-row cyc"><span><span class="id">${esc(a)}</span> <span class="sub">· ${esc(b)}</span></span><span class="chip done">${esc(chip)}</span></div>`).join('')}
    <div class="sim-foot"><span class="lbl">${esc(L(p.tagline, lang))}</span><span class="chip">${esc(L(p.status, lang))}</span></div>
  </div>`;
}

function nowStrip(lang, settings) {
  const s = normSettings(settings), t = UI[lang];
  const items = s.nowLog && s.nowLog.length
    ? s.nowLog.map(n => ({ text: lang === 'ar' ? (n.textAr || n.textEn) : (n.textEn || n.textAr), at: n.at }))
    : C.nowItems[lang].map(text => ({ text }));
  const fmt = at => {
    if (!at) return '';
    const d = new Date(at);
    return isNaN(d) ? '' : `<time datetime="${esc(at)}">${d.toLocaleDateString(lang === 'ar' ? 'ar-SA-u-nu-latn' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</time>`;
  };
  return `<section class="now-strip"><div class="wrap">
    <p class="kicker reveal">${esc(t.nowKicker)}</p>
    <h2 class="split" style="font-size:clamp(32px,4.6vw,54px);letter-spacing:-.03em;font-weight:750;margin-top:14px">${esc(t.nowTitle)}</h2>
    <ul class="now-list">${items.map(n => `<li class="reveal"><span class="dot" aria-hidden="true"></span><span>${esc(n.text)}</span>${fmt(n.at)}</li>`).join('')}</ul>
  </div></section>`;
}

function articleCard(lang, a) {
  const cap = capById(a.category);
  const date = a.publishedAt ? new Date(a.publishedAt) : null;
  const dateStr = date && !isNaN(date)
    ? date.toLocaleDateString(lang === 'ar' ? 'ar-SA-u-nu-latn' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '';
  return `<article class="article-card reveal" data-category="${esc(a.category || '')}">
    <p class="cat">${esc(cap ? L(cap.name, lang) : (a.category || ''))}</p>
    <h3><a href="/${lang}/blog/${esc(a.slug)}/">${esc(a.title)}</a></h3>
    <p>${esc(a.excerpt || a.summary || a.answerSummary || '')}</p>
    <div class="meta"><span>${esc(dateStr)}</span><a href="/${lang}/blog/${esc(a.slug)}/">${esc(UI[lang].readMore)} <span class="arr" aria-hidden="true">→</span></a></div>
  </article>`;
}
const publishedOnly = articles => (Array.isArray(articles) ? articles : [])
  .filter(a => a && a.slug && a.title && a.status !== 'draft' && a.status !== 'review' && a.status !== 'idea' && a.status !== 'scheduled');

/* ---------- Home: the G2 experience, reworked ---------- */
function home(lang, settings, articles) {
  const s = normSettings(settings), t = UI[lang];
  const ar = lang === 'ar';
  const arts = publishedOnly(articles).slice(0, 3);
  const tileClass = ['t-dark', '', 't-accent', ''];
  const engines = C.capabilities.map((cap, i) => `
      <article class="tile engine-tile ${tileClass[i]} reveal">
        <div><p class="num">0${i + 1}</p><h3>${esc(L(cap.name, lang))}</h3>
        <p>${esc(L(cap.tagline, lang))}</p></div>
        ${simWrap(lang, simFor(lang, cap.id, i === 0))}
        <a class="tile-link" href="/${lang}/capabilities/${cap.id}/">${esc(t.explore)} <span class="arr" aria-hidden="true">→</span></a>
      </article>`).join('');
  const stackClass = ['c-ink', 'c-white', 'c-teal', 'c-accent'];
  const primary = C.projects.filter(p => p.primary);
  const proof = C.projects.filter(p => !p.primary);
  const cards = primary.map((p, i) => `
      <article class="card ${stackClass[i % 4]}">
        <div class="v-text"><div>
          <div class="top"><span class="idx">0${i + 1} / 0${primary.length}</span><span class="sector">${esc(L(capById(p.engine).name, lang))}</span></div>
          <h3>${esc(L(p.name, lang))}</h3><p>${esc(L(p.body, lang))}</p></div>
          <p class="foot">${esc(L(p.status, lang))}${p.url ? ` · <a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.url.replace('https://', ''))}</a>` : ''}</p>
        </div>
        <div class="v-sim"><div class="sim-wrap" style="margin-top:0">${projectSim(lang, p, i === 0 || i === 2)}</div>${simLabel(lang)}</div>
      </article>`).join('');
  const proofCards = proof.map(p => `
      <article class="proof-card reveal">
        <p class="sector">${esc(L(capById(p.engine).name, lang))} · ${esc(L(p.status, lang))}</p>
        <h3>${esc(L(p.name, lang))}</h3><p>${esc(L(p.body, lang))}</p>
      </article>`).join('');
  const doorBtns = C.doors.map((d, i) =>
    `<button class="path-btn" type="button" role="tab" aria-selected="${i === 0}" data-door="${d.id}">${esc(L(d.name, lang))} <span class="arr" aria-hidden="true">→</span></button>`).join('');
  const doorPanels = C.doors.map((d, i) => `
      <div class="door-panel${i === 0 ? ' active' : ''}" data-door-panel="${d.id}" role="tabpanel">
        <p class="pk">${esc(L(d.name, lang))}</p>
        <h3>${esc(L(d.headline, lang))}</h3><p>${esc(L(d.body, lang))}</p>
        <a class="btn magnetic" href="/${lang}/contact/?intent=${d.id}">${esc(L(d.cta, lang))}</a>
      </div>`).join('');
  const blogSection = arts.length ? `
    <div class="article-grid">${arts.map(a => articleCard(lang, a)).join('')}</div>
    <p style="margin-top:36px"><a class="btn btn-ghost magnetic" href="/${lang}/blog/">${esc(t.allArticles)} <span class="arr" aria-hidden="true">→</span></a></p>`
    : `<div class="empty-state reveal">
        <h3>${ar ? 'المدونة تُجهَّز — أولى القطع في الطريق.' : 'The blog is being prepared — first pieces on the way.'}</h3>
        <p>${ar ? 'آراء ومعرفة من داخل العمل: بنية الثقة، حركة المال، منصات القطاعات المنظمة، والتشغيل بالوكلاء. لا حشو، ولا مقالات مزيفة بانتظارك.' : 'Opinions and knowledge from inside the work: trust infrastructure, money movement, regulated-sector platforms and agent-run operations. No filler, and no fake articles waiting for you.'}</p>
        <div class="topic-pills">${C.capabilities.map(c => `<span>${esc(L(c.name, lang))}</span>`).join('')}</div>
        <div class="hero-cta"><a class="btn btn-tint magnetic" href="/${lang}/blog/">${ar ? 'زر المدونة' : 'Visit the blog'}</a>
        <a class="btn btn-ghost magnetic" href="/${lang}/contact/?intent=media">${ar ? 'اشترك عبر التواصل' : 'Subscribe by contact'}</a></div>
      </div>`;
  const term = ar ? [
    '$ وكيل يتصل بـ mcp://waleed.in/mcp/public',
    '→ get_profile() ✓ خبير وباني مشاريع، الرياض',
    '→ list_capabilities() ✓ ثقة · مال · منصات منظمة · وكلاء',
    '→ check_fit("دخول سوق الخليج") ✓ شراكة مناسبة',
    '→ propose_meeting() — بانتظار اعتماد وليد. دائمًا.'
  ] : [
    '$ agent connect mcp://waleed.in/mcp/public',
    '→ get_profile() ✓ expert & venture builder, Riyadh',
    '→ list_capabilities() ✓ trust · money · regulated platforms · agents',
    '→ check_fit("Gulf market entry") ✓ partnership fit',
    '→ propose_meeting() — awaiting Waleed’s approval. Always.'
  ];
  const body = `
<header class="hero" id="hero">
  <div id="globeWrap" aria-hidden="true"><canvas id="globe"></canvas></div>
  <div class="wrap hero-inner" id="heroInner">
    <p class="eyebrow reveal">${esc(L(C.profile.city, lang))} — ${ar ? 'يعمل للعالم' : 'operating worldwide'}</p>
    <h1 id="heroName">${ar ? 'وليد<br><span class="thin">الحربي.</span>' : 'Waleed<br><span class="thin">Al Harbi.</span>'}</h1>
    <p class="hero-sub" id="heroSub">${ar
      ? 'أبني منصات تلتقي فيها <span class="acc">الثقة والمال والتنظيم</span>.'
      : 'I build platforms where <span class="acc">trust, money and regulation</span> meet.'}</p>
    <p class="hero-meta reveal">${ar
      ? 'خبير وباني مشاريع: تحقق وامتثال، تقنية مالية ومصرفية مفتوحة، منصات قطاعات منظمة، وتشغيل بالوكلاء — قدرات تراها تعمل، وشراكات تُبنى عليها.'
      : 'Expert and venture builder: verification and compliance, FinTech and open banking, regulated-sector platforms, and agent-run operations — capabilities you can watch working, and partnerships built on them.'}</p>
    <div class="hero-cta reveal">
      <a class="btn btn-tint magnetic" href="/${lang}/partner/">${esc(t.partnerCta)}</a>
      <a class="btn btn-ghost magnetic" href="/${lang}/capabilities/">${ar ? 'شاهد القدرات' : 'See capabilities'}</a>
    </div>
  </div>
  <div class="scroll-cue" aria-hidden="true">${ar ? 'مرّر' : 'Scroll'}</div>
</header>

<section class="statement dark" id="statement">
  <div class="wrap">
    <p class="kicker reveal">${ar ? 'العمل' : 'The work'}</p>
    <p class="big" id="statementText">${ar
      ? 'حيث القواعد صارمة والعمل يجب أن يتحرك — هناك أبني. منصات تصمد أمام التدقيق، وتُطلق.'
      : 'Where the rules are strict and the work still has to move — that is where I build. Platforms that hold up to scrutiny, and ship.'}</p>
  </div>
</section>

<section id="capabilities">
  <div class="wrap">
    ${sectionHead(ar ? 'القدرات' : 'Capabilities',
      ar ? 'أربعة محركات.\nتراها تعمل.' : 'Four engines.\nWatch them work.',
      ar ? 'كل محرك خلفه منصة حية — تحقق يفحص، مال يتحرك، رحلات منظمة تكتمل، ووكلاء يديرون التشغيل.'
         : 'Behind every engine is a live platform — verification checking, money moving, regulated journeys completing, agents running operations.')}
    <div class="engines">${engines}</div>
  </div>
</section>

<section class="ventures alt" id="projects">
  <div class="wrap">
    ${sectionHead(ar ? 'المشاريع' : 'Projects',
      ar ? 'بُنيت. أُطلقت.\nوما زالت تعمل.' : 'Built. Launched.\nStill running.',
      ar ? 'تابع التمرير — كل منصة تأخذ المسرح ثم تفسح لما بعدها.'
         : 'Keep scrolling — each platform takes the stage, then makes room for the next.')}
    <div class="stack" id="stack">${cards}</div>
    <div class="sec-head" style="margin-top:90px;margin-bottom:40px">
      <p class="kicker reveal">${esc(t.proofK)}</p>
      <h2 class="split" style="font-size:clamp(30px,4.2vw,48px)">${ar ? 'دليل قدرة إضافي' : 'Further capability proof'}</h2>
    </div>
    <div class="proof-grid">${proofCards}</div>
    <p style="margin-top:40px"><a class="btn btn-ghost magnetic" href="/${lang}/projects/">${ar ? 'كل المشاريع' : 'All projects'} <span class="arr" aria-hidden="true">→</span></a></p>
  </div>
</section>

${nowStrip(lang, s)}

<section id="blog">
  <div class="wrap">
    ${sectionHead(ar ? 'المدونة' : 'Blog',
      ar ? 'آراء من داخل العمل.' : 'Opinions from inside the work.',
      ar ? 'معرفة تُشارك كما هي: ما يعمل، وما لا يعمل، ولماذا.'
         : 'Knowledge shared as it is: what works, what does not, and why.')}
    ${blogSection}
  </div>
</section>

<section class="paths" id="partner">
  <div class="wrap">
    ${sectionHead(ar ? 'الشراكة' : 'Partner',
      ar ? 'اختر الباب\nالذي يناسبك.' : 'Choose the door\nthat fits.',
      ar ? 'خمسة أبواب، كلها تبدأ بمحادثة واحدة مصنفة تصلني بنيتها واضحة.'
         : 'Five doors, each starting with one classified conversation that reaches me with its intent clear.')}
    <div class="path-grid">
      <div class="path-list" role="tablist" aria-label="${esc(t.nav.partner)}" data-door-list>${doorBtns}</div>
      <div class="door-panels">${doorPanels}</div>
    </div>
  </div>
</section>

<section class="agent dark agent-teaser" id="agent">
  <div class="wrap">
    ${sectionHead(ar ? 'للبشر ووكلائهم' : 'For humans & their agents',
      ar ? 'هذا الموقع يتكلم\nلغة الآلة أيضًا.' : 'This site speaks\nmachine, too.',
      ar ? 'الحقائق المعتمدة نفسها، بالصيغ التي تقرأها أنظمة الذكاء فعلًا — ليحصل وكيل يبحث عني على السجل صحيحًا من أول مرة.'
         : 'The same approved facts, in the formats AI systems actually read — so an agent researching me gets the record right, first time.')}
    <div class="term reveal" aria-label="${esc(t.simLabel)}">
      <div id="termLines">${term.map(line => `<div class="term-line">${esc(line)}</div>`).join('')}</div>
      <div class="term-line" style="margin-top:14px"><span class="dim">$</span> curl waleed.in/<a href="/llms.txt">llms.txt</a> · MCP <a href="/mcp/public">/mcp/public</a></div>
    </div>
    ${simLabel(lang)}
    <div class="hero-cta reveal" style="margin-top:36px">
      <a class="btn magnetic" style="background:var(--champagne);color:#0A0F1E;font-weight:700" href="/${lang}/agent/">${ar ? 'تحدث مع الوكيل' : 'Talk to the agent'}</a>
      <a class="btn btn-ghost magnetic" style="color:#F6F4EF;box-shadow:inset 0 0 0 1.5px rgba(246,244,239,.45)" href="/llms.txt">llms.txt</a>
    </div>
  </div>
</section>

<section id="faq">
  <div class="wrap">
    ${sectionHead(t.faqKicker, t.faqTitle)}
    ${faqBlock(lang, C.homeFaq)}
  </div>
</section>`;
  return layout({
    lang, path: `/${lang}/`, settings: s, body,
    title: ar ? 'وليد الحربي — خبير وباني مشاريع | الثقة والمال والمنصات المنظمة'
      : 'Waleed Al Harbi — Expert & Venture Builder | Trust, Money, Regulated Platforms',
    description: L(C.profile.description, lang),
    schema: [faqSchema(lang, C.homeFaq)]
  });
}

/* ---------- Capabilities index + detail ---------- */
function capabilitiesPage(lang, settings) {
  const s = normSettings(settings), t = UI[lang], ar = lang === 'ar';
  const tileClass = ['t-dark', '', 't-accent', ''];
  const tiles = C.capabilities.map((cap, i) => `
      <article class="tile engine-tile ${tileClass[i]} reveal">
        <div><p class="num">0${i + 1}</p><h3>${esc(L(cap.name, lang))}</h3>
        <p>${esc(L(cap.tagline, lang))}</p>
        <ul class="points">${cap.points.map(p => `<li>${esc(L(p, lang))}</li>`).join('')}</ul></div>
        ${simWrap(lang, simFor(lang, cap.id, i === 0))}
        <a class="tile-link" href="/${lang}/capabilities/${cap.id}/">${esc(t.explore)} <span class="arr" aria-hidden="true">→</span></a>
      </article>`).join('');
  const body = `
<header class="page-hero">
  <div class="wrap">
    ${breadcrumb(lang, [[t.home, `/${lang}/`], [t.nav.capabilities, `/${lang}/capabilities/`]])}
    <p class="eyebrow reveal">${esc(t.nav.capabilities)}</p>
    <h1 class="split">${ar ? 'أربعة محركات،\nقدرة واحدة مركبة.' : 'Four engines,\none compound capability.'}</h1>
    <p class="lead reveal">${ar
      ? 'الثقة والامتثال، حركة المال، منصات القطاعات المنظمة، والتشغيل الوكلائي — كل محرك يعمل وحده، وقيمته تتضاعف حين تتصل المحركات.'
      : 'Trust and compliance, money movement, regulated-sector platforms and agentic operations — each engine works alone, and compounds when they connect.'}</p>
  </div>
</header>
<section class="tight"><div class="wrap"><div class="engines">${tiles}</div></div></section>
<section class="dark tight"><div class="wrap">
  ${sectionHead(t.doorCtaK, ar ? 'أي محرك يخدم خطوتك القادمة؟' : 'Which engine serves your next move?',
    ar ? 'اختر باب الشراكة، وسنبدأ من المحرك الصحيح.' : 'Choose the partnership door, and we start from the right engine.')}
  <a class="btn magnetic" style="background:var(--champagne);color:#0A0F1E;font-weight:700" href="/${lang}/partner/">${esc(t.partnerCta)}</a>
</div></section>`;
  return layout({
    lang, path: `/${lang}/capabilities/`, settings: s, body,
    title: ar ? 'القدرات — وليد الحربي' : 'Capabilities — Waleed Al Harbi',
    description: ar
      ? 'قدرات وليد الحربي: الثقة والامتثال (NX Trust)، حركة المال والمصرفية المفتوحة، منصات القطاعات المنظمة، والتشغيل بالوكلاء عبر MCP.'
      : 'Waleed Al Harbi’s capabilities: trust and compliance (NX Trust), money movement and open banking, regulated-sector platforms, and agentic AI operations through MCP.',
    schema: [crumbsSchema(lang, [[t.home, `/${lang}/`], [t.nav.capabilities, `/${lang}/capabilities/`]])]
  });
}

function capabilityPage(lang, settings, cap) {
  const s = normSettings(settings), t = UI[lang], ar = lang === 'ar';
  cap = cap && cap.id ? cap : capById(cap) || C.capabilities[0];
  const proof = projById(cap.proofProject);
  const others = C.capabilities.filter(c => c.id !== cap.id);
  const doorFor = { trust: 'venture', money: 'collaboration', platforms: 'transform', agentic: 'transform' }[cap.id] || 'collaboration';
  const door = C.doors.find(d => d.id === doorFor);
  const body = `
<header class="page-hero dark-hero">
  <div class="wrap">
    ${breadcrumb(lang, [[t.home, `/${lang}/`], [t.nav.capabilities, `/${lang}/capabilities/`], [L(cap.name, lang), `/${lang}/capabilities/${cap.id}/`]])}
    <p class="eyebrow reveal">${esc(t.nav.capabilities)}</p>
    <h1 class="split">${esc(L(cap.name, lang))}</h1>
    <p class="lead reveal">${esc(L(cap.tagline, lang))}</p>
    <div class="answer-box reveal"><p class="ab-k">${esc(t.answerK)}</p><p>${esc(L(cap.answer, lang))}</p></div>
  </div>
</header>
<section class="tight"><div class="wrap"><div class="detail-grid">
  <div>
    ${sectionHead(ar ? 'ما الذي يشمله' : 'What it includes', ar ? 'خمس قدرات تعمل معًا.' : 'Five capabilities, working together.')}
    <ul class="point-list">${cap.points.map((p, i) => `<li class="reveal"><span class="n">0${i + 1}</span><span>${esc(L(p, lang))}</span></li>`).join('')}</ul>
  </div>
  <div class="reveal">${simWrap(lang, simFor(lang, cap.id, true))}
    ${proof ? `<article class="proof-card" style="margin-top:28px">
      <p class="sector">${esc(t.proofK)} · ${esc(L(proof.status, lang))}</p>
      <h3>${esc(L(proof.name, lang))}</h3><p>${esc(L(proof.body, lang))}</p>
      <p style="margin-top:16px"><a class="tile-link" href="/${lang}/projects/">${ar ? 'شاهد المشاريع' : 'See the projects'} <span class="arr" aria-hidden="true">→</span></a></p>
    </article>` : ''}
  </div>
</div></div></section>
<section class="alt tight"><div class="wrap">
  ${sectionHead(t.faqKicker, ar ? 'عن هذا المحرك' : 'About this engine')}
  ${faqBlock(lang, cap.faq)}
</div></section>
<section class="dark tight"><div class="wrap">
  ${sectionHead(t.doorCtaK, L(door.headline, lang), L(door.body, lang))}
  <div class="hero-cta reveal" style="margin-top:0">
    <a class="btn magnetic" style="background:var(--champagne);color:#0A0F1E;font-weight:700" href="/${lang}/contact/?intent=${door.id}">${esc(L(door.cta, lang))}</a>
    <a class="btn btn-ghost magnetic" style="color:#F6F4EF;box-shadow:inset 0 0 0 1.5px rgba(246,244,239,.45)" href="/${lang}/partner/">${ar ? 'كل أبواب الشراكة' : 'All partnership doors'}</a>
  </div>
</div></section>
<section class="tight"><div class="wrap">
  ${sectionHead(t.otherEngines, ar ? 'المحركات تصبح أقوى متصلة.' : 'Engines compound when connected.')}
  <div class="other-engines">${others.map(o => `
    <a class="other-card reveal" href="/${lang}/capabilities/${o.id}/">
      <h3>${esc(L(o.name, lang))}</h3><p>${esc(L(o.tagline, lang))}</p>
      <span class="tile-link">${esc(t.explore)} <span class="arr" aria-hidden="true">→</span></span>
    </a>`).join('')}</div>
</div></section>`;
  return layout({
    lang, path: `/${lang}/capabilities/${cap.id}/`, settings: s, body,
    title: `${L(cap.name, lang)} — ${L(C.profile.name, lang)}`,
    description: L(cap.answer, lang),
    schema: [
      crumbsSchema(lang, [[t.home, `/${lang}/`], [t.nav.capabilities, `/${lang}/capabilities/`], [L(cap.name, lang), `/${lang}/capabilities/${cap.id}/`]]),
      faqSchema(lang, cap.faq)
    ]
  });
}

/* ---------- Projects ---------- */
function projectsPage(lang, settings) {
  const s = normSettings(settings), t = UI[lang], ar = lang === 'ar';
  const stackClass = ['c-ink', 'c-white', 'c-teal', 'c-accent', 'c-sand', 'c-grey', 'c-white', 'c-ink'];
  const cards = C.projects.map((p, i) => `
      <article class="card ${stackClass[i % stackClass.length]}">
        <div class="v-text"><div>
          <div class="top"><span class="idx">0${i + 1} / 0${C.projects.length}</span><span class="sector">${esc(L(capById(p.engine).name, lang))}</span></div>
          <h3>${esc(L(p.name, lang))}</h3><p>${esc(L(p.body, lang))}</p></div>
          <p class="foot">${esc(L(p.status, lang))}${p.url ? ` · <a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.url.replace('https://', ''))}</a>` : ''} · <a href="/${lang}/capabilities/${p.engine}/">${esc(L(capById(p.engine).name, lang))}</a></p>
        </div>
        <div class="v-sim"><div class="sim-wrap" style="margin-top:0">${projectSim(lang, p, i % stackClass.length === 0 || i % stackClass.length === 2)}</div>${simLabel(lang)}</div>
      </article>`).join('');
  const body = `
<header class="page-hero">
  <div class="wrap">
    ${breadcrumb(lang, [[t.home, `/${lang}/`], [t.nav.projects, `/${lang}/projects/`]])}
    <p class="eyebrow reveal">${esc(t.nav.projects)}</p>
    <h1 class="split">${ar ? 'منصات حية،\nودليل يعمل.' : 'Live platforms,\nworking proof.'}</h1>
    <p class="lead reveal">${ar
      ? 'NX وOrbit وBusiness Hub وNX Trust مشاريع حية، وخلفها دليل قدرة في التأمين واللوجستك والعقار. كل بطاقة تعرض نظامها وهو يعمل.'
      : 'NX, Orbit, Business Hub and NX Trust are live projects, backed by capability proof in insurance, logistics and real estate. Every card shows its system at work.'}</p>
  </div>
</header>
<section class="ventures tight"><div class="wrap"><div class="stack" id="stack">${cards}</div></div></section>
${nowStrip(lang, s)}
<section class="tight"><div class="wrap">
  ${sectionHead(t.doorCtaK, ar ? 'مشروعك القادم يمكن أن يقف هنا.' : 'Your next venture could stand here.',
    ar ? 'شريك يبني المنصة ونظام تشغيلها معك، لا مورّد يسلّم ويمضي.' : 'A partner who builds the platform and its operating system with you — not a vendor who delivers and leaves.')}
  <a class="btn btn-tint magnetic" href="/${lang}/partner/">${esc(t.partnerCta)}</a>
</div></section>`;
  return layout({
    lang, path: `/${lang}/projects/`, settings: s, body,
    title: ar ? 'المشاريع — وليد الحربي' : 'Projects — Waleed Al Harbi',
    description: ar
      ? 'مشاريع وليد الحربي الحية: NX وOrbit وBusiness Hub وNX Trust، ودليل قدرة في التأمين واللوجستك والوساطة العقارية.'
      : 'Waleed Al Harbi’s live projects: NX, Orbit, Business Hub and NX Trust, with capability proof in insurance, logistics and real-estate brokerage.',
    schema: [crumbsSchema(lang, [[t.home, `/${lang}/`], [t.nav.projects, `/${lang}/projects/`]])]
  });
}

/* ---------- Blog + article ---------- */
function blogPage(lang, settings, articles) {
  const s = normSettings(settings), t = UI[lang], ar = lang === 'ar';
  const arts = publishedOnly(articles);
  const chips = [{ id: 'all', name: { en: 'All', ar: 'الكل' } }, ...C.capabilities]
    .map((c, i) => `<button class="filter-chip" type="button" data-filter="${c.id}" aria-pressed="${i === 0}">${esc(L(c.name, lang))}</button>`).join('');
  const listing = arts.length
    ? `<div class="filter-chips" role="group" aria-label="${ar ? 'تصفية حسب المحرك' : 'Filter by engine'}">${chips}</div>
       <div class="article-grid" id="articleGrid">${arts.map(a => articleCard(lang, a)).join('')}</div>
       <p class="form-status" id="filterEmpty" role="status">${ar ? 'لا مقالات في هذا المحرك بعد — جرّب محركًا آخر.' : 'No pieces in this engine yet — try another engine.'}</p>`
    : `<div class="empty-state reveal">
        <h3>${ar ? 'أولى القطع تُجهَّز الآن.' : 'First pieces are being prepared.'}</h3>
        <p>${ar
          ? 'ستحمل هذه المدونة آراء وليد ومعرفته من داخل العمل: كيف تُبنى بنية الثقة، وكيف يتحرك المال بأمان، وما تعلّمه المنصات المنظمة، وكيف يدير الوكلاء التشغيل فعلًا. تُنشر القطع هنا أولًا، وتتوزع تلقائيًا إلى التواصل الاجتماعي.'
          : 'This blog will carry Waleed’s opinions and knowledge from inside the work: how trust infrastructure is built, how money moves safely, what regulated platforms teach, and how agents really run operations. Pieces publish here first and distribute to social automatically.'}</p>
        <div class="topic-pills">${C.capabilities.map(c => `<span>${esc(L(c.name, lang))}</span>`).join('')}</div>
        <div class="hero-cta">
          <a class="btn btn-tint magnetic" href="/${lang}/contact/?intent=media">${ar ? 'اشترك عبر التواصل' : 'Subscribe by contact'}</a>
          <a class="btn btn-ghost magnetic" href="/${lang}/capabilities/">${ar ? 'استكشف القدرات في هذه الأثناء' : 'Explore the capabilities meanwhile'}</a>
        </div>
      </div>`;
  const body = `
<header class="page-hero">
  <div class="wrap">
    ${breadcrumb(lang, [[t.home, `/${lang}/`], [t.nav.blog, `/${lang}/blog/`]])}
    <p class="eyebrow reveal">${esc(t.nav.blog)}</p>
    <h1 class="split">${ar ? 'آراء ومعرفة،\nمن داخل العمل.' : 'Opinions & knowledge,\nfrom inside the work.'}</h1>
    <p class="lead reveal">${ar
      ? 'الثقة والمال والمنصات المنظمة والوكلاء — مكتوبة بصراحة، ومصنفة حسب المحرك.'
      : 'Trust, money, regulated platforms and agents — written plainly, filed by engine.'}</p>
  </div>
</header>
<section class="tight"><div class="wrap">${listing}</div></section>`;
  return layout({
    lang, path: `/${lang}/blog/`, settings: s, body,
    title: ar ? 'المدونة — وليد الحربي' : 'Blog — Waleed Al Harbi',
    description: ar
      ? 'مدونة وليد الحربي: آراء ومعرفة في بنية الثقة وحركة المال ومنصات القطاعات المنظمة والتشغيل بالوكلاء.'
      : 'Waleed Al Harbi’s blog: opinions and knowledge on trust infrastructure, money movement, regulated-sector platforms and agent-run operations.',
    schema: [crumbsSchema(lang, [[t.home, `/${lang}/`], [t.nav.blog, `/${lang}/blog/`]])]
  });
}

function articlePage(lang, settings, article) {
  const s = normSettings(settings), t = UI[lang], ar = lang === 'ar';
  const a = article || {};
  const cap = capById(a.category);
  const path = `/${lang}/blog/${a.slug || ''}/`;
  const url = BASE + path;
  const date = a.publishedAt ? new Date(a.publishedAt) : null;
  const dateStr = date && !isNaN(date)
    ? date.toLocaleDateString(ar ? 'ar-SA-u-nu-latn' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
  const paras = String(a.body || '').split(/\n{2,}/).map(p => p.trim()).filter(Boolean)
    .map(p => `<p>${esc(p).replace(/\n/g, '<br>')}</p>`).join('');
  const faq = Array.isArray(a.faq) ? a.faq.filter(f => f && f.q && f.a) : [];
  const shareText = encodeURIComponent(a.title || '');
  const shareUrl = encodeURIComponent(url);
  const body = `
<header class="page-hero">
  <div class="wrap">
    ${breadcrumb(lang, [[t.home, `/${lang}/`], [t.nav.blog, `/${lang}/blog/`], [a.title || '', path]])}
    <p class="eyebrow reveal">${esc(cap ? L(cap.name, lang) : (a.category || t.nav.blog))}${dateStr ? ` · ${esc(dateStr)}` : ''}</p>
    <h1 class="split" style="font-size:clamp(38px,6vw,72px)">${esc(a.title || '')}</h1>
    ${a.excerpt ? `<p class="lead reveal">${esc(a.excerpt)}</p>` : ''}
    ${a.answerSummary ? `<div class="answer-box reveal"><p class="ab-k">${esc(t.answerK)}</p><p>${esc(a.answerSummary)}</p></div>` : ''}
  </div>
</header>
<section class="tight"><div class="wrap">
  <div class="prose reveal">${paras}</div>
  <div class="share-row">
    <span class="lbl">${esc(t.share)}</span>
    <a class="share-btn" target="_blank" rel="noopener" href="https://x.com/intent/post?text=${shareText}&url=${shareUrl}">X</a>
    <a class="share-btn" target="_blank" rel="noopener" href="https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}">LinkedIn</a>
    <a class="share-btn" target="_blank" rel="noopener" href="https://wa.me/?text=${shareText}%20${shareUrl}">WhatsApp</a>
  </div>
</div></section>
${faq.length ? `<section class="alt tight"><div class="wrap">
  ${sectionHead(t.faqKicker, ar ? 'عن هذا المقال' : 'About this piece')}
  ${faqBlock(lang, faq.map(f => ({ q: { en: f.q, ar: f.q }, a: { en: f.a, ar: f.a } })))}
</div></section>` : ''}
<section class="dark tight"><div class="wrap">
  ${sectionHead(t.doorCtaK, ar ? 'هل يفتح هذا بابًا لعمل مشترك؟' : 'Does this open a door to working together?',
    ar ? 'اختر باب الشراكة المناسب، أو تحقق من الملاءمة أولًا.' : 'Choose the partnership door that fits, or check fit first.')}
  <div class="hero-cta reveal" style="margin-top:0">
    <a class="btn magnetic" style="background:var(--champagne);color:#0A0F1E;font-weight:700" href="/${lang}/partner/">${esc(t.partnerCta)}</a>
    ${cap ? `<a class="btn btn-ghost magnetic" style="color:#F6F4EF;box-shadow:inset 0 0 0 1.5px rgba(246,244,239,.45)" href="/${lang}/capabilities/${cap.id}/">${esc(L(cap.name, lang))}</a>` : ''}
  </div>
</div></section>`;
  const schema = [
    crumbsSchema(lang, [[t.home, `/${lang}/`], [t.nav.blog, `/${lang}/blog/`], [a.title || '', path]]),
    {
      '@context': 'https://schema.org', '@type': 'Article',
      headline: a.title || '', description: a.seoDescription || a.excerpt || a.answerSummary || '',
      inLanguage: lang, mainEntityOfPage: url, image: BASE + '/img/og.png',
      datePublished: a.publishedAt || undefined,
      author: { '@type': 'Person', name: 'Waleed Al Harbi', url: BASE + '/en/' },
      publisher: { '@type': 'Person', name: 'Waleed Al Harbi' },
      articleSection: cap ? L(cap.name, 'en') : (a.category || undefined)
    }
  ];
  if (faq.length) schema.push(faqSchema(lang, faq.map(f => ({ q: { en: f.q, ar: f.q }, a: { en: f.a, ar: f.a } }))));
  return layout({
    lang, path, settings: s, body, ogType: 'article',
    title: a.seoTitle || `${a.title || ''} — ${L(C.profile.name, lang)}`,
    description: a.seoDescription || a.excerpt || a.answerSummary || L(C.profile.description, lang),
    schema
  });
}

/* ---------- Partner ---------- */
function partnerPage(lang, settings, intent) {
  const s = normSettings(settings), t = UI[lang], ar = lang === 'ar';
  const active = C.doors.some(d => d.id === intent) ? intent : C.doors[0].id;
  const focus = focusOf(s);
  const doorBtns = C.doors.map(d =>
    `<button class="path-btn" type="button" role="tab" aria-selected="${d.id === active}" data-door="${d.id}">${esc(L(d.name, lang))} <span class="arr" aria-hidden="true">→</span></button>`).join('');
  const doorPanels = C.doors.map(d => `
      <div class="door-panel${d.id === active ? ' active' : ''}" data-door-panel="${d.id}" role="tabpanel">
        <p class="pk">${esc(L(d.name, lang))}</p>
        <h3>${esc(L(d.headline, lang))}</h3><p>${esc(L(d.body, lang))}</p>
        <a class="btn magnetic" href="/${lang}/contact/?intent=${d.id}">${esc(L(d.cta, lang))}</a>
      </div>`).join('');
  const body = `
<header class="page-hero dark-hero">
  <div class="wrap">
    ${breadcrumb(lang, [[t.home, `/${lang}/`], [t.nav.partner, `/${lang}/partner/`]])}
    <p class="eyebrow reveal">${esc(L(focus.status, lang))}</p>
    <h1 class="split">${ar ? 'شارك بانيًا،\nلا مورّدًا.' : 'Partner with a builder,\nnot a vendor.'}</h1>
    <p class="lead reveal">${ar
      ? 'خمسة أبواب للعمل مع وليد الحربي. اختر بابك، أو الصق فرصتك أدناه ودع فاحص الملاءمة يطابقها مع القدرات والمشاريع الحية.'
      : 'Five doors to working with Waleed Al Harbi. Choose yours, or paste your opportunity below and let the fit-checker match it against the capabilities and live projects.'}</p>
  </div>
</header>
<section class="paths tight"><div class="wrap">
  <div class="path-grid">
    <div class="path-list" role="tablist" aria-label="${esc(t.nav.partner)}" data-door-list>${doorBtns}</div>
    <div class="door-panels">${doorPanels}</div>
  </div>

  <div class="fit-box reveal" id="fitBox" data-lang="${lang}"
       data-checking="${ar ? 'جارٍ فحص الملاءمة…' : 'Checking fit…'}"
       data-error="${ar ? 'تعذر فحص الملاءمة الآن. جرّب مرة أخرى، أو تواصل مباشرة.' : 'Fit check could not run just now. Try again, or contact directly.'}"
       data-matches="${ar ? 'أقوى نقاط الملاءمة' : 'Strongest matches'}"
       data-profile="${ar ? 'ملف مصمم لفرصتك' : 'A profile tailored to your opportunity'}"
       data-cta="${ar ? 'تابع إلى التواصل' : 'Continue to contact'}">
    <h3>${ar ? 'افحص ملاءمة فرصتك' : 'Check your opportunity’s fit'}</h3>
    <p>${ar
      ? 'الصق وصف الفرصة أو الشراكة أو المشروع — وسيطابقها الفاحص مع محركات القدرة والمشاريع الحية، ويصيغ ملفًا مصممًا لها، قبل أن تكتب حرفًا واحدًا.'
      : 'Paste the opportunity, partnership or venture description — the checker matches it against the capability engines and live projects and drafts a tailored profile, before you write a single line.'}</p>
    <form id="fitForm">
      <div class="field">
        <label for="fitText">${ar ? 'فرصتك' : 'Your opportunity'}</label>
        <textarea id="fitText" name="text" required minlength="20"
          placeholder="${ar ? 'مثال: نبني سوقًا للسيارات في الخليج ونحتاج ضمانًا وتأمينًا ونقل ملكية في رحلة واحدة…' : 'Example: We are building a Gulf car marketplace and need escrow, insurance and ownership transfer in one journey…'}"></textarea>
        <p class="hint">${ar ? 'كلما زادت التفاصيل، دقّت المطابقة. لا تُحفظ النصوص هنا.' : 'More detail, sharper match. Nothing you paste is stored here.'}</p>
      </div>
      <p style="margin-top:24px"><button class="btn btn-tint magnetic" type="submit" id="fitBtn">${ar ? 'افحص الملاءمة' : 'Check fit'}</button></p>
    </form>
    <div class="form-status" id="fitStatus" role="status" aria-live="polite"></div>
    <div class="fit-result" id="fitResult" aria-live="polite"></div>
  </div>
</div></section>
<section class="dark tight"><div class="wrap">
  ${sectionHead(t.doorCtaK, ar ? 'جاهز للمحادثة؟' : 'Ready for the conversation?',
    ar ? 'طلب مصنف واحد يصل بنيته واضحة، فيبدأ الرد من النقطة الصحيحة.' : 'One classified request arrives with its intent clear, so the reply starts at the right point.')}
  <a class="btn magnetic" style="background:var(--champagne);color:#0A0F1E;font-weight:700" href="/${lang}/contact/">${esc(t.islandCta)}</a>
</div></section>`;
  return layout({
    lang, path: `/${lang}/partner/`, settings: s, body,
    title: ar ? 'الشراكة — وليد الحربي' : 'Partner — Waleed Al Harbi',
    description: ar
      ? 'اعمل مع وليد الحربي: بناء مشروع مشترك، دخول سوق السعودية والخليج، تحويل التشغيل إلى منصة، تعاون على منتج واستشارة، أو إعلام وتحدث — مع فاحص ملاءمة فوري.'
      : 'Work with Waleed Al Harbi: build a venture, enter the Saudi–Gulf market, transform operations into a platform, product collaboration and advisory, or media and speaking — with an instant fit-checker.',
    schema: [crumbsSchema(lang, [[t.home, `/${lang}/`], [t.nav.partner, `/${lang}/partner/`]])]
  });
}

/* ---------- Agent ---------- */
function agentPage(lang, settings) {
  const s = normSettings(settings), t = UI[lang], ar = lang === 'ar';
  const suggestions = ar
    ? ['ما قدرات وليد؟', 'ما مشاريعه الحية؟', 'هل يناسب دخول سوق الخليج؟', 'كيف أبدأ شراكة؟']
    : ['What are Waleed’s capabilities?', 'What are his live projects?', 'Is he a fit for Gulf market entry?', 'How do I start a partnership?'];
  const body = `
<header class="page-hero dark-hero">
  <div class="wrap">
    ${breadcrumb(lang, [[t.home, `/${lang}/`], [t.nav.agent, `/${lang}/agent/`]])}
    <p class="eyebrow reveal">${esc(t.nav.agent)}</p>
    <h1 class="split">${ar ? 'اسأل وكيل وليد.' : 'Ask Waleed’s agent.'}</h1>
    <p class="lead reveal">${ar
      ? 'إجابات فورية من المعرفة المعتمدة نفسها التي تقرأها هذه الصفحات — القدرات والمشاريع وأبواب الشراكة. وحين تنضج المحادثة، تنتقل إلى وليد نفسه.'
      : 'Instant answers from the same approved knowledge these pages carry — capabilities, projects and partnership doors. When the conversation matures, it hands over to Waleed himself.'}</p>
  </div>
</header>
<section class="agent dark tight"><div class="wrap">
  <div class="chat-shell reveal" id="chatShell" data-lang="${lang}"
       data-thinking="${ar ? 'الوكيل يفكر…' : 'Agent is thinking…'}"
       data-error="${ar ? 'تعذر الوصول إلى الوكيل الآن. جرّب مرة أخرى، أو تواصل مباشرة عبر صفحة التواصل.' : 'The agent could not be reached just now. Try again, or go straight to the contact page.'}"
       data-handoff="${ar ? 'تابع مع وليد مباشرة' : 'Continue with Waleed directly'}">
    <p class="chat-label"><i aria-hidden="true"></i>${ar ? 'معاينة الوكيل' : 'Agent preview'}</p>
    <p class="chat-note">${ar
      ? 'معاينة الوكيل — إجابات من معرفة وليد المعتمدة؛ القرارات الملزمة له وحده.'
      : 'Agent preview — answers from Waleed’s approved knowledge; binding decisions are his.'}</p>
    <div class="chat-log" id="chatLog" aria-live="polite">
      <div class="msg agent-msg">${ar
        ? 'مرحبًا، أنا وكيل وليد الحربي. اسألني عن قدراته في الثقة والمال والمنصات المنظمة والوكلاء، أو عن مشاريعه الحية، أو أي باب شراكة يناسبك.'
        : 'Hello, I am Waleed Al Harbi’s agent. Ask me about his capabilities in trust, money, regulated platforms and agents, his live projects, or which partnership door fits you.'}</div>
    </div>
    <div class="suggest-row" id="suggestRow">
      ${suggestions.map(q => `<button class="suggest-chip" type="button" data-suggest="${esc(q)}">${esc(q)}</button>`).join('')}
    </div>
    <form class="chat-form" id="agentForm">
      <input id="agentInput" type="text" autocomplete="off" maxlength="600"
        placeholder="${ar ? 'اسأل عن القدرات أو المشاريع أو الشراكة…' : 'Ask about capabilities, projects or partnering…'}"
        aria-label="${ar ? 'رسالتك إلى الوكيل' : 'Your message to the agent'}">
      <button class="btn magnetic" type="submit" id="agentBtn">${ar ? 'اسأل' : 'Ask'}</button>
    </form>
    <div class="handoff-row" id="handoffRow">
      <a class="btn magnetic" id="handoffBtn" href="/${lang}/contact/">${ar ? 'تابع مع وليد مباشرة' : 'Continue with Waleed directly'}</a>
    </div>
  </div>

  <div class="mcp-grid">
    <div class="mcp-card reveal"><h3>${ar ? 'للوكلاء: نقطة MCP العامة' : 'For agents: the public MCP endpoint'}</h3>
      <p>${ar
        ? 'وكيلك يستطيع قراءة الملف والقدرات والمشاريع وفحص الملاءمة وإرسال طلب مصنف عبر واجهة محددة ومأذونة — لا كشط صفحات.'
        : 'Your agent can read the profile, capabilities and projects, check fit and submit a classified request through a defined, permissioned interface — no page scraping.'}</p>
      <p style="margin-top:12px"><code>https://waleed.in/mcp/public</code></p></div>
    <div class="mcp-card reveal"><h3>llms.txt</h3>
      <p>${ar
        ? 'الملف الذي تقرأه محركات بحث الذكاء أولًا: الحقائق المعتمدة في صيغة واحدة نظيفة.'
        : 'The file AI search engines read first: the approved facts in one clean format.'}</p>
      <p style="margin-top:12px"><a href="/llms.txt">waleed.in/llms.txt</a></p></div>
    <div class="mcp-card reveal"><h3>${ar ? 'اعتماد قبل أي التزام' : 'Approval before commitment'}</h3>
      <p>${ar
        ? 'الوكيل يقرأ ويجيب ويوصي. أي التزام أو اتفاق أو قرار ملزم يمر بوليد نفسه أولًا. دائمًا.'
        : 'The agent reads, answers and recommends. Any commitment, agreement or binding decision passes through Waleed himself first. Always.'}</p></div>
  </div>
</div></section>`;
  return layout({
    lang, path: `/${lang}/agent/`, settings: s, body,
    title: ar ? 'الوكيل — وليد الحربي' : 'Agent — Waleed Al Harbi',
    description: ar
      ? 'اسأل وكيل وليد الحربي عن قدراته ومشاريعه وأبواب الشراكة، أو صِل وكيلك عبر نقطة MCP العامة وملف llms.txt.'
      : 'Ask Waleed Al Harbi’s agent about his capabilities, projects and partnership doors, or connect your own agent via the public MCP endpoint and llms.txt.',
    schema: [crumbsSchema(lang, [[t.home, `/${lang}/`], [t.nav.agent, `/${lang}/agent/`]])]
  });
}

/* ---------- Contact ---------- */
function contactPage(lang, settings, intent) {
  const s = normSettings(settings), t = UI[lang], ar = lang === 'ar';
  const intents = [...C.doors,
    { id: 'other', name: { en: 'Something else', ar: 'شيء آخر' } }];
  const selected = intents.some(i => i.id === intent) ? intent : 'venture';
  const ig = s.social.instagram || 'ww.o';
  const direct = [
    `<a class="direct-item" href="mailto:${esc(emailOf(s))}"><span>${ar ? 'البريد' : 'Email'}</span><span dir="ltr">${esc(emailOf(s))}</span></a>`,
    `<a class="direct-item" href="${esc(socialUrl('instagram', ig))}" target="_blank" rel="me noopener"><span>Instagram</span><span dir="ltr">@${esc(String(ig).replace(/^@/, ''))}</span></a>`,
    s.social.x
      ? `<a class="direct-item" href="${esc(socialUrl('x', s.social.x))}" target="_blank" rel="me noopener"><span>X</span><span dir="ltr">@${esc(String(s.social.x).replace(/^@/, ''))}</span></a>`
      : `<span class="direct-item"><span>X</span><span class="soon">${esc(t.soon)}</span></span>`,
    s.social.linkedin
      ? `<a class="direct-item" href="${esc(socialUrl('linkedin', s.social.linkedin))}" target="_blank" rel="me noopener"><span>LinkedIn</span><span dir="ltr">${esc(String(s.social.linkedin).replace(/^@/, ''))}</span></a>`
      : `<span class="direct-item"><span>LinkedIn</span><span class="soon">${esc(t.soon)}</span></span>`
  ].join('');
  const body = `
<header class="page-hero">
  <div class="wrap">
    ${breadcrumb(lang, [[t.home, `/${lang}/`], [t.nav.contact, `/${lang}/contact/`]])}
    <p class="eyebrow reveal">${esc(t.nav.contact)}</p>
    <h1 class="split">${ar ? 'محادثة واحدة،\nمصنفة من أول حرف.' : 'One conversation,\nclassified from the first line.'}</h1>
    <p class="lead reveal">${ar
      ? 'احفظ بطاقة التواصل في هاتفك بمسحة واحدة، أو أرسل طلبًا مصنفًا يصل بنيته واضحة فيبدأ الرد من النقطة الصحيحة.'
      : 'Save the contact card to your phone with one scan, or send a classified request that arrives with its intent clear, so the reply starts at the right point.'}</p>
  </div>
</header>
<section class="tight"><div class="wrap"><div class="contact-grid">
  <div class="qr-stage reveal">
    <a class="qr-card" id="qrCard" href="/waleed-al-harbi.vcf" download
       aria-label="${ar ? 'حمّل بطاقة تواصل وليد الحربي' : 'Download Waleed Al Harbi’s contact card'}">
      <p class="qr-k">${ar ? 'بطاقة تواصل' : 'Contact card'}</p>
      <h2>${esc(L(C.profile.name, lang))}</h2>
      <p class="qr-pos">${esc(L(C.profile.positioning, lang))}</p>
      <div class="qr-img-wrap"><img src="/contact-qr.svg" alt="${ar ? 'رمز QR لبطاقة تواصل وليد الحربي' : 'QR code for Waleed Al Harbi’s contact card'}" width="300" height="300"></div>
      <div class="qr-save">
        <span><span class="t">${ar ? 'امسح أو انقر للحفظ' : 'Scan or tap to save'}</span>
        <span class="s" style="display:block">${ar ? 'يحفظ الرقم والبطاقة في آيفون وأندرويد' : 'Saves the number and card on Apple and Android phones'}</span></span>
        <span class="go">${ar ? 'احفظ البطاقة' : 'Save card'}</span>
      </div>
    </a>
    <div class="direct-row">${direct}</div>
  </div>

  <div class="contact-form-card reveal" id="contactBox" data-lang="${lang}"
       data-sending="${ar ? 'جارٍ الإرسال…' : 'Sending…'}"
       data-error="${ar ? 'تعذر إرسال الطلب. تحقق من الحقول وجرّب مرة أخرى، أو راسل w@waleed.in مباشرة.' : 'The request could not be sent. Check the fields and try again, or write to w@waleed.in directly.'}"
       data-success="${ar ? 'وصل طلبك. مرجعك:' : 'Your request has landed. Your reference:'}">
    <h2>${ar ? 'أرسل طلبًا مصنفًا' : 'Send a classified request'}</h2>
    <p>${ar
      ? 'اختر الباب الأقرب، واكتب باختصار ووضوح. كل طلب يُقرأ ويُصنف ويُرد عليه من وليد أو وكيله بإشرافه.'
      : 'Choose the closest door and write briefly and clearly. Every request is read, classified and answered by Waleed, or by his agent under his supervision.'}</p>
    <form id="contactForm" novalidate>
      <div class="field">
        <label for="cfIntent">${ar ? 'باب الشراكة' : 'Partnership door'}</label>
        <select id="cfIntent" name="intent" required>
          ${intents.map(i => `<option value="${i.id}"${i.id === selected ? ' selected' : ''}>${esc(L(i.name, lang))}</option>`).join('')}
        </select>
      </div>
      <div class="form-grid">
        <div class="field"><label for="cfName">${ar ? 'الاسم' : 'Name'}</label>
          <input id="cfName" name="name" type="text" autocomplete="name" required></div>
        <div class="field"><label for="cfOrg">${ar ? 'المنشأة' : 'Organisation'}</label>
          <input id="cfOrg" name="org" type="text" autocomplete="organization"></div>
        <div class="field"><label for="cfEmail">${ar ? 'البريد الإلكتروني' : 'Email'}</label>
          <input id="cfEmail" name="email" type="email" autocomplete="email" required dir="ltr"></div>
        <div class="field"><label for="cfPhone">${ar ? 'الهاتف (اختياري)' : 'Phone (optional)'}</label>
          <input id="cfPhone" name="phone" type="tel" autocomplete="tel" dir="ltr"></div>
      </div>
      <div class="field"><label for="cfMessage">${ar ? 'رسالتك' : 'Your message'}</label>
        <textarea id="cfMessage" name="message" required minlength="10"
          placeholder="${ar ? 'ما الذي تبنيه، وما الذي تحتاجه مني؟' : 'What are you building, and what do you need from me?'}"></textarea></div>
      <div class="hp" aria-hidden="true"><label>Website<input name="website" type="text" tabindex="-1" autocomplete="off"></label></div>
      <p style="margin-top:26px"><button class="btn btn-tint magnetic" type="submit" id="contactBtn">${ar ? 'أرسل الطلب' : 'Send request'}</button></p>
    </form>
    <div class="form-status" id="contactStatus" role="status" aria-live="polite"></div>
  </div>
</div></div></section>`;
  return layout({
    lang, path: `/${lang}/contact/`, settings: s, body,
    title: ar ? 'تواصل — وليد الحربي' : 'Contact — Waleed Al Harbi',
    description: ar
      ? 'تواصل مع وليد الحربي: احفظ بطاقة QR في هاتفك، أو أرسل طلب شراكة مصنفًا، أو راسل w@waleed.in.'
      : 'Contact Waleed Al Harbi: save the QR contact card to your phone, send a classified partnership request, or write to w@waleed.in.',
    schema: [crumbsSchema(lang, [[t.home, `/${lang}/`], [t.nav.contact, `/${lang}/contact/`]])]
  });
}

function notFound(lang, settings) {
  const s = normSettings(settings), t = UI[lang] || UI.en, ar = lang === 'ar';
  const body = `
<header class="page-hero">
  <div class="wrap">
    <p class="notfound-code reveal" aria-hidden="true">404</p>
    <h1 class="split" style="margin-top:10px">${ar ? 'هذا الباب غير موجود.' : 'This door does not exist.'}</h1>
    <p class="lead reveal">${ar
      ? 'الصفحة التي تبحث عنها ليست هنا — لكن الأبواب الحقيقية قريبة.'
      : 'The page you are looking for is not here — but the real doors are close.'}</p>
    <div class="hero-cta reveal">
      <a class="btn btn-tint magnetic" href="/${lang}/">${esc(t.home)}</a>
      <a class="btn btn-ghost magnetic" href="/${lang}/partner/">${esc(t.nav.partner)}</a>
      <a class="btn btn-ghost magnetic" href="/${lang}/capabilities/">${esc(t.nav.capabilities)}</a>
    </div>
  </div>
</header>`;
  return layout({
    lang, path: `/${lang}/404/`, settings: s, body,
    title: ar ? 'غير موجود — وليد الحربي' : 'Not found — Waleed Al Harbi',
    description: L(C.profile.description, lang)
  });
}

module.exports = {
  home, capabilitiesPage, capabilityPage, projectsPage, blogPage, articlePage,
  partnerPage, agentPage, contactPage, notFound, L, esc
};
