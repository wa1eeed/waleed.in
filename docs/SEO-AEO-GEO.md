# SEO, AEO, GEO, and the AI layer

Built in from the first commit, generated from the same source of
truth (`lib/content.js`) as the human pages, so search engines, answer
engines, and AI systems can never read a different Waleed than people.

## SEO
- Semantic, server-rendered HTML in English (default interface,
  2026-12-29) and Arabic (complete mirror at `/ar/`); root `/`
  redirects to `/en/`; canonical URLs; `hreflang` en/ar with
  `x-default` = English on every page and in the sitemap.
- Open Graph and Twitter cards with a 1200×630 typographic share
  image (`public/img/og.png`, English, no portrait — postponed).
- `/sitemap.xml` with language alternates, `/robots.txt` (admin and
  API disallowed; AI files advertised), `/humans.txt`.
- Permanent redirects from every old static-site URL (see
  `docs/REPLACEMENT.md`); `/en/`, `/ar/`, `/en/cv/`, `/ar/cv/` keep
  their addresses.

## AEO (answer engines)
- Answer-first summary boxes on sector and article pages; FAQ blocks
  with `FAQPage` schema on home, sector, and article pages.
- Blog publish gate requires an answer-first summary and at least two
  FAQs before an article can be scheduled or published.

## GEO (generative engines) and the AI files
- Entity-consistent naming everywhere: "Waleed Al Harbi", role,
  ventures, and sectors spelled identically across pages, schema,
  and machine files.
- Schema.org JSON-LD: `Person` (share image, role, employer,
  education, languages, `sameAs` social profiles), `WebSite`,
  `ProfilePage`, `BreadcrumbList`, `FAQPage`, `Article`, `ItemList`.
- `/llms.txt` — concise structured profile for AI search engines:
  who Waleed is, expertise, ventures, opportunity paths, contact
  route. `/llms-full.txt` — the full version with experience detail.
- `/resume.json` — machine-readable profile (JSON Resume shape) from
  the same source of truth.
- The `/agent/` page explains the layer and its limits to humans and
  agents. The public MCP connector is a later phase, after launch
  approval; it will answer, qualify, and prepare — never commit
  Waleed to a salary, price, or partnership.

## 2.0.0
Answer-first capability pages + FAQ; JSON-LD Person with capability
description and no jobTitle; canonical/hreflang/x-default English;
OG 1200×630 typographic midnight/champagne, no face; sitemap new
paths only; llms.txt/llms-full.txt capabilities/projects/doors/blog;
resume.json is a structured capability profile, deliberately not
employment history. No employer names or job titles in any
machine-readable file (test-asserted).
