---
title: "Get started with flash-dns"
description: "Plan and apply a Cloudflare DNS record for a project."
project: flash-dns
type: getting-started
lang: en
updated: 2026-11-19
---

# Get started with flash-dns

Use Node.js 22.14 or newer and set `CLOUDFLARE_API_TOKEN` to a token with access to the zone. Save a `flash-dns.config.json` in the project directory:

~~~json
{
  "zone": "example.com",
  "project": { "name": "my-app", "id": "ci:my-app" },
  "naming": { "template": "{project}.preview.example.com" },
  "record": { "type": "A", "content": "192.0.2.1" }
}
~~~

Replace the example zone, hostname template, and documentation IP with your values. Keep `project.id` stable.

~~~bash
npx flash-dns plan
npx flash-dns ensure
~~~

`plan` reads the existing state and shows what would change. `ensure` can create a missing record or update one the caller owns. To generate a starter configuration, run `npx flash-dns init`.

[Overview](/projects/flash-dns/) · [Architecture](/projects/flash-dns/architecture) · [FAQ](/projects/flash-dns/faq)
