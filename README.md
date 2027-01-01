# waleed.in — Waleed Al Harbi's global headquarters

An English-only public personal platform (Arabic admin workflow and stored drafts preserved) built from zero: public site,
admin panel (content calendar, blog, social, statistics, requests/inquiries,
settings), and a machine-readable layer for AI search engines
(`llms.txt`, `llms-full.txt`, `resume.json`, Schema.org JSON-LD).

Approved concept (2026-12-29, v2.0.0): a capabilities showcase on
Concept G2, updated 2026-12-31: five areas of expertise (Trust &
Compliance across KYC/KYB/KYA, Payments and Open Banking, Regulated-Sector
Platforms, AI Operations Automation, and Agentic Economy and
Agent-Ready) with living simulations, sector depth across ten sectors
as context (never a service catalogue), live projects (NX, Orbit,
Business Hub, NX Trust, NX Agent-Ready), a blog
authority engine with automated distribution behind an approval gate,
FAQ with answers from published site information, formal selective opportunity doors + fit-checker, MCP public/private
faces, and a QR contact card. No public CV, employer names, job titles
or employment achievements; public site English only. His photo
appears only as the favicon, social share image, and admin login
photo (2026-12-30 exceptions), never in the public interface; it
is not displayed in these docs.
Preview: set the environment variables below, then `node server.js`
→ http://localhost:4173/en/ (admin /admin/). Tests:
`node test/run.js` (103) and `node test/browser-check.js` (36).

**Status: local preview only.** Nothing here is pushed to
`github.com/wa1eeed/waleed.in` or deployed to Coolify until Waleed approves
the preview and that batch explicitly. See `docs/REPLACEMENT.md` for the
exact replacement procedure.

## Run locally

Requires Node.js 18+ (no dependencies to install).

```bash
cd site
node server.js
# Public site:  http://localhost:4173/en/  (/ar/* 301-redirects to /en/*)
# Admin panel:  http://localhost:4173/admin/
```

Admin credentials are set via Coolify environment variables.
For local preview, set the same variables in your shell first.

## Tests (local only, never touch live systems)

```bash
node test/run.js            # 75 checks: pages, SEO files, form→inbox,
                            # admin workflows, publish gate, QR decode
node test/browser-check.js  # headless Chrome: screenshots 1440+390,
                            # console errors, overflow, contrast, clicks
node test/motion-capture.js # hero motion proof video/GIF + reduced-
                            # motion still, into screenshots/
```

The browser check expects the preview server running on port 4173.

## Environment variables

| Variable | Default (preview) | Purpose |
| --- | --- | --- |
| `PORT` | `4173` | Port the server listens on (Coolify sets this) |
| `SITE_URL` | `https://waleed.in` | Canonical base URL for SEO files |
| `ADMIN_USERNAME` | — | Admin login username, set via Coolify environment variables (legacy `ADMIN_USER` also read) |
| `ADMIN_PASSWORD` | — | Admin login password, set via Coolify environment variables |
| `SESSION_SECRET` | — | Signs the admin session cookie, set via Coolify environment variables |
| `DATA_DIR` | `./data` | Where the JSON data store lives (mount a volume in production) |

No secrets are stored in this repository. Production values belong in
Coolify environment variables.

## What is stubbed or simulated in preview

- **Social publishing**: approval → schedule → publish flow works, but the
  final step is labelled "published (preview simulation)". No platform is
  linked, no token exists, nothing leaves the machine.
- **Statistics**: seeded demo numbers, clearly flagged in the admin UI.
- **Email**: the contact form writes to the admin Requests inbox only.
  No email is sent.
- **MCP connector / FAQ**: the `/en/faq/` page and machine-readable
  files are live in the build; the public MCP connector itself is a later
  phase after launch approval.
- **Social handles**: Instagram `@ww.o` is set; X and LinkedIn are empty
  settings shown as "handle to be added" — never invented.
- **Photo**: postponed out of the interface by Waleed (2026-12-29)
  until the design is finished. Exception granted 2026-12-30: the
  photo is used only as the site favicon — as supplied, inside
  its circular frame exactly as-is — and the
  1200x630 social share image, and on the admin login form —
  not in hero or public pages, and not displayed in docs.
  Public interface is English only; every `/ar/*` URL 301-redirects to its `/en/*` equivalent. Admin remains Arabic. Three hero
  concepts for direction choice live in `preview/concepts/`.

## Structure

```
server.js            HTTP server, routing, admin API, SEO/AEO/GEO files
lib/content.js       Single source of truth (from the general CV), ar+en
lib/views.js         Server-rendered public pages
lib/i18n.js          UI strings
lib/store.js         JSON data store + seed (demo data clearly marked)
lib/qr.js            Dependency-free QR encoder for the contact card
public/              CSS, JS (vendored GSAP/ScrollTrigger/Lenis),
                     self-hosted Tajawal fonts, share image, CV PDF
test/                Local test suites + motion-proof capture
docs/                Architecture, API, data model, admin workflows,
                     design/motion, SEO/AEO/GEO, replacement, decisions
Dockerfile           Coolify-ready image (port from env, data volume)
```

## Deploy shape (when approved)

This folder is designed to become the entire contents of the
`wa1eeed/waleed.in` repository and deploy as the existing Coolify
application named `waleed.in`. No `CNAME` or `.nojekyll` is needed:
Coolify routes the domain to the container; those files only matter for
GitHub Pages. See `docs/REPLACEMENT.md`.

## Documentation rule

Documentation is continuous and first-class: every addition or change
is documented in the same work — README, CHANGELOG, and the relevant
doc under `docs/` — before a batch is reported. Standing instruction
from Waleed, 2026-12-29; see `docs/DECISIONS.md`.
