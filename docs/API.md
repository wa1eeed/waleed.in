# API and endpoints

## Public

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/` | Redirect to `/en/` or `/ar/` by `Accept-Language` |
| GET | `/{en,ar}/` | Home |
| GET | `/{en,ar}/ventures/` | Ventures as evidence stories |
| GET | `/{en,ar}/expertise/` and `/{en,ar}/expertise/{sector}/` | Sector expertise (insurance, logistics, automotive, financial, ai) |
| GET | `/{en,ar}/ideas/` and `/{en,ar}/ideas/{slug}/` | Blog (published articles only) |
| GET | `/{en,ar}/work-with-me/` | Opportunity paths |
| GET | `/{en,ar}/cv/` | Structured CV + PDF download |
| GET | `/{en,ar}/contact/` | QR business card + contact form |
| GET | `/{en,ar}/agent/` | Agent / machine-readable layer explanation |
| GET | `/waleed-al-harbi.vcf` | Downloadable contact card (Apple/Android) |
| GET | `/contact-qr.svg` | QR code encoding a compact vCard, generated from settings |
| GET | `/sitemap.xml`, `/robots.txt`, `/humans.txt` | Crawler files |
| GET | `/llms.txt`, `/llms-full.txt` | AI search engine profile |
| GET | `/resume.json` | Machine-readable profile (JSON Resume shape) |
| GET | `/health` | `{ "ok": true }` for Coolify health checks |
| POST | `/api/contact` | Contact form → admin inbox. Body: `intent`, `name`, `org`, `email`, `phone`, `message`, `lang`, honeypot `website`. Returns `201 { ok, ref }` or `400 { errors[] }`. No email is sent. |

Permanent redirects from the old static site: `/en/projects/` →
`/en/ventures/`, `/ar/projects/` → `/ar/ventures/`, `/projects/` →
`/en/ventures/`, `/cv/` → `/en/cv/`,
`/assets/Waleed-Al-Harbi.vcf` → `/waleed-al-harbi.vcf`,
`/assets/Waleed-Al-Harbi-CV.pdf` → `/Waleed_Al_Harbi_CV_EN_Final_v5_2.pdf`.
`/en/`, `/ar/`, `/en/cv/`, `/ar/cv/` keep their addresses.

## Admin (cookie session required)

Login: `GET/POST /admin/login` (form). Panel: `GET /admin/`.
All API routes below are under `/api/admin` and return `401` without a
valid session cookie.

| Method | Path | Purpose |
| --- | --- | --- |
| POST | `/logout` | Clear session |
| GET/PUT | `/settings` | Focus status, profile, social handles, SEO defaults |
| GET | `/statistics` | Demo statistics + live request counts by intent |
| GET/POST | `/calendar`, PUT/DELETE `/calendar/{id}` | Content calendar topics |
| GET/POST | `/articles`, PUT/DELETE `/articles/{id}` | Blog; publish gate enforced on create/update |
| GET/POST | `/social`, PUT/DELETE `/social/{id}` | Social posts with per-platform variants |
| POST | `/social/{id}/approve` | review → approved (approval gate) |
| POST | `/social/{id}/schedule` | approved → scheduled |
| POST | `/social/{id}/publish-simulated` | scheduled → published_simulated (preview only, labelled) |
| GET | `/requests?status=&intent=&q=` | Requests inbox with filters/search |
| GET/PUT | `/requests/{id}` | Detail / status workflow |
| POST | `/requests/{id}/notes` | Add internal note |

Errors return `400 { errors: [...] }` with plain Arabic messages the panel
shows as-is.

## 2.0.0 APIs and MCP
- `POST /api/agent {message,lang}` → `{answer,intent,suggestions[]}`;
  refuses salary/price/acceptance commitments, hands off to contact.
- `POST /api/fit {text,lang}` → `{matches,profile,summary}`.
- `POST /api/contact` intents: venture, market-entry, transform,
  collaboration, media (legacy intents mapped).
- MCP public `POST /mcp/public` (JSON-RPC): get_capabilities,
  get_projects, search_blog, get_partnership_paths, submit_request
  (requires `confirm:true` after summary). `GET /mcp/public` descriptor.
- MCP private `POST /mcp/private`: Bearer `MCP_PRIVATE_TOKEN` (env
  only; unset → 503, wrong → 401). Tools: create_article_draft
  (forced draft), update_article, publish_article (gate enforced),
  schedule_social (always review — approval gate), list_requests,
  update_now_log, set_status. No secrets in repo.

## NX-copy admin additions (2026-12-29)
- `GET /api/admin/system` — connection status for «الذكاء الاصطناعي
  والربط» and MCP settings: endpoints, enable switches, tool lists,
  `privateTokenConfigured` / `apiKeyConfigured` booleans only (secret
  values never returned), channel handles, counts.
- `PUT /api/admin/settings` — partial per-tab saves; sections
  `profile/social/seo/focus/nowLog/mcp/ai/publishing`. Server forces
  `ai.guardrails.noCommitments`, `ai.guardrails.approvalGate` and
  `publishing.approvalRequired` to true; MCP disabled-tool names are
  filtered to known tools; share channels filtered to x/linkedin/
  instagram. Secrets are never accepted.
- `POST /api/admin/articles/{id}/approve` (review/draft → published or
  scheduled, gate enforced), `/return {note}` (→ draft with note),
  `/share {channels}` (published only → share posts in social review).
- `POST /api/admin/social/{id}/return {note}` (→ drafting with note).
- `GET /api/admin/statistics` — demo block (flagged) plus `real`:
  pageViews30d/total, topPages, sources, days14, requests by
  intent/status, articles/social/calendar by status. Page events are
  recorded server-side on public GET pages (path/lang/referrer host).
- `GET/POST/DELETE /api/admin/media` — built-in `public/img` images
  plus uploads (image data URL, ≤3 MB) stored in `DATA_DIR/media`,
  served at `GET /media/{name}`.
- MCP switches enforced: disabled surface → 503; disabled tool hidden
  from `tools/list` and refused on `tools/call`.
