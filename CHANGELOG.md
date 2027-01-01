# Changelog

## Agent renamed to FAQ — 2027-01-01

- Waleed: the page is not actually an agent, so it must not look like
  one. Nav/footer/home teaser/page title are now FAQ /
  «الأسئلة الشائعة», at `/en/faq/`; `/en/agent/`, `/ar/agent/` and
  `/agent/` 301-redirect there. Presentation and interaction are kept
  similar, with honesty rewording only: no “Ask Waleed's agent”, no
  chat persona/avatar/name, answers labelled as drawn from published
  site information, final decisions Waleed's. The question finder now
  posts to `/api/faq` (legacy `/api/agent` alias kept), and the FAQ
  list with FAQPage schema is on the page.
- Home teaser terminal now shows example questions and answers, with
  no MCP/agent-connect claim shown to humans. Sitemap, llms/llms-full,
  resume.json, humans/robots notes, metadata and public MCP
  descriptor updated in the same batch; private MCP tools unchanged.
  Guard tests reject the old persona wording and `/en/agent/` links
  on public surfaces. Asset version faq1.

## English-only public site — 2027-01-01

- Waleed approved English only. Root and every `/ar/*` public URL
  301-redirect to the equivalent `/en/*` URL preserving the query.
- Removed the language toggle, hreflang alternates and Arabic public
  surfaces. Sitemap, llms/llms-full, resume.json, humans.txt,
  metadata/schema and share image are English only (`og-en-v3.jpg`).
- Public agent, fit evaluator and public MCP answer/return English
  only; published Arabic articles are no longer exposed publicly.
- Arabic admin panel/workflow and all stored data, including Arabic
  blog drafts, are preserved unchanged. Guard tests reject Arabic
  script, `/ar/` links and hreflang on public/machine surfaces.

## Home type scale and plain headings — 2027-01-01

- Waleed: the section below the hero was far too large. Audited every
  home section against the NX type scale (12-56): statement text
  64px -> clamp(24px,3vw,36px) (22-28 mobile), section titles
  68px -> <=46 desktop / <=36 mobile, capability-groups title
  58px -> <=42, project card titles 66px -> <=44, footer title
  112px -> <=56, tile/audience/proof/path/empty-state titles
  reduced to hierarchy. Body copy unchanged at 15.5-17.5px.
- Plain human headings: «أربع مجموعات، وصورة واحدة» ->
  «مجالات خبرتي في أربع مجموعات» (My expertise, in four groups);
  «ثلاثة زوار، وثلاثة أبواب» -> «ثلاث طرق للتعاون معي»
  (Three ways to work with me); capabilities title -> «أربع
  مجموعات رئيسية» (Four main groups). Guard tests reject the old
  phrases. llms/metadata checked: headings are visible copy only,
  no claim change, llms stays consistent. Asset version type1.

## Hero and statement section restored — 2027-01-01

- Waleed rejected the v6 hero redesign (framed globe pane, name rule,
  side-ruled subline) and its effect on the section below. Restored
  the pre-v6 hero and statement-section design exactly: free globe,
  original spacing, buttons and scroll cue.
- Kept only the three approved fixes: non-repeating subline, balanced
  bio wrap (44em, text-wrap balance), headline period attached.
- Guard test rejects the v6 pane CSS returning. Docs/llms/SEO checked:
  copy unchanged from the repetition fix, so llms stays consistent.

## Hero repetition fix and full redesign — 2027-01-01

- Kept Waleed's approved bio below his name and rewrote the subline
  under the headline so it no longer repeats leadership, sectors or
  agent readiness: Arabic «من الفكرة الأولى إلى التشغيل اليومي: أتمتة
  وربط وامتثال، بمسؤولية واضحة وسجل يوثق كل خطوة.» with a natural
  English equivalent. Guard tests reject the old duplicated subline
  in the hero.
- Full hero redesign: editorial reading column with emerald rule by
  the name, balanced bio wrap, headline period attached inside the
  accent phrase, method subline with emerald side rule, larger CTAs,
  and the globe contained in its own formal framed pane opposite the
  text (faint corner motif on mobile), never colliding with copy or
  buttons; scroll cue aligned to the reading edge, clear of CTAs.
- Docs and SEO/AEO/GEO notes updated in the same batch; llms files
  carry the approved bio only and were checked consistent.

## Approved share image v3 — 2027-01-01

- Waleed approved share-image v3 after preview: formal creative black
  background, his circular photo complete in its original frame, no
  dots/circles/orbits behind the photo, photo inset from card margins.
- Published under versioned filenames `og-ar-v3.jpg` / `og-en-v3.jpg`
  (1200x630, with `.b64` repo copies) so social caches fetch the new
  card. OG and Twitter metadata on every page use the language v3
  image by default; persisted old defaults (`og.png`, `og-ar.jpg`,
  `og-en.jpg`) migrate on boot. Article schema image follows v3.
- Docs and SEO/AEO/GEO notes updated in the same batch; llms files
  carry no share-image filename, checked unchanged.

## Hero bio and balance — 2027-01-01

- Waleed approved the third short bio, placed below his name as the
  hero subtitle: «أقود منتجات وأنظمة تشغيل في قطاعات منظمة، وأهتم
  باقتصاد الوكلاء وجاهزية المنشآت له.» English equivalent in the
  same source (`profile.heroBio`), also carried in llms/llms-full.
- Removed the small city/co-founder eyebrow above the name.
- Rebalanced the hero against Waleed's screenshot (empty, oversized):
  headline 84→68px EN / 72→60px AR max, tighter spacing, globe
  brought in, buttons visible in the first screen desktop/mobile; hero meta/CTA no longer start hidden in the intro timeline (they could stay invisible).
  Metadata/SEO/AEO/GEO checked; home description unchanged as it
  already carries the fuller profile. Guard tests cover bio order
  and absence of the eyebrow.

## Approved partnership wording + CTA — 2027-01-01

- Waleed approved the third partnership wording: Arabic title
  «شراكة في بناء عمل» and description «أدخل الشراكات من جهة المنتج
  والتشغيل وتطوير الأعمال: منصات وأتمتة وربط وامتثال وشراكات مع
  جهات حكومية وشركات. والطرف الآخر يأتي بالسوق أو الترخيص أو
  العملاء.» English: "Partnership in building a business" with the
  natural equivalent description.
- Partnership button renamed «لنتواصل» / "Let's talk".
- Applied from the door content source across home, collaboration,
  FAQ, agent (including fallback), MCP partnership paths,
  llms/llms-full, resume.json and collaboration metadata.
  Persisted settings/demo seeds migrate exact legacy strings.
  Guard tests cover the new wording and absence of the rejected
  title, description and button. Docs and SEO/AEO/GEO notes updated
  in the same batch.

## Unified analytics page (NX copy) — 2026-12-31

- Owner direction: statistics + analytics are ONE page, exact copy
  of NX Admin Hub التحليلات as installed in Orbit. Same six tabs
  (نظرة شاملة، الصفحات، المصادر والحملات، الزيارات لحظة بلحظة،
  الجمهور والأجهزة، القمع والتحويل), same toolbar (today/7/30/90/365
  presets, date range, previous-period comparison, channel/kind/
  device/language selects), drill-down filter chips, KPI cards with
  trend pills, daily trend chart with metric switch and dashed
  previous period, channels, top pages/sources, live visits with
  رحلة الزائر dialog, audience bars + Riyadh heatmap, funnel and
  breakdown by page/source/device/day, CSV export.
- Former الإحصائيات page and nav item removed; `#/statistics`
  redirects to `#/analytics`. Its content (requests by intent/status,
  blog/social/calendar by status) lives in القمع والتحويل.
- Real tracked data only, no demo figures on the page. Tracking now
  records anonymous first-party visitor/session cookie ids and parsed
  device/browser/os (no IP, raw UA not stored), so visits, unique/
  new/returning visitors, bounce, session duration, entry pages and
  per-visitor journeys are measured, not approximated. Country/city
  are not measured (no IP) and say so. Legacy events count as
  single-page visits.
- New `lib/analytics.js` + `GET /api/admin/analytics/overview` and
  `/analytics/visitors/{id}`; legacy `/statistics` endpoint retained.
  Asset versions bumped (admin.css v7, admin.js v8). Guard tests
  added; docs updated. Admin only: no public page, llms or SEO
  surface changed (tracking cookies are first-party measurement).

## Admin login tolerance — 2026-12-31

- Login accepts either configured username variable
  (ADMIN_USERNAME or ADMIN_USER) or w@waleed.in, ignoring letter
  case and surrounding spaces in the entered username and in the
  configured values; a trailing space in the stored password no
  longer blocks entry. Password itself unchanged and never shown.
- Admin only: no public page, llms or SEO surface changed.

## Sidebar natural scroll + confirmation popups — 2026-12-31

- Owner correction: the sidebar is not pinned; the whole column
  (brand, nav, foot) scrolls naturally, and clicking a section
  never resets or moves its scroll position. Content still
  scrolls independently; mobile drawer unchanged.
- Logout and all destructive/state actions now open an NX-style
  confirmation popup with clear Arabic consequence, cancel/confirm,
  Escape/backdrop cancel and focus return; native confirm() removed
  everywhere (request/article/topic/media delete, post cancel, MCP
  revoke, Resend/webhook key delete, guide reject/restore, request
  restore, follow-up clear, approvals).
- Asset versions bumped (admin.css v6, admin.js v7). Guard tests
  added; docs updated. Admin only: no public page, llms or SEO
  surface changed.


## Admin sidebar discipline — 2026-12-31

- Sidebar fixed in place like NX Admin Hub: shell built once,
  navigation updates only the content area, nav keeps its scroll
  position, active item stays in view, content scrolls
  independently. Brand and foot (note, site/logout) always
  visible; only the nav list scrolls.
- Mobile/tablet (<=860px): NX drawer over a scrim from a sticky
  topbar menu button; closes on selection, scrim tap or Escape.
- Foot simulation note contrast fixed (light text on midnight-2);
  asset versions bumped (admin.css v5, admin.js v6) so browsers
  pick the fix up immediately. Guard tests added; docs updated.
  No public page, llms or SEO surface changed (admin only).

## Co-founder phrasing, no daily-work copy — 2026-12-31

- Waleed approved the humble canonical NX wording site-wide
  (ar/en): he co-founded NX Solutions and worked there on
  building the team and the products and technical solutions
  that help companies and establishments, through platform
  building, operations automation, technical integration with
  government systems, compliance, modernisation and scale, in addition to strategic partnerships with government organisations and companies.
- Sole-founder phrasing removed from home, projects, expertise,
  FAQ, metadata, llms/llms-full, resume, agent answers and MCP
  descriptions; short labels read co-founder / شارك في تأسيس.
- Daily-work phrasing (كل يوم / يوميا / every day / daily work)
  removed from public copy. Persisted settings migrate on boot;
  guard tests cover both retirements. SEO descriptions and
  llms regenerate from the updated copy in the same batch.

## Capability groups editorial redesign + humble copy — 2026-12-31

- Capability groups section redesigned as a premium editorial
  index: numbered groups with intro, hairline rows, one concrete
  line per capability (ar/en). Pills/tags removed. Body text on
  ink #D8DCE8 (>= 7:1). Floating island hides over the section
  and footer so it never covers content.
- Boastful/selectivity language removed site-wide: sector tiers
  are now direct experience / built and integrated / applied;
  limited-number opportunity phrasing replaced with neutral
  wording (للفرص الجادة / For serious opportunities) on home,
  collaboration, footer, island, FAQ, metadata, llms and MCP.
  Guard tests cover the retired phrases.
- llms/llms-full/resume regenerate from the updated copy; SEO
  descriptions refreshed where they carried retired phrasing.

## Expertise restructure: four leadership groups — 2026-12-31

- Critique + Waleed: five areas narrowed him to trust/payments.
  Expertise is now four groups, each with six detailed subfields:
  product/operations/transformation leadership; platforms,
  integration, modernisation and scale (NX Build/Connect/Upgrade/
  Scale as expertise, never a service catalogue); trust,
  compliance, payments and open banking; automation and the agent
  economy (NX Automate + agent readiness, KYA).
- Founder/leadership line on home hero, statement, metadata,
  llms/MCP/agent/FAQ. Leadership door rewritten as pull copy with
  clear scope; decision FAQs added (mandate scope, partnership
  limits, training audience); contact CTA humanised
  (حدثني عن الفرصة / Tell me about the opportunity).
- Sectors in honest tiers: led in depth (insurance, logistics,
  automotive, finance), built and integrated (property, ERP,
  blockchain), applied (health, commerce, on-demand). Capability
  themes grouped under the four groups.
- Every project shows role, problem and what was built; NX card no
  longer lists services. Simulation fake precision removed
  (millisecond timings, invented amounts/hashes/counts); blog
  empty state no longer defensive (drafts stay in admin until
  approved, nothing published); agent label honest without
  preview apology.
- Old capability URLs 301: money -> trust, agent-ready -> agentic.
  Blog categories/pillars remapped by migration; SEO title and
  descriptions refreshed when carrying the old narrow positioning.
  llms/llms-full/resume/sitemap regenerate from the four groups.

## Content instructions, run log, auto-tracked share — 2026-12-31

- Waleed decisions: no audit log (personal, no employees), no
  messaging centre (no commercial targeting), no per-door forms
  (one unified form), no manual tracking-campaigns page.
- تعليمات المحتوى transferred with NX workflow: التعليمات + السجل
  tabs on blog (blog + blog_social guides/runs) and social (social
  guides/runs). Versioned guides, proposed edits decided with diff,
  restore any version; run log records executor and manual runs
  incl. held-at-gate with the gate errors.
- Every share button (X/LinkedIn/WhatsApp/copy, article + expertise
  + projects + blog pages) auto-generates a tracked short link
  /s/<code> (utm_source/medium/campaign), reused per page+channel,
  clicks counted; التحليلات shows links with clicks and attributed
  requests; request UTM attribution unchanged. Article share posts
  carry the tracked link. llms/SEO checked: share links are
  noindex-by-absence (redirect only, not in sitemap/llms).
## Request reply always available — 2026-12-31

- Diagnosis: compose box hid unless Resend configured, and Resend
  is not configured yet on waleed.in, so requests looked
  unanswerable (NX works because its mail is configured).
- Compose always renders with an email on the request. Configured:
  NX send workflow unchanged. Unconfigured: page names the missing
  step with a settings link, mailto fallback opens his mail app
  prefilled, and تسجيل الرد logs it as manual in the thread.
  Email action returns 409 setup guidance and records nothing.
- Ranked NX module transfer proposal added
  (docs/ADMIN-TRANSFER-PROPOSAL.md), proposals only.
## Admin parity audit vs NX Admin Hub — 2026-12-31

- Request detail rebuilt to NX `viewRequest` layout and workflow:
  hero card (initials avatar, ref, name, organisation, status badge,
  type, source/language/time with relative age, owner, phone/WhatsApp/
  email pills), unread-reply alert with seen marking, main/side
  columns, customer message card, conversation bubbles (in/out,
  fresh highlight, failed state, delivery status), compose with
  to-line and optional subject and honest guidance when Resend is
  not configured, request timeline (created/status with reason/note/
  email in-out/follow-up/delete/restore recorded server-side),
  status card with change reason, internal-note card, follow-up
  date card, source/campaign card (UTM and referrer captured from
  the contact form), other requests from the same email/phone, and
  soft delete with a المحذوفات view and restore. Deleted requests
  leave lists and statistics.
- Social scheduling parity: plan rows gain delete (NX edit + delete),
  post dialog is read-only outside review/approved/scheduled/
  drafting, إلغاء المنشور cancel action with confirm (server
  enforced), cancelled posts leave the schedule, published/cancelled
  posts refuse edits server-side, send-time label and scheduled-edit
  note match NX wording.
- Every other admin page audited against NX/Orbit (overview,
  calendar, blog, media, analytics, statistics, notifications, AI
  and connections, settings): no further workflow gaps within
  personal-site scope. Deliberately off, named in docs/ADMIN.md:
  customers/leads/CRM, finance, affiliates/referrals, landing
  pages, forms, tracking links/campaigns, verification center,
  commands, health, audit log, users/roles, pricing, storage,
  integrations/pixels, social التعليمات/السجل executor guides and
  run log (no content generation here; approved scheduled items
  publish through the executor), assignee team workflow, visit
  tracking and affiliate attribution on requests.
- Workflow tests exercise request detail and social cancel/
  read-only end to end in isolation. Documentation updated in the
  same batch.

## Human-copy sweep and simulation contrast — 2026-12-31

- Waleed judged the public phrasing machine-written (example: «يذهب
  لإنسان»). All public Arabic and English copy was rewritten to read
  aloud like a person wrote it: home, expertise and detail pages,
  sectors, projects, blog labels and seed drafts, collaboration,
  agent answers, FAQ, contact, footer, metadata, llms/llms-full,
  resume.json, vCard note and MCP descriptions. Concrete verbs,
  varied sentence length, minimal tanween, no em dashes, no
  rule-of-three stacks, no translated abstractions («نطاق إذن» became
  «حدود الإذن», «تدرس بانتقائية» became «يدرس وليد عددا محدودا من
  الفرص», "considered selectively" became "Waleed considers a small
  number of opportunities"). Facts and claim boundaries unchanged:
  KYC/KYB through official channels and licensed providers as each
  sector requires, KYA as the agent identity/owner/authority layer,
  no CV, employers or job titles, no service door, no seeking tone.
- Persisted demo seeds and exact legacy settings strings migrate to
  the new copy on boot; Waleed's own edits and published articles
  are never touched. Regression tests guard the quoted phrase and
  the retired phrasing across pages, llms, resume, agent answers
  and MCP descriptions.
- Simulation contrast fixed site-wide: illustrative cards had pale
  text (board headings, queued/done tasks, check rows, dark-card
  live label). Every simulation text element in every state now
  carries an explicit colour at 4.5:1 or better against its own
  card, light and dark; state is shown by colour, weight and
  border, never by fading text. Asset version bumped so browsers
  fetch the new stylesheet.
- Documentation, llms and SEO/AEO/GEO updated in the same batch.

## Collaboration and Opportunities restructure — 2026-12-31

- Page renamed «التعاون والفرص» / "Collaboration and Opportunities"
  in navigation, footer, title and metadata, organised in three
  primary classifications: senior leadership mandates; business
  partnerships and collaboration (Saudi and Gulf market entry,
  operational transformation, product and platform collaboration
  beneath it); and knowledge presence and training.
- «حضور إعلامي ومتحدث» renamed «حضور معرفي وتدريب» / "Knowledge
  presence and training", covering lectures, workshops and training
  programmes in formal wording, never course selling.
- The «طلب خدمة عبر NX» door removed entirely from the page, home
  three-visitors section, contact intents, agent, llms, metadata and
  MCP; legacy service intents map to operational transformation.
  Fit evaluator stays after the doors.
- Documentation, llms and SEO/AEO/GEO updated in the same batch;
  regression tests guard the removed door and old naming.

## AI operations copy without site-automation claim — 2026-12-31

- Removed the disliked description claiming this site works the same
  way, with people reading pages, an agent answering from approved
  material, and publishing through automated steps, plus the English
  equivalent and the "working example" point. The AI Operations
  Automation area now uses a formal expertise description: specialised
  agents for defined tasks, set permissions, human approval for
  important or binding decisions, an execution record, and defined
  interfaces including MCP, with responsibility and oversight remaining
  with people.
- The single content source feeds the capability page, metadata,
  structured data, llms/llms-full, resume.json, agent answers and MCP
  descriptions, so the rewrite propagates to every surface in the
  same batch (standing documentation/llms/SEO-AEO-GEO rule). A
  regression test guards the removed phrasing in both languages.

## Navigation bar placement and eyebrow contrast — 2026-12-31

- At hamburger widths (<=900px) the bar placement is explicit and
  physical, per Waleed correction: Arabic menu button right, circular
  photo logo left (tap goes home, no brand text beside it); English
  mirrored (menu left, logo right). Contact button removed from the
  mobile bar; it lives inside the opened menu. Desktop unchanged.
- Stylesheet/script URLs carry a version query (`ASSET_V` in
  `lib/views.js`, bump on css/js changes) so browsers cannot serve a
  stale cached stylesheet with the old clustered bar.
- Hero eyebrow line set to deep emerald ink at weight 750 for clear
  contrast on porcelain.
- Checked in the same batch per standing rule: llms files and
  SEO/AEO/GEO surfaces need no change (no copy, claim, route or
  metadata change); documentation updated here and in DESIGN-MOTION.

## Refinement: payments naming, procedure depth, three visitor paths — 2026-12-31

- Expertise area renamed «المدفوعات والمصرفية المفتوحة» / "Payments and
  Open Banking" everywhere (URL unchanged), including metadata, agent,
  MCP, admin labels and a database migration for persisted labels.
- Regulated-sector simulation now shows a traditional procedure
  systematised end to end: request, verification, approvals, payment
  or amount held, signing/documentation, execution, follow-up, audit
  record. Narrow car-transfer/property-contract examples removed.
- Sector depth regrouped with narration (systems and operations;
  trust and money; regulated sectors and services) plus a complete
  capability-depth panel: twenty capability themes from insurance
  operations and claims to agentic-economy readiness. Themes only:
  no employers, job titles, dates, employment metrics or public CV.
- Live-projects heading set on one line in both languages.
- Project simulations show real capabilities: NX (procedure
  automation, AI agents/MCP, open banking, split payments,
  KYC/KYB/KYA verification, integration), Orbit (digital products
  and services, orders/payment, isolated client accounts, content,
  MCP agents, analytics), Business Hub (the establishment automated
  front: presence, requests/bookings, payments, automatic publishing,
  replies/follow-up, reports), NX Trust (KYC/KYB/KYA plus
  intersection discovery: one customer behind two companies, shared
  IBAN across companies, relationship picture).
- Three visitor paths on the home page: a company considering a
  senior leadership mandate, a business partner, and an establishment
  needing a service through NX (new `service` request intent end to
  end, formal institutional framing, never freelance execution).
- Mobile navigation: full-width clear bar, circular photo centred as
  the site logo, menu button on the right in Arabic and on the left
  in English; desktop navigation unchanged.

## Five areas of expertise, KYA and sector depth — 2026-12-31

- Agentic economy and agent readiness is now a distinct fifth area of
  expertise (`/capabilities/agent-ready/`, Arabic mirror) with an
  illustrative simulation: agent request, KYA identity/owner/authority
  check, permission scope, transaction, audit record.
- KYC/KYB/KYA explained across home, expertise, FAQ, blog drafts,
  agent answers, MCP descriptions, metadata and machine-readable
  files. KYC/KYB are described through official channels and licensed
  providers as each sector requires; KYA is the agent identity, owner
  and authority layer.
- Sector depth across ten sectors presented as context for expertise,
  never as a service catalogue or price list. Live venture work is
  translated into formal fields of expertise: digital platform
  development, operations automation, integration and connectivity,
  existing-system modernisation, scale and growth readiness, and
  agentic-economy readiness.
- Formal selective opportunity naming in both languages (strategic
  partnerships, senior leadership mandates, product and platform
  collaboration, media presence and speaking, and Arabic equivalents);
  `leadership` is a real request intent end to end.
- No venture-builder wording in either language, no em dashes and no
  seeking or freelance tone on public pages, guarded by tests.
- Admin blog/calendar categories include `agent-ready`; migration
  refreshes persisted SEO/profile/now-log labels that still carry the
  older narrow positioning and adds KYA demo drafts once, as drafts.

## Blog connector real test + Cloudflare UA lesson — 2026-12-30

- Mirrors the NX blog connector fix: a default library User-Agent can
  be blocked by Cloudflare (403/1010) before reaching the app, looking
  exactly like a rejected key. All outgoing server fetches (LLM, mail,
  connector test) now carry an explicit `waleed-in/2.0` User-Agent.
- New real key test in the connectors tab («اختبار الاتصال» per key):
  paste the key or the full connector URL; the server makes an actual
  HTTPS JSON-RPC `tools/list` call to `/mcp/private` and reports the
  failure stage plainly (edge/Cloudflare block vs 401 key rejection vs
  503 disabled vs network), plus whether the key opens blog tools.
  The pasted value is never stored or logged. This replaces any
  DB-status-only impression of a test.
- A full connector URL pasted as the key is normalised to the key
  itself (scheme/host/path, Bearer prefix, trailing slash stripped)
  in authentication and in the test.
- `/health` now reports MCP connector state (private enabled, active
  keys, active blog-capable keys) with no secret values.
- Regression tests: URL normalisation, real-test UA/auth/blog access,
  Cloudflare stage reporting, admin wiring, outgoing UA, health shape.

## Blog connector card moved to connectors tab — 2026-12-30

- The «موصل المدونة» (blog connector) card now lives in the connectors
  tab (Settings → إعدادات MCP والربط), mirroring the NX hub fix, so a
  platform connection key is never confused with blog access. The blog
  is part of this platform, so there is no separate blog key: assistant
  access to articles is a platform key with the «المحتوى والمدونة
  والسوشال» or «كاملة» preset; «قراءة فقط» cannot write to the blog.
  The keys card is renamed «مفاتيح اتصال المنصة» and says so plainly.
- Blog and social settings tabs keep scheduling/platform linking only
  and link to the blog connector card; the AI & connections page card
  is renamed «موصل المدونة», shows active blog-capable keys
  (`mcpKeys.blogActive` in `/system`) and links to the connectors tab.
- Mobile: connector/key rows and definition lists stack full-width on
  phones (no squeezed columns or vertical Arabic text); admin assets
  versioned (`?v=2`) so phones pick the fix up immediately.
- Regression tests: card placement/naming, old link card gone, mobile
  stacking rules.

## Admin parity, emerald identity, nav brand — 2026-12-30

- Closed the Orbit/NX Admin Hub parity gaps: Resend mail settings
  (`#/settings/email`, AES-256-GCM secrets at rest, masked only,
  test send, webhook URL/events), request email threads with
  delivery state and inbound replies via signed Resend webhook
  (`POST /api/webhooks/resend`), notifications bell + page, MCP
  connector keys (hashed, presets full/content/read_only, expiry,
  revoke, last-used) with executor pin, scheduled executor
  (boot + 60s, gate rechecked, social stays labelled simulation),
  analytics range chips + visitor-journey card + UTM attribution,
  and Orbit settings-overview status cards. Inventory and
  not-copied items: `docs/ADMIN.md`.
- Deep luxury emerald `#064E3B` replaces the gold/champagne accent
  sitewide (buttons, highlighted headline words, nav CTA, links,
  admin accents, OG share images recoloured keeping the photo);
  porcelain + midnight kept, all accent pairings ≥ 7:1 contrast,
  asserted in tests. Palette decision: `docs/DESIGN-MOTION.md`.
- Public main-nav brand link now reads «الرئيسية» / "Home" and
  leads home; his name stays in the hero and site name.
- Tests: mail mask/encrypt/stub send, request email, webhook
  signature + inbound, notifications, MCP key lifecycle + presets,
  executor due publish, analytics range/UTM/journey, palette
  contrast/no-gold, nav brand. Screenshots: nav/hero emerald
  ar/en desktop+mobile in `screenshots/`.

## Admin login identity — 2026-12-30

- Removed the credential hint text from the admin login page.
- Login form now shows Waleed's circular photo as supplied
  (favicon asset) instead of the W monogram.
- Admin username is configurable via `ADMIN_USERNAME` in Coolify
  (legacy `ADMIN_USER` still read as fallback) and set to his
  email; password remains only in Coolify `ADMIN_PASSWORD`.
  Regression tests: login page photo/no hint, old username
  rejected, email username accepted.
- Credential sweep: removed every login username/password value
  and default-credential hint from README, docs, .env.example and
  code; server has no credential defaults and refuses to start
  without environment variables. Guard test scans README/docs and
  fails if a credential value or hint returns (docs/DECISIONS.md).

## Human formal copy, naming, llms hidden — 2026-12-30

- Renamed the fourth area of expertise everywhere (cards, pages,
  meta, llms files, agent, MCP descriptions, persisted SEO/demo
  seeds via migration): «عمليات الذكاء الوكلائي» / "Agentic AI
  Operations" is now «أتمتة العمليات بالذكاء الاصطناعي» /
  "AI Operations Automation".
- llms.txt is no longer visible to human visitors anywhere:
  footer link, agent-page technical line, capability point and
  agent meta description mentions removed in Arabic and English.
  The file itself stays live at /llms.txt for AI agents.
- Stricter human, formal copy sweep: agent answers rewritten from
  colloquial to clear formal Arabic; awkward commitment phrasing
  («يؤكده وليد بنفسه» and equivalents) replaced with the quiet
  «القرارات النهائية عند وليد» / "Final decisions are Waleed's"
  only where needed; abstract/translated phrasing simplified on
  home, expertise, blog, opportunities, agent, contact, footer
  and terms, pull-copy preserved.
- Regression tests added: new naming present, old naming absent,
  no llms.txt string on any public page, no awkward commitment
  phrasing. Tests 153/153.

## Living layer published — 2026-12-30

- Waleed approved the living-layer preview and it is now live:
  breathing emerald signal dot beside section kickers site-wide,
  hero globe slow breathing with pointer lean, expertise tiles
  leaning toward the pointer with a champagne light following,
  agent terminal lines arriving staggered, door buttons sliding,
  button press timing (fast press, slow return), and a lit-window
  grid breathing in the closing footer. Reduced motion disables
  all of it. Implemented in our own code
  (`public/css/living.css`, `public/js/living.js`) from the VBASE
  skill's publicly readable principles; the gated zip was not
  downloaded and no external code was run. Project stack cards
  unchanged exactly, as Waleed requested. Detail:
  `docs/LIVING-LAYER.md`.

## Favicon as supplied, circular frame — 2026-12-30

- Waleed clarified the favicon must appear as-is inside its
  circular frame. Favicon assets (16/32/180/192/512 + ico +
  manifest icons) regenerated from the original photo with the
  whole frame preserved, no crop, transparent outside the circle,
  sharpened at small sizes. Social share images unchanged
  (cropped-face composition); photo still not in the interface
  or displayed in documentation.

## Documentation photo cleanup — 2026-12-30

- Waleed ordered his photo removed from documentation files:
  verified no photo image, embed, or image link exists in
  README/CHANGELOG/docs, and updated outdated wording (README,
  SEO-AEO-GEO, DESIGN-MOTION, PUBLISH-RUNBOOK) so the record is
  exact: photo used only as favicon + social share image by his
  2026-12-30 exception, frame/title cropped, original untouched,
  never in the interface and never displayed in docs. Decision
  history (portrait postponed 2026-12-29) kept as text only.
  Site favicon/OG assets untouched.

## Phase 1 — smart agent, fit evaluator, living presence, discoverability — 2026-12-30

- Provider-agnostic LLM agent behind admin AI settings (provider,
  model, base URL, monthly token cap, answer length, per-visitor
  hourly rate). Key from environment only, never stored or shown.
  Answers only from approved knowledge; refuses salary/price/
  acceptance commitments. Without a key, or at the cap, the agent
  falls back to the labelled deterministic preview. Usage tracked
  monthly in settings; cap is a hard cost ceiling.
- Fit evaluator: match points with reasons, opportunity
  classification, open questions, tailored one-page profile points,
  then introduction into admin requests with intent context.
- X handle @wwharbi set (confirmed by Waleed); LinkedIn still
  unknown and not invented. Blog-to-social variants stay behind
  the approval gate, labelled simulation until accounts link.
- Privacy and terms pages (en/ar) for directory listings;
  docs/MCP-DIRECTORY-PACKAGE.md ready to submit, submissions wait
  for Waleed because each directory needs an account.
- Migration fixes stored og.png share image to the photo share
  images and fills the X handle on the production database.

## Photo favicon/share, SEO settings, AI-era direction — 2026-12-30

- Waleed's photo (frame and BUSINESS DEVELOPER text cropped out)
  is now the favicon (16/32/180/192/512 + ico + web manifest) and
  the 1200x630 social share image in Arabic and English. Favicon
  and share only; portrait stays out of hero and pages.
- SEO/AEO/GEO on every page and article: titles, descriptions,
  keywords, robots, canonical, hreflang, OG/Twitter with image
  size/alt, JSON-LD Person/WebSite/FAQ/Breadcrumb/Article,
  answer-first headings, llms/llms-full with the new positioning.
- Admin SEO/AEO/GEO settings card: site name, meta defaults,
  keywords, OG images, favicon upload, logo upload, robots,
  llms toggles, knowsAbout, per-page overrides; per-article OG/
  robots/canonical in the blog editor. All persist and take effect.
- Standing AI-era evolution direction and phased roadmap recorded
  in docs/DECISIONS.md; each future phase needs separate approval.

## Copy strategy: pull, not push + Areas of Expertise — 2026-12-30

- Waleed does not sound like he is searching for partnerships.
  Site-wide copy reframed to selectivity and quiet confidence:
  opportunities are introduced to him, he reviews personally and
  replies with a clear view on fit. Proof (live ventures, areas of
  expertise, writing) comes before any ask.
- Direct CTAs replaced: "Start a partnership" / «ابدأ شراكة» and
  "Discuss a partnership" / «ناقش فرصة شراكة» became "Introduce
  your opportunity" / «عرّفني بفرصتك»; closing headline is now
  "Some opportunities are worth a conversation." / «بعض الفرص
  تستحق محادثة.» Nav "Partner" became "Opportunities" / «الفرص»
  (URL /partner/ unchanged).
- New door: Senior leadership mandates / «مهام قيادية عليا»,
  considered selectively, exact fit on scope and timing. Never
  "looking for a job", no salary or urgency language anywhere.
- Partner page now explains fit and what happens after an
  introduction (introduction, personal review, conversation or a
  straight answer). Agent answers, FAQ, llms.txt, MCP tool
  descriptions and contact page swept for direct-seeking remnants.
- Section renamed: «القدرات» / "Capabilities" became «مجالات
  الخبرة» / "Areas of Expertise" in nav, headings, buttons,
  breadcrumbs, titles/meta, llms and agent answers. URLs stay
  /capabilities/ for link stability; rename is copy-only.

## Hero typography hierarchy — 2026-12-30

- Waleed's name is no longer a billboard: one refined line
  (26–36px EN / 28–38px AR, balanced weight) above the headline.
- The headline "Turning complex operations into systems that run
  themselves." (Arabic mirror equivalent) is now the dominant
  element and the page `h1` (46–84px EN / 40–72px AR, generous
  Arabic line-height 1.38 so dots/diacritics never clip), full ink
  contrast with the champagne-deep accent phrase.
- Globe scaled down (max 640px), pushed to the far inline-end edge
  (mirrored in RTL), opacity .55 desktop / .32 mobile anchored
  below the fold edge, so it never overlaps or fights the text.
- Regression test asserts the name/headline hierarchy in EN and AR.

## Hero hybrid, formal presence, NX logo, agent chat overlay — 2026-12-30

- **Hero (Waleed approved option 3, merged):** headline "Turning
  complex operations into systems that run themselves." with subline
  "I build platforms and AI systems that businesses run on, from
  small establishments to regulated sectors." Buttons "Start a
  partnership" / "Explore capabilities". Arabic mirror equivalent.
  Hero no longer narrows him to banking/payments/verification.
- **Formal presence site-wide:** casual CTAs ("Work with me", "See
  what I build", «اعمل معي», «شاهد ماذا أبني», "Partner with me",
  "Talk to me", "Let's build what's next", «لنبنِ ما هو قادم» and
  equivalents) replaced with formal professional wording (Start a
  partnership, Explore capabilities, View projects, Read articles,
  Discuss an opportunity, Assess fit, Send request; Arabic
  equivalents). Headings given heavier formal presence without
  redesign. Repo swept for remnants incl. llms/structured/agent
  answers.
- **NX project card:** the text word "NX" replaced with the official
  NX logo, white on transparent background, composited from the
  original asset (never redrawn), on home projects stack and the
  projects page. Asset travels as base64 text
  (`public/img/nx-logo-white.png.b64`, decoded at image build like
  og.png; 11 base64 assets hash-verified in tests).
- **Agent chat redesigned:** opens as a full-window overlay with
  smooth open/close (reduced-motion respected), close button and
  Escape, body scroll lock, safe-area insets, visual-viewport sizing
  above the mobile keyboard. Suggested questions sit above the
  composer, outside the transcript; tapping one removes it from the
  options and the question/answer appear in the transcript, smoothly
  scrolled into view. Typing indicator dots, message bubbles,
  composer pinned at the bottom. Same experience desktop and mobile.
- **Agent page cleanup:** llms.txt and "no commitment without me"
  marketing cards removed from public pages. llms.txt/llms-full stay
  live for AI engines (robots/sitemap references unchanged); only a
  discreet "For AI agents and systems" line remains. The commitment
  point is now one quiet line inside the chat window: answers are
  informational, final decisions are Waleed's.

## Polish pass: human copy, mobile UX, page order — 2026-12-30

- **Copy rewritten to sound human** (Waleed: it read obviously
  AI-written). Every public string en+ar: home, capabilities x4,
  projects, blog, partner, agent, contact, FAQ, llms/llms-full,
  resume.json summaries, MCP description, agent answers and fit
  checker. First person where natural, concrete specifics (funds in
  escrow until a car changes hands, a policy issued inside checkout),
  varied sentence length. Removed: all em dashes in public copy,
  delve/leverage/landscape/seamless/robust/compound, rule-of-three
  lists, "not just X but Y", antithesis slogans, "engines" metaphor.
  Arabic: natural professional Saudi Arabic, tanween stiffness and
  literal-translation calques removed. Positioning, facts and
  answer-first SEO/AEO structure unchanged; no employers, titles,
  employment achievements or prices; verification wording stays
  "against official sources".
- **Mobile UX** (390 + 360 audited): smaller page-hero/section rhythm
  so content starts above the fold, hero no longer forces 100svh or
  hides CTAs behind the scroll cue, full-width 54px hero CTAs, globe
  lighter and 3D globe skipped on small screens/save-data (2D stays),
  project cards no longer sticky-stack or hide their simulation on
  mobile, partnership doors become a 2-column tap grid with the panel
  scrolling into view, floating island removed from contact/agent/
  partner (it covered forms and chat) and hides at the footer,
  contact form before QR card on mobile, chat suggestions and blog
  filters scroll horizontally, breadcrumb no longer wraps, all tap
  targets >= 44px (asserted in browser-check), safe-area island.
- **Page order**: home journey is now hero, statement, capabilities,
  projects, blog, now, partner, agent, FAQ, footer contact. Mobile
  menu and footer start with Home. Capability detail ends with the
  partnership CTA after the other capabilities. Nav order unchanged
  (Capabilities, Projects, Blog, Partner, Agent, Contact) and now
  consistent in menu, footer, sitemap and llms.
- Browser-check extended: every public page en+ar at 1440/390
  screenshots, overflow at 1440/390/360, tap targets at 360.
  Verified: unit 136/136, browser 143/143, zero console errors,
  body contrast 17.37:1, secondary 9.20:1.

## Published live — 2026-12-29

- waleed.in 2.0.0 is live at https://waleed.in: old static site
  archived on branch `archive/old-static-site`, repo replaced with the
  52-file package, Coolify switched to Dockerfile build on port 4173
  with a persistent `/app/data` volume (SQLite), health check on
  `/health`, secrets set in Coolify environment variables only.
- Live-verified: health `preview:false, database:"sqlite"`, en/ar
  pages, agent chat, public MCP tools, contact form into admin
  requests, persistence across an application restart, headless
  browser 19/19 with zero console errors. Full record in
  `docs/PUBLISH-RUNBOOK.md`.

## Database + publish package — 2026-12-29 (local only, not published)

- **Embedded SQLite database** replaces the JSON file store: Node
  built-in `node:sqlite` (`DatabaseSync`, zero dependencies, Node
  >= 22.13), file `DATA_DIR/waleed.db` — production `/app/data` on a
  Coolify persistent volume, surviving redeploys. Schema: `meta`,
  `settings`, `documents` (articles/calendar/social/requests/
  pageEvents with typed status/slug/lang/intent columns + indexes),
  `singletons`; WAL + `synchronous=FULL`, one transaction per save,
  same synchronous `load()`/`save()` API (no call-site changes).
  Legacy `db.json` imports once on first boot, then renames to
  `db.json.imported`. Honest decision record in
  `docs/ARCHITECTURE.md`: Coolify PostgreSQL provisioning does not
  return a verifiable connection URL and the app has no pg driver, so
  embedded SQLite on the volume is the real, verifiable database.
- **Base64 binary assets**: the 10 binary files (9 woff2 fonts +
  `public/img/og.png`) now travel as `*.b64` text for the text-only
  GitHub publish path; Dockerfile decodes at image build,
  `scripts/decode-assets.js` after a fresh clone, originals
  gitignored, sha256 byte-exactness asserted in tests.
- `/health` reports `preview: false` in production (plus version +
  `database: "sqlite"`); `package.json` version is now truly `2.0.0`,
  engines `node >=22.13`.
- Tests: `node test/run.js` 136/136 (incl. persistence across process
  restart, legacy import, schema, base64 hashes);
  `node test/browser-check.js` 73/73. Production-mode boot simulated
  on the exact publish package with dummy env (see runbook).
- Still local only: nothing pushed, no Coolify change yet.

## NX Admin Hub copy — 2026-12-29 (local only, not published)

- Waleed authorised copying the NX Admin Hub pages exactly into the
  waleed.in admin (as done for Orbit), then expanded the inventory:
  overview, analytics, content calendar, blog with full control and
  publishing, social, statistics, requests, media library,
  «الذكاء الاصطناعي والربط», and the settings hub (MCP settings, AI
  settings, social/blog publishing settings). Source: local NX checkout
  admin source; layout/tabs/order/workflow copied, data adapted to the
  personal site, G2 colours. No NX secrets or live data copied; public
  site untouched; nothing published.
- Calendar: week/month, channel filter, add-menu, drag-to-move,
  مواضيع بلا موعد. Blog: NX tabs (المقالات/النشر في السوشال/الإعدادات),
  review cards اعتماد/إعادة بملاحظة, readiness checklist, share queue.
  Social: NX tabs (الجدول/الإعدادات), topic plan, day groups, post
  dialog; approval gate and labelled simulated publish unchanged.
- Analytics is now real local measurement (path/lang/referrer-host page
  events recorded server-side, no IP/UA) with the seeded figures kept
  in a flagged demo block; Statistics shows real content/requests
  breakdowns. NX has one التحليلات page — the split is documented in
  `docs/ADMIN.md`.
- Settings hub with NX side menu: general/profile, MCP (endpoints,
  token status boolean only, per-surface/per-tool enable enforced in
  the MCP handler), AI (approved knowledge, provider/model placeholders,
  keys via env only, no-commitments guardrail cannot be switched off),
  publishing (per-stream schedules, approval gate fixed, distribution
  rules). Media library: built-in images + image uploads.
- Tests: `node test/run.js` 129/129; `node test/browser-check.js`
  73/73 with a screenshot of every admin page at 1440 and key pages at
  390 (`screenshots/admin-*-1440.png`).

## Publish preparation — 2026-12-29 (not executed)

- Waleed approved the site («اعتمد الموقع، جهز دفعة النشر»); batch
  prepared, nothing external executed (no push/tag/Coolify change).
- Re-verified read-only: repo head `cb3499b` (old static site);
  Coolify app `waleed.in` running static/nginx on https://waleed.in,
  zero env vars — build pack/port/health changes are part of deploy.
- Package = 50 files ~1.4 MB; preview/screenshots/local data excluded;
  CV PDF + portrait moved out of `public/` to `../private-assets/`.
- Production fail-closed without `ADMIN_PASSWORD`/`SESSION_SECRET`;
  secrets scan clean; tests on exact package 103/103 + browser 36/36.
- Runbook: `docs/PUBLISH-RUNBOOK.md` (archive tag, one replacement
  commit, approval-card warning, Coolify steps, live checklist,
  rollback, Waleed's env/volume steps).

## 2.0.0 — 2026-12-29 (local preview, approved concept — full build)

- Waleed approved the full concept («اعتمد الفكرة كاملة، ابدأ البناء»):
  capabilities showcase on Concept G2. NO public CV page, NO employer
  names, NO job titles, NO employment achievements anywhere public
  (asserted in tests). `/en/cv/` and `/ar/cv/` 301 to `/partner/`
  (tailored pack via partner/agent); the CV PDF is no longer served.
- Four capability engines with living 3D simulations: Trust &
  Compliance (NX Trust KYC/KYB/CR+IBAN verification against official
  sources, AML, governance, privacy), Money Movement (FinTech, open
  banking, split/hold/capture/escrow, blockchain + encryption),
  Regulated-Sector Platforms (InsurTech, PropTech, logistics,
  automotive), Agentic AI (agent operations, content/social
  automation, MCP). Live projects: NX, Orbit, Business Hub, NX Trust
  plus capability-proof platforms. «Now» log on home/projects.
- Blog is the authority engine: categorised by engine, publish-first
  on site, distribution variants via admin social with approval gate
  (approve → schedule → publish; simulated publish labelled until
  real linking). Seed decision: six DRAFT demo explainers (4 EN, 2 AR)
  in admin, zero published seeds — public blog shows a designed
  empty state; no invented opinions are published in his name.
- Ask Waleed's Agent (`/en/agent/`, `POST /api/agent`): deterministic
  retrieval over approved capabilities/projects/doors/blog, EN+AR,
  partnership intent handoff, refuses salary/price/acceptance
  commitments; labelled agent preview, architecture LLM/MCP-ready.
- Partnership doors (venture, market-entry, transform, collaboration,
  media) + fit-checker (`POST /api/fit`) generating a tailored
  one-page capability profile. Contact: QR card (Apple/Android save,
  .vcf, expert line not job title) + classified form into admin inbox.
- MCP two faces: public `/mcp/public` (capabilities, projects, blog
  search, partnership paths, submit_request with confirm gate) and
  private `/mcp/private` (Bearer `MCP_PRIVATE_TOKEN` env; article
  drafts/publish gate, social into review, requests, now-log, status).
- SEO/AEO/GEO regenerated without employment framing: JSON-LD Person
  (capability description, no jobTitle), sitemap, llms.txt,
  llms-full.txt, resume.json = structured capability profile.
- Tests: `node test/run.js` 103/103; browser check 36/36 (1440+390,
  zero console errors, contrast body 17.37:1, secondary 9.20:1).
  Screenshots + `screenshots/site-motion.mp4`; self-contained web
  previews `preview/web/waleed-{home,blog,contact}.html`.
- Local only: live site, repo and Coolify untouched.

## 1.2.3 — 2026-12-29 (local preview, concept G2 — colour identity + 3D simulations)

- Waleed approved concept G's page and style overall («عجبني التصميم
  هذا... الصفحة بشكل عام والstyle بشكل عام عاجبني و okay») with two
  upgrades: illustrative examples/simulations must be highly
  professional, near-realistic, animated and 3D; and colours refined
  into a proposed colour identity (he was unsure whether the accent
  read orange or olive).
- Concept G2 (`preview/concepts/concept-g2.html`) keeps everything
  approved — Apple-concept scroll experience, structure, typography,
  Liquid Glass nav/island, bento, stacking ventures, English-first,
  no portrait — and upgrades every illustrative element into a living
  product simulation in 3D perspective (tilt on hover/scroll, layered
  depth, tabular numerals, labelled "Illustrative simulation"):
  insurance total-loss adjudication console (claims advancing,
  3,000 backlog draining, −20% decision time), logistics live fleet
  map (truck moving, ETA counting), automotive purchase journey
  (3D-shaded car, reserve → escrow → insurance → transfer lighting in
  sequence), financial verification flow (IBAN/KYC/KYB/AML ticking
  green, API line), AI agent task board (queued/running/done),
  a realistic product panel on each of the seven venture cards, and
  a typed agent/MCP terminal conversation.
- Hero globe is now real 3D (Three.js 0.188.0, MIT, vendored
  tree-shaken bundle in `public/js/vendor/three.module.min.js`):
  dotted sphere with depth, champagne arcs Riyadh → 7 cities with
  travelling pulses, slow rotation accelerating subtly on scroll,
  pointer parallax tilt, pauses offscreen, 2D canvas fallback for
  reduced-motion/no-WebGL.
- Colour identity proposed and implemented: "Riyadh Midnight &
  Champagne" — Midnight `#0A0F1E`, Porcelain `#F6F4EF`, Champagne
  `#B98A2F` (deep `#7C5816` for text/action on light, light
  `#D9A94A` on dark), Signal Emerald `#0E9F7A` for live/verified
  states only. Swatches with rationale in the page footer; usage
  rules and contrast ratios in `docs/DESIGN-MOTION.md`.
- Simulations loop only as product demos, pause offscreen, and show
  the finished static state under reduced motion. Screenshots
  1440/390 (hero, bento ×2, ventures, agent, palette) + motion
  MP4/GIF; self-contained web copy
  `preview/web/waleed-concept-g2.html` (Three.js inlined, verified
  standalone). Zero console errors, no overflow; tests 80/80 +
  browser 25/25. Still local preview only: nothing pushed or
  deployed. Next step: Waleed's verdict on colours + simulations,
  then the full design build on G.

## 1.2.2 — 2026-12-29 (local preview, concept G — Apple-concept direction)

- Waleed's verdict on D/E/F: D and E disliked outright, F (globe)
  had a point but still not liked. New direction from him:
  exceptional and modern, Apple design approach/concept and better,
  motion/animations with the latest libraries, useful elements from
  the design repos he shared before, and scroll-interactive
  animation throughout the page.
- Concept G (`preview/concepts/concept-g.html`) is a full homepage
  scroll experience, English primary, no portrait: Liquid Glass
  floating capsule nav + action island (glass on controls only),
  one idea per screen, alternating light/dark sections, huge fluid
  headlines, refined dotted globe with Riyadh arcs (F's good idea,
  Apple restraint), word-by-word scroll-fill statement, sectors
  bento grid, scroll count-up evidence, sticky stacking venture
  cards, selectable opportunity paths (View Transitions where
  available), agent/MCP section, footer CTA. Scroll choreography
  everywhere: pinned-feel hero transformation, scrubbed reveals,
  progress indicator, magnetic buttons, press feedback.
- Libraries upgraded to latest and vendored: GSAP 3.15.1 (now
  100% free incl. SplitText/Flip), Lenis 1.3.30 (MIT), Inter
  variable (latin, OFL) for SF-like type; native CSS scroll-driven
  progress + View Transitions as progressive enhancement. One RAF
  loop (Lenis on the GSAP ticker), transform/opacity only,
  reduced-motion static-complete.
- Screenshots 1440/390 at multiple scroll depths + scroll motion
  MP4/GIF; self-contained web copy
  `preview/web/waleed-concept-g.html`. Documentation updated in
  the same work. Still local preview only: nothing pushed or
  deployed.

## 1.2.1 — 2026-12-29 (local preview, additional concepts D/E/F)

- Waleed asked for additional concepts with the creativity level
  raised («عطني تصورات اضافية وزيد مستوى الابداعية»). Three more
  standalone hero concepts in `preview/concepts/`, English primary,
  no portrait, each with one signature interaction, not reskins of
  A/B/C: D kinetic name playground (letters react to cursor/touch
  proximity, scatter/reassemble on click and scroll, magnetic CTA),
  E cinematic scroll film (letterbox HUD, four pinned chapters
  scrubbed by scroll, evidence as film credits), F interactive
  globe (drag-to-rotate dotted Earth centred on Riyadh, arcs to
  seven cities, sector selector rotates/highlights routes, live
  Riyadh clock). Screenshots at 1440/390 and a motion GIF per
  concept; self-contained web copies (vendored JS and fonts
  inlined) in `preview/web/waleed-concept-{d,e,f}.html`.
- Site tests stay green (80 local checks); documentation updated
  in the same work. Still local preview only: nothing pushed or
  deployed.

## 1.2.0 — 2026-12-29 (local preview, direction reset)

- Waleed rejected the design as a whole («فاشل التصميم») and ordered
  the portrait postponed until the full design is finished — it will
  not appear in the front/interface. Portrait removed from every
  public surface: hero, agent page, CV, contact QR card, avatars,
  Person schema image (now the share image), and the share image
  itself (regenerated typographic, English, no face). Processed
  portrait files stay on disk unused for later; no placeholder or
  monogram stands in for him. Hero composes on typography + orbit.
- Default interface is English («لابد تكون الواجهه الافتراضيه
  انجليزيه»): root `/` redirects to `/en/` regardless of browser
  language, `x-default` hreflang is English, share/OG defaults are
  English. The Arabic mirror stays complete at `/ar/`.
- Three standalone hero concepts prepared for direction choice
  before any full rebuild, in `preview/concepts/` (A light editorial
  paper, B agent operating system, C data atlas) — English primary,
  no portrait in any of them.
- Tests updated and green (80 local checks); documentation updated
  in the same work. Still local preview only: nothing pushed or
  deployed.

## 1.1.1 — 2026-12-29 (local preview, portrait treatment fix)

- Waleed rejected the portrait's appearance in the redesigned hero
  (arch frame, caption rule, drifting ring — dated template moves).
  Portrait redone in a modern editorial treatment: sharp-edged panel
  bleeding to the hero edge (full-height side panel on desktop,
  full-bleed band on mobile), no arch, no border, no shadow, no
  caption, no ring. Depth from name typography layered around the
  panel edge (first line behind, second line in front, offset toward
  the panel) and a solid brass colour field on the panel's inner edge.
- Portrait motion, restrained: clip-path inset reveal with the image
  settling 1.15→1 and an ink duotone settling into natural colour,
  scroll-scrubbed parallax/scale in the pinned transformation,
  low-amplitude pointer tilt/parallax on desktop, duotone→colour on
  hover. No floating, pulsing, or decorative loops.
- Orbit city labels no longer overlap the nav, headline, or portrait:
  labels are suppressed inside those zones (dots and arcs remain).
- Same sharp treatment on the agent page portrait and the square
  CV/contact avatars (no rounded frames anywhere); share image
  regenerated with the sharp panel treatment.
- Tests and motion proof re-run; documentation updated in the same
  work. Still local preview only: nothing pushed or deployed.

## 1.1.0 — 2026-12-29 (local preview, design/motion redesign)

- Public visual and motion layer redone after Waleed rejected the
  first preview hero: dark ink "Riyadh → the world" stage, enormous
  bilingual kinetic typography with masked line reveals and an
  outlined second line, rotating sector word in the claim,
  interactive orbit canvas (Riyadh node to world cities, pointer
  parallax, pauses offscreen), architectural arch-masked portrait,
  live status line, scroll cue, coordinates, "Now" marquee.
- Motion system on vendored GSAP 3.13 + ScrollTrigger + Lenis 1.3.4
  (self-hosted, licences in docs/DESIGN-MOTION.md): skippable
  preloader handing into the hero intro, Lenis smooth scroll, pinned
  scrubbed hero transformation on desktop (lighter parallax on
  mobile), masked word reveals for headings (Arabic by words only),
  staggered section reveals, count-up evidence numbers, sticky
  stacking venture cards, ink-sweep sector rows, editorial idea rows,
  animated intent switcher, magnetic buttons, cursor follower,
  page-transition wipe, giant footer marquee CTA.
- Portrait integrated from Waleed's supplied photo with the frame and
  "BUSINESS DEVELOPER" caption cropped out: hero, CV, contact, agent
  page, Person schema image, and a new 1200×630 share image.
  Monogram placeholder removed.
- prefers-reduced-motion fully respected; content readable with no JS.
  Rendered contrast: body 16.52:1, hero secondary 12.23:1, primary
  button 4.66:1. Tests stay green: 75 local + 25 browser checks.
- Motion proof captured to screenshots/hero-motion.mp4/.gif plus a
  reduced-motion still (test/motion-capture.js).
- Documentation completed to the standing continuous rule:
  docs/DESIGN-MOTION.md, DATA-MODEL.md, ADMIN.md, SEO-AEO-GEO.md,
  DECISIONS.md added; ARCHITECTURE, README, CHANGELOG updated.
- Still local preview only: nothing pushed or deployed.

## 1.0.0 — 2026-12-29 (local preview)

- Built from zero: bilingual public site (home with visitor-intent paths,
  ventures, sector expertise, ideas/blog, work-with-me, CV, contact with
  QR business card, agent page), content from the general CV only.
- Admin panel mirroring the NX workflow: content calendar (month/week),
  blog with SEO/AEO publish gate, social with approval gate and simulated
  publishing, demo statistics clearly flagged, requests/inquiries inbox,
  settings hub with focus toggle.
- SEO/AEO/GEO: canonical, hreflang, Open Graph/Twitter, Schema.org
  JSON-LD, sitemap, robots, humans, llms.txt, llms-full.txt, resume.json.
- Permanent redirects from old static-site URLs.
- Tests: 75 local checks + 25 headless-Chrome checks, screenshots at
  1440 and 390, QR payload independently decoded and verified.
- Not pushed, not deployed: awaiting Waleed's preview approval.
