'use strict';
/* waleed.in admin — NX Admin Hub copy (authorised by Waleed 2026-12-29).
   Structure, tabs, order and workflow copied from the local NX hub source
   (~/workspace/projects/nx-website/backend/src/admin/public/admin.js):
   grouped sidebar (المحتوى → الطلبات → التسويق → النظام), content calendar
   (week/month, channel filter, add-menu, drag-to-move, مواضيع بلا موعد),
   blog tabs (المقالات / النشر في السوشال / الإعدادات) with review cards,
   social tabs (الجدول / الإعدادات) with plan + day groups, analytics
   cards/charts/tables, requests inbox, «الذكاء الاصطناعي والربط» status
   page, and one settings hub with a side menu. Adapted only where the
   data differs (personal site, not NX): no CRM/finance/affiliates, colours
   are waleed.in G2. Preview: social publishing is a labelled simulation;
   nothing leaves this machine. */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
async function api(method, path, body) {
  const r = await fetch('/api/admin' + path, {
    method, headers: { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body)
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error((j.errors || [j.error || 'حدث خطأ']).join(' '));
  return j;
}
const fmtDate = iso => iso ? new Date(iso).toLocaleString('ar-SA-u-ca-gregory', { dateStyle: 'medium', timeStyle: 'short' }) : '—';
const fmtDay = iso => iso ? new Date(iso).toLocaleDateString('ar-SA-u-ca-gregory', { weekday: 'long', day: 'numeric', month: 'long' }) : '—';
const fmtTime = iso => iso ? new Date(iso).toLocaleTimeString('ar-SA-u-ca-gregory', { hour: 'numeric', minute: '2-digit' }) : '';
const toLocalInput = iso => { if (!iso) return ''; const d = new Date(iso); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 16); };
const num = n => Number(n || 0).toLocaleString('en');

const CAL_ST = { idea: ['في الخطة', ''], drafting: ['قيد الكتابة', 'info'], review: ['ينتظر اعتمادك', 'warn'], scheduled: ['مجدول', 'ok'], published: ['منشور', 'done'] };
const ART_ST = { draft: ['مسودة', ''], review: ['ينتظر اعتمادك', 'warn'], scheduled: ['مجدول', 'ok'], published: ['منشور', 'done'], archived: ['مؤرشف', ''] };
const SOC_ST = { idea: ['في الخطة', ''], drafting: ['يُعاد تعديله', 'warn'], review: ['ينتظر اعتمادك', 'warn'], approved: ['جاهز في الطابور', 'info'], scheduled: ['مجدول', 'ok'], published_simulated: ['نُشر (محاكاة معاينة)', 'done'], cancelled: ['ملغي', ''], failed: ['فشل', 'bad'] };
const REQ_ST = { new: ['جديد', 'warn'], reviewing: ['قيد المراجعة', 'info'], replied: ['تم الرد', 'ok'], closed: ['مغلق', ''], archived: ['مؤرشف', ''] };
const INTENTS = { venture: 'شراكات استراتيجية', 'market-entry': 'دخول السوق السعودي والخليجي', transform: 'التحول التشغيلي', collaboration: 'تعاون في بناء منتج ومنصة', leadership: 'مهام قيادية عليا', media: 'حضور معرفي وتدريب' };
const CHANNELS = { blog: 'المدونة', x: 'إكس', instagram: 'إنستغرام', linkedin: 'لينكدإن' };
const ENGINES = { trust: 'الثقة والامتثال', money: 'المدفوعات والمصرفية المفتوحة', platforms: 'منصات القطاعات المنظمة', agentic: 'أتمتة العمليات بالذكاء الاصطناعي', 'agent-ready': 'اقتصاد الوكلاء والجاهزية لهم', general: 'عام' };
const tag = (map, k) => { const [label, cls] = map[k] || [k, '']; return `<span class="tag ${cls}">${esc(label)}</span>`; };
const options = (map, sel) => Object.entries(map).map(([k, v]) => `<option value="${k}" ${k === sel ? 'selected' : ''}>${esc(Array.isArray(v) ? v[0] : v)}</option>`).join('');
const demoTag = x => x && x.demo ? ' <span class="tag warn">تجريبي</span>' : '';

let state = { requestsNew: 0, reviewCount: 0, notificationsUnread: 0 };
const view = () => $('#view');

function toast(text, ok = true) {
  let t = $('#toast');
  if (!t) { t = document.createElement('div'); t.id = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
  t.textContent = text; t.className = 'toast show ' + (ok ? 'ok' : 'err');
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 3600);
}

/* NX shell: grouped sidebar in the order the work flows, page title +
   primary action top-start, account/site actions at the foot. */
const NAV = [
  [null, [['overview', 'نظرة عامة']]],
  ['المحتوى', [['calendar', 'تقويم المحتوى'], ['blog', 'المدونة'], ['social', 'السوشال ميديا'], ['media', 'مكتبة الصور والمقاطع']]],
  ['الطلبات', [['requests', 'الطلبات والاستفسارات']]],
  ['التسويق', [['analytics', 'التحليلات'], ['statistics', 'الإحصائيات']]],
  ['النظام', [['notifications', 'الإشعارات'], ['ai', 'الذكاء الاصطناعي والربط'], ['settings', 'الإعدادات']]]
];
/* The shell is built ONCE and never re-rendered (owner 2026-12-31,
   NX behaviour): clicking a section updates only the content area.
   The sidebar stays fixed, its nav keeps its scroll position, the
   content scrolls independently, and the active item is kept in
   view inside the nav without moving the page. */
let shellActive = null;
const navBadge = k =>
  (k === 'requests' && state.requestsNew) ? state.requestsNew :
  (k === 'notifications' && state.notificationsUnread) ? state.notificationsUnread :
  ((k === 'blog' || k === 'social') && state.reviewCount) ? state.reviewCount : 0;
function updateNav(active) {
  const nav = $('#side nav'); if (!nav) return;
  $$('a[data-nav]', nav).forEach(a => {
    const k = a.dataset.nav, on = k === active;
    a.classList.toggle('active', on);
    if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    let b = a.querySelector('.badge'); const n = navBadge(k);
    if (n && !b) { b = document.createElement('span'); b.className = 'badge' + ((k === 'blog' || k === 'social') ? ' soft' : ''); a.appendChild(b); }
    if (b) { if (n) b.textContent = n; else b.remove(); }
  });
  /* Scroll position is the owner's: navigation never moves the
     sidebar (owner 2026-12-31). Only the active styling changes. */
}
function shell(active, title, sub, actionsHtml = '') {
  const bell = `<a class="btn sm" href="#/notifications" aria-label="الإشعارات" title="الإشعارات"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>${state.notificationsUnread ? `<span class="badge" style="background:var(--emerald-lux);color:#fff;border-radius:999px;padding:0 8px;font-weight:800">${state.notificationsUnread}</span>` : ''}</a>`;
  if ($('#side')) {
    /* Navigation: sidebar untouched, only head + content update. */
    updateNav(active);
    $('#page-title').textContent = title;
    const subEl = $('#page-sub');
    subEl.textContent = sub || ''; subEl.hidden = !sub;
    $('#page-actions').innerHTML = actionsHtml + bell;
    $('#view').innerHTML = '<p class="muted">جارٍ التحميل…</p>';
    if (active !== shellActive) $('.main').scrollTop = 0;
    document.body.classList.remove('nav-open');
    shellActive = active;
    return;
  }
  const nav = NAV.map(([group, links]) =>
    (group ? `<div class="snav-h">${group}</div>` : '') + links.map(([k, label]) =>
      `<a href="#/${k}" data-nav="${k}">${label}</a>`).join('')).join('');
  $('#app').innerHTML = `<div class="shell">
    <header class="topbar">
      <button class="menu-btn" id="menu-btn" type="button" aria-label="فتح القائمة" aria-controls="side" aria-expanded="false"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg></button>
      <div class="tb-brand">وليد الحربي<small>waleed.in · لوحة الإدارة</small></div>
    </header>
    <aside class="side" id="side">
      <div class="brand">وليد الحربي<small>waleed.in · لوحة الإدارة</small></div>
      <nav aria-label="القائمة الرئيسية">${nav}</nav>
      <div class="side-foot">
        <p class="preview-flag">النشر في السوشال محاكاة معلّمة حتى ربط المنصات؛ البريد عبر Resend عند ضبطه في الإعدادات.</p>
        <div class="row"><a class="btn sm" href="/en/" target="_blank" rel="noopener">الموقع</a>
        <button class="btn sm" id="logout" type="button">خروج</button></div>
      </div>
    </aside>
    <div class="scrim" id="scrim"></div>
    <div class="main" id="main">
      <div class="page-head"><div><h1 id="page-title">${esc(title)}</h1><p id="page-sub" ${sub ? '' : 'hidden'}>${esc(sub || '')}</p></div>
      <div class="row" id="page-actions">${actionsHtml}${bell}</div></div>
      <div id="view"><p class="muted">جارٍ التحميل…</p></div>
    </div></div>`;
  shellActive = active;
  updateNav(active);
  $('#logout').onclick = async () => { if (!await confirmAction({ title: 'تسجيل الخروج؟', body: 'ستخرج من لوحة التحكم، وتحتاج تسجيل الدخول من جديد للرجوع.', confirmLabel: 'تسجيل الخروج' })) return; await api('POST', '/logout'); location.href = '/admin/login'; };
  const setNav = open => {
    document.body.classList.toggle('nav-open', open);
    $('#menu-btn').setAttribute('aria-expanded', String(open));
    $('#menu-btn').setAttribute('aria-label', open ? 'إغلاق القائمة' : 'فتح القائمة');
  };
  $('#menu-btn').onclick = () => setNav(!document.body.classList.contains('nav-open'));
  $('#scrim').onclick = () => setNav(false);
  $$('#side nav a').forEach(a => a.addEventListener('click', () => setNav(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setNav(false); });
}
function showMsg(el, text, ok = true) { if (!el) return toast(text, ok); el.textContent = text; el.className = 'msg ' + (ok ? 'ok' : 'err'); }
function dialog(html) {
  let d = $('#dlg');
  if (!d) { d = document.createElement('dialog'); d.id = 'dlg'; document.body.appendChild(d); }
  d.innerHTML = html; d.showModal(); return d;
}
/* NX-style confirmation popup for logout and every destructive or
   state-changing action (owner 2026-12-31): clear Arabic title and
   consequence, إلغاء / confirm, Escape and backdrop cancel, focus
   starts on إلغاء and returns to the button that opened it. Its own
   dialog element so it stacks above editor dialogs. */
function confirmAction({ title, body = '', confirmLabel = 'تأكيد', danger = false }) {
  return new Promise(resolve => {
    let d = $('#confirm-dlg');
    if (!d) { d = document.createElement('dialog'); d.id = 'confirm-dlg'; d.className = 'confirm-dlg'; document.body.appendChild(d); }
    const opener = document.activeElement;
    d.innerHTML = `<div class="confirm-box" role="alertdialog" aria-labelledby="confirm-title" aria-describedby="confirm-body">
      <h2 id="confirm-title">${esc(title)}</h2>
      ${body ? `<p id="confirm-body" class="confirm-body">${esc(body)}</p>` : '<p id="confirm-body" hidden></p>'}
      <div class="row confirm-row"><button class="btn" type="button" data-confirm-no>إلغاء</button>
      <span class="spacer"></span>
      <button class="btn ${danger ? 'danger-solid' : 'accent'}" type="button" data-confirm-yes>${esc(confirmLabel)}</button></div></div>`;
    let settled = false;
    const done = v => { if (settled) return; settled = true; d.close(); if (opener && opener.focus) opener.focus(); resolve(v); };
    $('[data-confirm-no]', d).onclick = () => done(false);
    $('[data-confirm-yes]', d).onclick = () => done(true);
    d.oncancel = e => { e.preventDefault(); done(false); };
    d.onclick = e => { if (e.target === d) done(false); };
    d.showModal();
    $('[data-confirm-no]', d).focus();
  });
}
/* NX ctTabs: page tabs with waiting-count badges. */
const tabs = (base, list, cur) => `<nav class="tabs" aria-label="أقسام الصفحة">${list.map(([k, l, n]) =>
  `<a href="#/${base}${k ? '?tab=' + k : ''}" class="${k === cur ? 'on' : ''}" ${k === cur ? 'aria-current="page"' : ''}>${l}${n ? `<span class="ct-n">${num(n)}</span>` : ''}</a>`).join('')}</nav>`;
const tabOf = () => new URLSearchParams((location.hash.split('?')[1] || '')).get('tab') || '';
const howStrip = text => `<div class="card how"><strong>كيف تعمل؟</strong> ${text}</div>`;


/* ---------- NX التعليمات + سجل التشغيل (transferred 2026-12-31) ----------
   Same workflow as NX Admin Hub ctGuides/ctRuns: versioned instructions
   per stream, proposed edits wait for Waleed's decision with a diff,
   every save is a new version and any version can be restored; the run
   log lists executor and manual runs with status and report. */
const RUN_ST = { published: ['نُشر', 'done'], scheduled: ['مجدول', 'ok'], approved: ['اعتُمد', 'info'], queued: ['في الانتظار', 'warn'], held: ['أُوقف عند البوابة', 'bad'], failed: ['فشل', 'bad'], returned: ['أُعيد للتعديل', 'warn'], cancelled: ['ملغي', ''] };
const STREAM_AR = { blog: 'كتابة مقال', blog_social: 'مشاركة مقال', social: 'محتوى السوشال' };
function lineDiff(a, b) {
  const A = String(a || '').split('\n'), B = String(b || '').split('\n');
  const out = [];
  const max = Math.max(A.length, B.length);
  for (let i = 0; i < max; i++) {
    if (A[i] === B[i]) { if (A[i]) out.push(`<div>${esc(A[i])}</div>`); }
    else { if (A[i]) out.push(`<div class="del">- ${esc(A[i])}</div>`); if (B[i]) out.push(`<div class="add">+ ${esc(B[i])}</div>`); }
  }
  return `<div class="ct-diff" dir="auto">${out.join('') || '<div>لا فرق</div>'}</div>`;
}
async function guidesHtml(keys) {
  const { items } = await api('GET', '/content/guides');
  const note = howStrip('مكان التعليمات هذه الصفحة فقط. يقرأ المنفذ آخر نسخة معتمدة كاملة قبل كل عمل، فلا تحتاج تغيير شيء فيه. التعديل يطبق من التشغيل القادم، وكل حفظ إصدار جديد تقدر ترجع لأي إصدار سابق. المقترحات تنتظر قرارك ولا تطبق وحدها.');
  return note + keys.map(k => {
    const g = items.find(x => x.key === k); if (!g) return '';
    return `<section class="card"><div class="row"><div style="flex:1"><h2>${esc(g.title)}</h2>
      <p class="small muted">الإصدار ${num(g.version)} · ${fmtDate(g.updatedAt)}${g.note ? ' · ' + esc(g.note) : ''}</p></div>
      <button class="btn sm" type="button" data-guide-versions="${k}">الإصدارات</button>
      <button class="btn sm accent" type="button" data-guide-edit="${k}">تعديل</button></div>
      ${g.draft ? `<div class="ct-draft"><b>تعديل مقترح ينتظر قرارك</b>
        <p class="small muted">${fmtDate(g.draft.at)}${g.draft.note ? ' · ' + esc(g.draft.note) : ''}</p>
        ${lineDiff(g.body, g.draft.body)}
        <div class="row"><button class="btn sm accent" type="button" data-guide-accept="${k}">اعتماد ونشر</button>
        <button class="btn sm danger" type="button" data-guide-reject="${k}">رفض</button></div></div>` : ''}
      <details><summary class="small">عرض النص الحالي</summary><pre class="ct-body" dir="auto">${esc(g.body)}</pre></details>
    </section>`;
  }).join('');
}
function bindGuides(refresh) {
  $$('[data-guide-edit]').forEach(b => b.onclick = async () => {
    const { items } = await api('GET', '/content/guides');
    const g = items.find(x => x.key === b.dataset.guideEdit);
    const d = dialog(`<form id="guide-form" class="dlg-form"><h2>${esc(g.title)}</h2>
      <label class="f">نص التعليمات<textarea name="body" rows="16" dir="auto" required>${esc(g.body)}</textarea></label>
      <label class="f">ماذا غيرت؟<input name="note" maxlength="300" placeholder="مثال: منع الصياغات المعلبة"></label>
      <p class="msg"></p><div class="row"><button class="btn accent" type="submit">حفظ كإصدار جديد</button>
      <button class="btn" type="button" id="guide-cancel">إلغاء</button></div></form>`);
    $('#guide-cancel', d).onclick = () => d.close();
    $('#guide-form', d).onsubmit = async ev => {
      ev.preventDefault(); const f = new FormData(ev.target);
      try { await api('PUT', '/content/guides/' + g.key, { body: f.get('body'), note: f.get('note'), expected_version: g.version });
        d.close(); toast('حفظ كإصدار جديد'); refresh(); }
      catch (e) { showMsg($('.msg', d), e.message, false); }
    };
  });
  $$('[data-guide-versions]').forEach(b => b.onclick = async () => {
    const k = b.dataset.guideVersions;
    const { items } = await api('GET', `/content/guides/${k}/versions`);
    const d = dialog(`<div class="dlg-form"><h2>إصدارات التعليمات</h2><div class="ct-list">
      ${items.map((v, i) => `<details class="ct-run"><summary><b>الإصدار ${num(v.version)}</b>
        <span class="small muted">${fmtDate(v.at)}${v.note ? ' · ' + esc(v.note) : ''}</span>
        ${i === 0 ? '<span class="tag ok">الحالي</span>' : ''}</summary>
        ${items[i + 1] ? lineDiff(items[i + 1].body, v.body) : `<pre class="ct-body" dir="auto">${esc(v.body)}</pre>`}
        ${i !== 0 ? `<button class="btn sm" type="button" data-guide-restore="${v.version}">استرجاع هذا الإصدار</button>` : ''}
      </details>`).join('')}</div>
      <div class="row"><button class="btn" type="button" id="gv-close">إغلاق</button></div></div>`);
    $('#gv-close', d).onclick = () => d.close();
    $$('[data-guide-restore]', d).forEach(x => x.onclick = async () => {
      if (!await confirmAction({ title: 'استرجاع الإصدار ' + x.dataset.guideRestore + '؟', body: 'يصبح هذا الإصدار هو النص المعتمد، ويطبق من التشغيل القادم.', confirmLabel: 'استرجاع الإصدار' })) return;
      await api('POST', `/content/guides/${k}/restore`, { version: Number(x.dataset.guideRestore) });
      d.close(); toast('استرجع'); refresh();
    });
  });
  $$('[data-guide-accept]').forEach(b => b.onclick = async () => {
    if (!await confirmAction({ title: 'اعتماد هذا النص؟', body: 'يطبق من التشغيل القادم.', confirmLabel: 'اعتماد النص' })) return;
    await api('POST', `/content/guides/${b.dataset.guideAccept}/decide`, { accept: true });
    toast('اعتمد الإصدار الجديد'); refresh();
  });
  $$('[data-guide-reject]').forEach(b => b.onclick = async () => {
    if (!await confirmAction({ title: 'رفض المقترح؟', body: 'يبقى النص الحالي كما هو، ويحذف المقترح.', confirmLabel: 'رفض المقترح', danger: true })) return;
    await api('POST', `/content/guides/${b.dataset.guideReject}/decide`, { accept: false });
    toast('رفض المقترح'); refresh();
  });
}
async function runsHtml(streams) {
  const { items } = await api('GET', '/content/runs?stream=' + streams);
  const why = { schedule: 'تلقائي', manual: 'من اللوحة', chat: 'من الشات' };
  return `<section class="card"><h2>سجل التشغيل</h2>
    ${items.length ? `<div class="ct-list">${items.map(x => `<details class="ct-run"><summary>
      <span class="ct-row-d"><bdi>${fmtDate(x.createdAt)}</bdi></span><b>${esc(STREAM_AR[x.stream] || x.stream)}</b>
      <span class="small muted">${esc(why[x.origin] || x.origin || '')}</span><span class="spacer"></span>${tag(RUN_ST, x.status)}</summary>
      <div class="ct-run-b">${x.title ? `<p><b>${esc(x.title)}</b></p>` : ''}
      ${x.error ? `<div class="msg err small">${esc(x.error)}</div>` : ''}
      ${x.report ? `<p dir="auto">${esc(x.report)}</p>` : ''}</div></details>`).join('')}</div>`
    : '<p class="muted">لم يعمل بعد. أول تشغيل مجدول أو يدوي سيظهر هنا.</p>'}</section>`;
}

/* ---------- overview (NX نظرة عامة) ---------- */
async function viewOverview() {
  shell('overview', 'نظرة عامة', 'حالة المحتوى والطلبات والربط في مكان واحد');
  const [cal, art, soc, req, sys] = await Promise.all([
    api('GET', '/calendar'), api('GET', '/articles'), api('GET', '/social'),
    api('GET', '/requests'), api('GET', '/system')]);
  const count = (list, st) => list.filter(x => x.status === st).length;
  const waiting = art.filter(a => a.status === 'review').length + soc.filter(p => p.status === 'review').length;
  view().innerHTML = `
    <div class="grid c4">
      <div class="card kpi"><strong>${count(req, 'new')}</strong><span>طلبات جديدة بانتظارك</span></div>
      <div class="card kpi"><strong>${waiting}</strong><span>عناصر تنتظر اعتمادك</span></div>
      <div class="card kpi"><strong>${count(cal, 'scheduled') + count(soc, 'scheduled') + count(art, 'scheduled')}</strong><span>مجدول للنشر</span></div>
      <div class="card kpi"><strong>${count(art, 'published')}</strong><span>مقالات منشورة</span></div>
    </div>
    <div class="grid c2">
      <div class="card"><h2>ينتظر اعتمادك</h2>
        ${art.filter(a => a.status === 'review').map(a => `<p class="row"><span class="tag">مقال</span><span style="flex:1">${esc(a.title)}</span><a class="btn sm accent" href="#/blog">مراجعة</a></p>`).join('')}
        ${soc.filter(p => p.status === 'review').map(p => `<p class="row"><span class="tag">${esc(CHANNELS[p.channel])}</span><span style="flex:1">${esc(p.text.slice(0, 90))}…</span><a class="btn sm accent" href="#/social">مراجعة</a></p>`).join('')}
        ${waiting ? '' : '<div class="empty">لا شيء بانتظار الاعتماد. المسودات التجريبية في المدونة جاهزة لمراجعتك.</div>'}
      </div>
      <div class="card"><h2>حالة الربط</h2>
        <p class="row"><span style="flex:1">MCP العام (وجه الوكلاء)</span>${sys.mcp.publicEnabled ? '<span class="tag ok">يعمل</span>' : '<span class="tag bad">متوقف</span>'}</p>
        <p class="row"><span style="flex:1">MCP الخاص (النشر والإدارة)</span>${sys.mcp.privateTokenConfigured ? '<span class="tag ok">يعمل</span>' : '<span class="tag warn">يحتاج انتباهك: التوكن غير مضبوط في البيئة</span>'}</p>
        <p class="row"><span style="flex:1">البريد (Resend)</span>${sys.mail && sys.mail.configured ? '<span class="tag ok">يعمل</span>' : '<span class="tag warn">يحتاج ضبط</span>'}</p>
        <p class="row"><span style="flex:1">قنوات السوشال</span><span class="tag warn">لم تُربط بعد</span></p>
        <p><a class="btn sm" href="#/ai">فتح صفحة الربط</a></p>
      </div>
    </div>
    <div class="card"><h2>أحدث الطلبات</h2>
      ${req.slice(0, 5).map(r => `<p class="row"><a href="#/requests/${r.id}" class="mono">${esc(r.ref)}</a>
        <span>${esc(r.name)}</span><span class="tag">${esc(INTENTS[r.intent] || r.intent)}</span>${tag(REQ_ST, r.status)}
        <span class="spacer"></span><span class="muted small">${fmtDate(r.createdAt)}</span></p>`).join('') || '<div class="empty">لا طلبات بعد. جرّب نموذج التواصل في الموقع.</div>'}
    </div>`;
}

/* ---------- content calendar (NX تقويم المحتوى) ---------- */
let calCursor = new Date(); calCursor.setHours(0, 0, 0, 0);
let calMode = 'week';           /* NX default view is the week */
let calOnly = '';               /* channel filter: '' | blog | x | linkedin | instagram */
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const weekStartOf = d => addDays(d, -((d.getDay() + 1) % 7)); /* Saturday */
const sameDay = (a, b) => a.toDateString() === b.toDateString();

async function viewCalendar() {
  shell('calendar', 'تقويم المحتوى', 'فكرة ← كتابة ← اعتمادك ← جدولة ← نشر',
    `<button class="btn accent" id="cal-new" type="button">+ إضافة</button>`);
  const [items, settings] = await Promise.all([api('GET', '/calendar'), api('GET', '/settings')]);
  const show = x => !calOnly || x.channel === calOnly;
  const visible = items.filter(show);
  const today = new Date();
  const loose = visible.filter(x => !x.date || (new Date(x.date) < today && ['idea', 'drafting'].includes(x.status)));
  const inGrid = visible.filter(x => x.date && !loose.includes(x));
  const off = Object.entries((settings.publishing || {}).streams || {}).filter(([, s]) => s.enabled === false);
  const rangeLabel = calMode === 'month'
    ? calCursor.toLocaleDateString('ar-SA-u-ca-gregory', { month: 'long', year: 'numeric' })
    : `${fmtDay(weekStartOf(calCursor).toISOString())} إلى ${fmtDay(addDays(weekStartOf(calCursor), 6).toISOString())}`;

  const card = (x, small) => `<button type="button" class="cal-item ch-${esc(x.channel)}" draggable="true"
      data-edit="${x.id}" title="${esc(x.titleAr || x.title)}">
      <span class="cal-h">${esc(CHANNELS[x.channel] || x.channel)}${x.date ? ' · ' + fmtTime(x.date) : ''}</span>
      ${small ? '' : tag(CAL_ST, x.status)}
      <span class="cal-t">${esc(x.titleAr || x.title)}</span></button>`;

  let grid = '';
  if (calMode === 'month') {
    const first = new Date(calCursor.getFullYear(), calCursor.getMonth(), 1);
    const start = weekStartOf(first);
    let cells = ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة']
      .map(d => `<div class="cal-dow">${d}</div>`).join('');
    for (let i = 0; i < 42; i++) {
      const d = addDays(start, i);
      const dayItems = inGrid.filter(x => sameDay(new Date(x.date), d));
      cells += `<section class="cal-day ${d.getMonth() !== first.getMonth() ? 'out' : ''} ${sameDay(d, today) ? 'today' : ''}"
          data-day="${d.toISOString()}" aria-label="${esc(fmtDay(d.toISOString()))}">
        <header><b>${d.getDate()}</b><span class="spacer"></span>
        <button type="button" class="cal-add" data-add-day="${d.toISOString()}" aria-label="إضافة في ${esc(fmtDay(d.toISOString()))}">+</button></header>
        ${dayItems.slice(0, 3).map(x => card(x, true)).join('')}
        ${dayItems.length > 3 ? `<span class="small muted">+${dayItems.length - 3}</span>` : ''}
      </section>`;
    }
    grid = `<div class="cal-grid month">${cells}</div>`;
  } else {
    const start = weekStartOf(calCursor);
    grid = '<div class="cal-grid week">' + Array.from({ length: 7 }, (_, i) => {
      const d = addDays(start, i);
      const dayItems = inGrid.filter(x => sameDay(new Date(x.date), d))
        .sort((a, b) => new Date(a.date) - new Date(b.date));
      return `<section class="cal-day ${sameDay(d, today) ? 'today' : ''}" data-day="${d.toISOString()}"
          aria-label="${esc(fmtDay(d.toISOString()))}">
        <header><b>${d.toLocaleDateString('ar-SA-u-ca-gregory', { weekday: 'long' })}</b>
        <span class="cal-num">${d.getDate()}</span><span class="spacer"></span>
        <button type="button" class="cal-add" data-add-day="${d.toISOString()}" aria-label="إضافة في ${esc(fmtDay(d.toISOString()))}">+</button></header>
        ${dayItems.map(x => card(x, false)).join('') || '<p class="muted small cal-none">لا يوجد محتوى</p>'}
      </section>`;
    }).join('') + '</div>';
  }

  view().innerHTML = `
    ${howStrip('الخطة هنا، والتنفيذ في المدونة والسوشال. اسحب أي محتوى إلى يوم آخر لنقله ويبقى على نفس الساعة، أو افتحه لتعديله وتقديم حالته. لا يُنشر شيء دون اعتمادك.')}
    ${off.length ? `<p class="small muted">النشر التلقائي متوقف في الإعدادات لـ: ${off.map(([k]) => ({ blog: 'كتابة المقالات', blog_social: 'نشر المقالات في السوشال', social: 'محتوى السوشال ميديا' }[k])).join('، ')}.</p>` : ''}
    <div class="toolbar">
      <div class="cal-nav row">
        <button class="btn sm" id="cal-prev" type="button" aria-label="السابق">‹</button>
        <button class="btn sm" id="cal-today" type="button">اليوم</button>
        <button class="btn sm" id="cal-next" type="button" aria-label="التالي">›</button>
        <strong><bdi>${esc(rangeLabel)}</bdi></strong>
      </div>
      <span class="spacer"></span>
      <div class="seg" role="group" aria-label="طريقة العرض">
        <button type="button" data-mode="week" class="${calMode === 'week' ? 'active' : ''}">أسبوع</button>
        <button type="button" data-mode="month" class="${calMode === 'month' ? 'active' : ''}">شهر</button>
      </div>
    </div>
    <div class="toolbar"><div class="seg cal-only" role="group" aria-label="تصفية القناة">
      ${[['', 'الكل'], ['blog', 'المدونة'], ['x', 'إكس'], ['linkedin', 'لينكدإن'], ['instagram', 'إنستغرام']]
        .map(([k, l]) => `<button type="button" data-only="${k}" class="${calOnly === k ? 'active' : ''}">${l}</button>`).join('')}
    </div><span class="spacer"></span>
    <span class="row">${Object.keys(CAL_ST).map(k => `<span class="tag">${CAL_ST[k][0]}: ${items.filter(i => i.status === k).length}</span>`).join(' ')}</span></div>
    <div class="card">${grid}</div>
    ${loose.length ? `<section class="card"><h2>مواضيع بلا موعد</h2>
      <p class="small muted">مواضيع بلا تاريخ أو فات تاريخها وهي ما تزال في الخطة أو الكتابة. اسحبها إلى يوم في التقويم، أو افتحها وحدد التاريخ.</p>
      <div class="cal-loose">${loose.map(x => card(x, false)).join('')}</div></section>` : ''}`;

  $$('[data-mode]').forEach(b => b.onclick = () => { calMode = b.dataset.mode; viewCalendar(); });
  $$('[data-only]').forEach(b => b.onclick = () => { calOnly = b.dataset.only; viewCalendar(); });
  const step = n => { calCursor = calMode === 'month'
    ? new Date(calCursor.getFullYear(), calCursor.getMonth() + n, 1) : addDays(calCursor, 7 * n); viewCalendar(); };
  $('#cal-prev').onclick = () => step(-1);
  $('#cal-next').onclick = () => step(1);
  $('#cal-today').onclick = () => { calCursor = new Date(); viewCalendar(); };
  $('#cal-new').onclick = () => calAddMenu(null);
  $$('[data-add-day]').forEach(b => b.onclick = () => calAddMenu(new Date(b.dataset.addDay)));
  $$('[data-edit]').forEach(b => b.onclick = () => calForm(items.find(x => x.id === b.dataset.edit)));

  /* NX drag-to-move: same hour, new day; past days refused. */
  let held = null;
  $$('.cal-item').forEach(el => {
    el.addEventListener('dragstart', e => { held = items.find(x => x.id === el.dataset.edit); e.dataTransfer.effectAllowed = 'move'; });
    el.addEventListener('dragend', () => { held = null; });
  });
  $$('.cal-day').forEach(cell => {
    cell.addEventListener('dragover', e => { if (held) { e.preventDefault(); cell.classList.add('over'); } });
    cell.addEventListener('dragleave', () => cell.classList.remove('over'));
    cell.addEventListener('drop', async e => {
      e.preventDefault(); cell.classList.remove('over');
      if (!held) return;
      const day = new Date(cell.dataset.day);
      const old = held.date ? new Date(held.date) : new Date();
      day.setHours(old.getHours(), old.getMinutes(), 0, 0);
      if (day < new Date(new Date().toDateString())) return toast('اختر يوماً قادماً', false);
      try { await api('PUT', '/calendar/' + held.id, { date: day.toISOString() }); toast('نُقل إلى ' + fmtDay(day.toISOString())); viewCalendar(); }
      catch (err) { toast(err.message, false); }
    });
  });
}
/* NX add-menu: موضوع مقال / مقال أكتبه بنفسي / موضوع سوشال / منشور الآن */
function calAddMenu(day) {
  const d = dialog(`<h2>${day ? 'إضافة في ' + esc(fmtDay(day.toISOString())) : 'إضافة محتوى'}</h2>
    <div class="cal-menu">
      <button type="button" class="cmd-kind" data-add="topic"><b>موضوع مقال</b><small>يُضاف للخطة ويُكتب في يومه</small></button>
      <button type="button" class="cmd-kind" data-add="article"><b>مقال أكتبه بنفسي</b><small>يفتح المحرر مباشرة</small></button>
      <button type="button" class="cmd-kind" data-add="social-topic"><b>موضوع سوشال في الخطة</b><small>يُنفَّذ في يومه قبل ابتكار موضوع جديد</small></button>
      <button type="button" class="cmd-kind" data-add="post"><b>منشور الآن</b><small>يجهّز منشوراً ويدخل طابور اعتمادك</small></button>
    </div>
    <div class="row"><span class="spacer"></span><button class="btn" type="button" id="add-close">إغلاق</button></div>`);
  $('#add-close', d).onclick = () => d.close();
  $$('[data-add]', d).forEach(b => b.onclick = () => {
    d.close();
    const preset = day ? { date: day.toISOString() } : {};
    if (b.dataset.add === 'topic') calForm({ channel: 'blog', status: 'idea', ...preset }, true);
    else if (b.dataset.add === 'article') articleForm(null);
    else if (b.dataset.add === 'social-topic') calForm({ channel: 'x', status: 'idea', ...preset }, true);
    else socialForm(null);
  });
}
const CAL_FLOW = ['idea', 'drafting', 'review', 'scheduled', 'published'];
function calForm(item, isNew = false) {
  const d = dialog(`<h2>${isNew || !item?.id ? 'موضوع جديد' : 'تحرير موضوع'}</h2>
    <form id="cal-form">
      <label class="f">العنوان (عربي)<input name="titleAr" value="${esc(item?.titleAr || '')}"></label>
      <label class="f">العنوان (إنجليزي)<input name="title" required value="${esc(item?.title || '')}" dir="ltr"></label>
      <div class="form-2">
        <label class="f">القناة<select name="channel">${options(CHANNELS, item?.channel || 'blog')}</select></label>
        <label class="f">الحالة<select name="status">${options(CAL_ST, item?.status || 'idea')}</select>
        <small>فكرة ← قيد الكتابة ← ينتظر اعتمادك ← مجدول ← منشور</small></label>
      </div>
      <div class="form-2">
        <label class="f">الموعد<input name="date" type="datetime-local" value="${toLocalInput(item?.date || '')}">
        <small>اتركه فارغاً ليبقى في «مواضيع بلا موعد».</small></label>
        <label class="f">المحور / التصنيف<select name="pillar">${options(ENGINES, item?.pillar || 'general')}</select></label>
      </div>
      <label class="f">الزاوية والملاحظات<textarea name="notes" rows="3">${esc(item?.notes || '')}</textarea></label>
      <p class="msg"></p>
      <div class="row"><button class="btn accent" type="submit">حفظ</button>
      ${item?.id ? `<button class="btn" type="button" id="cal-advance">تقديم الحالة ←</button>
      <button class="btn danger" type="button" id="cal-del">حذف من الخطة</button>` : ''}
      <span class="spacer"></span><button class="btn" type="button" id="cal-close">إغلاق</button></div>
    </form>`);
  $('#cal-close', d).onclick = () => d.close();
  if (item?.id) {
    $('#cal-del', d).onclick = async () => { if (await confirmAction({ title: 'حذف الموضوع من الخطة؟', body: 'يحذف الموضوع من خطة المحتوى، ولا يمكن التراجع.', confirmLabel: 'حذف الموضوع', danger: true })) { await api('DELETE', '/calendar/' + item.id); d.close(); toast('حُذف من الخطة'); viewCalendar(); } };
    $('#cal-advance', d).onclick = async () => {
      const next = CAL_FLOW[Math.min(CAL_FLOW.length - 1, CAL_FLOW.indexOf(item.status) + 1)];
      await api('PUT', '/calendar/' + item.id, { status: next });
      d.close(); toast('الحالة الآن: ' + CAL_ST[next][0]); viewCalendar();
    };
  }
  $('#cal-form', d).onsubmit = async ev => {
    ev.preventDefault();
    const data = Object.fromEntries(new FormData(ev.target).entries());
    data.date = data.date ? new Date(data.date).toISOString() : null;
    try {
      if (item?.id) await api('PUT', '/calendar/' + item.id, data); else await api('POST', '/calendar', data);
      d.close(); toast('حُفظ'); viewCalendar();
    } catch (e) { showMsg($('.msg', d), e.message, false); }
  };
}

/* ---------- blog (NX المدونة: المقالات / النشر في السوشال / الإعدادات) ---------- */
async function viewBlog() {
  const tab = tabOf();
  shell('blog', 'المدونة', 'مقالات الرأي والمعرفة — مسودة ← اعتمادك ← جدولة أو نشر، وبوابة SEO/AEO قبل النشر',
    `<button class="btn" id="art-topic" type="button">+ إضافة موضوع</button>
     <button class="btn accent" id="art-new" type="button">أكتب مقالاً بنفسي</button>`);
  const [arts, soc, settings] = await Promise.all([api('GET', '/articles'), api('GET', '/social'), api('GET', '/settings')]);
  const review = arts.filter(a => a.status === 'review');
  $('#art-new').onclick = () => articleForm(null);
  $('#art-topic').onclick = () => calForm({ channel: 'blog', status: 'idea' }, true);
  const head = howStrip('المقالات تُكتب مسودات، وتصلك هنا للاعتماد. الاعتماد ينشرها في موعدها أو الآن، وبوابة النشر تمنع أي مقال ناقص SEO/AEO. بعد النشر تُشارك في السوشال من تبويب «النشر في السوشال» وباعتمادك أيضاً.')
    + tabs('blog', [['', 'المقالات', review.length], ['social', 'النشر في السوشال', soc.filter(p => p.origin === 'article-share' && p.status === 'review').length], ['guides', 'التعليمات'], ['runs', 'السجل'], ['settings', 'الإعدادات']], tab);

  if (tab === 'guides') { view().innerHTML = head + await guidesHtml(['blog', 'blog_social']); bindGuides(viewBlog); return; }
  if (tab === 'runs') { view().innerHTML = head + await runsHtml('blog,blog_social'); return; }
  if (tab === 'settings') {
    view().innerHTML = head + streamSettingsCard('blog', settings)
      + `<section class="card"><div class="row"><div style="flex:1"><h2>موصل المدونة</h2>
        <p class="small muted">هنا مواعيد كتابة المقالات فقط. بطاقة «موصل المدونة» ومفاتيح المساعدين في تبويب الموصلات (إعدادات MCP والربط)، حتى لا يلتبس مفتاح اتصال المنصة بمفتاح موصل المدونة.</p></div>
        <a class="btn" href="#/settings/mcp">فتح موصل المدونة</a></div></section>`;
    bindStreamSettings('blog');
    return;
  }
  if (tab === 'social') {
    const pub = arts.filter(a => a.status === 'published');
    const wait = soc.filter(p => p.origin === 'article-share' && p.status === 'review');
    view().innerHTML = head + `
      ${wait.length ? `<section class="card"><h2>تنتظر اعتمادك</h2>${wait.map(p => postRow(p)).join('')}</section>` : ''}
      <section class="card"><h2>المقالات وحالة مشاركتها</h2>
      ${pub.length ? `<div class="ct-list">${pub.map(a => {
        const mine = soc.filter(p => p.articleSlug === a.slug);
        return `<div class="ct-row"><div class="ct-row-d"><bdi>${fmtDate(a.publishedAt)}</bdi></div>
          <div class="ct-row-m"><b>${esc(a.title)}</b>
          <div class="row">${mine.map(p => `<span class="tag">${esc(CHANNELS[p.channel])}</span>${tag(SOC_ST, p.status)}`).join(' ') || '<span class="tag">في الانتظار</span>'}</div></div>
          <div class="row"><button class="btn sm accent" type="button" data-share="${a.id}">مشاركة في السوشال</button></div></div>`;
      }).join('')}</div>` : '<p class="muted">لا مقالات منشورة بعد. انشر مقالاً من تبويب المقالات وستظهر مشاركته هنا.</p>'}
      <p class="msg" id="share-msg"></p></section>`;
    $$('[data-share]').forEach(b => b.onclick = async () => {
      b.disabled = true;
      try {
        const r = await api('POST', `/articles/${b.dataset.share}/share`, { channels: (settings.publishing || {}).shareChannels });
        toast(`أُنشئت ${r.created.length} منشورات مشاركة بانتظار اعتمادك`);
        viewBlog();
      } catch (e) { showMsg($('#share-msg'), e.message, false); b.disabled = false; }
    });
    bindPostRows(soc, viewBlog);
    return;
  }
  const by = (...st) => arts.filter(a => st.includes(a.status));
  const plan = [...by('scheduled'), ...by('draft')];
  const pub = by('published').sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
  const row = a => `<div class="ct-row">
      <div class="ct-row-d"><bdi>${a.publishedAt ? fmtDate(a.publishedAt) : a.scheduledAt ? fmtDate(a.scheduledAt) : 'بلا موعد'}</bdi></div>
      <div class="ct-row-m"><b>${esc(a.title)}</b>${demoTag(a)}
        <div class="small muted">${esc(ENGINES[a.category] || a.category || '')} · ${a.lang === 'ar' ? 'عربي' : 'English'} · <span class="mono" dir="ltr">/${a.lang}/blog/${esc(a.slug)}/</span></div>
        ${a.reviewNote ? `<div class="small ct-note">ملاحظتك: ${esc(a.reviewNote)}</div>` : ''}</div>
      ${tag(ART_ST, a.status)}
      <div class="row">
        ${a.status === 'published' ? `<a class="btn sm" href="/${a.lang}/blog/${esc(a.slug)}/" target="_blank" rel="noopener">فتح</a>` : ''}
        <button class="btn sm" type="button" data-edit="${a.id}">تحرير</button>
        ${a.status === 'draft' ? `<button class="btn sm" type="button" data-toreview="${a.id}">إرسال للاعتماد</button>` : ''}
      </div></div>`;
  view().innerHTML = head + `
    ${review.map(a => `<section class="card ct-review"><div>
      <span class="tag warn">ينتظر اعتمادك</span>${demoTag(a)}
      <h2>${esc(a.title)}</h2>
      <p class="small muted">${esc(ENGINES[a.category] || '')} · ${a.lang === 'ar' ? 'عربي' : 'English'}${a.scheduledAt ? ' · موعد النشر: ' + fmtDate(a.scheduledAt) : ''}</p>
      <p>${esc(a.answerSummary || a.summary || '')}</p>
      <div class="row">
        <button class="btn sm" type="button" data-edit="${a.id}">تعديل</button>
        <button class="btn sm accent" type="button" data-approve="${a.id}">اعتماد</button>
        <button class="btn sm" type="button" data-return="${a.id}">إعادة بملاحظة</button>
      </div></div></section>`).join('')}
    <section class="card"><div class="row"><h2 style="flex:1">الخطة والمجدول</h2>
      <button class="btn sm" type="button" id="plan-write">أكتب مقالاً بنفسي</button>
      <button class="btn sm accent" type="button" id="plan-topic">+ إضافة موضوع</button></div>
      ${plan.length ? `<div class="ct-list">${plan.map(row).join('')}</div>`
        : '<p class="muted">الخطة فارغة. أضف مواضيع أو اكتب مقالاً بنفسك.</p>'}</section>
    <section class="card"><h2>المنشور (${num(pub.length)})</h2>
      ${pub.length ? `<div class="ct-list">${pub.map(row).join('')}</div>`
        : '<p class="muted">لا مقالات منشورة بعد؛ الصفحة العامة تعرض حالة فارغة حتى تعتمد أول مقال.</p>'}</section>
    <p class="msg" id="blog-msg"></p>`;
  $('#plan-write').onclick = () => articleForm(null);
  $('#plan-topic').onclick = () => calForm({ channel: 'blog', status: 'idea' }, true);
  $$('[data-edit]').forEach(b => b.onclick = () => articleForm(arts.find(a => a.id === b.dataset.edit)));
  $$('[data-toreview]').forEach(b => b.onclick = async () => {
    await api('PUT', '/articles/' + b.dataset.toreview, { status: 'review' }); toast('أُرسل للاعتماد'); viewBlog();
  });
  $$('[data-approve]').forEach(b => b.onclick = async () => {
    if (!await confirmAction({ title: 'اعتماد المقال؟', body: 'يُنشر في موعده، أو الآن إذا لم يكن له موعد قادم.', confirmLabel: 'اعتماد المقال' })) return;
    try { const a = await api('POST', `/articles/${b.dataset.approve}/approve`); toast(a.status === 'published' ? 'اعتُمد ونُشر المقال' : 'اعتُمد المقال ومجدول لموعدِه'); viewBlog(); }
    catch (e) { showMsg($('#blog-msg'), e.message, false); }
  });
  $$('[data-return]').forEach(b => b.onclick = () => returnDialog('إعادة المقال بملاحظة',
    'يرجع مسودة مع ملاحظتك، وتظهر في قائمة الخطة.', async note => {
      await api('POST', `/articles/${b.dataset.return}/return`, { note }); toast('أُعيد المقال بملاحظة'); viewBlog();
    }));
}
function returnDialog(title, hint, onSend) {
  const d = dialog(`<h2>${esc(title)}</h2><p class="small muted">${esc(hint)}</p>
    <form id="ret-form"><label class="f">الملاحظة<textarea name="note" rows="4" required
      placeholder="مثلاً: المقدمة طويلة، وأضف مثالاً عملياً."></textarea></label>
    <div class="row"><button class="btn accent" type="submit">إرسال</button>
    <span class="spacer"></span><button class="btn" type="button" id="ret-close">إغلاق</button></div></form>`);
  $('#ret-close', d).onclick = () => d.close();
  $('#ret-form', d).onsubmit = async ev => { ev.preventDefault(); await onSend(new FormData(ev.target).get('note')); d.close(); };
}
/* NX stream settings card (مواعيد التشغيل) reused by blog/social tabs. */
function streamSettingsCard(key, settings) {
  const s = ((settings.publishing || {}).streams || {})[key] || {};
  const label = { blog: 'كتابة المقالات', blog_social: 'نشر المقالات في السوشال', social: 'محتوى السوشال ميديا' }[key];
  return `<section class="card"><h2>إعدادات ${label}</h2>
    <form id="stream-form">
      <label class="check"><input type="checkbox" name="enabled" ${s.enabled !== false ? 'checked' : ''}>
        <span>النشر التلقائي مفعّل لهذا المسار (ينتظر اعتمادك دائما)</span></label>
      <div class="form-2">
        <label class="f">الأيام<select name="days">
          <option value="sun-thu" ${s.days === 'sun-thu' ? 'selected' : ''}>الأحد إلى الخميس</option>
          <option value="fri-sat" ${s.days === 'fri-sat' ? 'selected' : ''}>الجمعة والسبت</option>
          <option value="daily" ${s.days === 'daily' ? 'selected' : ''}>كل يوم</option></select></label>
        <label class="f">متى يبدأ التجهيز؟ (توقيت الرياض)<input name="time" type="time" value="${esc(s.time || '09:00')}"></label>
      </div>
      <p class="msg"></p>
      <button class="btn accent" type="submit">حفظ المواعيد</button>
      <a class="btn" href="#/settings/publishing">كل إعدادات النشر</a>
    </form></section>`;
}
function bindStreamSettings(key) {
  const form = $('#stream-form'); if (!form) return;
  form.onsubmit = async ev => {
    ev.preventDefault();
    const f = new FormData(ev.target);
    const settings = await api('GET', '/settings');
    const streams = { ...((settings.publishing || {}).streams || {}) };
    streams[key] = { enabled: !!f.get('enabled'), days: f.get('days'), time: f.get('time') };
    try {
      await api('PUT', '/settings', { publishing: { ...(settings.publishing || {}), streams } });
      toast('حُفظت المواعيد');
    } catch (e) { showMsg($('.msg', form), e.message, false); }
  };
}
function readiness(a) {
  const checks = [
    ['عنوان SEO', !!a.seoTitle], ['وصف SEO', !!a.seoDescription],
    ['ملخص يجيب عن السؤال الرئيسي', !!a.answerSummary],
    ['سؤالان شائعان على الأقل', (a.faq || []).length >= 2],
    ['نص مكتمل (200 حرف فأكثر)', (a.body || '').trim().length >= 200]
  ];
  const done = checks.filter(([, ok]) => ok).length;
  return { checks, pct: Math.round(done / checks.length * 100) };
}
function articleForm(a) {
  const faqText = (a?.faq || []).map(f => f.q + ' || ' + f.a).join('\n');
  const d = dialog(`<h2>${a ? 'تحرير مقال' : 'مقال جديد'}</h2>
    <form id="art-form">
      <div class="form-2">
        <label class="f">عنوان المقال<input name="title" required value="${esc(a?.title || '')}"></label>
        <label class="f">الرابط (slug)<input name="slug" required value="${esc(a?.slug || '')}" dir="ltr" pattern="[a-z0-9-]+"></label>
      </div>
      <div class="form-2">
        <label class="f">اللغة<select name="lang"><option value="en" ${a?.lang !== 'ar' ? 'selected' : ''}>English</option><option value="ar" ${a?.lang === 'ar' ? 'selected' : ''}>عربي</option></select></label>
        <label class="f">التصنيف<select name="category">${options(ENGINES, a?.category || 'general')}</select></label>
      </div>
      <div class="form-2">
        <label class="f">الحالة<select name="status">${options(ART_ST, a?.status || 'draft')}</select>
        <small>النشر أو الجدولة يتطلب إكمال بوابة SEO/AEO — تُفحص في الخادم.</small></label>
        <label class="f">موعد النشر (اختياري)<input name="scheduledAt" type="datetime-local" value="${toLocalInput(a?.scheduledAt || '')}"></label>
      </div>
      <label class="f">النص (فقرات تفصلها سطور فارغة)<textarea name="body" rows="9">${esc(a?.body || '')}</textarea></label>
      <h3>SEO / AEO</h3>
      <label class="f">عنوان SEO<input name="seoTitle" value="${esc(a?.seoTitle || '')}"></label>
      <label class="f">وصف SEO<textarea name="seoDescription" rows="2">${esc(a?.seoDescription || '')}</textarea></label>
      <label class="f">ملخص يجيب عن السؤال الرئيسي<textarea name="answerSummary" rows="2">${esc(a?.answerSummary || '')}</textarea></label>
      <div class="form-2">
        <label class="f">صورة المشاركة OG (رابط)<input name="seoOgImage" value="${esc(a?.seoOgImage || '')}" dir="ltr" placeholder="/img/og-ar.jpg"></label>
        <label class="f">Robots<select name="seoRobots">${options({'': 'افتراضي الموقع', 'index,follow': 'index,follow', 'noindex,follow': 'noindex,follow', 'noindex,nofollow': 'noindex,nofollow'}, a?.seoRobots || '')}</select></label>
      </div>
      <label class="f">Canonical (اختياري)<input name="seoCanonical" value="${esc(a?.seoCanonical || '')}" dir="ltr" placeholder="https://waleed.in/..."></label>
      <label class="f">أسئلة شائعة — سطر لكل سؤال: السؤال || الإجابة<textarea name="faq" rows="4">${esc(faqText)}</textarea>
      <small>يلزم سؤالان على الأقل قبل النشر.</small></label>
      <div class="readiness" id="readiness"></div>
      <p class="msg"></p>
      <div class="row"><button class="btn accent" type="submit">حفظ</button>
      ${a ? '<button class="btn danger" type="button" id="art-del">حذف</button>' : ''}
      <span class="spacer"></span><button class="btn" type="button" id="art-close">إغلاق</button></div>
    </form>`);
  const form = $('#art-form', d);
  const paint = () => {
    const f = Object.fromEntries(new FormData(form).entries());
    f.faq = f.faq.split('\n').filter(l => l.includes('||'));
    const r = readiness(f);
    $('#readiness', d).innerHTML = `<b>الجاهزية ${r.pct}%</b>
      <span class="bar"><i style="width:${r.pct}%"></i></span>
      ${r.checks.map(([l, ok]) => `<span class="tag ${ok ? 'ok' : 'warn'}">${ok ? '✓' : 'بقي'} ${l}</span>`).join(' ')}`;
  };
  form.addEventListener('input', paint); paint();
  $('#art-close', d).onclick = () => d.close();
  if (a) $('#art-del', d).onclick = async () => { if (await confirmAction({ title: 'حذف المقال؟', body: 'يحذف المقال من المدونة، ولا يمكن التراجع.', confirmLabel: 'حذف المقال', danger: true })) { await api('DELETE', '/articles/' + a.id); d.close(); toast('حُذف المقال'); viewBlog(); } };
  form.onsubmit = async ev => {
    ev.preventDefault();
    const data = Object.fromEntries(new FormData(ev.target).entries());
    data.faq = data.faq.split('\n').map(l => l.split('||').map(s => s.trim())).filter(p => p[0] && p[1]).map(([q, ans]) => ({ q, a: ans }));
    data.summary = data.answerSummary;
    data.scheduledAt = data.scheduledAt ? new Date(data.scheduledAt).toISOString() : null;
    try {
      if (a) await api('PUT', '/articles/' + a.id, data); else await api('POST', '/articles', data);
      d.close(); toast('حُفظ المقال'); viewBlog();
    } catch (e) { showMsg($('.msg', d), e.message, false); }
  };
}

/* ---------- social (NX السوشال ميديا: الجدول / الإعدادات) ---------- */
let socWhen = 'upcoming', socChannel = '';
const postRow = p => `<div class="ct-row">
    <div class="ct-row-d"><bdi>${fmtTime(p.scheduledAt)}</bdi><br><span class="small muted">${fmtDay(p.scheduledAt)}</span></div>
    <div class="ct-row-m"><span class="tag">${esc(CHANNELS[p.channel])}</span> ${tag(SOC_ST, p.status)}${demoTag(p)}
      ${p.articleSlug ? '<span class="tag">مقال</span>' : ''}
      <div dir="auto">${esc(p.text.slice(0, 160))}${p.text.length > 160 ? '…' : ''}</div>
      ${p.reviewNote ? `<div class="small ct-note">ملاحظتك: ${esc(p.reviewNote)}</div>` : ''}</div>
    <div class="row"><button class="btn sm" type="button" data-post="${p.id}">فتح</button></div></div>`;
function bindPostRows(posts, refresh) {
  $$('[data-post]').forEach(b => b.onclick = () => postDialog(posts.find(p => p.id === b.dataset.post), refresh));
}
function postDialog(p, refresh) {
  const v = p.variants || {};
  const edit = ['review', 'approved', 'scheduled', 'drafting'].includes(p.status);
  const ro = edit ? '' : 'readonly disabled';
  const d = dialog(`<h2>منشور ${esc(CHANNELS[p.channel])}</h2>
    <p class="row">${tag(SOC_ST, p.status)}${demoTag(p)}<span class="mono small">${fmtDate(p.scheduledAt)}</span>
    ${p.approvedBy ? `<span class="small muted">اعتمده ${esc(p.approvedBy)} · ${fmtDate(p.approvedAt)}</span>` : ''}</p>
    <form id="post-form">
      <label class="f">النص<textarea name="text" rows="8" required dir="auto" ${ro}>${esc(p.text)}</textarea></label>
      <label class="f">نسخة إكس <small class="muted">(${num((v.x || '').length)}/280)</small><textarea name="vx" rows="2" dir="auto" ${ro}>${esc(v.x || '')}</textarea></label>
      <label class="f">نسخة لينكدإن<textarea name="vlinkedin" rows="2" dir="auto" ${ro}>${esc(v.linkedin || '')}</textarea></label>
      <label class="f">نسخة إنستغرام<textarea name="vinstagram" rows="2" dir="auto" ${ro}>${esc(v.instagram || '')}</textarea></label>
      <div class="form-2">
        <label class="f">المنصة الأساسية<select name="channel" ${ro}>${options({ x: 'إكس', linkedin: 'لينكدإن', instagram: 'إنستغرام' }, p.channel)}</select></label>
        <label class="f">وقت الإرسال (توقيت الرياض)<input name="scheduledAt" type="datetime-local" value="${toLocalInput(p.scheduledAt)}" ${ro}>${p.status === 'scheduled' ? '<small class="muted">أي تعديل ينعكس على الجدولة مباشرة.</small>' : ''}</label>
      </div>
      <p class="msg"></p>
      <div class="row">
        ${edit ? '<button class="btn accent" type="submit">حفظ</button>' : ''}
        ${p.status === 'review' ? '<button class="btn primary" type="button" data-act="approve">اعتماد</button>' : ''}
        ${p.status === 'approved' ? '<button class="btn primary" type="button" data-act="schedule">جدولة</button>' : ''}
        ${p.status === 'scheduled' ? '<button class="btn primary" type="button" data-act="publish-simulated">نشر (محاكاة معاينة)</button>' : ''}
        ${['review', 'approved', 'scheduled'].includes(p.status) ? '<button class="btn" type="button" data-act="return">رفض</button>' : ''}
        ${edit ? '<button class="btn danger" type="button" data-act="cancel">إلغاء المنشور</button>' : ''}
        <span class="spacer"></span><button class="btn" type="button" id="post-close">إغلاق</button>
      </div>
      <p class="small muted">لا شيء يُنشر تلقائياً دون اعتمادك: اعتماد ← جدولة ← نشر، وفي المعاينة النشر محاكاة مُعلّمة لا تصل أي منصة.</p>
    </form>`);
  $('#post-close', d).onclick = () => d.close();
  $$('[data-act]', d).forEach(b => b.onclick = async () => {
    if (b.dataset.act === 'cancel') {
      if (!await confirmAction({ title: 'إلغاء المنشور؟', body: 'يخرج المنشور من الجدولة ولن يُنشر.', confirmLabel: 'إلغاء المنشور', danger: true })) return;
      await api('POST', `/social/${p.id}/cancel`); d.close(); toast('أُلغي المنشور'); refresh(); return;
    }
    if (b.dataset.act === 'return') {
      d.close();
      return returnDialog('رفض المنشور', 'يرجع قيد التعديل مع ملاحظتك، ولن يُنشر.', async note => {
        await api('POST', `/social/${p.id}/return`, { note }); toast('رُفض المنشور بملاحظة'); refresh();
      });
    }
    b.disabled = true;
    try {
      const r = await api('POST', `/social/${p.id}/${b.dataset.act}`);
      d.close(); toast('الحالة الآن: ' + SOC_ST[r.status][0]); refresh();
    } catch (e) { showMsg($('.msg', d), e.message, false); b.disabled = false; }
  });
  $('#post-form', d).onsubmit = async ev => {
    ev.preventDefault();
    const f = Object.fromEntries(new FormData(ev.target).entries());
    try {
      await api('PUT', '/social/' + p.id, { channel: f.channel, text: f.text,
        scheduledAt: new Date(f.scheduledAt).toISOString(),
        variants: { x: f.vx, linkedin: f.vlinkedin, instagram: f.vinstagram } });
      d.close(); toast('حُفظ المنشور'); refresh();
    } catch (e) { showMsg($('.msg', d), e.message, false); }
  };
}
function socialForm(p) { /* new post enters the approval queue as review */
  const d = dialog(`<h2>منشور جديد</h2>
    <form id="soc-form">
      <div class="form-2">
        <label class="f">المنصة الأساسية<select name="channel">${options({ x: 'إكس', linkedin: 'لينكدإن', instagram: 'إنستغرام' }, 'x')}</select></label>
        <label class="f">موعد النشر<input name="scheduledAt" type="datetime-local" value="${toLocalInput(new Date(Date.now() + 36e5).toISOString())}"></label>
      </div>
      <label class="f">النص الأساسي<textarea name="text" rows="4" required dir="auto"></textarea></label>
      <label class="f">نسخة إكس<textarea name="vx" rows="2" dir="auto" ${ro}></textarea></label>
      <label class="f">نسخة لينكدإن<textarea name="vlinkedin" rows="2" dir="auto" ${ro}></textarea></label>
      <label class="f">نسخة إنستغرام<textarea name="vinstagram" rows="2" dir="auto" ${ro}></textarea></label>
      <p class="small muted">يدخل المنشور حالة «ينتظر اعتمادك» مباشرة؛ الاعتماد والجدولة والنشر من الجدول.</p>
      <p class="msg"></p>
      <div class="row"><button class="btn accent" type="submit">إرسال للاعتماد</button>
      <span class="spacer"></span><button class="btn" type="button" id="soc-close">إغلاق</button></div>
    </form>`);
  $('#soc-close', d).onclick = () => d.close();
  $('#soc-form', d).onsubmit = async ev => {
    ev.preventDefault();
    const f = Object.fromEntries(new FormData(ev.target).entries());
    try {
      await api('POST', '/social', { channel: f.channel, status: 'review', text: f.text,
        scheduledAt: new Date(f.scheduledAt).toISOString(),
        variants: { x: f.vx, linkedin: f.vlinkedin, instagram: f.vinstagram } });
      d.close(); toast('أُرسل المنشور لاعتمادك'); location.hash = '#/social'; viewSocial();
    } catch (e) { showMsg($('.msg', d), e.message, false); }
  };
}
async function viewSocial() {
  const tab = tabOf();
  shell('social', 'السوشال ميديا', 'لا شيء يُنشر تلقائياً دون اعتمادك — وفي المعاينة النشر محاكاة مُعلّمة',
    `<button class="btn accent" id="soc-new" type="button">+ منشور جديد</button>`);
  const [posts, cal, settings] = await Promise.all([api('GET', '/social'), api('GET', '/calendar'), api('GET', '/settings')]);
  $('#soc-new').onclick = () => socialForm(null);
  const head = howStrip('المواضيع المخططة تُنفَّذ أولاً، وكل منشور يصلك للاعتماد قبل جدولة أو نشر. القنوات غير مربوطة في المعاينة؛ الربط الحقيقي خطوة لاحقة بمفاتيح في بيئة الاستضافة لا في الكود.')
    + tabs('social', [['', 'الجدول', posts.filter(p => p.status === 'review').length], ['guides', 'التعليمات'], ['runs', 'السجل'], ['settings', 'الإعدادات']], tab);
  if (tab === 'guides') { view().innerHTML = head + await guidesHtml(['social']); bindGuides(viewSocial); return; }
  if (tab === 'runs') { view().innerHTML = head + await runsHtml('social,blog_social'); return; }
  if (tab === 'settings') {
    view().innerHTML = head + `
      <section class="card"><h2>ربط المنصات</h2>
        <div class="grid c3">${['x', 'linkedin', 'instagram'].map(k => `<div>
          <strong>${CHANNELS[k]}</strong><br><span class="tag warn">لم يُربط بعد</span>
          <p class="muted small">${settings.social[k] ? '@' + esc(settings.social[k]) : 'الحساب لم يُدخل بعد في الإعدادات'}</p>
        </div>`).join('')}</div>
        <p class="muted small">الربط الحقيقي بعد الإطلاق، وبوابة الاعتماد تبقى كما هي.</p></section>`
      + streamSettingsCard('social', settings) + streamSettingsCard('blog_social', settings)
      + `<section class="card"><div class="row"><div style="flex:1"><h2>موصل المدونة</h2>
        <p class="small muted">هنا ربط منصات السوشال ومواعيدها فقط. بطاقة «موصل المدونة» ومفاتيح المساعدين في تبويب الموصلات (إعدادات MCP والربط).</p></div>
        <a class="btn" href="#/settings/mcp">فتح موصل المدونة</a></div></section>`;
    bindStreamSettings('social');
    return;
  }
  const plan = cal.filter(x => x.channel !== 'blog' && ['idea', 'drafting'].includes(x.status));
  const now = Date.now();
  let list = posts.filter(p => p.status !== 'cancelled').filter(p => socWhen === 'past'
    ? p.status === 'published_simulated' || new Date(p.scheduledAt) < now - 14 * 864e5
    : p.status !== 'published_simulated');
  if (socChannel) list = list.filter(p => p.channel === socChannel);
  list.sort((a, b) => new Date(a.scheduledAt) - new Date(b.scheduledAt));
  const days = [...new Set(list.map(p => new Date(p.scheduledAt).toDateString()))];
  view().innerHTML = head + `
    <section class="card"><div class="row"><div style="flex:1"><h2>خطة مواضيع السوشال</h2>
      <p class="small muted">تُنفَّذ هذه المواضيع أولاً في أيامها، قبل ابتكار مواضيع جديدة. تظهر أيضاً في تقويم المحتوى.</p></div>
      <button class="btn sm accent" type="button" id="plan-add">+ إضافة موضوع</button></div>
      ${plan.length ? `<div class="ct-list">${plan.map(x => `<div class="ct-row">
        <div class="ct-row-d"><bdi>${x.date ? fmtDay(x.date) : 'بلا موعد'}</bdi></div>
        <div class="ct-row-m"><b>${esc(x.titleAr || x.title)}</b>
        <div class="small muted">${esc(CHANNELS[x.channel])} · ${esc(ENGINES[x.pillar] || x.pillar || '')}</div></div>
        ${tag(CAL_ST, x.status)}
        <div class="row"><button class="btn sm" type="button" data-plan="${x.id}">تحرير</button>
        <button class="btn sm danger" type="button" data-plan-del="${x.id}">حذف</button></div></div>`).join('')}</div>`
      : '<p class="muted">الخطة فارغة. أضف مواضيع من هنا أو من تقويم المحتوى.</p>'}</section>
    <div class="toolbar">
      <div class="seg" role="group" aria-label="الفترة">
        <button type="button" data-when="upcoming" class="${socWhen === 'upcoming' ? 'active' : ''}">القادم</button>
        <button type="button" data-when="past" class="${socWhen === 'past' ? 'active' : ''}">آخر 14 يوماً</button>
      </div>
      <div class="seg" role="group" aria-label="القناة">
        ${[['', 'كل القنوات'], ['x', 'إكس'], ['linkedin', 'لينكدإن'], ['instagram', 'إنستغرام']]
          .map(([k, l]) => `<button type="button" data-ch="${k}" class="${socChannel === k ? 'active' : ''}">${l}</button>`).join('')}
      </div>
    </div>
    ${list.length ? days.map(day => `<section class="card"><h2>${fmtDay(new Date(day).toISOString())}
        <span class="ct-n">${num(list.filter(p => new Date(p.scheduledAt).toDateString() === day).length)}</span></h2>
        <div class="ct-list">${list.filter(p => new Date(p.scheduledAt).toDateString() === day).map(postRow).join('')}</div></section>`).join('')
      : '<div class="empty">لا منشورات في هذه الفترة. أنشئ منشوراً جديداً وسيظهر هنا بانتظار اعتمادك.</div>'}`;
  $('#plan-add').onclick = () => calForm({ channel: 'x', status: 'idea' }, true);
  $$('[data-plan]').forEach(b => b.onclick = () => calForm(cal.find(x => x.id === b.dataset.plan)));
  $$('[data-plan-del]').forEach(b => b.onclick = async () => {
    if (!await confirmAction({ title: 'حذف الموضوع من خطة السوشال؟', body: 'يحذف الموضوع من الخطة، ولا يمكن التراجع.', confirmLabel: 'حذف الموضوع', danger: true })) return;
    await api('DELETE', '/calendar/' + b.dataset.planDel); toast('حُذف من الخطة'); viewSocial(); });
  $$('[data-when]').forEach(b => b.onclick = () => { socWhen = b.dataset.when; viewSocial(); });
  $$('[data-ch]').forEach(b => b.onclick = () => { socChannel = b.dataset.ch; viewSocial(); });
  bindPostRows(posts, viewSocial);
}

/* ---------- analytics (NX التحليلات) + statistics (الإحصائيات) ----------
   NX hub has one التحليلات page; waleed.in keeps it as «التحليلات» (visits,
   pages, sources — real local page events) and «الإحصائيات» (content and
   requests performance). Demo figures are flagged and never mixed as real. */
const barRows = (rows, max) => rows.map(x => `<div class="bar-row"><span>${esc(x.name)}</span>
  <span class="bar"><i style="width:${max ? Math.round(x.visits / max * 100) : 0}%"></i></span>
  <span class="mono">${num(x.visits)}</span></div>`).join('');
let anaDays = 30;
async function viewAnalytics() {
  shell('analytics', 'التحليلات', 'الزيارات لحظة بلحظة من قياس محلي حقيقي: الصفحة واللغة ومصدر الإحالة وUTM فقط، بلا IP ولا بصمة جهاز');
  const s = await api('GET', '/statistics?days=' + anaDays);
  const r = s.real;
  const series = r.days || r.days14;
  const maxDay = Math.max(1, ...series.map(d => d.views));
  const j = r.journey || { paths: [], entries: [] };
  view().innerHTML = `
    <div class="chips" role="group" aria-label="الفترة">${[7, 14, 30].map(d =>
      `<button type="button" class="chip ${anaDays === d ? 'active' : ''}" data-days="${d}">آخر ${d} يوماً</button>`).join('')}</div>
    <div class="grid c4">
      <div class="card kpi"><strong data-kpi="pageviews-real">${num(r.pageViews30d)}</strong><span>مشاهدة صفحة حقيقية (آخر ${anaDays} يوماً)</span></div>
      <div class="card kpi"><strong>${num(r.pageViewsTotal)}</strong><span>مشاهدات منذ بدء القياس المحلي</span></div>
      <div class="card kpi"><strong>${num(r.topPages.length)}</strong><span>صفحة زارها أحد</span></div>
      <div class="card kpi"><strong>${num(s.requestsTotal)}</strong><span>طلبات في الصندوق</span></div>
    </div>
    <section class="card"><h2>مشاهدات آخر ${anaDays} يوماً</h2>
      <div class="day-chart">${series.map(d => `<div class="day-col" title="${d.day}: ${d.views}">
        <i style="height:${Math.max(3, Math.round(d.views / maxDay * 100))}%"></i>
        <span>${Number(d.day.slice(8))}</span></div>`).join('')}</div>
      ${r.pageViewsTotal ? '' : '<p class="muted">لا بيانات بعد. تصفّح الموقع العام وستظهر المشاهدات هنا فوراً.</p>'}
    </section>
    <div class="grid c2">
      <section class="card"><h2>أداء الصفحات (آخر ${anaDays} يوماً)</h2>
        ${r.topPages.length ? `<div class="table-wrap"><table><thead><tr><th>الصفحة</th><th>المشاهدات</th></tr></thead>
        <tbody>${r.topPages.map(p => `<tr><td class="mono" dir="ltr">${esc(p.path)}</td><td class="mono">${num(p.views)}</td></tr>`).join('')}</tbody></table></div>`
        : '<p class="muted">لا بيانات بعد.</p>'}</section>
      <section class="card"><h2>مصادر الزيارات الحقيقية</h2>
        ${r.sources.length ? barRows(r.sources, Math.max(...r.sources.map(x => x.visits))) : '<p class="muted">لا بيانات بعد.</p>'}
        <p class="small muted">المصدر هو نطاق الموقع المُحيل فقط؛ الزيارة المباشرة تظهر Direct.</p></section>
    </div>
    <section class="card ct-review"><h2>رحلة الزائر</h2>
      <p class="small muted">${esc(j.note || '')} أكثر مسار: صفحة الدخول ثم الصفحة التالية.</p>
      ${j.paths.length ? `<div class="ct-list">${j.paths.slice(0, 10).map(x => `<div class="ct-row">
        <div class="ct-row-m"><span class="mono" dir="ltr">${esc(x.from)}</span> ← <span class="mono" dir="ltr">${esc(x.to)}</span></div>
        <span class="tag ok">${num(x.visits)}</span></div>`).join('')}</div>`
      : '<p class="muted">لا رحلات بعد. تصفّح صفحتين متتاليتين في الموقع وستظهر هنا.</p>'}
      ${j.entries.length ? `<p class="small muted">صفحات الدخول: ${j.entries.map(e => `<span class="mono" dir="ltr">${esc(e.path)}</span> (${num(e.visits)})`).join(' · ')}</p>` : ''}
    </section>
    <section class="card"><h2>الإسناد والحملات (UTM)</h2>
      ${(r.attribution || []).length ? `<div class="table-wrap"><table><thead><tr><th>المصدر</th><th>الوسيط</th><th>الحملة</th><th>الزيارات</th></tr></thead>
      <tbody>${r.attribution.map(a => `<tr><td dir="ltr">${esc(a.source)}</td><td dir="ltr">${esc(a.medium || '—')}</td><td dir="ltr">${esc(a.campaign || '—')}</td><td class="mono">${num(a.visits)}</td></tr>`).join('')}</tbody></table></div>`
      : '<p class="muted">لا بيانات إسناد بعد. الروابط بـ utm_source وutm_medium وutm_campaign تظهر هنا.</p>'}
    </section>
    <section class="card"><h2>روابط المشاركة المتتبعة</h2>
      <p class="small muted">كل زر مشاركة في الموقع يولد رابطه القصير تلقائيا بمصدره وحملته، بلا صفحة حملات يدوية. النقرات والطلبات المنسوبة تظهر هنا.</p>
      ${(r.shareLinks || []).length ? `<div class="table-wrap"><table><thead><tr><th>الرابط</th><th>الصفحة</th><th>المصدر</th><th>الحملة</th><th>النقرات</th><th>الطلبات</th></tr></thead>
      <tbody>${r.shareLinks.map(l => `<tr><td class="mono" dir="ltr">${esc(l.shortUrl)}</td><td class="mono" dir="ltr">${esc(l.path)}</td><td dir="ltr">${esc(l.source)}</td><td class="mono" dir="ltr">${esc(l.campaign)}</td><td class="mono">${num(l.clicks)}</td><td class="mono">${num(l.requests)}</td></tr>`).join('')}</tbody></table></div>`
      : '<p class="muted">لا روابط بعد. أول مشاركة من أي صفحة أو مقال ستولد رابطها هنا.</p>'}
    </section>
    <span class="demo-flag">بيانات تجريبية (Demo) أدناه — للمعاينة فقط، تُستبدل بقياس حقيقي بعد الإطلاق</span>
    <div class="grid c4">
      <div class="card kpi"><strong data-kpi="visits">${num(s.visits30d)}</strong><span>زيارة تجريبية (30 يوماً)</span></div>
      <div class="card kpi"><strong>${num(s.visitors30d)}</strong><span>زائر تجريبي</span></div>
      <div class="card kpi"><strong>${Math.floor(s.avgSessionSec / 60)}:${String(s.avgSessionSec % 60).padStart(2, '0')}</strong><span>متوسط مدة الجلسة (تجريبي)</span></div>
      <div class="card kpi"><strong data-kpi="requests">${num(s.requestsTotal)}</strong><span>طلبات في الصندوق (حقيقي)</span></div>
    </div>
    <div class="grid c2">
      <section class="card"><h2>مصادر الزيارات (تجريبي)</h2>${barRows(s.sources, Math.max(...s.sources.map(x => x.visits)))}</section>
      <section class="card"><h2>أكثر الصفحات (تجريبي)</h2><div class="table-wrap"><table>
        <thead><tr><th>الصفحة</th><th>المشاهدات</th></tr></thead>
        <tbody>${s.topPages.map(p => `<tr><td class="mono" dir="ltr">${esc(p.path)}</td><td class="mono">${num(p.views)}</td></tr>`).join('')}</tbody></table></div></section>
    </div>`;
  $$('[data-days]').forEach(b => b.onclick = () => { anaDays = Number(b.dataset.days); viewAnalytics(); });
}
async function viewStatistics() {
  shell('statistics', 'الإحصائيات', 'أداء المحتوى والطلبات من بيانات اللوحة الحقيقية؛ أرقام الزيارات في صفحة التحليلات');
  const s = await api('GET', '/statistics');
  const r = s.real;
  const statusBars = (map, counts) => Object.entries(map).map(([k, v]) => {
    const n = counts[k] || 0, total = Math.max(1, Object.values(counts).reduce((a, b) => a + b, 0));
    return `<div class="bar-row"><span>${esc(Array.isArray(v) ? v[0] : v)}</span>
      <span class="bar"><i style="width:${Math.round(n / total * 100)}%"></i></span><span class="mono">${num(n)}</span></div>`;
  }).join('');
  view().innerHTML = `
    <div class="grid c4">
      <div class="card kpi"><strong>${num(r.publishedArticles)}</strong><span>مقالات منشورة</span></div>
      <div class="card kpi"><strong>${num((r.socialByStatus || {}).review || 0)}</strong><span>منشورات تنتظر اعتمادك</span></div>
      <div class="card kpi"><strong>${num(s.requestsTotal)}</strong><span>طلبات في الصندوق</span></div>
      <div class="card kpi"><strong>${num(r.pageViews30d)}</strong><span>مشاهدة صفحة حقيقية (30 يوماً)</span></div>
    </div>
    <div class="grid c2">
      <section class="card"><h2>الطلبات حسب النية</h2>
        ${barRows(Object.entries(s.requestsByIntent).map(([k, v]) => ({ name: INTENTS[k] || k, visits: v })),
          Math.max(1, ...Object.values(s.requestsByIntent)))}</section>
      <section class="card"><h2>الطلبات حسب الحالة</h2>${statusBars(REQ_ST, r.requestsByStatus)}</section>
    </div>
    <div class="grid c2">
      <section class="card"><h2>المدونة حسب الحالة</h2>${statusBars(ART_ST, r.articlesByStatus)}</section>
      <section class="card"><h2>السوشال حسب الحالة</h2>${statusBars(SOC_ST, r.socialByStatus)}</section>
    </div>
    <section class="card"><h2>تقويم المحتوى حسب الحالة</h2>${statusBars(CAL_ST, r.calendarByStatus)}</section>
    <span class="demo-flag">بيانات تجريبية (Demo) أدناه — أداء محتوى للمعاينة فقط</span>
    <section class="card"><h2>أداء المحتوى (تجريبي)</h2><div class="table-wrap"><table>
      <thead><tr><th>المقال</th><th>المشاهدات</th><th>المشاركات</th></tr></thead>
      <tbody>${s.content.map(c => `<tr><td>${esc(c.title)}</td><td class="mono">${num(c.views)}</td><td class="mono">${num(c.shares)}</td></tr>`).join('')}</tbody></table></div></section>`;
}

/* ---------- requests (NX الطلبات) ---------- */
let reqFilter = { status: '', intent: '', q: '' };
async function viewRequests() {
  const deletedView = new URLSearchParams(location.hash.split('?')[1] || '').get('deleted') === '1';
  shell('requests', deletedView ? 'الطلبات المحذوفة' : 'الطلبات والاستفسارات',
    deletedView ? 'طلبات حذفتها من اللوحة. افتح أي طلب لاستعادته.'
      : 'كل إرسال من نموذج التواصل أو MCP العام يصل هنا مصنفا بنوعه',
    deletedView ? '<a class="btn" href="#/requests">كل الطلبات</a>'
      : '<a class="btn" href="#/requests?deleted=1">المحذوفات</a>');
  const [list, all] = await Promise.all([
    api('GET', '/requests?' + new URLSearchParams({ ...reqFilter, ...(deletedView ? { deleted: '1' } : {}) }).toString()),
    api('GET', '/requests' + (deletedView ? '?deleted=1' : ''))]);
  const stale = all.filter(r => r.status === 'new' && Date.now() - new Date(r.createdAt) > 864e5).length;
  const chip = (k, label) => `<button type="button" class="chip ${reqFilter.status === k ? 'active' : ''}" data-status="${k}">${label}</button>`;
  view().innerHTML = `
    ${stale ? `<div class="alert-strip">${num(stale)} طلبات جديدة مر عليها أكثر من يوم دون رد.</div>` : ''}
    <div class="chips">${chip('', 'الكل')}${Object.entries(REQ_ST).map(([k, v]) =>
      chip(k, `${v[0]} (${all.filter(r => r.status === k).length})`)).join('')}</div>
    <form class="toolbar" id="req-search">
      <div class="grow"><input name="q" placeholder="ابحث بالاسم أو المنظمة أو نص الرسالة" value="${esc(reqFilter.q)}"></div>
      <select name="intent" style="width:auto"><option value="">كل النوايا</option>${options(INTENTS, reqFilter.intent)}</select>
      <button class="btn" type="submit">تصفية</button>
    </form>
    <div class="card"><div class="table-wrap"><table>
      <thead><tr><th>الطلب</th><th>من</th><th>النية</th><th>الحالة</th><th>وصل</th></tr></thead>
      <tbody>${list.map(r => `<tr class="clickable ${r.status === 'new' ? 'unread' : ''}" data-open="${r.id}">
        <td class="mono">${esc(r.ref)}${demoTag(r)}${r.replyUnreadAt ? ' <span class="tag warn">رد جديد</span>' : ''}${r.followUpAt && new Date(r.followUpAt) < Date.now() && !['closed', 'archived'].includes(r.status) ? ' <span class="tag bad">متابعة مستحقة</span>' : ''}</td>
        <td>${esc(r.name)}<br><span class="muted small">${esc(r.org || '')} · <span dir="ltr">${esc(r.email)}</span></span></td>
        <td><span class="tag">${esc(INTENTS[r.intent] || r.intent)}</span></td>
        <td>${tag(REQ_ST, r.status)}</td>
        <td class="mono">${fmtDate(r.createdAt)}</td></tr>`).join('') ||
        '<tr><td colspan="5"><div class="empty">لا طلبات بهذه التصفية. أرسل طلباً تجريبياً من صفحة التواصل لتراه هنا.</div></td></tr>'}
      </tbody></table></div></div>`;
  $$('[data-status]').forEach(b => b.onclick = () => { reqFilter.status = b.dataset.status; viewRequests(); });
  $('#req-search').onsubmit = ev => {
    ev.preventDefault();
    const f = Object.fromEntries(new FormData(ev.target).entries());
    reqFilter.q = f.q; reqFilter.intent = f.intent; viewRequests();
  };
  $$('[data-open]').forEach(tr => tr.onclick = () => { location.hash = '#/requests/' + tr.dataset.open; });
}
const ago = iso => { if (!iso) return ''; const s = (Date.now() - new Date(iso)) / 1000;
  if (s < 3600) return 'قبل ' + Math.max(1, Math.round(s / 60)) + ' دقيقة';
  if (s < 86400) return 'قبل ' + Math.round(s / 3600) + ' ساعة';
  return 'قبل ' + Math.round(s / 86400) + ' يوم'; };
const initials = name => String(name || '؟').trim().split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase();
const MSG_ST = { sent: 'أُرسلت', delivered: 'وصلت', opened: 'فُتحت', clicked: 'ضُغط رابطها', bounced: 'ارتدت', failed: 'لم ترسل', received: 'وصلت اللوحة', delayed: 'تأخر التسليم', complained: 'علمت كمزعجة', suppressed: 'محظورة', manual: 'من بريد وليد' };
const RQ_EV = { created: 'وصل الطلب', status: 'تغيرت الحالة', note: 'ملاحظة داخلية', 'email-out': 'أُرسلت رسالة', 'email-in': 'وصل رد', follow_up: 'موعد المتابعة', delete: 'حُذف الطلب', restore: 'استعيد الطلب' };

/* Request detail: NX viewRequest layout and workflow, adapted only
   where a personal site differs (no assignee team, lead/customer
   records, affiliate attribution or visit tracking). Hero card,
   main/side columns, message, conversation bubbles, timeline,
   status with reason, internal note, follow-up, source/campaign,
   other requests from the same person, delete/restore. */
async function viewRequestDetail(id) {
  shell('requests', 'تفاصيل الطلب', '', '<a class="btn" href="#/requests">كل الطلبات</a>');
  const r = await api('GET', '/requests/' + id);
  const reload = () => viewRequestDetail(id);
  if (r.replyUnreadAt) api('POST', `/requests/${id}/seen`).catch(() => {});
  const srcLabel = { 'contact-form': 'نموذج التواصل', 'mcp-public': 'وكيل عبر MCP العام' }[r.source] || r.source || 'نموذج التواصل';
  const msgs = r.messages || [];
  const lastIn = msgs.filter(m => m.direction === 'in').pop();
  const utmRows = Object.entries(r.utm || {});
  const events = (r.events && r.events.length) ? r.events : [
    { kind: 'created', at: r.createdAt, actor: 'system', body: '' },
    ...(r.notes || []).map(n => ({ kind: 'note', at: n.at, actor: 'وليد', body: n.body })),
    ...msgs.map(m => ({ kind: m.direction === 'in' ? 'email-in' : 'email-out', at: m.at, actor: m.direction === 'in' ? 'system' : 'وليد', body: String(m.body || '').slice(0, 200) }))
  ].sort((a, b) => new Date(a.at) - new Date(b.at));
  view().innerHTML = `
    ${r.deletedAt ? `<div class="alert-strip">هذا الطلب محذوف منذ ${fmtDate(r.deletedAt)}. لا يظهر في القوائم والإحصاءات.
      <button class="btn sm" type="button" id="req-restore">استعادة الطلب</button>
      <a class="btn sm" href="#/requests?deleted=1">المحذوفات</a></div>` : ''}
    <section class="card rq-hero">
      <div class="rq-hero-top">
        <span class="rq-av" aria-hidden="true">${esc(initials(r.name))}</span>
        <div class="rq-hero-id"><div class="mono muted small">${esc(r.ref)}${demoTag(r)}</div>
          <h2>${esc(r.name || 'بدون اسم')}</h2>
          ${r.org ? `<div class="muted">${esc(r.org)}</div>` : ''}</div>
        <span class="spacer"></span>${tag(REQ_ST, r.status)}
        ${r.replyUnreadAt ? '<span class="tag warn">رد جديد</span>' : ''}
      </div>
      <div class="rq-hero-type"><small>نوع الطلب</small><b>${esc(INTENTS[r.intent] || r.intent)}</b></div>
      <div class="rq-hero-meta">
        <div><small>من أين</small><span>${esc(srcLabel)}${r.pagePath ? ` · <span dir="ltr" class="mono">${esc(r.pagePath)}</span>` : ''}</span></div>
        <div><small>اللغة</small><span>${r.lang === 'ar' ? 'العربية' : 'English'}</span></div>
        <div><small>وقت الإرسال</small><span>${fmtDate(r.createdAt)} <em class="muted">· ${ago(r.createdAt)}</em></span></div>
        <div><small>المسؤول</small><span>وليد</span></div>
      </div>
      <div class="rq-hero-contact">
        ${r.phone ? `<a class="rq-pill" href="tel:${esc(r.phone)}"><span dir="ltr" class="mono">${esc(r.phone)}</span></a>
        <a class="rq-pill" href="https://wa.me/${esc(r.phone.replace(/[^\d]/g, ''))}" target="_blank" rel="noopener">واتساب</a>` : ''}
        ${r.email ? `<a class="rq-pill" href="mailto:${esc(r.email)}"><span class="mono">${esc(r.email)}</span></a>` : ''}
      </div>
      ${r.followUpAt ? `<div class="rq-hero-note">موعد المتابعة: ${fmtDate(r.followUpAt)}${new Date(r.followUpAt) < Date.now() && !['closed', 'archived'].includes(r.status) ? ' وقد حان' : ''}${r.followUpNote ? ' · ' + esc(r.followUpNote) : ''}</div>` : ''}
    </section>
    ${r.replyUnreadAt ? `<div class="alert-strip"><b>رد جديد من صاحب الطلب ${ago(r.replyUnreadAt)}.</b> تجده في المراسلات أدناه، واكتب ردك من نفس المكان.</div>` : ''}
    <div class="rq-layout">
      <div class="rq-main">
        <section class="card"><h2>رسالة صاحب الطلب</h2>
          <blockquote class="rq-msg" dir="auto">${esc(r.message)}</blockquote></section>
        <section class="card"><h2>المراسلات مع صاحب الطلب</h2>
          ${msgs.length ? `<div class="rq-thread" id="thread">${msgs.map(m => `
            <div class="rq-bubble ${m.direction} ${m.status === 'failed' ? 'failed' : ''} ${r.replyUnreadAt && m === lastIn ? 'fresh' : ''}">
              <div class="rq-bub-h"><b>${m.direction === 'in' ? esc(r.name || m.from || 'صاحب الطلب') : 'وليد'}</b>
              <span class="muted small">${fmtDate(m.at)}</span>
              <span class="tag ${['delivered', 'opened', 'clicked', 'received'].includes(m.status) ? 'ok' : ['failed', 'bounced', 'complained', 'suppressed'].includes(m.status) ? 'bad' : 'info'}">${esc(MSG_ST[m.status] || m.status)}</span></div>
              ${m.subject ? `<div class="small muted" dir="auto">${esc(m.subject)}</div>` : ''}
              <div dir="auto" class="pre">${esc(m.body || '')}</div>
              ${m.error ? `<div class="small msg err">${esc(m.error)}</div>` : ''}
            </div>`).join('')}</div>`
          : `<p class="muted small">${r.canEmail ? 'لا توجد رسائل بعد. أي رسالة ترسلها من هنا تصل لصاحب الطلب من بريدك، ورده يظهر هنا تلقائيا.' : 'لا توجد رسائل بعد. اكتب ردك أدناه وافتحه في بريدك، ثم سجله هنا ليبقى في سجل الطلب.'}</p>`}
          ${r.email ? `
          <div class="rq-compose">
            <div class="small muted">إلى: <span class="mono">${esc(r.email)}</span> · رقم الطلب يضاف للموضوع تلقائيا</div>
            ${r.canEmail ? '' : `<div class="msg info small">الرد من اللوحة نفسها يحتاج خطوة واحدة: ${r.mailSetup && !r.mailSetup.hasKey ? 'أضف مفتاح Resend' : ''}${r.mailSetup && !r.mailSetup.hasKey && !r.mailSetup.hasFrom ? ' و' : ''}${r.mailSetup && !r.mailSetup.hasFrom ? 'أضف بريد المرسل' : ''} في <a href="#/settings/email">الإعدادات ← البريد</a>. وحتى تكملها، اكتب ردك هنا وافتحه جاهزا في بريدك، ثم سجله في المراسلات.</div>`}
            <input id="mail-subject" type="text" placeholder="الموضوع (اختياري)" dir="auto">
            <textarea id="mail-body" rows="5" dir="auto" placeholder="اكتب ردك على ${esc(r.name || 'صاحب الطلب')}..."></textarea>
            <div class="row"><span class="spacer"></span>
            ${r.canEmail
              ? '<button class="btn accent" id="mail-send" type="button">إرسال لصاحب الطلب</button>'
              : `<a class="btn accent" id="mail-mailto" href="mailto:${esc(r.email)}">الرد من بريدي الآن</a>
                 <button class="btn" id="mail-log" type="button">تسجيل الرد في المراسلات</button>`}</div>
            <p class="msg" id="mail-msg"></p>
          </div>`
          : '<div class="msg info small">صاحب الطلب لم يترك بريدا إلكترونيا. تواصل معه بالجوال أو واتساب.</div>'}
        </section>
        <section class="card"><h2>سجل الطلب</h2>
          <ol class="rq-tl">${events.slice().reverse().map(ev => `
            <li><div><b>${esc(RQ_EV[ev.kind] || ev.kind)}</b>
              <span class="small muted">${fmtDate(ev.at)} · ${esc(ev.actor || 'system')}</span></div>
              ${ev.kind === 'status' && ev.data ? `<div class="small">${esc((REQ_ST[ev.data.from] || [ev.data.from])[0])} ← ${esc((REQ_ST[ev.data.to] || [ev.data.to])[0])}</div>` : ''}
              ${ev.kind === 'follow_up' ? `<div class="small">${ev.data && ev.data.to ? 'الموعد: ' + fmtDate(ev.data.to) : 'ألغي موعد المتابعة'}</div>` : ''}
              ${ev.body ? `<div class="pre ${ev.kind === 'note' ? 'rq-note' : ''}" dir="auto">${esc(ev.body)}</div>` : ''}
            </li>`).join('')}</ol></section>
      </div>
      <aside class="rq-side">
        <section class="card"><h2>حالة الطلب</h2>
          <select id="req-status">${options(REQ_ST, r.status)}</select>
          <input id="req-why" type="text" placeholder="سبب التغيير (اختياري)" style="margin-top:8px">
          <button class="btn accent w-100" id="req-save" type="button" style="margin-top:10px">حفظ الحالة</button>
          <p class="msg" id="req-msg"></p></section>
        <section class="card"><h2>ملاحظة داخلية</h2>
          <div id="notes">${(r.notes || []).map(n => `<div class="note" dir="auto">${esc(n.body)}<br><span class="muted small mono">${fmtDate(n.at)}</span></div>`).join('') || '<p class="muted small">لا ملاحظات بعد.</p>'}</div>
          <textarea id="note-body" rows="3" placeholder="ملاحظة داخلية لا يراها صاحب الطلب"></textarea>
          <button class="btn w-100" id="note-add" type="button" style="margin-top:8px">إضافة ملاحظة</button></section>
        <section class="card"><h2>موعد المتابعة</h2>
          <input id="fu-at" type="datetime-local" value="${toLocalInput(r.followUpAt)}">
          <input id="fu-note" type="text" placeholder="ما الخطوة التالية؟" value="${esc(r.followUpNote || '')}" style="margin-top:8px">
          <div class="row" style="margin-top:10px"><button class="btn w-100" id="fu-save" type="button">حفظ الموعد</button>
          ${r.followUpAt ? '<button class="btn" id="fu-clear" type="button">إلغاء الموعد</button>' : ''}</div></section>
        <section class="card"><h2>المصدر والحملة</h2>
          <div class="small">${esc(srcLabel)}${r.pagePath ? ` · <span dir="ltr" class="mono">${esc(r.pagePath)}</span>` : ''}</div>
          ${utmRows.length ? `<dl class="kv" style="margin-top:10px">${utmRows.map(([k, v]) => `<dt>${esc(k)}</dt><dd dir="ltr" style="text-align:end">${esc(v)}</dd>`).join('')}</dl>`
            : '<div class="small muted" style="margin-top:8px">لا بيانات حملة (UTM) مع هذا الطلب.</div>'}
          ${r.referrerHost ? `<div class="small muted" style="margin-top:8px">الموقع المحيل: <span dir="ltr">${esc(r.referrerHost)}</span></div>` : ''}</section>
        ${(r.otherRequests || []).length ? `<section class="card"><h2>طلبات أخرى لنفس الشخص</h2>
          <p class="small muted">وجدنا طلبات بنفس البريد أو الجوال. راجعها قبل الرد حتى لا يتكرر التواصل.</p>
          <div class="ct-list">${r.otherRequests.map(o => `<a class="ct-row" href="#/requests/${o.id}">
            <span class="mono">${esc(o.ref)}</span>${tag(REQ_ST, o.status)}
            <span class="small muted">${esc(INTENTS[o.intent] || o.intent)} · ${fmtDate(o.createdAt)}</span></a>`).join('')}</div></section>` : ''}
        ${!r.deletedAt ? `<section class="card"><h2>حذف هذا الطلب</h2>
          <p class="small muted">يختفي الطلب من القوائم والإحصاءات، ويمكن استعادته من المحذوفات. الحذف داخل اللوحة فقط.</p>
          <button class="btn danger w-100" id="req-delete" type="button">حذف الطلب</button></section>` : ''}
      </aside>
    </div>`;
  const thread = $('#thread'); if (thread) thread.scrollTop = thread.scrollHeight;
  const saveStatus = async () => {
    await api('PUT', '/requests/' + id, { status: $('#req-status').value, statusNote: $('#req-why').value || undefined });
    toast('حُدثت الحالة'); await refreshBadge(); reload();
  };
  $('#req-save').onclick = async ev => { ev.target.disabled = true;
    try { await saveStatus(); } catch (e) { showMsg($('#req-msg'), e.message, false); ev.target.disabled = false; } };
  const mailBtn = $('#mail-send');
  if (mailBtn) mailBtn.onclick = async ev => {
    const body = $('#mail-body').value.trim();
    if (!body) return showMsg($('#mail-msg'), 'اكتب نص الرسالة أولا.', false);
    ev.target.disabled = true;
    try {
      await api('POST', `/requests/${id}/email`, { subject: $('#mail-subject').value || undefined, body });
      toast('أُرسلت الرسالة'); reload();
    } catch (e) { showMsg($('#mail-msg'), e.message, false); ev.target.disabled = false; }
  };
  /* Resend unconfigured: mailto opens his mail app prefilled with the
     typed reply; logging records it honestly as sent from his mail. */
  const mailtoBtn = $('#mail-mailto');
  if (mailtoBtn) {
    const syncMailto = () => {
      const subject = $('#mail-subject').value.trim() || `Re: ${r.ref} — waleed.in`;
      const full = subject.includes(r.ref) ? subject : `${subject} [${r.ref}]`;
      mailtoBtn.href = `mailto:${r.email}?subject=${encodeURIComponent(full)}&body=${encodeURIComponent($('#mail-body').value)}`;
    };
    $('#mail-subject').oninput = syncMailto; $('#mail-body').oninput = syncMailto; syncMailto();
    mailtoBtn.onclick = () => { if (!$('#mail-body').value.trim()) showMsg($('#mail-msg'), 'اكتب ردك هنا أولا، وسيفتح جاهزا في بريدك.', false); };
    $('#mail-log').onclick = async ev => {
      const body = $('#mail-body').value.trim();
      if (!body) return showMsg($('#mail-msg'), 'اكتب نص الرد أولا.', false);
      ev.target.disabled = true;
      try {
        await api('POST', `/requests/${id}/email-manual`, { subject: $('#mail-subject').value || undefined, body });
        toast('سجل الرد في المراسلات'); reload();
      } catch (e) { showMsg($('#mail-msg'), e.message, false); ev.target.disabled = false; }
    };
  }
  $('#note-add').onclick = async () => {
    const body = $('#note-body').value.trim(); if (!body) return;
    await api('POST', `/requests/${id}/notes`, { body });
    toast('أُضيفت الملاحظة'); reload();
  };
  $('#fu-save').onclick = async () => {
    const v = $('#fu-at').value;
    await api('PUT', '/requests/' + id, { followUpAt: v ? new Date(v).toISOString() : null, followUpNote: $('#fu-note').value.trim() });
    toast('حُفظ موعد المتابعة'); reload();
  };
  const fuClear = $('#fu-clear');
  if (fuClear) fuClear.onclick = async () => {
    if (!await confirmAction({ title: 'إلغاء موعد المتابعة؟', body: 'يحذف الموعد وملاحظته من هذا الطلب.', confirmLabel: 'إلغاء الموعد', danger: true })) return;
    await api('PUT', '/requests/' + id, { followUpAt: null, followUpNote: '' });
    toast('أُلغي موعد المتابعة'); reload();
  };
  const del = $('#req-delete');
  if (del) del.onclick = async () => {
    if (!await confirmAction({ title: 'حذف هذا الطلب؟', body: 'يختفي من القوائم والإحصاءات، ويمكن استعادته من المحذوفات.', confirmLabel: 'حذف الطلب', danger: true })) return;
    await api('POST', `/requests/${id}/delete`); toast('حُذف الطلب'); location.hash = '#/requests?deleted=1';
  };
  const restore = $('#req-restore');
  if (restore) restore.onclick = async () => {
    if (!await confirmAction({ title: 'استعادة هذا الطلب؟', body: 'يرجع الطلب إلى القوائم والإحصاءات كما كان.', confirmLabel: 'استعادة الطلب' })) return;
    await api('POST', `/requests/${id}/restore`); toast('استعيد الطلب'); reload();
  };
}

/* ---------- notifications (Orbit الإشعارات) ---------- */
async function viewNotifications() {
  shell('notifications', 'الإشعارات', 'طلبات جديدة، محتوى ينتظر اعتمادك، نشر مجدول، وردود ومشاكل بريد',
    `<button class="btn" id="notif-all" type="button">تعليم الكل كمقروء</button>`);
  const data = await api('GET', '/notifications');
  const ICON = { 'request.new': 'طلب جديد', 'request.reply': 'رد عميل', 'content.review': 'ينتظر اعتمادك',
    'content.published': 'نُشر', 'content.problem': 'مشكلة محتوى', 'mail.failure': 'مشكلة بريد' };
  view().innerHTML = data.items.length ? `<div class="card"><div class="ct-list">
    ${data.items.map(n => `<div class="ct-row" style="${n.read ? 'opacity:.65' : ''}">
      <div class="ct-row-d"><bdi>${fmtDate(n.createdAt)}</bdi></div>
      <div class="ct-row-m"><span class="tag ${n.read ? '' : 'warn'}">${esc(ICON[n.type] || n.type)}</span>
      <b>${esc(n.title)}</b><div class="small muted" dir="auto">${esc(n.body || '')}</div></div>
      <div class="row">${n.href ? `<a class="btn sm accent" href="${esc(n.href)}" data-open-notif="${n.id}">فتح</a>` : ''}
      ${n.read ? '' : `<button class="btn sm" type="button" data-read="${n.id}">مقروء</button>`}</div></div>`).join('')}
    </div></div>` : '<div class="empty">لا إشعارات بعد. الطلبات الجديدة والمحتوى المنتظر اعتمادك يظهران هنا.</div>';
  const mark = async id => { await api('POST', `/notifications/${id}/read`); await refreshBadge(); };
  $$('[data-read]').forEach(b => b.onclick = async () => { await mark(b.dataset.read); viewNotifications(); });
  $$('[data-open-notif]').forEach(a => a.onclick = () => { mark(a.dataset.openNotif); });
  $('#notif-all').onclick = async () => { await api('POST', '/notifications/read-all'); await refreshBadge(); viewNotifications(); };
}

/* ---------- media library (NX مكتبة الصور والمقاطع) ---------- */
async function viewMedia() {
  shell('media', 'مكتبة الصور والمقاطع', 'صور الموقع المدمجة ومرفوعاتك — انسخ الرابط لاستخدامه في مقال أو منشور',
    `<label class="btn accent" for="media-upload">+ رفع صورة</label>
     <input id="media-upload" type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" hidden>`);
  const items = await api('GET', '/media');
  view().innerHTML = items.length ? `<div class="media-grid">${items.map(m => `
    <figure class="card media-card">
      <img src="${esc(m.url)}" alt="" loading="lazy">
      <figcaption><b dir="ltr">${esc(m.name)}</b>
      <span class="small muted">${m.builtin ? 'مدمجة في الموقع' : 'مرفوعة'} · ${num(Math.round(m.size / 1024))} KB</span>
      <span class="row"><button class="btn sm" type="button" data-copy="${esc(m.url)}">نسخ الرابط</button>
      ${m.builtin ? '' : `<button class="btn sm danger" type="button" data-del="${esc(m.name)}">حذف</button>`}</span>
      </figcaption></figure>`).join('')}</div>`
    : '<div class="empty">المكتبة فارغة. ارفع أول صورة.</div>';
  $$('[data-copy]').forEach(b => b.onclick = async () => {
    try { await navigator.clipboard.writeText(location.origin + b.dataset.copy); toast('نُسخ الرابط'); }
    catch { toast(location.origin + b.dataset.copy); }
  });
  $$('[data-del]').forEach(b => b.onclick = async () => {
    if (await confirmAction({ title: 'حذف الصورة من المكتبة؟', body: 'تحذف الصورة من المكتبة، وأي صفحة تستخدمها ستفقدها.', confirmLabel: 'حذف الصورة', danger: true })) { await api('DELETE', '/media/' + encodeURIComponent(b.dataset.del)); toast('حُذفت'); viewMedia(); }
  });
  $('#media-upload').onchange = async ev => {
    const file = ev.target.files[0]; if (!file) return;
    if (file.size > 3 * 1024 * 1024) return toast('الصورة أكبر من 3MB', false);
    const dataUrl = await new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.onerror = rej; fr.readAsDataURL(file); });
    try { await api('POST', '/media', { name: file.name, dataUrl }); toast('رُفعت الصورة'); viewMedia(); }
    catch (e) { toast(e.message, false); }
  };
}

/* ---------- AI & connections (NX الذكاء الاصطناعي والربط) ---------- */
const connCard = (title, status, hint, href, btn) => `<section class="card conn">
  <div class="row"><h2 style="flex:1">${title}</h2>${status}</div>
  <p class="small muted">${hint}</p>
  ${href ? `<p><a class="btn sm" href="${href}">${btn || 'الإعداد'}</a></p>` : ''}</section>`;
const stOk = '<span class="tag ok">يعمل</span>';
const stWarn = t => `<span class="tag warn">يحتاج انتباهك${t ? ': ' + t : ''}</span>`;
const stOff = '<span class="tag">لم يُربط بعد</span>';
async function viewAi() {
  shell('ai', 'الذكاء الاصطناعي والربط', 'حالة كل ربط في مكان واحد: MCP والمدونة والسوشال والوكيل');
  const sys = await api('GET', '/system');
  const need = [!sys.mcp.privateTokenConfigured, sys.channels.some(c => !c.connected)].filter(Boolean).length;
  view().innerHTML = `
    ${need ? `<div class="alert-strip">عناصر تحتاج انتباهك: ${num(need)}</div>` : '<div class="alert-strip ok">كل شيء سليم</div>'}
    <div class="grid c2">
      ${connCard('MCP العام — وجه الوكلاء', sys.mcp.publicEnabled ? stOk : stWarn('متوقف من الإعدادات'),
        `القدرات والمشاريع والمدونة ومسارات الشراكة، وتقديم طلب بعد تأكيد الزائر فقط. <span class="mono" dir="ltr">${esc(sys.mcp.publicEndpoint)}</span>`,
        '#/settings/mcp', 'إعدادات MCP')}
      ${connCard('MCP الخاص — النشر والإدارة', sys.mcp.privateTokenConfigured ? (sys.mcp.privateEnabled ? stOk : stWarn('متوقف من الإعدادات')) : stWarn('التوكن غير مضبوط في البيئة'),
        `مسودات المقالات والنشر ببوابة، وجدولة السوشال في طابور الاعتماد. <span class="mono" dir="ltr">${esc(sys.mcp.privateEndpoint)}</span>`,
        '#/settings/mcp', 'إعدادات MCP')}
      ${connCard('موصل المدونة', sys.mcpKeys && sys.mcpKeys.blogActive ? stOk : stWarn('لا مفتاح بصلاحية المحتوى بعد'),
        `وصول المساعدين إلى المدونة (مسودات ونشر ببوابة SEO/AEO) عبر مفاتيح بصلاحية «المحتوى والمدونة والسوشال» أو «كاملة». مفاتيح مدونة فعّالة: ${num(sys.mcpKeys ? sys.mcpKeys.blogActive || 0 : 0)} · المنشور الآن: ${num(sys.counts.published)} من ${num(sys.counts.articles)}.`,
        '#/settings/mcp', 'موصل المدونة')}
      ${connCard('قنوات السوشال ميديا', stOff,
        'إكس ولينكدإن وإنستغرام غير مربوطة في المعاينة؛ النشر محاكاة مُعلّمة وبوابة الاعتماد تعمل.',
        '#/social?tab=settings', 'إعدادات السوشال')}
      ${connCard('وكيل الموقع (اسأل وكيل وليد)',
        sys.ai.apiKeyConfigured ? stOk : '<span class="tag info">معاينة حتمية</span>',
        sys.ai.apiKeyConfigured
          ? `المزوّد: ${esc(sys.ai.provider || '—')} · النموذج: ${esc(sys.ai.model || '—')}`
          : 'يجيب من قاعدة المعرفة المعتمدة ويرفض الالتزامات. ربط نموذج حقيقي بمفتاح في البيئة فقط.',
        '#/settings/ai', 'إعدادات الذكاء الاصطناعي')}
      ${connCard('البريد — Resend', sys.mail && sys.mail.configured ? stOk : stWarn('أضف مفتاح Resend والمرسل'),
        'تنبيه الطلبات الجديدة ومراسلة أصحاب الطلبات من صفحاتهم، وردودهم تصل اللوحة عبر Webhook موقّع.',
        '#/settings/email', 'إعدادات البريد')}
      ${connCard('مفاتيح اتصال المنصة (MCP)', sys.mcpKeys && sys.mcpKeys.used ? stOk : (sys.mcpKeys && sys.mcpKeys.active ? '<span class="tag info">مفاتيح جاهزة، لم يتصل مساعد بعد</span>' : stOff),
        `مفاتيح فعّالة: ${num(sys.mcpKeys ? sys.mcpKeys.active : 0)} · اتصل فعلياً: ${num(sys.mcpKeys ? sys.mcpKeys.used : 0)} · المنفّذ المثبّت: ${esc(sys.executor || 'غير مثبّت')}`,
        '#/settings/mcp', 'مفاتيح الربط')}
      ${connCard('التعليمات المعتمدة', sys.ai.knowledgeChars ? stOk : stWarn('قاعدة المعرفة فارغة'),
        `ماذا يقول الوكيل عن وليد: الحقائق المعتمدة فقط (${num(sys.ai.knowledgeChars)} حرف).`,
        '#/settings/ai', 'تحرير المعرفة')}
    </div>`;
}

/* ---------- settings hub (NX الإعدادات: side menu, one place) ---------- */
const SETTINGS_NAV = [
  ['المنصة', [['general', 'عام والملف', 'حالة التركيز وبيانات التواصل وبطاقة QR وSEO']]],
  ['البريد والإشعارات', [['email', 'البريد', 'Resend: الإرسال وتنبيه الطلبات ومراسلة العملاء وردودهم']]],
  ['الذكاء الاصطناعي', [
    ['mcp', 'إعدادات MCP والربط', 'تبويب الموصلات: موصل المدونة ومفاتيح اتصال المنصة ونقاط الاتصال'],
    ['ai', 'إعدادات الذكاء الاصطناعي', 'المعرفة المعتمدة والمزوّد والضوابط']]],
  ['النشر', [['publishing', 'النشر والسوشال والمدونة', 'المواعيد وبوابات الاعتماد وقواعد التوزيع']]]
];
async function viewSettings(section = 'general') {
  shell('settings', 'الإعدادات', 'كل إعداد في مكان واحد، مجمّعاً في القائمة الجانبية');
  const [s, sys] = await Promise.all([api('GET', '/settings'), api('GET', '/system')]);
  const menu = SETTINGS_NAV.map(([group, items]) => `<div class="snav-h dark">${group}</div>` +
    items.map(([k, label, hint]) => `<a href="#/settings/${k}" class="${section === k ? 'on' : ''}">
      <b>${label}</b><small>${hint}</small></a>`).join('')).join('');
  view().innerHTML = `<div class="settings-layout">
    <nav class="settings-menu" aria-label="أقسام الإعدادات">${menu}</nav>
    <div id="settings-body"></div></div>`;
  const body = $('#settings-body');
  if (section === 'email') return settingsEmail(body);
  if (section === 'mcp') return settingsMcp(body, s, sys);
  if (section === 'ai') return settingsAi(body, s, sys);
  if (section === 'publishing') return settingsPublishing(body, s);
  return settingsGeneral(body, s, sys);
}
function settingsGeneral(body, s, sys) {
  const p = s.profile;
  const secCard = (href, title, ok, okText, missText) => `<a class="card" href="${href}" style="text-decoration:none;color:inherit;display:block">
    <div class="row"><h3 style="flex:1;margin:0">${title}</h3>${ok ? '<span class="tag ok">جاهز</span>' : '<span class="tag warn">يحتاج ضبط</span>'}</div>
    <p class="small muted">${ok ? okText : missText}</p></a>`;
  const mailOk = !!(sys && sys.mail && sys.mail.configured);
  const mcpOk = !!(sys && ((sys.mcpKeys && sys.mcpKeys.used) || sys.mcp.privateTokenConfigured));
  const aiOk = !!(sys && sys.ai.apiKeyConfigured);
  const pubOk = !!(s.publishing && s.publishing.executor);
  body.innerHTML = `
    <section class="card"><h2>أقسام الإعدادات</h2>
      <p class="small muted">كل قسم يقول وش ناقصه بعلامة واضحة، واضغطه يودّيك لصفحته.</p>
      <div class="grid c2">
        ${secCard('#/settings/email', 'البريد', mailOk, 'إرسال البريد مفعّل عبر Resend.', 'البريد غير مفعّل: أضف مفتاح Resend والمرسل لتصل التنبيهات.')}
        ${secCard('#/settings/mcp', 'الربط MCP', mcpOk, 'مساعد متصل فعلياً أو توكن البيئة مضبوط.', 'لا اتصال بعد: أنشئ مفتاح ربط لكل مساعد.')}
        ${secCard('#/settings/ai', 'الذكاء الاصطناعي', aiOk, 'مفتاح النموذج مضبوط في البيئة.', 'الوكيل يعمل بالمعاينة الحتمية حتى يُضبط مفتاح في البيئة.')}
        ${secCard('#/settings/publishing', 'النشر والمنفّذ', pubOk, 'المنفّذ المثبّت: ' + esc(s.publishing.executor), 'ثبّت من ينفّذ العمل المجدول، وراجع مواعيد النشر.')}
      </div></section>
    <form id="settings-form">
    <div class="card"><h2>حالة التركيز</h2>
      <p class="muted">تغيّر جملة الواجهة في الصفحة الرئيسية فوراً.</p>
      <div class="chips" id="focus-chips">
        ${[['partnership', 'الشراكات وبناء المشاريع'], ['building', 'البناء'], ['visibility', 'الظهور']].map(([k, label]) =>
          `<button type="button" class="chip ${s.focus === k ? 'active' : ''}" data-focus="${k}">${label}</button>`).join('')}
      </div>
      <input type="hidden" name="focus" value="${esc(s.focus)}">
    </div>
    <div class="card"><h2>الملف — مصدر الحقيقة</h2>
      <div class="form-2">
        <label class="f">الاسم (إنجليزي)<input name="nameEn" value="${esc(p.nameEn)}" dir="ltr"></label>
        <label class="f">الاسم (عربي)<input name="nameAr" value="${esc(p.nameAr)}"></label>
        <label class="f">المسمى (إنجليزي)<input name="titleEn" value="${esc(p.titleEn)}" dir="ltr"></label>
        <label class="f">المسمى (عربي)<input name="titleAr" value="${esc(p.titleAr)}"></label>
        <label class="f">المنظمة<input name="org" value="${esc(p.org)}"></label>
        <label class="f">البريد<input name="email" value="${esc(p.email)}" dir="ltr"></label>
        <label class="f">الجوال (لبطاقة QR)<input name="phone" value="${esc(p.phone)}" dir="ltr"></label>
        <label class="f">المدينة (إنجليزي)<input name="cityEn" value="${esc(p.cityEn)}" dir="ltr"></label>
      </div>
      <p class="muted small">هذه الحقول تغذّي بطاقة QR وملف التواصل وبيانات الموقع المنظمة.</p>
    </div>
    <div class="card"><h2>سجل «الآن»</h2>
      <p class="muted small">أحدث ما تعمل عليه؛ يظهر في الموقع ويحدّثه MCP الخاص أيضاً.</p>
      ${(s.nowLog || []).slice(0, 5).map(n => `<p class="row"><span style="flex:1">${esc(n.textAr)}</span>
        <span class="muted small mono">${fmtDate(n.at)}</span></p>`).join('')}
      <label class="f">إضافة جديدة (عربي)<input name="nowAr" placeholder="مثلاً: بناء طبقة تحقق جديدة"></label>
      <label class="f">بالإنجليزية<input name="nowEn" dir="ltr" placeholder="e.g. Building a new verification layer"></label>
    </div>
    <div class="card"><h2>حسابات التواصل</h2>
      <div class="form-2">
        <label class="f">إكس — اسم المستخدم<input name="socialX" value="${esc(s.social.x)}" dir="ltr" placeholder="بدون @"></label>
        <label class="f">إنستغرام<input name="socialInstagram" value="${esc(s.social.instagram)}" dir="ltr" placeholder="بدون @"></label>
        <label class="f">لينكدإن — رابط الملف<input name="socialLinkedin" value="${esc(s.social.linkedin)}" dir="ltr" placeholder="الجزء بعد /in/"></label>
      </div>
      <p class="muted small">الحساب الفارغ يظهر في الموقع «سيُضاف الحساب» ولا يُخترع له اسم.</p>
    </div>
    <div class="card"><h2>SEO / AEO / GEO — الهوية والبيانات الوصفية</h2>
      <p class="muted small">تطبق فور الحفظ على كل الصفحات والمدونة وملفات llms والبيانات المنظمة. الأيقونة الحالية صورة وليد الشخصية بكل المقاسات، وصورة المشاركة 1200×630 عربي وإنجليزي.</p>
      <div class="form-2">
        <label class="f">اسم الموقع (إنجليزي)<input name="siteNameEn" value="${esc(s.seo.siteNameEn || '')}" dir="ltr"></label>
        <label class="f">اسم الموقع (عربي)<input name="siteNameAr" value="${esc(s.seo.siteNameAr || '')}"></label>
      </div>
      <label class="f">عنوان الصفحة الرئيسية (إنجليزي)<input name="titleSuffixEn" value="${esc(s.seo.titleSuffixEn)}" dir="ltr"></label>
      <label class="f">عنوان الصفحة الرئيسية (عربي)<input name="titleSuffixAr" value="${esc(s.seo.titleSuffixAr)}"></label>
      <label class="f">الوصف (إنجليزي)<textarea name="descriptionEn" rows="2" dir="ltr">${esc(s.seo.descriptionEn)}</textarea></label>
      <label class="f">الوصف (عربي)<textarea name="descriptionAr" rows="2">${esc(s.seo.descriptionAr)}</textarea></label>
      <label class="f">الكلمات المفتاحية (إنجليزي)<textarea name="keywordsEn" rows="2" dir="ltr">${esc(s.seo.keywordsEn || '')}</textarea></label>
      <label class="f">الكلمات المفتاحية (عربي)<textarea name="keywordsAr" rows="2">${esc(s.seo.keywordsAr || '')}</textarea></label>
      <div class="form-2">
        <label class="f">صورة المشاركة OG (إنجليزي)<input name="ogImageEn" value="${esc(s.seo.ogImageEn || '/img/og-en.jpg')}" dir="ltr"></label>
        <label class="f">صورة المشاركة OG (عربي)<input name="ogImageAr" value="${esc(s.seo.ogImageAr || '/img/og-ar.jpg')}" dir="ltr"></label>
      </div>
      <div class="form-2">
        <label class="f">أيقونة الموقع Favicon — رفع صورة<input type="file" id="favicon-file" accept="image/*"></label>
        <label class="f">شعار الموقع — رفع صورة<input type="file" id="logo-file" accept="image/*"></label>
      </div>
      <p class="muted small">${s.seo.favicon ? 'أيقونة مخصصة مرفوعة ومفعّلة.' : 'الأيقونة الافتراضية: صورة وليد (16/32/180/192/512 + ico).'} ${s.seo.logo ? 'شعار مخصص مرفوع ويظهر في الترويسة.' : 'بدون شعار مرفوع يظهر الاسم نصًا في الترويسة.'} الرفع حتى 300KB ويحفظ في قاعدة البيانات.</p>
      <div class="form-2">
        <label class="f">Robots الافتراضي<select name="robotsDefault">${options({'index,follow': 'index,follow', 'noindex,follow': 'noindex,follow', 'noindex,nofollow': 'noindex,nofollow'}, s.seo.robotsDefault || 'index,follow')}</select></label>
        <label class="f">مجالات الخبرة للبيانات المنظمة knowsAbout (فواصل)<input name="knowsAbout" value="${esc(s.seo.knowsAbout || '')}" dir="ltr"></label>
      </div>
      <label class="check"><input type="checkbox" name="llmsEnabled" ${s.seo.llmsEnabled !== false ? 'checked' : ''}><span>ملف llms.txt مفعّل لمحركات ووكلاء الذكاء</span></label>
      <label class="check"><input type="checkbox" name="llmsFullEnabled" ${s.seo.llmsFullEnabled !== false ? 'checked' : ''}><span>ملف llms-full.txt مفعّل</span></label>
      <label class="f">تجاوزات صفحات محددة (JSON) — مثال: {"/partner/": {"titleAr": "...", "robots": "noindex,follow", "canonical": "https://..."}}
        <textarea name="seoPages" rows="4" dir="ltr">${esc(JSON.stringify(s.seo.pages || {}, null, 2))}</textarea></label>
      <p class="muted small">تجاوزات المقالات (عنوان ووصف وصورة OG وrobots وcanonical) من محرر كل مقال في المدونة.</p>
    </div>
    <p class="msg" id="set-msg"></p>
    <button class="btn accent" type="submit">حفظ الإعدادات</button>
    </form>`;
  $$('[data-focus]', body).forEach(b => b.onclick = () => {
    $$('[data-focus]', body).forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    $('input[name=focus]', body).value = b.dataset.focus;
  });
  const readUpload = (id, key) => { const el = $(id, body); if (el) el.onchange = () => {
    const file = el.files[0]; if (!file) return;
    if (file.size > 300 * 1024) { toast('الصورة أكبر من 300KB'); el.value = ''; return; }
    const r = new FileReader(); r.onload = () => { window[key] = r.result; toast('جاهزة، اضغط حفظ الإعدادات'); }; r.readAsDataURL(file);
  }; };
  readUpload('#favicon-file', '__seoFavicon'); readUpload('#logo-file', '__seoLogo');
  $('#settings-form', body).onsubmit = async ev => {
    ev.preventDefault();
    const f = Object.fromEntries(new FormData(ev.target).entries());
    const data = {
      focus: f.focus,
      profile: { nameEn: f.nameEn, nameAr: f.nameAr, titleEn: f.titleEn, titleAr: f.titleAr, org: f.org, email: f.email, phone: f.phone, cityEn: f.cityEn, cityAr: p.cityAr },
      social: { x: f.socialX.replace(/^@/, ''), instagram: f.socialInstagram.replace(/^@/, ''), linkedin: f.socialLinkedin.replace(/^@/, '') },
      seo: { titleSuffixEn: f.titleSuffixEn, titleSuffixAr: f.titleSuffixAr, descriptionEn: f.descriptionEn, descriptionAr: f.descriptionAr,
        siteNameEn: f.siteNameEn, siteNameAr: f.siteNameAr, keywordsEn: f.keywordsEn, keywordsAr: f.keywordsAr,
        ogImageEn: f.ogImageEn, ogImageAr: f.ogImageAr, robotsDefault: f.robotsDefault, knowsAbout: f.knowsAbout,
        llmsEnabled: !!ev.target.llmsEnabled.checked, llmsFullEnabled: !!ev.target.llmsFullEnabled.checked,
        favicon: window.__seoFavicon || s.seo.favicon || '', logo: window.__seoLogo || s.seo.logo || '',
        pages: (() => { try { return JSON.parse(f.seoPages || '{}'); } catch { throw new Error('JSON تجاوزات الصفحات غير صالح'); } })() }
    };
    if (f.nowAr.trim() && f.nowEn.trim()) {
      data.nowLog = [{ id: 'now-' + Date.now(), textAr: f.nowAr.trim(), textEn: f.nowEn.trim(), at: new Date().toISOString() },
        ...(s.nowLog || [])].slice(0, 20);
    }
    try { await api('PUT', '/settings', data); toast('حُفظت الإعدادات'); viewSettings('general'); }
    catch (e) { showMsg($('#set-msg', body), e.message, false); }
  };
}
/* ---------- settings: البريد (Orbit settings/email copy) ---------- */
const MAIL_EV = { 'email.sent': 'أُرسلت', 'email.delivered': 'وصلت', 'email.opened': 'فُتحت',
  'email.clicked': 'ضُغط رابطها', 'email.bounced': 'ارتدّت', 'email.complained': 'شكوى إزعاج',
  'email.failed': 'فشلت', 'email.delivery_delayed': 'تأخر التسليم', 'email.suppressed': 'محظورة',
  'email.received': 'رد وارد', 'test.sent': 'اختبار أُرسل', 'test.failed': 'اختبار فشل' };
async function settingsEmail(body) {
  const s = await api('GET', '/settings/mail');
  const secretField = (name, st, ph) => `<input name="${name}" type="password" dir="ltr" autocomplete="off"
    placeholder="${st.set ? esc(st.masked) + ' — اتركه فارغاً للإبقاء' : ph}">`;
  body.innerHTML = `
    <section class="card"><div class="row"><h2 style="flex:1">حالة الإرسال</h2>
      ${s.configured ? '<span class="tag ok">مفعّل</span>' : '<span class="tag warn">غير مفعّل</span>'}</div>
      <p class="small muted">${s.configured
        ? 'البريد يعمل عبر Resend: تنبيهات الطلبات ومراسلة أصحاب الطلبات من صفحاتهم.'
        : 'غير مفعّل: الإشعارات داخل اللوحة تعمل، ورسائل البريد لا تُرسل حتى تضيف مفتاح Resend والمرسل.'}
      ${s.transport === 'stub' ? ' <span class="tag info">وضع اختبار محلي (stub): لا بريد حقيقي يخرج</span>' : ''}</p></section>
    <form class="card" id="mail-form"><h2>مزوّد البريد: Resend</h2>
      <ol class="small" style="line-height:1.9">
        <li>أنشئ حساباً في Resend وأضف نطاق waleed.in وفعّل سجلات DNS التي يطلبها (SPF وDKIM).</li>
        <li>أنشئ مفتاح API بصلاحية الإرسال فقط والصقه هنا.</li>
        <li>احفظ، ثم اضغط «إرسال رسالة اختبار» لتصل إلى بريدك.</li></ol>
      <label class="f">مفتاح Resend API${secretField('apiKey', s.apiKey, 're_...')}
      <small>يُحفظ مشفّراً (AES-256-GCM) ولا يُعرض كاملاً أبداً.</small></label>
      <div class="form-2">
        <label class="f">المرسل<input name="from" value="${esc(s.from)}" dir="ltr" placeholder="Waleed Al Harbi <no-reply@waleed.in>">
        <small>من نطاق موثّق في Resend.</small></label>
        <label class="f">الرد إلى (اختياري)<input name="replyTo" value="${esc(s.replyTo)}" dir="ltr" placeholder="w@waleed.in"></label>
      </div>
      <p class="msg" id="mail-form-msg"></p>
      <div class="row"><button class="btn accent" type="submit">حفظ</button>
      <button class="btn" type="button" id="mail-test">إرسال رسالة اختبار</button>
      ${s.apiKey.set ? '<button class="btn danger" type="button" id="mail-clear">حذف المفتاح</button>' : ''}</div>
    </form>
    <form class="card" id="mail-cust-form">
      <div class="row"><h2 style="flex:1">مراسلة العملاء من صفحة الطلب</h2>
      ${s.inboundConfigured ? '<span class="tag ok">الردود تصل اللوحة</span>' : '<span class="tag warn">استقبال الردود غير مكتمل</span>'}</div>
      <ol class="small" style="line-height:1.9">
        <li>المرسل للعملاء: عنوان من نطاق موثّق في Resend يظهر لصاحب الطلب.</li>
        <li>في Resend ← Receiving: انسخ عنوان الاستقبال والصقه في «عنوان استقبال الردود».</li>
        <li>في Resend ← Webhooks: أضف Webhook على الرابط أدناه واختر All events، ثم انسخ Signing secret والصقه هنا.</li></ol>
      <div class="form-2">
        <label class="f">المرسل للعملاء<input name="customerFrom" value="${esc(s.customerFrom)}" dir="ltr" placeholder="Waleed Al Harbi <hello@waleed.in>">
        <small>إن تُرك فارغاً يُستخدم المرسل العام.</small></label>
        <label class="f">عنوان استقبال الردود (Reply-To)<input name="inboundAddress" value="${esc(s.inboundAddress)}" dir="ltr" placeholder="requests@...resend.app"></label>
      </div>
      <label class="f">رابط Webhook (انسخه إلى Resend)
        <span class="row"><input id="webhook-url" value="${esc(s.webhookUrl)}" dir="ltr" readonly style="flex:1">
        <button class="btn sm" type="button" id="webhook-copy">نسخ</button></span></label>
      <label class="f">Signing secret للـ Webhook${secretField('webhookSecret', s.webhookSecret, 'whsec_...')}
      <small>يُحفظ مشفّراً، ويُرفض أي حدث غير موقّع.</small></label>
      <p class="msg" id="mail-cust-msg"></p>
      <div class="row"><button class="btn accent" type="submit">حفظ</button>
      ${s.webhookSecret.set ? '<button class="btn danger" type="button" id="mail-clear-secret">حذف مفتاح التوقيع</button>' : ''}</div>
    </form>
    <form class="card" id="mail-notify-form"><h2>تنبيه الطلب الجديد بالبريد</h2>
      <p class="small muted">${s.configured
        ? 'عند وصول طلب جديد يصلك بريد فيه تفاصيل الطلب ورابطه، إضافة إلى إشعار داخل اللوحة.'
        : 'إرسال البريد غير مضبوط بعد: تنبيه الطلب الجديد يظهر داخل اللوحة فقط.'}</p>
      <label class="check"><input type="checkbox" name="notifyOnNewRequest" ${s.notifyOnNewRequest ? 'checked' : ''}>
      <span>إرسال بريد عند وصول طلب جديد</span></label>
      <label class="f">بريد التنبيه<input name="notifyEmail" value="${esc(s.notifyEmail)}" dir="ltr" placeholder="w@waleed.in"></label>
      <p class="msg" id="mail-notify-msg"></p>
      <button class="btn accent" type="submit">حفظ</button>
      <a class="btn" href="#/notifications">الإشعارات داخل اللوحة</a>
    </form>
    <section class="card"><div class="row"><h2 style="flex:1">آخر أحداث البريد من Resend</h2>
      ${s.events.length ? '<span class="tag ok">الـ Webhook يعمل</span>' : '<span class="tag warn">لم يصل أي حدث بعد</span>'}</div>
      ${s.events.length ? `<div class="table-wrap"><table><thead><tr><th>الحدث</th><th>إلى / من</th><th>الموضوع</th><th>الطلب</th><th>الوقت</th></tr></thead>
      <tbody>${s.events.map(e => `<tr><td>${esc(MAIL_EV[e.type] || e.type)}</td>
        <td class="small mono" dir="ltr">${esc(e.to || e.from || '—')}</td>
        <td class="small" dir="auto">${esc(e.subject || '—')}${e.error ? `<div class="msg err small">${esc(e.error)}</div>` : ''}</td>
        <td class="mono">${esc(e.requestRef || '—')}</td><td class="small mono">${fmtDate(e.at)}</td></tr>`).join('')}</tbody></table></div>`
      : '<p class="muted">بعد ضبط الـ Webhook أرسل رسالة اختبار، وستظهر أحداثها هنا.</p>'}
    </section>`;
  const save = async (formId, msgId) => {
    const form = $(formId, body);
    form.onsubmit = async ev => {
      ev.preventDefault();
      const f = Object.fromEntries(new FormData(ev.target).entries());
      if (formId === '#mail-notify-form') f.notifyOnNewRequest = !!ev.target.notifyOnNewRequest.checked;
      try { await api('PUT', '/settings/mail', f); toast('حُفظت إعدادات البريد'); settingsEmail(body); }
      catch (e) { showMsg($(msgId, body), e.message, false); }
    };
  };
  save('#mail-form', '#mail-form-msg'); save('#mail-cust-form', '#mail-cust-msg'); save('#mail-notify-form', '#mail-notify-msg');
  $('#mail-test', body).onclick = async ev => {
    ev.target.disabled = true;
    try { const r = await api('POST', '/settings/mail/test', {}); toast('أُرسلت رسالة اختبار إلى ' + r.to); settingsEmail(body); }
    catch (e) { showMsg($('#mail-form-msg', body), e.message, false); ev.target.disabled = false; }
  };
  const clearBtn = $('#mail-clear', body);
  if (clearBtn) clearBtn.onclick = async () => {
    if (!await confirmAction({ title: 'حذف مفتاح Resend؟', body: 'سيتوقف إرسال البريد من اللوحة حتى تضيف مفتاحاً جديداً.', confirmLabel: 'حذف المفتاح', danger: true })) return;
    await api('PUT', '/settings/mail', { clearKey: true }); toast('حُذف المفتاح'); settingsEmail(body);
  };
  const clearSec = $('#mail-clear-secret', body);
  if (clearSec) clearSec.onclick = async () => {
    if (!await confirmAction({ title: 'حذف مفتاح توقيع الـ Webhook؟', body: 'لن تُتحقق توقيعات الأحداث الواردة بعدها.', confirmLabel: 'حذف مفتاح التوقيع', danger: true })) return;
    await api('PUT', '/settings/mail', { clearWebhookSecret: true }); toast('حُذف مفتاح التوقيع'); settingsEmail(body);
  };
  $('#webhook-copy', body).onclick = async () => {
    try { await navigator.clipboard.writeText($('#webhook-url', body).value); toast('نُسخ رابط الـ Webhook'); }
    catch { toast($('#webhook-url', body).value); }
  };
}

function settingsMcp(body, s, sys) {
  const m = s.mcp || { publicEnabled: true, privateEnabled: true, disabledTools: [] };
  const toolRow = (t, scope) => `<label class="check tool-row">
    <input type="checkbox" name="tool" value="${esc(t.name)}" ${m.disabledTools.includes(t.name) ? '' : 'checked'}>
    <span><b class="mono" dir="ltr">${esc(t.name)}</b> <span class="tag">${scope}</span><br>
    <small class="muted">${esc(t.description)}</small></span></label>`;
  body.innerHTML = `
    <form id="mcp-form">
    <section class="card"><h2>نقاط الاتصال</h2>
      <dl class="kv">
        <dt>MCP العام</dt><dd class="mono" dir="ltr" style="text-align:end">${esc(sys.mcp.publicEndpoint)}</dd>
        <dt>MCP الخاص</dt><dd class="mono" dir="ltr" style="text-align:end">${esc(sys.mcp.privateEndpoint)}</dd>
        <dt>توكن الخاص</dt><dd>${sys.mcp.privateTokenConfigured
          ? '<span class="tag ok">مضبوط في بيئة الاستضافة</span>'
          : '<span class="tag warn">غير مضبوط — الخاص متوقف حتى يُضبط MCP_PRIVATE_TOKEN في البيئة</span>'}</dd>
      </dl>
      <p class="small muted">قيمة التوكن لا تظهر هنا أبداً ولا تُحفظ في اللوحة أو الكود؛ تُضبط في متغيرات بيئة الاستضافة فقط.</p>
      <label class="check"><input type="checkbox" name="publicEnabled" ${m.publicEnabled !== false ? 'checked' : ''}>
        <span>MCP العام مفعّل (وجه الوكلاء: قراءة وتقديم طلب بعد تأكيد الزائر)</span></label>
      <label class="check"><input type="checkbox" name="privateEnabled" ${m.privateEnabled !== false ? 'checked' : ''}>
        <span>MCP الخاص مفعّل (النشر والإدارة بتوكن)</span></label>
    </section>
    <section class="card"><h2>الأدوات</h2>
      <p class="small muted">إلغاء تحديد أداة يعطّلها فوراً: تختفي من قائمة الأدوات ويرفض الخادم نداءها.</p>
      <h3>عامة</h3>${sys.mcp.publicTools.map(t => toolRow(t, 'عام')).join('')}
      <h3>خاصة</h3>${sys.mcp.privateTools.map(t => toolRow(t, 'خاص')).join('')}
    </section>
    <p class="msg"></p>
    <button class="btn accent" type="submit">حفظ إعدادات MCP</button>
    </form>
    <section class="card"><h2>موصل المدونة</h2>
      <p class="small muted">هذه بطاقة موصل المدونة، ومكانها هنا في تبويب الموصلات لا في تبويب المدونة والسوشال. المدونة جزء من هذه المنصة، فلا مفتاح مدونة منفصل: وصول المساعد إلى المقالات يكون بمفتاح اتصال منصة بصلاحية «المحتوى والمدونة والسوشال» أو «كاملة» من بطاقة «مفاتيح اتصال المنصة» أدناه. مفتاح «قراءة فقط» لا يكتب في المدونة.</p>
      <dl class="kv">
        <dt>نقطة موصل المدونة</dt><dd class="mono" dir="ltr" style="text-align:end">${esc(sys.mcp.privateEndpoint)}</dd>
        <dt>مفاتيح مدونة فعّالة</dt><dd>${num(sys.mcpKeys ? sys.mcpKeys.blogActive || 0 : 0)}</dd>
        <dt>المنفّذ المثبّت</dt><dd>${esc(sys.executor || 'غير مثبّت')}</dd>
      </dl>
      <p class="small muted">مواعيد كتابة المقالات ومشاركتها في <a href="#/settings/publishing">إعدادات النشر</a>، والمقالات نفسها في <a href="#/blog">المدونة</a>.</p>
    </section>
    <div id="mcp-keys"></div>`;
  loadMcpKeys(body);
  $('#mcp-form', body).onsubmit = async ev => {
    ev.preventDefault();
    const f = new FormData(ev.target);
    const enabled = new Set(f.getAll('tool'));
    const all = [...sys.mcp.publicTools, ...sys.mcp.privateTools].map(t => t.name);
    try {
      await api('PUT', '/settings', { mcp: {
        publicEnabled: !!f.get('publicEnabled'), privateEnabled: !!f.get('privateEnabled'),
        disabledTools: all.filter(t => !enabled.has(t)) } });
      toast('حُفظت إعدادات MCP وطُبّقت فوراً');
    } catch (e) { showMsg($('.msg', body), e.message, false); }
  };
}
/* MCP connector keys (Orbit pattern): one key per assistant, preset +
   expiry + revocation, plaintext shown once, only its hash stored. */
const MCP_CLIENT_AR = { muse: 'Muse', claude: 'Claude', chatgpt: 'ChatGPT', custom: 'مساعد آخر' };
const MCP_PRESET_AR = { full: 'كاملة', content: 'المحتوى والمدونة والسوشال', read_only: 'قراءة فقط' };
const MCP_PRESET_DESC = { full: 'كل أدوات MCP الخاص: محتوى وطلبات وإعدادات الحالة.',
  content: 'المقالات والسوشال وقراءة الطلبات، بدون أدوات الإعدادات (سجل الآن وحالة التركيز).',
  read_only: 'يقرأ الطلبات فقط ولا يغيّر شيئاً.' };
async function loadMcpKeys(body) {
  const box = $('#mcp-keys', body); if (!box) return;
  const data = await api('GET', '/mcp-keys').catch(() => null);
  if (!data) { box.innerHTML = '<div class="empty">تعذر تحميل مفاتيح الربط.</div>'; return; }
  box.innerHTML = `
    <section class="card"><h2>مفاتيح اتصال المنصة</h2>
      <p class="small muted">هذه مفاتيح اتصال المساعد بالمنصة كلها، وليست مفاتيح مدونة منفصلة. صلاحية «المحتوى والمدونة والسوشال» أو «كاملة» هي التي تفتح موصل المدونة أعلاه.</p>
      <ol class="small" style="line-height:1.9">
        <li>سمِّ المساعد واختر نوعه وصلاحياته.</li>
        <li>انسخ المفتاح فور ظهوره، فلن يظهر مرة أخرى.</li>
        <li>الصقه في صفحة الربط الآمنة عند المساعد (Bearer)، ولا ترسله في محادثة.</li></ol>
      <p class="small muted">المنفّذ المثبّت للعمل المجدول: <b>${esc(data.executor || 'غير مثبّت')}</b> — يُضبط من <a href="#/settings/publishing">إعدادات النشر</a>، ويحدد من يستلم العمل المجدول فقط.</p>
      <form id="key-form">
        <div class="form-2">
          <label class="f">نوع المساعد<select name="client">${options(MCP_CLIENT_AR, 'muse')}</select></label>
          <label class="f">اسم الاتصال<input name="name" maxlength="80" placeholder="مثال: فارس، Claude وليد"></label>
        </div>
        <div class="form-2">
          <label class="f">الصلاحيات<select name="preset" id="key-preset">${options(MCP_PRESET_AR, 'content')}</select>
          <small id="key-preset-desc">${esc(MCP_PRESET_DESC.content)}</small></label>
          <label class="f">انتهاء المفتاح<select name="expiryDays">
            <option value="">بدون انتهاء</option><option value="30">30 يوماً</option>
            <option value="90">90 يوماً</option><option value="180">180 يوماً</option><option value="365">سنة</option></select></label>
        </div>
        <p class="msg" id="key-msg"></p>
        <button class="btn accent" type="submit">إنشاء الاتصال والمفتاح</button>
      </form>
    </section>
    <section class="card"><h2>مساعدوك المربوطون</h2>
      ${data.items.length ? `<div class="ct-list">${data.items.map(k => `<div class="ct-row">
        <div class="ct-row-m"><b>${esc(k.name)}</b>
          ${k.active ? (k.lastUsedAt ? '<span class="tag ok">مربوط</span>' : '<span class="tag info">لم يُستخدم بعد</span>')
            : `<span class="tag bad">${k.revokedAt ? 'ملغى' : 'منتهي'}</span>`}
          <div class="small muted">${esc(MCP_CLIENT_AR[k.client] || k.client)} · ${esc(MCP_PRESET_AR[k.preset] || k.preset)}
          · <span class="mono" dir="ltr">${esc(k.prefix)}…</span></div>
          <div class="small muted">${k.lastUsedAt ? 'آخر نشاط: ' + fmtDate(k.lastUsedAt) : 'لا نشاط مسجل بعد'}
          · أُنشئ ${fmtDate(k.createdAt)} · ${k.expiresAt ? 'ينتهي ' + fmtDate(k.expiresAt) : 'بدون انتهاء'}</div></div>
        ${k.active ? `<span class="row"><button class="btn sm" type="button" data-test-key="${k.id}">اختبار الاتصال</button>
        <button class="btn sm danger" type="button" data-revoke="${k.id}">إلغاء المفتاح</button></span>` : ''}
      </div>`).join('')}</div>` : '<p class="muted">لا مفاتيح بعد. أنشئ مفتاحاً لكل مساعد تربطه.</p>'}
    </section>`;
  $('#key-preset', box).onchange = ev => { $('#key-preset-desc', box).textContent = MCP_PRESET_DESC[ev.target.value] || ''; };
  $('#key-form', box).onsubmit = async ev => {
    ev.preventDefault();
    const f = Object.fromEntries(new FormData(ev.target).entries());
    try {
      const r = await api('POST', '/mcp-keys', { name: f.name, client: f.client,
        preset: f.preset, expiryDays: f.expiryDays ? Number(f.expiryDays) : null });
      const d = dialog(`<h2>مفتاح ${esc(r.item.name)} جاهز</h2>
        <p>انسخ الآن، فلن يظهر المفتاح مرة أخرى. عامله ككلمة مرور.</p>
        <label class="f">نقطة الاتصال<input value="${esc(r.endpoint)}" dir="ltr" readonly></label>
        <label class="f">المفتاح (Bearer)<input id="new-key" value="${esc(r.key)}" dir="ltr" readonly></label>
        <div class="row"><button class="btn accent" type="button" id="key-copy">نسخ المفتاح</button>
        <span class="spacer"></span><button class="btn" type="button" id="key-close">تم</button></div>`);
      $('#key-copy', d).onclick = async () => {
        try { await navigator.clipboard.writeText(r.key); toast('نُسخ المفتاح'); } catch { $('#new-key', d).select(); }
      };
      $('#key-close', d).onclick = () => d.close();
      loadMcpKeys(body);
    } catch (e) { showMsg($('#key-msg', box), e.message, false); }
  };
  $$('[data-test-key]', box).forEach(b => b.onclick = async () => {
    const pasted = prompt('الصق المفتاح أو رابط الموصل الكامل لاختبار اتصال حقيقي بنقطة المدونة/MCP. لن يُحفظ ولن يُسجل.');
    if (!pasted) return;
    b.disabled = true; b.textContent = 'جارٍ الاختبار…';
    try {
      const r = await api('POST', `/mcp-keys/${b.dataset.testKey}/test`, { key: pasted });
      alert(r.ok ? r.message : ('فشل الاختبار: ' + (r.error || 'سبب غير معروف')));
      if (r.ok) loadMcpKeys(body);
    } catch (e) { alert('فشل الاختبار: ' + e.message); }
    finally { b.disabled = false; b.textContent = 'اختبار الاتصال'; }
  });
  $$('[data-revoke]', box).forEach(b => b.onclick = async () => {
    if (!await confirmAction({ title: 'إلغاء مفتاح MCP هذا؟', body: 'أي ربط يستخدمه سيتوقف فوراً، ولا يمكن إعادة تفعيله.', confirmLabel: 'إلغاء المفتاح', danger: true })) return;
    await api('POST', `/mcp-keys/${b.dataset.revoke}/revoke`);
    toast('أُلغي المفتاح'); loadMcpKeys(body);
  });
}

function settingsAi(body, s, sys) {
  const a = s.ai || { provider: '', model: '', knowledge: '', guardrails: {} };
  const g = a.guardrails || {};
  body.innerHTML = `
    <form id="ai-form">
    <section class="card"><h2>قاعدة المعرفة المعتمدة</h2>
      <p class="small muted">ماذا يقول الوكيل عن وليد: الحقائق المعتمدة فقط. لا جهات عمل ولا مسميات وظيفية ولا وعود.</p>
      <label class="f">المعرفة (عربي/إنجليزي)<textarea name="knowledge" rows="8"
        placeholder="مثلاً: خبير بنية ثقة ومدفوعات ومنصات قطاعات منظمة من الرياض؛ يبني NX وOrbit وBusiness Hub وNX Trust.">${esc(a.knowledge || '')}</textarea></label>
    </section>
    <section class="card"><h2>المزوّد والنموذج</h2>
      <div class="form-2">
        <label class="f">المزوّد<input name="provider" value="${esc(a.provider || '')}" dir="ltr" placeholder="placeholder — يُربط لاحقاً"></label>
        <label class="f">النموذج<input name="model" value="${esc(a.model || '')}" dir="ltr" placeholder="gpt-5-mini"></label>
        <label class="f">عنوان الخدمة (اختياري)<input name="baseUrl" value="${esc(a.baseUrl || '')}" dir="ltr" placeholder="https://api.openai.com/v1"></label>
        <label class="f">حد التوكنز الشهري<input name="monthlyTokenCap" type="number" min="1000" value="${esc(a.monthlyTokenCap || 200000)}" dir="ltr"></label>
        <label class="f">أقصى طول للجواب (توكن)<input name="maxOutputTokens" type="number" min="100" max="1500" value="${esc(a.maxOutputTokens || 600)}" dir="ltr"></label>
        <label class="f">حد الأسئلة بالساعة لكل زائر<input name="ratePerHour" type="number" min="1" value="${esc(a.ratePerHour || 30)}" dir="ltr"></label>
      </div>
      <p class="small muted">عند بلوغ الحد الشهري يرجع الوكيل تلقائيًا لوضع المعاينة الموسوم، فلا تتجاوز التكلفة الحد أبدًا. الاستخدام هذا الشهر: ${esc((s.aiUsage && s.aiUsage.tokens) || 0)} توكن.</p>
      <p class="small muted">حالة المفتاح: ${sys.ai.apiKeyConfigured
        ? '<span class="tag ok">مضبوط في بيئة الاستضافة</span>'
        : '<span class="tag warn">غير مضبوط — الوكيل يعمل بالمعاينة الحتمية</span>'}
        المفاتيح في متغيرات البيئة فقط (AI_API_KEY)، لا في اللوحة ولا الكود.</p>
    </section>
    <section class="card"><h2>الضوابط</h2>
      <label class="check"><input type="checkbox" checked disabled>
        <span><b>لا التزامات أبداً</b> — لا راتب ولا سعر ولا قبول ولا توفر؛ يُحوَّل الزائر لنموذج التواصل. (قاعدة ثابتة لا تُطفأ)</span></label>
      <label class="check"><input type="checkbox" checked disabled>
        <span><b>بوابة الاعتماد</b> — المسودات تلقائية، والنشر والالتزام باعتماد وليد. (قاعدة ثابتة لا تُطفأ)</span></label>
      <label class="check"><input type="checkbox" name="handoffToContact" ${g.handoffToContact !== false ? 'checked' : ''}>
        <span>تحويل الأسئلة خارج المعرفة إلى نموذج التواصل بدل التخمين</span></label>
    </section>
    <p class="msg"></p>
    <button class="btn accent" type="submit">حفظ إعدادات الذكاء الاصطناعي</button>
    </form>`;
  $('#ai-form', body).onsubmit = async ev => {
    ev.preventDefault();
    const f = Object.fromEntries(new FormData(ev.target).entries());
    try {
      await api('PUT', '/settings', { ai: { provider: f.provider, model: f.model, baseUrl: f.baseUrl,
        monthlyTokenCap: Number(f.monthlyTokenCap) || 200000, maxOutputTokens: Number(f.maxOutputTokens) || 600,
        ratePerHour: Number(f.ratePerHour) || 30, knowledge: f.knowledge,
        guardrails: { handoffToContact: !!f.handoffToContact } } });
      toast('حُفظت إعدادات الذكاء الاصطناعي');
    } catch (e) { showMsg($('.msg', body), e.message, false); }
  };
}
function settingsPublishing(body, s) {
  const pub = s.publishing || { streams: {}, shareChannels: [], shareDelayHours: 0 };
  const stream = (key, label, hint) => {
    const st = (pub.streams || {})[key] || {};
    return `<section class="card"><h2>${label}</h2><p class="small muted">${hint}</p>
      <label class="check"><input type="checkbox" name="${key}-enabled" ${st.enabled !== false ? 'checked' : ''}>
        <span>مفعّل (ينتظر اعتمادك دائما)</span></label>
      <div class="form-2">
        <label class="f">الأيام<select name="${key}-days">
          <option value="sun-thu" ${st.days === 'sun-thu' ? 'selected' : ''}>الأحد إلى الخميس</option>
          <option value="fri-sat" ${st.days === 'fri-sat' ? 'selected' : ''}>الجمعة والسبت</option>
          <option value="daily" ${st.days === 'daily' ? 'selected' : ''}>كل يوم</option></select></label>
        <label class="f">وقت البدء (الرياض)<input name="${key}-time" type="time" value="${esc(st.time || '09:00')}"></label>
      </div></section>`;
  };
  body.innerHTML = `
    <form id="pub-form">
    ${stream('blog', 'كتابة المقالات', 'متى يبدأ تجهيز مقال اليوم من خطة تقويم المحتوى.')}
    ${stream('blog_social', 'نشر المقالات في السوشال', 'متى تُجهَّز منشورات مشاركة المقالات المنشورة.')}
    ${stream('social', 'محتوى السوشال ميديا', 'متى تُجهَّز منشورات اليوم من خطة مواضيع السوشال.')}
    <section class="card"><h2>المنفّذ المثبّت</h2>
      <label class="f">من ينفّذ العمل المجدول؟<input name="executor" value="${esc(pub.executor || '')}" placeholder="مثال: فارس">
      <small>يحدد من يستلم العمل المجدول فقط، ولا يمنح تحكماً بالمنصة. الخادم ينشر تلقائياً ما اعتمدته وجدولته (مقالات ببوابة، سوشال محاكاة معلّمة) كل دقيقة وعند الإقلاع.</small></label>
    </section>
    <section class="card"><h2>الاعتماد والفحص</h2>
      <label class="check"><input type="checkbox" checked disabled>
        <span><b>اعتماد وليد قبل أي نشر</b> — مقالاً كان أو منشوراً. (بوابة ثابتة كما في NX، لا تُطفأ)</span></label>
      <p class="small muted">بوابة SEO/AEO للمقالات وطابور اعتماد السوشال مفروضان في الخادم، لا في الواجهة فقط.</p>
    </section>
    <section class="card"><h2>قواعد التوزيع</h2>
      <div class="f"><span>قنوات مشاركة المقال</span><div class="row">
        ${['x', 'linkedin', 'instagram'].map(k => `<label class="check">
          <input type="checkbox" name="shareChannel" value="${k}" ${(pub.shareChannels || []).includes(k) ? 'checked' : ''}>
          <span>${CHANNELS[k]}</span></label>`).join('')}
      </div></div>
      <label class="f">تأخير المشاركة بعد نشر المقال (ساعات)
        <input name="shareDelayHours" type="number" min="0" max="168" value="${num(pub.shareDelayHours || 0)}"></label>
    </section>
    <p class="msg"></p>
    <button class="btn accent" type="submit">حفظ إعدادات النشر</button>
    </form>`;
  $('#pub-form', body).onsubmit = async ev => {
    ev.preventDefault();
    const f = new FormData(ev.target);
    const streams = {};
    for (const k of ['blog', 'blog_social', 'social'])
      streams[k] = { enabled: !!f.get(k + '-enabled'), days: f.get(k + '-days'), time: f.get(k + '-time') };
    try {
      await api('PUT', '/settings', { publishing: { streams, executor: f.get('executor'),
        shareChannels: f.getAll('shareChannel'), shareDelayHours: Number(f.get('shareDelayHours')) } });
      toast('حُفظت إعدادات النشر');
    } catch (e) { showMsg($('.msg', body), e.message, false); }
  };
}

async function refreshBadge() {
  try {
    const [r, soc, art, notif] = await Promise.all([
      api('GET', '/requests?status=new'), api('GET', '/social'), api('GET', '/articles'),
      api('GET', '/notifications').catch(() => ({ unread: 0 }))]);
    state.requestsNew = r.length;
    state.notificationsUnread = notif.unread || 0;
    state.reviewCount = soc.filter(p => p.status === 'review').length + art.filter(a => a.status === 'review').length;
  } catch { /* ignore */ }
}

async function route() {
  await refreshBadge();
  const hash = location.hash.replace(/^#\//, '').split('?')[0] || 'overview';
  const [page, arg] = hash.split('/');
  try {
    if (page === 'calendar') await viewCalendar();
    else if (page === 'blog') await viewBlog();
    else if (page === 'social') await viewSocial();
    else if (page === 'analytics') await viewAnalytics();
    else if (page === 'statistics') await viewStatistics();
    else if (page === 'notifications') await viewNotifications();
    else if (page === 'media') await viewMedia();
    else if (page === 'ai') await viewAi();
    else if (page === 'requests' && arg) await viewRequestDetail(arg);
    else if (page === 'requests') await viewRequests();
    else if (page === 'settings') await viewSettings(arg || 'general');
    else await viewOverview();
  } catch (e) {
    if (String(e.message).includes('تسجيل الدخول')) { location.href = '/admin/login'; return; }
    if ($('#view')) $('#view').innerHTML = `<div class="empty">تعذر التحميل: ${esc(e.message)}</div>`;
    else $('#app').innerHTML = `<div class="main"><div class="empty">تعذر التحميل: ${esc(e.message)}</div></div>`;
  }
}
window.addEventListener('hashchange', route);
route();
