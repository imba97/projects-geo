---
title: "ontograph-cli — Architecture"
description: "ontograph-cli — The CLI stores entities by ID and connects them with typed edges. ontograph related reads a neighborhood and ontograph inspect opens the inspector."
project: ontograph-cli
type: architecture
lang: en
updated: 2026-12-25
---

# ontograph-cli — Architecture

The CLI stores entities by ID and connects them with typed edges. `ontograph related` reads a neighborhood and `ontograph inspect` opens the inspector.

## Data flow

~~~text
Entities and named relations
  ↓
Graph storage and traversal
  ↓
Search results and connected entities
~~~

[Source and README](https://github.com/imba97/ontograph-cli#readme)

[Overview](/projects/ontograph-cli/) · [Getting started](/projects/ontograph-cli/getting-started) · [FAQ](/projects/ontograph-cli/faq)
