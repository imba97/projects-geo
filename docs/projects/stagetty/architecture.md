---
title: "stagetty — Architecture"
description: "stagetty — A command produces lines while the renderer updates a bounded terminal region. The caller supplies the work and chooses how to present each stage."
project: stagetty
type: architecture
lang: en
updated: 2026-12-25
---

# stagetty — Architecture

A command produces lines while the renderer updates a bounded terminal region. The caller supplies the work and chooses how to present each stage.

## Data flow

~~~text
Command output
  ↓
TTY stage renderer
  ↓
Progress title and rolling log lines
~~~

[Source and README](https://github.com/imba97/stagetty#readme)

[Overview](/projects/stagetty/) · [Getting started](/projects/stagetty/getting-started) · [FAQ](/projects/stagetty/faq)
