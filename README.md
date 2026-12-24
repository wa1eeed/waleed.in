# waleed.in

Personal CV website for **Waleed Al Harbi**. Static, bilingual (EN/AR), no build step.
Every image (profile photo + company logos) is embedded as Base64 — no external assets.
A built-in **Export PDF** button produces an ATS-friendly, text-selectable resume via the browser print dialog.

## Structure
```
index.html      # auto-detects browser language → /en or /ar
en/index.html   # English
ar/index.html   # Arabic (RTL)
404.html        # redirects to home
CNAME           # custom domain (waleed.in)
.nojekyll       # disable Jekyll on GitHub Pages
```

## Deploy (GitHub Pages)
```bash
git clone https://github.com/wa1eeed/waleed.in.git
cd waleed.in
# unzip the site files here, then:
git add .
git commit -m "Publish CV site"
git push origin main
```
Repo → **Settings → Pages → Source: Deploy from a branch → main / root**.
GitHub reads `CNAME` and serves https://waleed.in.

## DNS (at the waleed.in registrar)
| Type | Name | Value |
|------|------|-------|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | wa1eeed.github.io |

Then enable **Enforce HTTPS** in Pages settings.

## Server later
Upload the whole folder to any web root; keep the structure so `/en` and `/ar` resolve.

## Development 2026-12-24 (through NX Engineering Core)
- Project linked in Core as `waleed-in`; service request pipeline distributed by technical-lead to design, frontend, copy/product, landing/SEO, QA and documentation experts. Cybersecurity deferred per owner.
- CV content installed EN/AR with exact facts, then wording improved: selective executive roles and strategic partnerships, no job-seeker tone.
- NX Solutions section added in CV pattern. NX Orbit replaces the removed logistics project card.
- Smart assistant and its external worker/key setup removed entirely from site and repo. No secrets in repo.
- Three classified gateways: partnership / executive role / cooperation. Form opens classified email and stores a local prototype copy only.
- Admin subset at `/admin/`: overview, commands, blog, social, content calendar, requests (contact submissions), messages. MCP/traffic settings are tabs inside blog/social/calendar. Excluded: opportunities, tenders, landing pages, affiliates.
- Live vs prototype: public site, gateways and mailto form are live static. Admin is a static prototype shell, clearly labelled, with no fake live data; live visitors/requests/blog/social/calendar/messages require NX Orbit backend connection and authentication.
- Rename decision (owner, 2026-12-24): product renamed to **NX Orbit** (business stays in orbit around its market). Applied across waleed.in EN/AR/admin/docs/meta via NX Engineering Core team-leader distribution (copy, design/SEO, frontend, QA, documentation). Historical note: formerly called Business Hub. nx.sa live product pages not renamed in this change; wider rename is a separate owner decision.
- Deploy: push to main, GitHub Pages serves. Verify EN/AR home, gateways, LinkedIn, NX logo, /admin/ panels, mobile layout, no assistant remnants.
- Completion pass 2026-12-24 (Core pipeline, team-leader distribution): live verification found waleed.in still serving the old nginx version, not this repo's main; see `docs/BACKEND-AND-DEPLOYMENT.md` for the exact owner deploy step. Admin is now a complete API client with auth gate, functional panels/tabs and honest empty states; contact form delivers classified mailto today and POSTs to a configured endpoint when present, with mailto fallback; analytics hook is opt-in via config and honors Do Not Track. Meta/JSON-LD corrected to 12+ years with LinkedIn/NX sameAs; Arabic NX Orbit card description corrected; project anchor renamed to `#nx-orbit`.

- Expert-fix pass 2026-12-24: site.js null guards (share/nav no longer crash on home/projects), CARZ dates aligned to CV source (Jul 2022–Sep 2025), education institutions restored (Heriot-Watt; University of New Brunswick, Canada), counters 12+ and 3,000+ sourced metrics, selective wording, AA muted colour, 44px targets, mobile nav retained, dark-mode develop sections, llms.txt, x-default hreflang.
