# api-proxy

A Cloudflare Worker that serves the API at `https://api.where-was-that.com` by forwarding every request to the existing Cloud Function (`whereWasThatServer` in `where-was-that-490000`).

**Why:** Google Safe Browsing flagged the shared `*.cloudfunctions.net` URL as phishing (Dec 2026). The function itself was checked and is clean; a Google login flow on a shared cloud domain matches phishing patterns. Serving the API from our own domain keeps the browser off the flagged hostname.

A Firebase Hosting rewrite wasn't possible: Hosting lives in `where-was-that-place` and the function in `where-was-that-490000`, and Hosting can only rewrite to functions in its own project.

In the redesign, the real API (Hono on Workers) replaces this proxy on the same hostname.

## Develop and deploy

Requires Node 22.19+ (wrangler's minimum); `.nvmrc` pins 24, so run `nvm use` first.

```sh
npm install
npm run dev      # local proxy on http://localhost:8787
npm run deploy   # first time: npx wrangler login
```

Deploying creates the `api.where-was-that.com` DNS record and certificate automatically (the domain's DNS is on Cloudflare). Not part of CI yet: deploys are manual.
