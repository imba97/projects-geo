---
title: "ext-kit — Architecture"
description: "ext-kit — Messaging connects the extension pages and background worker. Storage exposes a Vue ref over a local browser storage backend and propagates changes across contexts."
project: ext-kit
type: architecture
lang: en
updated: 2026-12-25
---

# ext-kit — Architecture

Messaging connects the extension pages and background worker. Storage exposes a Vue ref over a local browser storage backend and propagates changes across contexts.

## Data flow

~~~text
Extension pages and background worker
  ↓
Namespaced messaging and storage adapters
  ↓
Replies and synchronized values
~~~

[Source and README](https://github.com/imba97/ext-kit#readme)

[Overview](/projects/ext-kit/) · [Getting started](/projects/ext-kit/getting-started) · [FAQ](/projects/ext-kit/faq)
