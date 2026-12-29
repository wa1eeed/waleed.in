'use strict';
/* waleed.in — expert / venture-builder platform (Concept G2).
   English default, Arabic mirror. No public employment history, employers,
   or job titles anywhere in routes, files, agent answers, or MCP tools.
   No external calls, no email, no direct publishing — blog/social
   automation stops at Waleed's approval gate.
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
const agentRate = new Map(); // ip -> [timestamps], 1h window
const { qrSvg } = require('./lib/qr');

const PORT = process.env.PORT || 4173;
const SITE_URL = process.env.SITE_URL || 'https://waleed.in';
const ADMIN_USER = process.env.ADMIN_USER || 'admin';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || (process.env.NODE_ENV === 'production' ? '' : 'preview-only');
const SESSION_SECRET = process.env.SESSION_SECRET || (process.env.NODE_ENV === 'production' ? '' : 'preview-only-secret');
if (process.env.NODE_ENV === 'production' && (!ADMIN_PASSWORD || !SESSION_SECRET)) { console.error('ADMIN_PASSWORD and SESSION_SECRET must be set in production'); process.exit(1); }
const PUBLIC = path.join(__dirname, 'public');
const EXPERT_TITLE = 'Expert in trust and payments for regulated sectors';
const QR_TITLE = 'Expert - Trust and Payments';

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

/* ---------- auth (preview gate) ---------- */
function sessionToken() {
  return crypto.createHmac('sha256', SESSION_SECRET).update(ADMIN_USER).digest('hex');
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
    'NOTE:Trust infrastructure, money movement and regulated-sector platforms: verification, open banking, escrow payments, InsurTech, PropTech, logistics, automotive and governed AI agents.');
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
Built with HTML5, CSS and JavaScript. English first, with an Arabic version of every page.
Agent access: ${SITE_URL}/mcp/public
`;
function llms(full) {
  const p = db().settings.profile;
  const prof = agent.profile();
  const caps = agent.capabilities();
  const published = db().articles.filter(a => a.status === 'published')
    .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
  const head = `# Waleed Al Harbi

> ${prof.positioning.en}

This file is a plain summary for AI search engines and agents. The site itself has the full picture, in English and Arabic.

## Key facts
- Name: Waleed Al Harbi (وليد الحربي)
- Expertise: ${EXPERT_TITLE}
- Based in: Riyadh, Saudi Arabia. Works across Saudi Arabia and the Gulf, and considers select opportunities introduced through this site
- Languages: Arabic (native), English (fluent)
- Contact: ${p.email}. You can also use the classified contact form at ${SITE_URL}/en/contact/

## Areas of expertise
${caps.map(c => `- ${c.name.en}: ${c.tagline.en.replace(/\.$/, '')}. ${SITE_URL}/en/capabilities/${c.id}/`).join('\n')}

## Projects
${agent.projects().map(pr => `- ${pr.name.en}: ${pr.tagline.en}`).join('\n')}

## Opportunities he considers
${agent.doors().map(d => `- ${d.name.en}: ${d.headline.en.replace(/\.$/, '')}. Introduce at ${SITE_URL}/en/contact/?intent=${d.id}`).join('\n')}

## Now
${agent.nowItems(db().settings, 'en').map(n => `- ${n}`).join('\n')}

## Pages
- Home (EN): ${SITE_URL}/en/ · Home (AR): ${SITE_URL}/ar/
- Areas of expertise: ${SITE_URL}/en/capabilities/
- Projects: ${SITE_URL}/en/projects/
- Blog: ${SITE_URL}/en/blog/
- Opportunities: ${SITE_URL}/en/partner/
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

## Opportunities in detail
${agent.doors().map(d => `### ${d.name.en}\n${d.headline.en.replace(/\.$/, '')}. ${d.body.en}`).join('\n\n')}

## Published articles
${published.length
    ? published.map(a => `- [${a.lang}] ${a.title}: ${agent.clean(a.answerSummary || a.summary || '')} (${SITE_URL}/${a.lang}/blog/${a.slug}/)`).join('\n')
    : '- Nothing published yet. Drafts wait for Waleed to approve them before they go out.'}

## Agent layer
People read this site. AI search engines index it. Agents can also call it directly through
the public MCP tools at ${SITE_URL}/mcp/public. Those tools cover his areas of expertise, projects,
published articles and the opportunities he considers. A request can be sent through them, but only after
the visitor sees a summary and confirms it.

The agent answers questions and helps sort out whether there is a fit. It does not commit
Waleed Al Harbi to a salary, a price, acceptance or availability. If you want a summary
written for a specific opportunity, introduce it through the site or ask the agent.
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
      points: c.points, proofProject: c.proofProject,
      url: `${SITE_URL}/en/capabilities/${c.id}/`
    })),
    projects: agent.projects().map(pr => ({
      id: pr.id, name: pr.name, tagline: pr.tagline, description: pr.body, capability: pr.capability
    })),
    partnershipPaths: agent.doors().map(d => ({
      id: d.id, name: d.name, headline: d.headline, body: d.body,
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
const INTENTS = ['venture', 'market-entry', 'transform', 'collaboration', 'media'];
const mapIntent = intent => store.LEGACY_INTENT_MAP[intent] || intent;
const contactHits = new Map();
function validateContact(b, ip) {
  const errors = [];
  if (b.website) errors.push('spam'); // honeypot
  if (!INTENTS.includes(mapIntent(b.intent))) errors.push('اختر مسارًا صحيحًا / Choose a valid path.');
  if (!b.name || String(b.name).trim().length < 2) errors.push('الاسم مطلوب / Name is required.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.email || '')) errors.push('بريد صحيح مطلوب / A valid email is required.');
  if (!b.message || String(b.message).trim().length < 10) errors.push('الرسالة قصيرة جدًا / Message is too short.');
  const now = Date.now();
  const hits = (contactHits.get(ip) || []).filter(t => now - t < 60000);
  if (hits.length >= 5) errors.push('محاولات كثيرة، انتظر دقيقة / Too many attempts, wait a minute.');
  hits.push(now); contactHits.set(ip, hits);
  return errors;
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
    status: 'new', notes: [], demo: false, source, createdAt: new Date().toISOString() };
  if (body.intent !== item.intent) item.originalIntent = body.intent;
  d.requests.unshift(item); store.save();
  return { ref, item };
}
function articlePublishGate(a) {
  const errors = [];
  if (!a.title) errors.push('العنوان مطلوب.');
  if (!/^[a-z0-9-]+$/.test(a.slug || '')) errors.push('الرابط slug بحروف إنجليزية صغيرة وشرطات فقط.');
  if (a.category && !['trust', 'money', 'platforms', 'agentic', 'general'].includes(a.category)) {
    errors.push('تصنيف المقال يجب أن يكون أحد محركات القدرات الأربعة أو general.');
  }
  if (a.status === 'published' || a.status === 'scheduled') {
    if (!a.seoTitle) errors.push('بوابة النشر: عنوان SEO مطلوب.');
    if (!a.seoDescription) errors.push('بوابة النشر: وصف SEO مطلوب.');
    if (!a.answerSummary) errors.push('بوابة النشر: ملخص الإجابة أولًا (AEO) مطلوب.');
    if (!Array.isArray(a.faq) || a.faq.length < 2) errors.push('بوابة النشر: سؤالان شائعان على الأقل.');
    if (!a.body || a.body.trim().length < 200) errors.push('بوابة النشر: نص المقال قصير جدًا.');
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

  if (resource === 'logout' && req.method === 'POST') {
    res.writeHead(200, { 'Content-Type': 'application/json', 'Set-Cookie': 'waleed_admin=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax' });
    return res.end('{"ok":true}');
  }
  if (resource === 'settings') {
    if (req.method === 'GET') return sendJson(res, 200, d.settings);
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
          approvalRequired: true, /* approval gate stays, as in NX */
          shareDelayHours: Math.min(168, Math.max(0, Number(body.publishing.shareDelayHours) || 0)),
          shareChannels: Array.isArray(body.publishing.shareChannels)
            ? body.publishing.shareChannels.filter(c => ['x', 'linkedin', 'instagram'].includes(c)) : (cur.shareChannels || []) };
      }
      d.settings = next;
      store.save(); return sendJson(res, 200, d.settings);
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
      channels: ['x', 'linkedin', 'instagram'].map(k => ({ channel: k,
        handle: (st.social || {})[k] || '', connected: !!((st.connections || {})[k] || {}).connected })),
      counts: { articles: d.articles.length, published: d.articles.filter(a => a.status === 'published').length,
        socialReview: d.social.filter(x => x.status === 'review').length,
        requestsNew: d.requests.filter(r => r.status === 'new').length,
        pageEvents: (d.pageEvents || []).length }
    });
  }
  if (resource === 'statistics' && req.method === 'GET') {
    const byIntent = {};
    for (const i of INTENTS) byIntent[i] = d.requests.filter(r => mapIntent(r.intent) === i).length;
    const byStatus = {};
    for (const r of d.requests) byStatus[r.status] = (byStatus[r.status] || 0) + 1;
    /* Real local measurement: pageEvents recorded server-side (path/lang/
       referrer host only). Demo figures stay separate and flagged. */
    const events = d.pageEvents || [];
    const since = Date.now() - 30 * 864e5;
    const recent = events.filter(e => new Date(e.at) >= since);
    const pageCount = {}, refCount = {}, dayCount = {};
    for (const e of recent) {
      pageCount[e.path] = (pageCount[e.path] || 0) + 1;
      refCount[e.ref || 'Direct'] = (refCount[e.ref || 'Direct'] || 0) + 1;
      const day = String(e.at).slice(0, 10); dayCount[day] = (dayCount[day] || 0) + 1;
    }
    const days14 = Array.from({ length: 14 }, (_, i) => {
      const day = new Date(Date.now() - (13 - i) * 864e5).toISOString().slice(0, 10);
      return { day, views: dayCount[day] || 0 };
    });
    const countBy = (list) => list.reduce((m, x) => (m[x.status] = (m[x.status] || 0) + 1, m), {});
    return sendJson(res, 200, { ...d.statsDemo, requestsTotal: d.requests.length, requestsByIntent: byIntent,
      real: { pageViews30d: recent.length, pageViewsTotal: events.length,
        topPages: Object.entries(pageCount).map(([path, views]) => ({ path, views })).sort((a, b) => b.views - a.views).slice(0, 10),
        sources: Object.entries(refCount).map(([name, visits]) => ({ name, visits })).sort((a, b) => b.visits - a.visits),
        days14, requestsByStatus: byStatus,
        articlesByStatus: countBy(d.articles), socialByStatus: countBy(d.social),
        calendarByStatus: countBy(d.calendar),
        publishedArticles: d.articles.filter(a => a.status === 'published').length } });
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
      if (status) out = out.filter(r => r.status === status);
      if (intent) out = out.filter(r => mapIntent(r.intent) === mapIntent(intent));
      if (q) out = out.filter(r => [r.name, r.org, r.message, r.email, r.ref].join(' ').toLowerCase().includes(q));
      out.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }
    return sendJson(res, 200, out);
  }
  if (req.method === 'GET' && idPart) {
    const item = list.find(x => x.id === idPart);
    return item ? sendJson(res, 200, item) : sendJson(res, 404, { error: 'غير موجود' });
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
    list.unshift(item); store.save();
    return sendJson(res, 201, item);
  }
  const item = list.find(x => x.id === idPart);
  if (!item) return sendJson(res, 404, { error: 'غير موجود' });

  if (req.method === 'POST' && action) {
    // social approval-gate workflow; publishing is SIMULATED in preview
    if (resource === 'social' && action === 'approve') {
      if (item.status !== 'review') return sendJson(res, 400, { errors: ['الاعتماد من حالة «ينتظر اعتمادك» فقط.'] });
      item.status = 'approved'; item.approvedBy = 'Waleed (preview)'; item.approvedAt = new Date().toISOString();
    } else if (resource === 'social' && action === 'schedule') {
      if (item.status !== 'approved') return sendJson(res, 400, { errors: ['الجدولة بعد الاعتماد فقط.'] });
      item.status = 'scheduled';
    } else if (resource === 'social' && action === 'publish-simulated') {
      if (item.status !== 'scheduled') return sendJson(res, 400, { errors: ['النشر بعد الجدولة فقط.'] });
      item.status = 'published_simulated'; item.publishedAt = new Date().toISOString();
      item.simulated = true;
    } else if (resource === 'articles' && action === 'approve') {
      /* NX review card: اعتماد publishes (gate enforced) or schedules. */
      if (item.status !== 'review' && item.status !== 'draft') return sendJson(res, 400, { errors: ['الاعتماد من المسودة أو بانتظار الاعتماد فقط.'] });
      const target = item.scheduledAt && new Date(item.scheduledAt) > new Date() ? 'scheduled' : 'published';
      const errors = articlePublishGate({ ...item, status: target });
      if (errors.length) return sendJson(res, 400, { errors });
      item.status = target;
      if (target === 'published') item.publishedAt = new Date().toISOString();
    } else if (resource === 'articles' && action === 'return') {
      if (!['review', 'scheduled'].includes(item.status)) return sendJson(res, 400, { errors: ['الإعادة من بانتظار الاعتماد أو المجدول فقط.'] });
      item.status = 'draft'; item.reviewNote = String(body.note || '').slice(0, 1000);
    } else if (resource === 'articles' && action === 'share') {
      /* NX «النشر في السوشال»: queue share posts for approval, never direct. */
      if (item.status !== 'published') return sendJson(res, 400, { errors: ['المشاركة بعد نشر المقال فقط.'] });
      const channels = (Array.isArray(body.channels) ? body.channels : ['x', 'linkedin', 'instagram'])
        .filter(c => ['x', 'linkedin', 'instagram'].includes(c));
      const delayH = Number((d.settings.publishing || {}).shareDelayHours) || 0;
      const made = channels.map(ch => {
        const post = { id: store.id(), createdAt: new Date().toISOString(), channel: ch, status: 'review',
          origin: 'article-share', articleSlug: item.slug, articleId: item.id,
          text: `${item.title} ${SITE_URL}/${item.lang}/blog/${item.slug}/`,
          variants: { x: '', linkedin: '', instagram: '' },
          scheduledAt: new Date(Date.now() + delayH * 36e5).toISOString(), approvedBy: null };
        d.social.unshift(post); return post.id;
      });
      store.save(); return sendJson(res, 201, { ok: true, created: made });
    } else if (resource === 'social' && action === 'return') {
      if (!['review', 'approved', 'scheduled'].includes(item.status)) return sendJson(res, 400, { errors: ['الرفض من بانتظار الاعتماد أو المعتمد أو المجدول فقط.'] });
      item.status = 'drafting'; item.reviewNote = String(body.note || '').slice(0, 1000);
      item.approvedBy = null; item.approvedAt = null;
    } else if (resource === 'requests' && action === 'notes') {
      if (!body.body || !String(body.body).trim()) return sendJson(res, 400, { errors: ['الملاحظة فارغة.'] });
      item.notes = item.notes || [];
      item.notes.push({ body: String(body.body).trim(), at: new Date().toISOString() });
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
    if (resource === 'social' && ['approved', 'scheduled', 'published_simulated'].includes(merged.status) && merged.status !== item.status) {
      return sendJson(res, 400, { errors: ['الاعتماد والجدولة والنشر من طابور السوشال، لا من التحرير.'] });
    }
    Object.assign(item, merged); store.save();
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
<title>دخول الإدارة | وليد الحربي</title><link rel="icon" href="/favicon.ico" sizes="48x48"><link rel="apple-touch-icon" href="/img/favicon-180.png"><link rel="stylesheet" href="/css/admin.css"></head>
<body><div class="login-wrap"><form class="login-card" method="post" action="/admin/login">
<div class="mark">W</div>
<h1>لوحة إدارة waleed.in</h1>
<p class="muted">معاينة محلية. بيانات الدخول الافتراضية موثقة في README وتُغيّر بمتغيرات البيئة.</p>
<label class="f">المستخدم<input name="user" autocomplete="username" required></label>
<label class="f">كلمة المرور<input name="password" type="password" autocomplete="current-password" required></label>
<p class="login-err">${esc(error)}</p>
<button class="btn brass" type="submit" style="width:100%">دخول</button>
</form></div></body></html>`;
}
function adminShell() {
  return `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>إدارة waleed.in | وليد الحربي</title>
<meta name="robots" content="noindex,nofollow"><link rel="icon" href="/favicon.ico" sizes="48x48"><link rel="apple-touch-icon" href="/img/favicon-180.png">
<link rel="stylesheet" href="/css/admin.css"></head>
<body><div id="app"><p style="padding:24px">جارٍ التحميل…</p></div>
<script src="/js/admin.js" defer></script></body></html>`;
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
<p><a href="/${lang}/partner/">${ar ? 'الفرص' : 'Opportunities'}</a> ·
<a href="/${lang}/contact/">${ar ? 'تواصل' : 'Contact'}</a></p></body></html>`);
}
function renderNotFound(res, lang, settings) {
  if (typeof views.notFound === 'function') return send(res, 404, views.notFound(lang, settings));
  return send(res, 404, lang === 'ar' ? 'الصفحة غير موجودة.' : 'Page not found.', MIME['.txt']);
}

/* Legacy URL map. A tailored capability pack replaces the old public
   document: /cv/ goes to the partner path, where the pack is prepared
   per opportunity through the partner/agent flow. */
const EXPERTISE_MAP = { insurance: 'platforms', logistics: 'platforms', automotive: 'platforms', financial: 'money', ai: 'agentic' };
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
    if (pathname === '/health') return sendJson(res, 200, { ok: true, preview: process.env.NODE_ENV !== 'production', version: '2.0.0', database: store.dbInfo().engine });

    /* MCP: public agent face + private publishing/management surface */
    if (pathname === '/mcp/public' || pathname === '/mcp/private') {
      return mcp.handle(req, res, url, { readBody, sendJson, createRequest,
        publishGate: articlePublishGate, siteUrl: SITE_URL });
    }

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
        return sendJson(res, 400, { errors: ['اكتب سؤالًا / Write a question.'] });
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
        ...agent.projects().map(p => `${p.name.en}: ${p.body.en}`),
        ...agent.doors().map(dr => `Opportunity considered: ${dr.name.en}. ${dr.body.en}`),
        ...agent.nowItems(settings, 'en').map(n => `Now: ${n}`),
        settings.ai?.knowledge || ''
      ].join('\n');
      const smart = await llm.ask({ settings,
        system: `You are Waleed Al Harbi's site agent on waleed.in. Answer ONLY from the approved knowledge below; if it does not cover the question, say so and point to introducing the opportunity through the contact page. Never commit Waleed to salary, price, acceptance, availability or terms; decisions are his after an introduction. Never invent employers, job titles or employment achievements. He considers select opportunities; he is not searching for partnerships or a job. Reply in the visitor's language (Arabic or English), plain and human, short. End with the most relevant page URL from the knowledge when one fits.\n\nAPPROVED KNOWLEDGE:\n${knowledge}`,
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
        return sendJson(res, 400, { errors: ['الصق نصًا أطول قليلًا / Paste a little more text.'] });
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
          const okUser = f.get('user') === ADMIN_USER;
          const okPass = f.get('password') === ADMIN_PASSWORD;
          if (okUser && okPass) {
            res.writeHead(302, { Location: '/admin/', 'Set-Cookie': `waleed_admin=${sessionToken()}; Path=/; HttpOnly; SameSite=Lax; Max-Age=86400` });
            return res.end();
          }
          return send(res, 401, loginPage('بيانات الدخول غير صحيحة.'));
        });
      }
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
      /* Real local statistics: path/lang/referrer-host only, no IP or UA. */
      try {
        let ref = '';
        if (req.headers.referer) { const h = new URL(req.headers.referer).hostname; if (h && !h.includes('waleed.in') && h !== 'localhost') ref = h; }
        d.pageEvents = d.pageEvents || [];
        d.pageEvents.push({ path: pathname, lang: m[1], ref, at: new Date().toISOString() });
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
  const server = http.createServer(handle);
  server.listen(PORT, () => console.log(`waleed.in (${process.env.NODE_ENV || 'development'}): http://localhost:${PORT}/  (admin: http://localhost:${PORT}/admin/, db: ${store.DB_FILE})`));
}
module.exports = { handle };
