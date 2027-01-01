# Design and motion

> **Status 2026-12-29 — direction reset.** Waleed rejected this design
> as a whole and postponed his portrait until the full design is
> finished; it appears on no public surface. The default interface is
> English. Three hero concepts in `preview/concepts/` (A light
> editorial paper, B agent operating system, C data atlas) are the
> basis for choosing the next direction before a full rebuild. The
> system below describes the current local build until that rebuild.

## Art direction — "Riyadh → the world", a living stage

The public site is directed as one ownable idea, not a template: a dark
ink stage where Waleed's name is enormous bilingual kinetic typography,
an interactive
orbit canvas draws arcs from a Riyadh node to world cities (Dubai,
London, Singapore, New York, Cairo, Mumbai, Frankfurt) with travelling
points of light. Solid colours only — ink `#14100b`, warm paper
`#faf6ee`, brass `#a8740a` / light brass `#e8c877`, teal `#5ec8b4` on
dark and petrol `#0b5446` on light. No purple/blue gradients, no
glassmorphism, no glow, no identical icon tiles.

The first preview hero (pale paper, monogram card, static) was rejected
by Waleed on 2026-12-29 for having no creativity and no motion. This
layer is the replacement; content, admin, and SEO/AEO/GEO were kept.

## Photo — out of the interface; favicon/share exception (2026-12-30)

Waleed ordered his portrait out of the interface until the full
design is finished (2026-12-29): no photo in the hero, agent page,
contact card, or any page, and none displayed in documentation.
Exception granted 2026-12-30: his supplied photo, original
untouched, is used only as the site favicon (all sizes, exactly
as supplied inside its circular frame with no crop of the frame,
transparent outside the circle — Waleed's clarification the same
day) and the 1200x630 social share image (`og-en-v3.jpg` /
`og-ar-v3.jpg`, approved v3 2027-01-01: circular photo in its
original frame on a formal black background, no dots or orbits
behind the photo, photo inset from the card margins). No
placeholder or monogram stands in for him in the interface.
Reconsider interface placement only when Waleed reopens it.

## Motion system

Libraries are vendored under `public/js/vendor/` so the preview and the
deployed site work without CDN dependence:

| Library | Version | Licence |
| --- | --- | --- |
| GSAP + ScrollTrigger + SplitText + Flip | 3.15.1 | GSAP standard licence (free for commercial use since the Webflow acquisition; see gsap.com/standard-license) |
| Lenis | 1.3.30 | MIT |
| Inter variable (latin) | 5.2.8 (fontsource) | OFL-1.1 |
| Three.js (hero globe, concept G2) | 0.188.0 | MIT |

Choreography (`public/js/site.js`), transform/opacity only:

1. **Preloader** — name, counter, brass bar; ~0.7s, click to skip,
   hard failsafe removes it, absent under reduced motion.
2. **Hero intro** — kicker rises, name lines reveal through masks
   (second line outlined), claim/sub/focus/CTAs stagger in, meta and
   the "Now" marquee land. (Portrait reveal removed 2026-12-29.)
3. **Rotating sector word** inside the claim (insurance / logistics /
   automotive / financial services / AI platforms; Arabic equivalents),
   masked vertical swap every 2.6s.
4. **Orbit canvas** — arcs, orbit ellipses, starfield, pulsing Riyadh
   node; reacts to pointer parallax; pauses offscreen; DPR capped at
   1.5; static single frame under reduced motion. City labels are
   suppressed inside the nav and headline zones so they
   never overlap text (dots and arcs remain).
5. **Pinned hero transformation** (desktop) — on scroll the hero pins
   for 70% of a viewport while the title scales/shifts, the watermark
   drifts, the canvas expands and dims, and
   supporting copy fades. Scrubbed and interruptible; reading is never
   blocked. Mobile gets lighter parallax without pinning.
6. **Smooth scroll** via Lenis, driven by the GSAP ticker.
7. **Section headings** — masked word-by-word reveals. Arabic is split
   by words only, never by letters (letter splitting breaks joining).
8. **Reveals** — staggered rise per section; **evidence numbers**
   count up once when seen.
9. **Ventures** — sticky stacking cards; each previous card scales and
   dims as the next covers it. Alternating paper / sand / ink cards
   with oversized outline indices.
10. **Sector rows** — huge type, ink sweep fill on hover; **ideas**
    are editorial rows with a brass rule that draws on hover.
11. **Intent switcher** — editorial tab underline, dark panel with
    staggered crossfade on switch.
12. **Magnetic buttons** and a two-part cursor follower (fine pointers
    only); **page-transition wipe** between public pages (skipped for
    modified clicks, downloads, external and admin links).
13. **Marquees** — the "Now" strip and the giant footer call to action.
    Both pause/stop under reduced motion; footer marquee pauses on hover.

## Tokens and rules

- Spacing scale 4/8/12/16/24/32/48/64/96; breakpoints 600/840/1200;
  content container 1200px, hero stage 1440px.
- Tajawal self-hosted (Arabic + Latin subsets, licence in
  `public/fonts/LICENSE-tajawal.txt`). Hero name
  `clamp(72px, 11vw, 168px)` EN / `clamp(84px, 12vw, 190px)` AR.
- Touch targets ≥44px; visible focus ring; body contrast measured on
  rendered surfaces (see Verification).
- `prefers-reduced-motion`: no preloader, no Lenis, no pinning, no
  marquee/cursor/magnetic effects, static canvas frame, all content
  visible immediately. Screenshot: `screenshots/home-en-reduced-motion.png`.
- No-JS / library failure: content is server-rendered and readable;
  reveals default to visible unless the motion layer initialises.

## Performance budget

- Vendored JS: GSAP ~73KB + ScrollTrigger ~45KB + SplitText ~8KB + Flip ~26KB + Lenis ~22KB +
  site.js ~19KB (uncompressed). No other client dependencies.
- Animations use transform/opacity;
  canvas is the only per-frame painter and pauses offscreen.
- No photo is shown in the interface or docs; favicon/share only
  (2026-12-30 exception);
  fonts are subset woff2 with `font-display: swap`.

## Verification

- `node test/run.js` — 80 checks. `node test/browser-check.js` — 25
  headless-Chrome checks at 1440/390 (overflow, console errors, clicks,
  form→inbox, admin modules, contrast). Rendered contrast after the
  redesign: body 16.52:1, hero secondary text 12.23:1, primary button
  4.66:1.
- `node test/motion-capture.js` — frame sequence of preloader → hero
  intro → pinned scroll transformation → intent switch → count-up,
  assembled to `screenshots/hero-motion.mp4` and `.gif`, plus the
  reduced-motion still. Screenshots alone hid the missing motion in
  the first preview; the video is the proof artifact.

## Concept G2 — colour identity and 3D simulations (2026-12-29)

Waleed approved concept G's page/style overall and asked for
near-realistic, animated, 3D illustrative simulations plus a refined
colour identity. G2 (`preview/concepts/concept-g2.html`) keeps the
approved structure and upgrades the illustrative layer.

### Colour identity — "Riyadh Midnight & Deep Luxury Emerald"

Decision (Waleed, 2026-12-30): deep luxury emerald replaces the
orange/gold-champagne accent sitewide — buttons, highlighted headline
words, nav CTA, links/accents, admin identity accents and the OG
share images (photo kept). Porcelain background and midnight text
stay. The earlier "Riyadh Midnight & Champagne" palette below in
history is retired; no gold remains as an accent.

| Colour | Hex | Role |
| --- | --- | --- |
| Riyadh Midnight | `#0A0F1E` | Dark sections, primary text |
| Porcelain | `#F6F4EF` | Light sections; calm, never clinical white |
| Deep luxury emerald | `#064E3B` | The one accent: actions, arcs, numerals, highlighted words |
| Emerald ink | `#04402F` | Emerald text/labels and buttons on light |
| Emerald mid | `#065F46` | Decorative/live emerald, globe arcs |
| Emerald light | `#34D399` | Emerald on midnight (dark sections, admin sidebar) |
| Emerald soft | `#D9EDE3` | Selection, hover tints |
| Body grey | `#3E465C` | Secondary text on porcelain |
| Mist | `#A8AFC2` | Secondary text on midnight |

Measured contrast (WCAG relative luminance, asserted in tests):
emerald `#064E3B` on porcelain 8.84:1, white on emerald 9.72:1,
emerald ink on porcelain 10.74:1, emerald light on midnight 9.93:1 —
all body/button pairings ≥ 7:1 on light and dark. Warning amber in
the admin stays semantic (demo/warning flags), never an accent.

Public main-nav brand link reads «الرئيسية» / "Home" and leads home
(Waleed, 2026-12-30); his name remains the hero name and site name.

### Simulation rules

- Every illustrative element is a small living product simulation in
  3D perspective (rotateX/rotateY, layered shadows, translateZ),
  tilting with pointer on fine pointers and gently with scroll
  otherwise; real-looking data, tabular numerals, discreet
  "Illustrative simulation" label wherever data is invented.
- Loops exist only inside simulations (they are the product demo),
  ease-out, interruptible, paused offscreen via
  IntersectionObserver; reduced motion shows the finished static
  state (checks ticked, steps done, backlog cleared, terminal full).
- Hero globe: Three.js 0.188.0 (MIT), vendored as a tree-shaken
  bundle of the used exports (`public/js/vendor/three.module.min.js`,
  ~554KB, ~138KB gzip) — dotted sphere with a porcelain occluder for
  depth, emerald arcs Riyadh → Dubai/London/Frankfurt/Cairo/
  Mumbai/Singapore/New York with travelling pulses, emerald Riyadh
  node, slow rotation with subtle scroll acceleration, pointer
  parallax, own RAF loop only while visible, DPR capped at 1.8.
  Fallback: the concept-G 2D canvas when WebGL is unavailable or
  reduced motion is set.
- Screenshots 1440/390 and motion MP4/GIF in `preview/concepts/`
  (`concept-g2-*`); self-contained web copy
  `preview/web/waleed-concept-g2.html` with Three.js inlined and
  verified standalone (globe renders, zero console errors).

## 2.0.0 — G2 applied site-wide
Riyadh Midnight identity (emerald accent since 2026-12-30), Liquid Glass floating nav/island,
Apple scroll choreography on every page; GSAP 3.15.1 + ScrollTrigger +
SplitText, Lenis 1.3.30, Three.js 0.188 globe with 2D fallback.
Each capability engine carries a near-realistic animated simulation
(trust checks, money split/hold/capture/escrow + blockchain settlement,
four regulated journeys, agent task board), labelled illustrative,
pausing offscreen; reduced-motion shows finished static states.
Contrast: body 17.37:1, secondary 9.20:1 (browser-measured).

## Living layer (published 2026-12-30)

Calm, heavy, physical motion from the VBASE living-page principles
(public reading, own code): breathing signal dot, globe breathing
and pointer lean, expertise tile lean with emerald light, staggered
agent terminal, lit-window closing grid, press 100ms / return
400-500ms. Reduced motion disables all. Project stack cards
unchanged. Full record: `docs/LIVING-LAYER.md`.


## Navigation bar (2026-12-31)
Hamburger widths (<=900px): explicit physical grid — Arabic menu
button right, circular photo logo left (tap goes home, no brand
text); English mirrored (menu left, logo right). No contact button
in the mobile bar; contact is inside the opened menu. Desktop
(>900px) full nav unchanged.
CSS/JS URLs are versioned (`ASSET_V`) against stale-cache bars.
Hero eyebrow: deep emerald ink #04402F, weight 750.

Hero 2027-01-01: name first, approved short bio directly below it as subtitle, no eyebrow above the name; headline capped 68px EN / 60px AR, globe at -10%, first-screen buttons desktop and mobile.

- Home type scale (2027-01-01): statement <=36px, section titles <=46px desktop / <=36px mobile, card titles <=44px, footer <=56px, per NX 12-56 scale. Plain headings: «مجالات خبرتي في أربع مجموعات», «ثلاث طرق للتعاون معي».
