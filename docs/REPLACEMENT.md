# Replacing the live site — exact procedure

Decision (Waleed, 2026-12-29): delete all files in the
`github.com/wa1eeed/waleed.in` repository and rebuild from zero, as a full
replacement with safeguards. **This happens only after Waleed approves the
local preview and that batch explicitly.** Until then: no push, no Coolify
change.

## What replacing the repo removes

The old static site in full: `ar/`, `en/` (or equivalent static pages),
`assets/` (including the old vCard and CV PDF), `CNAME`, `404.html`, and
any other static files. The old content — including the CEO framing and
USA degree — goes with it, by design; the general CV is the new source of
truth.

## What must be preserved (and is, in this build)

- **Domain behaviour**: Coolify routes `waleed.in` to the application; the
  new container listens on `PORT` from the environment. `CNAME` and
  `.nojekyll` are GitHub Pages files and are **not** kept — Coolify does
  not need them.
- **vCard / QR card function**: scan-to-save contact on Apple and Android,
  now at `/waleed-al-harbi.vcf` + QR on `/{en,ar}/contact/`, with the old
  asset URL permanently redirected.
- **CV download**: the general CV PDF, with the old asset URL permanently
  redirected.
- **Old URLs**: `/en/`, `/ar/`, `/en/cv/`, `/ar/cv/` keep their addresses;
  `/en/projects/` and `/ar/projects/` permanently redirect (301) to
  `/en/ventures/` and `/ar/ventures/`.

## Procedure (after preview approval)

1. **Archive the old version first.** In the repo, tag the current head
   (e.g. `archive-static-site-2026-12-29`) and/or push it to an
   `archive/old-static-site` branch. The old site stays recoverable from
   Git history forever.
2. **Set production environment variables in Coolify** for the existing
   `waleed.in` application before deploying: `ADMIN_PASSWORD` and
   `SESSION_SECRET` (strong, unique), `SITE_URL=https://waleed.in`, and a
   persistent volume mounted at `/app/data` so the inbox and content
   survive redeploys.
3. **One replacement commit.** Delete every old file, add this folder's
   contents as the new repo root (Dockerfile included), commit as a single
   clearly-named replacement commit, and push to `main`.
4. **Deploy in Coolify** (the same application; build pack: Dockerfile).
   Tell Waleed plainly: this is the hub-and-site equivalent — the whole
   public site plus admin panel in one deploy.
5. **Live verification checklist** (on https://waleed.in, real browser):
   - `/en/` and `/ar/` render, RTL correct, no console errors.
   - `/en/projects/` 301-redirects to `/en/ventures/`.
   - Contact page QR scans on a real phone and saves the contact;
     tap-to-save downloads the `.vcf`.
   - A test form submission (marked test) arrives in `/admin/` requests,
     then is archived.
   - Admin login works with the production password; calendar, blog,
     social, statistics, requests, settings all open.
   - `/llms.txt`, `/resume.json`, `/sitemap.xml`, `/robots.txt` return
     the new content; share preview shows the new title/image.
   - Focus toggle in settings changes the home hero line.
6. **Rollback if anything is wrong**: revert the single replacement
   commit, push, redeploy in Coolify. The old static site returns exactly
   as archived; the archive tag remains as a second safety net.

## After launch (separate approvals)

- Fill real X and LinkedIn handles in admin Settings.
- Link social platforms for real publishing (tokens in Coolify env only),
  keeping the approval gate.
- Replace demo statistics with real measurement.
- Public MCP connector phase.

## 2.0.0 note
Replacement batch unchanged in procedure; content being replaced is now
the approved capabilities site. Old /cv/ URLs redirect to /partner/;
CV PDF is not served. Production env additionally needs
MCP_PRIVATE_TOKEN if the private MCP face is enabled.
