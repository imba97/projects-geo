---
title: "bilibili-toy — 快速开始"
description: "安装 bilibili-toy 0.3.0，检测 Toy 宿主能力并读取排行榜。"
project: bilibili-toy
type: getting-started
lang: zh-CN
updated: 2026-12-26
---

# bilibili-toy — 快速开始

~~~bash
pnpm add bilibili-toy@0.3.0
~~~

在页面头部加载[官方宿主 SDK](https://www.bilibili.com/toy/publish/sdk)，然后启动应用。

~~~html
<script src="https://s1.hdslb.com/bfs/seed/toy/app/sdk/toy-sdk.js"></script>
~~~

## 在 Toy 容器中读取榜单

~~~ts
import { rank, toy } from 'bilibili-toy'

await toy.ready()
if (await toy.isSupport('getRankInfo')) {
  const result = await rank.info({ board: 1, withScoreNote: true })
  console.log(result.total, result.list)
}
~~~

`total` 表示全部参与人数，不受返回条数限制。旧宿主可在支持时回退到 `rank.list()`。在普通浏览器里调试界面时，可先用脚手架的示例数据。

[Starter v1.4.0](/zh/projects/bilibili-toy-starter/getting-started) 演示如何显示榜单总人数并分享签到图片。

[总览](/zh/projects/bilibili-toy/) · [架构](/zh/projects/bilibili-toy/architecture) · [常见问题](/zh/projects/bilibili-toy/faq) · [源码](https://github.com/imba97/bilibili-toy)
