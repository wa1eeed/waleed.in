# SEO, AEO, GEO, and the AI layer

Built in from the first commit, generated from the same source of
truth (`lib/content.js`) as the human pages, so search engines, answer
engines, and AI systems can never read a different Waleed than people.

## SEO
- Semantic, server-rendered English-only public HTML (Waleed,
  2027-01-01); root `/` and every `/ar/*` URL 301-redirect to the
  equivalent `/en/*` URL preserving the query; English canonical
  URLs; no language toggle and no `hreflang` alternates.
- Open Graph and Twitter cards with the English 1200x630 share image
  (`public/img/og-en-v3.jpg`) carrying Waleed's
  circular photo exactly in its original frame (approved v3,
  2027-01-01: formal black background, no dots/orbits behind the
  photo, photo inset from the card margins);
  the favicon is the same photo exactly as supplied inside its
  circular frame, no crop of the frame, transparent outside the
  circle (16/32/180/192/512 + ico + manifest).
  It does not appear in the interface or in documentation.
- `/sitemap.xml` with English URLs only, `/robots.txt` (admin and
  API disallowed; AI files advertised), `/humans.txt`.
- Permanent redirects from every old static-site URL (see
  `docs/REPLACEMENT.md`); `/ar/*` redirects to the `/en/*` equivalent.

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
- The `/en/faq/` page answers common questions from published site
  information, with FAQPage schema; it is not presented as an agent
  or representative and never commits Waleed to a salary, price, or
  partnership. Old `/en/agent/` URLs 301 to it. Machine-readable
  access stays in llms/resume/MCP, not as a human-facing agent claim.

## 2.0.0
Answer-first capability pages + FAQ; JSON-LD Person with capability
description and no jobTitle; canonical/hreflang/x-default English;
OG 1200×630 midnight/emerald with photo (recoloured 2026-12-30); sitemap new
paths only; llms.txt/llms-full.txt capabilities/projects/doors/blog;
resume.json is a structured capability profile, deliberately not
employment history. No employer names or job titles in any
machine-readable file (test-asserted).

## 2026-12-30 — Photo identity, pull copy, admin SEO settings
- Favicon is Waleed's photo at 16/32/180/192/512 + ico, with
  `site.webmanifest`; share image is a composed 1200x630 photo card
  per language (`og-en-v3.jpg` / `og-ar-v3.jpg`), Person schema image is
  the portrait. Portrait stays out of hero/pages by his decision.
- Every page: title, description, keywords, robots, canonical,
  hreflang en/ar/x-default, OG/Twitter with image dimensions and
  alt, JSON-LD Person/WebSite (+ FAQ/Breadcrumb/Article where
  fitting), answer-first headings, internal linking.
- Admin settings (general tab, SEO/AEO/GEO card) actually drive the
  frontend and persist in the database: site name ar/en, meta
  defaults, keywords, OG images, favicon upload, logo upload
  (header), robots default, llms/llms-full toggles, knowsAbout
  structured-data field, per-page overrides JSON (title/description
  ar/en, robots, canonical, ogImage), social handles. Blog articles
  carry per-article SEO title/description/OG image/robots/canonical.
- Naming and positioning in llms/structured data follow the pull
  copy strategy and "Areas of Expertise" / «مجالات الخبرة».

2026-12-31: metadata, knowsAbout, llms files and resume.json carry the four expertise groups, KYA, ten-sector depth tiers and expertise fields; persisted SEO labels are refreshed by migration when they still carry the older narrow positioning.

2026-12-31: the AI Operations Automation answer text was rewritten
without the site-works-the-same-way claim; because metadata,
structured data, llms/llms-full, resume.json, agent answers and MCP
descriptions all derive from the single content source, the new
wording propagates to every SEO/AEO/GEO surface in the same batch.

2026-12-31: page name, navigation, metadata, llms headings, agent
knowledge and MCP door descriptions follow the three classifications
(leadership mandates; business partnerships and collaboration;
knowledge presence and training) under «التعاون والفرص» /
"Collaboration and Opportunities", with no service-request door.

Copy note (2026-12-31): titles, descriptions, answer summaries,
FAQ schema, llms/llms-full, resume.json and MCP descriptions carry
the human-copy sweep wording from the same content source, so search
and answer engines quote the same plain sentences people read.
Retired machine phrasing is test-guarded across all of them.

## Tracked share links (2026-12-31)

Share buttons generate `/s/<code>` short links redirecting with UTM
params. Short links are not in sitemap, llms or structured data and
carry no indexable content; canonical URLs stay clean.

2027-01-01: the approved partnership title «شراكة في بناء عمل» /
"Partnership in building a business", its description and the
«لنتواصل» / "Let's talk" button propagate from the door content
source to page metadata, FAQ schema, llms/llms-full, resume.json,
agent answers and MCP partnership paths in the same batch. The
rejected partnership title, description and button are guarded by
tests across those surfaces.

Hero bio 2027-01-01: `profile.heroBio` is the single source for the visible subtitle and the llms/llms-full opening line; home meta description keeps the fuller profile text.

Hero subline 2027-01-01: the line under the headline describes method only (idea to daily operation, automation, integration, compliance, record) and deliberately does not repeat the approved bio leadership/sectors/agent wording; llms opening remains the approved bio.


English-only conversion (2027-01-01): sitemap, llms/llms-full,
resume.json, humans.txt, metadata/schema, share image, public agent
and public MCP are English only; published Arabic articles are not
exposed publicly. Stored Arabic drafts and the Arabic admin workflow
are preserved unchanged. Guard tests reject Arabic script, `/ar/`
links and hreflang on public/machine surfaces.
