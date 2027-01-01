'use strict';
/* MCP surface for waleed.in — JSON-RPC 2.0 over POST.
   Public  (/mcp/public):  read capabilities/projects/blog/partnership paths,
                           and submit a request ONLY with confirm:true after
                           the caller has shown the visitor a summary.
   Private (/mcp/private): Bearer MCP_PRIVATE_TOKEN from the environment.
                           Unset token => 503 disabled; wrong token => 401.
                           Writes go through the store and keep every gate:
                           article publish gate, social approval queue.
   No secret is ever stored in code or returned by a tool. */
const crypto = require('crypto');
const store = require('./store');
const agent = require('./agent');
const { notify } = require('./notifications');

const CATEGORIES = ['leadership', 'platforms', 'trust', 'agentic', 'general'];
const CATEGORY_ALIASES = { money: 'trust', 'agent-ready': 'agentic' };
const CHANNELS = { x: 'x', twitter: 'x', linkedin: 'linkedin', instagram: 'instagram' };

/* Connector-key presets (Orbit pattern). Private tools split into
   content writes, request reads, and settings-ish writes:
   read_only -> reads only; content -> content writes + request reads,
   never settings/now-log/status writes; full -> everything. */
const READ_TOOLS = ['list_requests'];
const SETTINGS_TOOLS = ['update_now_log', 'set_status'];
const PRESETS = ['full', 'content', 'read_only'];
const CLIENTS = ['muse', 'claude', 'chatgpt', 'custom'];
function presetAllows(preset, tool) {
  if (preset === 'read_only') return READ_TOOLS.includes(tool);
  if (preset === 'content') return !SETTINGS_TOOLS.includes(tool);
  return true;
}
const hashKey = plain => crypto.createHash('sha256').update(String(plain)).digest('hex');
/* Accept the full connector URL pasted as the key (NX blog lesson,
   2026-12-30): panel fields show the URL, assistants paste it whole into
   Bearer/path slots. Strip scheme/host/path, Bearer prefix and trailing
   slash so the key itself is what gets hashed/compared. */
function normalizeKeyInput(given) {
  let v = String(given || '').trim().replace(/^Bearer\s+/i, '').trim();
  try { v = decodeURIComponent(v); } catch (_) { /* keep as pasted */ }
  v = v.replace(/^https?:\/\/[^/]+\/mcp\/(?:private|public)\//i, '')
       .replace(/^https?:\/\/[^/]+\/mcp\//i, '')
       .replace(/\/$/, '').trim();
  return v;
}
const USER_AGENT = 'waleed-in/2.0 (+https://waleed.in)';
/* Real connector test: an actual HTTPS JSON-RPC tools/list call to the
   private MCP endpoint with the presented key, carrying an explicit
   User-Agent (a default library UA can be blocked by Cloudflare with a
   403 that looks exactly like a rejected key). Returns a clear reason. */
async function testPresentedKey(siteUrl, presented, fetchImpl = fetch) {
  const key = normalizeKeyInput(presented);
  if (!key) return { ok: false, stage: 'input', error: 'الصق المفتاح أو رابط الموصل الكامل للاختبار.' };
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 10000);
  try {
    const r = await fetchImpl(siteUrl.replace(/\/$/, '') + '/mcp/private', {
      method: 'POST', signal: ctrl.signal, redirect: 'error',
      headers: { 'content-type': 'application/json', accept: 'application/json',
        authorization: 'Bearer ' + key, 'user-agent': USER_AGENT },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/list', params: {} })
    });
    const text = await r.text().catch(() => '');
    if (r.status === 403 && /1010|cloudflare/i.test(text))
      return { ok: false, stage: 'edge', status: 403,
        error: 'حجب Cloudflare الطلب قبل وصوله للمنصة (403/1010). هذا ليس رفض مفتاح؛ جرّب من شبكة أخرى أو راجع قواعد Cloudflare.' };
    if (r.status === 401) return { ok: false, stage: 'auth', status: 401,
      error: 'وصل الطلب للمنصة ورفضت المفتاح (401): المفتاح غير صحيح أو ملغى أو منتهي.' };
    if (r.status === 503) return { ok: false, stage: 'disabled', status: 503,
      error: 'نقطة MCP الخاص معطلة في الإعدادات أو لا مفتاح فعّال (503).' };
    if (!r.ok) return { ok: false, stage: 'http', status: r.status,
      error: 'ردت نقطة الموصل بحالة ' + r.status + '.' };
    let tools = [];
    try { tools = (JSON.parse(text).result || {}).tools || []; } catch (_) { /* below */ }
    if (!tools.length) return { ok: false, stage: 'protocol', status: r.status,
      error: 'وصل الرد لكن بلا أدوات؛ تحقق من نقطة الاتصال.' };
    const names = tools.map(t => t.name);
    return { ok: true, stage: 'connected', status: r.status, tools: names.length,
      blogAccess: names.includes('create_article_draft'),
      message: names.includes('create_article_draft')
        ? 'الاتصال ناجح فعليًا، والمفتاح يفتح أدوات المدونة.'
        : 'الاتصال ناجح، لكن هذا المفتاح لا يفتح أدوات المدونة (صلاحية قراءة فقط).' };
  } catch (e) {
    return { ok: false, stage: 'network',
      error: 'تعذر الوصول لنقطة الموصل: ' + String(e && e.message || e).slice(0, 160) };
  } finally { clearTimeout(timer); }
}
function publicKey(k) {
  const now = Date.now();
  return { id: k.id, name: k.name, client: k.client, preset: k.preset,
    prefix: k.prefix, createdAt: k.createdAt, expiresAt: k.expiresAt || null,
    revokedAt: k.revokedAt || null, lastUsedAt: k.lastUsedAt || null,
    active: !k.revokedAt && (!k.expiresAt || new Date(k.expiresAt) > now) };
}
function createKey(d, { name, client, preset, expiryDays }) {
  const plain = 'wlk_' + crypto.randomBytes(32).toString('base64url');
  const days = Number(expiryDays);
  const item = { id: store.id(), name: String(name || '').trim().slice(0, 80) || 'اتصال MCP',
    client: CLIENTS.includes(client) ? client : 'custom',
    preset: PRESETS.includes(preset) ? preset : 'content',
    hash: hashKey(plain), prefix: plain.slice(0, 12),
    createdAt: new Date().toISOString(),
    expiresAt: Number.isFinite(days) && days > 0 ? new Date(Date.now() + days * 864e5).toISOString() : null,
    revokedAt: null, lastUsedAt: null };
  d.mcpKeys = Array.isArray(d.mcpKeys) ? d.mcpKeys : [];
  d.mcpKeys.unshift(item);
  return { plain, item };
}
function authenticateKey(d, given) {
  if (!given) return null;
  const h = hashKey(normalizeKeyInput(given));
  const item = (d.mcpKeys || []).find(k => k.hash && k.hash.length === h.length &&
    crypto.timingSafeEqual(Buffer.from(k.hash), Buffer.from(h)));
  if (!item || !publicKey(item).active) return null;
  item.lastUsedAt = new Date().toISOString();
  store.save();
  return item;
}

const PUBLIC_TOOLS = [
  { name: 'get_capabilities', description: 'His four groups of expertise: product, operations and transformation leadership; platforms, integration, modernisation and scale (Build, Connect, Upgrade, Scale); trust, compliance, payments and open banking including KYC, KYB and KYA; automation and the agent economy. Subfields, sector depth tiers and proof projects, in English only.',
    inputSchema: { type: 'object', properties: {} } },
  { name: 'get_projects', description: 'Projects running today and the platforms behind them: NX, Orbit, Business Hub, NX Trust and more.',
    inputSchema: { type: 'object', properties: {} } },
  { name: 'search_blog', description: 'Search the published English blog articles by keyword. Drafts are never returned.',
    inputSchema: { type: 'object', properties: { query: { type: 'string' } }, required: ['query'] } },
  { name: 'get_partnership_paths', description: 'The kinds of opportunity he looks at, and how to introduce each one.',
    inputSchema: { type: 'object', properties: {} } },
  { name: 'submit_request', description: 'Send Waleed a classified request. Show the visitor a summary of exactly what will be sent first, then call again with confirm:true. Without confirm:true, nothing is sent.',
    inputSchema: { type: 'object', properties: {
      intent: { type: 'string', enum: ['venture', 'market-entry', 'transform', 'collaboration', 'leadership', 'media'] },
      name: { type: 'string' }, email: { type: 'string' }, org: { type: 'string' },
      message: { type: 'string' }, lang: { type: 'string', enum: ['en'] },
      confirm: { type: 'boolean', description: 'True only after the visitor has approved the summary.' }
    }, required: ['intent', 'name', 'email', 'message', 'confirm'] } }
];

const PRIVATE_TOOLS = [
  { name: 'create_article_draft', description: 'Create a blog article draft (always draft; publishing is a separate gated step).',
    inputSchema: { type: 'object', properties: {
      title: { type: 'string' }, slug: { type: 'string' }, lang: { type: 'string', enum: ['en', 'ar'] },
      category: { type: 'string', enum: CATEGORIES }, body: { type: 'string' },
      excerpt: { type: 'string' }, answerSummary: { type: 'string' },
      seoTitle: { type: 'string' }, seoDescription: { type: 'string' },
      faq: { type: 'array', items: { type: 'object', properties: { q: { type: 'string' }, a: { type: 'string' } } } }
    }, required: ['title', 'slug', 'lang', 'category', 'body'] } },
  { name: 'update_article', description: 'Update fields of an existing article by id. Setting status published still passes the publish gate.',
    inputSchema: { type: 'object', properties: { id: { type: 'string' } }, required: ['id'] } },
  { name: 'publish_article', description: 'Publish an article by id. The publish gate (SEO title/description, answer summary, 2+ FAQs, body length) is enforced.',
    inputSchema: { type: 'object', properties: { id: { type: 'string' } }, required: ['id'] } },
  { name: 'schedule_social', description: 'Queue a social post for Waleed’s approval (status review). This never publishes directly.',
    inputSchema: { type: 'object', properties: {
      platform: { type: 'string', enum: ['x', 'linkedin', 'instagram'] },
      text: { type: 'string' }, articleSlug: { type: 'string' }, scheduledAt: { type: 'string' }
    }, required: ['platform', 'text'] } },
  { name: 'list_requests', description: 'List classified contact requests, optionally filtered by status.',
    inputSchema: { type: 'object', properties: { status: { type: 'string' } } } },
  { name: 'update_now_log', description: 'Add an entry to the public now-log (English and Arabic).',
    inputSchema: { type: 'object', properties: { textEn: { type: 'string' }, textAr: { type: 'string' } }, required: ['textEn', 'textAr'] } },
  { name: 'set_status', description: 'Set the site focus status.',
    inputSchema: { type: 'object', properties: { focus: { type: 'string', enum: ['partnership', 'building', 'visibility'] } }, required: ['focus'] } }
];

const englishOnly = v => Array.isArray(v) ? v.map(englishOnly) : (v && typeof v === 'object' ? (('en' in v || 'ar' in v) ? englishOnly(v.en ?? '') : Object.fromEntries(Object.entries(v).filter(([k]) => k !== 'ar' && !k.endsWith('Ar')).map(([k, x]) => [k, englishOnly(x)]))) : v);
const ok = data => ({ content: [{ type: 'text', text: JSON.stringify(data, null, 2) }], structuredContent: data });
const toolError = message => ({ content: [{ type: 'text', text: String(message) }], isError: true });

function publicDescriptor(siteUrl) {
  return {
    name: 'waleed-in', version: '2.0.0',
    description: 'Published information from waleed.in, readable by software. Waleed co-founded NX Solutions, where he has worked on building the team and the products and technical solutions that help companies and establishments, through platform building, operations automation, technical integration with government systems, compliance, modernisation and scale, in addition to strategic partnerships with government organisations and companies. He leads product, operations and transformation there, across platforms and integration, verification and payments, and automation and customer agents. Read his expertise, projects, published articles and the opportunities he looks at. Send a request only after the visitor confirms a summary of it. Nothing here commits Waleed to a salary, a price, acceptance or availability.',
    transport: 'streamable-http (JSON-RPC 2.0, POST)',
    endpoint: `${siteUrl}/mcp/public`,
    tools: PUBLIC_TOOLS
  };
}

function callPublic(name, args, ctx) {
  const d = store.load();
  switch (name) {
    case 'get_capabilities':
      return ok(englishOnly({ profile: agent.profile(), capabilities: agent.capabilities(), sectors: agent.sectors(), expertiseFields: agent.expertiseFields(), capabilityThemes: agent.capabilityThemes() }));
    case 'get_projects':
      return ok(englishOnly({ projects: agent.projects() }));
    case 'search_blog': {
      const q = String(args.query || '').trim().toLowerCase();
      if (!q) return toolError('query is required');
      const terms = q.split(/\s+/).filter(Boolean);
      const hits = d.articles.filter(a => a.status === 'published' && a.lang === 'en')
        .map(a => {
          const hay = `${a.title} ${a.summary || ''} ${a.answerSummary || ''} ${a.body || ''} ${a.category || ''}`.toLowerCase();
          return { a, score: terms.filter(t => hay.includes(t)).length };
        })
        .filter(x => x.score > 0).sort((x, y) => y.score - x.score)
        .map(({ a }) => ({ slug: a.slug, lang: a.lang, category: a.category || '', title: a.title,
          summary: a.answerSummary || a.summary || '', url: `${ctx.siteUrl}/en/blog/${a.slug}/`,
          publishedAt: a.publishedAt }));
      return ok({ query: args.query, results: hits });
    }
    case 'get_partnership_paths':
      return ok({ doors: agent.doors().map(door => ({ ...englishOnly(door), start: `${ctx.siteUrl}/en/contact/?intent=${door.id}` })) });
    case 'submit_request': {
      if (args.confirm !== true) {
        return toolError('Not submitted. Show the visitor a summary of this request first ' +
          `(intent: ${args.intent || '?'}, name: ${args.name || '?'}, email: ${args.email || '?'}, ` +
          `message: ${String(args.message || '').slice(0, 200)}), get their explicit approval, ` +
          'then call submit_request again with confirm:true.');
      }
      const result = ctx.createRequest({ ...args, lang: 'en' }, ctx.ip, 'mcp-public');
      if (result.errors) return toolError(result.errors.join(' '));
      return ok({ submitted: true, ref: result.ref,
        note: 'Received and filed in Waleed’s inbox. He replies himself. Nothing here is a commitment.' });
    }
    default:
      return null;
  }
}

const ARTICLE_FIELDS = ['title', 'slug', 'lang', 'category', 'body', 'summary', 'excerpt',
  'answerSummary', 'seoTitle', 'seoDescription', 'faq', 'pillar', 'status'];

function callPrivate(name, args, ctx) {
  const d = store.load();
  switch (name) {
    case 'create_article_draft': {
      const errors = [];
      if (!args.title || String(args.title).trim().length < 3) errors.push('title is required.');
      if (!/^[a-z0-9-]+$/.test(args.slug || '')) errors.push('slug must be lowercase English letters, digits and hyphens.');
      if (!['en', 'ar'].includes(args.lang)) errors.push('lang must be en or ar.');
      if (!CATEGORIES.includes(args.category)) errors.push(`category must be one of: ${CATEGORIES.join(', ')}.`);
      if (!args.body || String(args.body).trim().length < 50) errors.push('body is too short for a draft.');
      if (d.articles.some(a => a.slug === args.slug)) errors.push('slug is already used by another article.');
      if (errors.length) return toolError(errors.join(' '));
      const item = { id: store.id(), createdAt: new Date().toISOString(), publishedAt: null,
        status: 'draft', demo: false, source: 'mcp-private',
        title: String(args.title).trim(), slug: args.slug, lang: args.lang, category: args.category,
        pillar: args.category, body: String(args.body),
        summary: String(args.excerpt || args.answerSummary || ''),
        answerSummary: String(args.answerSummary || ''),
        seoTitle: String(args.seoTitle || ''), seoDescription: String(args.seoDescription || ''),
        faq: Array.isArray(args.faq) ? args.faq.filter(f => f && f.q && f.a) : [] };
      d.articles.unshift(item); store.save();
      return ok({ created: true, article: item });
    }
    case 'update_article': {
      const item = d.articles.find(a => a.id === args.id);
      if (!item) return toolError('article not found');
      const merged = { ...item };
      for (const f of ARTICLE_FIELDS) if (args[f] !== undefined) merged[f] = args[f];
      if (merged.category && !CATEGORIES.includes(merged.category)) return toolError(`category must be one of: ${CATEGORIES.join(', ')}.`);
      if (d.articles.some(a => a.slug === merged.slug && a.id !== item.id)) return toolError('slug is already used by another article.');
      const gate = ctx.publishGate(merged);
      if (gate.length) return toolError(gate.join(' '));
      if (merged.status === 'published' && !merged.publishedAt) merged.publishedAt = new Date().toISOString();
      Object.assign(item, merged); store.save();
      return ok({ updated: true, article: item });
    }
    case 'publish_article': {
      const item = d.articles.find(a => a.id === args.id);
      if (!item) return toolError('article not found');
      const candidate = { ...item, status: 'published' };
      const gate = ctx.publishGate(candidate);
      if (gate.length) return toolError(`Publish gate: ${gate.join(' ')}`);
      item.status = 'published';
      item.publishedAt = item.publishedAt || new Date().toISOString();
      store.save();
      return ok({ published: true, slug: item.slug, url: `${ctx.siteUrl}/${item.lang}/blog/${item.slug}/` });
    }
    case 'schedule_social': {
      const channel = CHANNELS[String(args.platform || '').toLowerCase()];
      if (!channel) return toolError('platform must be x, linkedin or instagram.');
      if (!args.text || String(args.text).trim().length < 3) return toolError('text is required.');
      const article = args.articleSlug ? d.articles.find(a => a.slug === args.articleSlug) : null;
      const item = { id: store.id(), channel, status: 'review',
        scheduledAt: args.scheduledAt || null, text: String(args.text).trim(),
        variants: { x: '', linkedin: '', instagram: '' }, origin: 'mcp-private',
        articleSlug: args.articleSlug || null, articleId: article ? article.id : null,
        approvedBy: null, demo: false, createdAt: new Date().toISOString() };
      d.social.unshift(item);
      notify(d, { type: 'content.review', title: 'منشور ينتظر اعتمادك', body: item.text.slice(0, 120), href: '#/social' });
      store.save();
      return ok({ queued: true, status: 'review', social: item,
        note: 'Queued for Waleed’s approval. Nothing publishes until he approves it in the admin queue.' });
    }
    case 'list_requests': {
      let out = d.requests.slice().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      if (args.status) out = out.filter(r => r.status === args.status);
      return ok({ requests: out });
    }
    case 'update_now_log': {
      if (!args.textEn || !args.textAr) return toolError('textEn and textAr are both required.');
      d.settings.nowLog = Array.isArray(d.settings.nowLog) ? d.settings.nowLog : [];
      const entry = { id: store.id(), textEn: String(args.textEn).trim(),
        textAr: String(args.textAr).trim(), at: new Date().toISOString() };
      d.settings.nowLog.unshift(entry);
      d.settings.nowLog = d.settings.nowLog.slice(0, 20);
      store.save();
      return ok({ updated: true, entry, nowLog: d.settings.nowLog });
    }
    case 'set_status': {
      const focus = args.focus === 'leadership' ? 'partnership' : args.focus;
      if (!['partnership', 'building', 'visibility'].includes(focus)) {
        return toolError('focus must be partnership, building or visibility.');
      }
      d.settings.focus = focus; store.save();
      return ok({ updated: true, focus });
    }
    default:
      return null;
  }
}

function rpc(res, sendJson, idValue, result) {
  return sendJson(res, 200, { jsonrpc: '2.0', id: idValue ?? null, result });
}
function rpcError(res, sendJson, idValue, code, message, status = 200) {
  return sendJson(res, status, { jsonrpc: '2.0', id: idValue ?? null, error: { code, message } });
}

/* ctx: { readBody, sendJson, createRequest, publishGate, siteUrl } */
async function handle(req, res, url, ctx) {
  const isPrivate = url.pathname === '/mcp/private';
  /* Settings-hub switches (NX MCP settings copy): enable/disable per
     surface and per tool, persisted in the data store, enforced here. */
  const mcpSettings = (store.load().settings || {}).mcp || {};
  const disabledTools = new Set(mcpSettings.disabledTools || []);
  if (!isPrivate && mcpSettings.publicEnabled === false)
    return ctx.sendJson(res, 503, { error: 'public MCP is disabled in admin settings' });
  if (isPrivate && mcpSettings.privateEnabled === false)
    return ctx.sendJson(res, 503, { error: 'private MCP is disabled in admin settings' });
  if (req.method === 'GET') {
    if (isPrivate) return ctx.sendJson(res, 405, { error: 'POST JSON-RPC with a Bearer token.' });
    return ctx.sendJson(res, 200, publicDescriptor(ctx.siteUrl));
  }
  if (req.method !== 'POST') return ctx.sendJson(res, 405, { error: 'method not allowed' });

  let preset = 'full';
  if (isPrivate) {
    const token = process.env.MCP_PRIVATE_TOKEN;
    const given = normalizeKeyInput(req.headers.authorization || '');
    let authed = false;
    if (token && given) {
      const a = Buffer.from(given), b = Buffer.from(token);
      authed = a.length === b.length && crypto.timingSafeEqual(a, b);
    }
    if (!authed) {
      const key = authenticateKey(store.load(), given);
      if (key) { authed = true; preset = key.preset; }
    }
    if (!authed) {
      if (!token && !(store.load().mcpKeys || []).some(k => publicKey(k).active))
        return ctx.sendJson(res, 503, { error: 'private MCP is disabled (no MCP_PRIVATE_TOKEN and no active connector key)' });
      return ctx.sendJson(res, 401, { error: 'unauthorized' });
    }
  }

  let body;
  try { body = await ctx.readBody(req); }
  catch { return rpcError(res, ctx.sendJson, null, -32700, 'parse error', 400); }
  const { id: idValue, method, params = {} } = body || {};
  if (idValue === undefined && String(method || '').startsWith('notifications/')) {
    res.writeHead(204); return res.end();
  }
  switch (method) {
    case 'initialize':
      return rpc(res, ctx.sendJson, idValue, {
        protocolVersion: params.protocolVersion || '2024-11-05',
        capabilities: { tools: {} },
        serverInfo: { name: isPrivate ? 'waleed-in-private' : 'waleed-in', version: '2.0.0' },
        instructions: isPrivate
          ? 'Private publishing/management surface. Article publish gate and social approval queue always apply.'
          : 'Read areas of expertise, projects, published blog and opportunities he considers. Submit requests only after the visitor confirms a summary (confirm:true). Never commit Waleed to a salary, price, acceptance or availability.'
      });
    case 'ping':
      return rpc(res, ctx.sendJson, idValue, {});
    case 'tools/list':
      return rpc(res, ctx.sendJson, idValue, { tools: (isPrivate ? PRIVATE_TOOLS : PUBLIC_TOOLS).filter(t => !disabledTools.has(t.name) && (!isPrivate || presetAllows(preset, t.name))) });
    case 'tools/call': {
      const name = params.name;
      if (disabledTools.has(name)) return rpcError(res, ctx.sendJson, idValue, -32602, `tool disabled in admin settings: ${name}`);
      if (isPrivate && !presetAllows(preset, name)) return rpcError(res, ctx.sendJson, idValue, -32602, `tool not allowed for this connector key preset (${preset}): ${name}`);
      const args = params.arguments || {};
      const callCtx = { ...ctx, ip: req.socket.remoteAddress || 'local' };
      const result = isPrivate ? callPrivate(name, args, callCtx) : callPublic(name, args, callCtx);
      if (result === null) return rpcError(res, ctx.sendJson, idValue, -32602, `unknown tool: ${name}`);
      return rpc(res, ctx.sendJson, idValue, result);
    }
    default:
      return rpcError(res, ctx.sendJson, idValue, -32601, `method not found: ${method}`);
  }
}

module.exports = { handle, publicDescriptor, PUBLIC_TOOLS, PRIVATE_TOOLS, PRESETS, CLIENTS, presetAllows, createKey, publicKey, authenticateKey, hashKey, normalizeKeyInput, testPresentedKey, USER_AGENT };
