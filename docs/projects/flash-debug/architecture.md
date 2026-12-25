---
title: "Flash Debug Architecture"
description: "How the CLI, Nitro server, Inspector, and log producers fit together."
project: flash-debug
type: architecture
lang: en
updated: 2026-11-19
---

# Flash Debug Architecture

| Part | Responsibility |
| --- | --- |
| `flash-debug` CLI | Starts the local server, optionally attaches a device and opens a public tunnel. |
| `@flash-debug/server` | Runs Nitro, receives batches, and streams records to the Inspector using server-sent events. |
| `@flash-debug/inspector` | Renders the log list, search and filters, and structured log details. |
| Device adapters and logger SDKs | Convert Android logcat, HarmonyOS HiLog, and application events into the shared log format. |
| `@flash-nexus/sdk` | Provides public access to the same local API and Inspector. |

Logger SDKs use `POST /api/v1/logs/batch`. The Inspector reads stored records over HTTP and receives live updates over `/api/v1/stream`. Device adapters also expose controls for supported collection filters. Producer SDKs do not need to know how the public URL was created.

[Overview](/projects/flash-debug/) · [Getting started](/projects/flash-debug/getting-started) · [FAQ](/projects/flash-debug/faq)
