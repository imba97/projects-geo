---
title: "bigseek-js — Architecture"
description: "bigseek-js — The client loads a binary index built by Bigseek. Subscriptions expose readiness, the active engine and errors so the search UI can respond to loading failures."
project: bigseek-js
type: architecture
lang: en
updated: 2026-12-25
---

# bigseek-js — Architecture

The client loads a binary index built by [Bigseek](/projects/bigseek/). Subscriptions expose readiness, the active engine and errors so the search UI can respond to loading failures.

## Data flow

~~~text
Keywords and filters
  ↓
Search client and worker
  ↓
Ranked matches and engine status
~~~

[Source and README](https://github.com/imba97/bigseek-js#readme)

[Overview](/projects/bigseek-js/) · [Getting started](/projects/bigseek-js/getting-started) · [FAQ](/projects/bigseek-js/faq)
