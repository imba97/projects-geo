---
title: "bilibili-toy — Getting started"
description: "Install bilibili-toy 0.3.0 and read a leaderboard in a Toy page with host capability checks."
project: bilibili-toy
type: getting-started
lang: en
updated: 2026-12-26
---

# bilibili-toy — Getting started

~~~bash
pnpm add bilibili-toy@0.3.0
~~~

Load the [official host SDK](https://www.bilibili.com/toy/publish/sdk) in the page head before running the application.

~~~html
<script src="https://s1.hdslb.com/bfs/seed/toy/app/sdk/toy-sdk.js"></script>
~~~

## Read a board in the Toy container

~~~ts
import { rank, toy } from 'bilibili-toy'

await toy.ready()
if (await toy.isSupport('getRankInfo')) {
  const result = await rank.info({ board: 1, withScoreNote: true })
  console.log(result.total, result.list)
}
~~~

`total` counts all participants even if you limit the returned rows. For an older host, use `rank.list()` if available. In a regular browser, use the starter’s demo data to test the UI.

[Starter v1.4.0](/projects/bilibili-toy-starter/getting-started) shows the total participant count and shares a check-in image.

[Overview](/projects/bilibili-toy/) · [Architecture](/projects/bilibili-toy/architecture) · [FAQ](/projects/bilibili-toy/faq) · [Source](https://github.com/imba97/bilibili-toy)
