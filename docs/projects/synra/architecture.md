---
title: "Synra — Architecture"
description: "Synra — apps/frontend renders the shared interface. apps/electron and apps/mobile integrate it with each platform. The host manages plugin registration and lifecycle."
project: synra
type: architecture
lang: en
updated: 2026-12-25
---

# Synra — Architecture

`apps/frontend` renders the shared interface. `apps/electron` and `apps/mobile` integrate it with each platform. The host manages plugin registration and lifecycle.

## Data flow

~~~text
User opens a feature
  ↓
Vue frontend and plugin host
  ↓
Web, Electron or mobile view
~~~

## Local development preview (unreleased)

The plugin SDK prototype adds `ctx.page.register` on entry and `useSynraNavigate()` for switching pages by path or key. Both depend on a matching host.

[Source and README](https://github.com/synra-app/synra#readme)

[Overview](/projects/synra/) · [Getting started](/projects/synra/getting-started) · [FAQ](/projects/synra/faq)
