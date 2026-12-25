---
title: "nitro-flash-debug Architecture"
description: "The plugin's Nitro hook lifecycle, event context, and logger ownership."
project: nitro-flash-debug
type: architecture
lang: en
updated: 2026-11-19
---

# nitro-flash-debug Architecture

| Hook | Behavior |
| --- | --- |
| `request` | Captures method, path, start time, and a trace ID. Stores the selected logger in the event context. |
| `response` | Emits an HTTP log when the status is an error, the request is slow, or successful-response logging is enabled. |
| `error` | Emits an exception log and marks the request to avoid a second response log for that error. |
| `close` | Closes the shared logger supplied as `logger`. |

Calls to `getNitroFlashDebugLogger(event)` let routes write additional structured events. The plugin also supports a `resolveLogger(event)` callback for per-request loggers. The application owns the lifecycle of loggers returned by that callback.

[Overview](/projects/nitro-flash-debug/) · [Getting started](/projects/nitro-flash-debug/getting-started) · [FAQ](/projects/nitro-flash-debug/faq)
