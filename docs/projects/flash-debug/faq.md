---
title: "Flash Debug FAQ"
description: "Common questions about local mode, shared environment variables, and log sources."
project: flash-debug
type: faq
lang: en
updated: 2026-12-25
---

# Flash Debug FAQ

## Can I use Flash Debug without Cloudflare?

Yes. Use `npx flash-debug --no-tunnel` for a local Inspector. This also works for ADB and HDC device logs.

## Can it share a configuration with flash-nexus?

Yes. Both can read `FLASH_NEXUS_MODE`, `FLASH_NEXUS_ZONE`, and `FLASH_NEXUS_SUBDOMAIN` from the same `.env`. Flash Debug gives precedence to its CLI options, then its own `FLASH_DEBUG_*` values, then shared and lower-level environment fallbacks, then `flash-debug.config.*` and defaults.

## Which producer should I use?

Use ADB or HDC for device log streams. Connect the [Dart SDK](/projects/flash-debug-flutter-sdk/) for events from Flutter application code, or use [the Nitro plugin](/projects/nitro-flash-debug/) for server request and exception logs.

## Why does a batch return 400, 401 or 413?

The [batch handler](https://github.com/flash-debug-js/flash-debug/blob/v0.5.2/packages/server/server/routes/api/v1/logs/batch.post.ts) requires a nonempty `items` array. Each record needs `id`, `timestamp`, `level`, `source` and `message`. Allowed levels are `debug`, `info`, `warning` and `error`.

- **400** — Check those fields and use protocol version 1.
- **401** — Match the Bearer token to `FLASH_DEBUG_INGEST_TOKEN`.
- **413** — Split the batch. Send at most 100 events and 1 MiB per request.

[Overview](/projects/flash-debug/) · [Getting started](/projects/flash-debug/getting-started) · [Architecture](/projects/flash-debug/architecture)
