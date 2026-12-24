# waleed.in backend connection and deployment truth

## Verified live state (2026-12-24)
- `https://waleed.in/en/` and `/ar/` still serve the pre-development version
  (NX-LAM card, "Open to opportunities"), `Server: nginx`, old Last-Modified.
- `/admin/` is not served live yet.
- Conclusion: the live domain is **not** currently publishing this repo's
  `main` through GitHub Pages, despite the CNAME file. Merging to GitHub
  alone does not update the live site until hosting is pointed at the repo.

Public DNS A record points to the owner's VPS (same IP as nx.sa), and `www`
has no record. Mail MX (Zoho) is separate and unaffected by A/CNAME changes.

## Owner deploy step (choose one)
1. **GitHub Pages:** repo Settings → Pages → Deploy from branch `main` / root,
   custom domain `waleed.in`, enforce HTTPS; point DNS A records to GitHub
   Pages (185.199.108.153, .109.153, .110.153, .111.153) and `www` CNAME to
   `wa1eeed.github.io`. Remove any nginx/hosting record that shadows it.
2. **Existing nginx host / Coolify:** deploy this repo's `main` as a static
   site to that host (document root = repo root), then reload. This keeps
   current DNS and is the smaller change if the host is already his.

After either: verify `/en/`, `/ar/`, `/admin/`, gateways, LinkedIn, NX logo,
mobile layout. Owner visual judgment is acceptance.

## Admin backend contract (NX Orbit subset)
Static admin at `/admin/` is complete as a client. It becomes live when a
backend for the personal site exists. It must be a **separate tenant/instance**
from nx.sa production; never read or write nx.sa production data from here.

Configure public endpoints in `assets/js/config.js` (no secrets in browser):
```js
window.WALEED_CONFIG = {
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
it in `sessionStorage` only. MCP/traffic settings live as tabs inside blog,
social and calendar panels; secrets and account connections stay server-side.

## Contact delivery and analytics
- No `contactEndpoint`: classified mailto to w@waleed.in with intent in the
  subject (partnership / executive role / cooperation). This delivers today
  once the new static site is deployed.
- With `contactEndpoint`: POST JSON `{intent,name,organization,message,
  source,page,at}`; on failure the form falls back to mailto and says so.
- Analytics: nothing is sent until `analyticsEndpoint` is set; then pageview,
  gateway and contact-submit events post via sendBeacon, honoring
  Do Not Track, including UTM parameters for source attribution.

## Remaining owner decisions
1. Hosting route above (Pages DNS vs existing nginx/Coolify deploy).
2. Personal NX Orbit backend host + owner login, to fill `apiBase`.
3. Whether NX Orbit rename generalizes to nx.sa (separate decision).
