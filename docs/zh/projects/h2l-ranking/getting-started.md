---
title: "h2l-ranking — 快速开始"
description: "h2l-ranking — 在 Vue 3 应用中运行 pnpm add h2l-ranking。导入默认组件 H2lRanking 和 h2l-ranking/style.css，再传入分级数据。"
project: h2l-ranking
type: getting-started
lang: zh-CN
updated: 2026-12-25
---

# h2l-ranking — 快速开始

## 从源码运行

~~~bash
git clone https://github.com/imba97/h2l-ranking.git
cd h2l-ranking
pnpm install
pnpm dev
~~~

## 实际用法

在 Vue 3 应用中运行 `pnpm add h2l-ranking`。导入默认组件 `H2lRanking` 和 `h2l-ranking/style.css`，再传入分级数据。

~~~vue
<script setup lang="ts">
import H2lRanking from 'h2l-ranking'
import 'h2l-ranking/style.css'

const rankings = {
  hang: [{ title: 'Sunrise', cover: '/sunrise.jpg' }],
  upper: [],
  middle: [],
  lower: [],
  la: []
}
</script>

<template>
  <H2lRanking :rankings="rankings" />
</template>
~~~

[源码与说明](https://github.com/imba97/h2l-ranking#readme)

[总览](/zh/projects/h2l-ranking/) · [架构](/zh/projects/h2l-ranking/architecture) · [常见问题](/zh/projects/h2l-ranking/faq)
