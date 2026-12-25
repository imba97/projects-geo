---
title: "markdown-it-extra-link — Architecture"
description: "markdown-it-extra-link — Version 0.3.1 uses magic-mark to parse references. Each link type resolves a destination and label. Post links use the configured file globs and route pattern."
project: markdown-it-extra-link
type: architecture
lang: en
updated: 2026-12-25
---

# markdown-it-extra-link — Architecture

Version 0.3.1 uses magic-mark to parse references. Each link type resolves a destination and label. Post links use the configured file globs and route pattern.

## Data flow

~~~text
Typed inline reference
  ↓
magic-mark parsing and type-specific formatting
  ↓
Rendered anchor
~~~

[Source and README](https://github.com/imba97/markdown-it-extra-link#readme)

[Overview](/projects/markdown-it-extra-link/) · [Getting started](/projects/markdown-it-extra-link/getting-started) · [FAQ](/projects/markdown-it-extra-link/faq)
