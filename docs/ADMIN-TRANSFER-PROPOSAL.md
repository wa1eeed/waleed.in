# NX Admin Hub → waleed.in: transfer decisions (2026-12-31)

Waleed decided each item on 2026-12-31. Implemented in the same batch:

- **تعليمات وسجل تشغيل المحتوى: YES, transferred.** Blog tabs
  المقالات / النشر في السوشال / التعليمات / السجل / الإعدادات and
  social tabs الجدول / التعليمات / السجل / الإعدادات, NX workflow:
  versioned instructions per stream (blog, blog_social, social),
  proposed edits wait for his decision with a diff, every save is a
  new version, any version restorable; run log records executor and
  manual runs (approved/scheduled/published/held at gate/returned/
  cancelled) with report and error.
- **روابط التتبع: no manual campaigns page.** Every share action
  (article and page share buttons: X, LinkedIn, WhatsApp, copy link)
  auto-generates a tracked short link `/s/<code>` carrying
  utm_source/medium/campaign; clicks, visits and attributed requests
  show in التحليلات and on the request source card. Article share
  posts queued for approval carry the tracked link per channel.
- **سجل التدقيق: NO.** Personal site, no employees.
- **مركز المراسلات: NO.** He will not commercially target people.
- **نماذج لكل باب: NO.** One unified contact form stays.

Original ranked proposal kept below for the record.

---

# NX Admin Hub → waleed.in: ranked transfer proposal (2026-12-31)

Proposals only. Nothing below is built until Waleed approves it.
Ranked by value to a personal expert site whose doors are senior
leadership mandates, strategic partnerships/collaboration, and
knowledge presence/training — not by how impressive the module is
in NX, where it serves a company selling services.

## Recommended, in order

### 1. روابط التتبع والحملات (tracking links)
- Why: every post on X/LinkedIn/Reddit and every shared link can
  carry a short tracked link, so analytics show which post brought
  a partnership or leadership request. UTM capture on requests
  already exists; this closes the loop from his side.
- Effort: small–medium (link CRUD + redirect + click counts,
  copied from NX `viewLinks`/`viewTracking`).
- Recommendation: **transfer first.** Directly serves visibility
  work already running.

### 2. سجل التدقيق (audit log)
- Why: one page listing who changed what and when across admin,
  MCP keys and the executor — the first place to look if a draft,
  setting or request looks wrong. Cheap insurance once agents
  write through MCP.
- Effort: small–medium (event table already partly exists as
  request timeline + mail events; generalise + page).
- Recommendation: **transfer second.**

### 3. مركز المراسلات (email centre, single-message part only)
- Why: NX `viewEmails` gives compose-to-anyone, delivery tracking
  per message, and suppression handling. On waleed.in the useful
  slice is: compose a new message not tied to a request, see every
  sent message with delivery state, unblock a suppressed address.
  Campaigns/broadcast do not fit a personal site.
- Effort: medium. Only pays off once Resend is configured.
- Recommendation: **transfer the single-message slice after
  Resend is live; skip campaigns.**

### 4. تعليمات وسجل تشغيل المحتوى (social/blog run instructions + log)
- Why: NX keeps executor instructions and a run log for scheduled
  content. Here the executor only publishes approved items, so
  today there is little to log. It becomes valuable when فارس
  starts drafting articles/posts on a schedule for approval.
- Effort: medium.
- Recommendation: **defer until scheduled drafting starts.**

### 5. النماذج (forms builder, light version)
- Why: a tailored intake per door (leadership mandate vs
  partnership vs training) asks better questions than one generic
  contact form and classifies requests on arrival.
- Effort: medium. Risk: longer forms reduce submissions.
- Recommendation: **optional; only if request quality becomes a
  problem.** A few door-specific fields on the existing form may
  cover it without a builder.

### 6. حالة المنصة (health page, small card version)
- Why: one glance at database, executor, mail, MCP and last
  deploy. The overview already shows connection status.
- Effort: small.
- Recommendation: **optional small card on overview, not a page.**

## Not recommended

| Module | Why not here |
| --- | --- |
| مركز التحقق والرصد (verification centre) | A product surface for NX Trust customers; on a personal site it would read as a service door, which Waleed removed deliberately. |
| المستخدمون والأدوار (users/roles) | One owner. MCP keys already give scoped agent access. Revisit only if a human assistant gets panel access. |
| العملاء / العملاء المحتملون CRM | Requests already are the inbox with thread, timeline, follow-up. A CRM duplicates it and frames people as sales leads. |
| التكاملات والبكسلات (integrations/pixels) | Ad pixels on a personal expert site cost privacy trust for data analytics already covers. |
| المالية، المسوقون/الإحالات، الأسعار والباقات، صفحات الهبوط، التخزين R2 | Company operations with no personal-site equivalent. |
| إسناد الطلب لفريق | Owner is Waleed; a team workflow would be theatre. |

## Decision needed from Waleed

Approve 1+2 now, 1 only, or none. 3 waits on Resend setup,
4 waits on scheduled drafting.
