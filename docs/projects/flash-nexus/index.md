---
title: "flash-nexus"
description: "A CLI and SDK that coordinate local servers, Cloudflare tunnels, and DNS records for shareable previews."
project: flash-nexus
type: project
lang: en
updated: 2026-12-26
---

# flash-nexus

`flash-nexus` turns a local service into a shareable preview. It can start your development command or attach to an existing service. Quick mode gives you a temporary Cloudflare URL. Named mode uses a hostname in your Cloudflare zone.

Nexus coordinates the session. [flash-tunnel](/projects/flash-tunnel/) forwards traffic, and [flash-dns](/projects/flash-dns/) manages the DNS record for a named session. Applications such as [Flash Debug](/projects/flash-debug/) can embed the same workflow through `@flash-nexus/sdk`.

[Source on GitHub](https://github.com/flash-nexus/flash-nexus) · [CLI on npm](https://www.npmjs.com/package/flash-nexus)

For files or directories, [Flash Share](/projects/flash-share/) provides previews and downloads. See the [Flash Nexus guide](https://flash-nexus.imba97.dev/) for configuration.

[Getting started](/projects/flash-nexus/getting-started) · [Architecture](/projects/flash-nexus/architecture) · [FAQ](/projects/flash-nexus/faq)
