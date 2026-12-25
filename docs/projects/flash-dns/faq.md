---
title: "flash-dns FAQ"
description: "FAQ about providers, safe previews, and the DNS record ownership model."
project: flash-dns
type: faq
lang: en
updated: 2026-11-19
---

# flash-dns FAQ

## Can I preview a change without writing?

Yes. `npx flash-dns plan` displays the intended operation without changing DNS. A successful repeated `ensure` with the same input is a no-op.

## Can it overwrite an existing record from another tool?

It reports a conflict when a record at the target is unmanaged or owned by somebody else. Keep the project owner ID stable across CI runs.

## Do I need cloudflared?

No. The Cloudflare adapter uses its DNS API. Use [flash-tunnel](/projects/flash-tunnel/) for tunneling and [flash-nexus](/projects/flash-nexus/) for an integrated network preview.

[Overview](/projects/flash-dns/) · [Getting started](/projects/flash-dns/getting-started) · [Architecture](/projects/flash-dns/architecture)
