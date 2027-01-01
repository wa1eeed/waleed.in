# Decisions log

Waleed's decisions for this project, with dates. Newest last. Every
addition or change is documented in the same work — README, CHANGELOG,
and the relevant doc under `docs/` are updated before a batch is
reported. This continuous-documentation rule is itself a standing
instruction from Waleed (2026-12-29), the same rule as NX Orbit.

## 2026-12-29 — Reinvent waleed.in for the AI/MCP era
The personal site (CV, collaboration profile, projects) is to become an
unconventional, agent-era global headquarters: maximum social and
financial benefit, visibility as an entrepreneur and expert, open to
employment, partnerships, and collaborations while running NX — both
tracks held at once, publicly selective, never desperate.

## 2026-12-29 — Build directives
- General CV (`Waleed_Al_Harbi_CV_EN_Final_v5_2.pdf`) is the content
  source of truth, replacing the old site content entirely. The old
  site's CEO framing and USA degree are not used.
- Brand-new design from scratch to modern design-library standards:
  beautiful, creative, professional, visually enjoyable, with real
  motion/animation.
- Keep exactly one element from the old site: the QR business card on
  the contact page (scan/tap to save the contact on Apple/Android).
- Copy the NX admin panel pages and workflow: content calendar, blog,
  social, statistics, requests/inquiries from the contact form —
  because article and social publishing will be automated and social
  platforms linked (approval gate stays).
- Full professional SEO, AEO, GEO, plus the AI file (`llms.txt`) so
  AI search engines surface the site properly.

## 2026-12-29 — Hosting and replacement
Repo `github.com/wa1eeed/waleed.in`, running on the same Coolify.
Delete all repo files and rebuild from zero, with safeguards: archive
tag/branch of the old version first, replacement in one commit only
after local-preview approval, permanent redirects from old URLs,
rollback by reverting that commit and redeploying. Push and deploy
only on explicit approval for that batch. See `docs/REPLACEMENT.md`.

## 2026-12-29 — First preview hero rejected
The static warm-paper hero with a monogram card was rejected outright
for lacking creativity and motion. Direction: truly creative,
award-site-level visual and motion layer, inspecting the most
beautiful interactive sites for inspiration. Content, admin, and
SEO/AEO/GEO from the first build are kept. See `docs/DESIGN-MOTION.md`.

## 2026-12-29 — Portrait supplied
Waleed supplied his portrait (circular frame, "BUSINESS DEVELOPER"
caption). Frame and caption are cropped out — the title is below his
positioning and must not appear. The portrait replaces the monogram
placeholder across hero, CV, contact, agent page, Person schema, and
the share image.

## 2026-12-29 — Portrait treatment rejected and redone
Waleed rejected how his portrait appeared in the redesigned hero —
«ما اعجبني ظهور صورتي احس انه ستايل قديم و حركه قديمه غير عصريه و
غير احترافيه» (old style, old movement, not modern, not
professional). The arch mask, caption rule, and drifting ring are
removed everywhere. Direction: modern editorial treatment —
sharp-edged full-bleed panel, typography layered around it, depth
from overlap and colour fields, one restrained kinetic reveal.
Orbit city labels must also stay clear of nav, headline, and face.
See `docs/DESIGN-MOTION.md`.

## 2026-12-29 — Design rejected as a whole; portrait postponed
Waleed rejected the design as a whole — «فاشل التصميم و اجل صورتي لين
ننهي كامل التصميم ما راح احطها في الواجهه» (the design is a failure;
postpone my portrait until we finish the whole design; I will not put
it in the front/interface). The portrait comes out of every public
surface now (hero, agent page, CV, contact, share image, Person
schema) and is only reconsidered after the design is finished. The
design direction is re-chosen from three hero concepts
(`preview/concepts/`) before another full rebuild.

## 2026-12-29 — Default interface is English
«التصميم ما اعجبني ولابد تكون الواجهه الافتراضيه انجليزيه» — the
default interface must be English. Root `/` defaults to `/en/`,
`x-default` hreflang and share/OG defaults are English; Arabic
remains the complete alternate mirror at `/ar/`, equal quality.

## 2026-12-29 — Additional concepts D/E/F, creativity raised
After seeing concepts A/B/C on web and mobile, Waleed asked for
more: «عطني تصورات اضافية وزيد مستوى الابداعية» (additional
concepts, raise the creativity level). Three further standalone
hero concepts were prepared in `preview/concepts/` — D kinetic
name playground, E cinematic scroll film, F interactive globe —
each English-first, no portrait, one signature interaction he can
play with, screenshots 1440/390 plus motion GIFs, self-contained
web copies in `preview/web/`. Direction choice is now among A–F
or a mix, before the full design rebuild.

## 2026-12-29 — D/E rejected, F partial; Apple-concept direction G
Waleed's verdict: D (kinetic name) and E (cinematic film) disliked
outright; F (interactive globe) «فيه وجهة نظر» but still not liked.
His direction: something exceptional and modern — Apple design
approach/concept and better («اسلوب ونهج Apple في التصميم... modern
عصرية اكثر مثل حداثة Apple concept يعني وافضل») — with motion and
animations, the latest libraries, useful elements from the design
libraries/repos he shared before, and animation interacting with
scroll throughout the page («اثناء تمرير الصفحة لابد يكون في
animation بعض العناصر تتفاعل مع التمرير»). Concept G was prepared
as a full homepage scroll experience on those principles (Liquid
Glass controls only, one idea per screen, light/dark alternation,
bento, sticky stack, scroll-fill type, refined globe), English
primary, no portrait, latest vendored libraries (GSAP 3.15.1,
Lenis 1.3.30, Inter variable). His verdict on G is the next step;
no direction is approved yet.

## 2026-12-29 — Concept G style approved; G2 colour identity + 3D simulations
Waleed approved concept G's page and style overall («عجبني التصميم
هذا... الصفحة بشكل عام والstyle بشكل عام عاجبني و okay»). Two
upgrades before the full build: (1) illustrative
examples/simulations must be highly professional, near-realistic,
animated and 3D; (2) colours refined into a colour identity فارس
proposes (he was unsure whether the accent read orange or olive).
Concept G2 implements both without changing the approved structure:
every illustrative element is a living, labelled product simulation
in 3D perspective, the hero globe is real 3D (Three.js 0.188.0),
and the proposed identity is "Riyadh Midnight & Champagne"
(`#0A0F1E` / `#F6F4EF` / `#B98A2F` / signal emerald `#0E9F7A`).
His verdict on the colours and simulations is the next step; then
the full design build on G. Portrait still postponed; English
default; local only.

## Open items
- Real X and LinkedIn handles (Instagram `@ww.o` is set).
- Production admin credentials, entered in Coolify env vars only.
- Verdict on concept G2 colours + 3D simulations, then the full
  design build on G; portrait reconsidered only after the design
  is finished.
- The replacement batch (archive → delete-all → push → deploy →
  verify), only on explicit approval after preview approval.
- Later phases, each its own approval: real social platform linking,
  real statistics measurement, public MCP connector.

## 2026-12-29 — Concept approved; capabilities, not CV (full build)
Waleed stopped the CV-led build («لا اصبر لا تخالف نقاشنا في بدايه
المحادثه»): displaying the full CV repeats the old approach. Even
employer achievements read functional/employment-like. The site
showcases capabilities in line with his direction — expert/venture
builder; a visitor must know he is an expert and aspire to collaborate
or partner. Capabilities named by him: logistics, open banking,
InsurTech, FinTech, PropTech, compliance and digital governance incl.
data protection/privacy, AI and agentic AI, blockchain and encryption,
payment infrastructure incl. via blockchain; NX Trust (KYC/KYB) among
his projects. Blog carries his articles, opinions and
knowledge-sharing, automated for article + social publishing, MCP for
publishing, exceptional AI-era visitor interaction. He then approved
the full concept («اعتمد الفكرة كاملة، ابدأ البناء») and the build
was completed locally as 2.0.0: four capability engines, live projects,
blog authority engine (draft-only seeds), agent chat, partnership
doors + fit-checker, MCP two faces, QR contact. No portrait, English
default, G2 style. Publish batch still requires his explicit approval.

## 2026-12-29 — Admin is an NX Admin Hub copy
Waleed directed copying the NX Admin Hub pages exactly into waleed.in
admin (blog, content calendar, statistics, MCP settings, AI settings,
social/blog publishing settings, requests, settings hub), then added
overview and analytics and full blog control/publishing, «exactly like
what was done with Orbit». Copied from the local NX checkout source:
grouped sidebar/order, tabs, button placement, workflows and gates.
Adapted only where data differs (personal site: no CRM/finance/
affiliates/landing/team pages; engine categories instead of NX
categories; G2 colours). Analytics vs statistics: NX has one
التحليلات page; waleed.in keeps التحليلات for visits (now real local
page events, demo figures flagged) and الإحصائيات for content/requests
performance, documented in `docs/ADMIN.md`. Guardrails that NX treats
as rules stay rules: approval before publishing, no agent commitments,
secrets in environment variables only. Local only; publish batch still
requires his explicit approval.

## 2026-12-29 — Published live; approval-card lesson
Waleed authorised full execution himself («نفذ بنفسك كل شيء»): empty
the repo, publish with the database, set the password in Coolify env
vars, verify. Done the same night (see `docs/PUBLISH-RUNBOOK.md`
executed record): archive branch, 52-file replacement, volume +
bulk env + Dockerfile build, deployment finished, live verification
including restart persistence. The GitHub connector forced per-file
deletes, each triggering a system approval card; Waleed was angry at
the repetition despite his standing approval. Standing lesson: batch
to the fewest possible approval-triggering calls, prefer one
tree/commit replacement route, and never make him press allow
repeatedly for one approved batch.

## 2026-12-30 — Human copy, mobile polish, page order
Waleed: the site copy must read human, not obviously AI-written; the
site needs polishing and the best browsing experience, especially on
mobile; formatting and page ordering matter. Standing copy rules from
this pass: first person where natural, concrete specifics over
abstractions, no em dashes in public copy, no AI-tell vocabulary
(delve/leverage/landscape/seamless/robust/compound), no rule-of-three
lists or antithesis slogans, Arabic as natural professional Saudi
Arabic without tanween stiffness. Home section order fixed to the
visitor journey (who, capabilities, projects, blog, now, partner,
agent, FAQ, contact). Mobile is a first-class surface: content above
the fold, 44px tap targets, no sticky element covering forms or chat.

## 2026-12-30 — Hero hybrid, formal presence, NX logo, chat overlay
Waleed rejected a hero narrowed to banking/payments/verification and
light button wording («شاركني البناء», «شاهد ماذا أبني»); the site
must carry more formal presence. He leaned to option 3 and approved
it merged: headline "Turning complex operations into systems that
run themselves." (his signature line, same as his Reddit banner)
with the formal subline "I build platforms and AI systems that
businesses run on, from small establishments to regulated sectors."
Buttons: "Start a partnership" / "Explore capabilities" (Arabic:
«ابدأ شراكة» / «استعرض القدرات»). Formal CTA wording is now the
site-wide standard. The NX project card carries the official NX
logo (white, transparent, composited from the original asset, never
redrawn) instead of the text word. Agent chat is a full-window
overlay like real chat apps: suggestions outside the transcript
above the composer, chosen suggestion disappears, typing indicator,
safe-area and keyboard-aware sizing. llms.txt is infrastructure for
AI engines, not a visible marketing card; the no-commitment point
lives as one quiet line inside the chat window.

## 2026-12-30 — Hero hierarchy, pull copy, Areas of Expertise, photo favicon/share
- Name is a refined one-line signature, never a billboard; the
  headline "Turning complex operations into systems that run
  themselves." is the dominant element and page h1. Globe scaled
  and pushed to the far edge so it never fights the text.
- Copy strategy is pull, not push: Waleed never sounds like he is
  searching for partnerships. Opportunities are introduced to him;
  he reviews personally and replies with a clear view on fit.
  Closing line: "Some opportunities are worth a conversation." /
  «بعض الفرص تستحق محادثة.» Senior leadership mandates are a
  dignified door, considered selectively; never "looking for a
  job", no salary or urgency.
- Section renamed «القدرات» / "Capabilities" to «مجالات الخبرة» /
  "Areas of Expertise" in all copy; URLs stay /capabilities/.
- His supplied photo (circular frame and BUSINESS DEVELOPER text
  cropped out, face clear, original untouched) is the site favicon
  at all sizes and the 1200x630 social share image (ar/en). This is
  an explicit exception to portrait-out-of-interface: favicon and
  (clarified later 2026-12-30: the favicon shows the photo exactly
  as supplied inside its circular frame, no crop of the frame;
  only the share image uses the cropped-face composition)
  share image only, not hero or pages.

## Standing direction — AI-era evolution (2026-12-30)
From this moment, waleed.in is always developed in sync with the
current and expected future of personal sites: human and agent
visitors as first-class audiences, conversational interaction,
living and updated presence (Now log, blog authority), trust and
proof before any ask, calm premium design. Agent chat, public and
private MCP, llms/structured data, Now log and blog must stay
coherent with the copy and naming of the day.

Future roadmap, each phase separately approved before building:
1. LLM-backed agent answers with cost caps and the same approval
   boundaries (today: deterministic preview from approved facts).
2. Real social linking and automated distribution behind the
   approval gate (today: labelled simulation).
3. Public MCP directory listings (ChatGPT/Claude connectors) after
   privacy/terms review.
4. Real analytics depth: referrer and agent-traffic attribution,
   search-console and AI-citation monitoring.
5. Tailored opportunity packs generated per introduced opportunity,
   reviewed by Waleed before sending.
6. Portrait placement decision for the interface, only when Waleed
   reopens it; favicon/share exception already granted.

## 2026-12-30 — Living layer approved and published

Waleed approved the living preview («اعتمد، انشر الطبقة الحية»).
Applied site-wide in suitable sections; project stack cards kept
exactly as they were. No external skill code downloaded or run
(download gated behind a tweet link we do not have); principles
implemented in our own code. Record: `docs/LIVING-LAYER.md`.

## 2026-12-30 — Naming, llms visibility, formal human copy

Waleed rejected «عمليات الذكاء الوكلائي» as a title, ordered
llms.txt hidden from human visitors (footer and page bottoms;
file stays live for agents), and required stricter human formal
copy site-wide, including removing chat phrasing such as
«يؤكده وليد بنفسه». Applied: «أتمتة العمليات بالذكاء
الاصطناعي» / "AI Operations Automation" everywhere including
meta, llms content, agent and MCP; zero human-visible llms.txt
mention on public pages; agent Arabic formalised; commitment
note is now the quiet «القرارات النهائية عند وليد» only where
needed. Regression tests guard all three.

## 2026-12-30 — No credential values or hints anywhere in the repo

Rule (Waleed, explicit): README, docs, code comments and the admin
login page must never contain login usernames, passwords, default
credentials, or hints pointing to them. The only permitted wording
is that credentials are set via Coolify environment variables.
A regression test scans README, docs and .env.example and fails if
a credential value or hint returns. Server has no credential
defaults and refuses to start without the environment variables.

## Five areas of expertise and KYA (2026-12-31)

Agentic economy and agent readiness is a distinct fifth area of expertise with its own page and illustrative simulation (agent request, KYA identity/owner/authority check, permission scope, transaction, audit record). Sectors are context for expertise depth, never a service catalogue or price list; live venture work is translated into formal fields of expertise. No venture-builder wording in either language. Opportunity doors use formal selective naming. KYC/KYB are described through official channels and licensed providers as each sector requires; KYA is the agent identity, owner and authority layer.

## Refinement and three audiences (2026-12-31)

The site serves three visitors equally: a company considering a senior
leadership mandate (capability depth evident, dignified door, never
job-seeking), a business collaboration or partnership, and an
establishment needing a service, routed formally through NX and its
live platforms with a defined scope, never freelance execution.
Capability themes drawn from practice are shown complete and explicit;
they are themes only, with no employers, job titles, dates, employment
achievements or public CV. The approved design and project-card
interaction are preserved; depth is added within the current form.

## No site-as-automation-proof claim (2026-12-31)

Waleed rejected copy presenting this site itself as proof of the
automation expertise ("this site works that way too", agent answering
from approved material, publishing through automated steps): a visitor
does not see that automation, so the claim exposes a gap instead of
proving strength. AI Operations Automation is described formally as
expertise with controls, permissions, human approval and records,
without presenting the personal site as a working example.

## Collaboration and Opportunities classifications (2026-12-31)

The opportunities page is named «التعاون والفرص» / "Collaboration and
Opportunities" and organised in three primary classifications:
senior leadership mandates; business partnerships and collaboration
(market entry, operational transformation, product and platform
collaboration beneath it); and knowledge presence and training
(lectures, workshops and training programmes, formal, never course
selling). The service-request-through-NX door was removed entirely:
a recruiting company seeing a service-via-company door may hesitate,
and services belong to NX surfaces, not the personal site. Legacy
service intents map to operational transformation so old links and
records do not break.

## 2026-12-31 — Public copy must read human; simulation text must be readable

Waleed quoted «الوكلاء يجهزون وينفذون داخل قواعد وضعها إنسان. وأي شيء
ملزم يذهب لإنسان أول…» as machine-written phrasing («يذهب لإنسان»
awkward; even «مالك الوكيل» not good) and ordered a full human-copy
sweep of every public surface in Arabic and English. Standing copy
rule from this batch: read-aloud test, concrete verbs with a named
actor, varied sentence length, minimal tanween, no em dashes, no
rule-of-three stacks, no translated abstract phrases, formal with
presence, never seeking/freelance/service-door tone. Retired
phrasing is guarded by tests so it cannot return through seeds,
settings, llms or MCP descriptions. Same batch, from his screenshot:
illustrative simulation cards must never show pale text; every
simulation state carries explicit colours at 4.5:1 or better on its
own card, light and dark, in both languages.

## 2026-12-31 — NX module transfer decisions

No audit log (no employees), no messaging centre (no commercial
targeting), no per-door forms (one unified form), no manual
campaigns page (share links auto-tracked instead). Content
instructions + run log transferred with NX workflow.

## Four expertise groups, founder first (2026-12-31)

Waleed rejected five areas as narrowing him to trust and payments.
Expertise restructured into four leadership groups with detailed
subfields; NX services (Build, Automate, Connect, Upgrade, Scale,
agent-ready) appear as his expertise, never as offers. Sectors
carry honest depth tiers. Old money/agent-ready URLs redirect.

## Co-founder wording (2026-12-31)

Waleed does not want sole-founder or daily-work phrasing. Canonical:
«شارك وليد في تأسيس NX Solutions، وعمل فيها على تشكيل الفريق وبناء
المنتجات والحلول التقنية التي تساعد الشركات والمنشآت، عبر بناء
المنصات وأتمتة العمليات والربط التقني مع الأنظمة الحكومية والامتثال
والتطوير والتوسع.» English equivalent uses co-founded and technical
integration with government systems. Short labels: co-founder /
شارك في تأسيس. Guard tests enforce it.

## Partnership wording and CTA (2027-01-01)

Waleed approved the third partnership wording. Arabic title:
«شراكة في بناء عمل». Arabic description: «أدخل الشراكات من جهة
المنتج والتشغيل وتطوير الأعمال: منصات وأتمتة وربط وامتثال
وشراكات مع جهات حكومية وشركات. والطرف الآخر يأتي بالسوق أو
الترخيص أو العملاء.» English title: "Partnership in building a
business", with the natural equivalent description. The partnership
button is «لنتواصل» / "Let's talk". The wording lives in the door
content source and propagates to home, collaboration, FAQ, agent,
MCP, llms/llms-full, resume.json and metadata; the rejected title,
description and button are test-guarded and migrated out of persisted
settings and demo seeds.

## Share image v3 (2027-01-01)

Waleed approved v3 from preview before publishing: formal creative
black background, circular photo complete in its original frame, no
dots/circles/orbits behind the photo, photo inset from the card
margins. Versioned filenames `og-ar-v3.jpg` / `og-en-v3.jpg` for
OG/Twitter on all pages; old persisted defaults migrate on boot.


## 2027-01-01 — Public site English only
Waleed approved converting the public site to English only, superseding
the Arabic mirror decision. `/en/*` is canonical, `/` and every
`/ar/*` URL 301-redirect to the English equivalent, and the language
toggle/hreflang/Arabic public surfaces are removed. Sitemap, llms,
metadata/share, public agent and public MCP are English only. The
Arabic admin panel/workflow and all stored data, including Arabic blog
drafts, are preserved unchanged.

## 2027-01-01 — Agent page renamed FAQ
Waleed directed renaming Agent to FAQ because it is not actually an
agent and must not be presented as one. Presentation/interaction stay
similar; only name, URL (`/en/faq/`, old agent URLs 301), persona
wording and machine-file references change. Answers are labelled as
drawn from published site information; no representative claim.
