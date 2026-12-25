---
title: "bigseek-js — Getting started"
description: "bigseek-js — Run pnpm add bigseek in the web app. Configure serveSearch in a worker with the JavaScript glue, Wasm and index URLs. Query it from the page with createSearchClient."
project: bigseek-js
type: getting-started
lang: en
updated: 2026-12-25
---

# bigseek-js — Getting started

## Work from source

~~~bash
git clone https://github.com/imba97/bigseek-js.git
cd bigseek-js
pnpm install
pnpm test
~~~

## Try it in practice

Run `pnpm add bigseek` in the web app. Configure `serveSearch` in a worker with the JavaScript glue, Wasm and index URLs. Query it from the page with `createSearchClient`.

~~~ts
import { serveSearch } from 'bigseek'

serveSearch({
  wasm: {
    glueUrl: '/search/bigseek.js',
    wasmUrl: '/search/bigseek_bg.wasm',
    indexUrl: '/search/search.idx'
  }
})
~~~

[Source and README](https://github.com/imba97/bigseek-js#readme)

[Overview](/projects/bigseek-js/) · [Architecture](/projects/bigseek-js/architecture) · [FAQ](/projects/bigseek-js/faq)
