---
title: "h2l-ranking-web — Architecture"
description: "h2l-ranking-web — The app manages image input and drag events around the Vue component. IndexedDB and localStorage keep the board in the current browser."
project: h2l-ranking-web
type: architecture
lang: en
updated: 2026-12-25
---

# h2l-ranking-web — Architecture

The app manages image input and drag events around the [Vue component](/projects/h2l-ranking/). IndexedDB and localStorage keep the board in the current browser.

## Data flow

~~~text
Image files or URLs
  ↓
Drag-and-drop board with h2l-ranking
  ↓
Tiers stored in the browser
~~~

[Source and README](https://github.com/imba97/h2l-ranking-web#readme)

[Overview](/projects/h2l-ranking-web/) · [Getting started](/projects/h2l-ranking-web/getting-started) · [FAQ](/projects/h2l-ranking-web/faq)
