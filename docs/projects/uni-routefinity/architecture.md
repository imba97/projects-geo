---
title: "uni-routefinity — Architecture"
description: "uni-routefinity — The router records a logical path alongside the bounded native page stack. It consults this history when the native stack can no longer represent the full journey."
project: uni-routefinity
type: architecture
lang: en
updated: 2026-12-25
---

# uni-routefinity — Architecture

The router records a logical path alongside the bounded native page stack. It consults this history when the native stack can no longer represent the full journey.

## Data flow

~~~text
Navigation requests
  ↓
Logical history and native stack policy
  ↓
Page transition or fallback
~~~

[Source and README](https://github.com/imba97/uni-routefinity#readme)

[Overview](/projects/uni-routefinity/) · [Getting started](/projects/uni-routefinity/getting-started) · [FAQ](/projects/uni-routefinity/faq)
