---
title: "unplugin-build-stamp — Architecture"
description: "unplugin-build-stamp — The plugin reads metadata during the build. The app can consume a build stamp without executing Git on the client device."
project: unplugin-build-stamp
type: architecture
lang: en
updated: 2026-12-25
---

# unplugin-build-stamp — Architecture

The plugin reads metadata during the build. The app can consume a build stamp without executing Git on the client device.

## Data flow

~~~text
Git revision, package version and build time
  ↓
Bundler plugin
  ↓
Build metadata embedded in the app
~~~

[Source and README](https://github.com/imba97/unplugin-build-stamp#readme)

[Overview](/projects/unplugin-build-stamp/) · [Getting started](/projects/unplugin-build-stamp/getting-started) · [FAQ](/projects/unplugin-build-stamp/faq)
