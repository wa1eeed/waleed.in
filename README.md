# waleed.in

Personal executive website for **Waleed Al Harbi** — bilingual (EN/AR, RTL for
Arabic), static HTML/CSS/JS, no build step. Purpose: network building,
collaboration relations, selected executive roles, business cooperation and
strategic partnerships, positioned as an entrepreneur and company founder —
selective, never job-seeker tone.

## Deployment truth (owner-corrected 2026-12-25)

- The site is hosted on the **owner's own server** (the same server as his
  other NX properties), served through **Coolify**.
- This GitHub repo (`wa1eeed/waleed.in`) is the source of truth for code.
  Merging to `main` does **not** publish by itself.
- **Owner deploys:** after a merge to `main`, the owner runs the deploy for
  the waleed.in application in Coolify on his server. That is the whole
  publish step — no DNS changes, no third-party static hosting.
- Domain/DNS and mail are the owner's existing setup and are not managed by
  this repo; nothing here should instruct changing them.
- After each deploy, verify EN/AR home, CV and projects pages, gateways,
  LinkedIn link, NX logo, `/admin/` panels and mobile layout.
  **Owner visual judgment is acceptance** — no visibility claim before his
  verdict on the deployed surface.

## Structure

```
index.html            # language redirect → /en/ or /ar/
en/index.html         # English home (gateways, NX Solutions, timeline)
en/cv/index.html      # English CV
en/projects/index.html# English projects
ar/index.html         # Arabic home (RTL)
ar/cv/index.html      # Arabic CV (RTL)
ar/projects/index.html# Arabic projects (RTL)
admin/index.html      # NX Orbit subset admin (prototype / API client, below)
404.html              # not-found page
assets/css|js|img     # styles, scripts, images (incl. real NX logo file)
assets/*.vcf, *.pdf   # contact cards and CV PDF
assets/js/config.js   # public endpoints config (no secrets, browser-visible)
docs/                 # backend + deployment documentation
llms.txt              # AI-answer summary (GEO)
robots.txt, sitemap.xml
deploy.sh             # helper: commit/push to main, then owner deploys in Coolify
```

## Current content (latest update, 2026-12-24)

- **CV installed EN/AR** (CV pages; home timeline is a shortened summary)
  from the owner's latest CV file with exact facts
  (12+ years; 3,000+ total-loss backlog cleared in one year; decision latency
  cut 20%; CARVO CEO from Jan 2026, CARZ Jul 2022–Sep 2025, Sky Innovation,
  MEDGULF, Al Rajhi Takaful; partnerships ELM, SDAIA, Absher, Nafath,
  Tawuniya, Bcare, Lean Technologies; MBA in progress at Heriot-Watt;
  B.Sc. Electrical Engineering, University of New Brunswick, Canada),
  then wording improved for selective executive/partnership positioning.
- **NX Solutions section** (EN/AR home) in the same CV pattern: Saudi technology company
  founded and led by the owner (nx.sa), owned platforms NX Orbit, iSales,
  Ameen PayOne and an advertiser/creator video marketplace. Real NX logo
  file used as-is, never redrawn.
- **NX Orbit** is the product name on this site (owner decision 2026-12-24;
  historical note: formerly called Business Hub). Self-running business
  website/platform; compliance alerts and tender opportunities are two
  independent capabilities, never merged into one claim. The rename applies
  to waleed.in only; generalizing it to nx.sa is a separate owner decision
  and nx.sa pages/pricing were not touched.
- **Deleted entirely:** the smart assistant and its external worker/API-key
  setup, and the NX-LAM project card. No assistant feature, Gemini
  integration or NX-LAM card exists in the site; those names appear only
  in deletion/historical notes like this one. No secrets in repo.
- **Three classified gateways** (EN/AR home): strategic partnership /
  executive role / business cooperation, feeding a classified contact form.
- **Contact form:** delivers, once the owner deploys current `main` in Coolify, as a classified email to w@waleed.in
  (intent in subject, visitor address for reply). If `contactEndpoint` is
  configured in `assets/js/config.js`, it POSTs JSON first and falls back
  to email on failure, saying so.
- **Analytics:** nothing is sent until `analyticsEndpoint` is configured;
  then pageview/gateway/contact events post via sendBeacon, honoring
  Do Not Track (`navigator.doNotTrack === "1"`), sending path, referrer
  and query parameters for source attribution.

## Admin subset (`/admin/`) — prototype / API client

NX Orbit dashboard subset for this personal site only: overview, commands,
blog, social media, content calendar, requests (contact-form submissions)
and messages. MCP/traffic settings are tabs inside the blog, social and
calendar panels — there is no standalone settings page. Excluded by design:
opportunities, tenders, landing pages, affiliates.

Honest state: the admin is a static **API client prototype with an auth
gate**, honest empty/unconnected states and no fake live data. Its
MCP/traffic tabs are descriptive notes and the commands panel is read-only
until a backend exists; `mcpEndpoint` is reserved config, not yet wired. Live visitors,
requests, blog, social, calendar and messages require a personal NX Orbit
backend (separate tenant/instance, never nx.sa production data) plus owner
login, then filling `apiBase` in `assets/js/config.js`. Contract details:
`docs/BACKEND-AND-DEPLOYMENT.md`.

## SEO / AEO / GEO and accessibility

- Meta/Open Graph/Twitter cards and JSON-LD Person (12+ years) on all
  pages; LinkedIn/NX Solutions `sameAs` on EN/AR home. hreflang with
  x-default (CV/projects x-default currently points to EN home),
  sitemap, robots (admin disallowed), `llms.txt` for AI answers.
- Tajawal applied across the developed surfaces; AA contrast and 44px
  targets on gateways, form, admin and main navigation (some legacy
  modal/share controls are smaller — known, not yet resized). RTL layout,
  mobile navigation retained, dark-mode sections, and
  `prefers-reduced-motion` respected by counters/gallery/animation.

## How this was built (per-expert, through NX Engineering Core)

Development ran through NX Engineering Core: the project is linked in Core
as `waleed-in`, the team leader distributed each service request to experts
by specialty, and evidence was recorded in Core. Cybersecurity was deferred
by owner decision. Roles across the 2026-12-24 rounds:

- **Team leader:** distribution, evidence gates, documentation continuity.
- **Design:** light premium identity, Tajawal, real NX logo, stat cards,
  executive timeline, reveal animation, interactive gateways.
- **Frontend:** static EN/AR pages, gateways + classified form, admin subset
  panels/tabs, site.js crash fixes (share/nav null guards).
- **Copy/content:** CV facts exact EN/AR, selective positioning, NX Solutions
  and NX Orbit copy, Arabic description corrections.
- **SEO/AEO/GEO:** meta/JSON-LD/hreflang/sitemap/robots/llms.txt.
- **QA:** broken-link and remnant checks (no assistant/Gemini/NX-LAM),
  AA/44px/RTL/reduced-motion verification.
- **Documentation:** this README and `docs/`, updated in the same change as
  the work they describe; deferred items documented as deferred, never done.

Merged rounds: PR #1 (site development), PR #2 (expert polish), PR #3
(NX Orbit rename), PR #4 (admin API client, contact delivery, analytics),
PR #5 (expert fixes), PR #6 (documentation corrected to latest state),
PR #7 (radical redesign: dock navigation + experience journey).

## Radical redesign (owner feedback, 2026-12-25)

Owner disliked the experience presentation and main menu; UX, design and
creativity experts radically redesigned both through NX Engineering Core
(team leader distribution; cybersecurity deferred):

- **Floating glass dock navigation** replacing the top bar: Profile,
  Projects, Experience, NX Solutions, CV, Contact with scroll-spy active
  state; on mobile it becomes a bottom dock within thumb reach.
- **Experience journey** replacing the stacked timeline: company chapters
  with real company logos and dates as accessible tabs (arrow-key
  navigation), one large story stage per chapter, prev/next arrows,
  progress rail and chapter counter. No-JS fallback keeps the full list.
- Sources chosen from the Core registry (free/license-clear, owner D70),
  patterns re-implemented natively, no code copied: Radix UI Primitives
  (MIT, tabs/navigation accessibility), shadcn/ui (MIT, design tokens),
  Tabler Icons (MIT, one icon family), Vercel web-interface guidelines
  (MIT, keyboard/forms), Emil Kowalski motion guidance (MIT, duration and
  interruption), make-interfaces-feel-better (MIT, hierarchy/spacing).
- Tajawal, light premium, NX blue accent, real NX logo, AA, 44px targets,
  RTL, reduced motion, dark mode. CV facts, NX Solutions, NX Orbit,
  gateways and admin subset unchanged.

## Pending

1. **Owner Coolify deploy** of latest `main` on his server, then his visual
   verdict (acceptance).
2. Personal NX Orbit backend host + owner login to make `/admin/` live
   (`apiBase` in `assets/js/config.js`).
3. Owner decision on generalizing the NX Orbit name to nx.sa (separate).
