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
    '/en/capabilities/trust/', '/en/capabilities/money/', '/ar/capabilities/platforms/', '/en/capabilities/agentic/',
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
  check('home: four engines', ['trust', 'money', 'platforms', 'agentic'].every(id => home.includes(`/en/capabilities/${id}/`)));
  check('home: projects NX/Orbit/Business Hub/NX Trust', ['NX Trust', 'Business Hub', 'Orbit'].every(x => home.includes(x)));
  check('home: partnership doors', home.includes('data-door="venture"') && home.includes('data-door="media"'));
  check('home JSON-LD Person without jobTitle', home.includes('"@type":"Person"') && !home.includes('jobTitle'));
  check('hreflang + x-default English', home.includes('hreflang="ar"') && home.includes('hreflang="x-default" href="https://waleed.in/en/"'));
  check('hero hybrid approved copy en', home.includes('Turning complex operations into') && home.includes('systems that run themselves') && home.includes('I build platforms and AI systems that businesses run on, from small establishments to regulated sectors.') && home.includes('Introduce your opportunity') && home.includes('Explore areas of expertise'));
  check('hero not narrowed to banking/payments/verification', !/identity checks, payments/.test(home.split('id="statement"')[0]));
  check('hero hybrid approved copy ar', bodies['/ar/'].includes('أنظمة تعمل بنفسها') && bodies['/ar/'].includes('أبني المنصات وأنظمة الذكاء الاصطناعي التي تدير الأعمال، من المنشآت الصغيرة إلى القطاعات المنظمة.') && bodies['/ar/'].includes('عرّفني بفرصتك') && bodies['/ar/'].includes('استعرض مجالات الخبرة'));
  check('formal CTA wording, no casual remnants', !/Work with me|See what I build|Partner with me|Talk to me|اعمل معي|شاهد ماذا أبني|شاركني البناء/.test(home + bodies['/ar/'] + bodies['/en/partner/'] + bodies['/ar/partner/']));
  check('NX card uses official white logo, not text word', home.includes('/img/nx-logo-white.png') && bodies['/en/projects/'].includes('/img/nx-logo-white.png'));
  check('hero hierarchy: name refined, headline is h1', home.includes('class="hero-name" id="heroName">Waleed Al Harbi</p>') && home.includes('<h1 class="hero-headline" id="heroSub">Turning complex operations into') && bodies['/ar/'].includes('class="hero-name" id="heroName">وليد الحربي</p>'));
  check('pull copy strategy en', home.includes('Some opportunities') && home.includes('are worth a conversation') && !home.includes('Start a partnership') && !home.includes('Discuss a partnership'));
  check('pull copy strategy ar + expertise rename', bodies['/ar/'].includes('بعض الفرص') && bodies['/ar/'].includes('مجالات الخبرة') && bodies['/ar/'].includes('عرّفني بفرصتك') && !bodies['/ar/'].includes('ناقش فرصة شراكة') && !bodies['/ar/'].includes('ابدأ شراكة'));
  const allPublic = Object.values(bodies).join('\n');
  check('AI operations automation naming en/ar', allPublic.includes('AI Operations Automation') && allPublic.includes('أتمتة العمليات بالذكاء الاصطناعي') && !/Agentic AI Operations|عمليات الذكاء الوكلائي|الذكاء الاصطناعي الوكيلي/.test(allPublic));
  check('llms.txt never human-visible on public pages', !allPublic.includes('llms.txt'));
  check('no awkward commitment phrasing in chat copy', !/يؤكده وليد بنفسه|يؤكدها وليد بنفسه|confirms anything binding himself/.test(allPublic));
  check('favicon + og photo assets in head', home.includes('/favicon.ico') && home.includes('favicon-180.png') && home.includes('site.webmanifest') && home.includes('/img/og-en.jpg') && bodies['/ar/'].includes('/img/og-ar.jpg'));
  check('seo meta complete en/ar', home.includes('rel="canonical"') && home.includes('hreflang="x-default"') && home.includes('name="robots"') && home.includes('og:image:width') && home.includes('"@type":"Person"') && bodies['/ar/'].includes('مجالات الخبرة'));
  check('arabic home RTL', bodies['/ar/'].includes('dir="rtl"') && bodies['/ar/'].includes('وليد الحربي'));
  const root = await get('/', { headers: { 'Accept-Language': 'ar-SA,ar;q=0.9' } });
  check('root defaults English', root.status === 302 && root.headers.get('location') === '/en/');
  check('blog empty-state (no fake published seeds)', /on the way|في الطريق|soon/i.test(bodies['/en/blog/'] + bodies['/ar/blog/']));
  check('contact QR + form + placeholders', bodies['/en/contact/'].includes('/contact-qr.svg') &&
    bodies['/en/contact/'].includes('/waleed-al-harbi.vcf') && bodies['/en/contact/'].includes('@ww.o'));
  check('agent honest preview label', /Agent preview/.test(bodies['/en/agent/']));
  check('partner fit-checker present', bodies['/en/partner/'].includes('id="fitForm"'));
  check('404', (await get('/en/nope/')).status === 404);

  console.log('Redirects (old URLs, no CV page)');
  for (const [from, to] of [['/en/cv/', '/en/partner/'], ['/ar/cv/', '/ar/partner/'],
      ['/en/ventures/', '/en/projects/'], ['/en/expertise/', '/en/capabilities/'],
      ['/en/expertise/financial/', '/en/capabilities/money/'], ['/en/ideas/', '/en/blog/'],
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
  check('sitemap new paths', sm.text.includes('/en/capabilities/trust/') && sm.text.includes('/ar/blog/') && !sm.text.includes('/cv/'));
  const llms = await get('/llms.txt');
  check('llms capabilities + contact', llms.text.includes('NX Trust') && llms.text.includes('w@waleed.in'));
  const resume = JSON.parse((await get('/resume.json')).text);
  check('resume.json capability profile, no work history', JSON.stringify(resume).includes('capabilit') && !resume.work);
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

  console.log('Fit checker');
  const fit = await post('/api/fit', { text: 'We need a partner to launch embedded insurance and open banking payments with KYC compliance in Saudi Arabia.', lang: 'en' });
  check('fit matches engines', fit.status === 200 && Array.isArray(fit.json.matches) && fit.json.matches.length >= 2);
  check('fit tailored profile', !!(fit.json.profile && fit.json.profile.headline) && !FORBIDDEN.test(JSON.stringify(fit.json)));

  console.log('MCP public');
  const rpc = (p, method, params, headers) => post(p, { jsonrpc: '2.0', id: 1, method, params }, headers);
  const tools = await rpc('/mcp/public', 'tools/list', {});
  check('public tools/list', JSON.stringify(tools.json).includes('get_capabilities') && JSON.stringify(tools.json).includes('submit_request'));
  const caps = await rpc('/mcp/public', 'tools/call', { name: 'get_capabilities', arguments: {} });
  check('public get_capabilities clean', caps.status === 200 && !FORBIDDEN.test(JSON.stringify(caps.json)));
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
  const gate = await apost('/articles', { title: 'Gate', slug: 'gate-test', lang: 'en', category: 'money', status: 'published', body: 'short', faq: [] });
  check('publish gate blocks incomplete', gate.status === 400 && gate.json.errors.length >= 3);
  const artOk = await apost('/articles', { title: 'Gate pass', slug: 'gate-pass', lang: 'en', category: 'money', status: 'published',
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
  console.log(`\n${passed} passed, ${failed} failed`);
  server.close();

  process.exit(failed ? 1 : 0);
}
main().catch(e => { console.error(e); process.exit(1); });
