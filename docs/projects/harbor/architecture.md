---
title: "Harbor — Architecture"
description: "Harbor — Harbor sorts dependencies before their consumers. A preflight catches cycles and conflicts with publish = false before the registry receives an upload."
project: harbor
type: architecture
lang: en
updated: 2026-12-25
---

# Harbor — Architecture

Harbor sorts dependencies before their consumers. A preflight catches cycles and conflicts with `publish = false` before the registry receives an upload.

## Data flow

~~~text
Workspace manifests
  ↓
Dependency graph and release checks
  ↓
Ordered list of publishable crates
~~~

[Source and README](https://github.com/imba97/harbor#readme)

[Overview](/projects/harbor/) · [Getting started](/projects/harbor/getting-started) · [FAQ](/projects/harbor/faq)
