# FIQTOR design applied itself (2026-12-25, owner-explicit)

Owner rejected PR #10 (FIQTOR techniques adapted to ink/gold identity,
loader/glitch/typewriter/cursor rejected) and directed: apply the FIQTOR
design **itself**, as closely as possible, no identity adaptation away
from the reference, no element rejected without owner approval.

Reference: FIQTOR/personal-website-customize-your-own v3.3.0 (MIT,
`THIRD-PARTY-NOTICES`), read as text only; no reference code was run,
installed or copied as files. Its design system was re-implemented in
this site's static HTML/CSS/JS stack (no build step), so the Coolify
deploy is unchanged: owner deploys waleed.in from `main`. Adopting the
React 19/Vite stack was not necessary for visual/motion fidelity and
would have changed the deploy contract, so it was not adopted.

## Per-expert work (NX Engineering Core)

Service request created in Core (project `waleed-in`, pipeline
`3e66b2e9-8b3a-4ebb-8ce5-73f10cf07eb6`, 9 stages / 12 experts:
product-manager, creative-director, ui-ux-designer, enterprise-ux,
motion-designer, design-system-engineer, frontend-engineer,
documentation-engineer, technical-lead, design-reviewer, qa-engineer,
code-reviewer). Claim attempt returned `waiting` /
`incompatible_active_task` — Core claim/progress/finish was therefore
blocked at execution time; this is recorded plainly, no expert movement
is faked. Experts below are roles of the connected executor.

- **Team leader / product:** classification = personal executive site;
  governing design = FIQTOR itself per owner; content/facts frozen.
- **Creative / UI-UX / design system:** FIQTOR tokens verbatim
  (`#08080a` hero, `#0e1015` next, `#f4f4f5` text, muted 62%, line 18%,
  accent `#cfcfcf`/`#8a8a8a`, ease `cubic-bezier(.22,1,.36,1)`,
  system-ui type, Unbounded 800 loader wordmark), monochrome light
  theme, 1280px sections, `clamp(4.5rem,12vh,9rem)` rhythm.
- **Motion:** loader, curtain, hero intro, cursor, spotlight, tilt,
  magnetic, marquee, typewriter, interactive titles, parallax,
  count-up, timeline progress (details in audit table).
- **Frontend:** static EN/AR + admin + CV + projects, all surfaces;
  Arabic word-level animation only (joining preserved), RTL mirrored
  nav/hero/timeline/menu.
- **Copy/content:** CV facts, NX Solutions, NX Orbit, IBP, gateways +
  classified form, admin subset preserved exactly; hero right side and
  big closing CTA follow FIQTOR layout with owner facts.
- **QA / design review:** rendered audit below (local Chromium,
  1440×900 + 390×844, EN/AR, dark/light, reduced motion, menu, loader,
  timeline, contact, CV, projects, admin).
- **Documentation:** this file + README + THIRD-PARTY-NOTICES, same change.
- **Cybersecurity:** deferred by owner standing decision.
- **DevOps/release:** PR merged to `main`; owner deploys in Coolify;
  visual verdict pending — no live-success claim.

## Side-by-side audit: FIQTOR reference vs waleed.in result

| Element | FIQTOR | Result | Status |
|---|---|---|---|
| Canvas/tokens | dark `#08080a/#0e1015`, white, muted 62%, line 18%, `#cfcfcf` | identical values in `fiqtor.css` | matched |
| Light theme | monochrome white/black toggle | identical tokens, persisted, pre-paint boot | matched |
| Typography | system-ui, 800, -0.04em, oversized titles | identical; Arabic IBM Plex Sans Arabic, no letter-spacing | matched (Arabic face) |
| Dot grid + spotlight | 30px grid 6% + 520px cursor spotlight | identical | matched |
| Loader | Unbounded glitch wordmark, fill by %, % counter, bar, meta, once/session, min 2s, hold 90% | `WALEED`, same timings/mechanics | matched |
| Page transition | 6-column curtain + outlined label | identical, labels CV/Projects/Admin/… | matched |
| Nav | fixed top bar, brand, centre links + sliding pill + active dot, lang, theme, CTA, burger | identical + icons kept in links | matched |
| Mobile menu | full-screen circle clip, huge staggered links | identical | matched |
| Hero layout | 3 columns: left title/lead/typewriter/stats, centre dot portrait, right outline title/tags/CTAs/social, scroll hint, bottom blend | identical structure with owner facts | matched |
| Hero intro | char split rise/rotate, word blur lead, staggered tags/social, portrait scale | WAAPI timeline, same delays/durations | approximated (no GSAP) |
| Cursor letters | letters flee/skew/scale within 150px | identical radius/effect (EN chars, AR words) | matched |
| Typewriter | 70/35ms, 1600ms hold, caret | identical timings | matched |
| Dot portrait | interactive dots, pointer repulsion, click burst, light inversion, bottom mask | same behaviour from owner's photo point cloud | matched |
| Marquee | strip, ✦ separators, hover scale, scroll velocity | identical | matched |
| Section titles | per-letter rise + cursor drift, outline variant | identical (AR word-level) | matched |
| Project cards | 12-col grid, first big, tilt+glow, go-circle rotate/invert | identical geometry on owner projects (no screenshots exist) | approximated (no card imagery) |
| Career | alternating timeline, centre progress line, active dots, logo, Now pill | identical | matched |
| Stats/proof | proof panel + hero stats + count-up 1500ms | identical | matched |
| Gateways/form | card grid, mono inputs, white pill submit | identical styling, classified intent kept | matched |
| Big CTA + footer | huge outline CTA, alt links, clock + green ping | identical, Riyadh clock | matched |
| Custom cursor | ring+dot, grow on interactive, View disc on cards | identical | matched |
| Magnetic/tilt | 0.22/0.3 magnetic, 6deg tilt | identical factors | matched |
| Scroll reveals | 40px rise, 0.9s, stagger | identical | matched |
| Spacing | sec padding clamp(4.5rem,12vh,9rem), 1280 max | identical | matched |
| Admin | (no admin in reference) | same FIQTOR system applied to preserved subset | approximated |

## Omissions / deviations needing owner approval

Nothing from the reference design was silently dropped. The following
are the only deviations, each with reason:

1. **React/GSAP stack not adopted** — static re-implementation instead;
   visual/motion fidelity kept, Coolify deploy unchanged. GSAP easing
   approximated with the same cubic-bezier curves.
2. **Reference content features not ported** (they are the author's
   content, not design): AI chat assistant, GitHub/WakaTime/crypto/
   social live widgets, certificates catalogue, linktree page,
   reCAPTCHA, trilingual EN/ID/ZH (site stays EN/AR), skill-logo
   marquee/cloud (owner tags used instead). Owner approval needed if
   any of these should be added.
3. **Arabic typeface** IBM Plex Sans Arabic instead of system-ui
   (no Arabic system face guarantee); Arabic animation is word-level
   to protect letter joining.
4. **Portrait source** is the owner's circular avatar point cloud, so
   the dot portrait reads rounder than FIQTOR's cut-out portrait.
   A higher-resolution cut-out photo would match closer.
5. **Project cards have no screenshots** (none exist for NX Orbit/
   IBP/etc.); cards use icon + number + go-circle instead of imagery.

## Measured QA (local render, before merge)

- Contrast: text/canvas 18.21, muted/canvas 7.63, accent/canvas 12.21,
  button 20.01, light text 19.8, light muted 5.66 — all AA.
- Targets: no interactive element under 44px height on settled pages
  (1440 + 390, EN/AR); skip link present.
- Overflow: scrollWidth ≤ innerWidth on all audited pages/viewports
  (marquee track intentionally wider inside its clipped strip).
- Reduced motion: no loader/cursor, hero fully visible statically.
- Broken local references: none. JS syntax checked.
- Google Fonts was unreachable from the audit sandbox
  (`ERR_TUNNEL_CONNECTION_FAILED`), so Unbounded/Plex rendered in
  fallback locally; they load from Google Fonts in production as before.
- Owner visual judgment after Coolify deploy is acceptance.
