# D80 design record — waleed.in independent identity (2026-12-25)

## Classification (D80 rule 1)
Independent **personal executive site**: network building, strategic
partnerships, selected executive roles, business cooperation. Audience:
partners/collaborators/executive counterparties — not NX customers.
Owner rejected the previous NX-blue/Admin-like theme: experts were
"trapped in NX orbit" because briefs carried NX identity rules into a
personal site. This round is the D80 test.

## Independence gate (rule 9)
- Whose brand: Waleed Al Harbi the person. Inherited: only the site's own
  heritage (dark ink + gold `#7d5a28`) and name.
- Forbidden: NX blue tokens, Tajawal (NX design font), NX logo in
  nav/hero, admin/dashboard patterns as the public identity.
- NX appears as one venture (NX Solutions section + NX Orbit project);
  NX blue `#0b5fa5` is scoped to `.nxbox` only — grep-verified.
- Removal test: delete NX mentions, site still stands as executive profile.
- Screenshot test: reads as editorial dossier/private office, not software.

## Two creative directions considered
**A — Executive Ledger (chosen base):** warm paper `#f7f1e6`, ink
`#17130e`, heritage gold `#7d5a28` (5.6:1 on paper), ruled lines,
numbered chapters, masthead bar, portrait plate, ledger experience.
Newsreader (Latin display) + Amiri (Arabic display) + IBM Plex Sans
Arabic (text). Strength: maximum distance from NX/Admin, RTL-clean,
matches printed CV. Risk: formal — mitigated by scale + dark chapter.

**B — Night Boardroom (rejected as base):** warm charcoal `#14110d`,
parchment, pale gold `#c9a45c`, Fraunces/Readex, vertical rail, dark
hero. Strength: cinematic partner register. Risk: dark executive cliché,
Arabic reading fatigue, rail/modules drift toward dashboard — the exact
failure being corrected.

**Merge:** A base + B's dark ink masthead/footer and proof discipline
(quantified stats ledger). Rejected from B: full-dark ground, rail,
Fraunces/Readex pairing.

## Sources actually applied (license evidence)
- Newsreader, Amiri, IBM Plex Sans Arabic — Google Fonts, SIL OFL 1.1;
  loaded in every public page head; consumed via `--serif`/`--sans`.
- WAI-ARIA APG tabs pattern — implemented in `assets/js/develop.js`
  (roving tabindex, Arrow/Home/End, one tabpanel per tab). Radix is
  React-only and is NOT claimed as applied.
- Inline stroke SVG icons — site's own paths, no icon library bundled.
- No CSS framework, no copied component code.

## Per-expert work
- **Creative director:** independence gate, two directions, merge verdict.
- **UX / enterprise-ux / mobile-ux:** masthead nav (bottom bar mobile,
  safe-area), chapter ledger experience, gateways preserved.
- **Design-system:** one consolidated token layer in `develop.css`
  (previous stacked blue layers deleted, not overridden); legacy
  `site-en/ar.css` tokens remapped to paper/ink/gold; fonts renamed.
- **Frontend:** EN/AR all 6 public pages + admin + 404 theme-color;
  admin subset function untouched (overview/commands/blog/social/
  calendar/requests/messages, MCP/traffic tabs inside pages).
- **Motion:** short transitions, journey panel rise, reduced-motion off.
- **Copy:** facts unchanged (CV exact); positioning selective.
- **SEO:** meta/JSON-LD/hreflang/sitemap/llms unchanged and valid.
- **QA/design-reviewer:** anti-partial audit below.
- **Documentation:** this file + README, same change.
- **Cybersecurity:** deferred by owner decision (recorded).
- **DevOps:** owner deploys in Coolify; merge does not publish.

## Anti-partial / anti-flattery audit (before merge)
Checks run and recorded in PR: NX-blue grep (only `.nxbox`), Tajawal/
Fraunces grep (none in code), local link/fragment check all pages,
JS syntax check, contrast computation for text pairs, 44px targets,
RTL/mobile CSS review, admin panels preserved. No screenshot claim:
owner visual verdict after Coolify deploy is acceptance.

## FIQTOR reference round (2026-12-25, owner-chosen quality bar)
Owner rejected Executive Ledger as safe/conventional and chose
FIQTOR/personal-website-customize-your-own (MIT) as reference.
Studied in detail; adapted techniques, not identity/content:
- Taken: token discipline + one easing curve, dark-first canvas,
  dot-grid + cursor spotlight, dot portrait physics (spring/damping/
  pointer repulsion/click burst, light-theme size inversion),
  line-mask hero rise (no Arabic letter splitting), outline display
  type, marquee with scroll velocity + off-screen parking, magnetic
  buttons, card tilt/glow, hide-on-scroll glass pill nav, shortened
  column-curtain page transition, Key-facts AEO block.
- Original: warm ink + heritage gold identity (not FIQTOR monochrome),
  portrait point cloud generated from Waleed's own avatar.jpg,
  Arabic-first typography, executive copy/facts unchanged.
- Rejected from reference: 2s loader, glitch wordmark, typewriter,
  fleeing skill pills, dev telemetry widgets, custom cursor,
  query-param i18n (kept real /ar/ + /en/ URLs with hreflang).
- License: MIT notice in THIRD-PARTY-NOTICES.
- Files: assets/css/fiqtor.css, assets/js/motion.js,
  assets/js/portrait.js (homes only); fiqtor.css/motion.js on all 6 public pages + admin.
- Contrast (computed): parchment/ink 16.83, muted/ink 7.93,
  gold/ink 8.42, ink/gold button 8.02, light gold/paper 5.55.
- Deferred: higher-res portrait source, OG image refresh,
  owner deploy + visual verdict (acceptance).

## Superseded (2026-12-25)
Owner rejected the ink+gold adaptation above (PR #10) and directed the
FIQTOR design be applied itself with no identity adaptation. Current
design record: `docs/FIQTOR-DESIGN.md`. This file remains as history.
