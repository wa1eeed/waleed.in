'use strict';
/* Headless-Chrome verification: screenshots 1440+390, console errors,
   horizontal overflow, contrast samples, QR decode, real clicks.
   Local preview only. Usage: node test/browser-check.js [baseUrl] */
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const BASE = process.argv[2] || 'http://localhost:4173';
const SHOTS = path.join(__dirname, '..', 'screenshots');
fs.mkdirSync(SHOTS, { recursive: true });

async function main() {
  const fs2 = require('fs');
  fs2.mkdirSync('/tmp/waleed-chrome-profile-g2', { recursive: true });
  const chrome = spawn('/opt/hatch/bin/hatch-chromium-sandbox', [
    '--headless=new', '--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage',
    '--remote-debugging-pipe', '--user-data-dir=/tmp/waleed-chrome-profile-g2', 'about:blank'
  ], { stdio: ['ignore', 'ignore', 'ignore', 'pipe', 'pipe'] });
  const wait = ms => new Promise(r => setTimeout(r, ms));
  let seq = 0; const pending = new Map(); const consoleErrors = [];
  let buf = '';
  chrome.stdio[4].on('data', chunk => {
    buf += chunk.toString('utf8');
    let i;
    while ((i = buf.indexOf('\0')) >= 0) {
      const raw = buf.slice(0, i); buf = buf.slice(i + 1);
      if (!raw) continue;
      const msg = JSON.parse(raw);
      if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
      if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error')
        consoleErrors.push(msg.params.args.map(a => a.value || a.description || '').join(' '));
      if (msg.method === 'Runtime.exceptionThrown')
        consoleErrors.push('exception: ' + (msg.params.exceptionDetails?.exception?.description || ''));
      if (msg.method === 'Fetch.requestPaused' && global.__fulfill) global.__fulfill(msg.params);
      if (msg.method === 'Log.entryAdded' && msg.params.entry.level === 'error')
        consoleErrors.push('log: ' + msg.params.entry.text);
    }
  });
  let cdp = (method, params = {}) => new Promise(resolve => {
    const id = ++seq; pending.set(id, resolve);
    chrome.stdio[3].write(JSON.stringify({ id, method, params }) + '\0');
  });
  const targets = await cdp('Target.getTargets');
  const pageTarget = targets.result.targetInfos.find(t => t.type === 'page');
  const attached = await cdp('Target.attachToTarget', { targetId: pageTarget.targetId, flatten: true });
  const sessionId = attached.result.sessionId;
  cdp = (method, params = {}) => new Promise(resolve => {
    const id = ++seq; pending.set(id, resolve);
    chrome.stdio[3].write(JSON.stringify({ id, method, params, sessionId }) + '\0');
  });
  await cdp('Page.enable'); await cdp('Runtime.enable'); await cdp('Log.enable');
  // Sandboxed Chrome has no network: fulfil every request from the real
  // local server, fetched here in Node. Cookies are passed through manually.
  let cookieJar = '';
  global.__fulfill = async (p) => {
    try {
      const headers = { ...p.request.headers };
      if (cookieJar) headers.Cookie = cookieJar;
      const r = await fetch(p.request.url, { method: p.request.method, headers,
        body: ['GET', 'HEAD'].includes(p.request.method) ? undefined : p.request.postData,
        redirect: 'manual' });
      const setCookie = r.headers.get('set-cookie');
      if (setCookie) cookieJar = setCookie.split(';')[0];
      const body = Buffer.from(await r.arrayBuffer()).toString('base64');
      const responseHeaders = [];
      r.headers.forEach((v, k) => { if (!['content-length', 'transfer-encoding', 'connection'].includes(k)) responseHeaders.push({ name: k, value: v }); });
      await cdp('Fetch.fulfillRequest', { requestId: p.requestId, responseCode: r.status, responseHeaders, body });
    } catch (e) {
      await cdp('Fetch.failRequest', { requestId: p.requestId, errorReason: 'Failed' }).catch(() => {});
    }
  };
  await cdp('Fetch.enable', { patterns: [{ urlPattern: '*' }] });
  const evaluate = async expr => {
    const r = await cdp('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
    if (r.result?.exceptionDetails) throw new Error(r.result.exceptionDetails.exception?.description || 'eval error');
    return r.result?.result?.value;
  };
  async function goto(url, width, height = 1000) {
    await cdp('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 600 });
    await cdp('Page.navigate', { url });
    await wait(url.includes('/contact/') || url.includes('/ventures/') ? 1400 : 4300);
  }
  async function shot(name) {
    const r = await cdp('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(SHOTS, name), Buffer.from(r.result.data, 'base64'));
    console.log('  shot', name);
  }
  const results = [];
  const check = (name, cond, extra = '') => { results.push([name, cond]); console.log((cond ? '  ok  ' : 'FAIL  ') + name + (extra ? ' — ' + extra : '')); };

  const publicPages = [];
  for (const lang of ['en', 'ar']) {
    publicPages.push(
      [`home-${lang}`, `/${lang}/`], [`capabilities-${lang}`, `/${lang}/capabilities/`],
      [`capability-trust-${lang}`, `/${lang}/capabilities/trust/`],
      [ `capability-leadership-${lang}`, `/${lang}/capabilities/leadership/`],
      [`capability-platforms-${lang}`, `/${lang}/capabilities/platforms/`],
      [`capability-agentic-${lang}`, `/${lang}/capabilities/agentic/`],
      [`projects-${lang}`, `/${lang}/projects/`], [`blog-${lang}`, `/${lang}/blog/`],
      [`partner-${lang}`, `/${lang}/partner/`], [`agent-${lang}`, `/${lang}/agent/`],
      [`contact-${lang}`, `/${lang}/contact/`]);
  }
  for (const [name, url] of publicPages) {
    await goto(BASE + url, 1440); await shot(`${name}-1440.png`);
    check(`${name} no horizontal overflow @1440`, await evaluate('document.documentElement.scrollWidth <= innerWidth + 1'));
    await goto(BASE + url, 390, 844); await shot(`${name}-390.png`);
    check(`${name} no horizontal overflow @390`, await evaluate('document.documentElement.scrollWidth <= innerWidth + 1'));
    await goto(BASE + url, 360, 740);
    check(`${name} no horizontal overflow @360`, await evaluate('document.documentElement.scrollWidth <= innerWidth + 1'));
    check(`${name} tap targets >=44px @360`, await evaluate(`(() => {
      const bad = [...document.querySelectorAll('a,button,input,select,textarea,summary')]
        .filter(el => el.getAttribute('tabindex') !== '-1')
        .filter(el => { const r = el.getBoundingClientRect(); const st = getComputedStyle(el);
          return r.width > 0 && r.height > 0 && st.visibility !== 'hidden' && el.offsetParent !== null; })
        .filter(el => el.getBoundingClientRect().height < 43.5)
        .map(el => el.tagName + '.' + (el.className || '').toString().split(' ')[0]);
      return bad.length === 0 || bad.join(',');
    })()`) === true);
  }

  await goto(BASE + '/en/', 1440);
  await evaluate(`document.querySelector('[data-door="market-entry"]').click()`);
  await wait(300);
  check('door tab switches panel', await evaluate(`document.querySelector('[data-door-panel="market-entry"]').classList.contains('active')`));
  const contrast = await evaluate(`(() => {
    const lum = rgb => { const [r,g,b] = rgb.match(/\\d+/g).slice(0,3).map(Number).map(v => { v/=255; return v<=0.03928? v/12.92 : Math.pow((v+0.055)/1.055,2.4); }); return 0.2126*r+0.7152*g+0.0722*b; };
    const ratio = (a,b) => { const [x,y]=[lum(a),lum(b)].sort((m,n)=>n-m); return (x+0.05)/(y+0.05); };
    const body = getComputedStyle(document.body);
    const sub = getComputedStyle(document.querySelector('.hero-meta') || document.querySelector('.hero-sub')); const heroBg = getComputedStyle(document.querySelector('.hero')).backgroundColor;
    const btn = getComputedStyle(document.querySelector('.btn-tint') || document.querySelector('.btn'));
    return { body: ratio(body.color, body.backgroundColor), sub: ratio(sub.color, heroBg), btn: ratio(btn.color, btn.backgroundColor) };
  })()`);
  console.log('  contrast', JSON.stringify(Object.fromEntries(Object.entries(contrast).map(([k, v]) => [k, v.toFixed(2)]))));
  check('body contrast >= 7:1', contrast.body >= 7);
  check('secondary text contrast >= 7:1', contrast.sub >= 7);
  check('button contrast >= 4.5:1', contrast.btn >= 4.5);

  await goto(BASE + '/en/contact/', 1440);
  const qrDecode = await evaluate(`(async () => {
    if (!('BarcodeDetector' in window)) return 'unavailable';
    try {
      const img = document.querySelector('.qr-img-wrap img');
      const bmp = await createImageBitmap(await (await fetch(img.src)).blob());
      const codes = await new BarcodeDetector({ formats: ['qr_code'] }).detect(bmp);
      return codes.length ? codes[0].rawValue : 'none-detected';
    } catch (e) { return 'error: ' + e.message; }
  })()`);
  console.log('  QR decode:', String(qrDecode).slice(0, 200).replace(/\r/g, ' '));
  check('QR decodes to vCard (or BarcodeDetector unavailable; unit decode covers it)', qrDecode === 'unavailable' || (String(qrDecode).includes('BEGIN:VCARD') && String(qrDecode).includes('Waleed Al Harbi')));

  // submit the real form (marked test) and confirm success state
  await evaluate(`(() => {
    const f = document.getElementById('contactForm');
    f.querySelector('[name=intent]').value = 'media';
    f.querySelector('[name=name]').value = 'Browser Check (test)';
    f.querySelector('[name=org]').value = 'Preview verification';
    f.querySelector('[name=email]').value = 'browser-check@example.com';
    f.querySelector('[name=message]').value = 'TEST submission from browser verification.';
    f.requestSubmit();
  })()`);
  await wait(800);
  check('contact form success state', await evaluate(`/W-\\d+/.test(document.getElementById('contactStatus').textContent)`),
    await evaluate(`document.getElementById('contactStatus').textContent`));

  await goto(BASE + '/en/', 1440); await wait(900); await shot('hero-en-1440.png');
  check('hero name refined, headline dominant', await evaluate(`(() => { const n=document.querySelector('.hero-name'), h=document.querySelector('.hero-headline'); return parseFloat(getComputedStyle(n).fontSize) <= 38 && parseFloat(getComputedStyle(h).fontSize) >= 56 && parseFloat(getComputedStyle(h).fontSize) <= 72 && !!document.querySelector('.hero-bio') && h.tagName === 'H1'; })()`));
  await evaluate(`document.querySelector('.footer').scrollIntoView()`); await wait(900); await shot('closing-en-1440.png');
  await goto(BASE + '/ar/', 1440); await wait(900); await shot('hero-ar-1440.png');
  await evaluate(`document.querySelector('.footer').scrollIntoView()`); await wait(900); await shot('closing-ar-1440.png');
  await goto(BASE + '/en/', 390); await wait(900); await shot('hero-en-390.png');
  await goto(BASE + '/ar/', 390); await wait(900); await shot('hero-ar-390.png');
  await goto(BASE + '/en/partner/', 1440); await wait(900); await shot('partner-en-1440.png');
  await goto(BASE + '/ar/partner/', 390); await wait(900); await shot('partner-ar-390.png');
  check('pull copy live in DOM', await evaluate(`document.body.textContent.includes('فرص استراتيجية') && document.body.textContent.includes('شراكات استراتيجية') && !document.body.textContent.includes('ناقش فرصة شراكة')`));
  await goto(BASE + '/en/projects/', 1440); await wait(900); await shot('nx-card-1440.png');
  await goto(BASE + '/en/projects/', 390); await wait(900); await shot('nx-card-390.png');
  check('NX logo rendered on card', await evaluate(`(() => { const i=document.querySelector('.card h3 .nx-logo'); return !!i && i.complete && i.naturalWidth === 480 && i.getBoundingClientRect().height >= 40; })()`));

  // agent chat: full-window overlay flow, desktop then mobile
  await goto(BASE + '/en/agent/', 1440);
  await evaluate(`document.getElementById('openChatBtn').click()`);
  await wait(700);
  check('chat opens full-window', await evaluate(`(() => { const o=document.getElementById('chatShell'); const r=o.getBoundingClientRect(); return !o.hidden && o.classList.contains('open') && r.width >= innerWidth - 20 && r.height >= innerHeight - 20; })()`));
  check('suggestions outside transcript, above composer', await evaluate(`(() => { const log=document.getElementById('chatLog'), row=document.getElementById('suggestRow'), form=document.getElementById('agentForm'); return !log.contains(row) && row.getBoundingClientRect().bottom <= form.getBoundingClientRect().top + 1; })()`));
  await shot('agent-chat-open-1440.png');
  await evaluate(`document.querySelector('[data-suggest]').click()`);
  await wait(1800);
  check('tapped suggestion gone, answer in transcript', await evaluate(`(() => { const log=document.getElementById('chatLog'); return log.querySelectorAll('.user-msg').length >= 1 && log.querySelectorAll('.agent-msg').length >= 2 && ![...document.querySelectorAll('[data-suggest]')].some(b => b.textContent === log.querySelector('.user-msg').textContent); })()`));
  await shot('agent-chat-answer-1440.png');
  await evaluate(`document.getElementById('closeChatBtn').click()`);
  await wait(700);
  check('chat closes smoothly to entry', await evaluate(`document.getElementById('chatShell').hidden && !document.body.classList.contains('chat-open')`));

  await goto(BASE + '/ar/agent/', 390);
  await evaluate(`document.getElementById('openChatBtn').click()`);
  await wait(700);
  await shot('agent-chat-open-ar-390.png');
  await evaluate(`document.querySelector('[data-suggest]').click()`);
  await wait(1800);
  check('mobile chat suggestion flow', await evaluate(`document.getElementById('chatLog').querySelectorAll('.agent-msg').length >= 2 && document.documentElement.scrollWidth <= innerWidth + 1`));
  await shot('agent-chat-answer-ar-390.png');
  await evaluate(`document.getElementById('closeChatBtn').click()`);
  await wait(700);
  check('mobile chat closes', await evaluate(`document.getElementById('chatShell').hidden`));

  // admin: login and walk modules
  await goto(BASE + '/admin/login', 1440);
  await shot('admin-login-1440.png');
  check('login page circular photo, no credential hint', await evaluate(`!!document.querySelector('.mark-photo') && !document.body.textContent.includes('بيانات الدخول الافتراضية')`));
  await evaluate(`(() => {
    document.querySelector('[name=user]').value = 'w@waleed.in';
    document.querySelector('[name=password]').value = ${JSON.stringify(process.env.ADMIN_PASSWORD || '')};
    document.querySelector('form').requestSubmit();
  })()`);
  await wait(1200);
  check('admin login lands in panel', await evaluate(`location.pathname.startsWith('/admin') && document.body.textContent.includes('نظرة عامة')`));
  /* NX-copy admin inventory: every page renders + screenshot @1440 */
  const adminPages = [
    ['overview', 'نظرة عامة'], ['calendar', 'تقويم المحتوى'], ['blog', 'المدونة'],
    ['blog?tab=social', 'النشر في السوشال'], ['blog?tab=settings', 'إعدادات كتابة المقالات'],
    ['social', 'السوشال ميديا'], ['social?tab=settings', 'ربط المنصات'],
    ['media', 'مكتبة الصور والمقاطع'], ['requests', 'الطلبات والاستفسارات'],
    ['analytics', 'التحليلات'], ['statistics', 'الإحصائيات'],
    ['ai', 'الذكاء الاصطناعي والربط'], ['settings', 'عام والملف'],
    ['settings/mcp', 'إعدادات MCP'], ['settings/ai', 'قاعدة المعرفة المعتمدة'],
    ['settings/publishing', 'قواعد التوزيع']];
  for (const [hash, label] of adminPages) {
    await evaluate(`location.hash = '#/${hash}'`);
    await wait(650);
    check(`admin ${hash} renders`, await evaluate(`document.body.textContent.includes('${label}')`));
    check(`admin ${hash} no horizontal overflow @1440`, await evaluate('document.documentElement.scrollWidth <= innerWidth + 1'));
    await shot('admin-' + hash.replace(/[^a-z]+/g, '-') + '-1440.png');
    if (hash === 'analytics') {
      check('analytics demo flag visible', await evaluate(`document.body.textContent.includes('بيانات تجريبية')`));
      check('analytics exact seeded visits shown', await evaluate(`document.querySelector('[data-kpi=visits]').textContent === '4,820'`));
      check('analytics real pageviews wired', await evaluate(`Number(document.querySelector('[data-kpi=pageviews-real]').textContent.replace(/,/g,'')) > 0`));
    }
    if (hash === 'requests') check('browser-check submission in inbox', await evaluate(`document.body.textContent.includes('Browser Check (test)')`));
    if (hash === 'settings/mcp') check('mcp token value never shown', await evaluate(`!document.body.textContent.includes(${JSON.stringify(process.env.ADMIN_PASSWORD || '\u0000')}) && document.body.textContent.includes('/mcp/public')`));
  }
  /* real flows: calendar add-menu, blog review card, settings save */
  await evaluate(`location.hash = '#/calendar'`); await wait(600);
  await evaluate(`document.getElementById('cal-new').click()`); await wait(300);
  check('calendar add-menu opens (NX)', await evaluate(`document.querySelector('dialog').open && document.body.textContent.includes('موضوع مقال')`));
  await evaluate(`document.querySelector('[data-add="topic"]').click()`); await wait(300);
  check('calendar topic form opens', await evaluate(`!!document.getElementById('cal-form')`));
  await evaluate(`document.getElementById('cal-close').click()`);
  await evaluate(`location.hash = '#/settings/ai'`); await wait(600);
  await evaluate(`(() => { const t = document.querySelector('[name=knowledge]'); t.value = 'Browser-check approved knowledge.'; document.getElementById('ai-form').requestSubmit(); })()`);
  await wait(700);
  check('ai settings save toast', await evaluate(`document.body.textContent.includes('حُفظت إعدادات الذكاء الاصطناعي')`));
  for (const hash of ['overview', 'calendar', 'blog', 'social', 'requests', 'settings']) {
    await goto(BASE + '/admin/#/' + hash, 390, 844);
    await wait(600);
    check(`admin ${hash} no horizontal overflow @390`, await evaluate('document.documentElement.scrollWidth <= innerWidth + 1'));
    await shot(`admin-${hash}-390.png`);
  }

  check('zero console errors', consoleErrors.length === 0, consoleErrors.join(' | ').slice(0, 300));
  const failed = results.filter(([, ok]) => !ok).length;
  console.log(`\n${results.length - failed} passed, ${failed} failed`);
  chrome.kill();
  process.exit(failed ? 1 : 0);
}
main().catch(e => { console.error(e); process.exit(1); });
