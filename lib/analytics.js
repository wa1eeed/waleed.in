'use strict';
/* Unified analytics (NX Admin Hub التحليلات copy, owner 2026-12-31).
   Same tabs/workflow/precision as NX, adapted to personal-site real
   tracked data only: page events + requests + share links. No invented
   figures, no demo block, no IP stored. Visitor/session ids are random
   first-party cookies; device/browser/os are parsed, raw UA is not kept.
   Legacy events (before ids existed) count as page views and as
   single-page visits, labelled in notes. */
const DAY = 864e5;
const riyadhDay = t => new Date(new Date(t).getTime() + 3 * 3600e3).toISOString().slice(0, 10);
const todayRiyadh = () => riyadhDay(Date.now());
const addDays = (day, n) => new Date(Date.parse(day + 'T00:00:00Z') + n * DAY).toISOString().slice(0, 10);
const validDay = s => /^\d{4}-\d{2}-\d{2}$/.test(s || '') && !Number.isNaN(Date.parse(s));

function parseUa(ua = '') {
  const device = /iPad|Tablet/i.test(ua) ? 'tablet' : /Mobi|Android|iPhone/i.test(ua) ? 'mobile' : 'desktop';
  const browser = /Edg\//.test(ua) ? 'Edge' : /OPR\/|Opera/.test(ua) ? 'Opera' : /Firefox\//.test(ua) ? 'Firefox'
    : /Chrome\/|Chromium\//.test(ua) ? 'Chrome' : /Safari\//.test(ua) ? 'Safari' : 'Other';
  const os = /Windows/.test(ua) ? 'Windows' : /Android/.test(ua) ? 'Android' : /iPhone|iPad|iOS/.test(ua) ? 'iOS'
    : /Mac OS X/.test(ua) ? 'macOS' : /Linux/.test(ua) ? 'Linux' : 'Other';
  return { device, browser, os };
}
const SOCIAL = /(^|\.)(x\.com|twitter\.com|t\.co|linkedin\.com|instagram\.com|facebook\.com|fb\.com|threads\.net|reddit\.com|youtube\.com|tiktok\.com|snapchat\.com)$/i;
const SEARCH = /(^|\.)(google\.|bing\.com|duckduckgo\.com|yahoo\.|ecosia\.org|brave\.com)/i;
function channelOf(e) {
  const utm = e.utm || {}, medium = (utm.medium || '').toLowerCase(), source = (utm.source || '').toLowerCase();
  if (/cpc|ppc|paid/.test(medium)) return 'paid';
  if (medium === 'email' || source === 'email') return 'email';
  if (medium === 'social' || /^(x|twitter|linkedin|instagram|facebook|threads|reddit|youtube|tiktok|snapchat|whatsapp)$/.test(source)) return 'social';
  if (medium === 'organic' || SEARCH.test(e.ref || '')) return 'search';
  if (SOCIAL.test(e.ref || '')) return 'social';
  if (utm.source || utm.campaign) return 'campaign';
  if (e.ref) return 'referral';
  return 'direct';
}
const sourceOf = e => (e.utm && e.utm.source) || e.refParam || e.ref || 'direct';
const kindOf = path => /\/blog\//.test(path) ? 'blog' : 'site';
const pct = (a, b) => b ? Math.round(a / b * 1000) / 10 : null;

/* Group events into visits (sessions). Legacy events without sid are
   each a single-page visit; consecutive same-visitor events within
   30 minutes also join when sid is missing but vid exists. */
function visitsOf(events) {
  const sorted = events.slice().sort((a, b) => new Date(a.at) - new Date(b.at));
  const visits = [], open = new Map();
  for (const e of sorted) {
    const key = e.sid || (e.vid ? 'v:' + e.vid : null);
    let v = key ? open.get(key) : null;
    if (v && new Date(e.at) - new Date(v.ended_at) > 30 * 60e3) v = null;
    if (!v) {
      v = { id: e.sid || ('legacy-' + visits.length), visitor_id: e.vid || null, started_at: e.at, ended_at: e.at,
        entry: e.path, exit: e.path, source: sourceOf(e), channel: channelOf(e), ref: e.ref || '',
        utm: e.utm || {}, lang: e.lang, device: e.device || 'desktop', browser: e.browser || 'Other',
        os: e.os || 'Other', pages: [], legacy: !e.sid };
      visits.push(v); if (key) open.set(key, v);
    }
    v.pages.push({ path: e.path, at: e.at }); v.ended_at = e.at; v.exit = e.path;
  }
  for (const v of visits) {
    v.page_views = v.pages.length;
    v.duration_seconds = Math.max(0, Math.round((new Date(v.ended_at) - new Date(v.started_at)) / 1000));
    v.bounced = v.page_views === 1;
  }
  return visits;
}

function overview(d, q = {}) {
  const to = validDay(q.to) ? q.to : todayRiyadh();
  let from = validDay(q.from) ? q.from : addDays(to, -29);
  if (from > to) from = to;
  const span = Math.round((Date.parse(to) - Date.parse(from)) / DAY) + 1;
  const compare = q.compare !== 'none';
  const prevTo = addDays(from, -1), prevFrom = addDays(prevTo, -(span - 1));
  const inRange = (at, a, b) => { const day = riyadhDay(at); return day >= a && day <= b; };
  const all = (d.pageEvents || []).filter(e => e && e.at && e.path);
  const requests = (d.requests || []).filter(r => !r.deletedAt);
  const filters = {};
  for (const k of ['source', 'medium', 'campaign', 'channel', 'path', 'entry', 'device', 'kind', 'lang', 'visitor'])
    if (q[k]) filters[k] = String(q[k]).slice(0, 120);
  const matchEvent = e => {
    const utm = e.utm || {};
    if (filters.source && sourceOf(e) !== filters.source) return false;
    if (filters.medium && (utm.medium || '') !== filters.medium) return false;
    if (filters.campaign && (utm.campaign || '') !== filters.campaign) return false;
    if (filters.channel && channelOf(e) !== filters.channel) return false;
    if (filters.path && e.path !== filters.path) return false;
    if (filters.device && (e.device || 'desktop') !== filters.device) return false;
    if (filters.kind && kindOf(e.path) !== filters.kind) return false;
    if (filters.lang && e.lang !== filters.lang) return false;
    if (filters.visitor && e.vid !== filters.visitor) return false;
    return true;
  };
  const rangeEvents = (a, b) => all.filter(e => inRange(e.at, a, b) && matchEvent(e));
  let events = rangeEvents(from, to);
  let visits = visitsOf(events);
  if (filters.entry) { visits = visits.filter(v => v.entry === filters.entry); const ids = new Set(visits.map(v => v.id)); events = events.filter(e => visits.some(v => v.pages.some(p => p.at === e.at && p.path === e.path))); void ids; }
  const prevEvents = compare ? rangeEvents(prevFrom, prevTo) : [];
  const prevVisits = compare ? visitsOf(prevEvents) : [];
  const reqIn = (a, b) => requests.filter(r => inRange(r.createdAt, a, b)
    && (!filters.source || ((r.utm || {}).utm_source || 'direct') === filters.source)
    && (!filters.campaign || ((r.utm || {}).utm_campaign || '') === filters.campaign));
  const reqs = reqIn(from, to), prevReqs = compare ? reqIn(prevFrom, prevTo) : [];
  const shareClicks = (d.shareLinks || []).reduce((n, l) => n + (l.clicks || 0), 0);
  const kpisOf = (ev, vs, rq) => {
    const visitors = new Set(vs.map(v => v.visitor_id).filter(Boolean));
    const firstSeen = new Map();
    for (const e of all) if (e.vid && (!firstSeen.has(e.vid) || e.at < firstSeen.get(e.vid))) firstSeen.set(e.vid, e.at);
    let nw = 0, ret = 0;
    for (const id of visitors) (inRange(firstSeen.get(id), from, to) ? nw++ : ret++);
    const durations = vs.filter(v => v.duration_seconds > 0);
    return { visits: vs.length, visitors: visitors.size, new_visitors: nw, returning_visitors: ret,
      page_views: ev.length, pages_per_visit: vs.length ? Math.round(ev.length / vs.length * 100) / 100 : null,
      avg_duration_seconds: durations.length ? Math.round(durations.reduce((n, v) => n + v.duration_seconds, 0) / durations.length) : null,
      bounce_rate: vs.length ? pct(vs.filter(v => v.bounced).length, vs.length) : null,
      requests: rq.length, visitor_to_request: pct(rq.length, vs.length),
      share_clicks: shareClicks };
  };
  const kpis = kpisOf(events, visits, reqs);
  const previous = compare ? kpisOf(prevEvents, prevVisits, prevReqs) : null;
  const series = Array.from({ length: span }, (_, i) => {
    const day = addDays(from, i), prevDay = addDays(prevFrom, i);
    const ev = events.filter(e => riyadhDay(e.at) === day);
    const vs = visits.filter(v => riyadhDay(v.started_at) === day);
    return { day, visits: vs.length, visitors: new Set(vs.map(v => v.visitor_id).filter(Boolean)).size,
      page_views: ev.length, requests: reqs.filter(r => riyadhDay(r.createdAt) === day).length,
      prev_day: compare ? prevDay : null,
      prev_visits: compare ? prevVisits.filter(v => riyadhDay(v.started_at) === prevDay).length : null };
  });
  const group = (items, keyFn, valFn) => {
    const m = new Map();
    for (const x of items) { const k = keyFn(x); const o = m.get(k) || { key: k, visits: 0, visitors: new Set(), page_views: 0, requests: 0 };
      o.visits++; if (x.visitor_id) o.visitors.add(x.visitor_id); o.page_views += x.page_views || 1; if (valFn) valFn(o, x); m.set(k, o); }
    return [...m.values()].map(o => ({ ...o, visitors: o.visitors.size })).sort((a, b) => b.visits - a.visits);
  };
  const channels = group(visits, v => v.channel);
  const devices = group(visits, v => v.device);
  const languages = group(visits, v => v.lang || 'other');
  const browsers = group(visits, v => v.browser);
  const os = group(visits, v => v.os);
  const referrers = group(visits.filter(v => v.ref), v => v.ref).map(o => ({ host: o.key, visits: o.visits, visitors: o.visitors }));
  const pageMap = new Map();
  for (const e of events) { const o = pageMap.get(e.path) || { path: e.path, kind: kindOf(e.path), views: 0, visitors: new Set(), entries: 0, last_at: e.at };
    o.views++; if (e.vid) o.visitors.add(e.vid); if (e.at > o.last_at) o.last_at = e.at; pageMap.set(e.path, o); }
  for (const v of visits) { const o = pageMap.get(v.entry); if (o) o.entries++; }
  const pages = [...pageMap.values()].map(o => ({ ...o, visitors: o.visitors.size,
    requests: reqs.filter(r => r.pagePath === o.path).length })).sort((a, b) => b.views - a.views);
  const entryMap = new Map();
  for (const v of visits) { const o = entryMap.get(v.entry) || { path: v.entry, visits: 0, bounces: 0, durations: [], requests: 0 };
    o.visits++; if (v.bounced) o.bounces++; if (v.duration_seconds) o.durations.push(v.duration_seconds); entryMap.set(v.entry, o); }
  const entry_pages = [...entryMap.values()].map(o => ({ path: o.path, visits: o.visits,
    bounce_rate: pct(o.bounces, o.visits),
    avg_duration_seconds: o.durations.length ? Math.round(o.durations.reduce((a, b) => a + b, 0) / o.durations.length) : null,
    requests: reqs.filter(r => r.pagePath === o.path).length })).sort((a, b) => b.visits - a.visits);
  const srcMap = new Map();
  for (const v of visits) { const utm = v.utm || {};
    const key = [v.source, utm.medium || '', utm.campaign || '', utm.content || ''].join('|');
    const o = srcMap.get(key) || { source: v.source, medium: utm.medium || '', campaign: utm.campaign || '',
      content: utm.content || '', channel: v.channel, visits: 0, visitors: new Set(), page_views: 0, entry: v.entry, requests: 0 };
    o.visits++; if (v.visitor_id) o.visitors.add(v.visitor_id); o.page_views += v.page_views; srcMap.set(key, o); }
  for (const o of srcMap.values()) o.requests = reqs.filter(r => ((r.utm || {}).utm_source || 'direct') === o.source
    && ((r.utm || {}).utm_campaign || '') === o.campaign).length;
  const sources = [...srcMap.values()].map(o => ({ ...o, visitors: o.visitors.size,
    conversion: pct(o.requests, o.visits) })).sort((a, b) => b.visits - a.visits);
  const heat = new Map();
  for (const v of visits) { const t = new Date(new Date(v.started_at).getTime() + 3 * 3600e3);
    const dow = ((t.getUTCDay() + 6) % 7) + 1, hour = t.getUTCHours();
    const k = dow + '-' + hour; heat.set(k, (heat.get(k) || 0) + 1); }
  const heatmap = [...heat.entries()].map(([k, n]) => { const [dow, hour] = k.split('-').map(Number); return { dow, hour, visits: n }; });
  const pathCount = new Map();
  for (const v of visits) for (let i = 1; i < v.pages.length; i++) {
    if (v.pages[i - 1].path === v.pages[i].path) continue;
    const k = v.pages[i - 1].path + ' → ' + v.pages[i].path; pathCount.set(k, (pathCount.get(k) || 0) + 1); }
  const journey = { approximate: visits.some(v => v.legacy),
    note: 'رحلة كل زيارة بصفحاتها بالترتيب. الزيارات القديمة قبل معرف الزائر تظهر زيارة من صفحة واحدة.',
    paths: [...pathCount.entries()].map(([p, n]) => { const [f, t] = p.split(' → '); return { from: f, to: t, visits: n }; })
      .sort((a, b) => b.visits - a.visits).slice(0, 20),
    entries: entry_pages.slice(0, 5).map(o => ({ path: o.path, visits: o.visits })) };
  const countBy = list => list.reduce((m, x) => (m[x.status] = (m[x.status] || 0) + 1, m), {});
  const byIntent = {}; for (const r of reqs) byIntent[r.intent] = (byIntent[r.intent] || 0) + 1;
  const breakdown = by => {
    const rows = by === 'source' ? sources.map(s => ({ key: s.source, visits: s.visits, visitors: s.visitors, requests: s.requests }))
      : by === 'device' ? devices.map(x => ({ key: x.key, visits: x.visits, visitors: x.visitors, requests: 0 }))
      : by === 'day' ? series.map(s => ({ key: s.day, visits: s.visits, visitors: s.visitors, requests: s.requests }))
      : pages.map(p => ({ key: p.path, visits: p.entries, visitors: p.visitors, requests: p.requests }));
    return rows.map(r => ({ ...r, conversion: pct(r.requests, r.visits) }));
  };
  return { range: { from, to }, compare_range: compare ? { from: prevFrom, to: prevTo } : null,
    filters, kpis, previous, series, channels, devices, languages, browsers, os, referrers,
    pages, entry_pages, sources, heatmap, journey,
    recent: visits.slice().sort((a, b) => new Date(b.started_at) - new Date(a.started_at)).slice(0, 50),
    shareLinks: (d.shareLinks || []).map(l => ({ ...l,
      requests: requests.filter(r => r.utm && r.utm.utm_source === l.source && r.utm.utm_campaign === l.campaign).length })),
    funnel: { visits: kpis.visits, visitors: kpis.visitors, page_views: kpis.page_views,
      share_clicks: shareClicks, requests: reqs.length,
      rates: { visit_to_request: pct(reqs.length, kpis.visits), pageview_to_request: pct(reqs.length, kpis.page_views) } },
    breakdowns: { page: breakdown('page'), source: breakdown('source'), device: breakdown('device'), day: breakdown('day') },
    content: { articlesByStatus: countBy(d.articles || []), socialByStatus: countBy(d.social || []),
      calendarByStatus: countBy(d.calendar || []), requestsByStatus: countBy(reqs), requestsByIntent: byIntent,
      publishedArticles: (d.articles || []).filter(a => a.status === 'published').length,
      requestsTotal: requests.length },
    notes: ['القياس محلي حقيقي: الصفحة واللغة والمصدر وUTM والجهاز، بمعرف زائر عشوائي في كوكيز الطرف الأول، وبلا IP ولا نص متصفح محفوظ.',
      'الطلبات تنسب لمصدرها وحملتها من UTM، ولصفحة إرسالها إن سجلت.',
      'لا أرقام تجريبية في هذه الصفحة؛ ما لم يقس يظهر فارغًا.'] };
}
function visitorJourney(d, id) {
  const events = (d.pageEvents || []).filter(e => e.vid === id);
  const visits = visitsOf(events);
  return { visitor_id: id, visits: visits.sort((a, b) => new Date(b.started_at) - new Date(a.started_at)),
    requests: (d.requests || []).filter(r => !r.deletedAt && r.visitorId === id)
      .map(r => ({ ref: r.ref, intent: r.intent, at: r.createdAt })) };
}
module.exports = { overview, visitorJourney, parseUa, channelOf, visitsOf, riyadhDay };
