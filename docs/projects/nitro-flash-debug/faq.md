---
title: "nitro-flash-debug FAQ"
description: "FAQ about logged requests, trace IDs, and the supported Nitro versions."
project: nitro-flash-debug
type: faq
lang: en
updated: 2026-11-19
---

# nitro-flash-debug FAQ

## Why don't successful requests appear by default?

The plugin logs responses with status 400 or above and requests that take at least one second by default. Use `includeSuccessfulResponses` to include the rest and `slowRequestMs` to set a different threshold.

## Can I carry a trace ID across services?

Yes. Send `x-trace-id` with the request. The plugin uses it when present and generates an ID otherwise.

## Which Nitro version should I use?

Use a Nitro 3 release covered by the package's published peer dependencies. The range explicitly includes the tested `3.0.261103-rc` release candidate.

[Overview](/projects/nitro-flash-debug/) · [Getting started](/projects/nitro-flash-debug/getting-started) · [Architecture](/projects/nitro-flash-debug/architecture)
