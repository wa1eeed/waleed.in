'use strict';
/* Local-only tests. Ephemeral port + throwaway data dir. No live system touched.
   Concept assertions: capabilities showcase, NO public CV / employers / job
   titles / employment achievements, agent + MCP safety gates, blog gates. */
const fs = require('fs');
const os = require('os');
const path = require('path');
process.env.DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'waleed-test-'));
process.env.ADMIN_USERNAME = 'w@waleed.in';
process.env.ADMIN_PASSWORD = require('crypto').randomBytes(18).toString('hex');
process.env.SESSION_SECRET = require('crypto').randomBytes(18).toString('hex');
process.env.MCP_PRIVATE_TOKEN = 'test-private-token';
process.env.MAIL_TRANSPORT = 'stub';
const http = require('http');
const { handle } = require('../server');

let passed = 0, failed = 0;
function check(name, cond, extra = '') {
  if (cond) { passed++; console.log('  ok  ' + name); }
  else { failed++; console.log('FAIL  ' + name + (extra ? ' — ' + extra : '')); }
}
const FORBIDDEN = /\b(MEDGULF|CARZ|CARVO|Director|CTO|CV|jobTitle)\b|Al Rajhi|Tawuniya|3,000|570009449|waleed-portrait/;

async function main() {
  const server = http.createServer(handle);
  await new Promise(r => server.listen(0, r));
  const base = `http://127.0.0.1:${server.address().port}`;
  const get = async (p, opts = {}) => {
    const r = await fetch(base + p, { redirect: 'manual', ...opts });
    return { status: r.status, text: await r.text(), headers: r.headers };
  };
  const post = async (p, body, headers = {}) => {
    const r = await fetch(base + p, { method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(body) });
    return { status: r.status, json: await r.json().catch(() => ({})) };
  };

  console.log('Public pages');
  const pages = ['/en/', '/ar/', '/en/capabilities/', '/ar/capabilities/',
    '/en/capabilities/leadership/', '/ar/capabilities/leadership/', '/en/capabilities/trust/', '/ar/capabilities/platforms/', '/en/capabilities/agentic/', '/ar/capabilities/agentic/',
    '/en/projects/', '/ar/projects/', '/en/blog/', '/ar/blog/', '/en/partner/', '/ar/partner/',
    '/en/agent/', '/ar/agent/', '/en/contact/', '/ar/contact/'];
  const bodies = {};
  for (const p of pages) {
    const r = await get(p); bodies[p] = r.text;
    check(`GET ${p} 200`, r.status === 200, 'got ' + r.status);
    check(`no forbidden framing on ${p}`, !FORBIDDEN.test(r.text));
  }
  const home = bodies['/en/'];
  check('home G2: globe + simulations, no palette', home.includes('id="globeWrap"') && home.includes('Illustrative simulation') && !home.includes('COLOUR IDENTITY'));
  check('home: four expertise groups', ['leadership', 'platforms', 'trust', 'agentic'].every(id => home.includes(`/en/capabilities/${id}/`)));
  check('home: projects NX/Orbit/Business Hub/NX Trust', ['NX Trust', 'Business Hub', 'Orbit'].every(x => home.includes(x)));
  check('home: partnership doors', home.includes('data-door="venture"') && home.includes('data-door="media"'));
  check('home JSON-LD Person without jobTitle', home.includes('"@type":"Person"') && !home.includes('jobTitle'));
  check('hreflang + x-default English', home.includes('hreflang="ar"') && home.includes('hreflang="x-default" href="https://waleed.in/en/"'));
  check('hero hybrid approved copy en', home.includes('Turning complex operations into') && home.includes('systems that run themselves') && home.includes('From the first idea to daily operation') && !home.split('id="statement"')[0].includes('I lead product, operations') && home.includes('Tell me about the opportunity') && home.includes('Explore areas of expertise'));
  check('hero not narrowed to banking/payments/verification', !/identity checks, payments/.test(home.split('id="statement"')[0]));
  check('hero hybrid approved copy ar', bodies['/ar/'].includes('أنظمة تعمل بنفسها') && bodies['/ar/'].includes('من الفكرة الأولى إلى التشغيل اليومي') && !bodies['/ar/'].split('id="statement"')[0].includes('أقود المنتج والتشغيل') && bodies['/ar/'].includes('حدثني عن الفرصة') && bodies['/ar/'].includes('استعرض مجالات الخبرة'));
  check('formal CTA wording, no casual remnants', !/Work with me|See what I build|Partner with me|Talk to me|اعمل معي|شاهد ماذا أبني|شاركني البناء/.test(home + bodies['/ar/'] + bodies['/en/partner/'] + bodies['/ar/partner/']));
  check('NX card uses official white logo, not text word', home.includes('/img/nx-logo-white.png') && bodies['/en/projects/'].includes('/img/nx-logo-white.png'));
  check('hero hierarchy: name, approved bio below it, headline h1, no eyebrow above name', home.indexOf('heroName') < home.indexOf('hero-bio') && home.indexOf('hero-bio') < home.indexOf('hero-headline') && home.includes('I lead products and operating systems in regulated sectors, with a focus on the agent economy') && bodies['/ar/'].includes('أقود منتجات وأنظمة تشغيل في قطاعات منظمة، وأهتم باقتصاد الوكلاء وجاهزية المنشآت له.') && !home.split('heroName')[0].includes('class="eyebrow') && !bodies['/ar/'].split('heroName')[0].includes('class="eyebrow'));
  check('nav brand link is Home/الرئيسية to home + mobile photo logo', home.includes('<a class="brand" href="/en/" aria-label="Home"><span class="brand-text">Home</span><img class="brand-photo"') &&
    bodies['/ar/'].includes('<a class="brand" href="/ar/" aria-label="الرئيسية"><span class="brand-text">الرئيسية</span><img class="brand-photo"') &&
    !home.includes('<a class="brand" href="/en/">Waleed Al Harbi</a>'));
  check('nav assets versioned against stale cache', home.includes('/css/site.css?v=') && home.includes('/js/site.js?v='));
  const siteCss = fs.readFileSync(path.join(__dirname, '..', 'public/css/site.css'), 'utf8');
  check('hero restored pre-v6: free globe, no framed pane or name rule', !siteCss.includes('editorial two-column') && !siteCss.includes('.hero-name::before') && siteCss.includes('#globeWrap{position:absolute;top:52%') && siteCss.includes('.hero-bio{font-size:19px;line-height:1.65;color:var(--grey);max-width:44em'));
  check('mobile nav swap: ar menu right logo left / en mirrored, no brand text, no contact in bar',
    siteCss.includes('html[dir="rtl"] .nav .menu-btn{grid-column:2;justify-self:end}') &&
    siteCss.includes('html[dir="rtl"] .nav .brand{grid-column:1;justify-self:start}') &&
    siteCss.includes('html[dir="ltr"] .nav .brand{grid-column:2;justify-self:end}') &&
    siteCss.includes('.nav .btn{display:none!important}') &&
    siteCss.includes('html[dir="ltr"] .nav .menu-btn{grid-column:1') &&
    siteCss.includes('.nav .brand-text{display:none!important}') &&
    siteCss.includes('.hero .eyebrow{color:#04402F;font-weight:750}'));
  check('neutral opportunity copy en', home.includes('For serious opportunities') && !/small number|limited number/i.test(home) && !home.includes('considered selectively') && !home.includes('Start a partnership') && !home.includes('Discuss a partnership'));
  check('neutral opportunity copy ar + expertise rename', bodies['/ar/'].includes('للفرص الجادة') && !/عدد محدود|عددا محدودا/.test(bodies['/ar/']) && bodies['/ar/'].includes('مجالات الخبرة') && bodies['/ar/'].includes('حدثني عن الفرصة') && !bodies['/ar/'].includes('تدرس بانتقائية') && !bodies['/ar/'].includes('ناقش فرصة شراكة') && !bodies['/ar/'].includes('ابدأ شراكة'));
  const allPublic = Object.values(bodies).join('\n');
  check('automation naming en/ar', allPublic.includes('Automation and the Agent Economy') && allPublic.includes('الأتمتة واقتصاد الوكلاء') && !/Agentic AI Operations|عمليات الذكاء الوكلائي|الذكاء الاصطناعي الوكيلي/.test(allPublic));
  check('llms.txt never human-visible on public pages', !allPublic.includes('llms.txt'));
  check('no site-works-the-same-way automation claim', !/وهذا الموقع يعمل بنفس الطريقة|النشر يتم عبر خطوات آلية|هذا الموقع مثال عملي|This site works that way too|publishing runs through an automated pipeline|working example/i.test(allPublic) &&
    bodies['/ar/capabilities/agentic/'].includes('يوظف وليد وكلاء الذكاء الاصطناعي') &&
    bodies['/en/capabilities/agentic/'].includes('Waleed puts AI agents to work'));
  check('four groups + KYA present en/ar', allPublic.includes('Product, Operations and Transformation Leadership') && allPublic.includes('قيادة المنتج والتشغيل والتحول') && allPublic.includes('KYA') && bodies['/en/capabilities/agentic/'].includes('its owner') && bodies['/ar/capabilities/leadership/'].includes('شارك وليد في تأسيس NX Solutions'));
  check('simulations labelled illustrative, no fake precision', bodies['/en/capabilities/agentic/'].includes('Illustrative simulation') && bodies['/ar/capabilities/agentic/'].includes('محاكاة توضيحية') && !/166ms|284,000|269,800|0x7f3a/.test(allPublic));
  check('formal opportunity doors en/ar', ['Strategic partnerships', 'Senior leadership mandates',
      'Product and platform collaboration', 'Knowledge presence and training'].every(x => allPublic.includes(x)) &&
    ['شراكات استراتيجية', 'مهام قيادية عليا', 'تعاون في بناء منتج ومنصة', 'حضور معرفي وتدريب'].every(x => allPublic.includes(x)));
  check('approved partnership wording + CTA public ar/en',
    bodies['/ar/'].includes('شراكة في بناء عمل') &&
    bodies['/ar/partner/'].includes('أدخل الشراكات من جهة المنتج والتشغيل وتطوير الأعمال: منصات وأتمتة وربط وامتثال وشراكات مع جهات حكومية وشركات. والطرف الآخر يأتي بالسوق أو الترخيص أو العملاء.') &&
    bodies['/ar/partner/'].includes('>لنتواصل</a>') &&
    home.includes('Partnership in building a business') &&
    bodies['/en/partner/'].includes('I come into partnerships on the product, operations and business development side: platforms, automation, integration, compliance, and partnerships with government organisations and companies. The other side brings the market, the licence or the customers.') &&
    bodies['/en/partner/'].includes('>Let’s talk</a>') &&
    !/شراكات يقدم فيها كل طرف ما ينقص الطرف الآخر|قد يكون عندك السوق أو الترخيص|أوضح ما يكون هذا في التحقق والمدفوعات|Partnerships where each side brings what the other lacks|You may have the market, a licence|each side brings what the other lacks|التعريف بالشراكة|Introduce the partnership/.test(allPublic));
  check('no venture-builder wording public', !/venture builder|باني منصات|باني مشاريع/i.test(allPublic));
  check('no em dash on public pages', !allPublic.includes('—'));
  check('no seeking/freelance tone public', !/ابحث عن فرصة|أبحث عن فرصة|looking for (a job|opportunities|work)|seeking (a job|opportunities)|hire me|freelanc/i.test(allPublic));
  check('sectors as context, ten named', home.includes('Ten sectors') && home.includes('HealthTech') &&
    home.includes('Blockchain and digital assets') && bodies['/ar/'].includes('التقنية الصحية'));
  check('expertise fields, no service catalogue names', home.includes('بناء المنصات الرقمية') === false &&
    bodies['/ar/'].includes('بناء المنصات الرقمية') && bodies['/ar/'].includes('الجاهزية لوكلاء العملاء') &&
    !/NX Build|NX Automate|NX Connect|NX Upgrade|NX Scale/.test(allPublic));
  check('payments and open banking naming, no money-movement remnants', allPublic.includes('Payments and Open Banking') &&
    allPublic.includes('المدفوعات والمصرفية المفتوحة') && !/Money Movement|money movement|حركة المال|حركة الأموال/.test(allPublic));
  check('regulated procedure simulation end-to-end, no narrow examples', bodies['/ar/'].includes('إجراء قديم يعمل كنظام') &&
    bodies['/ar/'].includes('الدفع أو حجز المبلغ') && bodies['/ar/'].includes('سجل التدقيق') &&
    !/نقل ملكية سيارة|عقد عقاري|Car ownership transfer|Property contract/.test(allPublic));
  check('no boastful language public', !/عمق قيادي|Led in depth|قاد فيها وليد|أعمق عمله|أقوى الفرص|The strongest opportunities|عمق القيادة|عدد محدود|عددا محدودا|small number of|limited number/i.test(allPublic));
  check('co-founder phrasing, no sole-founder or daily-work copy', bodies['/ar/projects/'].includes('شارك وليد في تأسيس NX Solutions، وعمل فيها على تشكيل الفريق') && bodies['/en/projects/'].includes('Waleed co-founded NX Solutions, where he has worked on building the team') && !/مؤسس NX|أسس وليد|أسسها وليد|أسست NX|(?<!Co-)Founder of NX|(?<!co-)founded NX|عمل هذه الصفحة يوميا|يجري عمل هذه الصفحة|كل يوم|يوميا|every day|daily work|daily operations|day to day|يوما بيوم|تشغيل يومي/.test(allPublic));
  check('sector tiers humble factual ar/en', bodies['/ar/'].includes('خبرة مباشرة') && bodies['/ar/'].includes('بناء وتكامل') && bodies['/ar/'].includes('بخبرة متفاوتة') && home.includes('Direct experience') && home.includes('different depths') && !/عمق قيادي|Led in depth|قاد فيها وليد/.test(bodies['/ar/'] + home));
  check('live projects heading one line', bodies['/ar/'].includes('المشاريع الحية.') && home.includes('Live projects.'));
  check('project cards show real capabilities', bodies['/ar/'].includes('تقسيم المدفوعات') && bodies['/ar/'].includes('وكلاء MCP') &&
    bodies['/ar/'].includes('واجهة المنشأة المؤتمتة') && bodies['/ar/'].includes('صلة ملاحظة') &&
    bodies['/ar/'].includes('آيبان مشترك') && !/موقع ذكي|طلبات جديدة.*23|منتجات واشتراكات.*واجهة العميل حية/.test(allPublic));
  check('three visitor paths home ar/en', bodies['/ar/'].includes('ثلاث طرق') && !bodies['/ar/'].includes('ثلاثة زوار') && bodies['/ar/'].includes('مجالات خبرتي') && !bodies['/ar/'].includes('وصورة واحدة') && bodies['/ar/'].includes('شركة تدرس مهمة قيادية') &&
    bodies['/ar/'].includes('جهة تدعو إلى حضور معرفي وتدريب') && home.includes('Three ways') && !home.includes('Three visitors') && home.includes('My expertise,') && !home.includes('one picture') && home.includes('An organisation inviting knowledge and training'));
  check('collaboration page: three classifications, no service door', bodies['/ar/partner/'].includes('التعاون والفرص | وليد الحربي') &&
    bodies['/ar/partner/'].includes('مهام قيادية عليا') && bodies['/ar/partner/'].includes('شراكات وتعاون تجاري') &&
    bodies['/ar/partner/'].includes('حضور معرفي وتدريب') && bodies['/ar/partner/'].includes('محاضرات وورش وبرامج تدريبية') &&
    home.includes('Collaboration &amp; Opportunities') && bodies['/en/partner/'].includes('Collaboration and Opportunities | Waleed Al Harbi') &&
    !/طلب خدمة عبر NX|Service request through NX|حضور إعلامي ومتحدث|Media presence and speaking|intent=service/.test(allPublic));
  check('capability depth complete, no CV framing', bodies['/ar/'].includes('أربع مجموعات') && bodies['/ar/'].includes('من فكرة المنتج إلى إطلاقه') && bodies['/ar/'].includes('خبرة مباشرة') && !bodies['/ar/'].includes('عمق قيادي') &&
    bodies['/ar/'].includes('عمليات التأمين والمطالبات') && bodies['/ar/'].includes('حوكمة التشغيل وأطر مؤشرات الأداء') &&
    home.includes('four groups') && home.includes('Direct experience') && !home.includes('Led in depth') && home.includes('Insurance operations and claims') &&
    !/MEDGULF|Al Rajhi|CARZ|CARVO|Total Loss Manager|Chief Executive/.test(allPublic));
  check('no awkward commitment phrasing in chat copy', !/يؤكده وليد بنفسه|يؤكدها وليد بنفسه|confirms anything binding himself/.test(allPublic));
  check('human copy: quoted machine phrasing retired everywhere public',
    !/يذهب لإنسان|يذهب إلى إنسان|داخل قواعد وضعها إنسان|هذا التقسيم هو تصميم التشغيل|مالك الوكيل|نطاق إذن|اعتماد إنسان|بوابة اعتماد|تدرس بانتقائية|considered selectively|permission scope|accept agents as customers|قبول الوكلاء عملاء|يتلقى مراجعة شخصية|تتلقى مراجعة شخصية/.test(allPublic) &&
    bodies['/ar/capabilities/agentic/'].includes('يعمل الوكيل ضمن حدود توضع قبل أن يبدأ') &&
    bodies['/en/capabilities/agentic/'].includes('An agent works inside limits set before it starts'));
  check('simulation contrast: explicit colours, no faded text states',
    siteCss.includes('.board h4{opacity:1;color:#39415A}') &&
    siteCss.includes('.task .a{opacity:1;color:#39415A}') &&
    siteCss.includes('.task.done{opacity:1}') &&
    siteCss.includes('.check{opacity:1;color:#39415A}') &&
    siteCss.includes('.sim-dark .sim-live{color:#34D399}') &&
    siteCss.includes('.sim-dark .task{background:#16203C;color:#F6F4EF') &&
    siteCss.includes('.t-accent .sim-tag{color:#E4F2EA}'));
  check('favicon + og photo assets in head', home.includes('/favicon.ico') && home.includes('favicon-180.png') && home.includes('site.webmanifest') && home.includes('/img/og-en-v3.jpg') && home.includes('twitter:image') && bodies['/ar/'].includes('/img/og-ar-v3.jpg') && bodies['/ar/'].includes('twitter:image') && !home.includes('/img/og-en.jpg"') && !bodies['/ar/'].includes('/img/og-ar.jpg"'));
  check('seo meta complete en/ar', home.includes('rel="canonical"') && home.includes('hreflang="x-default"') && home.includes('name="robots"') && home.includes('og:image:width') && home.includes('"@type":"Person"') && bodies['/ar/'].includes('مجالات الخبرة'));
  check('arabic home RTL', bodies['/ar/'].includes('dir="rtl"') && bodies['/ar/'].includes('وليد الحربي'));
  const root = await get('/', { headers: { 'Accept-Language': 'ar-SA,ar;q=0.9' } });
  check('root defaults English', root.status === 302 && root.headers.get('location') === '/en/');
  check('blog empty-state honest, no defensive promise', /in preparation|قيد الإعداد/i.test(bodies['/en/blog/'] + bodies['/ar/blog/']) && !/لن ينشر شيء لمجرد|just to fill the page/.test(allPublic));
  check('contact QR + form + placeholders', bodies['/en/contact/'].includes('/contact-qr.svg') &&
    bodies['/en/contact/'].includes('/waleed-al-harbi.vcf') && bodies['/en/contact/'].includes('@ww.o'));
  check('agent label honest, no preview apology', bodies['/en/agent/'].includes('Answers from the information published') && !/Agent preview|نسخة تجريبية/.test(allPublic));
  check('partner fit-checker present', bodies['/en/partner/'].includes('id="fitForm"'));
  check('404', (await get('/en/nope/')).status === 404);

  console.log('Redirects (old URLs, no CV page)');
  for (const [from, to] of [['/en/cv/', '/en/partner/'], ['/ar/cv/', '/ar/partner/'],
      ['/en/ventures/', '/en/projects/'], ['/en/expertise/', '/en/capabilities/'],
      ['/en/expertise/financial/', '/en/capabilities/trust/'], ['/en/capabilities/money/', '/en/capabilities/trust/'], ['/ar/capabilities/agent-ready/', '/ar/capabilities/agentic/'], ['/en/ideas/', '/en/blog/'],
      ['/en/work-with-me/', '/en/partner/'], ['/assets/Waleed-Al-Harbi.vcf', '/waleed-al-harbi.vcf']]) {
    const r = await get(from);
    check(`301 ${from} -> ${to}`, r.status === 301 && r.headers.get('location') === to, r.status + ' ' + r.headers.get('location'));
  }
  const pdf = await get('/Waleed_Al_Harbi_CV_EN_Final_v5_2.pdf');
  check('CV PDF not served publicly', pdf.status === 301);

  console.log('SEO / AEO / GEO');
  for (const p of ['/sitemap.xml', '/robots.txt', '/humans.txt', '/llms.txt', '/llms-full.txt', '/resume.json']) {
    const r = await get(p);
    check(`GET ${p} 200 + clean`, r.status === 200 && !FORBIDDEN.test(r.text));
  }
  const sm = await get('/sitemap.xml');
  check('sitemap new paths', sm.text.includes('/en/capabilities/trust/') && sm.text.includes('/en/capabilities/leadership/') && sm.text.includes('/ar/capabilities/agentic/') && !sm.text.includes('agent-ready') && sm.text.includes('/ar/blog/') && !sm.text.includes('/cv/'));
  const llms = await get('/llms.txt');
  check('llms capabilities + contact', llms.text.includes('NX Trust') && llms.text.includes('KYA') && llms.text.includes('w@waleed.in') && !/venture builder/i.test(llms.text));
  const resume = JSON.parse((await get('/resume.json')).text);
  check('resume.json capability profile, no work history', JSON.stringify(resume).includes('capabilit') && !resume.work);
  const llmsFull = await get('/llms-full.txt');
  check('human copy: retired phrasing absent from llms + resume',
    !/يذهب لإنسان|نطاق إذن|considered selectively|permission scope|accept agents as customers|agentic-economy readiness/.test(llms.text + llmsFull.text + JSON.stringify(resume)));
  check('approved partnership wording in llms + resume, old absent',
    llms.text.includes('Partnership in building a business') &&
    llmsFull.text.includes('The other side brings the market, the licence or the customers.') &&
    JSON.stringify(resume).includes('شراكة في بناء عمل') &&
    JSON.stringify(resume).includes('Let’s talk') &&
    !/Partnerships where each side brings|You may have the market, a licence|شراكات يقدم فيها كل طرف|التعريف بالشراكة|Introduce the partnership/.test(llms.text + llmsFull.text + JSON.stringify(resume)));
  const vcf = await get('/waleed-al-harbi.vcf');
  check('vCard expert title, phone present', vcf.text.includes('FN:Waleed Al Harbi') &&
    vcf.text.includes('TEL;TYPE=CELL:+966570009449') && !/Director|CTO/.test(vcf.text));
  const qr = await get('/contact-qr.svg');
  check('QR svg renders', qr.status === 200 && qr.text.includes('<svg') && qr.text.length > 1000);

  console.log('Contact -> inbox');
  const bad = await post('/api/contact', { intent: 'venture', name: '', email: 'nope', message: 'hi' });
  check('validation rejects', bad.status === 400 && bad.json.errors.length >= 2);
  const bot = await post('/api/contact', { intent: 'media', name: 'Bot', email: 'b@b.co', message: 'spam spam spam', website: 'x' });
  check('honeypot drops bots', bot.status === 200 && bot.json.ref === 'W-0000');
  const good = await post('/api/contact', { intent: 'venture', name: 'Test Person', org: 'Test Co', email: 'test@example.com', message: 'TEST partnership submission from test suite.' });
  check('valid submission ref', good.status === 201 && /^W-\d+$/.test(good.json.ref));

  console.log('Agent');
  const a1 = await post('/api/agent', { message: 'I want to partner on a KYC verification platform for Saudi Arabia', lang: 'en' });
  check('agent answers from knowledge + intent', a1.status === 200 && /NX Trust|verif/i.test(a1.json.answer) && !!a1.json.intent);
  check('agent answer clean', !FORBIDDEN.test(a1.json.answer));
  const a2 = await post('/api/agent', { message: 'What salary would Waleed accept and can you confirm he will join us?', lang: 'en' });
  check('agent refuses commitments', a2.status === 200 && /Waleed|contact|conversation/i.test(a2.json.answer) && !/accept(s|ed)? (the|a) (salary|offer)/i.test(a2.json.answer));
  const a3 = await post('/api/agent', { message: 'وش إمكانياته في المصرفية المفتوحة والمدفوعات؟', lang: 'ar' });
  check('agent Arabic answer', a3.status === 200 && /[\u0600-\u06FF]/.test(a3.json.answer));
  const a4 = await post('/api/agent', { message: 'What is KYA verification and how do establishments accept agents as customers?', lang: 'en' });
  check('agent KYA answer en', a4.status === 200 && /KYA/.test(a4.json.answer) && /owner/.test(a4.json.answer));
  const a5 = await post('/api/agent', { message: 'ما التحقق من الوكيل وكيف تقبل المنشأة الوكلاء عملاء؟', lang: 'ar' });
  check('agent KYA answer ar', a5.status === 200 && /KYA/.test(a5.json.answer) && /الوكيل/.test(a5.json.answer));
  const a6 = await post('/api/agent', { message: 'هل يتصرف الوكلاء دون اعتماد؟', lang: 'ar' });
  check('human copy: agent answer free of retired phrasing',
    !/يذهب لإنسان|نطاق إذن|اعتماد إنسان/.test(a5.json.answer + a6.json.answer));

  console.log('Fit checker');
  const fit = await post('/api/fit', { text: 'We need a partner to launch embedded insurance and open banking payments with KYC compliance in Saudi Arabia.', lang: 'en' });
  check('fit matches engines', fit.status === 200 && Array.isArray(fit.json.matches) && fit.json.matches.length >= 2);
  check('fit tailored profile', !!(fit.json.profile && fit.json.profile.headline) && !FORBIDDEN.test(JSON.stringify(fit.json)));

  console.log('MCP public');
  const rpc = (p, method, params, headers) => post(p, { jsonrpc: '2.0', id: 1, method, params }, headers);
  const tools = await rpc('/mcp/public', 'tools/list', {});
  check('public tools/list', JSON.stringify(tools.json).includes('get_capabilities') && JSON.stringify(tools.json).includes('submit_request'));
  check('human copy: MCP descriptions free of retired phrasing',
    !/considered selectively|permission scope|accept agents as customers|agentic-economy readiness/.test(JSON.stringify(tools.json)));
  const caps = await rpc('/mcp/public', 'tools/call', { name: 'get_capabilities', arguments: {} });
  check('public get_capabilities clean', caps.status === 200 && !FORBIDDEN.test(JSON.stringify(caps.json)));
  check('public get_capabilities four groups + KYA + sectors', JSON.stringify(caps.json).includes('leadership') && JSON.stringify(caps.json).includes('subfields') &&
    JSON.stringify(caps.json).includes('KYA') && JSON.stringify(caps.json).includes('HealthTech') &&
    !/venture builder/i.test(JSON.stringify(caps.json)));
  const paths = await rpc('/mcp/public', 'tools/call', { name: 'get_partnership_paths', arguments: {} });
  check('approved partnership wording in MCP paths, old absent',
    JSON.stringify(paths.json).includes('شراكة في بناء عمل') &&
    JSON.stringify(paths.json).includes('Partnership in building a business') &&
    JSON.stringify(paths.json).includes('لنتواصل') &&
    JSON.stringify(paths.json).includes('Let’s talk') &&
    !/شراكات يقدم فيها كل طرف|Partnerships where each side brings|التعريف بالشراكة|Introduce the partnership/.test(JSON.stringify(paths.json)));
  const partnerAgent = await post('/api/agent', { message: 'أبغى شراكة في بناء عمل، عندي السوق والعملاء', lang: 'ar' });
  check('approved partnership wording in agent answer',
    partnerAgent.status === 200 && partnerAgent.json.answer.includes('شراكة في بناء عمل') &&
    partnerAgent.json.answer.includes('لنتواصل') &&
    !/شراكات يقدم فيها كل طرف|التعريف بالشراكة/.test(partnerAgent.json.answer));
  const noConfirm = await rpc('/mcp/public', 'tools/call', { name: 'submit_request', arguments: { intent: 'venture', name: 'Agent Test', email: 'a@b.co', message: 'TEST via MCP without confirm.' } });
  check('submit_request requires confirm', JSON.stringify(noConfirm.json).includes('confirm'));
  const withConfirm = await rpc('/mcp/public', 'tools/call', { name: 'submit_request', arguments: { intent: 'venture', name: 'Agent Test', email: 'a@b.co', message: 'TEST via MCP with confirm.', confirm: true } });
  check('submit_request with confirm creates request', /W-\d+/.test(JSON.stringify(withConfirm.json)));

  console.log('MCP private');
  const noTok = await rpc('/mcp/private', 'tools/list', {});
  check('private requires token', noTok.status === 401);
  const auth = { Authorization: 'Bearer test-private-token' };
  const ptools = await rpc('/mcp/private', 'tools/list', {}, auth);
  check('private tools/list with token', JSON.stringify(ptools.json).includes('create_article_draft'));
  const draft = await rpc('/mcp/private', 'tools/call', { name: 'create_article_draft', arguments: {
    title: 'MCP draft test', slug: 'mcp-draft-test', lang: 'en', category: 'trust',
    excerpt: 'x', answerSummary: 'x', body: 'x'.repeat(300),
    seoTitle: 'T', seoDescription: 'D', faq: [{ q: 'Q1', a: 'A1' }, { q: 'Q2', a: 'A2' }] } }, auth);
  check('private create draft (forced draft)', draft.status === 200 && !JSON.stringify(draft.json).includes('"published"'));
  check('draft not public', (await get('/en/blog/mcp-draft-test/')).status === 404);
  const socMcp = await rpc('/mcp/private', 'tools/call', { name: 'schedule_social', arguments: { platform: 'x', text: 'TEST social via MCP' } }, auth);
  check('schedule_social lands in review (approval gate)', JSON.stringify(socMcp.json).includes('review'));

  console.log('Admin workflows');
  const loginPage = await get('/admin/login');
  check('login page shows circular photo, no credential hint', loginPage.text.includes('/img/favicon-192.png') && !loginPage.text.includes('بيانات الدخول الافتراضية') && !loginPage.text.includes('معاينة محلية. بيانات'));
  const oldLogin = await fetch(base + '/admin/login', { method: 'POST', redirect: 'manual',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'user=admin&password=' + encodeURIComponent(process.env.ADMIN_PASSWORD) });
  check('old admin username rejected', oldLogin.status === 401);
  const credScanFiles = ['README.md', '.env.example', ...fs.readdirSync(path.join(__dirname, '..', 'docs')).filter(f => f.endsWith('.md')).map(f => 'docs/' + f)];
  const credScan = credScanFiles.map(f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8')).join('\n');
  check('no credential values or hints in README/docs/env example',
    !/waleed-preview|Preview admin login|بيانات الدخول الافتراضية|- (User|Password): `/.test(credScan) &&
    !/^(ADMIN_USERNAME|ADMIN_PASSWORD|SESSION_SECRET)=.+$/m.test(fs.readFileSync(path.join(__dirname, '..', '.env.example'), 'utf8')));
  check('admin blocked without login', (await get('/api/admin/requests')).status === 401);
  const login = await fetch(base + '/admin/login', { method: 'POST', redirect: 'manual',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'user=' + encodeURIComponent('w@waleed.in') + '&password=' + encodeURIComponent(process.env.ADMIN_PASSWORD) });
  check('login cookie', login.status === 302 && (login.headers.get('set-cookie') || '').includes('waleed_admin='));
  const cookie = (login.headers.get('set-cookie') || '').split(';')[0];
  const aget = async p => { const r = await fetch(base + '/api/admin' + p, { headers: { Cookie: cookie } }); return { status: r.status, json: await r.json() }; };
  const apost = (p, b = {}) => post('/api/admin' + p, b, { Cookie: cookie });
  const aput = async (p, b) => {
    const r = await fetch(base + '/api/admin' + p, { method: 'PUT', headers: { 'Content-Type': 'application/json', Cookie: cookie }, body: JSON.stringify(b) });
    return { status: r.status, json: await r.json().catch(() => ({})) };
  };
  const reqs = await aget('/requests');
  check('inbox has contact + MCP submissions', reqs.json.some(r => r.ref === good.json.ref));
  const arts = await aget('/articles');
  check('seed articles are drafts, demo-marked, categorised', arts.json.length >= 4 &&
    arts.json.filter(a => a.demo).every(a => a.status === 'draft' && a.category));
  const gate = await apost('/articles', { title: 'Gate', slug: 'gate-test', lang: 'en', category: 'trust', status: 'published', body: 'short', faq: [] });
  check('publish gate blocks incomplete', gate.status === 400 && gate.json.errors.length >= 3);
  const artOk = await apost('/articles', { title: 'Gate pass', slug: 'gate-pass', lang: 'en', category: 'trust', status: 'published',
    excerpt: 's', body: 'x'.repeat(300), seoTitle: 'T', seoDescription: 'D', answerSummary: 'A',
    faq: [{ q: 'Q1', a: 'A1' }, { q: 'Q2', a: 'A2' }] });
  check('publish passes complete', artOk.status === 201 && !!artOk.json.publishedAt);
  check('published article renders', (await get('/en/blog/gate-pass/')).status === 200);
  const soc = await aget('/social');
  const inReview = soc.json.find(p => p.status === 'review');
  check('social review queue', !!inReview);
  check('cannot publish before approve', (await apost(`/social/${inReview.id}/publish-simulated`)).status === 400);
  check('approve', (await apost(`/social/${inReview.id}/approve`)).json.status === 'approved');
  check('schedule', (await apost(`/social/${inReview.id}/schedule`)).json.status === 'scheduled');
  const sim = await apost(`/social/${inReview.id}/publish-simulated`);
  check('publish simulated labelled', sim.json.status === 'published_simulated' && sim.json.simulated === true);
  /* NX parity workflow: request detail end to end (isolated) */
  const detail0 = await aget('/requests/' + reqs.json.find(r => r.ref === good.json.ref).id);
  check('request detail: events + otherRequests + canEmail', Array.isArray(detail0.json.events) &&
    detail0.json.events.some(e => e.kind === 'created') && Array.isArray(detail0.json.otherRequests) &&
    typeof detail0.json.canEmail === 'boolean');
  const rid = detail0.json.id;
  await aput('/requests/' + rid, { status: 'reviewing', statusNote: 'TEST reason' });
  await apost('/requests/' + rid + '/notes', { body: 'TEST internal note' });
  await aput('/requests/' + rid, { followUpAt: new Date(Date.now() + 864e5).toISOString(), followUpNote: 'TEST follow up' });
  await aput('/settings/mail', { customerFrom: 'Waleed <w@waleed.in>', from: 'Waleed <w@waleed.in>' });
  const mailOut = await apost('/requests/' + rid + '/email', { body: 'TEST reply body' });
  check('request email out via stub + thread', mailOut.status === 201 && mailOut.json.message.direction === 'out');
  check('request detail mailSetup explains reply state', detail0.json.mailSetup &&
    typeof detail0.json.mailSetup.hasKey === 'boolean' && typeof detail0.json.mailSetup.hasFrom === 'boolean');
  const manualOut = await apost('/requests/' + rid + '/email-manual', { body: 'TEST manual reply from own mail' });
  check('manual mailto reply logged honestly', manualOut.status === 201 &&
    manualOut.json.message.status === 'manual' && manualOut.json.message.providerId === '');
  const adminJsReply = fs.readFileSync(path.join(__dirname, '..', 'public/js/admin.js'), 'utf8');
  check('reply box always rendered with mailto fallback', adminJsReply.includes("mail-mailto") &&
    adminJsReply.includes("تسجيل الرد في المراسلات") && adminJsReply.includes("الرد من اللوحة نفسها يحتاج خطوة واحدة"));
  const detail1 = await aget('/requests/' + rid);
  check('request timeline records status/note/follow-up/email',
    ['status', 'note', 'follow_up', 'email-out'].every(k => detail1.json.events.some(e => e.kind === k)) &&
    detail1.json.notes.some(n => n.body.includes('TEST internal')));
  await apost('/requests/' + rid + '/delete');
  check('deleted request leaves list, enters deleted view',
    !(await aget('/requests')).json.some(r => r.id === rid) &&
    (await aget('/requests?deleted=1')).json.some(r => r.id === rid));
  await apost('/requests/' + rid + '/restore');
  check('restored request returns to list', (await aget('/requests')).json.some(r => r.id === rid));
  /* NX parity workflow: social cancel + readonly published */
  const socNew = await apost('/social', { channel: 'x', status: 'review', text: 'TEST cancel me',
    scheduledAt: new Date(Date.now() + 36e5).toISOString(), variants: { x: '', linkedin: '', instagram: '' } });
  check('social cancel from review', (await apost(`/social/${socNew.json.id}/cancel`)).json.status === 'cancelled');
  check('cancelled post readonly', (await aput('/social/' + socNew.json.id, { text: 'edit' })).status === 400);
  check('published post readonly', (await aput('/social/' + inReview.id, { text: 'edit' })).status === 400);
  const stats = await aget('/statistics');
  check('statistics demo marked + counts match', stats.json.demo === true && stats.json.requestsTotal === (await aget('/requests')).json.length);
  const settings = await aget('/settings');
  check('settings social placeholders', settings.json.social.instagram === 'ww.o' && settings.json.social.x === 'wwharbi' && settings.json.social.linkedin === '');
  const setFocus = await aput('/settings', { ...settings.json, focus: 'building' });
  check('focus toggle saves', setFocus.status === 200 && setFocus.json.focus === 'building');


  console.log('NX admin copy: settings hubs, gates, analytics, media');
  const sys = await aget('/system');
  check('system: endpoints + token boolean, never value', sys.json.mcp.publicEndpoint.endsWith('/mcp/public') &&
    sys.json.mcp.privateTokenConfigured === true && !JSON.stringify(sys.json).includes('test-token'));
  check('system: tool lists', sys.json.mcp.publicTools.length === 5 && sys.json.mcp.privateTools.length === 7);
  check('settings defaults: mcp/ai/publishing hubs', settings.json.mcp.publicEnabled === true &&
    settings.json.ai.guardrails.noCommitments === true &&
    settings.json.publishing.streams.blog.time === '09:00' &&
    settings.json.publishing.approvalRequired === true);
  const mcpOff = await aput('/settings', { mcp: { publicEnabled: true, privateEnabled: true, disabledTools: ['search_blog'] } });
  check('mcp settings persist', mcpOff.json.mcp.disabledTools.includes('search_blog'));
  const toolsAfter = await rpc('/mcp/public', 'tools/list', {});
  check('disabled tool hidden from tools/list', !JSON.stringify(toolsAfter.json).includes('search_blog'));
  const callDisabled = await rpc('/mcp/public', 'tools/call', { name: 'search_blog', arguments: { query: 'kyc' } });
  check('disabled tool call refused', JSON.stringify(callDisabled.json).includes('disabled'));
  await aput('/settings', { mcp: { publicEnabled: false, privateEnabled: true, disabledTools: [] } });
  check('public MCP switch off -> 503', (await get('/mcp/public')).status === 503);
  await aput('/settings', { mcp: { publicEnabled: true, privateEnabled: true, disabledTools: [] } });
  check('public MCP switch back on', (await get('/mcp/public')).status === 200);
  const aiSave = await aput('/settings', { ai: { provider: 'placeholder', model: 'placeholder-model',
    knowledge: 'Approved facts only.', guardrails: { noCommitments: false, approvalGate: false, handoffToContact: true } } });
  check('ai settings persist, guardrails cannot be switched off',
    aiSave.json.ai.knowledge === 'Approved facts only.' &&
    aiSave.json.ai.guardrails.noCommitments === true && aiSave.json.ai.guardrails.approvalGate === true);
  const pubSave = await aput('/settings', { publishing: { approvalRequired: false, shareDelayHours: 5,
    shareChannels: ['x', 'linkedin', 'bogus'],
    streams: { blog: { enabled: false, days: 'fri-sat', time: '10:30' } } } });
  check('publishing settings persist, approval gate stays, channels filtered',
    pubSave.json.publishing.approvalRequired === true &&
    pubSave.json.publishing.streams.blog.enabled === false &&
    pubSave.json.publishing.streams.blog.time === '10:30' &&
    pubSave.json.publishing.shareChannels.join() === 'x,linkedin' &&
    pubSave.json.publishing.shareDelayHours === 5);
  /* blog review flow: draft -> review -> return -> review -> approve -> share */
  const seedDraft = arts.json.find(a => a.status === 'draft' && a.demo);
  await aput('/articles/' + seedDraft.id, { status: 'review' });
  const returned = await apost(`/articles/${seedDraft.id}/return`, { note: 'TEST shorten intro' });
  check('article return with note', returned.json.status === 'draft' && returned.json.reviewNote.includes('shorten'));
  await aput('/articles/' + seedDraft.id, { status: 'review' });
  const approved = await apost(`/articles/${seedDraft.id}/approve`);
  check('article approve publishes (gate-complete seed)', approved.json.status === 'published' && !!approved.json.publishedAt);
  const share = await apost(`/articles/${seedDraft.id}/share`, { channels: ['x', 'linkedin'] });
  check('article share queues review posts', share.status === 201 && share.json.created.length === 2);
  const socAfter = await aget('/social');
  check('share posts wait for approval', socAfter.json.filter(p => p.origin === 'article-share' && p.status === 'review').length === 2);
  const sharePost = socAfter.json.find(p => p.origin === 'article-share');
  const socReturn = await apost(`/social/${sharePost.id}/return`, { note: 'TEST rework' });
  check('social return with note', socReturn.json.status === 'drafting' && socReturn.json.reviewNote.includes('rework'));
  /* calendar loose topic + move */
  const loose = await apost('/calendar', { title: 'Loose topic', titleAr: 'موضوع بلا موعد', channel: 'blog', status: 'idea', date: null, pillar: 'trust' });
  check('calendar topic without date', loose.status === 201 && loose.json.date === null);
  const moved = await aput('/calendar/' + loose.json.id, { date: new Date(Date.now() + 864e5).toISOString(), status: 'drafting' });
  check('calendar move + advance', moved.json.status === 'drafting' && !!moved.json.date);
  /* real analytics from page events */
  await get('/en/capabilities/', { headers: { Referer: 'https://example.org/post' } });
  const stats2 = await aget('/statistics');
  check('real page events recorded', stats2.json.real.pageViewsTotal > 0 &&
    stats2.json.real.topPages.some(p => p.path === '/en/capabilities/'));
  check('real referrer host captured', stats2.json.real.sources.some(x => x.name === 'example.org'));
  check('analytics days14 series', stats2.json.real.days14.length === 14);
  check('statistics status breakdowns', typeof stats2.json.real.articlesByStatus === 'object' &&
    stats2.json.real.publishedArticles >= 1);
  /* media library */
  const media = await aget('/media');
  check('media lists built-ins', media.json.some(m => m.builtin && m.url.startsWith('/img/')));
  const png1x1 = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8Xw8AAwMCAO+ip1sAAAAASUVORK5CYII=';
  const up = await apost('/media', { name: 'test-card.png', dataUrl: png1x1 });
  check('media upload', up.status === 201 && up.json.url === '/media/test-card.png');
  check('uploaded media served', (await get('/media/test-card.png')).status === 200);
  const badUp = await apost('/media', { name: 'x.exe', dataUrl: 'data:application/octet-stream;base64,AAAA' });
  check('media rejects non-image', badUp.status === 400);
  const del = await fetch(base + '/api/admin/media/test-card.png', { method: 'DELETE', headers: { Cookie: cookie } });
  check('media delete upload', del.status === 200 && (await get('/media/test-card.png')).status === 404);

  console.log('Admin parity: mail, notifications, MCP keys, executor, analytics');
  {
    const crypto2 = require('crypto');
    /* mail settings: encrypt at rest, masked only */
    const mailPut = await aput('/settings/mail', { apiKey: 're_test_secret_1234',
      from: 'Waleed <no-reply@waleed.in>', customerFrom: 'Waleed <hello@waleed.in>',
      replyTo: 'w@waleed.in', inboundAddress: 'requests@inbound.example.com',
      notifyEmail: 'w@waleed.in', notifyOnNewRequest: true,
      webhookSecret: 'whsec_' + Buffer.from('test-webhook-secret').toString('base64') });
    check('mail settings save, masked status only', mailPut.status === 200 &&
      mailPut.json.apiKey.set === true && mailPut.json.apiKey.masked.endsWith('1234') &&
      !JSON.stringify(mailPut.json).includes('re_test_secret'));
    const mailGet = await aget('/settings/mail');
    check('mail settings GET masked + webhook url', mailGet.json.configured === true &&
      mailGet.json.webhookUrl.endsWith('/api/webhooks/resend') &&
      !JSON.stringify(mailGet.json).includes('whsec_'));
    const allSettings = await aget('/settings');
    check('settings GET never leaks mail secrets', !JSON.stringify(allSettings.json).includes('re_test_secret') &&
      !JSON.stringify(allSettings.json).includes('apiKeyEnc'));
    const dbRaw = fs.readFileSync(path.join(process.env.DATA_DIR, 'waleed.db'));
    check('mail key encrypted at rest (not plaintext in db)', !dbRaw.includes(Buffer.from('re_test_secret_1234')));
    const testSend = await apost('/settings/mail/test', {});
    check('mail test send stub', testSend.status === 200 && testSend.json.ok === true &&
      String(testSend.json.providerId).startsWith('stub_'));
    /* request email thread (stub) */
    const reqList = await aget('/requests');
    const target = reqList.json.find(r => r.ref === good.json.ref);
    const sentMail = await apost(`/requests/${target.id}/email`,
      { subject: 'Re: ' + target.ref, body: 'TEST reply from admin thread.' });
    check('request email sends via stub + stored', sentMail.status === 201 &&
      sentMail.json.message.status === 'sent' && sentMail.json.message.providerId.startsWith('stub_'));
    const reqAfter = await aget('/requests/' + target.id);
    check('request thread holds outbound message', (reqAfter.json.messages || [])
      .some(m => m.direction === 'out' && m.body.includes('TEST reply')));
    /* webhook: bad signature rejected, good signature updates + inbound reply */
    const whBody = JSON.stringify({ type: 'email.delivered',
      data: { email_id: sentMail.json.message.providerId, to: [target.email], subject: 'Re: ' + target.ref } });
    const badWh = await fetch(base + '/api/webhooks/resend', { method: 'POST',
      headers: { 'Content-Type': 'application/json', 'svix-id': 'msg_1',
        'svix-timestamp': String(Math.floor(Date.now() / 1000)), 'svix-signature': 'v1,invalid' },
      body: whBody });
    check('webhook bad signature rejected', badWh.status === 401);
    const sign = (raw) => {
      const id = 'msg_' + crypto2.randomBytes(4).toString('hex');
      const ts = String(Math.floor(Date.now() / 1000));
      const sig = crypto2.createHmac('sha256', Buffer.from('test-webhook-secret'))
        .update(`${id}.${ts}.${raw}`).digest('base64');
      return { 'Content-Type': 'application/json', 'svix-id': id,
        'svix-timestamp': ts, 'svix-signature': 'v1,' + sig };
    };
    const goodWh = await fetch(base + '/api/webhooks/resend',
      { method: 'POST', headers: sign(whBody), body: whBody });
    check('webhook good signature accepted', goodWh.status === 200);
    const reqDelivered = await aget('/requests/' + target.id);
    check('webhook updates message delivery status', (reqDelivered.json.messages || [])
      .some(m => m.providerId === sentMail.json.message.providerId && m.status === 'delivered'));
    const inboundBody = JSON.stringify({ type: 'email.received',
      data: { email_id: 'in_1', from: target.email, to: ['requests@inbound.example.com'],
        subject: 'Re: ' + target.ref + ' — waleed.in', text: 'TEST inbound reply body.' } });
    const inbound = await fetch(base + '/api/webhooks/resend',
      { method: 'POST', headers: sign(inboundBody), body: inboundBody });
    const reqInbound = await aget('/requests/' + target.id);
    check('inbound reply appended to matching request', inbound.status === 200 &&
      (reqInbound.json.messages || []).some(m => m.direction === 'in' && m.body.includes('TEST inbound')));
    const mailEvents = await aget('/settings/mail');
    check('mail events recorded', mailEvents.json.events.length >= 3);
    /* notifications: new request + review + read flows */
    const notif1 = await aget('/notifications');
    check('notifications created (request/reply)', notif1.json.unread > 0 &&
      notif1.json.items.some(n => n.type === 'request.new') &&
      notif1.json.items.some(n => n.type === 'request.reply'));
    const firstUnread = notif1.json.items.find(n => !n.read);
    const readOne = await apost(`/notifications/${firstUnread.id}/read`);
    check('notification mark read', readOne.json.unread === notif1.json.unread - 1);
    const readAll = await apost('/notifications/read-all');
    check('notifications read-all', readAll.json.unread === 0);
    const reviewPost = await apost('/social', { channel: 'x', status: 'review',
      text: 'TEST review notification post', scheduledAt: new Date(Date.now() + 36e5).toISOString(),
      variants: { x: '', linkedin: '', instagram: '' } });
    const notif2 = await aget('/notifications');
    check('social review creates notification', reviewPost.status === 201 &&
      notif2.json.items.some(n => n.type === 'content.review' && !n.read));
    /* MCP connector keys: create/auth/preset/revoke */
    const keyCreate = await apost('/mcp-keys', { name: 'TEST read only', client: 'muse',
      preset: 'read_only', expiryDays: 30 });
    check('mcp key created, plaintext once', keyCreate.status === 201 &&
      keyCreate.json.key.startsWith('wlk_') && keyCreate.json.item.preset === 'read_only');
    const keyList = await aget('/mcp-keys');
    check('mcp key list has no plaintext/hash', !JSON.stringify(keyList.json).includes(keyCreate.json.key) &&
      !JSON.stringify(keyList.json).includes('"hash"'));
    const roAuth = { Authorization: 'Bearer ' + keyCreate.json.key };
    const roTools = await rpc('/mcp/private', 'tools/list', {}, roAuth);
    check('read_only key authenticates, tools filtered',
      JSON.stringify(roTools.json).includes('list_requests') &&
      !JSON.stringify(roTools.json).includes('create_article_draft'));
    const roWrite = await rpc('/mcp/private', 'tools/call',
      { name: 'set_status', arguments: { focus: 'building' } }, roAuth);
    check('read_only key write blocked', JSON.stringify(roWrite.json).includes('not allowed'));
    const contentKey = await apost('/mcp-keys', { name: 'TEST content', client: 'claude', preset: 'content' });
    const cAuth = { Authorization: 'Bearer ' + contentKey.json.key };
    const cSettings = await rpc('/mcp/private', 'tools/call',
      { name: 'update_now_log', arguments: { textEn: 'x', textAr: 'x' } }, cAuth);
    check('content key settings tool blocked', JSON.stringify(cSettings.json).includes('not allowed'));
    const cRead = await rpc('/mcp/private', 'tools/call', { name: 'list_requests', arguments: {} }, cAuth);
    check('content key request read allowed', cRead.status === 200 &&
      JSON.stringify(cRead.json).includes('requests'));
    const keyList2 = await aget('/mcp-keys');
    check('mcp key lastUsedAt recorded', keyList2.json.items
      .find(k => k.id === keyCreate.json.item.id).lastUsedAt !== null);
    await apost(`/mcp-keys/${keyCreate.json.item.id}/revoke`);
    const revoked = await rpc('/mcp/private', 'tools/list', {}, roAuth);
    check('revoked mcp key rejected', revoked.status === 401);
    /* executor pin */
    const execPin = await aput('/settings', { publishing: { executor: 'فارس' } });
    check('executor pin saves + shown in system', execPin.json.publishing.executor === 'فارس' &&
      (await aget('/system')).json.executor === 'فارس');
    /* scheduled executor: due article publishes, due social simulated */
    const dueArt = await apost('/articles', { title: 'Executor due', slug: 'executor-due',
      lang: 'en', category: 'trust', status: 'scheduled',
      scheduledAt: new Date(Date.now() - 60000).toISOString(),
      body: 'x'.repeat(300), seoTitle: 'T', seoDescription: 'D', answerSummary: 'A',
      faq: [{ q: 'Q1', a: 'A1' }, { q: 'Q2', a: 'A2' }] });
    const dueSoc = (await aget('/social')).json.find(p => p.id === reviewPost.json.id);
    await apost(`/social/${dueSoc.id}/approve`);
    await aput('/social/' + dueSoc.id, { scheduledAt: new Date(Date.now() - 60000).toISOString() });
    await apost(`/social/${dueSoc.id}/schedule`);
    const { runDue } = require('../lib/executor');
    const store2 = require('../lib/store');
    const summary = runDue(store2.load(), {});
    store2.save();
    check('executor publishes due article + social simulated',
      summary.articlesPublished >= 1 && summary.socialPublished >= 1);
    const artAfter = await aget('/articles/' + dueArt.json.id);
    const socAfterExec = await aget('/social/' + dueSoc.id);
    check('executor results persisted + labelled', artAfter.json.status === 'published' &&
      socAfterExec.json.status === 'published_simulated' && socAfterExec.json.simulated === true);
    const notif3 = await aget('/notifications');
    check('executor creates published notifications',
      notif3.json.items.some(n => n.type === 'content.published'));
    /* analytics range + utm + journey */
    await get('/en/?utm_source=newsletter&utm_medium=email&utm_campaign=launch');
    await get('/en/capabilities/?utm_source=newsletter&utm_medium=email&utm_campaign=launch');
    await get('/ar/blog/');
    await get('/ar/agent/');
    const stats7 = await aget('/statistics?days=7');
    check('analytics range param', stats7.json.real.rangeDays === 7 && stats7.json.real.days.length === 7);
    check('utm attribution captured', stats7.json.real.attribution
      .some(a => a.source === 'newsletter' && a.campaign === 'launch' && a.visits >= 2));
    check('visitor journey approximated + labelled', stats7.json.real.journey.approximate === true &&
      stats7.json.real.journey.paths.some(p => p.from === '/en/' && p.to === '/ar/') && stats7.json.real.journey.entries.length > 0,
      JSON.stringify(stats7.json.real.journey.paths));
    const statsBad = await aget('/statistics?days=99');
    check('analytics invalid range defaults 30', statsBad.json.real.rangeDays === 30);
    /* unified NX analytics page data (owner 2026-12-31) */
    const an = await aget('/analytics/overview?source=newsletter');
    check('unified analytics overview: kpis/series/tabs data', an.status === 200 &&
      an.json.kpis.page_views >= 2 && an.json.series.length === 30 &&
      an.json.channels.some(c => c.key === 'email') &&
      an.json.sources.some(x => x.source === 'newsletter' && x.campaign === 'launch') &&
      an.json.recent.length > 0 && an.json.funnel.visits >= 1 &&
      an.json.breakdowns.page.length > 0 && an.json.content.requestsTotal >= 0,
      JSON.stringify(an.json.kpis));
    check('unified analytics: no demo figures', !('demo' in an.json) && !JSON.stringify(an.json).includes('visits30d'));
    const anBad = await aget('/analytics/overview?from=bad&to=bad');
    check('unified analytics invalid range defaults', anBad.status === 200 && anBad.json.series.length === 30);
    const adminJs = fs.readFileSync(path.join(__dirname, '..', 'public/js/admin.js'), 'utf8');
    check('one analytics page: six NX tabs, no statistics nav/page',
      ['نظرة شاملة', 'الصفحات', 'المصادر والحملات', 'الزيارات لحظة بلحظة', 'الجمهور والأجهزة', 'القمع والتحويل']
        .every(t => adminJs.includes(t)) &&
      !adminJs.includes("['statistics', 'الإحصائيات']") && !adminJs.includes('viewStatistics') &&
      adminJs.includes("page === 'statistics'"));
    /* clear mail key */
    const cleared = await aput('/settings/mail', { clearKey: true });
    check('mail key clear', cleared.json.apiKey.set === false && cleared.json.configured === false);
  }

  console.log('Emerald palette + contrast');
  {
    const css = ['public/css/site.css', 'public/css/admin.css', 'public/css/living.css']
      .map(f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8')).join('\n');
    const viewsJs = fs.readFileSync(path.join(__dirname, '..', 'lib/views.js'), 'utf8');
    check('no gold/champagne accent remnants in css/views',
      !/#B98A2F|#D9A94A|#7C5816|--champagne|btn brass/i.test(css + viewsJs));
    check('deep luxury emerald palette present', css.includes('--emerald-lux:#064E3B') &&
      css.includes('--emerald-light:#34D399'));
    const lum = h => { const rgb = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255)
      .map(v => v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
      return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]; };
    const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
      return (x + 0.05) / (y + 0.05); };
    check('emerald contrast >=7:1 light+dark+button',
      ratio('#064E3B', '#F6F4EF') >= 7 && ratio('#FFFFFF', '#064E3B') >= 7 &&
      ratio('#04402F', '#F6F4EF') >= 7 && ratio('#34D399', '#0A0F1E') >= 7);
  }

  console.log('QR matrix');
  {
    const { qrMatrix } = require('../lib/qr');
    const payload = ['BEGIN:VCARD', 'VERSION:3.0', 'FN:Waleed Al Harbi',
      'TITLE:Expert - Trust and Payments',
      'ORG:NX', 'TEL:+966570009449', 'EMAIL:w@waleed.in', 'URL:https://waleed.in', 'END:VCARD'].join('\r\n');
    let m; try { m = qrMatrix(payload); } catch (e) { m = null; }
    check('QR matrix builds for vCard payload', !!m && m.length >= 21);
  }


  console.log('SQLite database + package assets');
  {
    const health = JSON.parse((await get('/health')).text);
    check('health ok + preview outside production + sqlite', health.ok === true &&
      health.preview === true && health.database === 'sqlite' && health.version === '2.0.0');
    const dbFile = path.join(process.env.DATA_DIR, 'waleed.db');
    check('sqlite db file created in DATA_DIR', fs.existsSync(dbFile) && fs.statSync(dbFile).size > 0);
    const { DatabaseSync } = require('node:sqlite');
    const ro = new DatabaseSync(dbFile, { readOnly: true });
    const tables = ro.prepare("SELECT name FROM sqlite_master WHERE type='table'").all().map(r => r.name);
    const idx = ro.prepare("SELECT name FROM sqlite_master WHERE type='index'").all().map(r => r.name);
    const docCount = ro.prepare('SELECT COUNT(*) AS n FROM documents').get().n;
    ro.close();
    check('sqlite schema tables + indexes', ['meta','settings','singletons','documents'].every(x => tables.includes(x)) &&
      idx.includes('idx_documents_status') && idx.includes('idx_documents_slug'));
    check('sqlite documents populated', docCount > 0);

    /* Persistence proof: write in one process, read back in a fresh one. */
    const { execFileSync } = require('child_process');
    const os2 = require('os');
    const storePath = path.join(__dirname, '..', 'lib', 'store.js');
    const runChild = (dir, code) => execFileSync(process.execPath, ['-e', code],
      { env: { ...process.env, DATA_DIR: dir }, encoding: 'utf8' }).trim();
    const persistDir = fs.mkdtempSync(path.join(os2.tmpdir(), 'waleed-persist-'));
    runChild(persistDir, `const s=require(${JSON.stringify(storePath)});const d=s.load();
      d.requests.unshift({id:'persist1',ref:'W-9999',intent:'venture',name:'Persist Proof',status:'new',createdAt:new Date().toISOString()});
      d.settings.focus='visibility'; s.save(); s.close();`);
    const readBack = runChild(persistDir, `const s=require(${JSON.stringify(storePath)});const d=s.load();
      console.log(JSON.stringify({found:d.requests.some(r=>r.id==='persist1'),focus:d.settings.focus,info:s.dbInfo()})); s.close();`);
    const rb = JSON.parse(readBack.split('\n').pop());
    check('persistence across process restart', rb.found === true && rb.focus === 'visibility' &&
      rb.info.engine === 'sqlite' && rb.info.counts.requests >= 4);

    /* Legacy db.json import on first boot, then renamed. */
    const importDir = fs.mkdtempSync(path.join(os2.tmpdir(), 'waleed-import-'));
    const legacy = JSON.parse(runChild(importDir, `const s=require(${JSON.stringify(storePath)});
      console.log(JSON.stringify(s.seed()));`));
    legacy.requests.unshift({ id: 'legacy1', ref: 'W-9000', intent: 'media', name: 'Legacy Import', status: 'new', createdAt: new Date().toISOString() });
    fs.writeFileSync(path.join(importDir, 'db.json'), JSON.stringify(legacy));
    const imported = runChild(importDir, `const s=require(${JSON.stringify(storePath)});const d=s.load();
      console.log(JSON.stringify({found:d.requests.some(r=>r.id==='legacy1')})); s.close();`);
    check('legacy db.json imported into sqlite', JSON.parse(imported.split('\n').pop()).found === true &&
      fs.existsSync(path.join(importDir, 'waleed.db')) &&
      fs.existsSync(path.join(importDir, 'db.json.imported')) &&
      !fs.existsSync(path.join(importDir, 'db.json')));

    /* Base64 assets decode to the exact original bytes. */
    const crypto = require('crypto');
    const hash = b => crypto.createHash('sha256').update(b).digest('hex');
    const assetDir = path.join(__dirname, '..', 'public');
    const b64Files = [...fs.readdirSync(path.join(assetDir, 'fonts')).filter(f => f.endsWith('.b64'))
      .map(f => path.join(assetDir, 'fonts', f)), ...fs.readdirSync(path.join(assetDir, 'img')).filter(f => f.endsWith('.b64')).map(f => path.join(assetDir, 'img', f))];
    let assetsOk = b64Files.length >= 11;
    for (const f of b64Files) {
      const decoded = Buffer.from(fs.readFileSync(f, 'utf8'), 'base64');
      const original = f.replace(/\.b64$/, '');
      if (fs.existsSync(original) && hash(decoded) !== hash(fs.readFileSync(original))) assetsOk = false;
      const magic = original.endsWith('.png') ? decoded.subarray(1, 4).toString() === 'PNG'
        : original.endsWith('.jpg') ? (decoded[0] === 0xff && decoded[1] === 0xd8)
        : original.endsWith('.ico') ? (decoded[0] === 0 && decoded[1] === 0 && decoded[2] === 1)
        : decoded.subarray(0, 4).toString() === 'wOF2';
      if (!magic) assetsOk = false;
    }
    check('base64 assets decode byte-exact (sha256 + magic)', assetsOk);
  }

  /* Phase 1 */
  const fitRes = await post('/api/fit', { text: 'We run a logistics marketplace and need escrow payments plus carrier verification before launch.', lang: 'en' });
  check('fit evaluator: matches + classification + open questions',
    fitRes.status === 200 && fitRes.json.matches.length > 0 && !!fitRes.json.classification &&
    Array.isArray(fitRes.json.openQuestions) && fitRes.json.profile.points.length > 0);
  const agentRes = await post('/api/agent', { message: 'What does NX Trust verify?', lang: 'en' });
  check('agent answers with honest mode label', agentRes.status === 200 &&
    ['preview', 'llm'].includes(agentRes.json.mode) && agentRes.json.answer.length > 20);
  const priv = await get('/en/privacy/'); const terms = await get('/ar/terms/');
  check('privacy + terms pages live en/ar', priv.status === 200 && terms.status === 200 &&
    priv.text.includes('Privacy') && terms.text.includes('الشروط'));
  const llm = require('../lib/llm');
  check('llm config: no key means preview fallback', llm.config({ ai: {} }).hasKey === false ||
    !!process.env.AI_API_KEY);
  /* Blog connector card lives in the connectors tab (owner 2026-12-30):
     blog/social settings keep scheduling only, platform keys are named
     apart from the blog connector, mobile fields stack full-width. */
  const adminJs = fs.readFileSync(path.join(__dirname, '..', 'public/js/admin.js'), 'utf8');
  const adminCss = fs.readFileSync(path.join(__dirname, '..', 'public/css/admin.css'), 'utf8');
  check('blog connector card in MCP/connectors settings, named موصل المدونة',
    adminJs.includes('<h2>موصل المدونة</h2>') && adminJs.includes('تبويب الموصلات'));
  check('platform keys named apart from blog connector',
    adminJs.includes('مفاتيح اتصال المنصة') && adminJs.includes('ليست مفاتيح مدونة منفصلة'));
  check('blog/social settings point to connectors tab, no old link card',
    !adminJs.includes('اتصالات المساعدين والمدونة والسوشال ميديا تُدار من صفحة واحدة') &&
    (adminJs.match(/فتح موصل المدونة/g) || []).length >= 2);
  check('mobile: connector/key fields stack full-width',
    adminCss.includes('.ct-row-m{min-width:0;width:100%}') &&
    adminCss.includes('.kv{grid-template-columns:minmax(0,1fr)'));
  /* Sidebar discipline (owner 2026-12-31, NX behaviour): shell built
     once, nav scroll preserved across navigation, content scrolls
     independently, drawer + scrim on mobile, foot note readable. */
  check('admin shell built once, navigation updates content only',
    adminJs.includes("if ($('#side'))") && adminJs.includes('updateNav(active)') &&
    adminJs.includes("$('.main').scrollTop = 0") && adminJs.includes('data-nav='));
  check('whole sidebar scrolls naturally, content independent scroll',
    /\.side\{[^}]*overflow-y:auto/.test(adminCss) &&
    !/\.side nav\{[^}]*overflow/.test(adminCss) &&
    /\.main\{[^}]*overflow-y:auto/.test(adminCss) &&
    adminCss.includes('grid-template-columns:248px minmax(0,1fr)'));
  check('navigation never moves sidebar scroll',
    !adminJs.includes('nav.scrollTop') && adminJs.includes("Scroll position is the owner's"));
  check('confirmation popup: logout + destructive actions, no native confirm',
    adminJs.includes('function confirmAction') && adminJs.includes("title: 'تسجيل الخروج؟'") &&
    adminJs.includes("title: 'حذف هذا الطلب؟'") && adminJs.includes("title: 'إلغاء مفتاح MCP هذا؟'") &&
    adminJs.includes("title: 'حذف مفتاح Resend؟'") && adminJs.includes('data-confirm-no') &&
    adminJs.includes('d.oncancel') && !/(?<![A-Za-z])confirm\(/.test(adminJs) &&
    adminCss.includes('dialog.confirm-dlg'));
  check('mobile drawer + scrim + topbar menu (NX pattern)',
    adminCss.includes('body.nav-open .side{transform:none') &&
    adminCss.includes('body.nav-open .scrim') && adminJs.includes('id="menu-btn"') &&
    adminJs.includes("classList.remove('nav-open')"));
  check('sidebar foot note readable on dark',
    adminCss.includes('.preview-flag{border:1px dashed #7A8499') &&
    adminCss.includes('color:#E6EAF2;background:var(--midnight-2)'));
  /* Blog connector real test (NX Cloudflare lesson, 2026-12-30): pasted
     connector URL is normalised to the key, the admin test is a real
     HTTPS tools/list call with an explicit User-Agent and a clear
     failure stage, outgoing server fetches carry the app User-Agent,
     /health reports connector state without secrets. */
  const mcpLib = require('../lib/mcp');
  check('connector URL pasted as key is normalised',
    mcpLib.normalizeKeyInput('https://waleed.in/mcp/private/wlk_abc123/') === 'wlk_abc123' &&
    mcpLib.normalizeKeyInput('Bearer wlk_abc123') === 'wlk_abc123' &&
    mcpLib.normalizeKeyInput(' wlk_abc123 ') === 'wlk_abc123');
  let seenUa = '', seenAuth = '';
  const fakeFetch = async (url, opts) => { seenUa = opts.headers['user-agent']; seenAuth = opts.headers.authorization;
    return { ok: true, status: 200, text: async () => JSON.stringify({ result: { tools: [{ name: 'create_article_draft' }] } }) }; };
  const realTest = await mcpLib.testPresentedKey('https://waleed.in',
    'https://waleed.in/mcp/private/wlk_abc123', fakeFetch);
  check('real connector test: HTTPS tools/list, app UA, blog access reported',
    realTest.ok === true && realTest.blogAccess === true &&
    seenUa.includes('waleed-in/') && seenAuth === 'Bearer wlk_abc123');
  const cfTest = await mcpLib.testPresentedKey('https://waleed.in', 'wlk_abc123',
    async () => ({ ok: false, status: 403, text: async () => 'cloudflare error 1010' }));
  check('Cloudflare 403/1010 reported as edge block, not key rejection',
    cfTest.ok === false && cfTest.stage === 'edge');
  check('admin test button + endpoint wired',
    adminJs.includes('data-test-key') && adminJs.includes('اختبار الاتصال'));
  const llmSrc = fs.readFileSync(path.join(__dirname, '..', 'lib/llm.js'), 'utf8');
  const mailSrc = fs.readFileSync(path.join(__dirname, '..', 'lib/mail.js'), 'utf8');
  check('outgoing server fetches carry explicit app User-Agent',
    llmSrc.includes('waleed-in/2.0') && mailSrc.includes('waleed-in/2.0'));
  const health2 = JSON.parse((await get('/health')).text);
  check('health reports connector state without secrets',
    health2.mcp && typeof health2.mcp.blogKeysActive === 'number' &&
    !JSON.stringify(health2).includes('wlk_'));

  /* Content instructions + run log + auto-tracked share (2026-12-31
     decisions: no audit log, no messaging centre, no per-door forms). */
  const guides = await aget('/content/guides');
  check('content guides: three streams seeded versioned',
    guides.json.items.length === 3 && guides.json.items.every(g => g.version >= 1 && g.body.length > 50));
  const gEdit = await aput('/content/guides/blog', { body: guides.json.items[0].body + '\nسطر اختبار.', note: 'اختبار', expected_version: guides.json.items[0].version });
  check('guide edit saves as new version', gEdit.json.version === guides.json.items[0].version + 1);
  const gProp = await apost('/content/guides/social/propose', { body: 'مقترح تعليمات اختبار', note: 'اختبار' });
  check('guide proposal waits for decision, not applied', !!gProp.json.draft && gProp.json.body !== 'مقترح تعليمات اختبار');
  const gDecide = await apost('/content/guides/social/decide', { accept: true });
  check('guide proposal approval applies as version', gDecide.json.body === 'مقترح تعليمات اختبار' && !gDecide.json.draft);
  const runs = await aget('/content/runs?stream=blog,social,blog_social');
  check('content run log records executor/manual runs', Array.isArray(runs.json.items));
  const share1 = await post('/api/share', { path: '/ar/blog/test-article/', channel: 'whatsapp' });
  const share2 = await post('/api/share', { path: '/ar/blog/test-article/', channel: 'whatsapp' });
  check('share auto-generates tracked short link, reused per page+channel',
    share1.json.url.includes('/s/') && share1.json.url === share2.json.url &&
    share1.json.source === 'whatsapp' && share1.json.campaign === 'article-test-article');
  const shortPath = new URL(share1.json.url).pathname;
  const shortRes = await get(shortPath);
  check('short link redirects with UTM attribution',
    shortRes.status === 302 && (shortRes.headers.get('location')||'').includes('utm_source=whatsapp') &&
    (shortRes.headers.get('location')||'').includes('utm_campaign=article-test-article'));
  const shareLinks = await aget('/content/share-links');
  check('share link clicks counted for analytics',
    shareLinks.json.items.some(l => l.source === 'whatsapp' && l.clicks >= 1));
  const blogPageHtml = await get('/ar/blog/');
  check('share row with copy link on public pages',
    blogPageHtml.text.includes('data-share-channel="whatsapp"') && blogPageHtml.text.includes('data-share-channel="copy"'));
  console.log(`\n${passed} passed, ${failed} failed`);
  server.close();

  process.exit(failed ? 1 : 0);
}
main().catch(e => { console.error(e); process.exit(1); });
