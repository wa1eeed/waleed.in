# waleed.in

Personal executive site for **Waleed Al Harbi** — network building, strategic
partnerships, selected executive roles and business cooperation. Bilingual
EN/AR (RTL), static, no build step.

## Design

FIQTOR design itself (owner-chosen reference:
FIQTOR/personal-website-customize-your-own, MIT — see `THIRD-PARTY-NOTICES`),
re-implemented cleanly in vanilla HTML/CSS/JS: monochrome dark canvas + light
theme, dot grid + spotlight, glitch loader, column-curtain transitions,
3-column hero with interactive dot portrait, typewriter, marquee, magnetic
buttons, tilt cards, alternating career timeline, count-up proof, gateways
with classified contact form, huge outline CTA. Arabic uses IBM Plex Sans
Arabic with word-level animation (letter joining preserved).

Clean rebuild 2026-12-25, directly on GitHub files (not via Core):
one stylesheet `assets/main.css`, one script `assets/main.js`, generated
portrait point data `assets/portrait-data.js`. All layered legacy CSS/JS
from earlier rounds was deleted.

## Structure

```
index.html        language redirect
en/ ar/           home, cv/, projects/
admin/            NX Orbit subset prototype (overview, commands, blog,
                  social, content calendar, requests, messages;
                  MCP/traffic settings as tabs inside blog/social/calendar)
assets/main.css   single design system
assets/main.js    single motion/interaction file
assets/img/       avatar, company logos, NX logo, QR
docs/             design audit + backend/deployment notes
```

## Content

CV facts exact (12+ years, 3,000+ total-loss backlog, 20% latency cut,
CARVO/CARZ/Sky Innovation/MEDGULF/Al Rajhi, ELM/SDAIA/Absher/Nafath/
Tawuniya/Bcare/Lean partnerships, Heriot-Watt MBA in progress, UNB B.Sc.
Electrical Engineering 3.7/4.0 2011, IFCE). NX Solutions section with
NX Orbit, iSales, Ameen PayOne. Contact form delivers a classified email
to w@waleed.in until the personal NX Orbit backend is connected; admin is a
clearly-labelled static prototype with no fake live data.

## Deploy

Hosted on the owner's own server. Owner deploys in Coolify from `main`;
merging alone does not publish. Owner visual judgment after deploy is
acceptance.
