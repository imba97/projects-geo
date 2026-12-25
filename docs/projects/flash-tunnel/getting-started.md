---
title: "Get started with flash-tunnel"
description: "Open a temporary Cloudflare tunnel to a local service or use a hostname already configured in DNS."
project: flash-tunnel
type: getting-started
lang: en
updated: 2026-11-19
---

# Get started with flash-tunnel

With Node.js 22.14 or newer and `cloudflared` on PATH, start a local service and run:

~~~bash
npx flash-tunnel --mode quick --url http://127.0.0.1:4317
~~~

Use the printed URL to access the service while the session is running.

For a hostname already configured in DNS, pass it explicitly and provide Cloudflare credentials through the environment or `.env`:

~~~bash
npx flash-tunnel --mode named --hostname preview.example.com --url http://127.0.0.1:4317
~~~

To open a named preview and create its DNS record together, use [flash-nexus](/projects/flash-nexus/getting-started).

[Overview](/projects/flash-tunnel/) · [Architecture](/projects/flash-tunnel/architecture) · [FAQ](/projects/flash-tunnel/faq)
