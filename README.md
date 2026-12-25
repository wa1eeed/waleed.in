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
  cut 20%; CARVO CEO from Jan 2026, CARZ Jul 2022–Sep 2025, Sky Innovation
  Jan 2019–Jun 2022 (CEO from Jan 2021), MEDGULF Feb 2017–Jan 2019,
  Al Rajhi Takaful Mar 2012–Jan 2014; partnerships ELM, SDAIA, Absher, Nafath,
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
- Design: FIQTOR design applied itself (below) — monochrome dark
  canvas + light toggle, system-ui/Unbounded, IBM Plex Sans Arabic for
  Arabic; AA contrast, 44px targets, RTL layout, mobile circle menu,
  and `prefers-reduced-motion` respected throughout.

## How this was built (per-expert, through NX Engineering Core)

Development ran through NX Engineering Core: the project is linked in Core
as `waleed-in`, the team leader distributed each service request to experts
by specialty, and evidence was recorded in Core. Cybersecurity was deferred
by owner decision. Roles across the 2026-12-24 rounds:

- **Team leader:** distribution, evidence gates, documentation continuity.
- **Design:** independent editorial identity (D80 below); NX logo only in
  the NX Solutions section; stat ledger,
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
PR #7 (radical redesign: dock navigation + experience journey),
then the 2026-12-25 audit-fix round completing it (below).

## Radical redesign (owner feedback, 2026-12-25) — audited & completed

Owner disliked the experience presentation and main menu; UX, design and
creativity experts redesigned both through NX Engineering Core (team
leader distribution; cybersecurity deferred). The first round (PR #7,
`eb553b1`, 148 insertions) was then audited honestly and completed in a
second round the same day. Verdict:

**What was genuine in PR #7:** the floating glass dock concept with
scroll-spy, the experience journey chapters with real company logos,
prev/next + progress + counter, no-JS fallback list, reduced-motion
 handling. (Its Tajawal/NX-blue identity was later rejected by the
owner and replaced under D80 — see below.)

**What was rushed/wrong in PR #7:** dock markup only on EN/AR home
(subpages kept inconsistent old nav, and the bare `nav{position:fixed}`
rule also captured the `/admin/` nav, making it fixed and
`pointer-events:none`); Radix/shadcn/Tabler/Vercel/Emil named in
comments/README with no library, token or icon actually applied;
journey `show(0)` called `scrollIntoView` on load (page jump risk);
tabs missing Home/End and sharing one panel for all tabs; mobile dock
crowded (6 links + language + theme, brand hidden, no safe-area);
no anchor scroll offset under the fixed dock; dark-mode dock/journey
contrast gaps (dark-blue headings on dark stage); home experience
dates truncated vs the CV; hero/projects/gateways barely touched
despite the "radical" claim. A further latent bug found by DOM tests
in the audit round: journey `var panels` collided with the admin
`var panels` in the same IIFE, so tab switches after init would not
have updated panel visibility.

**What the audit-fix round changed:**

- **UX:** one unified dock (`nav.dock`, icon + label, `aria-current`)
  on all six public pages (EN/AR home, projects, CV) with the same six
  destinations; `/admin/` explicitly excluded and its nav restored.
  Mobile: bottom dock within thumb reach, brand mark kept ("W."),
  horizontally scrolling snap rail with edge fade, safe-area inset,
  footer clearance. Anchor offset via `scroll-padding` (104px top on
  desktop, bottom clearance on mobile).
- **Design:** a real token system in `assets/css/develop.css`
  (shadcn/ui naming convention: `--background`, `--foreground`,
  `--card`, `--primary`, `--muted-foreground`, `--border`, `--ring`,
  `--radius`, light + dark) consumed by dock, hero, project
  cards/articles, journey, gateways, NX box, form, CV cards and
  admin. Icons are the site's own inline stroke SVGs (24px grid, 2px
  stroke) in nav, project cards and gateways. **No component or icon
  library is bundled or copied** — Radix/shadcn/Tabler were evaluated
  as patterns/references only; the tabs implement the WAI-ARIA APG
  pattern directly. Hero, projects and gateways deepened coherently
  (glow, icon chips, gradient CTAs, selected-state check, card lift)
  without changing facts.
- **Frontend:** journey tabs are full APG tabs — roving tabindex,
  Arrow (RTL-aware)/Home/End, one `tabpanel` per tab wired with
  `aria-controls`/`aria-labelledby`; init never scrolls, rail
  scrolling is confined to the rail (`scrollBy`), prev/next use SVG
  chevrons. Duplicate dock scroll-spy removed (site.js owns it).
  Admin panel nav uses `aria-current` (landmark, not a tablist);
  admin inner tabs got full tab semantics + keyboard. Stray `</div>`
  in both CV pages removed.
- **Content:** home experience dates corrected to the CV, EN + AR —
  CARZ Jul 2022–Sep 2025; Sky Innovation Jan 2019–Jun 2022, CEO from
  Jan 2021; MEDGULF Feb 2017–Jan 2019; Al Rajhi Takaful
  Mar 2012–Jan 2014.
- **QA evidence:** `node --check` on both scripts; DOM-level tests of
  journey + admin tabs (keyboard, wiring, no init scroll, wrap-around)
  — these caught the `panels` collision above; local link/fragment
  checker across all 9 pages (none broken); placeholder grep (none);
  HTML tag-balance/duplicate-id check; contrast ratios computed for
  dock/muted/active/focus pairs in both themes (all ≥ 6.57:1, focus
  ring ≥ 6.57:1 light / 8.94:1 dark); 44px targets retained.
  No headless browser was available in the execution environment, so
  no screenshot claim is made — owner visual judgment after the
  Coolify deploy remains acceptance.

## Pending

1. **Owner Coolify deploy** of latest `main` on his server, then his visual
   verdict (acceptance).
2. Personal NX Orbit backend host + owner login to make `/admin/` live
   (`apiBase` in `assets/js/config.js`).
3. Owner decision on generalizing the NX Orbit name to nx.sa (separate).


## D80 independent identity (owner test, 2026-12-25)

Owner rejected the NX-blue/Admin-like theme ("trapped in NX orbit").
Under the new D80 expert constitution: project classified as an
independent personal executive site; two creative directions considered
(Executive Ledger vs Night Boardroom); Executive Ledger chosen with the
dark masthead/proof discipline merged. Paper/ink/heritage-gold identity,
Newsreader + Amiri + IBM Plex Sans Arabic (OFL), no Tajawal, NX blue
scoped to the NX Solutions section only, consolidated token layer
(previous stacked blue layers deleted). Full record, independence gate,
sources with license evidence, per-expert work and anti-partial audit:
`docs/D80-DESIGN.md`. Superseded by the FIQTOR-itself design below.

## FIQTOR reference redesign (2026-12-25) — superseded same day
Owner chose FIQTOR/personal-website-customize-your-own (MIT) as quality
bar after rejecting Executive Ledger as too safe. PR #10 adapted its
techniques to an ink+gold identity and rejected loader/glitch/
typewriter/cursor — owner rejected that result.

## FIQTOR design applied itself (2026-12-25, owner-explicit)
The FIQTOR design itself, as closely as possible, no identity
adaptation: monochrome dark canvas `#08080a/#0e1015` + monochrome
light theme, dot grid + spotlight, custom cursor, Unbounded glitch
loader with %/bar, column-curtain transitions, 3-column hero (left
title/lead/typewriter/stats, centre interactive dot portrait, right
outline title/tags/CTAs/social), top nav with sliding pill + burger
circle menu, marquee, per-letter interactive titles, magnetic/tilt,
alternating career timeline, big outline closing CTA. Re-implemented
in the existing static stack (no build; Coolify deploy unchanged);
reference read as text only, MIT notice in `THIRD-PARTY-NOTICES`.
Content/facts, NX Solutions/NX Orbit/IBP, gateways + classified form
and admin subset preserved; EN/AR RTL with word-level Arabic motion.
Full side-by-side audit, per-expert record, Core claim blockage and
omissions needing owner approval: `docs/FIQTOR-DESIGN.md`.
Owner deploys waleed.in in Coolify from `main`; visual verdict pending.
