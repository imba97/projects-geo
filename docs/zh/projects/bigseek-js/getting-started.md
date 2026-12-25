---
title: "bigseek-js — 快速开始"
description: "bigseek-js — 在应用中执行 pnpm add bigseek。在 Worker 里为 serveSearch 配置加载脚本、Wasm 和索引地址，在页面中用 createSearchClient 查询。"
project: bigseek-js
type: getting-started
lang: zh-CN
updated: 2026-12-25
---

# bigseek-js — 快速开始

## 从源码运行

~~~bash
git clone https://github.com/imba97/bigseek-js.git
cd bigseek-js
pnpm install
pnpm test
~~~

## 实际用法

在应用中执行 `pnpm add bigseek`。在 Worker 里为 `serveSearch` 配置加载脚本、Wasm 和索引地址，在页面中用 `createSearchClient` 查询。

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

[源码与说明](https://github.com/imba97/bigseek-js#readme)

[总览](/zh/projects/bigseek-js/) · [架构](/zh/projects/bigseek-js/architecture) · [常见问题](/zh/projects/bigseek-js/faq)
