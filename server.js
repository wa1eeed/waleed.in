'use strict';
/* waleed.in: expert platform (Concept G2).
   English default, Arabic mirror. No public employment history, employers,
   or job titles anywhere in routes, files, agent answers, or MCP tools.
   Blog/social automation stops at Waleed's approval gate; the
   scheduled executor only publishes already-approved scheduled items
   (social stays a labelled simulation). Email goes through Resend
   only when Waleed configures it in الإعدادات ← البريد.
   Production: Coolify container + embedded SQLite on the /app/data
   persistent volume (docs/ARCHITECTURE.md). */
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const store = require('./lib/store');
const views = require('./lib/views');
const agent = require('./lib/agent');
const mcp = require('./lib/mcp');
const llm = require('./lib/llm');
const mail = require('./lib/mail');
const { notify } = require('./lib/notifications');
const { runDue } = require('./lib/executor');
const contentOps = require('./lib/content-ops');
const analytics = require('./lib/analytics');
const agentRate = new Map(); // ip -> [timestamps], 1h window
const { qrSvg } = require('./lib/qr');

const PORT = process.env.PORT || 4173;
const SITE_URL = process.env.SITE_URL || 'https://waleed.in';
const ADMIN_USERS = [process.env.ADMIN_USERNAME, process.env.ADMIN_USER, 'w@waleed.in']
  .filter(Boolean).map(v => String(v).trim().toLowerCase());
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '';
const SESSION_SECRET = process.env.SESSION_SECRET || '';
if (!ADMIN_PASSWORD || !SESSION_SECRET) { console.error('ADMIN_PASSWORD and SESSION_SECRET must be set via environment variables'); process.exit(1); }
const PUBLIC = path.join(__dirname, 'public');
const EXPERT_TITLE = 'Co-founder of NX Solutions; product, operations and transformation leadership';
const QR_TITLE = 'Expert - Platforms and Trust';

const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2',
  '.json': 'application/json; charset=utf-8', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml; charset=utf-8' };

const db = () => store.load();
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function send(res, status, body, type = 'text/html; charset=utf-8', headers = {}) {
  res.writeHead(status, { 'Content-Type': type, 'X-Content-Type-Options': 'nosniff', ...headers });
  res.end(body);
}
const sendJson = (res, status, obj) => send(res, status, JSON.stringify(obj), 'application/json; charset=utf-8');
const redirect = (res, status, location) => { res.writeHead(status, { Location: location }); res.end(); };
function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', c => { data += c; if (data.length > 1e6) req.destroy(); });
    req.on('end', () => { try { resolve(data ? JSON.parse(data) : {}); } catch { reject(new Error('bad json')); } });
    req.on('error', reject);
  });
}

function readRaw(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', c => { data += c; if (data.length > 1e6) req.destroy(); });
    req.on('end', () => resolve(data));
    req.on('error', reject);
  });
}
/* Settings as the admin may see them: mail secrets replaced by masked
   status, never the encrypted blobs. */
function publicSettings(d) {
  return { ...d.settings, mail: mail.publicMailSettings(d, SITE_URL) };
}
function recordMailEvent(d, ev) {
  d.mailEvents = Array.isArray(d.mailEvents) ? d.mailEvents : [];
  d.mailEvents.unshift({ id: store.id(), at: new Date().toISOString(), ...ev });
  if (d.mailEvents.length > 200) d.mailEvents = d.mailEvents.slice(0, 200);
}

/* ---------- auth (preview gate) ---------- */
function sessionToken() {
  return crypto.createHmac('sha256', SESSION_SECRET).update(ADMIN_USERS[0] || 'w@waleed.in').digest('hex');
}
function isAuthed(req) {
  const cookie = req.headers.cookie || '';
  const m = cookie.match(/(?:^|;\s*)waleed_admin=([a-f0-9]+)/);
  if (!m) return false;
  const expected = sessionToken();
  return m[1].length === expected.length && crypto.timingSafeEqual(Buffer.from(m[1]), Buffer.from(expected));
}

/* ---------- vCard / QR ----------
   TITLE is an expertise line, never a job title. ORG is NX. */
function vCard(full = true) {
  const p = db().settings.profile;
  const lines = ['BEGIN:VCARD', 'VERSION:3.0',
    `N:${p.nameEn.split(' ').slice(1).join(' ')};${p.nameEn.split(' ')[0]};;;`,
    `FN:${p.nameEn}`,
    `TITLE:${QR_TITLE}`,
    'ORG:NX',
    `TEL;TYPE=CELL:${p.phone}`,
    `EMAIL;TYPE=WORK:${p.email}`,
    `URL:${SITE_URL}`];
  if (full) lines.push(`ADR;TYPE=WORK:;;${String(p.cityEn || 'Riyadh').split(',')[0]};;;Saudi Arabia`,
    'NOTE:Co-founder of NX Solutions. Expertise: product, operations and transformation leadership; platforms, integration, modernisation and scale; trust, compliance, payments and open banking (KYC, KYB, KYA); automation and the agent economy.');
  lines.push('END:VCARD');
  return lines.join('\r\n') + '\r\n';
}
function qrPayload() {
  // Compact vCard so the QR stays scannable at a comfortable size;
  // the downloadable .vcf carries the full fields.
  const p = db().settings.profile;
  return ['BEGIN:VCARD', 'VERSION:3.0', `FN:${p.nameEn}`, `TITLE:${QR_TITLE}`,
    'ORG:NX', `TEL:${p.phone}`, `EMAIL:${p.email}`, `URL:${SITE_URL}`, 'END:VCARD'].join('\r\n');
}

/* ---------- SEO / AEO / GEO files ----------
   Capabilities, projects, doors and published blog only.
   No employers, job titles, or employment history in any of these. */
function publicPaths() {
  const paths = [];
  for (const lang of ['en', 'ar']) {
    paths.push(`/${lang}/`, `/${lang}/capabilities/`,
      ...agent.capabilities().map(c => `/${lang}/capabilities/${c.id}/`),
      `/${lang}/projects/`, `/${lang}/blog/`,
      ...db().articles.filter(a => a.status === 'published' && a.lang === lang).map(a => `/${lang}/blog/${a.slug}/`),
      `/${lang}/partner/`, `/${lang}/agent/`, `/${lang}/contact/`);
  }
  return paths;
}
function sitemap() {
  const urls = publicPaths().map(p => {
    const other = p.startsWith('/en/') ? p.replace('/en/', '/ar/') : p.replace('/ar/', '/en/');
    return `  <url><loc>${SITE_URL}${p}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${SITE_URL}${p.startsWith('/en/') ? p : other}"/>
    <xhtml:link rel="alternate" hreflang="ar" href="${SITE_URL}${p.startsWith('/ar/') ? p : other}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}${p.startsWith('/en/') ? p : other}"/>
  </url>`;
  }).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>`;
}
const robots = () => `User-agent: *
Allow: /
Disallow: /admin/
Disallow: /api/
Disallow: /mcp/private

# AI search engines and agents are welcome to read the structured profile:
# ${SITE_URL}/llms.txt
# ${SITE_URL}/llms-full.txt
# ${SITE_URL}/resume.json
# Public agent tools (MCP): ${SITE_URL}/mcp/public

Sitemap: ${SITE_URL}/sitemap.xml
`;
const humans = () => `/* TEAM */
Waleed Al Harbi, ${EXPERT_TITLE}. Based in Riyadh, Saudi Arabia.
Contact: w@waleed.in

/* SITE */
Built with HTML5, CSS and JavaScript. English first, and every page has an Arabic version.
Agent access: ${SITE_URL}/mcp/public
`;
function llms(full) {
  const p = db().settings.profile;
  const prof = agent.profile();
  const caps = agent.capabilities();
  const published = db().articles.filter(a => a.status === 'published')
    .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
  const head = `# Waleed Al Harbi

> ${prof.heroBio.en}
>
> ${prof.positioning.en}

This file is a plain summary for AI search engines and agents. The site itself has the full picture, in English and Arabic.

## Key facts
- Name: Waleed Al Harbi (وليد الحربي)
- Expertise: ${EXPERT_TITLE}
- Based in: Riyadh, Saudi Arabia. Works across Saudi Arabia and the Gulf. Opportunities come in through this site; serious ones are welcome
- Languages: Arabic (native), English (fluent)
- Contact: ${p.email}. You can also use the classified contact form at ${SITE_URL}/en/contact/

## Areas of expertise
${caps.map(c => `- ${c.name.en}: ${c.tagline.en.replace(/\.$/, '')}. ${SITE_URL}/en/capabilities/${c.id}/`).join('\n')}

## Fields of expertise
${agent.expertiseFields().map(f => `- ${f.en}`).join('\n')}

## Capabilities in full
${agent.capabilityThemes().map(f => `- ${f.en}`).join('\n')}

## Sectors he has worked in (context, not offers)
${agent.sectors().map(x => `- ${x.name.en}: ${x.note.en}`).join('\n')}

## Projects
${agent.projects().map(pr => `- ${pr.name.en}: ${pr.tagline.en}`).join('\n')}

## Collaboration and opportunities he considers
${agent.doors().map(d => `- ${d.name.en}: ${d.headline.en.replace(/\.$/, '')}. Introduce at ${SITE_URL}/en/contact/?intent=${d.id}`).join('\n')}

## Now
${agent.nowItems(db().settings, 'en').map(n => `- ${n}`).join('\n')}

## Pages
- Home (EN): ${SITE_URL}/en/ · Home (AR): ${SITE_URL}/ar/
- Areas of expertise: ${SITE_URL}/en/capabilities/
- Projects: ${SITE_URL}/en/projects/
- Blog: ${SITE_URL}/en/blog/
- Collaboration and Opportunities: ${SITE_URL}/en/partner/
- Agent: ${SITE_URL}/en/agent/
- Contact (QR business card + classified form): ${SITE_URL}/en/contact/
- Machine-readable profile: ${SITE_URL}/resume.json
- Public agent tools (MCP): ${SITE_URL}/mcp/public
`;
  if (!full) return head;
  return head + `
## Areas of expertise in detail
${caps.map(c => `### ${c.name.en}\n${c.answer.en}\n${c.points.en.map(pt => `- ${pt}`).join('\n')}` +
    (c.proofProject ? `\nProject: ${c.proofProject}` : '') +
    (c.faq.length ? '\n' + c.faq.map(f => `Q: ${f.q.en}\nA: ${f.a.en}`).join('\n') : '')).join('\n\n')}

## Project detail
${agent.projects().map(pr => `### ${pr.name.en}\n${pr.tagline.en.replace(/\.$/, '')}. ${pr.body.en}`).join('\n\n')}

## Collaboration and opportunities in detail
${agent.doors().map(d => `### ${d.name.en}\n${d.headline.en.replace(/\.$/, '')}. ${d.body.en}`).join('\n\n')}

## Published articles
${published.length
    ? published.map(a => `- [${a.lang}] ${a.title}: ${agent.clean(a.answerSummary || a.summary || '')} (${SITE_URL}/${a.lang}/blog/${a.slug}/)`).join('\n')
    : '- Nothing published yet. Drafts wait for Waleed to approve them before they go out.'}

## Agent layer
People read this site and AI search engines index it. Agents can call it directly through
the public MCP tools at ${SITE_URL}/mcp/public: his areas of expertise, projects, published
articles and the opportunities he looks at. A request can be sent through those tools, but
only after the visitor has seen a summary of it and confirmed it.

The agent answers questions and helps a visitor judge whether there is a fit. It does not
commit Waleed Al Harbi to a salary, a price, acceptance or availability. To have a specific
opportunity looked at, introduce it through the site or ask the agent.
`;
}
/* Structured capability profile — deliberately NOT an employment history:
   no employers, job titles, or work timeline. The filename is kept because
   AI crawlers already look for it; the content is capabilities/projects/doors. */
function resumeJson() {
  const p = db().settings.profile;
  const prof = agent.profile();
  return {
    name: 'Waleed Al Harbi',
    nameAr: 'وليد الحربي',
    headline: EXPERT_TITLE,
    summary: prof.positioning.en,
    summaryAr: prof.positioning.ar,
    location: { city: 'Riyadh', country: 'Saudi Arabia', countryCode: 'SA' },
    contact: { email: p.email, url: SITE_URL,
      form: `${SITE_URL}/en/contact/`, vcard: `${SITE_URL}/waleed-al-harbi.vcf` },
    languages: [{ language: 'Arabic', fluency: 'Native' }, { language: 'English', fluency: 'Fluent' }],
    capabilities: agent.capabilities().map(c => ({
      id: c.id, name: c.name, tagline: c.tagline, answer: c.answer,
      points: c.points, evidence: c.evidence, proofProject: c.proofProject,
      url: `${SITE_URL}/en/capabilities/${c.id}/`
    })),
    projects: agent.projects().map(pr => ({
      id: pr.id, name: pr.name, tagline: pr.tagline, description: pr.body, capability: pr.capability
    })),
    sectors: agent.sectors(),
    expertiseFields: agent.expertiseFields(),
    partnershipPaths: agent.doors().map(d => ({
      id: d.id, name: d.name, headline: d.headline, body: d.body, cta: d.cta,
      start: `${SITE_URL}/en/contact/?intent=${d.id}`
    })),
    now: agent.nowItems(db().settings, 'en'),
    agent: { mcpPublic: `${SITE_URL}/mcp/public`, page: `${SITE_URL}/en/agent/` },
    profiles: [
      db().settings.social.x ? { network: 'X', username: db().settings.social.x, url: 'https://x.com/' + db().settings.social.x } : null,
      db().settings.social.instagram ? { network: 'Instagram', username: db().settings.social.instagram, url: 'https://instagram.com/' + db().settings.social.instagram } : null,
      db().settings.social.linkedin ? { network: 'LinkedIn', username: db().settings.social.linkedin, url: 'https://www.linkedin.com/in/' + db().settings.social.linkedin } : null
    ].filter(Boolean)
  };
}

/* ---------- validation / requests ---------- */
const INTENTS = ['leadership', 'venture', 'market-entry', 'transform', 'collaboration', 'media'];
const mapIntent = intent => store.LEGACY_INTENT_MAP[intent] || intent;
const contactHits = new Map();
function validateContact(b, ip) {
  const errors = [];
  if (b.website) errors.push('spam'); // honeypot
  if (!INTENTS.includes(mapIntent(b.intent))) errors.push('اختر نوعا صحيحا / Choose a valid type.');
  if (!b.name || String(b.name).trim().length < 2) errors.push('الاسم مطلوب / Name is required.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.email || '')) errors.push('بريد صحيح مطلوب / A valid email is required.');
  if (!b.message || String(b.message).trim().length < 10) errors.push('الرسالة قصيرة جدا / Message is too short.');
  const now = Date.now();
  const hits = (contactHits.get(ip) || []).filter(t => now - t < 60000);
  if (hits.length >= 5) errors.push('محاولات كثيرة، انتظر دقيقة / Too many attempts, wait a minute.');
  hits.push(now); contactHits.set(ip, hits);
  return errors;
}
/* NX request-detail parity: every request carries an event timeline
   (سجل الطلب) exactly like NX viewRequest: created, status, note,
   email out/in, follow-up, delete/restore. */
function reqEvent(item, kind, body, data) {
  item.events = item.events || [];
  item.events.push({ kind, body: body || '', data: data || null,
    actor: kind === 'created' || kind === 'email-in' ? 'system' : 'وليد',
    at: new Date().toISOString() });
}
/* Shared by the contact form and the public MCP submit_request tool. */
function createRequest(body, ip, source = 'contact-form') {
  const errors = validateContact(body, ip);
  if (errors.includes('spam')) return { errors, spam: true };
  if (errors.length) return { errors };
  const d = db();
  const ref = 'W-' + (d.requestSeq++);
  const item = { id: store.id(), ref, intent: mapIntent(body.intent),
    name: String(body.name).trim(), org: String(body.org || '').trim(),
    email: String(body.email).trim(), phone: String(body.phone || '').trim(),
    message: String(body.message).trim(), lang: body.lang === 'ar' ? 'ar' : 'en',
    status: 'new', notes: [], messages: [], events: [], demo: false, source,
    utm: (() => { const u = {}; if (body.utm && typeof body.utm === 'object')
      for (const k of ['utm_source','utm_medium','utm_campaign','utm_term','utm_content'])
        if (body.utm[k]) u[k] = String(body.utm[k]).slice(0, 120); return u; })(),
    referrerHost: String(body.referrerHost || '').slice(0, 120),
    pagePath: String(body.pagePath || '').slice(0, 200),
    createdAt: new Date().toISOString() };
  reqEvent(item, 'created');
  if (body.intent !== item.intent) item.originalIntent = body.intent;
  d.requests.unshift(item);
  notify(d, { type: 'request.new', title: 'طلب جديد ' + ref,
    body: `${item.name}${item.org ? ' — ' + item.org : ''}: ${item.message.slice(0, 120)}`,
    href: '#/requests/' + item.id });
  store.save();
  /* Optional owner email (Orbit تنبيه الطلب الجديد). Never in tests /
     stub transport; failure becomes a panel notification, not a
     failed submission. */
  const m = mail.mailSettings(d);
  if (m.notifyOnNewRequest !== false && m.notifyEmail && m.apiKeyEnc &&
      process.env.MAIL_TRANSPORT !== 'stub' && process.env.NODE_ENV !== 'test') {
    mail.sendMail(d, { to: m.notifyEmail,
      subject: `طلب جديد ${ref} — waleed.in`,
      text: `${item.name}${item.org ? ' (' + item.org + ')' : ''} <${item.email}>\n\n${item.message}\n\n${SITE_URL}/admin/#/requests/${item.id}` })
      .then(r => {
        if (!r.ok) {
          notify(db(), { type: 'mail.failure', title: 'فشل بريد تنبيه الطلب الجديد',
            body: r.error, href: '#/settings/email' });
          store.save();
        }
      }).catch(() => {});
  }
  return { ref, item };
}
function articlePublishGate(a) {
  const errors = [];
  if (!a.title) errors.push('العنوان مطلوب.');
  if (!/^[a-z0-9-]+$/.test(a.slug || '')) errors.push('الرابط slug بحروف إنجليزية صغيرة وشرطات فقط.');
  if (a.category && !['leadership', 'platforms', 'trust', 'agentic', 'general'].includes(a.category)) {
    errors.push('تصنيف المقال يجب أن يكون إحدى مجموعات الخبرة الأربع أو general.');
  }
  if (a.status === 'published' || a.status === 'scheduled') {
    if (!a.seoTitle) errors.push('بوابة النشر: عنوان SEO مطلوب.');
    if (!a.seoDescription) errors.push('بوابة النشر: وصف SEO مطلوب.');
    if (!a.answerSummary) errors.push('شرط النشر: ملخص الإجابة أولا (AEO) مطلوب.');
    if (!Array.isArray(a.faq) || a.faq.length < 2) errors.push('بوابة النشر: سؤالان شائعان على الأقل.');
    if (!a.body || a.body.trim().length < 200) errors.push('شرط النشر: نص المقال قصير جدا.');
  }
  return errors;
}

/* ---------- admin API (NX workflow, retained) ---------- */
async function adminApi(req, res, url) {
  const parts = url.pathname.replace('/api/admin/', '').split('/').filter(Boolean);
  const [resource, idPart, action] = parts;
  const d = db();
  const body = ['POST', 'PUT', 'PATCH'].includes(req.method) ? await readBody(req) : {};
  const coll = { calendar: 'calendar', articles: 'articles', social: 'social', requests: 'requests' }[resource];

  if (resource === 'content') {
    contentOps.ensure(d);
    if (idPart === 'guides' && req.method === 'GET' && !action)
      return sendJson(res, 200, { items: contentOps.GUIDE_KEYS.map(k => contentOps.publicGuide(d.settings.contentGuides[k])) });
    if (idPart === 'runs' && req.method === 'GET') {
      const stream = url.searchParams.get('stream') || '';
      const items = (d.contentRuns || []).filter(r => !stream || stream.split(',').includes(r.stream));
      return sendJson(res, 200, { items: items.slice(0, 100) });
    }
    if (idPart === 'share-links' && req.method === 'GET')
      return sendJson(res, 200, { items: (d.shareLinks || []).map(l => ({ ...l, shortUrl: SITE_URL + '/s/' + l.code,
        requests: d.requests.filter(r => !r.deletedAt && r.utm && r.utm.utm_source === l.source && r.utm.utm_campaign === l.campaign).length })) });
    if (idPart === 'guides' && action && contentOps.GUIDE_KEYS.includes(action)) {
      const g = d.settings.contentGuides[action];
      const sub = parts[3] || '';
      if (req.method === 'GET' && sub === 'versions')
        return sendJson(res, 200, { items: g.versions.slice().reverse() });
      if (req.method === 'PUT' && !sub) {
        const text = String(body.body || '').trim();
        if (!text) return sendJson(res, 400, { errors: ['نص التعليمات فارغ.'] });
        const cur = g.versions[g.versions.length - 1];
        if (body.expected_version !== undefined && Number(body.expected_version) !== cur.version)
          return sendJson(res, 409, { errors: ['تغيرت التعليمات منذ فتحها. حدث الصفحة ثم عدل.'] });
        g.versions.push({ version: cur.version + 1, body: text.slice(0, 30000),
          note: String(body.note || '').slice(0, 300), at: new Date().toISOString() });
        g.draft = null; store.save();
        return sendJson(res, 200, contentOps.publicGuide(g));
      }
      if (req.method === 'POST' && sub === 'propose') {
        const text = String(body.body || '').trim();
        if (!text) return sendJson(res, 400, { errors: ['نص المقترح فارغ.'] });
        g.draft = { body: text.slice(0, 30000), note: String(body.note || '').slice(0, 300), at: new Date().toISOString() };
        notify(d, { type: 'content.review', title: 'مقترح تعديل تعليمات ينتظر اعتمادك', body: g.title, href: '#/blog?tab=guides' });
        store.save(); return sendJson(res, 201, contentOps.publicGuide(g));
      }
      if (req.method === 'POST' && sub === 'decide') {
        if (!g.draft) return sendJson(res, 400, { errors: ['لا مقترح بانتظار القرار.'] });
        if (body.accept) {
          const cur = g.versions[g.versions.length - 1];
          g.versions.push({ version: cur.version + 1, body: g.draft.body, note: g.draft.note || 'مقترح معتمد', at: new Date().toISOString() });
        }
        g.draft = null; store.save();
        return sendJson(res, 200, contentOps.publicGuide(g));
      }
      if (req.method === 'POST' && sub === 'restore') {
        const v = g.versions.find(x => x.version === Number(body.version));
        if (!v) return sendJson(res, 404, { error: 'إصدار غير موجود' });
        const cur = g.versions[g.versions.length - 1];
        g.versions.push({ version: cur.version + 1, body: v.body, note: 'استرجاع الإصدار ' + v.version, at: new Date().toISOString() });
        store.save(); return sendJson(res, 200, contentOps.publicGuide(g));
      }
    }
    return sendJson(res, 404, { error: 'غير موجود' });
  }

  if (resource === 'logout' && req.method === 'POST') {
    res.writeHead(200, { 'Content-Type': 'application/json', 'Set-Cookie': 'waleed_admin=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax' });
    return res.end('{"ok":true}');
  }
  if (resource === 'settings' && idPart === 'mail') {
    if (req.method === 'GET') return sendJson(res, 200,
      { ...mail.publicMailSettings(d, SITE_URL), events: (d.mailEvents || []).slice(0, 25) });
    if (req.method === 'PUT') {
      const cur = mail.mailSettings(d);
      const next = { ...cur };
      for (const k of ['from', 'replyTo', 'customerFrom', 'inboundAddress', 'notifyEmail'])
        if (body[k] !== undefined) next[k] = String(body[k] || '').trim().slice(0, 200);
      if (body.notifyOnNewRequest !== undefined) next.notifyOnNewRequest = body.notifyOnNewRequest !== false;
      if (body.apiKey) next.apiKeyEnc = mail.encryptSecret(String(body.apiKey).trim());
      if (body.webhookSecret) next.webhookSecretEnc = mail.encryptSecret(String(body.webhookSecret).trim());
      if (body.clearKey) next.apiKeyEnc = '';
      if (body.clearWebhookSecret) next.webhookSecretEnc = '';
      d.settings.mail = next; store.save();
      return sendJson(res, 200, mail.publicMailSettings(d, SITE_URL));
    }
    if (req.method === 'POST' && action === 'test') {
      const m = mail.mailSettings(d);
      const to = String(body.to || m.notifyEmail || (d.settings.profile || {}).email || '').trim();
      const r = await mail.sendMail(d, { to,
        subject: 'رسالة اختبار من waleed.in',
        text: 'هذه رسالة اختبار من لوحة إدارة waleed.in. إرسال البريد عبر Resend يعمل.' });
      recordMailEvent(d, { type: r.ok ? 'test.sent' : 'test.failed', to,
        subject: 'رسالة اختبار من waleed.in', providerId: r.providerId || '', error: r.error || '' });
      if (!r.ok) notify(d, { type: 'mail.failure', title: 'فشلت رسالة الاختبار', body: r.error, href: '#/settings/email' });
      store.save();
      return r.ok ? sendJson(res, 200, { ok: true, to, providerId: r.providerId, stub: !!r.stub })
        : sendJson(res, 502, { ok: false, errors: [r.error] });
    }
    return sendJson(res, 405, { error: 'طريقة غير مدعومة' });
  }
  if (resource === 'notifications') {
    d.notifications = d.notifications || [];
    if (req.method === 'GET' && !idPart)
      return sendJson(res, 200, { items: d.notifications.slice(0, 100),
        unread: d.notifications.filter(n => !n.read).length });
    if (req.method === 'POST' && idPart === 'read-all') {
      d.notifications.forEach(n => { n.read = true; }); store.save();
      return sendJson(res, 200, { ok: true, unread: 0 });
    }
    if (req.method === 'POST' && idPart && action === 'read') {
      const n = d.notifications.find(x => x.id === idPart);
      if (!n) return sendJson(res, 404, { error: 'غير موجود' });
      n.read = true; store.save();
      return sendJson(res, 200, { ok: true, unread: d.notifications.filter(x => !x.read).length });
    }
    return sendJson(res, 405, { error: 'طريقة غير مدعومة' });
  }
  if (resource === 'mcp-keys') {
    d.mcpKeys = d.mcpKeys || [];
    if (req.method === 'GET' && !idPart)
      return sendJson(res, 200, { items: d.mcpKeys.map(mcp.publicKey),
        clients: mcp.CLIENTS, presets: mcp.PRESETS,
        executor: (d.settings.publishing || {}).executor || '' });
    if (req.method === 'POST' && !idPart) {
      const { plain, item } = mcp.createKey(d, { name: body.name, client: body.client,
        preset: body.preset, expiryDays: body.expiryDays });
      store.save();
      /* Plaintext shown once, in this response only; only its hash is stored. */
      return sendJson(res, 201, { key: plain, item: mcp.publicKey(item),
        endpoint: SITE_URL + '/mcp/private' });
    }
    const key = d.mcpKeys.find(k => k.id === idPart);
    if (!key) return sendJson(res, 404, { error: 'غير موجود' });
    if (req.method === 'POST' && action === 'test') {
      /* Real test, not a DB status check: HTTPS tools/list to the private
         MCP endpoint with the pasted key (or full connector URL), explicit
         User-Agent, clear failure stage. Plaintext is never stored/logged. */
      const pub = mcp.publicKey(key);
      if (!pub.active) return sendJson(res, 200, { ok: false, stage: 'inactive',
        error: key.revokedAt ? 'هذا المفتاح ملغى.' : 'هذا المفتاح منتهي.', item: pub });
      const result = await mcp.testPresentedKey(SITE_URL, body.key || '');
      return sendJson(res, 200, { ...result, item: pub });
    }
    if ((req.method === 'POST' && action === 'revoke') || req.method === 'DELETE') {
      key.revokedAt = new Date().toISOString(); store.save();
      return sendJson(res, 200, { ok: true, item: mcp.publicKey(key) });
    }
    return sendJson(res, 405, { error: 'طريقة غير مدعومة' });
  }
  if (resource === 'settings') {
    if (req.method === 'GET') return sendJson(res, 200, publicSettings(d));
    if (req.method === 'PUT') {
      /* Partial saves from each settings tab: only sent sections change.
         Secrets are never accepted here — tokens/keys live in env only. */
      const next = { ...d.settings };
      if (body.focus !== undefined) {
        const focus = body.focus === 'leadership' ? 'partnership' : body.focus;
        if (!['partnership', 'building', 'visibility'].includes(focus)) return sendJson(res, 400, { errors: ['حالة تركيز غير صحيحة.'] });
        next.focus = focus;
      }
      for (const k of ['profile', 'social', 'seo']) if (body[k]) next[k] = { ...d.settings[k], ...body[k] };
      if (Array.isArray(body.nowLog)) next.nowLog = body.nowLog;
      if (body.mcp) {
        const known = [...mcp.PUBLIC_TOOLS, ...mcp.PRIVATE_TOOLS].map(t => t.name);
        const disabled = Array.isArray(body.mcp.disabledTools) ? body.mcp.disabledTools.filter(t => known.includes(t)) : (d.settings.mcp || {}).disabledTools || [];
        next.mcp = { ...(d.settings.mcp || {}), publicEnabled: body.mcp.publicEnabled !== false,
          privateEnabled: body.mcp.privateEnabled !== false, disabledTools: disabled };
      }
      if (body.ai) {
        next.ai = { ...(d.settings.ai || {}),
          provider: String(body.ai.provider || '').slice(0, 80),
          model: String(body.ai.model || '').slice(0, 120),
          knowledge: String(body.ai.knowledge || '').slice(0, 20000),
          guardrails: { ...((d.settings.ai || {}).guardrails || {}), ...(body.ai.guardrails || {}) } };
        /* No-commitments guardrail is a rule, not a preference: cannot be off. */
        next.ai.guardrails.noCommitments = true;
        next.ai.guardrails.approvalGate = true;
      }
      if (body.publishing) {
        const cur = d.settings.publishing || {};
        const streams = { ...(cur.streams || {}) };
        for (const k of ['blog', 'blog_social', 'social']) {
          if (body.publishing.streams && body.publishing.streams[k]) {
            const st = body.publishing.streams[k];
            streams[k] = { enabled: st.enabled !== false,
              days: ['daily', 'sun-thu', 'fri-sat'].includes(st.days) ? st.days : 'sun-thu',
              time: /^\d{2}:\d{2}$/.test(st.time || '') ? st.time : '09:00' };
          }
        }
        next.publishing = { ...cur, streams,
          executor: body.publishing.executor !== undefined
            ? String(body.publishing.executor || '').trim().slice(0, 80) : (cur.executor || ''),
          approvalRequired: true, /* approval gate stays, as in NX */
          shareDelayHours: Math.min(168, Math.max(0, Number(body.publishing.shareDelayHours) || 0)),
          shareChannels: Array.isArray(body.publishing.shareChannels)
            ? body.publishing.shareChannels.filter(c => ['x', 'linkedin', 'instagram'].includes(c)) : (cur.shareChannels || []) };
      }
      d.settings = next;
      store.save(); return sendJson(res, 200, publicSettings(d));
    }
  }
  if (resource === 'system' && req.method === 'GET') {
    /* NX «الذكاء الاصطناعي والربط» status cards. Booleans only — the
       token/key values themselves never leave the environment. */
    const st = d.settings;
    return sendJson(res, 200, {
      siteUrl: SITE_URL,
      mcp: { publicEndpoint: SITE_URL + '/mcp/public', privateEndpoint: SITE_URL + '/mcp/private',
        publicEnabled: !st.mcp || st.mcp.publicEnabled !== false,
        privateEnabled: !st.mcp || st.mcp.privateEnabled !== false,
        privateTokenConfigured: !!process.env.MCP_PRIVATE_TOKEN,
        disabledTools: (st.mcp && st.mcp.disabledTools) || [],
        publicTools: mcp.PUBLIC_TOOLS.map(t => ({ name: t.name, description: t.description })),
        privateTools: mcp.PRIVATE_TOOLS.map(t => ({ name: t.name, description: t.description })) },
      ai: { provider: (st.ai && st.ai.provider) || '', model: (st.ai && st.ai.model) || '',
        apiKeyConfigured: !!(process.env.AI_API_KEY || process.env.OPENAI_API_KEY || process.env.ANTHROPIC_API_KEY),
        knowledgeChars: ((st.ai && st.ai.knowledge) || '').length },
      mail: mail.publicMailSettings(d, SITE_URL),
      mcpKeys: { total: (d.mcpKeys || []).length,
        active: (d.mcpKeys || []).filter(k => mcp.publicKey(k).active).length,
        used: (d.mcpKeys || []).filter(k => mcp.publicKey(k).active && k.lastUsedAt).length,
        blogActive: (d.mcpKeys || []).filter(k => mcp.publicKey(k).active && k.preset !== 'read_only').length },
      executor: (st.publishing || {}).executor || '',
      notificationsUnread: (d.notifications || []).filter(n => !n.read).length,
      channels: ['x', 'linkedin', 'instagram'].map(k => ({ channel: k,
        handle: (st.social || {})[k] || '', connected: !!((st.connections || {})[k] || {}).connected })),
      counts: { articles: d.articles.length, published: d.articles.filter(a => a.status === 'published').length,
        socialReview: d.social.filter(x => x.status === 'review').length,
        requestsNew: d.requests.filter(r => r.status === 'new' && !r.deletedAt).length,
        pageEvents: (d.pageEvents || []).length }
    });
  }
  if (resource === 'analytics' && req.method === 'GET') {
    if (idPart === 'visitors' && action) return sendJson(res, 200, analytics.visitorJourney(d, decodeURIComponent(action)));
    const out = analytics.overview(d, Object.fromEntries(url.searchParams));
    out.shareLinks = out.shareLinks.map(l => ({ ...l, shortUrl: SITE_URL + '/s/' + l.code }));
    return sendJson(res, 200, out);
  }
  if (resource === 'statistics' && req.method === 'GET') {
    const byIntent = {};
    for (const i of INTENTS) byIntent[i] = d.requests.filter(r => mapIntent(r.intent) === i).length;
    const byStatus = {};
    for (const r of d.requests) byStatus[r.status] = (byStatus[r.status] || 0) + 1;
    /* Real local measurement: pageEvents recorded server-side (path/lang/
       referrer host/UTM only). Demo figures stay separate and flagged. */
    const days = [7, 14, 30].includes(Number(url.searchParams.get('days')))
      ? Number(url.searchParams.get('days')) : 30;
    const events = d.pageEvents || [];
    const since = Date.now() - days * 864e5;
    const recent = events.filter(e => new Date(e.at) >= since);
    const pageCount = {}, refCount = {}, dayCount = {}, attrCount = {};
    for (const e of recent) {
      pageCount[e.path] = (pageCount[e.path] || 0) + 1;
      refCount[e.ref || 'Direct'] = (refCount[e.ref || 'Direct'] || 0) + 1;
      const day = String(e.at).slice(0, 10); dayCount[day] = (dayCount[day] || 0) + 1;
      const utm = e.utm || {};
      const source = utm.source || e.refParam || e.ref || 'Direct';
      const key = [source, utm.medium || '', utm.campaign || ''].join('|');
      attrCount[key] = (attrCount[key] || 0) + 1;
    }
    const series = Array.from({ length: days }, (_, i) => {
      const day = new Date(Date.now() - (days - 1 - i) * 864e5).toISOString().slice(0, 10);
      return { day, views: dayCount[day] || 0 };
    });
    /* Visitor journey, approximated: same-day consecutive page events in
       recorded order (no visitor identity is stored, so this is a
       labelled approximation, as in the Orbit journey summary). */
    const sorted = recent.slice().sort((a, b) => new Date(a.at) - new Date(b.at));
    const pathCount = {}, entryCount = {};
    for (let i = 0; i < sorted.length; i++) {
      const e = sorted[i], prev = sorted[i - 1];
      if (!prev || String(prev.at).slice(0, 10) !== String(e.at).slice(0, 10))
        entryCount[e.path] = (entryCount[e.path] || 0) + 1;
      else if (prev.path !== e.path) {
        const k = prev.path + ' → ' + e.path;
        pathCount[k] = (pathCount[k] || 0) + 1;
      }
    }
    const journey = {
      approximate: true,
      note: 'تقريبي: أحداث صفحات متتالية في نفس اليوم بترتيب تسجيلها، دون هوية زائر.',
      entries: Object.entries(entryCount).map(([path, visits]) => ({ path, visits }))
        .sort((a, b) => b.visits - a.visits).slice(0, 5),
      paths: Object.entries(pathCount).map(([path, visits]) => {
        const [from, to] = path.split(' → '); return { from, to, visits };
      }).sort((a, b) => b.visits - a.visits).slice(0, 20)
    };
    const countBy = (list) => list.reduce((m, x) => (m[x.status] = (m[x.status] || 0) + 1, m), {});
    return sendJson(res, 200, { ...d.statsDemo, requestsTotal: d.requests.filter(r => !r.deletedAt).length, requestsByIntent: byIntent,
      real: { rangeDays: days, pageViews: recent.length, pageViews30d: recent.length,
        pageViewsTotal: events.length,
        topPages: Object.entries(pageCount).map(([path, views]) => ({ path, views })).sort((a, b) => b.views - a.views).slice(0, 10),
        sources: Object.entries(refCount).map(([name, visits]) => ({ name, visits })).sort((a, b) => b.visits - a.visits),
        attribution: Object.entries(attrCount).map(([k, visits]) => {
          const [source, medium, campaign] = k.split('|');
          return { source, medium, campaign, visits };
        }).sort((a, b) => b.visits - a.visits),
        journey, days: series, days14: series.slice(-14), requestsByStatus: byStatus,
        articlesByStatus: countBy(d.articles), socialByStatus: countBy(d.social),
        calendarByStatus: countBy(d.calendar),
        publishedArticles: d.articles.filter(a => a.status === 'published').length,
        shareLinks: (d.shareLinks || []).map(l => ({ ...l, shortUrl: SITE_URL + '/s/' + l.code,
          requests: d.requests.filter(r => !r.deletedAt && r.utm && r.utm.utm_source === l.source && r.utm.utm_campaign === l.campaign).length })) } });
  }
  if (resource === 'media') {
    /* NX مكتبة الصور والمقاطع, personal-site scale: built-in public/img
       assets (read-only) + uploads in DATA_DIR/media (served at /media/). */
    const mediaDir = path.join(store.DATA_DIR, 'media');
    if (req.method === 'GET') {
      const builtin = fs.readdirSync(path.join(PUBLIC, 'img'))
        .filter(f => /\.(png|jpe?g|webp|svg)$/i.test(f))
        .map(f => ({ name: f, url: '/img/' + f, builtin: true,
          size: fs.statSync(path.join(PUBLIC, 'img', f)).size }));
      fs.mkdirSync(mediaDir, { recursive: true });
      const uploads = fs.readdirSync(mediaDir)
        .filter(f => /\.(png|jpe?g|webp|svg)$/i.test(f))
        .map(f => ({ name: f, url: '/media/' + f, builtin: false,
          size: fs.statSync(path.join(mediaDir, f)).size }));
      return sendJson(res, 200, [...uploads, ...builtin]);
    }
    if (req.method === 'POST') {
      const m = String(body.dataUrl || '').match(/^data:image\/(png|jpeg|webp|svg\+xml);base64,([A-Za-z0-9+/=]+)$/);
      if (!m) return sendJson(res, 400, { errors: ['صورة غير صالحة. PNG أو JPG أو WebP أو SVG فقط.'] });
      const buf = Buffer.from(m[2], 'base64');
      if (buf.length > 3 * 1024 * 1024) return sendJson(res, 400, { errors: ['الصورة أكبر من 3MB.'] });
      const ext = { png: '.png', jpeg: '.jpg', webp: '.webp', 'svg+xml': '.svg' }[m[1]];
      const base = path.basename(String(body.name || 'image'), path.extname(String(body.name || '')))
        .replace(/[^a-zA-Z0-9-_]+/g, '-').slice(0, 60) || 'image';
      fs.mkdirSync(mediaDir, { recursive: true });
      let name = base + ext, n = 1;
      while (fs.existsSync(path.join(mediaDir, name))) name = `${base}-${++n}${ext}`;
      fs.writeFileSync(path.join(mediaDir, name), buf);
      return sendJson(res, 201, { name, url: '/media/' + name, builtin: false, size: buf.length });
    }
    if (req.method === 'DELETE' && idPart) {
      const file = path.join(mediaDir, path.basename(decodeURIComponent(idPart)));
      if (!file.startsWith(mediaDir) || !fs.existsSync(file)) return sendJson(res, 404, { error: 'غير موجود' });
      fs.unlinkSync(file);
      return sendJson(res, 200, { ok: true });
    }
    return sendJson(res, 405, { error: 'طريقة غير مدعومة' });
  }
  if (!coll) return sendJson(res, 404, { error: 'غير موجود' });
  const list = d[coll];

  if (req.method === 'GET' && !idPart) {
    let out = list.slice();
    if (resource === 'requests') {
      const status = url.searchParams.get('status'), intent = url.searchParams.get('intent'), q = (url.searchParams.get('q') || '').toLowerCase();
      out = url.searchParams.get('deleted') === '1' ? out.filter(r => r.deletedAt) : out.filter(r => !r.deletedAt);
      if (status) out = out.filter(r => r.status === status);
      if (intent) out = out.filter(r => mapIntent(r.intent) === mapIntent(intent));
      if (q) out = out.filter(r => [r.name, r.org, r.message, r.email, r.ref].join(' ').toLowerCase().includes(q));
      out.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }
    return sendJson(res, 200, out);
  }
  if (req.method === 'GET' && idPart) {
    const item = list.find(x => x.id === idPart);
    if (!item) return sendJson(res, 404, { error: 'غير موجود' });
    if (resource === 'requests') {
      const m = mail.mailSettings(d);
      const otherRequests = d.requests.filter(r => r.id !== item.id && !r.deletedAt &&
        ((item.email && r.email === item.email) || (item.phone && r.phone === item.phone)))
        .map(r => ({ id: r.id, ref: r.ref, intent: r.intent, status: r.status, createdAt: r.createdAt }));
      const stub = process.env.MAIL_TRANSPORT === 'stub';
      return sendJson(res, 200, { ...item, otherRequests,
        canEmail: !!(m.apiKeyEnc && (m.customerFrom || m.from)) || stub,
        /* Why reply-from-panel may be off, so the page can say the one
           missing step instead of hiding the reply box (NX parity:
           compose always visible; sending needs Resend configured). */
        mailSetup: { configured: !!(m.apiKeyEnc && (m.customerFrom || m.from)) || stub,
          hasKey: !!m.apiKeyEnc || stub, hasFrom: !!(m.customerFrom || m.from) || stub,
          from: m.customerFrom || m.from || '' } });
    }
    return sendJson(res, 200, item);
  }
  if (req.method === 'POST' && !idPart) {
    if (resource === 'articles') {
      body.category = body.category || body.pillar || 'general';
      const errors = articlePublishGate(body);
      if (d.articles.some(a => a.slug === body.slug)) errors.push('هذا الرابط مستخدم في مقال آخر.');
      if (errors.length) return sendJson(res, 400, { errors });
      body.publishedAt = body.status === 'published' ? new Date().toISOString() : null;
    }
    const item = { id: store.id(), createdAt: new Date().toISOString(), ...body };
    list.unshift(item);
    if (item.status === 'review' && (resource === 'articles' || resource === 'social'))
      notify(d, { type: 'content.review',
        title: resource === 'articles' ? 'مقال ينتظر اعتمادك' : 'منشور ينتظر اعتمادك',
        body: String(item.title || item.text || '').slice(0, 120),
        href: resource === 'articles' ? '#/blog' : '#/social' });
    store.save();
    return sendJson(res, 201, item);
  }
  const item = list.find(x => x.id === idPart);
  if (!item) return sendJson(res, 404, { error: 'غير موجود' });

  if (req.method === 'POST' && action) {
    // social approval-gate workflow; publishing is SIMULATED in preview
    if (resource === 'social' && action === 'approve') {
      if (item.status !== 'review') return sendJson(res, 400, { errors: ['الاعتماد من حالة «ينتظر اعتمادك» فقط.'] });
      item.status = 'approved'; item.approvedBy = 'Waleed (preview)'; item.approvedAt = new Date().toISOString();
      contentOps.logRun(d, { stream: item.origin === 'article-share' ? 'blog_social' : 'social', status: 'approved', origin: 'manual', title: String(item.text||'').slice(0,120), report: 'اعتمد وليد المنشور من اللوحة.' });
    } else if (resource === 'social' && action === 'schedule') {
      if (item.status !== 'approved') return sendJson(res, 400, { errors: ['الجدولة بعد الاعتماد فقط.'] });
      item.status = 'scheduled';
      contentOps.logRun(d, { stream: item.origin === 'article-share' ? 'blog_social' : 'social', status: 'scheduled', origin: 'manual', title: String(item.text||'').slice(0,120), report: 'جدول وليد المنشور المعتمد.' });
    } else if (resource === 'social' && action === 'publish-simulated') {
      if (item.status !== 'scheduled') return sendJson(res, 400, { errors: ['النشر بعد الجدولة فقط.'] });
      item.status = 'published_simulated'; item.publishedAt = new Date().toISOString();
      item.simulated = true;
      contentOps.logRun(d, { stream: item.origin === 'article-share' ? 'blog_social' : 'social', status: 'published', origin: 'manual', title: String(item.text||'').slice(0,120), report: 'نشر يدوي من اللوحة (محاكاة معلمة).' });
    } else if (resource === 'articles' && action === 'approve') {
      /* NX review card: اعتماد publishes (gate enforced) or schedules. */
      if (item.status !== 'review' && item.status !== 'draft') return sendJson(res, 400, { errors: ['الاعتماد من المسودة أو بانتظار الاعتماد فقط.'] });
      const target = item.scheduledAt && new Date(item.scheduledAt) > new Date() ? 'scheduled' : 'published';
      const errors = articlePublishGate({ ...item, status: target });
      if (errors.length) return sendJson(res, 400, { errors });
      item.status = target;
      if (target === 'published') item.publishedAt = new Date().toISOString();
      contentOps.logRun(d, { stream: 'blog', status: target, origin: 'manual', title: item.title, report: target === 'published' ? 'اعتمد وليد المقال ونشره من اللوحة.' : 'اعتمد وليد المقال وجدوله من اللوحة.' });
    } else if (resource === 'articles' && action === 'return') {
      if (!['review', 'scheduled'].includes(item.status)) return sendJson(res, 400, { errors: ['الإعادة من بانتظار الاعتماد أو المجدول فقط.'] });
      item.status = 'draft'; item.reviewNote = String(body.note || '').slice(0, 1000);
      contentOps.logRun(d, { stream: 'blog', status: 'returned', origin: 'manual', title: item.title, report: 'أعاد وليد المقال للتعديل.' });
    } else if (resource === 'articles' && action === 'share') {
      /* NX «النشر في السوشال»: queue share posts for approval, never direct. */
      if (item.status !== 'published') return sendJson(res, 400, { errors: ['المشاركة بعد نشر المقال فقط.'] });
      const channels = (Array.isArray(body.channels) ? body.channels : ['x', 'linkedin', 'instagram'])
        .filter(c => ['x', 'linkedin', 'instagram'].includes(c));
      const delayH = Number((d.settings.publishing || {}).shareDelayHours) || 0;
      const made = channels.map(ch => {
        const post = { id: store.id(), createdAt: new Date().toISOString(), channel: ch, status: 'review',
          origin: 'article-share', articleSlug: item.slug, articleId: item.id,
          text: `${item.title} ${contentOps.trackedShare(d, { path: `/${item.lang}/blog/${item.slug}/`, channel: ch, siteUrl: SITE_URL }).shortUrl}`,
          variants: { x: '', linkedin: '', instagram: '' },
          scheduledAt: new Date(Date.now() + delayH * 36e5).toISOString(), approvedBy: null };
        d.social.unshift(post); return post.id;
      });
      contentOps.logRun(d, { stream: 'blog_social', status: 'queued', origin: 'manual', title: item.title, report: 'جهزت منشورات مشاركة المقال بروابط متتبعة، وتنتظر اعتماد وليد.' });
      notify(d, { type: 'content.review', title: 'منشورات مشاركة تنتظر اعتمادك',
        body: item.title, href: '#/blog?tab=social' });
      store.save(); return sendJson(res, 201, { ok: true, created: made });
    } else if (resource === 'social' && action === 'cancel') {
      /* NX ctPostDialog إلغاء المنشور: cancel from editable states. */
      if (!['review', 'approved', 'scheduled', 'drafting'].includes(item.status))
        return sendJson(res, 400, { errors: ['الإلغاء من بانتظار الاعتماد أو المعتمد أو المجدول فقط.'] });
      item.status = 'cancelled'; item.approvedBy = null; item.approvedAt = null;
      contentOps.logRun(d, { stream: item.origin === 'article-share' ? 'blog_social' : 'social', status: 'cancelled', origin: 'manual', title: String(item.text||'').slice(0,120), report: 'ألغي المنشور من اللوحة.' });
    } else if (resource === 'social' && action === 'return') {
      if (!['review', 'approved', 'scheduled'].includes(item.status)) return sendJson(res, 400, { errors: ['الرفض من بانتظار الاعتماد أو المعتمد أو المجدول فقط.'] });
      item.status = 'drafting'; item.reviewNote = String(body.note || '').slice(0, 1000);
      item.approvedBy = null; item.approvedAt = null;
    } else if (resource === 'requests' && action === 'email') {
      const text = String(body.body || '').trim();
      if (!text) return sendJson(res, 400, { errors: ['نص الرسالة فارغ.'] });
      const m = mail.mailSettings(d);
      /* Not configured: refuse plainly, record nothing. A failed-message
         record here would look like a send attempt that never happened. */
      if (process.env.MAIL_TRANSPORT !== 'stub' && !(m.apiKeyEnc && (m.customerFrom || m.from)))
        return sendJson(res, 409, { ok: false, setupRequired: true, errors: [
          'البريد من اللوحة غير مفعّل بعد: ' +
          (!m.apiKeyEnc ? 'مفتاح Resend غير مضاف. ' : '') +
          (!(m.customerFrom || m.from) ? 'بريد المرسل غير مضاف. ' : '') +
          'أكمله في الإعدادات ← البريد، أو رد من بريدك مباشرة وسجل الرد هنا.'] });
      if (!item.email) return sendJson(res, 400, { errors: ['صاحب الطلب لم يترك بريدا إلكترونيا.'] });
      const subject = String(body.subject || '').trim() ||
        `Re: ${item.ref} — waleed.in`;
      const fullSubject = subject.includes(item.ref) ? subject : `${subject} [${item.ref}]`;
      const r = await mail.sendMail(d, { from: m.customerFrom || m.from, to: item.email,
        subject: fullSubject, text, replyTo: m.inboundAddress || m.replyTo || undefined });
      item.messages = item.messages || [];
      const msg = { id: store.id(), direction: 'out', from: m.customerFrom || m.from,
        to: item.email, subject: fullSubject, body: text,
        providerId: r.providerId || '', status: r.ok ? 'sent' : 'failed',
        error: r.error || '', at: new Date().toISOString() };
      item.messages.push(msg);
      recordMailEvent(d, { type: r.ok ? 'email.sent' : 'email.failed', to: item.email,
        subject: fullSubject, providerId: msg.providerId, requestRef: item.ref, error: msg.error });
      reqEvent(item, 'email-out', text.slice(0, 200));
      if (r.ok && item.status === 'new') { reqEvent(item, 'status', '', { from: 'new', to: 'replied' }); item.status = 'replied'; }
      if (!r.ok) notify(d, { type: 'mail.failure', title: 'فشل بريد إلى صاحب طلب ' + item.ref,
        body: r.error, href: '#/requests/' + item.id });
      store.save();
      return r.ok ? sendJson(res, 201, { ok: true, message: msg, request: item })
        : sendJson(res, 502, { ok: false, errors: [r.error], message: msg });
    } else if (resource === 'requests' && action === 'email-manual') {
      /* Reply sent from Waleed's own mail app (mailto fallback while
         Resend is unconfigured): log it in the thread honestly as
         manual, never as panel-sent. */
      const text = String(body.body || '').trim();
      if (!text) return sendJson(res, 400, { errors: ['نص الرسالة فارغ.'] });
      const subject = String(body.subject || '').trim() || `Re: ${item.ref} — waleed.in`;
      const fullSubject = subject.includes(item.ref) ? subject : `${subject} [${item.ref}]`;
      item.messages = item.messages || [];
      const msg = { id: store.id(), direction: 'out', from: '', to: item.email || '',
        subject: fullSubject, body: text, providerId: '', status: 'manual',
        error: '', at: new Date().toISOString() };
      item.messages.push(msg);
      reqEvent(item, 'email-out', text.slice(0, 200));
      if (item.status === 'new') { reqEvent(item, 'status', '', { from: 'new', to: 'replied' }); item.status = 'replied'; }
      store.save();
      return sendJson(res, 201, { ok: true, message: msg, request: item });
    } else if (resource === 'requests' && action === 'notes') {
      if (!body.body || !String(body.body).trim()) return sendJson(res, 400, { errors: ['الملاحظة فارغة.'] });
      item.notes = item.notes || [];
      item.notes.push({ body: String(body.body).trim(), at: new Date().toISOString() });
      reqEvent(item, 'note', String(body.body).trim());
    } else if (resource === 'requests' && action === 'seen') {
      item.replyUnreadAt = null;
    } else if (resource === 'requests' && action === 'delete') {
      item.deletedAt = new Date().toISOString(); reqEvent(item, 'delete');
    } else if (resource === 'requests' && action === 'restore') {
      item.deletedAt = null; reqEvent(item, 'restore');
    } else return sendJson(res, 404, { error: 'إجراء غير معروف' });
    store.save(); return sendJson(res, 200, item);
  }
  if (req.method === 'PUT') {
    const merged = { ...item, ...body, id: item.id };
    if (resource === 'articles') {
      merged.category = merged.category || merged.pillar || 'general';
      const errors = articlePublishGate(merged);
      if (d.articles.some(a => a.slug === merged.slug && a.id !== item.id)) errors.push('هذا الرابط مستخدم في مقال آخر.');
      if (errors.length) return sendJson(res, 400, { errors });
      if (merged.status === 'published' && !merged.publishedAt) merged.publishedAt = new Date().toISOString();
    }
    if (resource === 'social' && ['published_simulated', 'cancelled'].includes(item.status)) {
      return sendJson(res, 400, { errors: ['المنشور المنشور أو الملغي لا يعدل.'] });
    }
    if (resource === 'social' && ['approved', 'scheduled', 'published_simulated'].includes(merged.status) && merged.status !== item.status) {
      return sendJson(res, 400, { errors: ['الاعتماد والجدولة والنشر من طابور السوشال، لا من التحرير.'] });
    }
    const wasStatus = item.status;
    if (resource === 'requests') {
      if (merged.status && merged.status !== item.status)
        reqEvent(item, 'status', String(body.statusNote || '').slice(0, 500), { from: item.status, to: merged.status });
      if ('followUpAt' in body && body.followUpAt !== item.followUpAt)
        reqEvent(item, 'follow_up', String(body.followUpNote || '').slice(0, 500), { to: body.followUpAt || null });
      delete merged.otherRequests; delete merged.canEmail; delete merged.mailSetup; delete merged.events;
    }
    Object.assign(item, merged);
    if (merged.status === 'review' && wasStatus !== 'review' &&
        (resource === 'articles' || resource === 'social'))
      notify(d, { type: 'content.review',
        title: resource === 'articles' ? 'مقال ينتظر اعتمادك' : 'منشور ينتظر اعتمادك',
        body: String(item.title || item.text || '').slice(0, 120),
        href: resource === 'articles' ? '#/blog' : '#/social' });
    store.save();
    return sendJson(res, 200, item);
  }
  if (req.method === 'DELETE') {
    d[coll] = list.filter(x => x.id !== idPart); store.save();
    return sendJson(res, 200, { ok: true });
  }
  return sendJson(res, 405, { error: 'طريقة غير مدعومة' });
}

/* ---------- pages ---------- */
function loginPage(error = '') {
  return `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>دخول الإدارة | وليد الحربي</title><link rel="icon" href="/favicon.ico" sizes="48x48"><link rel="apple-touch-icon" href="/img/favicon-180.png"><link rel="stylesheet" href="/css/admin.css?v=7"></head>
<body><div class="login-wrap"><form class="login-card" method="post" action="/admin/login">
<img class="mark-photo" src="/img/favicon-192.png" alt="وليد الحربي" width="72" height="72">
<h1>لوحة إدارة waleed.in</h1>
<label class="f">المستخدم<input name="user" autocomplete="username" required></label>
<label class="f">كلمة المرور<input name="password" type="password" autocomplete="current-password" required></label>
<p class="login-err">${esc(error)}</p>
<button class="btn accent" type="submit" style="width:100%">دخول</button>
</form></div></body></html>`;
}
function adminShell() {
  return `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>إدارة waleed.in | وليد الحربي</title>
<meta name="robots" content="noindex,nofollow"><link rel="icon" href="/favicon.ico" sizes="48x48"><link rel="apple-touch-icon" href="/img/favicon-180.png">
<link rel="stylesheet" href="/css/admin.css?v=7"></head>
<body><div id="app"><p style="padding:24px">جارٍ التحميل…</p></div>
<script src="/js/admin.js?v=8" defer></script></body></html>`;
}

/* Defensive view dispatch: lib/views.js is being rewritten in parallel to
   the new contract. Prefer the new export names, fall back to the previous
   names, and finally to a minimal page — never crash on a missing view. */
function render(res, names, lang, settings, ...args) {
  for (const name of names) {
    if (typeof views[name] === 'function') return send(res, 200, views[name](lang, settings, ...args));
  }
  const ar = lang === 'ar';
  return send(res, 200, `<!DOCTYPE html><html lang="${lang}" dir="${ar ? 'rtl' : 'ltr'}"><head><meta charset="utf-8">
<title>Waleed Al Harbi | ${esc(EXPERT_TITLE)}</title></head><body>
<h1>${ar ? 'وليد الحربي' : 'Waleed Al Harbi'}</h1><p>${esc(agent.profile().positioning[lang])}</p>
<p><a href="/${lang}/partner/">${ar ? 'التعاون والفرص' : 'Collaboration and Opportunities'}</a> ·
<a href="/${lang}/contact/">${ar ? 'تواصل' : 'Contact'}</a></p></body></html>`);
}
function renderNotFound(res, lang, settings) {
  if (typeof views.notFound === 'function') return send(res, 404, views.notFound(lang, settings));
  return send(res, 404, lang === 'ar' ? 'الصفحة غير موجودة.' : 'Page not found.', MIME['.txt']);
}

/* Legacy URL map. A tailored capability pack replaces the old public
   document: /cv/ goes to the partner path, where the pack is prepared
   per opportunity through the partner/agent flow. */
const EXPERTISE_MAP = { insurance: 'leadership', logistics: 'leadership', automotive: 'leadership', financial: 'trust', ai: 'agentic', 'agentic-economy': 'agentic', kya: 'agentic', money: 'trust', 'agent-ready': 'agentic' };
function legacyRedirect(pathname) {
  const fixed = {
    '/cv': '/en/partner/', '/cv/': '/en/partner/',
    '/ventures': '/en/projects/', '/ventures/': '/en/projects/',
    '/expertise': '/en/capabilities/', '/expertise/': '/en/capabilities/',
    '/ideas': '/en/blog/', '/ideas/': '/en/blog/',
    '/work-with-me': '/en/partner/', '/work-with-me/': '/en/partner/',
    '/capabilities': '/en/capabilities/', '/capabilities/': '/en/capabilities/',
    '/projects': '/en/projects/', '/projects/': '/en/projects/',
    '/blog': '/en/blog/', '/blog/': '/en/blog/',
    '/partner': '/en/partner/', '/partner/': '/en/partner/',
    '/agent': '/en/agent/', '/agent/': '/en/agent/',
    '/contact': '/en/contact/', '/contact/': '/en/contact/',
    /* The document file stays on disk but is no longer served publicly. */
    '/Waleed_Al_Harbi_CV_EN_Final_v5_2.pdf': '/en/partner/',
    '/assets/Waleed-Al-Harbi-CV.pdf': '/en/partner/',
    '/assets/Waleed-Al-Harbi.vcf': '/waleed-al-harbi.vcf'
  };
  if (fixed[pathname]) return fixed[pathname];
  const capLegacy = pathname.match(/^\/(en|ar)\/capabilities\/(money|agent-ready)\/?$/);
  if (capLegacy) return `/${capLegacy[1]}/capabilities/${capLegacy[2] === 'money' ? 'trust' : 'agentic'}/`;
  const m = pathname.match(/^\/(en|ar)\/(cv|ventures|expertise|ideas|work-with-me)(\/([a-z0-9-]+))?\/?$/);
  if (!m) return null;
  const [, lang, section, , slug] = m;
  if (section === 'cv' || section === 'work-with-me') return `/${lang}/partner/`;
  if (section === 'ventures') return `/${lang}/projects/`;
  if (section === 'expertise') return slug && EXPERTISE_MAP[slug]
    ? `/${lang}/capabilities/${EXPERTISE_MAP[slug]}/` : `/${lang}/capabilities/`;
  if (section === 'ideas') return slug ? `/${lang}/blog/${slug}/` : `/${lang}/blog/`;
  return null;
}

/* Resend webhook (Orbit pattern): Svix-signed when a secret is set —
   bad signature is rejected. Delivery events update the request
   message status; email.received appends the reply to the matching
   request (ref in subject or in the to address). */
async function resendWebhook(req, res) {
  const raw = await readRaw(req);
  const d = db();
  const secret = mail.decryptSecret(mail.mailSettings(d).webhookSecretEnc);
  if (secret && !mail.verifySvix(secret, req.headers, raw))
    return sendJson(res, 401, { error: 'bad signature' });
  let payload; try { payload = JSON.parse(raw || '{}'); } catch { return sendJson(res, 400, { error: 'bad json' }); }
  const type = String(payload.type || '');
  const data = payload.data || {};
  const toList = Array.isArray(data.to) ? data.to : [data.to].filter(Boolean);
  const subject = String(data.subject || '');
  const refMatch = (subject + ' ' + toList.join(' ')).match(/W-\d+/);
  const ref = refMatch ? refMatch[0] : '';
  const request = ref ? d.requests.find(r => r.ref === ref) : null;
  recordMailEvent(d, { type: type || 'unknown', providerId: data.email_id || data.id || '',
    to: toList.join(', '), from: String(data.from || ''), subject, requestRef: ref });
  const STATUS = { 'email.sent': 'sent', 'email.delivered': 'delivered',
    'email.opened': 'opened', 'email.clicked': 'clicked', 'email.bounced': 'bounced',
    'email.complained': 'complained', 'email.failed': 'failed',
    'email.delivery_delayed': 'delayed', 'email.suppressed': 'suppressed' };
  if (STATUS[type] && (data.email_id || data.id)) {
    for (const r of d.requests) for (const msg of r.messages || [])
      if (msg.providerId && msg.providerId === (data.email_id || data.id)) msg.status = STATUS[type];
    if (['bounced', 'complained', 'failed', 'suppressed'].includes(STATUS[type]))
      notify(d, { type: 'mail.failure', title: 'مشكلة في تسليم بريد',
        body: `${type} — ${toList.join(', ')} ${subject}`.slice(0, 200), href: '#/settings/email' });
  }
  if (type === 'email.received' && request) {
    const text = String(data.text || data.body ||
      String(data.html || '').replace(/<[^>]+>/g, ' ')).trim().slice(0, 20000);
    request.messages = request.messages || [];
    request.messages.push({ id: store.id(), direction: 'in',
      from: String(data.from || ''), to: toList.join(', '), subject,
      body: text, providerId: data.email_id || data.id || '',
      status: 'received', error: '', at: new Date().toISOString() });
    request.replyUnreadAt = new Date().toISOString();
    reqEvent(request, 'email-in', text.slice(0, 200));
    if (request.status === 'replied' || request.status === 'closed') {
      reqEvent(request, 'status', '', { from: request.status, to: 'reviewing' });
      request.status = 'reviewing';
    }
    notify(d, { type: 'request.reply', title: 'رد جديد على طلب ' + request.ref,
      body: text.slice(0, 120), href: '#/requests/' + request.id });
  }
  store.save();
  return sendJson(res, 200, { ok: true, matched: !!request });
}

async function handle(req, res) {
  const url = new URL(req.url, 'http://localhost');
  const pathname = decodeURIComponent(url.pathname);
  const d = db();
  const settings = d.settings;
  const published = lang => d.articles.filter(a => a.status === 'published' && a.lang === lang)
    .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));

  try {
    /* machine-readable + SEO files */
    if (pathname === '/sitemap.xml') return send(res, 200, sitemap(), MIME['.xml']);
    if (pathname === '/robots.txt') return send(res, 200, robots(), MIME['.txt']);
    if (pathname === '/humans.txt') return send(res, 200, humans(), MIME['.txt']);
    if (pathname === '/llms.txt') { if (settings.seo && settings.seo.llmsEnabled === false) return send(res, 404, 'Not found', MIME['.txt']); return send(res, 200, llms(false), MIME['.txt']); }
    if (pathname === '/llms-full.txt') { if (settings.seo && settings.seo.llmsFullEnabled === false) return send(res, 404, 'Not found', MIME['.txt']); return send(res, 200, llms(true), MIME['.txt']); }
    if (pathname === '/resume.json') return sendJson(res, 200, resumeJson());
    if (pathname === '/waleed-al-harbi.vcf') return send(res, 200, vCard(true), 'text/vcard; charset=utf-8',
      { 'Content-Disposition': 'attachment; filename="Waleed-Al-Harbi.vcf"' });
    if (pathname === '/contact-qr.svg') return send(res, 200, qrSvg(qrPayload()), MIME['.svg'],
      { 'Cache-Control': 'no-store' });
    if (pathname === '/site.webmanifest') return sendJson(res, 200, {
      name: (settings.seo && settings.seo.siteNameEn) || 'Waleed Al Harbi', short_name: 'Waleed Al Harbi',
      start_url: '/en/', display: 'standalone', background_color: '#F6F4EF', theme_color: '#0A0F1E',
      icons: [192, 512].map(n => ({ src: `/img/favicon-${n}.png`, sizes: `${n}x${n}`, type: 'image/png', purpose: 'any' }))
    });
    if (pathname === '/favicon.ico') {
      const f = path.join(PUBLIC, 'img', 'favicon.ico');
      if (fs.existsSync(f)) return send(res, 200, fs.readFileSync(f), 'image/x-icon', { 'Cache-Control': 'public, max-age=86400' });
    }
    if (pathname === '/health') { const d = store.load(); const keys = d.mcpKeys || [];
      return sendJson(res, 200, { ok: true, preview: process.env.NODE_ENV !== 'production', version: '2.0.0', database: store.dbInfo().engine,
        mcp: { privateEnabled: !d.settings.mcp || d.settings.mcp.privateEnabled !== false,
          blogKeysActive: keys.filter(k => mcp.publicKey(k).active && k.preset !== 'read_only').length,
          keysActive: keys.filter(k => mcp.publicKey(k).active).length } }); }

    /* MCP: public agent face + private publishing/management surface */
    if (pathname === '/mcp/public' || pathname === '/mcp/private') {
      return mcp.handle(req, res, url, { readBody, sendJson, createRequest,
        publishGate: articlePublishGate, siteUrl: SITE_URL });
    }

    if (pathname === '/api/webhooks/resend' && req.method === 'POST') return resendWebhook(req, res);

    /* public APIs */
    if (pathname === '/api/contact' && req.method === 'POST') {
      const body = await readBody(req);
      const result = createRequest(body, req.socket.remoteAddress || 'local');
      if (result.spam) return sendJson(res, 200, { ok: true, ref: 'W-0000' }); // silently drop bots
      if (result.errors) return sendJson(res, 400, { errors: result.errors });
      return sendJson(res, 201, { ok: true, ref: result.ref, intent: result.item.intent });
    }
    if (pathname === '/api/agent' && req.method === 'POST') {
      const body = await readBody(req);
      if (!body.message || String(body.message).trim().length < 2) {
        return sendJson(res, 400, { errors: ['اكتب سؤالا / Write a question.'] });
      }
      const ip = req.socket.remoteAddress || 'local';
      const now = Date.now();
      const hits = (agentRate.get(ip) || []).filter(t => now - t < 3600000);
      if (hits.length >= llm.config(settings).ratePerHour) {
        return sendJson(res, 429, { errors: ['وصلت للحد المؤقت، جرّب بعد قليل / Temporary limit reached, try again shortly.'] });
      }
      hits.push(now); agentRate.set(ip, hits);
      const fallback = agent.answer({ message: body.message, lang: body.lang,
        articles: d.articles, settings });
      const knowledge = [
        agent.profile().positioning.en,
        ...agent.capabilities().map(c => `${c.name.en}: ${c.answer.en} (${SITE_URL}/en/capabilities/${c.id}/)`),
        `Fields of expertise: ${agent.expertiseFields().map(f => f.en).join(', ')}. Sector depth across ten sectors: ${agent.sectors().map(x => x.name.en).join(', ')}. Sectors are context for expertise, not offers.`,
        ...agent.projects().map(p => `${p.name.en}: ${p.body.en}`),
        ...agent.doors().map(dr => `Opportunity considered: ${dr.name.en}. ${dr.body.en}`),
        ...agent.nowItems(settings, 'en').map(n => `Now: ${n}`),
        settings.ai?.knowledge || ''
      ].join('\n');
      const smart = await llm.ask({ settings,
        system: `You are Waleed Al Harbi's site agent on waleed.in. Answer ONLY from the approved knowledge below; if it does not cover the question, say so and point to introducing the opportunity through the contact page. Never commit Waleed to salary, price, acceptance, availability or terms; decisions are his after an introduction. Never invent employers, job titles or employment achievements. He considers select opportunities selectively; he is not searching for partnerships or a job, and nothing here is a freelance offer or price list. Reply in the visitor's language (Arabic or English), formal, plain and human, short. End with the most relevant page URL from the knowledge when one fits.\n\nAPPROVED KNOWLEDGE:\n${knowledge}`,
        user: String(body.message).slice(0, 2000) });
      if (smart) {
        const u = llm.usage(settings);
        settings.aiUsage = { month: u.month, tokens: u.tokens + smart.tokens, requests: u.requests + 1 };
        store.save();
        return sendJson(res, 200, { answer: smart.text, intent: fallback.intent,
          suggestions: fallback.suggestions, mode: 'llm' });
      }
      return sendJson(res, 200, { ...fallback, mode: 'preview' });
    }
    if (pathname === '/api/fit' && req.method === 'POST') {
      const body = await readBody(req);
      if (!body.text || String(body.text).trim().length < 10) {
        return sendJson(res, 400, { errors: ['الصق نصا أطول قليلا / Paste a little more text.'] });
      }
      return sendJson(res, 200, agent.fit({ text: body.text, lang: body.lang }));
    }

    /* admin */
    if (pathname === '/admin/login') {
      if (req.method === 'GET') return send(res, 200, loginPage());
      if (req.method === 'POST') {
        let raw = ''; req.on('data', c => raw += c);
        return req.on('end', () => {
          const f = new URLSearchParams(raw);
          const okUser = ADMIN_USERS.includes(String(f.get('user') || '').trim().toLowerCase());
          const enteredPass = f.get('password') || '';
          const okPass = enteredPass === ADMIN_PASSWORD || enteredPass === ADMIN_PASSWORD.trim();
          if (okUser && okPass) {
            res.writeHead(302, { Location: '/admin/', 'Set-Cookie': `waleed_admin=${sessionToken()}; Path=/; HttpOnly; SameSite=Lax; Max-Age=86400` });
            return res.end();
          }
          return send(res, 401, loginPage('بيانات الدخول غير صحيحة.'));
        });
      }
    }
    if (pathname === '/api/share' && req.method === 'POST') {
      const body = await readBody(req).catch(() => ({}));
      try {
        const r = contentOps.trackedShare(d, { path: body.path, channel: body.channel, siteUrl: SITE_URL });
        store.save();
        return sendJson(res, 200, { url: r.shortUrl, source: r.link.source, medium: r.link.medium, campaign: r.link.campaign });
      } catch { return sendJson(res, 400, { errors: ['رابط مشاركة غير صالح.'] }); }
    }
    const shortM = pathname.match(/^\/s\/([A-Za-z0-9_-]{4,32})$/);
    if (shortM && req.method === 'GET') {
      contentOps.ensure(d);
      const link = (d.shareLinks || []).find(l => l.code === shortM[1]);
      if (!link) return renderNotFound(res, 'en', settings);
      link.clicks = (link.clicks || 0) + 1; link.lastClickAt = new Date().toISOString(); store.save();
      return redirect(res, 302, link.path + '?utm_source=' + link.source + '&utm_medium=' + link.medium + '&utm_campaign=' + link.campaign);
    }
    if (pathname.startsWith('/api/admin/')) {
      if (!isAuthed(req)) return sendJson(res, 401, { error: 'يلزم تسجيل الدخول' });
      return adminApi(req, res, url);
    }
    if (pathname === '/admin' || pathname.startsWith('/admin/')) {
      if (!isAuthed(req)) { res.writeHead(302, { Location: '/admin/login' }); return res.end(); }
      return send(res, 200, adminShell());
    }

    if (pathname.startsWith('/media/')) {
      const mediaDir = path.join(store.DATA_DIR, 'media');
      const file = path.join(mediaDir, path.basename(pathname));
      if (!file.startsWith(mediaDir) || !fs.existsSync(file)) return send(res, 404, 'Not found', MIME['.txt']);
      return send(res, 200, fs.readFileSync(file), MIME[path.extname(file)] || 'application/octet-stream',
        { 'Cache-Control': 'public, max-age=3600' });
    }

    /* static assets (documents in public/ are not served) */
    if (/^\/(css|js|fonts|img)\//.test(pathname)) {
      const file = path.normalize(path.join(PUBLIC, pathname));
      if (!file.startsWith(PUBLIC) || !fs.existsSync(file)) return send(res, 404, 'Not found', MIME['.txt']);
      return send(res, 200, fs.readFileSync(file), MIME[path.extname(file)] || 'application/octet-stream',
        { 'Cache-Control': 'public, max-age=3600' });
    }

    /* permanent redirects from previous URL structures */
    const legacy = legacyRedirect(pathname);
    if (legacy) return redirect(res, 301, legacy);

    /* public pages — English is the default interface */
    if (pathname === '/') return redirect(res, 302, '/en/');
    const m = pathname.match(/^\/(en|ar)(\/.*)?$/);
    if (m && req.method === 'GET') {
      /* Real local analytics: path/lang/referrer/UTM + anonymous visitor
       and session ids + parsed device; no IP, raw UA is not stored. */
      try {
        let ref = '';
        if (req.headers.referer) { const h = new URL(req.headers.referer).hostname; if (h && !h.includes('waleed.in') && h !== 'localhost') ref = h; }
        d.pageEvents = d.pageEvents || [];
        const utm = { source: (url.searchParams.get('utm_source') || '').slice(0, 80),
          medium: (url.searchParams.get('utm_medium') || '').slice(0, 80),
          campaign: (url.searchParams.get('utm_campaign') || '').slice(0, 120) };
        const cookies = Object.fromEntries(String(req.headers.cookie || '').split(';').map(x => x.trim().split('=')).filter(x => x[0]));
        const vid = /^[a-f0-9]{32}$/.test(cookies.wid || '') ? cookies.wid : crypto.randomBytes(16).toString('hex');
        const sid = /^[a-f0-9]{32}$/.test(cookies.wsid || '') ? cookies.wsid : crypto.randomBytes(16).toString('hex');
        res.setHeader('Set-Cookie', [
          `wid=${vid}; Path=/; Max-Age=${365 * 86400}; SameSite=Lax`,
          `wsid=${sid}; Path=/; Max-Age=1800; SameSite=Lax`]);
        d.pageEvents.push({ path: pathname, lang: m[1], ref, utm, vid, sid,
          ...analytics.parseUa(req.headers['user-agent'] || ''),
          refParam: (url.searchParams.get('ref') || '').slice(0, 80),
          at: new Date().toISOString() });
        if (d.pageEvents.length > 5000) d.pageEvents = d.pageEvents.slice(-5000);
        store.save();
      } catch { /* statistics never break a page */ }
    }
    if (m) {
      const lang = m[1];
      const rest = (m[2] || '/').replace(/\/?$/, '/');
      if (rest === '/') return render(res, ['home'], lang, settings, published(lang));
      if (rest === '/capabilities/') return render(res, ['capabilitiesPage', 'expertisePage'], lang, settings);
      const cap = rest.match(/^\/capabilities\/([a-z-]+)\/$/);
      if (cap) {
        const capability = agent.rawCapability(cap[1]);
        if (capability) return render(res, ['capabilityPage', 'sectorPage'], lang, settings, capability);
        return renderNotFound(res, lang, settings);
      }
      if (rest === '/projects/') return render(res, ['projectsPage', 'venturesPage'], lang, settings);
      if (rest === '/blog/') return render(res, ['blogPage', 'ideasPage'], lang, settings, published(lang));
      const art = rest.match(/^\/blog\/([a-z0-9-]+)\/$/);
      if (art) {
        const a = published(lang).find(x => x.slug === art[1]);
        if (a) return render(res, ['articlePage'], lang, settings, a);
        return renderNotFound(res, lang, settings);
      }
      if (rest === '/partner/') {
        const intent = url.searchParams.get('intent');
        return render(res, ['partnerPage', 'workPage'], lang, settings, intent ? mapIntent(intent) : null);
      }
      if (rest === '/agent/') return render(res, ['agentPage'], lang, settings);
      if (rest === '/privacy/') return render(res, ['legalPage'], lang, settings, 'privacy');
      if (rest === '/terms/') return render(res, ['legalPage'], lang, settings, 'terms');
      if (rest === '/contact/') {
        const intent = url.searchParams.get('intent');
        return render(res, ['contactPage'], lang, settings, intent ? mapIntent(intent) : null);
      }
      return renderNotFound(res, lang, settings);
    }
    return renderNotFound(res, 'en', settings);
  } catch (e) {
    console.error(e);
    return sendJson(res, 500, { error: 'internal' });
  }
}

if (require.main === module) {
  const tick = () => { try {
    const summary = runDue(db(), { publishGate: articlePublishGate });
    if (summary.articlesPublished || summary.articlesHeld || summary.socialPublished || summary.calendarSynced) store.save();
  } catch (e) { console.error('executor', e); } };
  tick();
  setInterval(tick, 60000).unref();
  const server = http.createServer(handle);
  server.listen(PORT, () => console.log(`waleed.in (${process.env.NODE_ENV || 'development'}): http://localhost:${PORT}/  (admin: http://localhost:${PORT}/admin/, db: ${store.DB_FILE})`));
}
module.exports = { handle, runDue: (d, opts) => runDue(d, { publishGate: articlePublishGate, ...opts }) };
