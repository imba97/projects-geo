---
title: "h2l-ranking — Getting started"
description: "h2l-ranking — In a Vue 3 app, run pnpm add h2l-ranking. Import the default H2lRanking component and h2l-ranking/style.css, then pass your tier data to the component."
project: h2l-ranking
type: getting-started
lang: en
updated: 2026-12-25
---

# h2l-ranking — Getting started

## Work from source

~~~bash
git clone https://github.com/imba97/h2l-ranking.git
cd h2l-ranking
pnpm install
pnpm dev
~~~

## Try it in practice

In a Vue 3 app, run `pnpm add h2l-ranking`. Import the default `H2lRanking` component and `h2l-ranking/style.css`, then pass your tier data to the component.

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

[Source and README](https://github.com/imba97/h2l-ranking#readme)

[Overview](/projects/h2l-ranking/) · [Architecture](/projects/h2l-ranking/architecture) · [FAQ](/projects/h2l-ranking/faq)
