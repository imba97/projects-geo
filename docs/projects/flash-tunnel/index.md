---
title: "flash-tunnel"
description: "A Cloudflare Tunnel CLI and SDK for forwarding traffic to a local service."
project: flash-tunnel
type: project
lang: en
updated: 2026-11-19
---

# flash-tunnel

`flash-tunnel` exposes a local service through Cloudflare Tunnel. Its CLI and SDK can connect to an existing origin, provide a temporary `trycloudflare.com` address, or run a named tunnel for a hostname already configured in DNS.

The package owns the tunnel and `cloudflared` lifecycle. Use [flash-dns](/projects/flash-dns/) for DNS record operations and [flash-nexus](/projects/flash-nexus/) to run both as one preview session.

[Source on GitHub](https://github.com/flash-nexus/flash-tunnel) · [CLI on npm](https://www.npmjs.com/package/flash-tunnel) · [Documentation site](/projects/flash-tunnel-docs/)

[Getting started](/projects/flash-tunnel/getting-started) · [Architecture](/projects/flash-tunnel/architecture) · [FAQ](/projects/flash-tunnel/faq)
