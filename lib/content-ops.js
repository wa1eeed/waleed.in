'use strict';
/* NX content operations transferred to waleed.in (Waleed decision
   2026-12-31): versioned content instructions (guides) per stream with
   proposed-draft approval, a content run log for executor/manual runs,
   and auto-tracked share links. No audit log, no messaging centre and
   no per-door forms: Waleed rejected those for a personal site. */
const crypto = require('crypto');
const id = () => crypto.randomBytes(6).toString('hex');
const GUIDE_KEYS = ['blog', 'blog_social', 'social'];
const GUIDE_TITLES = { blog: 'كتابة المقالات', blog_social: 'نشر المقالات في السوشال', social: 'محتوى السوشال ميديا' };
const DEFAULT_GUIDES = {
  blog: 'اكتب بصوت وليد الحربي: عربي واضح وبشري، بلا صياغات مترجمة أو معلبة، وبلا شرطة طويلة. الموضوع من مجالات خبرته: الثقة والامتثال والتحقق KYC وKYB وKYA، المدفوعات والمصرفية المفتوحة، منصات القطاعات المنظمة، أتمتة العمليات بالذكاء الاصطناعي، والجاهزية لوكلاء العملاء. لا سيرة ذاتية ولا جهات عمل ولا مسميات وظيفية ولا باب خدمة ولا أسعار. التحقق KYC وKYB عبر القنوات الرسمية والمزودين المرخصين بحسب القطاع، وKYA طبقة التحقق من الوكيل ومالكه وصلاحيته. كل مقال يبدأ بإجابة مختصرة، وعنوان يطابق نية البحث، وأسئلة شائعة، ووصف SEO وAEO وGEO. المسودة تنتظر اعتماد وليد، ولا ينشر شيء دون اعتماده.',
  blog_social: 'من كل مقال منشور جهز نسخة لكل قناة بصوت بشري يناسبها، واربطها برابط مشاركة متتبع يولد تلقائيا. لا تنشر مباشرة: كل منشور ينتظر اعتماد وليد ثم يجدول. لا باب خدمة ولا أسعار ولا ادعاءات غير معتمدة.',
  social: 'منشورات قصيرة بصوت وليد: خبرة ومنصات حية وآراء واضحة، بلا تسويق صريح وبلا حصر في قطاع واحد. كل منشور مسودة تنتظر اعتماد وليد قبل الجدولة أو النشر، والنشر محاكاة معلمة حتى ربط المنصات.'
};
function defaultGuides() {
  const now = new Date().toISOString();
  return Object.fromEntries(GUIDE_KEYS.map(k => [k, {
    key: k, title: GUIDE_TITLES[k], draft: null,
    versions: [{ version: 1, body: DEFAULT_GUIDES[k], note: 'النسخة الأولى عند نقل التعليمات من NX', at: now }]
  }]));
}
function ensure(d) {
  d.settings = d.settings || {};
  if (!d.settings.contentGuides || typeof d.settings.contentGuides !== 'object')
    d.settings.contentGuides = defaultGuides();
  for (const k of GUIDE_KEYS) {
    const g = d.settings.contentGuides[k];
    if (!g || !Array.isArray(g.versions) || !g.versions.length)
      d.settings.contentGuides[k] = defaultGuides()[k];
    g.title = GUIDE_TITLES[k];
    if (!('draft' in g)) g.draft = null;
  }
  if (!Array.isArray(d.contentRuns)) d.contentRuns = [];
  if (!Array.isArray(d.shareLinks)) d.shareLinks = [];
  return d;
}
function publicGuide(g) {
  const cur = g.versions[g.versions.length - 1];
  return { key: g.key, title: g.title, version: cur.version, body: cur.body,
    note: cur.note || '', updatedAt: cur.at,
    draft: g.draft ? { body: g.draft.body, note: g.draft.note || '', at: g.draft.at,
      sha256: crypto.createHash('sha256').update(g.draft.body).digest('hex') } : null };
}
function logRun(d, { stream, status, origin = 'schedule', title = '', report = '', error = '' }) {
  ensure(d);
  const run = { id: id(), stream, status, origin, title: String(title).slice(0, 200),
    report: String(report).slice(0, 2000), error: String(error).slice(0, 1000),
    createdAt: new Date().toISOString() };
  d.contentRuns.unshift(run);
  if (d.contentRuns.length > 300) d.contentRuns = d.contentRuns.slice(0, 300);
  return run;
}
const slugify = s => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80) || 'page';
function campaignFor(path) {
  const m = String(path).match(/\/(?:en|ar)\/blog\/([a-z0-9-]+)\//);
  if (m) return 'article-' + m[1];
  const parts = String(path).split('/').filter(Boolean);
  return slugify(parts.slice(1).join('-') || 'home');
}
/* One tracked short link per (path, channel): repeated shares reuse it,
   clicks accumulate on it. Deterministic code, collision-extended. */
function trackedShare(d, { path, channel, siteUrl }) {
  ensure(d);
  const cleanPath = ('/' + String(path || '/en/').replace(/^\/+/, '')).replace(/^\/ar(?=\/|$)/, '/en');
  if (!/^\/en(\/|$)/.test(cleanPath)) throw new Error('bad path');
  const source = ['whatsapp', 'x', 'linkedin', 'copy', 'instagram'].includes(channel) ? channel : 'copy';
  const medium = source === 'copy' ? 'link' : 'social';
  const campaign = campaignFor(cleanPath);
  let link = d.shareLinks.find(l => l.path === cleanPath && l.source === source);
  if (!link) {
    let code = crypto.createHash('sha256').update(cleanPath + '|' + source).digest('base64url').slice(0, 7);
    while (d.shareLinks.some(l => l.code === code)) code += 'x';
    link = { id: code, code, path: cleanPath, source, medium, campaign,
      clicks: 0, createdAt: new Date().toISOString(), lastClickAt: null };
    d.shareLinks.unshift(link);
  }
  const dest = cleanPath + '?utm_source=' + source + '&utm_medium=' + medium + '&utm_campaign=' + campaign;
  return { link, shortUrl: siteUrl + '/s/' + link.code, dest };
}
module.exports = { GUIDE_KEYS, GUIDE_TITLES, defaultGuides, ensure, publicGuide, logRun, trackedShare, campaignFor };
