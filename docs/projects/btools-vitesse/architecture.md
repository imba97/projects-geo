---
title: "btools-vitesse — Architecture"
description: "btools-vitesse — The build produces the web interface, background logic and content scripts separately. The manifest ties these parts together in the extension directory."
project: btools-vitesse
type: architecture
lang: en
updated: 2026-12-25
---

# btools-vitesse — Architecture

The build produces the web interface, background logic and content scripts separately. The manifest ties these parts together in the extension directory.

## Data flow

~~~text
Bilibili page
  ↓
Content script and background process
  ↓
In-page extension controls
~~~

[Source and README](https://github.com/imba97/btools-vitesse#readme)

[Overview](/projects/btools-vitesse/) · [Getting started](/projects/btools-vitesse/getting-started) · [FAQ](/projects/btools-vitesse/faq)
