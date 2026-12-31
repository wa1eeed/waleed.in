# Admin panel — NX Admin Hub copy

The panel at `/admin/` is a copy of the NX Admin Hub, authorised by
Waleed on 2026-12-29 («انسخ صفحات NX Admin Hub بالضبط»), the same way
Orbit was copied: same grouped sidebar, page order, tabs, button
placement and workflow; data adapted only where a personal site differs
from NX (no CRM, finance, affiliates, landing pages or team roles).
Colours are the waleed.in G2 identity — Riyadh Midnight `#0A0F1E`,
Porcelain `#F6F4EF`, deep luxury emerald `#064E3B` (light `#34D399`
on dark; gold/champagne retired 2026-12-30). Arabic UI, login-gated
(HMAC-signed HttpOnly cookie; credentials from environment variables).
Every module is backed by `/api/admin/*` — see `docs/API.md` and
`docs/DATA-MODEL.md`.

Login username and password come only from Coolify environment
variables (`ADMIN_USERNAME`, `ADMIN_PASSWORD`); changing either
there and redeploying changes the login. The login form shows
Waleed's circular photo as supplied and carries no credential hint.

Source of the copy: the local NX checkout
`~/workspace/projects/nx-website/backend/src/admin/public/admin.js`
(NAV, SETTINGS, `viewCalendar`, `viewContentBlog`, `viewContentSocial`,
`viewAnalytics`, `viewRequests`, `viewAi`, `ctTabs`, `ctStream`).
No NX secrets, client data or live CRM data were copied; nothing was
written to live NX.

## Sidebar behaviour (NX pattern, 2026-12-31)

The shell DOM is built once; clicking a section updates only the
page head and content area. The whole sidebar scrolls naturally
as one column (brand, nav and foot together, nothing pinned),
and navigation never resets or moves its scroll position; the
content area scrolls independently (reset to top only when the
section changes). At 860px and below the sidebar becomes an
NX-style drawer over a scrim, opened from a sticky topbar menu
button, closing on selection, scrim tap or Escape.

Logout and every destructive or state-changing action (delete
request/article/calendar topic/media, cancel social post, revoke
MCP key, delete Resend/webhook keys, reject/restore guide
versions, restore request, clear follow-up, approve article or
guide text) first opens an NX-style confirmation popup
(`confirmAction` in `public/js/admin.js`): clear Arabic title and
consequence, إلغاء / confirm buttons, Escape and backdrop cancel,
focus starts on إلغاء and returns to the opening button. No
native browser `confirm()` remains. Guard tests cover
shell-once rendering, natural sidebar scroll, the drawer, the
foot-note contrast and the confirmation popup.

## Page inventory (NX → waleed.in)

| NX hub page | waleed.in page | Route | Notes |
| --- | --- | --- | --- |
| نظرة عامة | نظرة عامة | `#/overview` | KPI cards, review queue, connection status, latest requests |
| تقويم المحتوى | تقويم المحتوى | `#/calendar` | week (default, as NX) / month, channel filter, add-menu, drag-to-move, مواضيع بلا موعد |
| المدونة (المقالات / النشر في السوشال / الإعدادات) | المدونة, same tabs | `#/blog?tab=` | review cards اعتماد/إعادة بملاحظة, الخطة والمجدول, المنشور; share tab queues approval posts; settings tab = stream schedule + link to الربط |
| السوشال ميديا (الجدول / الإعدادات) | السوشال ميديا, same tabs | `#/social?tab=` | خطة مواضيع السوشال, القادم/آخر 14 يوماً, channel filter, day groups, post dialog with gate actions |
| مكتبة الوسائط | مكتبة الصور والمقاطع | `#/media` | built-in site images + uploads (image only, ≤3 MB), copy URL, delete uploads |
| الطلبات | الطلبات والاستفسارات | `#/requests` | status chips with counts, stale alert, intent filter, search, detail with notes/archive/mailto |
| التحليلات | التحليلات | `#/analytics` | ONE unified page, exact NX copy (owner 2026-12-31): six tabs نظرة شاملة/الصفحات/المصادر والحملات/الزيارات لحظة بلحظة/الجمهور والأجهزة/القمع والتحويل, period presets + date range + previous-period comparison, drill-down filters, KPI trend cards, trend chart, channels, visitor journey dialog, heatmap, CSV. Former الإحصائيات content (requests/content by status) lives in القمع والتحويل; `#/statistics` redirects to `#/analytics`. Real tracked data only, no demo figures |
| الذكاء الاصطناعي والربط | الذكاء الاصطناعي والربط | `#/ai` | connection status cards: يعمل / يحتاج انتباهك / لم يُربط بعد |
| الإعدادات (side menu) | الإعدادات, same side-menu pattern | `#/settings/{general,mcp,ai,publishing}` | see below |
| العملاء/المالية/شركاء التسويق/صفحات الهبوط/المستخدمون | — not copied | — | company operations with no personal-site equivalent; deliberately excluded |

Sidebar groups follow NX order: المحتوى → الطلبات → التسويق → النظام.

## Workflows (gates enforced in server code, not only UI)

- **Calendar**: `idea → drafting → review → scheduled → published`;
  add-menu (موضوع مقال / مقال أكتبه بنفسي / موضوع سوشال في الخطة /
  منشور الآن), per-day `+`, drag a card to another day (same hour,
  past days refused), topics without a date collect in مواضيع بلا موعد.
- **Blog**: draft → review → اعتماد (publishes now, or schedules when a
  future time is set) or إعادة بملاحظة (back to draft with the note).
  Publish gate: SEO title, SEO description, answer-first summary, ≥2
  FAQs, substantive body; editor shows a live readiness checklist
  (الجاهزية %). Published articles render under `/{en,ar}/blog/{slug}/`.
  النشر في السوشال queues share posts into the approval queue — never
  direct publishing.
- **Social**: composer with X/LinkedIn/Instagram variants;
  `review → approved → scheduled → published_simulated`, return with
  note from review/approved/scheduled. Simulated publish is labelled;
  platform linking is a later approved phase and the gate stays.
- **Analytics**: real measurement recorded server-side on public page
  views — path, language, referrer host, timestamp only (no IP, no
  user agent, capped at 5,000 events). Cards, 14-day chart, top pages
  and sources are real; the seeded visits/visitors/session figures
  remain in a clearly flagged demo block (exact numbers asserted in
  browser checks) until launch measurement replaces them.
- **Statistics**: real counts from the store — requests by
  intent/status, articles/social/calendar by status, published count,
  real 30-day page views; demo content-performance table flagged.
- **Requests**: classified by door intent (venture, market-entry,
  transform, collaboration, media); `new → reviewing → replied →
  closed / archived`, internal notes, new-request badge.

## Settings hub (one place, side menu — as NX)

- **عام والملف**: focus status (changes the public hero line
  immediately), profile fields feeding QR card/vCard/schema, now-log,
  social handles, SEO defaults.
- **إعدادات MCP والربط** (the connectors tab): public/private endpoints,
  token status as a boolean only (the value never leaves the
  environment), enable/disable per surface and per tool — enforced in
  `lib/mcp.js` (disabled tools disappear from `tools/list` and calls are
  refused; a disabled surface returns 503). This tab also holds the
  «موصل المدونة» (blog connector) card and the «مفاتيح اتصال المنصة»
  (platform connection keys) card, mirroring the NX hub so platform
  keys are never confused with blog access: the blog is part of this
  platform, so assistant access to articles is a platform key with the
  content or full preset (`read_only` cannot write). Blog/social
  settings tabs keep scheduling only and link here.
- **إعدادات الذكاء الاصطناعي**: approved knowledge text, provider/model
  placeholders (keys only via `AI_API_KEY` env, status boolean),
  guardrails — no commitments and the approval gate are fixed rules the
  server refuses to switch off; handoff-to-contact toggle.
- **النشر والسوشال والمدونة**: per-stream automation (blog /
  blog_social / social: enabled, days, Riyadh start time), approval
  gate fixed on, distribution rules (share channels, share delay).

Settings persist in the embedded SQLite database (`DATA_DIR/waleed.db` via
`lib/store.js`); partial saves per tab change only their section.
Mail secrets are the one exception: accepted once, stored
AES-256-GCM-encrypted, shown masked only (see parity batch below).
Other secrets (MCP token, AI key) stay env-only.

## Honest stubs

Social platform linking (publish = labelled simulation), AI provider
(agent = deterministic preview until a key is set in env), demo
visits/session figures in التحليلات (flagged). The scheduled executor
now runs (boot + 60s) for already-approved scheduled items.

## Parity batch — Orbit/NX gaps closed (2026-12-30)

Copied from Orbit's admin (`settings/email` Resend page, MCP
connector keys, notifications bell, analytics visitor journey,
settings-overview status cards), adapted to waleed.in identity/data
only. Page-by-page inventory:

| Page | Now includes | Not copied / why |
| --- | --- | --- |
| نظرة عامة | mail status row, bell with unread badge in every page head | — |
| الإشعارات `#/notifications` | bell + page; created on new request, inbound reply, article/social review, scheduled published/held, mail failure; mark read / read-all | Orbit notification *rules* (roles/channels per event): single-owner site, one rule set would be theatre |
| تقويم المحتوى | executor syncs scheduled calendar items to published at due time | — |
| المدونة / السوشال | review transitions notify; scheduled items publish via executor (social = labelled simulation) | real platform publishing: channels not linked yet, gate + simulation stay honest |
| الطلبات والاستفسارات | email thread in request detail: compose via Resend from customer sender, delivery state per message, inbound replies appended by webhook | CRM lead/customer merge (NX/Orbit company flow): requests stay single records |
| التحليلات | range chips 7/14/30, visitor-journey card (labelled approximation: same-day consecutive events, no visitor identity stored), UTM attribution table; demo block still flagged, never mixed | unique-visitor/session measurement: would need visitor identity/cookies, deliberately not collected |
| الإحصائيات | same range-aware real counts | — |
| الذكاء الاصطناعي والربط | mail card, MCP keys card (active/used, executor pin) | — |
| الإعدادات ← عام | Orbit status cards (email/MCP/AI/publishing ready-or-needs-setup, linking sections) | — |
| الإعدادات ← البريد `#/settings/email` | Orbit steps, Resend key (AES-256-GCM at rest, masked only), from/reply-to, customer-messaging card (customer sender, inbound address, webhook URL copy, signing secret), new-request notify toggle + address, last mail events, test send, delete key/secret | — |
| الإعدادات ← MCP | connector keys: create (name, client muse/claude/chatgpt/custom, preset full/content/read_only, expiry), shown once, hashed at rest, revoke, last-used; executor pin shown | Orbit landing/finance scopes: no such tools here |
| الإعدادات ← النشر | executor pin field (`publishing.executor`) + how the scheduled executor behaves | — |

Scheduled executor: server runs due items on boot and every 60s
(`lib/executor.js` `runDue(db)`): due scheduled articles publish
after a publish-gate recheck (failure returns the article to review
with a notification), due scheduled social becomes
`published_simulated` (labelled), calendar statuses sync. It never
approves anything itself and makes no external calls.

Mail secrets: Resend API key and webhook signing secret are
encrypted with AES-256-GCM keyed (scrypt) from `SESSION_SECRET`
(Coolify env only; documented dev-only fallback in `lib/mail.js`,
unreachable in production because the server refuses to boot
without `SESSION_SECRET`). Changing `SESSION_SECRET` means
re-entering both secrets. `MAIL_TRANSPORT=stub` sends locally with
stub provider ids (tests/preview); owner notification email never
fires under stub/test.

Identity: deep luxury emerald `#064E3B` accent sitewide (admin
included), porcelain + midnight kept; see `docs/DESIGN-MOTION.md`.
Public nav brand link reads «الرئيسية» / "Home".


## Blog connector test (2026-12-30)

The connectors tab («موصل المدونة» card + «مفاتيح اتصال المنصة») has a
per-key «اختبار الاتصال» button. It is a real test: paste the key or
the full connector URL, and the server calls `/mcp/private`
`tools/list` over HTTPS with an explicit `waleed-in/2.0` User-Agent
(a default library UA can be Cloudflare-blocked with 403/1010 that
looks like a rejected key). The result names the failure stage —
edge block, 401 key rejection, 503 disabled, network — and whether
the key opens blog tools. Pasted values are never stored or logged;
a full connector URL is normalised to the key. `/health` reports
connector counts only, never secrets.

2026-12-31: blog/calendar categories include `agent-ready` (اقتصاد الوكلاء والجاهزية لهم); request intents include `leadership` (مهام قيادية عليا) with formal Arabic labels for every door. Migration adds KYA demo drafts once, as drafts only.

## Parity audit — 2026-12-31 (exact layout and workflow)

Audited page by page against the NX Admin Hub checkout
(`viewRequest`, `viewContentSocial`, `ctPostDialog`, `ctSocialPlan`,
NAV/SETTINGS) and Orbit copies. Fixed in this batch:

| Page | Gap found | Now |
| --- | --- | --- |
| تفاصيل الطلب | flat two-card layout; no hero, timeline, unread state, follow-up, source/campaign, same-person requests, delete/restore | NX hero + main/side layout, conversation bubbles with delivery status, سجل الطلب timeline recorded server-side, status with reason, internal note, follow-up card, UTM/referrer captured at submit, other requests by email/phone, soft delete + المحذوفات + restore, unread-reply alert cleared on open |
| السوشال ميديا | plan rows edit-only; dialog editable in every state; no cancel | plan edit + delete; dialog read-only outside editable states; إلغاء المنشور with confirm, server-enforced; cancelled leaves the schedule; published/cancelled refuse edits |
| بقية الصفحات | overview, calendar, blog, media, analytics (unified), notifications, AI/connections, settings re-checked | no workflow gaps within personal-site scope |

Deliberately off (no personal-site equivalent, never theatre):
الأوامر, صفحات الموقع/الهبوط وواجهتها, إدارة العملاء المحتملين,
المراسلات كصندوق مستقل, العملاء, النماذج, روابط التتبع, الحملات,
أداء صفحات الهبوط, مركز التحقق والرصد, المسوقون/الإحالات/برنامج
العمولة, المالية كلها, حالة المنصة, سجل التدقيق, المستخدمون
والأدوار, الأسعار والباقات, التخزين R2, التكاملات والبكسلات,
إعدادات استقبال العملاء المحتملين والتسعير والمالية والتتبع
والفريق والأمان, تعليمات وسجل تشغيل السوشال والمدونة (لا توليد
محتوى هنا؛ المنفذ ينشر المعتمد المجدول فقط), إسناد الطلب لفريق,
تتبع الزيارات وإحالة المسوقين على الطلب. المسؤول على الطلب هو
وليد ثابتا، والمراسلات داخل صفحة الطلب كما في NX.

## Request reply fix — 2026-12-31

Diagnosis: the compose box only rendered when Resend was configured
(`canEmail`), and Resend is not configured on waleed.in yet, so the
request page showed no way to reply — unlike NX, where mail is
configured and the box appears. Fix, NX workflow preserved: the
compose box (to-line, optional subject, body) always renders when
the requester left an email. When Resend is configured, send works
as NX (thread, delivery status, sent record, status new→replied).
When it is not, the page states the one missing step (key and/or
sender) with a link to الإعدادات ← البريد, and offers الرد من بريدي
الآن — a mailto opening his mail app prefilled with subject (ref
included) and typed body — plus تسجيل الرد في المراسلات, which logs
the reply in the thread honestly as `manual` (من بريد وليد), never
as panel-sent. The email action refuses with 409 + setup guidance
and records nothing when unconfigured, so no fake failed-send
records. Ranked proposal for further NX modules:
docs/ADMIN-TRANSFER-PROPOSAL.md (proposals only, unbuilt).

## Content instructions, run log, tracked share (2026-12-31)

- Blog tabs: المقالات / النشر في السوشال / التعليمات / السجل /
  الإعدادات. Social tabs: الجدول / التعليمات / السجل / الإعدادات.
  NX `ctGuides`/`ctRuns` workflow: versioned instructions per stream,
  proposed edit decided with line diff, restore, run log with
  stream/origin/status/report/error.
- No audit log, no messaging centre, no per-door forms, no manual
  campaigns page (Waleed decisions, docs/ADMIN-TRANSFER-PROPOSAL.md).
- Share buttons auto-generate `/s/<code>` tracked links; التحليلات
  lists them with clicks and attributed requests.
