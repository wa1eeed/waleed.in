'use strict';
/* waleed.in public views | Concept G2 identity (Riyadh Midnight &
   Emerald, Liquid Glass nav/island, living simulations).
   English default, Arabic full mirror. No portrait, no employment
   framing: Waleed as an expert across five areas, capabilities working. */
const C = require('./content');

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const L = (obj, lang) => (obj && typeof obj === 'object') ? (obj[lang] ?? obj.en ?? '') : (obj ?? '');
const BASE = 'https://waleed.in';
const ASSET_V = '20261231-collab7'; // bump on css/js change: browsers must not serve stale nav styles
const arrow = lang => lang === 'ar' ? '←' : '→';

const UI = {
  en: {
    dir: 'ltr', langName: 'العربية', skip: 'Skip to content', menu: 'Menu',
    nav: { capabilities: 'Expertise', projects: 'Projects', blog: 'Blog', partner: 'Collaboration & Opportunities', agent: 'Agent', contact: 'Contact' },
    islandCta: 'Introduce an opportunity', simLabel: 'Illustrative simulation',
    footerTitleA: 'Strategic opportunities', footerTitleB: 'are considered selectively.',
    footerLine: 'Introductions that overlap with these areas of expertise receive a personal review and a clear view on fit.',
    footerEmail: 'w@waleed.in', partnerCta: 'Introduce an opportunity',
    home: 'Home', soon: 'handle to be added',
    nowKicker: 'Now', nowTitle: 'Current work.',
    faqKicker: 'Questions', faqTitle: 'Frequently asked questions.',
    readMore: 'Read article', allArticles: 'View all articles',
    answerK: 'The short answer', share: 'Share',
    explore: 'Explore this area', proofK: 'Running now',
    otherEngines: 'Other areas of expertise', doorCtaK: 'Collaboration & Opportunities'
  },
  ar: {
    dir: 'rtl', langName: 'English', skip: 'تخطَّ إلى المحتوى', menu: 'القائمة',
    nav: { capabilities: 'مجالات الخبرة', projects: 'المشاريع', blog: 'المدونة', partner: 'التعاون والفرص', agent: 'الوكيل', contact: 'تواصل' },
    islandCta: 'التعريف بفرصة', simLabel: 'محاكاة توضيحية',
    footerTitleA: 'فرص استراتيجية', footerTitleB: 'تدرس بانتقائية.',
    footerLine: 'التعريفات المتقاطعة مع مجالات الخبرة هذه تتلقى مراجعة شخصية ورأيا واضحا في مدى الملاءمة.',
    footerEmail: 'w@waleed.in', partnerCta: 'التعريف بفرصة',
    home: 'الرئيسية', soon: 'الحساب يُضاف قريبًا',
    nowKicker: 'الآن', nowTitle: 'الأعمال الحالية.',
    faqKicker: 'أسئلة', faqTitle: 'الأسئلة الشائعة.',
    readMore: 'اقرأ المقال', allArticles: 'عرض كل المقالات',
    answerK: 'الإجابة المختصرة', share: 'شارك',
    explore: 'استعرض المجال', proofK: 'يعمل الآن',
    otherEngines: 'مجالات خبرة أخرى', doorCtaK: 'التعاون والفرص'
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
function groupedDoorBtns(lang, activeId) {
  return C.doorGroups.map(g => `<p class="path-group">${esc(L(g.name, lang))}</p>` +
    C.doors.filter(d => d.group === g.id).map(d =>
      `<button class="path-btn" type="button" role="tab" aria-selected="${d.id === activeId}" data-door="${d.id}">${esc(L(d.name, lang))} <span class="arr" aria-hidden="true">→</span></button>`).join('')).join('');
}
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

function layout({ lang, path, title, description, settings, body, schema = [], ogType = 'website', ogImage = '', robots = '', canonical = '' }) {
  const s = normSettings(settings);
  const seo = s.seo || {};
  const pageOv = (seo.pages && (seo.pages[path] || seo.pages[path.replace(/^\/(en|ar)\//, '/')])) || {};
  title = pageOv['title' + (lang === 'ar' ? 'Ar' : 'En')] || pageOv.title || title;
  description = pageOv['description' + (lang === 'ar' ? 'Ar' : 'En')] || pageOv.description || description;
  const ogImg = ogImage || pageOv.ogImage || (lang === 'ar' ? seo.ogImageAr : seo.ogImageEn) || ('/img/og-' + lang + '.jpg');
  const ogImgAbs = /^https?:\/\//.test(ogImg) || ogImg.startsWith('data:') ? ogImg : BASE + ogImg;
  const robotsMeta = robots || pageOv.robots || seo.robotsDefault || 'index,follow';
  const canonicalUrl = canonical || pageOv.canonical || (BASE + path);
  const siteName = (lang === 'ar' ? seo.siteNameAr : seo.siteNameEn) || (lang === 'ar' ? 'وليد الحربي' : 'Waleed Al Harbi');
  const keywords = lang === 'ar' ? seo.keywordsAr : seo.keywordsEn;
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
    email: emailOf(s), url: BASE + '/en/', image: BASE + '/img/portrait.jpg',
    address: { '@type': 'PostalAddress', addressLocality: 'Riyadh', addressCountry: 'SA' },
    knowsAbout: String(seo.knowsAbout || '').split(',').map(x => x.trim()).filter(Boolean),
    knowsLanguage: ['Arabic', 'English'], sameAs
  };
  const website = {
    '@context': 'https://schema.org', '@type': 'WebSite',
    name: siteName, alternateName: lang === 'ar' ? 'Waleed Al Harbi' : 'وليد الحربي', url: BASE + '/', inLanguage: ['en', 'ar'],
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
${keywords ? `<meta name="keywords" content="${esc(keywords)}">` : ''}
<meta name="robots" content="${esc(robotsMeta)}">
<meta name="author" content="${esc(siteName)}">
<link rel="canonical" href="${esc(canonicalUrl)}">
<link rel="alternate" hreflang="en" href="${BASE}${enPath}">
<link rel="alternate" hreflang="ar" href="${BASE}${arPath}">
<link rel="alternate" hreflang="x-default" href="${BASE}${enPath}">
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="${esc(siteName)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${BASE}${path}">
<meta property="og:image" content="${esc(ogImgAbs)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(siteName)}">
<meta property="og:locale" content="${lang === 'ar' ? 'ar_SA' : 'en_US'}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${esc(ogImgAbs)}">
${seo.favicon ? `<link rel="icon" href="${esc(seo.favicon)}">` : `<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" type="image/png" sizes="32x32" href="/img/favicon-32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/img/favicon-16.png">
<link rel="apple-touch-icon" sizes="180x180" href="/img/favicon-180.png">`}
<link rel="manifest" href="/site.webmanifest">
<meta name="theme-color" content="#0A0F1E">
<link rel="stylesheet" href="/css/site.css?v=${ASSET_V}">
<link rel="stylesheet" href="/css/living.css?v=${ASSET_V}">
${schemas.map(x => `<script type="application/ld+json">${JSON.stringify(x).replace(/</g, '\\u003c')}</script>`).join('\n')}
</head>
<body>
<div class="progress" id="progress" aria-hidden="true"></div>
<a class="skip" href="#main">${esc(t.skip)}</a>
<header class="nav" id="nav">
  <a class="brand" href="/${lang}/" aria-label="${esc(t.home)}">${seo.logo ? `<img class="brand-logo" src="${esc(seo.logo)}" alt="${esc(t.home)}" height="34">` : `<span class="brand-text">${esc(t.home)}</span><img class="brand-photo" src="/img/favicon-192.png" alt="" width="44" height="44">`}</a>
  <nav class="links" aria-label="Main">${navLinks}</nav>
  <a class="ar" href="${mirror(path)}" hreflang="${other}" lang="${other}">${esc(t.langName)}</a>
  <a class="btn btn-tint btn-sm magnetic" href="/${lang}/contact/">${esc(t.nav.contact)}</a>
  <button class="menu-btn" id="menuBtn" type="button" aria-expanded="false" aria-controls="mobileMenu" aria-label="${esc(t.menu)}"><span></span><span></span></button>
</header>
<nav class="mobile-menu" id="mobileMenu" aria-label="Main">
  <a href="/${lang}/">${esc(t.home)}<span class="arr" aria-hidden="true">→</span></a>
  ${navItems.map(([p, label]) => `<a href="/${lang}/${p}/">${esc(label)}<span class="arr" aria-hidden="true">→</span></a>`).join('')}
  <a href="/${lang}/contact/">${esc(t.nav.contact)}<span class="arr" aria-hidden="true">→</span></a>
  <a href="${mirror(path)}" hreflang="${other}" lang="${other}">${esc(t.langName)}<span class="arr" aria-hidden="true">→</span></a>
</nav>
${/\/(contact|agent|partner)\//.test(path) ? '' : `<div class="island" id="island">
  <span class="dot" aria-hidden="true"></span>
  <span class="isl-txt">${esc(L(focus.status, lang))}</span>
  <a class="btn btn-tint btn-sm magnetic" href="/${lang}/partner/">${esc(t.islandCta)}</a>
</div>`}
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
      <a href="/${lang}/">${esc(t.home)}</a>
      ${navItems.map(([p, label]) => `<a href="/${lang}/${p}/">${esc(label)}</a>`).join('')}
      <a href="/${lang}/contact/">${esc(t.nav.contact)}</a>
      <a href="${mirror(path)}" hreflang="${other}" lang="${other}">${esc(t.langName)}</a>
    </nav>
    <div class="foot-meta">
      <span>© ${new Date().getFullYear()} ${esc(L(C.profile.name, lang))} | ${esc(L(C.profile.city, lang))}</span>
      <span dir="ltr">24.7136° N · 46.6753° E</span>
      <span><a href="mailto:${esc(emailOf(s))}" dir="ltr">${esc(emailOf(s))}</a></span>
    </div>
  </div>
</footer>
<script src="/js/vendor/gsap.min.js" defer></script>
<script src="/js/vendor/ScrollTrigger.min.js" defer></script>
<script src="/js/vendor/SplitText.min.js" defer></script>
<script src="/js/vendor/lenis.min.js" defer></script>
<script src="/js/site.js?v=${ASSET_V}" defer></script>
<script src="/js/living.js?v=${ASSET_V}" defer></script>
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
    head: 'NX Trust: تحقق', live: 'واجهة حية', aria: 'محاكاة توضيحية لفحوص التحقق',
    checks: [['السجل التجاري: نشط', '166ms'], ['ملكية الآيبان: مطابقة', '84ms'],
      ['هوية العميل KYC', '210ms'], ['منشأة KYB: الملاك معروفون', '192ms'],
      ['مكافحة غسل الأموال والعقوبات وذوو المخاطر', '142ms']],
    foot: 'قرار واحد لمنتجك'
  } : {
    head: 'NX Trust: verify', live: 'API live', aria: 'Illustrative simulation of verification checks',
    checks: [['Commercial registration: active', '166ms'], ['IBAN ownership: match', '84ms'],
      ['KYC identity', '210ms'], ['KYB company: owners known', '192ms'],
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
    head: 'تدفق دفع: سوق', live: 'مباشر', aria: 'محاكاة توضيحية لتقسيم وحجز وتحصيل وضمان وتسوية',
    total: 'SAR 284,000', totalLbl: 'قيمة المعاملة',
    rows: [['البائع', 'SAR 269,800'], ['رسوم المنصة', 'SAR 8,520'], ['التأمين والفحص', 'SAR 5,680']],
    steps: ['تقسيم', 'حجز', 'تحصيل', 'إفراج الضمان'],
    settle: 'تسوية بلوك تشين', settled: 'سُوّيت ومشفّرة'
  } : {
    head: 'Payment flow: marketplace', live: 'Live', aria: 'Illustrative simulation of split, hold, capture, escrow and settlement',
    total: 'SAR 284,000', totalLbl: 'Transaction value',
    rows: [['Seller', 'SAR 269,800'], ['Platform fee', 'SAR 8,520'], ['Insurance & inspection', 'SAR 5,680']],
    steps: ['Split', 'Hold', 'Capture', 'Escrow release'],
    settle: 'Blockchain settlement', settled: 'Settled & encrypted'
  };
  return `<div class="sim ${dark ? 'sim-dark ' : ''}tilt" data-sim="money" role="img" aria-label="${esc(s.aria)}">
    <div class="sim-head"><span>${esc(s.head)}</span><span class="sim-live"><i></i>${esc(s.live)}</span></div>
    <div class="flow-amount"><span class="big" dir="ltr">${s.total}</span><span class="lbl" style="opacity:.82;font-size:11.5px">${esc(s.totalLbl)}</span></div>
    <div class="split-bar" aria-hidden="true"><i style="flex:95;background:#0A0F1E"></i><i style="flex:3;background:#064E3B"></i><i style="flex:2;background:#065F46"></i></div>
    ${s.rows.map(([a, b]) => `<div class="sim-row cyc"><span class="id">${esc(a)}</span><span class="id" dir="ltr">${b}</span></div>`).join('')}
    <div class="steps" data-steps>${s.steps.map((x, i) => `<span class="step${i === 0 ? ' done' : i === 1 ? ' on' : ''}">${esc(x)}</span>`).join('')}</div>
    <p class="mono hash-line"><span>${esc(s.settle)}</span> <span dir="ltr" data-hash>0x7f3a…c21e</span> <b style="color:var(--emerald-deep)">${esc(s.settled)}</b></p>
  </div>`;
}

function simPlatforms(lang, dark) {
  const s = lang === 'ar' ? {
    head: 'إجراء تقليدي يتحول إلى نظام', live: 'يعمل', aria: 'محاكاة توضيحية لأتمتة إجراء منظم من الطلب إلى سجل التدقيق',
    steps: [['الطلب', 'استقبال وتصنيف تلقائي'], ['التحقق', 'هوية ومنشأة ووكيل عند الحاجة'],
      ['الموافقات', 'مسار اعتماد بحسب الصلاحية'], ['الدفع أو حجز المبلغ', 'ضمان حتى اكتمال الخطوة'],
      ['التوقيع والتوثيق', 'عقد وسجل لا يقبل العبث'], ['التنفيذ', 'إسناد ومتابعة حالة لحظية'],
      ['المتابعة', 'تنبيهات واستثناءات تعالج مبكرا'], ['سجل التدقيق', 'كل خطوة موثقة بوقتها وصاحبها']],
    foot: 'إجراء واحد محكوم، لا ملاحقة يدوية', chip: 'مؤتمت'
  } : {
    head: 'A traditional procedure, systematised', live: 'Running', aria: 'Illustrative simulation of automating a regulated procedure from request to audit record',
    steps: [['Request', 'received and classified automatically'], ['Verification', 'person, establishment, agent where needed'],
      ['Approvals', 'an approval path by authority'], ['Payment or amount held', 'escrow until the step completes'],
      ['Signing and documentation', 'contract and tamper-evident record'], ['Execution', 'assignment and live status'],
      ['Follow-up', 'alerts, exceptions handled early'], ['Audit record', 'every step timed and owned']],
    foot: 'One governed procedure, no manual chasing', chip: 'Automated'
  };
  return `<div class="sim ${dark ? 'sim-dark ' : ''}tilt" data-sim="platforms" role="img" aria-label="${esc(s.aria)}">
    <div class="sim-head"><span>${esc(s.head)}</span><span class="sim-live"><i></i>${esc(s.live)}</span></div>
    ${s.steps.map(([a, b], i) => `<div class="check"><span class="tick">${i + 1}</span><span>${esc(a)}<span class="sub"> · ${esc(b)}</span></span></div>`).join('')}
    <div class="sim-foot"><span class="lbl">${esc(s.foot)}</span><span class="chip done">${esc(s.chip)}</span></div>
  </div>`;
}

function simAgentic(lang, dark) {
  const s = lang === 'ar' ? {
    head: 'أتمتة العمليات', live: '4 وكلاء يعملون', aria: 'محاكاة توضيحية للوحة مهام الوكلاء',
    cols: [['في الانتظار', [['صياغة عرض', 'وكيل · مبيعات'], ['مطابقة فواتير', 'وكيل · مالية']]],
      ['قيد التنفيذ', [['الرد على 23 طلبًا', 'وكيل · دعم'], ['نشر مقال وتواصل', 'وكيل · محتوى']]],
      ['اكتمل', [['حجز 6 اجتماعات', '✓ معتمد'], ['تقرير الأسبوع', '✓ أُرسل']]]]
  } : {
    head: 'AI operations automation', live: '4 agents working', aria: 'Illustrative simulation of an agent task board',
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

function simAgentReady(lang, dark) {
  const s = lang === 'ar' ? {
    head: 'طلب وكيل عميل', live: 'فحص KYA', aria: 'محاكاة توضيحية لاستقبال وكيل عميل: طلب، تحقق من الوكيل، نطاق إذن، معاملة، سجل تدقيق',
    steps: [['طلب الوكيل', 'حجز ودفع ضمن حد المالك'], ['التحقق من الوكيل KYA', 'الهوية والمالك والصلاحية موثقة'],
      ['نطاق الإذن', 'مسموح: الحجز والدفع حتى الحد المعتمد'], ['المعاملة', 'اكتملت وفق قواعد المنشأة'],
      ['سجل التدقيق', 'من أذن، وما سمح به، وما تم']],
    foot: 'وكيل موثق، معاملة مسجلة', chip: 'اكتمل'
  } : {
    head: 'Customer agent request', live: 'KYA check', aria: 'Illustrative simulation of receiving a customer agent: request, KYA verification, permission scope, transaction, audit record',
    steps: [['Agent request', 'Book and pay within the owner limit'], ['KYA verification', 'Identity, owner and authority verified'],
      ['Permission scope', 'Allowed: booking and payment to the approved limit'], ['Transaction', 'Completed under establishment rules'],
      ['Audit record', 'Who authorised, what was allowed, what happened']],
    foot: 'Verified agent, recorded transaction', chip: 'Complete'
  };
  return `<div class="sim ${dark ? 'sim-dark ' : ''}tilt" data-sim="agent-ready" role="img" aria-label="${esc(s.aria)}">
    <div class="sim-head"><span>${esc(s.head)}</span><span class="sim-live"><i></i>${esc(s.live)}</span></div>
    ${s.steps.map(([a, b], i) => `<div class="check"><span class="tick">${i + 1}</span><span>${esc(a)}<span class="sub"> · ${esc(b)}</span></span></div>`).join('')}
    <div class="sim-foot"><span class="lbl">${esc(s.foot)}</span><span class="chip done">${esc(s.chip)}</span></div>
  </div>`;
}

const SIMS = { trust: simTrust, money: simMoney, platforms: simPlatforms, agentic: simAgentic, 'agent-ready': simAgentReady };
const simFor = (lang, engine, dark) => (SIMS[engine] || simAgentic)(lang, dark);

function projectSim(lang, p, dark) {
  const rows = {
    nx: lang === 'ar' ? [['أتمتة الإجراءات', 'طلب إلى تنفيذ وسجل تدقيق', 'يعمل'], ['وكلاء ذكاء اصطناعي', 'أدوات MCP بصلاحيات محددة', 'متصل'], ['مصرفية مفتوحة', 'بيانات حساب بإذن العميل', 'موثق'], ['تقسيم المدفوعات', 'Split وحجز وتحصيل وضمان', 'مسوى'], ['التحقق', 'KYC وKYB وKYA', 'قرار واحد'], ['ربط الأنظمة', 'تكامل قطاعي وجهات تنظيمية', 'مترابط']]
      : [['Procedure automation', 'request to execution, audit record', 'Running'], ['AI agents', 'MCP tools, set permissions', 'Connected'], ['Open banking', 'account data with consent', 'Verified'], ['Split payments', 'split, hold, capture, escrow', 'Settled'], ['Verification', 'KYC, KYB and KYA', 'One decision'], ['System integration', 'sector and regulator connectivity', 'Linked']],
    orbit: lang === 'ar' ? [['منتجات وخدمات رقمية', 'كتالوج واشتراكات', 'حي'], ['طلبات ودفع', 'تحصيل وتجديد تلقائي', 'يعمل'], ['حسابات عملاء', 'عزل صارم لكل عميل', 'معزول'], ['محتوى ومدونة', 'نشر وجدولة واعتماد', 'مجدول'], ['وكلاء MCP', 'تنفيذ داخل صلاحيات', 'متصل'], ['إحصائيات', 'رحلة زائر ومصادر طلب', 'مقاس']]
      : [['Digital products & services', 'catalogue and subscriptions', 'Live'], ['Orders & payment', 'collection, auto-renewal', 'Running'], ['Client accounts', 'strict isolation per client', 'Isolated'], ['Content & blog', 'publishing, scheduling, approval', 'Queued'], ['MCP agents', 'acting inside permissions', 'Connected'], ['Analytics', 'visitor journey, demand sources', 'Measured']],
    'business-hub': lang === 'ar' ? [['واجهة المنشأة', 'موقع وحضور يقابل العميل', 'حي'], ['طلبات وحجوزات', 'استقبال وتأكيد ومتابعة', 'تلقائي'], ['مدفوعات', 'روابط دفع وتحصيل', 'يعمل'], ['مدونة وتواصل', 'نشر تلقائي ليل نهار', 'مجدول'], ['ردود ومتابعة', 'وكلاء داخل قواعد المالك', 'نشط'], ['تقارير', 'طلب ومصادر وأداء', 'مقاس']]
      : [['Establishment front', 'website and presence customers meet', 'Live'], ['Requests & bookings', 'intake, confirmation, follow-up', 'Auto'], ['Payments', 'payment links and collection', 'Running'], ['Blog & social', 'publishing day and night', 'Queued'], ['Replies & follow-up', 'agents inside owner rules', 'Active'], ['Reports', 'demand, sources, performance', 'Measured']],
    'nx-trust': lang === 'ar' ? [['KYC وKYB وKYA', 'شخص ومنشأة ووكيل', 'موثق'], ['ملكية الآيبان', 'مطابقة لصاحب الحساب', 'ناجح'], ['تقاطع مكتشف', 'عميل واحد خلف شركتين', 'منبه'], ['آيبان مشترك', 'يستخدم في عدة شركات', 'مراجع'], ['غسل أموال وعقوبات', 'فحص مخاطر وذوي مناصب', 'نظيف'], ['صورة العلاقات', 'قرار يستند إلى الكل', 'واضح']]
      : [['KYC, KYB and KYA', 'person, establishment, agent', 'Verified'], ['IBAN ownership', 'matches account holder', 'Passed'], ['Intersection found', 'one customer behind two companies', 'Flagged'], ['Shared IBAN', 'used across several companies', 'Reviewed'], ['AML & sanctions', 'risk and PEP screening', 'Clear'], ['Relationship picture', 'decision on the whole', 'Clear']],
    'nx-agent-ready': lang === 'ar' ? [['هوية الوكيل', 'موثقة KYA', 'ناجح'], ['نطاق الإذن', 'ضمن حد المالك', 'مسموح'], ['سجل التدقيق', 'مكتمل', 'مسجل']]
      : [['Agent identity', 'KYA verified', 'Passed'], ['Permission scope', 'within owner limit', 'Allowed'], ['Audit record', 'complete', 'Recorded']],
    ibp: lang === 'ar' ? [['وثيقة أسطول', 'مركبات', 'أُصدرت'], ['وثيقة طبي', 'منشأة صغيرة', 'تسعير'], ['وثيقة عقار', 'تجديد', 'جُددت']]
      : [['Fleet policy', 'motor', 'Issued'], ['Medical policy', 'SME', 'Quoting'], ['Property policy', 'renewal', 'Renewed']],
    'nx-lam': lang === 'ar' ? [['أسطول الرياض', '148 مركبة', 'متتبع'], ['مستودع 3', '92% إشغال', 'يمتلئ'], ['سلسلة تبريد', '4.1°م', 'ضمن النطاق']]
      : [['Fleet Riyadh', '148 vehicles', 'Tracked'], ['Warehouse 3', '92% utilised', 'Filling'], ['Cold chain', '4.1°C', 'In range']],
    naqla: lang === 'ar' ? [['الرياض ← جدة', 'مبرد 26 طن', 'مطابقة'], ['الدمام ← الرياض', 'سطحية', 'أُسندت'], ['تبوك ← نيوم', '12 طن', 'مفتوح']]
      : [['Riyadh → Jeddah', '26t reefer', 'Matching'], ['Dammam → Riyadh', 'flatbed', 'Assigned'], ['Tabuk → NEOM', '12t', 'Open']],
    'real-estate-brokerage': lang === 'ar' ? [['إعلان 118', 'متزامن مع الهيئة', 'حي'], ['عقد إيجار', 'موقّع', 'موقّع'], ['معاينة', 'الخميس 16:30', 'محجوزة']]
      : [['Listing 118', 'REGA synced', 'Live'], ['Ejar contract', 'signed', 'Signed'], ['Viewing', 'Thu 16:30', 'Booked']]
  }[p.id] || [];
  return `<div class="sim ${dark ? 'sim-dark ' : ''}tilt" data-sim="project" role="img" aria-label="${esc(UI[lang].simLabel)}: ${esc(L(p.name, lang))}">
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

function sectorsSection(lang) {
  const ar = lang === 'ar';
  const byId = id => C.sectors.find(x => x.id === id);
  const groups = [
    { ids: ['erp', 'on-demand', 'logistics', 'ecommerce'],
      name: ar ? 'الأنظمة والتشغيل' : 'Systems and operations',
      note: ar ? 'حيث تدار المنشأة يوميا: موارد ومخزون وطلبات وتوصيل وتجارة، في أنظمة تتحمل النمو والتدقيق.'
               : 'Where an establishment is run daily: resources, inventory, orders, delivery and commerce, in systems that withstand growth and audit.' },
    { ids: ['fintech', 'blockchain', 'insurtech'],
      name: ar ? 'الثقة والمال' : 'Trust and money',
      note: ar ? 'حيث يتحرك المال وتوزع المخاطر: مدفوعات ومصرفية مفتوحة وتسوية وتغطية، بقواعد امتثال داخل سير العمل.'
               : 'Where money moves and risk is distributed: payments, open banking, settlement and cover, with compliance rules inside the workflow.' },
    { ids: ['proptech', 'healthtech', 'automotive'],
      name: ar ? 'القطاعات المنظمة والخدمات' : 'Regulated sectors and services',
      note: ar ? 'حيث للإجراء جهة تراقبه وطرف ينتظر نتيجته: عقود ومواعيد وتغطية ومعاملات، تنفذ بترتيب محكوم وسجل كامل.'
               : 'Where a procedure has a regulator watching and a party awaiting its outcome: contracts, appointments, cover and transactions, executed in governed order with a complete record.' }
  ];
  return `<section class="alt" id="sectors"><div class="wrap">
    ${sectionHead(ar ? 'العمق القطاعي' : 'Sector depth',
      ar ? 'عشرة قطاعات،\nومنهجية واحدة.' : 'Ten sectors,\none discipline.',
      ar ? 'القطاعات ليست قائمة عروض، بل ميدان طبقت فيه الخبرة. والقاسم المشترك في كل قطاع: إجراء تقليدي أعيد بناؤه نظاما محكوما، من الطلب والتحقق إلى التنفيذ وسجل التدقيق. وتشمل مجالات الخبرة: ' + C.expertiseFields.map(f => f.ar).join('، ') + '.'
         : 'The sectors are not a catalogue of offers. They are where the expertise has been applied, and the common thread in each is a traditional procedure rebuilt as a governed system, from request and verification to execution and audit record. The fields of expertise include: ' + C.expertiseFields.map(f => f.en.toLowerCase()).join(', ') + '.')}
    <div class="capability-themes reveal">
      <h3>${ar ? 'عمق القدرات، بلا اختصار' : 'Capability depth, in full'}</h3>
      <p>${ar ? 'كل قدرة هنا مجال ممارسة فعلي، تظهر في مجالات الخبرة والمشاريع الحية أعلاه، حتى تتضح الصورة كاملة أمام شركة تدرس مهمة قيادية أو شريك يدرس تعاونا.' : 'Every capability here is an area of actual practice, shown in the expertise and live projects above, so the full picture is clear to a company considering a mandate or a partner considering collaboration.'}</p>
      <ul>${C.capabilityThemes.map(x => `<li>${esc(L(x, lang))}</li>`).join('')}</ul>
    </div>
    ${groups.map(g => `
    <div class="sector-group reveal">
      <div class="sector-group-head"><h3>${esc(g.name)}</h3><p>${esc(g.note)}</p></div>
      <div class="sector-grid">${g.ids.map(id => { const x = byId(id); const i = C.sectors.indexOf(x); return `
        <article class="sector-card"><p class="num">${String(i + 1).padStart(2, '0')}</p><h4>${esc(L(x.name, lang))}</h4><p>${esc(L(x.note, lang))}</p></article>`; }).join('')}
      </div>
    </div>`).join('')}
  </div></section>`;
}

/* ---------- Home: the G2 experience, reworked ---------- */
function home(lang, settings, articles) {
  const s = normSettings(settings), t = UI[lang];
  const ar = lang === 'ar';
  const arts = publishedOnly(articles).slice(0, 3);
  const tileClass = ['t-dark', '', 't-accent', '', 't-dark t-wide'];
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
          <div class="top"><span class="idx">0${i + 1} / 0${primary.length}</span><span class="sector">${p.id === 'nx' ? (lang === 'ar' ? 'منصة الخبرة الحية' : 'Live expertise platform') : esc(L(capById(p.engine).name, lang))}</span></div>
          <h3>${p.id === 'nx' ? '<img class="nx-logo" src="/img/nx-logo-white.png" alt="NX Solutions" width="480" height="262">' : esc(L(p.name, lang))}</h3><p>${esc(L(p.body, lang))}</p></div>
          <p class="foot">${esc(L(p.status, lang))}${p.url ? ` · <a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.url.replace('https://', ''))}</a>` : ''}</p>
        </div>
        <div class="v-sim"><div class="sim-wrap" style="margin-top:0">${projectSim(lang, p, i === 0 || i === 2)}</div>${simLabel(lang)}</div>
      </article>`).join('');
  const proofCards = proof.map(p => `
      <article class="proof-card reveal">
        <p class="sector">${esc(L(capById(p.engine).name, lang))} · ${esc(L(p.status, lang))}</p>
        <h3>${esc(L(p.name, lang))}</h3><p>${esc(L(p.body, lang))}</p>
      </article>`).join('');
  const doorBtns = groupedDoorBtns(lang, C.doors[0].id);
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
        <h3>${ar ? 'المدونة في الطريق.' : 'The blog is on its way.'}</h3>
        <p>${ar ? 'كتابة عن التحقق KYC وKYB وKYA، والمدفوعات والمصرفية المفتوحة، والمنصات المنظمة، وأتمتة العمليات، واقتصاد الوكلاء. المقالات الأولى قريبة، ولا نشر لمجرد ملء الصفحة.' : 'Writing on KYC, KYB and KYA verification, payments and open banking, regulated platforms, operations automation and the agentic economy. First pieces are coming soon, with no filler for its own sake.'}</p>
        <div class="topic-pills">${C.capabilities.map(c => `<span>${esc(L(c.name, lang))}</span>`).join('')}</div>
        <div class="hero-cta"><a class="btn btn-tint magnetic" href="/${lang}/blog/">${ar ? 'قراءة المقالات' : 'Read articles'}</a>
        <a class="btn btn-ghost magnetic" href="/${lang}/contact/?intent=media">${ar ? 'طلب إشعار بالنشر' : 'Request publication updates'}</a></div>
      </div>`;
  const term = ar ? [
    '$ وكيل يتصل بـ mcp://waleed.in/mcp/public',
    '→ get_profile() ✓ خبير، الرياض',
    '→ list_capabilities() ✓ ثقة · مدفوعات ومصرفية مفتوحة · منصات منظمة · أتمتة عمليات · اقتصاد الوكلاء KYA',
    '→ check_fit("دخول سوق الخليج") ✓ شراكة مناسبة',
    '→ propose_meeting() … بانتظار موافقة وليد'
  ] : [
    '$ agent connect mcp://waleed.in/mcp/public',
    '→ get_profile() ✓ expert, Riyadh',
    '→ list_capabilities() ✓ trust · payments & open banking · regulated platforms · automation · agentic economy KYA',
    '→ check_fit("Gulf market entry") ✓ partnership fit',
    '→ propose_meeting() … waiting for Waleed to approve'
  ];
  const body = `
<header class="hero" id="hero">
  <div id="globeWrap" aria-hidden="true"><canvas id="globe"></canvas></div>
  <div class="wrap hero-inner" id="heroInner">
    <p class="eyebrow reveal">${esc(L(C.profile.city, lang))} · ${ar ? 'خبرة في القطاعات المنظمة واقتصاد الوكلاء' : 'expertise in regulated sectors and the agentic economy'}</p>
    <p class="hero-name" id="heroName">${ar ? 'وليد الحربي' : 'Waleed Al Harbi'}</p>
    <h1 class="hero-headline" id="heroSub">${ar
      ? 'أحوّل العمليات المعقدة إلى <span class="acc">أنظمة تعمل بنفسها</span>.'
      : 'Turning complex operations into <span class="acc">systems that run themselves</span>.'}</h1>
    <p class="hero-meta reveal">${ar
      ? 'مجالات خبرة تشمل المنصات الرقمية والثقة والمدفوعات والمصرفية المفتوحة وأتمتة العمليات، وتجهيز المنشآت لقبول الوكلاء عملاء في اقتصاد الوكلاء.'
      : 'Areas of expertise spanning digital platforms, trust, payments and open banking and operations automation, and preparing establishments to accept agents as customers in the agentic economy.'}</p>
    <div class="hero-cta reveal">
      <a class="btn btn-tint magnetic" href="/${lang}/partner/">${esc(t.partnerCta)}</a>
      <a class="btn btn-ghost magnetic" href="/${lang}/capabilities/">${ar ? 'استعرض مجالات الخبرة' : 'Explore areas of expertise'}</a>
    </div>
  </div>
  <div class="scroll-cue" aria-hidden="true">${ar ? 'مرّر' : 'Scroll'}</div>
</header>

<section class="statement dark" id="statement">
  <div class="wrap">
    <p class="kicker reveal">${ar ? 'العمل' : 'The work'}</p>
    <p class="big" id="statementText">${ar
      ? 'يتركز العمل حيث القواعد صارمة والتشغيل يجب أن يستمر. منصات تصمد أمام التدقيق، وتعمل فعليا، وتستعد لعملاء يصلون عبر وكلائهم.'
      : 'The work sits where rules are strict and operations must still move. Platforms that withstand scrutiny, run in practice, and stand ready for customers arriving through their agents.'}</p>
  </div>
</section>

<section id="audiences">
  <div class="wrap">
    ${sectionHead(ar ? 'مسارات واضحة' : 'Clear paths',
      ar ? 'ثلاثة زوار،\nوثلاثة أبواب.' : 'Three visitors,\nthree doors.',
      ar ? 'سواء كنت شركة تدرس مهمة قيادية، أو شريكا في عمل، أو جهة تدعو إلى حضور معرفي أو برنامج تدريبي، فالمسار واضح من أول صفحة.'
         : 'Whether you are a company considering a leadership mandate, a business partner, or an organisation inviting a lecture, workshop or training programme, the path is clear from the first page.')}
    <div class="audience-grid">
      <a class="audience-card reveal" href="/${lang}/partner/?intent=leadership">
        <p class="num">01</p><h3>${ar ? 'شركة تدرس مهمة قيادية' : 'A company considering a mandate'}</h3>
        <p>${ar ? 'مجالات الخبرة والقطاعات والمشاريع الحية تعرض عمق القيادة والتشغيل. والمهام القيادية العليا تدرس بانتقائية، بلا إعلان بحث عن عمل.' : 'Expertise, sectors and live projects show the depth of leadership and operations. Senior mandates are considered selectively, with no job-seeking signal.'}</p>
        <span class="tile-link">${ar ? 'باب المهام القيادية' : 'The leadership door'} <span class="arr" aria-hidden="true">→</span></span></a>
      <a class="audience-card reveal" href="/${lang}/partner/?intent=venture">
        <p class="num">02</p><h3>${ar ? 'شريك في عمل أو تعاون' : 'A business partner'}</h3>
        <p>${ar ? 'شراكات استراتيجية ودخول أسواق وتعاون في بناء منتج ومنصة، حيث تتكامل نقاط القوة ويكون الأثر واضحا.' : 'Strategic partnerships, market entry, and product and platform collaboration, where strengths complement and the effect is clear.'}</p>
        <span class="tile-link">${ar ? 'باب الشراكات' : 'The partnership door'} <span class="arr" aria-hidden="true">→</span></span></a>
      <a class="audience-card reveal" href="/${lang}/partner/?intent=media">
        <p class="num">03</p><h3>${ar ? 'جهة تدعو إلى حضور معرفي وتدريب' : 'An organisation inviting knowledge and training'}</h3>
        <p>${ar ? 'محاضرات وورش عمل وبرامج تدريبية للقيادات والمختصين، تستند إلى منصات تعمل اليوم وممارسة قائمة.' : 'Lectures, workshops and training programmes for leadership teams and specialists, grounded in live platforms and current practice.'}</p>
        <span class="tile-link">${ar ? 'باب الحضور المعرفي والتدريب' : 'The knowledge and training door'} <span class="arr" aria-hidden="true">→</span></span></a>
    </div>
  </div>
</section>

<section id="capabilities">
  <div class="wrap">
    ${sectionHead(ar ? 'مجالات الخبرة' : 'Areas of expertise',
      ar ? 'خبرة تعمل\nاليوم.' : 'Expertise,\nin operation.',
      ar ? 'خمسة مجالات خبرة، ولكل مجال نظام يعمل اليوم. توضح المحاكاة طريقة عمله، ويتصدرها مجال الجاهزية لاقتصاد الوكلاء.'
         : 'Five areas of expertise, each with a live system behind it. The simulations show how they run, led by readiness for the agentic economy.')}
    <div class="engines">${engines}</div>
  </div>
</section>

${sectorsSection(lang)}

<section class="ventures" id="projects">
  <div class="wrap">
    ${sectionHead(ar ? 'المشاريع' : 'Projects',
      ar ? 'المشاريع الحية.' : 'Live projects.',
      ar ? 'المشاريع الرئيسية، مع عرض حي لعمل كل منصة.'
         : 'The principal projects, each shown in operation.')}
    <div class="stack" id="stack">${cards}</div>
    <div class="sec-head" style="margin-top:90px;margin-bottom:40px">
      <p class="kicker reveal">${esc(t.proofK)}</p>
      <h2 class="split" style="font-size:clamp(30px,4.2vw,48px)">${ar ? 'أعمال أخرى خلف هذه المنصات' : 'More work behind them'}</h2>
    </div>
    <div class="proof-grid">${proofCards}</div>
    <p style="margin-top:40px"><a class="btn btn-ghost magnetic" href="/${lang}/projects/">${ar ? 'عرض كل المشاريع' : 'View all projects'} <span class="arr" aria-hidden="true">→</span></a></p>
  </div>
</section>

<section id="blog">
  <div class="wrap">
    ${sectionHead(ar ? 'المدونة' : 'Blog',
      ar ? 'مقالات وآراء.' : 'Articles and opinions.',
      ar ? 'خبرة عملية ورأي مباشر في بناء المنصات وتشغيلها.'
         : 'Practical experience and direct views on building and operating platforms.')}
    ${blogSection}
  </div>
</section>

${nowStrip(lang, s)}

<section class="paths" id="partner">
  <div class="wrap">
    ${sectionHead(ar ? 'التعاون والفرص' : 'Collaboration & Opportunities',
      ar ? 'صور التعاون المدروسة.' : 'Forms of considered collaboration.',
      ar ? 'ثلاثة تصنيفات رئيسية تدرس بانتقائية: مهام قيادية عليا، وشراكات وتعاون تجاري، وحضور معرفي وتدريب.'
         : 'Three primary classifications, considered selectively: senior leadership mandates, business partnerships and collaboration, and knowledge presence and training.')}
    <div class="path-grid">
      <div class="path-list" role="tablist" aria-label="${esc(t.nav.partner)}" data-door-list>${doorBtns}</div>
      <div class="door-panels">${doorPanels}</div>
    </div>
  </div>
</section>

<section class="agent dark agent-teaser" id="agent">
  <div class="wrap">
    ${sectionHead(ar ? 'الوكيل' : 'The agent',
      ar ? 'موقع يقرأه\nالوكيل أيضًا.' : 'A site agents\ncan read too.',
      ar ? 'تتوفر المعلومات نفسها بصيغ تستطيع أنظمة الذكاء الاصطناعي قراءتها، حتى يصل وكيلك إلى صورة دقيقة عن عملي.'
         : 'The same facts as the pages, in formats AI systems read. If your agent researches me, it gets the picture right the first time.')}
    <div class="term reveal" aria-label="${esc(t.simLabel)}">
      <div id="termLines">${term.map(line => `<div class="term-line">${esc(line)}</div>`).join('')}</div>
      <div class="term-line" style="margin-top:14px"><span class="dim">$</span> MCP <a href="/mcp/public">waleed.in/mcp/public</a></div>
    </div>
    ${simLabel(lang)}
    <div class="hero-cta reveal" style="margin-top:36px">
      <a class="btn magnetic" style="background:var(--emerald-lux);color:#fff;font-weight:700" href="/${lang}/agent/">${ar ? 'اسأل وكيل وليد' : 'Ask Waleed’s agent'}</a>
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
    title: ar ? 'وليد الحربي | خبير في المنصات والثقة واقتصاد الوكلاء'
      : 'Waleed Al Harbi | Expert in platforms, trust and the agentic economy',
    description: L(C.profile.description, lang),
    schema: [faqSchema(lang, C.homeFaq)]
  });
}

/* ---------- Capabilities index + detail ---------- */
function capabilitiesPage(lang, settings) {
  const s = normSettings(settings), t = UI[lang], ar = lang === 'ar';
  const tileClass = ['t-dark', '', 't-accent', '', 't-dark t-wide'];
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
    <h1 class="split">${ar ? 'مجالات الخبرة،\nبالتفصيل.' : 'Areas of expertise,\nin detail.'}</h1>
    <p class="lead reveal">${ar
      ? 'الثقة والامتثال، والمدفوعات والمصرفية المفتوحة، ومنصات القطاعات المنظمة، وأتمتة العمليات بالذكاء الاصطناعي، واقتصاد الوكلاء والجاهزية لهم. خمسة مجالات قد تجتمع في مشروع واحد.'
      : 'Trust and compliance, payments and open banking, regulated-sector platforms, AI operations automation, and the agentic economy. Five areas that often meet in one project.'}</p>
  </div>
</header>
<section class="tight"><div class="wrap"><div class="engines">${tiles}</div></div></section>
${sectorsSection(lang)}
<section class="dark tight"><div class="wrap">
  ${sectionHead(t.doorCtaK, ar ? 'هل تتقاطع الفرصة مع هذه المجالات؟' : 'Does the opportunity overlap with these areas?',
    ar ? 'التعريف بها باختصار يتلقى رأيا واضحا في الملاءمة.' : 'A brief introduction receives a clear view on fit.')}
  <a class="btn magnetic" style="background:var(--emerald-lux);color:#fff;font-weight:700" href="/${lang}/partner/">${esc(t.partnerCta)}</a>
</div></section>`;
  return layout({
    lang, path: `/${lang}/capabilities/`, settings: s, body,
    title: ar ? 'مجالات الخبرة | وليد الحربي' : 'Areas of Expertise | Waleed Al Harbi',
    description: ar
      ? 'مجالات خبرة وليد الحربي: الثقة والامتثال KYC وKYB وKYA، والمدفوعات والمصرفية المفتوحة، ومنصات القطاعات المنظمة، وأتمتة العمليات بالذكاء الاصطناعي، والجاهزية لاقتصاد الوكلاء عبر عشرة قطاعات.'
      : 'Waleed Al Harbi’s areas of expertise: trust and compliance across KYC, KYB and KYA, payments and open banking, regulated-sector platforms, AI operations automation, and agentic-economy readiness across ten sectors.',
    schema: [crumbsSchema(lang, [[t.home, `/${lang}/`], [t.nav.capabilities, `/${lang}/capabilities/`]])]
  });
}

function capabilityPage(lang, settings, cap) {
  const s = normSettings(settings), t = UI[lang], ar = lang === 'ar';
  cap = cap && cap.id ? cap : capById(cap) || C.capabilities[0];
  const proof = projById(cap.proofProject);
  const others = C.capabilities.filter(c => c.id !== cap.id);
  const doorFor = { trust: 'venture', money: 'collaboration', platforms: 'transform', agentic: 'transform', 'agent-ready': 'venture' }[cap.id] || 'collaboration';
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
    ${sectionHead(ar ? 'ماذا يشمل' : 'What it covers', ar ? 'الأجزاء الرئيسية.' : 'The main pieces.')}
    <ul class="point-list">${cap.points.map((p, i) => `<li class="reveal"><span class="n">0${i + 1}</span><span>${esc(L(p, lang))}</span></li>`).join('')}</ul>
    ${cap.evidence ? `<p class="evidence-line reveal"><span>${ar ? 'مجالات خبرة مرتبطة' : 'Related fields of expertise'}</span>${cap.evidence[lang].map(e => `<b>${esc(e)}</b>`).join('')}</p>` : ''}
  </div>
  <div class="reveal">${simWrap(lang, simFor(lang, cap.id, true))}
    ${proof ? `<article class="proof-card" style="margin-top:28px">
      <p class="sector">${esc(t.proofK)} · ${esc(L(proof.status, lang))}</p>
      <h3>${esc(L(proof.name, lang))}</h3><p>${esc(L(proof.body, lang))}</p>
      <p style="margin-top:16px"><a class="tile-link" href="/${lang}/projects/">${ar ? 'عرض المشاريع' : 'View projects'} <span class="arr" aria-hidden="true">→</span></a></p>
    </article>` : ''}
  </div>
</div></div></section>
<section class="alt tight"><div class="wrap">
  ${sectionHead(t.faqKicker, ar ? 'أسئلة عن هذا العمل' : 'Questions about this work')}
  ${faqBlock(lang, cap.faq)}
</div></section>
<section class="tight"><div class="wrap">
  ${sectionHead(t.otherEngines, ar ? 'بقية عملي.' : 'The rest of my work.')}
  <div class="other-engines">${others.map(o => `
    <a class="other-card reveal" href="/${lang}/capabilities/${o.id}/">
      <h3>${esc(L(o.name, lang))}</h3><p>${esc(L(o.tagline, lang))}</p>
      <span class="tile-link">${esc(t.explore)} <span class="arr" aria-hidden="true">→</span></span>
    </a>`).join('')}</div>
</div><section class="dark tight"><div class="wrap">
  ${sectionHead(t.doorCtaK, L(door.headline, lang), L(door.body, lang))}
  <div class="hero-cta reveal" style="margin-top:0">
    <a class="btn magnetic" style="background:var(--emerald-lux);color:#fff;font-weight:700" href="/${lang}/contact/?intent=${door.id}">${esc(L(door.cta, lang))}</a>
    <a class="btn btn-ghost magnetic" style="color:#F6F4EF;box-shadow:inset 0 0 0 1.5px rgba(246,244,239,.45)" href="/${lang}/partner/">${ar ? 'التعاون والفرص' : 'Collaboration & Opportunities'}</a>
  </div>
</div></section>
</section>`;
  return layout({
    lang, path: `/${lang}/capabilities/${cap.id}/`, settings: s, body,
    title: `${L(cap.name, lang)} | ${L(C.profile.name, lang)}`,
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
          <div class="top"><span class="idx">0${i + 1} / 0${C.projects.length}</span><span class="sector">${p.id === 'nx' ? (lang === 'ar' ? 'منصة الخبرة الحية' : 'Live expertise platform') : esc(L(capById(p.engine).name, lang))}</span></div>
          <h3>${p.id === 'nx' ? '<img class="nx-logo" src="/img/nx-logo-white.png" alt="NX Solutions" width="480" height="262">' : esc(L(p.name, lang))}</h3><p>${esc(L(p.body, lang))}</p></div>
          <p class="foot">${esc(L(p.status, lang))}${p.url ? ` · <a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.url.replace('https://', ''))}</a>` : ''} · <a href="/${lang}/capabilities/${p.engine}/">${esc(L(capById(p.engine).name, lang))}</a></p>
        </div>
        <div class="v-sim"><div class="sim-wrap" style="margin-top:0">${projectSim(lang, p, i % stackClass.length === 0 || i % stackClass.length === 2)}</div>${simLabel(lang)}</div>
      </article>`).join('');
  const body = `
<header class="page-hero">
  <div class="wrap">
    ${breadcrumb(lang, [[t.home, `/${lang}/`], [t.nav.projects, `/${lang}/projects/`]])}
    <p class="eyebrow reveal">${esc(t.nav.projects)}</p>
    <h1 class="split">${ar ? 'المشاريع\nالحية.' : 'Live\nprojects.'}</h1>
    <p class="lead reveal">${ar
      ? 'NX وOrbit وBusiness Hub وNX Trust وNX Agent-Ready تعمل اليوم، إلى جانب منصات في التأمين واللوجستك والعقار. كل بطاقة توضح النظام وهو يعمل.'
      : 'NX, Orbit, Business Hub, NX Trust and NX Agent-Ready are live today, alongside platforms in insurance, logistics and property. Each card shows the system at work.'}</p>
  </div>
</header>
<section class="ventures tight"><div class="wrap"><div class="stack" id="stack">${cards}</div></div></section>
${nowStrip(lang, s)}
<section class="tight"><div class="wrap">
  ${sectionHead(t.doorCtaK, ar ? 'مشروع يتقاطع مع هذا العمل؟' : 'A venture that overlaps with this work?',
    ar ? 'التعريف به باختصار يتلقى مراجعة شخصية قبل أي محادثة.' : 'A brief introduction receives a personal review before any conversation.')}
  <a class="btn btn-tint magnetic" href="/${lang}/partner/">${esc(t.partnerCta)}</a>
</div></section>`;
  return layout({
    lang, path: `/${lang}/projects/`, settings: s, body,
    title: ar ? 'المشاريع | وليد الحربي' : 'Projects | Waleed Al Harbi',
    description: ar
      ? 'مشاريع وليد الحربي الحية: NX وOrbit وBusiness Hub وNX Trust وNX Agent-Ready، ومنصات في التأمين واللوجستك والعقار.'
      : 'Waleed Al Harbi’s live projects: NX, Orbit, Business Hub, NX Trust and NX Agent-Ready, plus platforms in insurance, logistics and property.',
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
    ? `<div class="filter-chips" role="group" aria-label="${ar ? 'تصفية حسب الموضوع' : 'Filter by topic'}">${chips}</div>
       <div class="article-grid" id="articleGrid">${arts.map(a => articleCard(lang, a)).join('')}</div>
       <p class="form-status" id="filterEmpty" role="status">${ar ? 'لا مقالات هنا بعد. جرب موضوعا آخر.' : 'Nothing here yet. Try another topic.'}</p>`
    : `<div class="empty-state reveal">
        <h3>${ar ? 'أول مقالات في الطريق.' : 'First pieces are on the way.'}</h3>
        <p>${ar
          ? 'أكتب هنا عن خبرتي ورأيي: بناء أنظمة التحقق، وحركة المدفوعات الآمنة، والدروس المستفادة من المنصات المنظمة، وأتمتة العمليات اليومية بالذكاء الاصطناعي. يُنشر المقال هنا أولًا، ثم يُشارك في منصات التواصل.'
          : 'Here I will write what I think and what I have learned: how verification systems get built, how payments move safely, what regulated platforms teach you, and how agents work in daily operations. Pieces go up here first, then out to social.'}</p>
        <div class="topic-pills">${C.capabilities.map(c => `<span>${esc(L(c.name, lang))}</span>`).join('')}</div>
        <div class="hero-cta">
          <a class="btn btn-tint magnetic" href="/${lang}/contact/?intent=media">${ar ? 'طلب إشعار بالنشر' : 'Request publication updates'}</a>
          <a class="btn btn-ghost magnetic" href="/${lang}/capabilities/">${ar ? 'استعرض مجالات الخبرة' : 'Explore areas of expertise'}</a>
        </div>
      </div>`;
  const body = `
<header class="page-hero">
  <div class="wrap">
    ${breadcrumb(lang, [[t.home, `/${lang}/`], [t.nav.blog, `/${lang}/blog/`]])}
    <p class="eyebrow reveal">${esc(t.nav.blog)}</p>
    <h1 class="split">${ar ? 'مقالات\nوآراء.' : 'Articles\nand opinions.'}</h1>
    <p class="lead reveal">${ar
      ? 'مقالات عن التحقق KYC وKYB وKYA والمدفوعات والمصرفية المفتوحة والمنصات المنظمة وأتمتة العمليات واقتصاد الوكلاء، مرتبة حسب الموضوع.'
      : 'KYC, KYB and KYA verification, payments and open banking, regulated platforms, operations automation and the agentic economy, sorted by topic.'}</p>
  </div>
</header>
<section class="tight"><div class="wrap">${listing}</div></section>`;
  return layout({
    lang, path: `/${lang}/blog/`, settings: s, body,
    title: ar ? 'المدونة | وليد الحربي' : 'Blog | Waleed Al Harbi',
    description: ar
      ? 'مدونة وليد الحربي عن التحقق KYC وKYB وKYA والمدفوعات والمصرفية المفتوحة ومنصات القطاعات المنظمة وأتمتة العمليات واقتصاد الوكلاء.'
      : 'Waleed Al Harbi’s blog on KYC, KYB and KYA verification, payments and open banking, regulated-sector platforms, operations automation and the agentic economy.',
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
  ${sectionHead(t.faqKicker, ar ? 'أسئلة عن المقال' : 'Questions on this piece')}
  ${faqBlock(lang, faq.map(f => ({ q: { en: f.q, ar: f.q }, a: { en: f.a, ar: f.a } })))}
</div></section>` : ''}
<section class="dark tight"><div class="wrap">
  ${sectionHead(t.doorCtaK, ar ? 'مشروع مشابه يتقاطع مع هذا العمل؟' : 'A similar venture that overlaps with this work?',
    ar ? 'عرّفني به باختصار، وأرد برأي واضح في الملاءمة.' : 'Introduce it briefly, and I will reply with a clear view on fit.')}
  <div class="hero-cta reveal" style="margin-top:0">
    <a class="btn magnetic" style="background:var(--emerald-lux);color:#fff;font-weight:700" href="/${lang}/partner/">${esc(t.partnerCta)}</a>
    ${cap ? `<a class="btn btn-ghost magnetic" style="color:#F6F4EF;box-shadow:inset 0 0 0 1.5px rgba(246,244,239,.45)" href="/${lang}/capabilities/${cap.id}/">${esc(L(cap.name, lang))}</a>` : ''}
  </div>
</div></section>`;
  const schema = [
    crumbsSchema(lang, [[t.home, `/${lang}/`], [t.nav.blog, `/${lang}/blog/`], [a.title || '', path]]),
    {
      '@context': 'https://schema.org', '@type': 'Article',
      headline: a.title || '', description: a.seoDescription || a.excerpt || a.answerSummary || '',
      inLanguage: lang, mainEntityOfPage: url, image: BASE + '/img/og-' + lang + '.jpg',
      datePublished: a.publishedAt || undefined,
      author: { '@type': 'Person', name: 'Waleed Al Harbi', url: BASE + '/en/' },
      publisher: { '@type': 'Person', name: 'Waleed Al Harbi' },
      articleSection: cap ? L(cap.name, 'en') : (a.category || undefined)
    }
  ];
  if (faq.length) schema.push(faqSchema(lang, faq.map(f => ({ q: { en: f.q, ar: f.q }, a: { en: f.a, ar: f.a } }))));
  return layout({
    lang, path, settings: s, body, ogType: 'article',
    title: a.seoTitle || `${a.title || ''} | ${L(C.profile.name, lang)}`,
    description: a.seoDescription || a.excerpt || a.answerSummary || L(C.profile.description, lang),
    ogImage: a.seoOgImage || '', robots: a.seoRobots || '', canonical: a.seoCanonical || '',
    schema
  });
}

/* ---------- Partner ---------- */
function partnerPage(lang, settings, intent) {
  const s = normSettings(settings), t = UI[lang], ar = lang === 'ar';
  const active = C.doors.some(d => d.id === intent) ? intent : C.doors[0].id;
  const focus = focusOf(s);
  const doorBtns = groupedDoorBtns(lang, active);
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
    <h1 class="split">${ar ? 'فرص استراتيجية\nتدرس بانتقائية.' : 'Strategic opportunities,\nconsidered selectively.'}</h1>
    <p class="lead reveal">${ar
      ? 'تدرس فرص محدودة العدد في كل مرة، ويختار منها ما يتقاطع فعلا مع مجالات الخبرة. وفي الأسفل يمكن تقييم الملاءمة قبل التعريف بالفرصة.'
      : 'A small number of opportunities are considered at a time, and only those that genuinely overlap with these areas of expertise. Fit can be assessed below before an introduction.'}</p>
  </div>
</header>
<section class="paths tight"><div class="wrap">
  <div class="path-grid">
    <div class="path-list" role="tablist" aria-label="${esc(t.nav.partner)}" data-door-list>${doorBtns}</div>
    <div class="door-panels">${doorPanels}</div>
  </div>

  <div class="fit-box reveal" id="fitBox" data-lang="${lang}"
       data-checking="${ar ? 'أفحص…' : 'Checking…'}"
       data-error="${ar ? 'لم يعمل الفحص الآن. جرب مرة أخرى، أو تواصل معي مباشرة.' : 'The check did not run just now. Try again, or write to me directly.'}"
       data-matches="${ar ? 'الأقرب لفرصتك' : 'Closest matches'}"
       data-profile="${ar ? 'ملخص لفرصتك' : 'Summary for your opportunity'}"
       data-questions="${ar ? 'أسئلة مفتوحة تستحق الإجابة' : 'Open questions worth answering'}"
       data-cta="${ar ? 'التعريف بالفرصة' : 'Introduce the opportunity'}">
    <h3>${ar ? 'قيّم الملاءمة أولًا' : 'Assess the fit first'}</h3>
    <p>${ar
      ? 'يلصق وصف الفرصة أو المشروع، فيقارنه النظام مع مجالات الخبرة والمشاريع الحية ويعرض ملخصا سريعا قبل التعريف بها.'
      : 'Paste the opportunity description. It is checked against the areas of expertise and live projects, with a short summary before any introduction.'}</p>
    <form id="fitForm">
      <div class="field">
        <label for="fitText">${ar ? 'وصف الفرصة' : 'Opportunity description'}</label>
        <textarea id="fitText" name="text" required minlength="20"
          placeholder="${ar ? 'مثال: منشأة تستعد لقبول وكلاء العملاء وتحتاج تحقق KYA ونطاق إذن وسجل تدقيق…' : 'Example: An establishment preparing to accept customer agents, needing KYA verification, permission scope and audit records…'}"></textarea>
        <p class="hint">${ar ? 'كلما زادت التفاصيل، صارت النتيجة أدق. النص لا يحفظ هنا.' : 'More detail gives a sharper result. Nothing you paste is stored.'}</p>
      </div>
      <p style="margin-top:24px"><button class="btn btn-tint magnetic" type="submit" id="fitBtn">${ar ? 'تقييم الملاءمة' : 'Assess fit'}</button></p>
    </form>
    <div class="form-status" id="fitStatus" role="status" aria-live="polite"></div>
    <div class="fit-result" id="fitResult" aria-live="polite"></div>
  </div>
</div></section>
<section class="tight"><div class="wrap">
  ${sectionHead(ar ? 'الملاءمة' : 'Fit', ar ? 'ما الذي يجعل الفرصة جديرة بالدراسة.' : 'What makes an opportunity worth considering.',
    ar ? 'أقوى الفرص تجمع سوقا أو ترخيصا أو عملاء حقيقيين، وتحديا في التشغيل أو الامتثال أو المدفوعات والمصرفية المفتوحة أو جاهزية الوكلاء يحتاج نظاما، وطرفا جادا في البناء على المدى الطويل.'
       : 'The strongest opportunities bring a market, a licence or real customers; an operations, compliance, money-movement or agent-readiness challenge that needs a system; and a counterpart serious about building for the long term.')}
  <div class="bento" style="grid-template-columns:repeat(3,1fr)">
    <article class="tile reveal"><div><p class="num">01</p><h3>${ar ? 'التعريف' : 'Introduction'}</h3><p>${ar ? 'تعرف الفرصة باختصار مع سياقها. لا حاجة إلى عرض مطول، فالوضوح أهم.' : 'The opportunity is introduced briefly, with context. No long deck is needed. Clarity matters more.'}</p></div></article>
    <article class="tile reveal"><div><p class="num">02</p><h3>${ar ? 'المراجعة' : 'Review'}</h3><p>${ar ? 'تراجع شخصيا مقابل مجالات الخبرة والمشاريع الحالية، مع تقييم الملاءمة والتوقيت.' : 'It is reviewed personally against the areas of expertise and current ventures, with fit and timing assessed.'}</p></div></article>
    <article class="tile reveal"><div><p class="num">03</p><h3>${ar ? 'المحادثة' : 'Conversation'}</h3><p>${ar ? 'إذا كانت الملاءمة واضحة، تنتقل إلى محادثة مباشرة بخطوات تالية محددة. وإذا لم تكن، يصل رأي صريح بدل الصمت.' : 'If the fit is clear, it moves to a direct conversation with defined next steps. If it is not, a straight answer arrives rather than silence.'}</p></div></article>
  </div>
</div></section>
<section class="dark tight"><div class="wrap">
  ${sectionHead(t.doorCtaK, ar ? 'فرص استراتيجية تدرس بانتقائية.' : 'Strategic opportunities, considered selectively.',
    ar ? 'التعريف بالفرصة باختصار يتلقى مراجعة شخصية ورأيا واضحا في الملاءمة والخطوة التالية إن وجدت.' : 'A brief introduction receives a personal review and a clear view on fit, and on next steps if there are any.')}
  <a class="btn magnetic" style="background:var(--emerald-lux);color:#fff;font-weight:700" href="/${lang}/contact/">${esc(t.islandCta)}</a>
</div></section>`;
  return layout({
    lang, path: `/${lang}/partner/`, settings: s, body,
    title: ar ? 'التعاون والفرص | وليد الحربي' : 'Collaboration and Opportunities | Waleed Al Harbi',
    description: ar
      ? 'التعاون والفرص التي يدرسها وليد الحربي بانتقائية ضمن ثلاثة تصنيفات: مهام قيادية عليا، وشراكات وتعاون تجاري، وحضور معرفي وتدريب يشمل محاضرات وورش عمل وبرامج تدريبية. يشمل تقييم ملاءمة.'
      : 'Collaboration and opportunities Waleed Al Harbi considers selectively across three classifications: senior leadership mandates, business partnerships and collaboration, and knowledge presence and training, including lectures, workshops and training programmes. Includes a fit assessment.',
    schema: [crumbsSchema(lang, [[t.home, `/${lang}/`], [t.nav.partner, `/${lang}/partner/`]])]
  });
}

/* ---------- Agent ---------- */
function agentPage(lang, settings) {
  const s = normSettings(settings), t = UI[lang], ar = lang === 'ar';
  const suggestions = ar
    ? ['ما مجالات خبرة وليد؟', 'ما التحقق من الوكيل KYA؟', 'كيف تستعد المنشأة لقبول الوكلاء عملاء؟', 'ما الفرص التي يدرسها؟']
    : ['What are Waleed’s areas of expertise?', 'What is KYA verification?', 'How does an establishment accept agents as customers?', 'Which opportunities does he consider?'];
  const body = `
<header class="page-hero dark-hero">
  <div class="wrap">
    ${breadcrumb(lang, [[t.home, `/${lang}/`], [t.nav.agent, `/${lang}/agent/`]])}
    <p class="eyebrow reveal">${esc(t.nav.agent)}</p>
    <h1 class="split">${ar ? 'اسأل وكيل وليد.' : 'Ask Waleed’s agent.'}</h1>
    <p class="lead reveal">${ar
      ? 'يجيب استنادًا إلى معلومات هذا الموقع عن مجالات الخبرة والمشاريع الحالية والفرص التي يدرسها وليد. القرارات النهائية عند وليد.'
      : 'It answers from the facts on these pages: areas of expertise, live projects and the opportunities he considers. Binding decisions remain with Waleed.'}</p>
  </div>
</header>
<section class="agent dark tight"><div class="wrap">
  <div class="chat-entry reveal">
    <p class="chat-label"><i aria-hidden="true"></i>${ar ? 'معاينة الوكيل' : 'Agent preview'}</p>
    <p class="chat-note">${ar
      ? 'هذه نسخة تجريبية. تعتمد الإجابات على معلومات الموقع، والقرارات النهائية عند وليد.'
      : 'This is a preview. Answers come from the site facts, and any binding decision is Waleed’s.'}</p>
    <button class="btn chat-open-btn magnetic" type="button" id="openChatBtn" aria-haspopup="dialog" aria-controls="chatShell">${ar ? 'فتح المحادثة' : 'Open chat'}</button>
  </div>
  <div class="chat-overlay" id="chatShell" role="dialog" aria-modal="true" aria-label="${ar ? 'محادثة وكيل وليد' : 'Chat with Waleed’s agent'}" hidden
       data-lang="${lang}"
       data-thinking="${ar ? 'يفكر' : 'Thinking'}"
       data-error="${ar ? 'لم أصل إلى الوكيل الآن. حاول مرة أخرى، أو اذهب إلى صفحة التواصل.' : 'Could not reach the agent just now. Try again, or head to the contact page.'}"
       data-handoff="${ar ? 'التواصل مع وليد مباشرة' : 'Contact Waleed directly'}">
    <div class="chat-window">
      <header class="chat-head">
        <div class="chat-head-id">
          <span class="chat-avatar" aria-hidden="true">${ar ? 'و' : 'W'}</span>
          <div><p class="chat-title">${ar ? 'وكيل وليد' : 'Waleed’s agent'}</p>
          <p class="chat-status"><i aria-hidden="true"></i>${ar ? 'نسخة تجريبية · يعتمد على معلومات الموقع' : 'Preview · based on information on this site'}</p></div>
        </div>
        <button class="chat-close" type="button" id="closeChatBtn" aria-label="${ar ? 'إغلاق المحادثة' : 'Close chat'}"><span aria-hidden="true">×</span></button>
      </header>
      <div class="chat-log" id="chatLog" aria-live="polite">
        <div class="msg agent-msg">${ar
          ? 'مرحبًا، أنا وكيل وليد. اسألني عن مجالات خبرته ومشاريعه الحية والفرص التي يدرسها.'
          : 'Hello, I am Waleed’s agent. Ask me about his areas of expertise, live projects and the opportunities he considers.'}</div>
      </div>
      <div class="chat-foot">
        <div class="handoff-row" id="handoffRow">
          <a class="btn magnetic" id="handoffBtn" href="/${lang}/contact/">${ar ? 'التواصل مع وليد مباشرة' : 'Contact Waleed directly'}</a>
        </div>
        <p class="chat-disclaimer">${ar ? 'الإجابات للمعلومات فقط، والقرارات النهائية عند وليد.' : 'Answers are informational. Final decisions are Waleed’s.'}</p>
        <div class="suggest-row" id="suggestRow" aria-label="${ar ? 'أسئلة مقترحة' : 'Suggested questions'}">
          ${suggestions.map(q => `<button class="suggest-chip" type="button" data-suggest="${esc(q)}">${esc(q)}</button>`).join('')}
        </div>
        <form class="chat-form" id="agentForm">
          <input id="agentInput" type="text" autocomplete="off" maxlength="600" enterkeyhint="send"
            placeholder="${ar ? 'اكتب سؤالك…' : 'Type your question…'}"
            aria-label="${ar ? 'رسالتك إلى الوكيل' : 'Your message to the agent'}">
          <button class="btn magnetic" type="submit" id="agentBtn">${ar ? 'إرسال' : 'Send'}</button>
        </form>
      </div>
    </div>
  </div>

</div></section>`;
  return layout({
    lang, path: `/${lang}/agent/`, settings: s, body,
    title: ar ? 'الوكيل | وليد الحربي' : 'Agent | Waleed Al Harbi',
    description: ar
      ? 'اسأل وكيل وليد الحربي عن مجالات خبرته ومشاريعه الحالية والفرص التي يدرسها.'
      : 'Ask Waleed Al Harbi’s agent about his areas of expertise, current projects, and the opportunities he considers.',
    schema: [crumbsSchema(lang, [[t.home, `/${lang}/`], [t.nav.agent, `/${lang}/agent/`]])]
  });
}

/* ---------- Contact ---------- */
function contactPage(lang, settings, intent) {
  const s = normSettings(settings), t = UI[lang], ar = lang === 'ar';
  const intents = [...C.doors,
    { id: 'other', name: { en: 'Something else', ar: 'شيء آخر' } }];
  const selected = intents.some(i => i.id === intent) ? intent : 'leadership';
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
    <h1 class="split">${ar ? 'التعريف\nبفرصة.' : 'Introduce an\nopportunity.'}</h1>
    <p class="lead reveal">${ar
      ? 'تكتب نبذة مختصرة عن الفرصة مع اختيار نوعها، حتى تصل مع سياقها وتراجع شخصيا. ويمكن أيضا حفظ بطاقة التواصل في الهاتف بمسح الرمز.'
      : 'Introduce the opportunity briefly and select its type, so it arrives with context and receives a personal review. The contact card saves to your phone with one scan.'}</p>
  </div>
</header>
<section class="tight"><div class="wrap"><div class="contact-grid">
  <div class="qr-stage reveal">
    <a class="qr-card" id="qrCard" href="/waleed-al-harbi.vcf" download
       aria-label="${ar ? 'حمّل بطاقة تواصل وليد الحربي' : 'Download Waleed Al Harbi’s contact card'}">
      <p class="qr-k">${ar ? 'بطاقتي' : 'My card'}</p>
      <h2>${esc(L(C.profile.name, lang))}</h2>
      <p class="qr-pos">${esc(L(C.profile.positioning, lang))}</p>
      <div class="qr-img-wrap"><img src="/contact-qr.svg" alt="${ar ? 'رمز QR لبطاقة تواصل وليد الحربي' : 'QR code for Waleed Al Harbi’s contact card'}" width="300" height="300"></div>
      <div class="qr-save">
        <span><span class="t">${ar ? 'امسح أو اضغط للحفظ' : 'Scan or tap to save'}</span>
        <span class="s" style="display:block">${ar ? 'يحفظ رقمي وبطاقتي في آيفون وأندرويد' : 'Saves my number and card on Apple and Android'}</span></span>
        <span class="go">${ar ? 'حفظ البطاقة' : 'Save card'}</span>
      </div>
    </a>
    <div class="direct-row">${direct}</div>
  </div>

  <div class="contact-form-card reveal" id="contactBox" data-lang="${lang}"
       data-sending="${ar ? 'يرسل…' : 'Sending…'}"
       data-error="${ar ? 'لم يرسل التعريف. يرجى التحقق من الحقول والمحاولة مرة أخرى، أو المراسلة على w@waleed.in.' : 'That did not send. Please check the fields and try again, or email w@waleed.in.'}"
       data-success="${ar ? 'وصل التعريف. رقم المرجع:' : 'Introduction received. Reference:'}">
    <h2>${ar ? 'التعريف بالفرصة' : 'Introduce the opportunity'}</h2>
    <p>${ar
      ? 'يختار نوع الفرصة وتكتب نبذة عما يبنى وعلاقته بمجالات الخبرة. وتراجع شخصيا مع رأي واضح في مدى الملاءمة.'
      : 'Select the type and keep it brief: what is being built, and where it overlaps with these areas of expertise. It receives a personal review and a clear view on fit.'}</p>
    <form id="contactForm" novalidate>
      <div class="field">
        <label for="cfIntent">${ar ? 'نوع الطلب' : 'Request type'}</label>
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
          placeholder="${ar ? 'ما الذي يبنى، وأين يتقاطع مع مجالات الخبرة؟' : 'What is being built, and where does it overlap with these areas of expertise?'}"></textarea></div>
      <div class="hp" aria-hidden="true"><label>Website<input name="website" type="text" tabindex="-1" autocomplete="off"></label></div>
      <p style="margin-top:26px"><button class="btn btn-tint magnetic" type="submit" id="contactBtn">${ar ? 'إرسال التعريف' : 'Send introduction'}</button></p>
    </form>
    <div class="form-status" id="contactStatus" role="status" aria-live="polite"></div>
  </div>
</div></div></section>`;
  return layout({
    lang, path: `/${lang}/contact/`, settings: s, body,
    title: ar ? 'تواصل | وليد الحربي' : 'Contact | Waleed Al Harbi',
    description: ar
      ? 'تواصل مع وليد الحربي: احفظ بطاقته في هاتفك، أو اكتب له هنا، أو راسل w@waleed.in.'
      : 'Contact Waleed Al Harbi: save his card to your phone, write to him here, or email w@waleed.in.',
    schema: [crumbsSchema(lang, [[t.home, `/${lang}/`], [t.nav.contact, `/${lang}/contact/`]])]
  });
}

function notFound(lang, settings) {
  const s = normSettings(settings), t = UI[lang] || UI.en, ar = lang === 'ar';
  const body = `
<header class="page-hero">
  <div class="wrap">
    <p class="notfound-code reveal" aria-hidden="true">404</p>
    <h1 class="split" style="margin-top:10px">${ar ? 'هذه الصفحة غير موجودة.' : 'This page is not here.'}</h1>
    <p class="lead reveal">${ar
      ? 'ربما تغير الرابط. ابدأ من واحدة من هذه.'
      : 'The link may have moved. Start from one of these.'}</p>
    <div class="hero-cta reveal">
      <a class="btn btn-tint magnetic" href="/${lang}/">${esc(t.home)}</a>
      <a class="btn btn-ghost magnetic" href="/${lang}/partner/">${esc(t.nav.partner)}</a>
      <a class="btn btn-ghost magnetic" href="/${lang}/capabilities/">${esc(t.nav.capabilities)}</a>
    </div>
  </div>
</header>`;
  return layout({
    lang, path: `/${lang}/404/`, settings: s, body,
    title: ar ? 'غير موجود | وليد الحربي' : 'Not found | Waleed Al Harbi',
    description: L(C.profile.description, lang)
  });
}

function legalPage(lang, settings, kind) {
  const s = normSettings(settings), ar = lang === 'ar';
  const privacy = kind === 'privacy';
  const title = privacy ? (ar ? 'الخصوصية' : 'Privacy') : (ar ? 'الشروط' : 'Terms');
  const paras = privacy ? (ar ? [
    'هذا الموقع الشخصي لوليد الحربي. ما يُجمع: بيانات نموذج التعريف بالفرصة التي ترسلها بنفسك، وأحداث زيارة مجمعة (المسار واللغة ومصدر الإحالة فقط، بلا عنوان IP).',
    'تُستخدم بيانات التعريف للرد عليك وتقييم الملاءمة فقط، ولا تُباع ولا تُشارك مع طرف ثالث. أسئلة الوكيل تُعالج للإجابة من المعرفة المعتمدة، ولا يُبنى عليها أي التزام.',
    'لطلب حذف بياناتك راسل w@waleed.in وسيُحذف الطلب من قاعدة الموقع.'
  ] : [
    'This is Waleed Al Harbi\'s personal site. What is collected: the opportunity-introduction details you send yourself, and aggregate visit events (path, language and referring host only, no IP address).',
    'Introduction details are used only to reply and assess fit. They are never sold or shared. Agent questions are processed to answer from approved knowledge and create no commitment.',
    'To have your data deleted, email w@waleed.in and the request will be removed from the site database.'
  ]) : (ar ? [
    'يعرض هذا الموقع مجالات خبرة وليد الحربي ومشاريعه الحالية وآراءه. لا يُعد محتوى الموقع أو إجابات الوكيل التزامًا بشراكة أو توظيف أو سعر أو موعد. القرارات النهائية عند وليد بعد مراجعة الفرصة.',
    'المحاكاة المعروضة توضيحية وبياناتها أمثلة. الروابط الخارجية على مسؤولية أصحابها.',
    'أدوات الوكلاء العامة (MCP) للقراءة والتعريف بالفرص بعد تأكيد صريح فقط، وقد تُحدَّث أو تُوقف في أي وقت.'
  ] : [
    'This site presents Waleed Al Harbi\'s areas of expertise, live ventures and thinking. Nothing here, and nothing the agent answers, is a commitment to a partnership, employment, price or availability; commitments are confirmed by Waleed himself after an opportunity is introduced.',
    'Simulations shown are illustrative with example data. External links belong to their owners.',
    'The public agent tools (MCP) are for reading and for introducing opportunities after explicit confirmation only, and may change or stop at any time.'
  ]);
  const body = `<header class="page-hero"><div class="wrap">
    <h1 class="split">${title}</h1>
    ${paras.map(p => `<p class="lead reveal" style="margin-top:22px">${esc(p)}</p>`).join('')}
  </div></header>`;
  return layout({ lang, path: `/${lang}/${kind}/`, settings: s, body,
    title: `${title} | ${ar ? 'وليد الحربي' : 'Waleed Al Harbi'}`,
    description: paras[0] });
}

module.exports = {
  home, capabilitiesPage, capabilityPage, projectsPage, blogPage, articlePage,
  partnerPage, agentPage, contactPage, legalPage, notFound, L, esc
};
