# threat-id-site

Public marketing + signup landing for **Omega Point Threat ID** — a community bad-actor
IP registry and $1 sensor network. **Landing only. No product source lives here.**

- Single static `index.html` (self-contained CSS/JS) + brand assets under `assets/`.
- The signup form POSTs to the private `threat-id` Worker's `/signup`. Set the endpoint
  in `index.html` (`SIGNUP_ENDPOINT`) at go-live; until then it shows a "launching" notice.
- Product logic (membership, billing, sensor provisioning, the registry itself) is in the
  **private** `threat-id` repo and `omega-intel-enricher` — never here.

## Deploy (Cloudflare Pages)
```
wrangler pages deploy . --project-name threat-id-site --branch production
```
Then bind `threat-id.omegapointsolutions.com` and set `SIGNUP_ENDPOINT` to the deployed Worker URL.

© 2026 Omega Point Solutions LLC. All rights reserved.
