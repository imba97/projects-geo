---
title: "cross-craft — Architecture"
description: "cross-craft — The frontend holds common UI. Electron supplies the desktop shell and Capacitor connects the mobile app with native capabilities."
project: cross-craft
type: architecture
lang: en
updated: 2026-12-25
---

# cross-craft — Architecture

The frontend holds common UI. Electron supplies the desktop shell and Capacitor connects the mobile app with native capabilities.

## Data flow

~~~text
Shared frontend
  ↓
Vite+ workspace and platform adapters
  ↓
Web, desktop and mobile builds
~~~

[Source and README](https://github.com/imba97/cross-craft#readme)

[Overview](/projects/cross-craft/) · [Getting started](/projects/cross-craft/getting-started) · [FAQ](/projects/cross-craft/faq)
