---
title: "lodash-imports — Architecture"
description: "lodash-imports — The package supplies a mapping of identifiers to modules. The auto-import plugin uses it during the build to insert imports for referenced names."
project: lodash-imports
type: architecture
lang: en
updated: 2026-12-25
---

# lodash-imports — Architecture

The package supplies a mapping of identifiers to modules. The auto-import plugin uses it during the build to insert imports for referenced names.

## Data flow

~~~text
Lodash API names
  ↓
Auto-import configuration and source transform
  ↓
Imports in the compiled module
~~~

[Source and README](https://github.com/imba97/lodash-imports#readme)

[Overview](/projects/lodash-imports/) · [Getting started](/projects/lodash-imports/getting-started) · [FAQ](/projects/lodash-imports/faq)
