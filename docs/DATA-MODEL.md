# Data model

Two kinds of data, kept apart on purpose:

1. **Public facts** — `lib/content.js`, the single source of truth,
   every fact from the general CV, in Arabic and English. Public
   pages, `llms.txt`, `llms-full.txt`, `resume.json`, and Schema.org
   JSON-LD are generated from it. It changes only by editing code and
   redeploying; it is never edited from the admin panel.
2. **Operational data** — embedded **SQLite** (`DATA_DIR/waleed.db`,
   Node built-in `node:sqlite`, zero dependencies) via `lib/store.js`,
   seeded on first run, one transaction per `save()`. Managed from the
   admin panel. In production `DATA_DIR=/app/data` on a Coolify
   persistent volume, so data survives redeploys. A legacy `db.json`
   is imported once on first boot, then renamed `db.json.imported`.
   Seeded records carry `demo: true` and are labelled in the UI; they
   are never presented as real.

### SQLite schema

| Table | Columns | Holds |
| --- | --- | --- |
| `meta` | `key` PK, `value` | schema version, content `version`, `requestSeq` |
| `settings` | `key` PK, `data` (JSON) | one row per settings section (profile, seo, mcp, ai, publishing, …) |
| `documents` | `collection`, `id`, `position`, `status`, `slug`, `lang`, `intent`, `created_at`, `data` (JSON); PK `(collection, id)` | `articles`, `calendar`, `social`, `requests`, `pageEvents` in display order |
| `singletons` | `key` PK, `data` (JSON) | `statsDemo` |

Indexes: `documents(collection, position)`, `(collection, status)`,
`(collection, slug)`. The full record lives in `data` JSON; the typed
columns exist for querying/reporting without parsing. `load()`
reconstructs the exact in-memory object callers have always used;
`save()` rewrites state transactionally (WAL, `synchronous=FULL`) —
right-sized for a one-person dataset. Media uploads are files in
`DATA_DIR/media` on the same volume, listed from disk.

## Collections

### settings (single object)
| Field | Meaning |
| --- | --- |
| `focus` | `leadership` / `building` / `visibility` — changes the hero focus line immediately |
| `profile` | name/title/city/email/phone fields feeding QR card, vCard, schema |
| `social` | `x`, `instagram`, `linkedin` handles (empty = shown as "handle to be added", never invented) |
| `seo` | title suffixes and descriptions per language |
| `connections` | social platform connection placeholders (no tokens stored) |

### calendar — content topics
`id, title, titleAr, channel, date, pillar, notes, status, demo?`
Status workflow: `idea → drafting → review → scheduled → published`.

### articles — blog
`id, slug, lang, title, summary, body, pillar, seoTitle,
seoDescription, answerSummary, faq[{q,a}], status, publishedAt, demo?`
Status workflow: `draft → review → scheduled → published → archived`.
Publish gate (enforced in `server.js` on create and update): SEO
title, SEO description, answer-first summary, at least two FAQs, and
a substantive body are required before scheduling/publishing; slugs
are unique.

### social — posts
`id, channel, text, variants{x,linkedin,instagram}, scheduledAt,
status, approvedBy, approvedAt, publishedAt, simulated, demo?`
Status workflow, approval-gated in code:
`idea → drafting → review → approved → scheduled → published_simulated`.
Approve is allowed from `review` only, schedule from `approved` only,
publish from `scheduled` only; direct status edits to gated states are
rejected. Publishing is a labelled simulation until real platform
linking is approved and built.

### requests — inquiries inbox
`id, ref, intent, name, org, email, phone, message, lang, status,
notes[{body, at}], createdAt, demo?`
Intents: `leadership`, `partnership`, `advisory`, `nx-service`,
`media`. Status workflow: `new → reviewing → replied → closed`, plus
`archived`. Created by `POST /api/contact` (honeypot + rate limit +
validation) or seeded as marked demo/test records.

### statsDemo — seeded statistics
`demo: true` plus visits/visitors/session/sources/topPages/content
figures shown in the admin Statistics page, always flagged as demo.
Live request counts by intent are computed from `requests` and merged
into the statistics response; they are the only real numbers there.

## Production path

Embedded SQLite on the Coolify persistent volume (`/app/data`) is the
production database — see `docs/ARCHITECTURE.md` for the decision and
why Coolify PostgreSQL was not used. Backup = copy `waleed.db` (plus
`media/`) off the volume. If multi-instance hosting is ever needed,
replace `lib/store.js` behind the same `load()` / `save()` shape.

## 2.0.0
Seed v2: settings.focus, settings.nowLog[], articles.category (expertise-area
id) + demo flag, social.articleSlug, request intents venture /
market-entry / transform / collaboration / media. Migration merges
defaults, replaces only prior demo seeds, maps legacy intents, never
wipes requests or non-demo items.

## NX-copy additions (2026-12-29)
- `settings.mcp {publicEnabled, privateEnabled, disabledTools[]}`,
  `settings.ai {provider, model, knowledge, guardrails{noCommitments,
  approvalGate, handoffToContact}}`, `settings.publishing
  {approvalRequired, shareDelayHours, shareChannels[], streams{blog,
  blog_social, social:{enabled, days, time}}}` — defaults merged on
  load; no secret values in any of them.
- `pageEvents[] {path, lang, ref, at}` — real local analytics, capped
  at 5,000, no IP/user-agent.
- Articles gain `scheduledAt`, `reviewNote`; social posts gain
  `origin` (`article-share`), `reviewNote`; calendar `date` may be
  `null` (مواضيع بلا موعد). Media uploads are files in
  `DATA_DIR/media`, not store records.

## Admin parity additions (2026-12-30)
- `settings.mail {from, replyTo, customerFrom, inboundAddress,
  notifyEmail, notifyOnNewRequest, apiKeyEnc, webhookSecretEnc}` —
  secrets AES-256-GCM encrypted (key derived from `SESSION_SECRET`),
  never returned unmasked. `settings.publishing.executor` — pinned
  executor name.
- `notifications[] {id, type, title, body, href, read, createdAt}`
  (cap 500), `mailEvents[] {id, type, providerId, to, from, subject,
  requestRef, error, at}` (cap 200),
  `mcpKeys[] {id, name, client, preset, hash, prefix, createdAt,
  expiresAt, revokedAt, lastUsedAt}` — new SQLite `documents`
  collections, migrated/seeded empty on existing databases.
- `requests[].messages[] {id, direction in|out, from, to, subject,
  body, providerId, status, error, at}` — email thread.
- `pageEvents[]` gains `utm {source, medium, campaign}` + `refParam`.

## Content ops collections (2026-12-31)

- `settings.contentGuides{blog,blog_social,social}` — versions[]
  {version, body, note, at} + optional proposed draft.
- `contentRuns[]` — {stream, status, origin, title, report, error,
  createdAt}, capped 300.
- `shareLinks[]` — {code, path, source, medium, campaign, clicks,
  createdAt, lastClickAt}; one per page+channel.
