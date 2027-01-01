# Architecture

## Overview

One Node.js process, zero external dependencies, server-rendered English-only public
pages, and a single-page admin panel talking to a JSON API. Operable by one
person; deployable on Coolify as a single container.

```
Browser / AI crawler / agent
        │
   server.js ── public pages (SSR, ar/en, RTL/LTR)
        │     ── SEO/AEO/GEO files (sitemap, robots, llms, resume.json)
        │     ── contact form → requests inbox
        │     ── /admin/ SPA + /api/admin/* (cookie session)
        │
   lib/store.js ── DATA_DIR/waleed.db (embedded SQLite, seeded on first run)
```

## Source of truth

`lib/content.js` holds every public fact about Waleed, in Arabic and
English, taken from the general CV
(`Waleed_Al_Harbi_CV_EN_Final_v5_2.pdf`). Public pages, `llms.txt`,
`llms-full.txt`, `resume.json`, and Schema.org JSON-LD are all generated
from it, so the human site and the machine layer can never disagree.
Editable operational settings (focus status, profile fields, social
handles, SEO defaults) live in the store and are managed from the admin
Settings hub; they feed the hero copy, QR card, vCard, and footer.

## Data model (store collections)

| Collection | Fields (essence) | Workflow states |
| --- | --- | --- |
| `settings` | focus, profile, social handles, SEO defaults, connection placeholders | focus: leadership / building / visibility |
| `calendar` | title, titleAr, channel, date, pillar, notes | idea → drafting → review → scheduled → published |
| `articles` | slug, lang, title, summary, body, pillar, SEO/AEO fields, FAQ | draft → review → scheduled → published → archived |
| `social` | channel, text, per-platform variants, scheduledAt, approval stamps | idea → drafting → review → approved → scheduled → published_simulated |
| `requests` | ref, intent, name, org, email, phone, message, notes[] | new → reviewing → replied → closed / archived |
| `statsDemo` | seeded demo statistics, flagged `demo: true` | — |

Seeded records carry `demo: true` and are labelled in the UI. They are
never presented as real numbers or real people.

## Production data path — embedded SQLite (decided 2026-12-29)

The database is **embedded SQLite** via Node's built-in `node:sqlite`
(`DatabaseSync`, zero external dependencies, Node >= 22.13 — the
Dockerfile's `node:22-alpine` tracks latest 22.x where it is unflagged).
The file is `DATA_DIR/waleed.db`; in production `DATA_DIR=/app/data` on a
Coolify **persistent volume**, so content, requests, settings and page
events survive redeploys and container rebuilds. WAL journaling with
`synchronous=FULL`; every `save()` is one transaction. A legacy
`db.json` next to it is imported once on first boot, then renamed
`db.json.imported`. Media uploads stay as files in `DATA_DIR/media` on
the same volume.

Why not Coolify PostgreSQL: provisioning it through the available
tooling does not return a verifiable connection URL/hostname, and the
app has no async pg driver — an embedded database on the persistent
volume is a real, verifiable database for a one-person site, honestly
documented as such. If multi-instance hosting is ever needed, replace
`lib/store.js` behind the same synchronous `load()` / `save()` shape;
the schema in `docs/DATA-MODEL.md` maps to tables directly.

Binary assets (9 woff2 fonts + photo favicon/OG images in `public/img/`) travel in the repo
as base64 text (`*.b64`) because the GitHub publish path is text-only;
the Dockerfile decodes them at image build, and
`node scripts/decode-assets.js` does the same after a fresh clone.
Originals are gitignored; decode is sha256-verified in tests.

## Security notes

- Admin session: HMAC-signed HttpOnly cookie, `SameSite=Lax`, secret from
  `SESSION_SECRET`. Credentials are set via Coolify environment variables; the
  server refuses to start without them.
- Contact form: honeypot field, per-IP rate limit, server-side validation.
  Submissions are stored locally; no email or webhook fires in preview.
- Social publishing is approval-gated in code: approve (from review only)
  → schedule (from approved only) → publish (from scheduled only), and in
  preview the publish step is a labelled simulation.
- Blog publish gate in code: SEO title/description, answer-first summary,
  at least two FAQs, and a substantive body are required before an article
  can be scheduled or published.
- No secrets in the repository; `.env.example` documents names only.

## SEO / AEO / GEO

- Semantic HTML, English canonical URLs (no hreflang), Open Graph and
  Twitter cards with a 1200×630 share image.
- Schema.org JSON-LD: `Person`, `WebSite`, `ProfilePage`, `BreadcrumbList`,
  `FAQPage`, `Article`, `ItemList` (ventures).
- Answer-first summary boxes and FAQ blocks on home, sector, and article
  pages (AEO). Entity-consistent naming — "Waleed Al Harbi", roles, and
  ventures spelled identically everywhere (GEO).
- `/llms.txt` and `/llms-full.txt` for AI search engines; `/resume.json`
  (JSON Resume shape) generated from the same source of truth.
- `/sitemap.xml` with language alternates, `/robots.txt` (admin and API
  disallowed, AI files advertised), `/humans.txt`.

## Design and motion

"Riyadh → the world" living stage: dark ink hero, enormous bilingual
kinetic typography, interactive orbit canvas,
directed motion with vendored GSAP + ScrollTrigger + Lenis. Full art
direction, motion choreography, tokens, licences, reduced-motion and
performance budget: `docs/DESIGN-MOTION.md`. The first preview's
static hero was rejected by Waleed and replaced; on 2026-12-29 he
rejected the design as a whole, postponed his portrait out of the
interface, and set English as the default interface — direction is
being re-chosen from `preview/concepts/`; see `docs/DECISIONS.md`.

## Documentation

Continuous, first-class, updated in the same work as every change
(standing instruction, 2026-12-29): `README.md`, `CHANGELOG.md`,
`docs/ARCHITECTURE.md`, `docs/API.md`, `docs/DATA-MODEL.md`,
`docs/ADMIN.md`, `docs/DESIGN-MOTION.md`, `docs/SEO-AEO-GEO.md`,
`docs/REPLACEMENT.md`, `docs/DECISIONS.md`.

## 2.0.0 architecture (approved concept)
Public routes `/{en,ar}/`, `capabilities/[/{trust,money,platforms,agentic,agent-ready}/]`,
`projects/`, `blog/[/{slug}/]`, `partner/`, `agent/`, `contact/`.
Old URLs 301: cv/work-with-me→partner, ventures→projects,
expertise→capabilities (mapped per sector), ideas→blog. Content source
of truth is `lib/content.js` (capabilities/sectors/expertiseFields/projects/doors, no employer
or job-title data); `lib/agent.js` deterministic retrieval + fit-check;
`lib/mcp.js` JSON-RPC MCP public/private; store seed v2 with safe
migration (requests never wiped). Admin workflow retained.
