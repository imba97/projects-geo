---
title: "flash-nexus Architecture"
description: "How Nexus resolves configuration and coordinates tunnel and DNS resources in one preview session."
project: flash-nexus
type: architecture
lang: en
updated: 2026-11-19
---

# flash-nexus Architecture

| Layer | Responsibility |
| --- | --- |
| `flash-nexus` CLI and `@flash-nexus/sdk` | Expose the terminal command and the programmatic `startFlashNexus` entry point. |
| `@flash-nexus/config` | Loads `flash-nexus.config.*` and resolves environment fallbacks. |
| `@flash-nexus/core` | Resolves the origin and hostname, then coordinates the session and cleanup. |
| `flash-tunnel` | Starts the Cloudflare tunnel and manages `cloudflared`. |
| `flash-dns` | Ensures the CNAME for a named tunnel and removes the session-owned record on shutdown. |

For a named preview, Nexus resolves a hostname and passes it to both the tunnel and DNS layers. The DNS record points that hostname at the tunnel target. On session shutdown, cleanup removes the session's DNS record before deprovisioning the tunnel.

[Overview](/projects/flash-nexus/) · [Getting started](/projects/flash-nexus/getting-started) · [FAQ](/projects/flash-nexus/faq)
