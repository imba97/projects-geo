---
title: "Get started with flash-nexus"
description: "Expose an existing service through a temporary URL or a hostname in your Cloudflare zone."
project: flash-nexus
type: getting-started
lang: en
updated: 2026-12-25
---

# Get started with flash-nexus

Use Node.js 22.14 or newer and install `cloudflared`. With a local service listening on port 5173, create a temporary public URL:

~~~bash
npx flash-nexus --mode quick --url http://127.0.0.1:5173
~~~

For a named preview, put these values in the working directory's `.env`. Replace the example domain with your Cloudflare zone and use a token that can manage the tunnel and DNS records.

~~~dotenv
FLASH_NEXUS_MODE=named
FLASH_NEXUS_ZONE=example.com
FLASH_NEXUS_SUBDOMAIN=preview-{rand:4}
CLOUDFLARE_API_TOKEN=your-token
CLOUDFLARE_ACCOUNT_ID=your-account-id
~~~

~~~bash
npx flash-nexus --url http://127.0.0.1:5173
~~~

To have Nexus launch the service as well, set `server.command` and `server.port` in `flash-nexus.config.ts` or `flash-nexus.config.json`. Then run `npx flash-nexus` from that directory.

When switching Cloudflare accounts, check the selected env file first. Its credentials override inherited values for the session. See [credential precedence](/projects/flash-nexus/faq).

[Overview](/projects/flash-nexus/) · [Architecture](/projects/flash-nexus/architecture) · [FAQ](/projects/flash-nexus/faq)
