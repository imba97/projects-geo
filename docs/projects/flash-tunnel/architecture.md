---
title: "flash-tunnel Architecture"
description: "The local origin, Cloudflare adapter, and cloudflared lifecycle in flash-tunnel."
project: flash-tunnel
type: architecture
lang: en
updated: 2026-11-19
---

# flash-tunnel Architecture

The CLI or `startTunnel()` from `@flash-tunnel/sdk` connects a local origin to a Cloudflare edge endpoint. The local origin can be an already running server or a process launched by the session. The Cloudflare adapter starts and supervises `cloudflared`.

Quick mode takes the temporary public URL from Cloudflare. Named mode uses the supplied hostname. DNS setup is independent of the tunnel session. This separation lets [flash-nexus](/projects/flash-nexus/) coordinate DNS and tunnel resources with one lifecycle.

[Overview](/projects/flash-tunnel/) · [Getting started](/projects/flash-tunnel/getting-started) · [FAQ](/projects/flash-tunnel/faq)
