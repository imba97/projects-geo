---
title: "Get started with Flash Debug"
description: "Start the Flash Debug Inspector locally, attach a device, or expose it over HTTPS."
project: flash-debug
type: getting-started
lang: en
updated: 2026-12-25
---

# Get started with Flash Debug

With Node.js 22.14 or newer, start the Inspector without opening a public tunnel:

~~~bash
npx flash-debug --no-tunnel
~~~

Open the local URL printed by the CLI. For device logs, connect the device and put `adb` or `hdc` on your PATH.

~~~bash
npx flash-debug --no-tunnel --adapter adb
npx flash-debug --no-tunnel --adapter hdc
~~~

When multiple devices are connected, add `--device <device-id>`. Use `--adb-path` or `--hdc-path` to select an executable outside PATH.

For a remote device, install `cloudflared` and run `npx flash-debug`. Supply the printed public URL as the producer SDK's `baseUrl`. If you set `FLASH_DEBUG_INGEST_TOKEN` on the server, give the same token to the SDK.

To use a hostname in your own Cloudflare zone, set `FLASH_DEBUG_MODE=named`, `FLASH_DEBUG_ZONE`, and a `FLASH_DEBUG_SUBDOMAIN` pattern such as `fd-{rand:4}`. Add your Cloudflare credentials to the working directory's `.env`, as described in [flash-nexus setup](/projects/flash-nexus/getting-started).

## Send one event from a browser

Flash Debug 0.5.2 enables CORS on the Nitro server. With the server running on its default port and no ingest token configured, try this from a local development page.

~~~js
const response = await fetch('http://127.0.0.1:4517/api/v1/logs/batch', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    protocolVersion: 1,
    items: [{
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
      level: 'info',
      source: 'web',
      message: 'Checkout opened'
    }]
  })
})
console.log(response.status, await response.json())
~~~

Look for `Checkout opened` under the `web` source in the Inspector. If ingestion requires a token, send `Authorization: Bearer <token>` from a trusted client. Keep tokens out of public browser bundles.

The [Flash Debug skills](https://github.com/flash-debug-js/skills) give coding assistants the upload protocol and examples for other languages.

[Overview](/projects/flash-debug/) · [Architecture](/projects/flash-debug/architecture) · [FAQ](/projects/flash-debug/faq)
