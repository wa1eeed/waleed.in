# Publish runbook — waleed.in 2.0.0 (prepared 2026-12-29, NOT executed)

Waleed approved the site and asked to prepare the publish batch
(«اعتمد الموقع، جهز دفعة النشر»). Preparation is complete; **nothing
external has been executed**: no push, no tag, no Coolify change.

## Verified current state (read-only, 2026-12-29 ~22:27 Asia/Riyadh)

- GitHub `wa1eeed/waleed.in`, default branch `main`, head
  `cb3499b08e6d3b514b83e59f184225b223ab21ef` (merge PR #14, restore
  pre-Muse version). Root: `.nojekyll`, `404.html`, `CNAME`,
  `README.md`, `ar/`, `assets/`, `assistant/`, `deploy.sh`, `en/`,
  `index.html` — the old static site.
- Coolify application `waleed.in`
  (uuid `w10q9jf04b9yutom8v2kx8oq`, project `jfe8kpkjg75pjftb3pvzekwx`,
  environment production `yx5jx8tp6a6l62anqhueeuzr`):
  fqdn `https://waleed.in`, repo `wa1eeed/waleed.in`, branch `main`,
  commit HEAD, **build_pack `static`** (nginx:alpine), ports_exposes
  `80`, health check disabled, status `running:unknown`, container
  present, **zero environment variables set**, last deployment
  finished 2026-12-25 on `cb3499b`.

## Package (becomes repo root) — 52 text files, ~1.45 MiB

Exact list: `../PUBLISH-MANIFEST.txt` (regenerated 2026-12-29, secrets
scan clean, zero non-text files). Included: `.dockerignore`,
`.env.example`, `.gitignore`, `CHANGELOG.md`, `Dockerfile`, `README.md`,
`data/.gitkeep`, `docs/` (9), `lib/` (7), `package.json`, `public/`
(css 2, fonts licence + 9 `.woff2.b64`, img favicon + `og.png.b64`,
js 3 + vendor 6), `scripts/decode-assets.js`, `server.js`, `test/` (3).
Excluded: `preview/`, `screenshots/`, local `data/` contents (SQLite db,
legacy JSON, media), the 10 binary originals (fonts + og.png — they
travel as `.b64` text because the GitHub connector push is text-only;
Dockerfile decodes at image build, sha256-verified in tests),
`node_modules/`, `.env`, CV PDF/portrait (`../private-assets/`).

## Pre-publish fixes applied during preparation

- Production fail-closed: server exits if `ADMIN_PASSWORD` or
  `SESSION_SECRET` is unset under `NODE_ENV=production` (preview
  defaults exist only outside production; no real credential in repo).
- CV PDF + portrait removed from `public/` (not served, not in repo).
- `.gitignore`/`.dockerignore` cover preview, screenshots, data, env.
- Secrets scan of package: no keys/tokens/private keys. The phone
  number appears in source only as the vCard payload (public by design
  via QR). `.env.example` holds placeholders only.
- **Database prepared**: embedded SQLite (`node:sqlite`, zero deps,
  Node >= 22.13) at `DATA_DIR/waleed.db`, seeded/migrated on boot,
  legacy `db.json` imported once if present. Production requires the
  persistent volume at `/app/data` (below) — without it data would not
  survive redeploys. Coolify PostgreSQL was rejected honestly:
  provisioning returns no verifiable connection URL/hostname and the
  app has no pg driver (see `docs/ARCHITECTURE.md`).
- `/health` returns `preview: false` under `NODE_ENV=production`
  (plus `version: 2.0.0`, `database: "sqlite"`); package version 2.0.0.
- Verified: `node test/run.js` 136/136 (persistence across process
  restart, legacy import, schema/indexes, base64 sha256),
  `node test/browser-check.js` 73/73, and a production-mode boot of the
  exact package copy (binaries absent → decoded by the Dockerfile
  step) with dummy env: `/health` preview:false, DB created, contact
  request written, process restarted, request still present. Docker
  CLI unavailable locally; image build verified by construction
  (node:22-alpine, base64 decode step, `DATA_DIR=/app/data`, VOLUME,
  HEALTHCHECK wget `/health`); first real build happens in Coolify.

## Waleed's steps (only he can do these)

In Coolify → project waleed.in → application waleed.in →
Environment Variables, add (values he invents, never in chat):
`ADMIN_PASSWORD` (strong), `SESSION_SECRET` (long random),
`SITE_URL=https://waleed.in`, `MCP_PRIVATE_TOKEN` (long random),
optionally `ADMIN_USER=admin`, `PORT=4173`, `DATA_DIR=/app/data`.
Tell فارس when done. Nothing else — the persistent volume at
`/app/data` can now be added by فارس via the Coolify MCP
(`list_storages` / `manage_storage` allowlisted 2026-12-29), before
the first deploy, so the SQLite database lands on it from boot one.

## فارس's steps (after Waleed's env + explicit go for the batch)

1. Archive tag on current head: `archive-static-site-2026-12-29`
   at `cb3499b` (plus history already preserves everything).
2. One replacement commit deleting every old file and adding the
   package as repo root. Message:
   `Replace static site with waleed.in 2.0.0 capabilities platform`
   Push to `main` — **an approval card will appear; Waleed's spoken
   go-ahead is not the tap, warn him in the same breath**.
3. Coolify: add persistent storage mounted at `/app/data`
   (`manage_storage`), confirm env vars present (keys only), change
   build_pack `static` → `dockerfile`, ports_exposes `80` → `4173`,
   enable health check path `/health`, then deploy the same
   application. First boot creates + seeds `waleed.db` on the volume;
   `/health` must report `preview:false, database:"sqlite"`. This is
   the whole public site + admin + agent + MCP in one deploy.
4. Live verification on https://waleed.in (real browser + phone):
   `/`→`/en/`, `/ar/` RTL; capabilities four engines + simulations;
   projects; blog empty-state; partner doors + fit-checker; agent
   chat answers + commitment refusal; `POST /mcp/public` tools list;
   `/mcp/private` rejects without token; contact QR scan saves on
   real phone (Apple/Android), tap downloads `.vcf`; test form
   (marked test) arrives in `/admin/` requests then archived; admin
   login + calendar/blog/social/statistics/requests/settings;
   `/llms.txt`, `/llms-full.txt`, `/resume.json`, `/sitemap.xml`,
   `/robots.txt`; redirects `/en/cv/`+`/ar/cv/`→`/partner/`,
   `/en/projects/`→`/en/projects/` (new page) and old asset URLs;
   share preview title/image; no console errors; status toggle.
5. Report live with exact URLs; archive the test request.

## Rollback

Revert the single replacement commit, push, set Coolify back to
build_pack `static` + port `80`, redeploy. Old site returns exactly;
archive tag is the second net. Data volume is untouched by rollback.

## Known limits at launch (honest)

Blog has zero published articles (six drafts in admin); social
publishing simulated until platforms linked; statistics demo-marked;
agent is deterministic retrieval labelled preview; LinkedIn handle
pending from Waleed; photo out of the interface, favicon/share
only by his 2026-12-30 exception, not displayed in docs.

## Executed record — 2026-12-29 (live)

Waleed gave full authorisation to execute end to end, including setting
the admin password in Coolify environment variables. Executed:

- Archive branch `archive/old-static-site` created at old head
  `cb3499b08e6d3b514b83e59f184225b223ab21ef`.
- Replacement package (52 text files) pushed to `main` as one snapshot
  commit `a194c2ce4a8e17d81bc5ce16e6b451206b98998a`. The GitHub
  connector has no delete-in-snapshot or tree API, so the 35 old files
  not overwritten by the package were removed with per-file
  `delete_file` commits (README.md was overwritten by the package);
  final old-file removal commit
  `650b91a789c075a529213d7e6addefbce7a14b4c`. Repo root now contains
  only the new package. This per-file route triggered repeated system
  approval cards; Waleed objected — future replacements must use a
  single tree/commit route if one becomes available.
- Coolify (application `waleed.in`): persistent volume
  `waleed-in-data` mounted at `/app/data`; environment variables set in
  one bulk update (`ADMIN_PASSWORD`, `SESSION_SECRET`,
  `MCP_PRIVATE_TOKEN` generated crypto-random and stored only in
  Coolify, plus `SITE_URL`, `ADMIN_USER`, `PORT`, `DATA_DIR`);
  build_pack `static` -> `dockerfile`, ports_exposes `80` -> `4173`,
  health check enabled on `/health`.
- Deployment `nljhb2bi0to3nmnon7211bik` finished on commit `650b91a`.
- Live verification on https://waleed.in: `/health`
  `{ok:true, preview:false, version:"2.0.0", database:"sqlite"}`;
  `/` 302 -> `/en/`; en+ar home/capabilities/projects/blog/partner/
  agent/contact 200 with OG tags and viewport; `/llms.txt`,
  `/llms-full.txt`, `/sitemap.xml`, `/robots.txt`, `/resume.json`,
  `/contact-qr.svg`, `/waleed-al-harbi.vcf`, `/img/og.png` 200;
  `/en/cv/` and `/ar/cv/` 301 -> partner; old CV PDF path 301 ->
  `/en/partner/`; agent chat answered; `POST /mcp/public` tools/list
  returned 5 public tools; `/mcp/private` without token 401.
- Contact form test submission created request `W-1004`, visible in
  admin requests after login with the generated password; admin APIs
  for requests/calendar/articles/social/statistics/settings/system/
  media all 200 (6 draft articles, 0 published; MCP private token
  configured; AI key not configured; no social channel connected).
- Persistence proof: application restarted via Coolify (deployment
  `ahdxocj42cmfw4tvgscpq2dz` finished), `/health` still sqlite, and
  request `W-1004` was still present in the database; it was then
  archived. Headless browser check against the live site: 19/19
  (9 pages at 1440+390, no horizontal overflow, zero console errors).
- Honest stubs at launch: social publishing simulated until platforms
  are linked (no channel connected, X/LinkedIn handles pending); AI
  provider is a placeholder (no API key configured; agent answers from
  approved site content, labelled preview); analytics demo figures
  remain flagged alongside real local page-view counts; blog has zero
  published articles (six drafts).
- Admin password retrieval: Coolify -> project waleed.in ->
  application waleed.in -> Environment Variables -> `ADMIN_PASSWORD`.
  The value was never printed in chat, logs, or the repository.

## Polish pass deployed — 2026-12-30

Human copy rewrite en/ar, mobile UX fixes, page-order changes.
One push (`895c5e57f0af37410781ac2130c4e947b8249533`, 11 files),
one Coolify deploy (`dgpp86j5ubvqutn1shpqbj1l`, finished on that
commit). Live-verified https://waleed.in: en/ar home, capabilities,
projects, blog, partner, agent, contact, llms/llms-full/resume.json,
health preview:false sqlite, new copy present, zero em dashes on
home. Local proof before push: unit 136/136, browser 143/143
(every public page en+ar, 1440/390 screenshots, overflow
1440/390/360, tap targets >=44px at 360, zero console errors).

## Hero/pull-copy/expertise/favicon/SEO batch + Phase 1 — 2026-12-30

- Batch 1 push `654674d`, Coolify deploy `tblgjuz8gkbwehuej5vgxnuv`:
  hero hierarchy (name refined, headline dominant), pull copy,
  Areas of Expertise rename, photo favicon/share, SEO settings.
- Phase 1 push `ac4fb99`, Coolify deploy `tnrzvatymzduv81zibi7iuk1`:
  LLM agent layer with caps/rate limits and labelled preview
  fallback (no provider key in env yet), fit evaluator with open
  questions and classification, X @wwharbi, privacy/terms pages,
  MCP directory package. Live-verified: og-en/og-ar photo share
  images, /en/privacy/ 200, /api/fit matches, /api/agent answer.
- Tests 150/150. Browser sweep: hero/closing/partner en/ar
  1440+390 screenshots, no overflow, zero console errors.
