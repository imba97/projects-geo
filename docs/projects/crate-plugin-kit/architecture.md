---
title: "crate-plugin-kit — Architecture"
description: "crate-plugin-kit — A plugin provides a cdylib artifact. The kit handles installation and lookup while the host and plugin agree on the exported native interface."
project: crate-plugin-kit
type: architecture
lang: en
updated: 2026-12-25
---

# crate-plugin-kit — Architecture

A plugin provides a `cdylib` artifact. The kit handles installation and lookup while the host and plugin agree on the exported native interface.

## Data flow

~~~text
Crate and target platform
  ↓
Plugin installation and dynamic loading
  ↓
Native functions in the host
~~~

[Source and README](https://github.com/imba97/crate-plugin-kit#readme)

[Overview](/projects/crate-plugin-kit/) · [Getting started](/projects/crate-plugin-kit/getting-started) · [FAQ](/projects/crate-plugin-kit/faq)
