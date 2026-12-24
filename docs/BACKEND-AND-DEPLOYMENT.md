# waleed.in backend connection and deployment truth

## Deployment truth (owner-corrected 2026-12-25)

- waleed.in is hosted on the **owner's own server** — the same server as his
  other NX properties — and served through **Coolify**.
- This repo (`wa1eeed/waleed.in`) holds the source. Merging to `main` does
  not publish by itself.
- **Publish step:** the owner deploys the waleed.in application in Coolify
  from repo `main`. Nothing else is required: no DNS change, no external
  static-hosting setup, no registrar edits.
- Domain/DNS and mail run on the owner's existing setup, outside this repo.
  Do not document or perform DNS/mail changes as part of site work.
- Historical note: earlier documentation wrongly described a third-party
  static-hosting route. That was an assumption from stale repo docs, never
  the owner's setup, and it has been removed. Do not reintroduce it.

## After each owner deploy — verification checklist

1. `/en/` and `/ar/` show NX Orbit, 12+ years, NX Solutions section and the
   three gateways (partnership / executive role / cooperation).
2. `/en/cv/`, `/ar/cv/`, `/en/projects/`, `/ar/projects/` load; CV facts
   match the owner's CV file (dates, 3,000+, 20%, institutions).
3. LinkedIn link, real NX logo, contact form classified email, mobile
   layout with no horizontal overflow, `/admin/` opens with its panels.
4. No assistant, no NX-LAM, no old product name outside the historical
   rename note.
5. **Owner visual judgment is acceptance.** Until he sees the deployed
   surface and approves, status is "merged, awaiting deploy/verdict" —
   never claimed live or accepted.

## Admin backend contract (NX Orbit subset)

Static admin at `/admin/` is an API-client prototype: overview, commands,
blog, social media, content calendar, requests (contact-form submissions),
messages; MCP/traffic settings as tabs inside blog/social/calendar; no
standalone settings page; opportunities, tenders, landing pages and
affiliates excluded by design. It becomes live when a backend for the
personal site exists. It must be a **separate tenant/instance** from nx.sa
production; never read or write nx.sa production data from here. Until
then it remains a prototype/API client with honest empty/unconnected
states and no fake live data; MCP/traffic tabs are descriptive notes,
commands are read-only, and `mcpEndpoint` is reserved, not yet wired.

Configure public endpoints in `assets/js/config.js` (no secrets in browser):
```js
window.WALEED_CONFIG = {
  siteId: "waleed-in",
  apiBase: "https://<personal-orbit-host>/api/waleed",
  contactEndpoint: "https://<personal-orbit-host>/api/waleed/requests",
  analyticsEndpoint: "https://<personal-orbit-host>/api/waleed/analytics",
  mcpEndpoint: "https://<personal-orbit-host>/mcp",
  contactEmail: "w@waleed.in"
};
```

Expected authenticated GET routes (Bearer token, CORS limited to
`https://waleed.in`): `/overview`, `/commands`, `/blog/posts`,
`/social/posts`, `/calendar`, `/requests`, `/messages`.
Response: JSON array or `{ "items": [...] }`; items may carry
`title`/`subject`/`name`. Admin renders text only, never injected HTML.
Auth: short-lived token issued by the backend after owner login; admin keeps
it in `sessionStorage` only. Secrets and account connections stay
server-side.

## Contact delivery and analytics

- No `contactEndpoint` (current state): classified email to w@waleed.in
  with intent in the subject (partnership / executive role / cooperation)
  and the visitor's address for reply. This delivers once the owner has
  deployed the current `main`.
- With `contactEndpoint`: POST JSON `{intent,name,organization,message,
  source,page,at,intentLabel,email,locale}`; on failure the form falls back to email and says so.
- Analytics: nothing is sent until `analyticsEndpoint` is set; then
  pageview, gateway and contact-submit events post via sendBeacon,
  honoring Do Not Track (`navigator.doNotTrack === "1"`), sending path,
  referrer and query parameters for source attribution. Note: pages that
  load the analytics script (including `/admin/` and 404) would emit a
  pageview if an endpoint is set — scope this when configuring one.

## Remaining owner steps/decisions

1. Deploy latest `main` in Coolify on his server; visual verdict.
2. Personal NX Orbit backend host + owner login, to fill `apiBase` and make
   `/admin/` live.
3. Whether the NX Orbit rename generalizes to nx.sa (separate decision;
   nx.sa untouched by this repo's work).
