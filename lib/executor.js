'use strict';
/* Scheduled executor: publishes what Waleed already approved and
   scheduled. It never approves anything itself — articles must be in
   `scheduled` (approval gate already passed) and the publish gate is
   rechecked at due time; social posts must be `scheduled` and become
   `published_simulated` (labelled, no platform is contacted) until
   real channel linking exists. No external calls.
   runDue(db, {now, publishGate}) is pure over the passed state so it
   is directly testable; the server calls it on boot and every 60s. */
const { notify } = require('./notifications');
const { logRun } = require('./content-ops');

function runDue(d, { now = new Date(), publishGate = () => [] } = {}) {
  const summary = { articlesPublished: 0, articlesHeld: 0, socialPublished: 0, calendarSynced: 0 };
  const due = iso => iso && new Date(iso) <= now;

  for (const a of d.articles || []) {
    if (a.status !== 'scheduled' || !due(a.scheduledAt)) continue;
    const errors = publishGate({ ...a, status: 'published' });
    if (errors.length) {
      a.status = 'review';
      a.reviewNote = 'أوقف المنفّذ النشر المجدول: ' + errors.join(' ');
      summary.articlesHeld++;
      logRun(d, { stream: 'blog', status: 'held', title: a.title, error: errors.join(' '),
        report: 'أوقف المنفذ النشر المجدول عند بوابة النشر، وعاد المقال لانتظار الاعتماد.' });
      notify(d, { type: 'content.problem', title: 'مقال مجدول لم يُنشر',
        body: `${a.title} — ${errors.join(' ')}`, href: '#/blog' });
      continue;
    }
    a.status = 'published';
    a.publishedAt = now.toISOString();
    summary.articlesPublished++;
    logRun(d, { stream: 'blog', status: 'published', title: a.title,
      report: 'نشر المنفذ المقال المجدول بعد إعادة فحص بوابة النشر.' });
    notify(d, { type: 'content.published', title: 'نُشر مقال مجدول',
      body: a.title, href: '#/blog' });
    for (const c of d.calendar || []) {
      if (c.articleSlug === a.slug && ['scheduled', 'review'].includes(c.status)) {
        c.status = 'published'; summary.calendarSynced++;
      }
    }
  }

  for (const p of d.social || []) {
    if (p.status !== 'scheduled' || !due(p.scheduledAt)) continue;
    p.status = 'published_simulated';
    p.simulated = true;
    p.publishedAt = now.toISOString();
    summary.socialPublished++;
    logRun(d, { stream: p.origin === 'article-share' ? 'blog_social' : 'social', status: 'published',
      title: String(p.text || '').slice(0, 120),
      report: 'نشر المنفذ المنشور المجدول (محاكاة معلمة حتى ربط المنصات).' });
    notify(d, { type: 'content.published', title: 'نُشر منشور مجدول (محاكاة معلّمة)',
      body: String(p.text || '').slice(0, 120), href: '#/social' });
    for (const c of d.calendar || []) {
      if (c.channel === p.channel && c.articleSlug && c.articleSlug === p.articleSlug &&
          ['scheduled', 'review'].includes(c.status)) {
        c.status = 'published'; summary.calendarSynced++;
      }
    }
  }

  /* Standalone calendar topics marked scheduled sync to published at
     their time; idea/drafting/review topics are never auto-advanced. */
  for (const c of d.calendar || []) {
    if (c.status === 'scheduled' && due(c.date)) {
      c.status = 'published'; summary.calendarSynced++;
    }
  }
  return summary;
}
module.exports = { runDue };
