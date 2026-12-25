---
title: "lodash-imports — Getting started"
description: "lodash-imports — In a Vite project with unplugin-auto-import, install lodash-imports as a dev dependency and add LodashImports() to the imports array of AutoImport."
project: lodash-imports
type: getting-started
lang: en
updated: 2026-12-25
---

# lodash-imports — Getting started

## Work from source

~~~bash
git clone https://github.com/imba97/lodash-imports.git
cd lodash-imports
pnpm install
pnpm test
~~~

## Try it in practice

In a Vite project with unplugin-auto-import, install `lodash-imports` as a dev dependency and add `LodashImports()` to the `imports` array of `AutoImport`.

~~~ts
import { defineConfig } from 'vite'
import AutoImport from 'unplugin-auto-import/vite'
import LodashImports from 'lodash-imports'

export default defineConfig({
  plugins: [AutoImport({ imports: [LodashImports()] })]
})
~~~

[Source and README](https://github.com/imba97/lodash-imports#readme)

[Overview](/projects/lodash-imports/) · [Architecture](/projects/lodash-imports/architecture) · [FAQ](/projects/lodash-imports/faq)
