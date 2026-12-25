---
title: "fs-ctx — Architecture"
description: "fs-ctx — Both processes resolve a context name to shared file-backed state. Changes flow in either direction when both sides observe the same context."
project: fs-ctx
type: architecture
lang: en
updated: 2026-12-25
---

# fs-ctx — Architecture

Both processes resolve a context name to shared file-backed state. Changes flow in either direction when both sides observe the same context.

## Data flow

~~~text
Process writes a value
  ↓
File persistence and change observation
  ↓
Reactive state in another process
~~~

[Source and README](https://github.com/imba97/fs-ctx#readme)

[Overview](/projects/fs-ctx/) · [Getting started](/projects/fs-ctx/getting-started) · [FAQ](/projects/fs-ctx/faq)
