---
title: "bilibili-toy-starter — 总览"
description: "基于 Vue 3 和 Vite 的 Toy 示例应用，包含登录、每日签到、云存档、排行榜、签到分享和标签自动送审。"
project: bilibili-toy-starter
type: project
lang: zh-CN
updated: 2026-12-26
---

# bilibili-toy-starter

这个 Vue 3 与 Vite 脚手架演示一条完整的哔哩哔哩 Toy 使用流程。用户登录后每日签到，累计签到天数会显示在排行榜中。

- 本地开发和 Toy 预览链接使用应用提供的模拟数据。
- 正式 Toy 容器调用平台 SDK。
- 通过 Vitest 测试，使用 ESLint 与 vue-tsc 检查源码。

[脚手架 v1.4.0](https://github.com/imba97/bilibili-toy-starter/tree/v1.4.0) 依赖 [bilibili-toy](/zh/projects/bilibili-toy/) `^0.3.0`。登录后可以查看昵称和 B 站等级，榜单显示参与人数。当天签到后可生成包含日期和累计天数的分享卡片。

[快速开始](/zh/projects/bilibili-toy-starter/getting-started) · [架构](/zh/projects/bilibili-toy-starter/architecture) · [常见问题](/zh/projects/bilibili-toy-starter/faq) · [源码](https://github.com/imba97/bilibili-toy-starter)
