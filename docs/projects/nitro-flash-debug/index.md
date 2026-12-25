---
title: "nitro-flash-debug"
description: "Nitro and H3 integration that sends HTTP request and exception logs to Flash Debug through an injected logger."
project: nitro-flash-debug
type: project
lang: en
updated: 2026-11-19
---

# nitro-flash-debug

`nitro-flash-debug` is a Nitro plugin for recording HTTP responses, slow requests, and uncaught exceptions. It exposes the request's logger and trace ID through the H3 event context so your routes can add application events to the same log stream.

The application supplies the logger. Pair the plugin with `@flash-debug/logger` to view the logs in a local or remote [Flash Debug Inspector](/projects/flash-debug/).

[GitHub repository](https://github.com/flash-debug-js/nitro-flash-debug) · [npm package](https://www.npmjs.com/package/nitro-flash-debug)

[Getting started](/projects/nitro-flash-debug/getting-started) · [Architecture](/projects/nitro-flash-debug/architecture) · [FAQ](/projects/nitro-flash-debug/faq)
