# FIQTOR design — clean rebuild audit (2026-12-25)

Owner order: rebuild completely, radically, cleanly, directly on GitHub
files, not via Core; apply the FIQTOR design itself
(FIQTOR/personal-website-customize-your-own, MIT, THIRD-PARTY-NOTICES).

## What was deleted
Layered legacy assets from all earlier rounds: `assets/css/{site-en,site-ar,
develop,fiqtor}.css`, `assets/js/{site,config,develop,motion}.js`,
`docs/D80-DESIGN.md`. Replaced by one `assets/main.css` + one
`assets/main.js` + generated `assets/portrait-data.js`.

## Side-by-side: FIQTOR vs result
| Element | FIQTOR | Result |
|---|---|---|
| Canvas/tokens | dark `#08080a/#0e1015`, white, muted 62%, line 18% | identical |
| Light theme | monochrome toggle | identical, persisted |
| Typography | system-ui 800 oversized, outline titles | identical; Arabic IBM Plex Sans Arabic |
| Dot grid + spotlight | 30px grid, 520px spotlight | identical |
| Loader | glitch wordmark, %, bar, once/session, min 2s | WALEED, same mechanics |
| Transition | 6-column curtain + outline label | identical |
| Nav | floating pill bar, links, lang, theme, CTA, burger | identical |
| Mobile menu | full-screen circle clip, huge links | identical |
| Hero | 3 columns, typewriter, stats, dot portrait, tags, CTAs | identical structure, owner facts |
| Cursor letters | flee/skew within 150px | identical (AR word-level) |
| Typewriter | 70/35ms, 1600ms hold | identical |
| Dot portrait | repulsion, click burst, spring | identical, owner photo |
| Marquee | scroll velocity, ✦ | identical |
| Cards | tilt + go-circle rotate/invert | identical, owner projects |
| Career | alternating timeline, progress line, logos | identical |
| Proof | count-up 1500ms | identical |
| Gateways/form | card grid, classified intent | identical styling |
| CTA/footer | huge outline CTA, clock, green ping | identical, Riyadh clock |
| Cursor/magnetic | ring cursor, 0.22 magnetic, 6deg tilt | identical |
| Admin | none in reference | same system, preserved subset prototype |

Deviations (documented, not silent): vanilla JS instead of React/GSAP
(static deploy contract unchanged); reference content features not ported
(AI chat, GitHub/WakaTime widgets, certificates); project cards have no
screenshots (none exist); portrait from owner's circular avatar.
