---
title: "bilibili-toy-starter — 架构"
description: "脚手架如何连接 Vue 路由、模拟数据、Toy 云存档与排行榜更新。"
project: bilibili-toy-starter
type: architecture
lang: zh-CN
updated: 2026-12-26
---

# bilibili-toy-starter — 架构

`src/pages/` 包含签到、排行榜和关于页面，组合式函数负责登录、每日签到与榜单查询。

1. 等用户登录后再读取个人数据。
2. 从当前用户云存档的 `ci_total` 读取累计天数。
3. 本次签到有效时更新存档，并将成绩提交到排行榜。

开发与预览时，`src/mock/` 的处理器提供浏览器中的示例数据。正式容器中的同一组页面调用 Toy 平台。隐藏自己的榜单条目只改变显示偏好，平台成绩仍保留。

`useRankStore` 维护榜单条目和参与总人数。`CheckinShare.vue` 使用 `src/composables/checkinCard.ts` 生成签到图片，再按运行环境调用原生分享或保存图片。

[总览](/zh/projects/bilibili-toy-starter/) · [快速开始](/zh/projects/bilibili-toy-starter/getting-started) · [常见问题](/zh/projects/bilibili-toy-starter/faq) · [源码](https://github.com/imba97/bilibili-toy-starter)
