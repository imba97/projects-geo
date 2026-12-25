---
title: "flash-tunnel FAQ"
description: "FAQ about Cloudflare credentials, named tunnels, and DNS management."
project: flash-tunnel
type: faq
lang: en
updated: 2026-11-19
---

# flash-tunnel FAQ

## What do I need for a quick preview?

Install `cloudflared` and run a local service. Quick Tunnel assigns a temporary public address without using your DNS zone.

## Does flash-tunnel create my DNS record?

No. Named mode expects a hostname your DNS already points at the tunnel. Use [flash-dns](/projects/flash-dns/) for record management or [flash-nexus](/projects/flash-nexus/) for the complete named preview flow.

## Can I call it from an application?

Yes. `startTunnel()` from `@flash-tunnel/sdk` returns a session with its public URL and a `stop()` method.

[Overview](/projects/flash-tunnel/) · [Getting started](/projects/flash-tunnel/getting-started) · [Architecture](/projects/flash-tunnel/architecture)
