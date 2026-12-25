---
title: "npm-plugin-kit — Architecture"
description: "npm-plugin-kit — The host ID scopes the installation directory. list() separates package metadata from the kit’s installation records so the host can display both."
project: npm-plugin-kit
type: architecture
lang: en
updated: 2026-12-25
---

# npm-plugin-kit — Architecture

The host ID scopes the installation directory. `list()` separates package metadata from the kit’s installation records so the host can display both.

## Data flow

~~~text
Plugin package name
  ↓
npm installation and module loading
  ↓
Plugin exports for the host
~~~

[Source and README](https://github.com/imba97/npm-plugin-kit#readme)

[Overview](/projects/npm-plugin-kit/) · [Getting started](/projects/npm-plugin-kit/getting-started) · [FAQ](/projects/npm-plugin-kit/faq)
