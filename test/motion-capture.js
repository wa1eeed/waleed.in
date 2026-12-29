'use strict';
/* Motion proof capture: frame sequence of hero intro + pinned scroll
   transformation + intent switch, assembled with ffmpeg into
   screenshots/site-motion.mp4 and .gif. Local preview only.
   Usage: node test/motion-capture.js [baseUrl] */
const fs = require('fs');
const path = require('path');
const { spawn, execFileSync } = require('child_process');
const BASE = process.argv[2] || 'http://localhost:4173';
const SHOTS = path.join(__dirname, '..', 'screenshots');
const FRAMES = '/tmp/waleed-motion-frames';
fs.mkdirSync(SHOTS, { recursive: true });
fs.rmSync(FRAMES, { recursive: true, force: true });
fs.mkdirSync(FRAMES, { recursive: true });

async function main() {
  fs.mkdirSync('/tmp/waleed-chrome-profile2', { recursive: true });
  const chrome = spawn('/opt/hatch/bin/hatch-chromium-sandbox', [
    '--headless=new', '--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage',
    '--remote-debugging-pipe', '--user-data-dir=/tmp/waleed-chrome-profile2', 'about:blank'
  ], { stdio: ['ignore', 'ignore', 'ignore', 'pipe', 'pipe'] });
  const wait = ms => new Promise(r => setTimeout(r, ms));
  let seq = 0; const pending = new Map(); let buf = '';
  chrome.stdio[4].on('data', chunk => {
    buf += chunk.toString('utf8');
    let i;
    while ((i = buf.indexOf('\0')) >= 0) {
      const raw = buf.slice(0, i); buf = buf.slice(i + 1);
      if (!raw) continue;
      const msg = JSON.parse(raw);
      if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
      if (msg.method === 'Fetch.requestPaused' && global.__fulfill) global.__fulfill(msg.params);
    }
  });
  let cdp = (method, params = {}) => new Promise(resolve => {
    const id = ++seq; pending.set(id, resolve);
    chrome.stdio[3].write(JSON.stringify({ id, method, params }) + '\0');
  });
  const targets = await cdp('Target.getTargets');
  const attached = await cdp('Target.attachToTarget',
    { targetId: targets.result.targetInfos.find(t => t.type === 'page').targetId, flatten: true });
  const sessionId = attached.result.sessionId;
  cdp = (method, params = {}) => new Promise(resolve => {
    const id = ++seq; pending.set(id, resolve);
    chrome.stdio[3].write(JSON.stringify({ id, method, params, sessionId }) + '\0');
  });
  await cdp('Page.enable'); await cdp('Runtime.enable');
  global.__fulfill = async (p) => {
    try {
      const r = await fetch(p.request.url, { method: p.request.method, headers: p.request.headers,
        body: ['GET', 'HEAD'].includes(p.request.method) ? undefined : p.request.postData, redirect: 'manual' });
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
    return r.result?.result?.value;
  };
  let frame = 0;
  async function shot() {
    let r = await cdp('Page.captureScreenshot', { format: 'jpeg', quality: 72 });
    if (!r.result?.data) { await wait(350); r = await cdp('Page.captureScreenshot', { format: 'jpeg', quality: 72 }); }
    if (!r.result?.data) return;
    fs.writeFileSync(path.join(FRAMES, `f${String(frame++).padStart(3, '0')}.jpg`),
      Buffer.from(r.result.data, 'base64'));
  }
  async function capture(ms, step = 220) {
    const end = Date.now() + ms;
    while (Date.now() < end) { await shot(); await wait(step); }
  }

  await cdp('Emulation.setDeviceMetricsOverride', { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
  await cdp('Page.navigate', { url: BASE + '/en/' });
  await capture(3000);                       // hero + globe
  for (let y = 0; y <= 3600; y += 300) {     // scroll choreography + simulations
    await evaluate(`window.scrollTo(0, ${y})`);
    await wait(160); await shot();
  }
  await evaluate(`document.querySelector('[data-door-list]').scrollIntoView({block:'center'})`);
  await capture(900);
  await evaluate(`document.querySelector('[data-door="market-entry"]').click()`);
  await capture(1100);                       // door panel switch
  await cdp('Page.navigate', { url: BASE + '/en/agent/' });
  await wait(1800); await shot();
  await evaluate(`(() => { const i=document.getElementById('agentInput'); i.value='I want to partner on KYC verification in Saudi Arabia'; document.getElementById('agentForm').requestSubmit(); })()`);
  await capture(2200);                       // agent answer
  console.log('frames:', frame);

  /* reduced-motion still */
  await cdp('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await cdp('Page.navigate', { url: BASE + '/en/' });
  await wait(1600);
  const rm = await cdp('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(SHOTS, 'home-en-reduced-motion.png'), Buffer.from(rm.result.data, 'base64'));
  console.log('shot home-en-reduced-motion.png');
  chrome.kill();

  execFileSync('ffmpeg', ['-y', '-v', 'error', '-framerate', '5', '-i', path.join(FRAMES, 'f%03d.jpg'),
    '-vf', 'scale=960:600', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-movflags', '+faststart',
    path.join(SHOTS, 'site-motion.mp4')]);
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-framerate', '5', '-i', path.join(FRAMES, 'f%03d.jpg'),
    '-vf', 'scale=640:400:flags=lanczos,split[a][b];[a]palettegen=max_colors=128[p];[b][p]paletteuse=dither=bayer',
    path.join(SHOTS, 'site-motion.gif')]);
  for (const f of ['site-motion.mp4', 'site-motion.gif'])
    console.log(f, fs.statSync(path.join(SHOTS, f)).size, 'bytes');
  process.exit(0);
}
main().catch(e => { console.error(e); process.exit(1); });
