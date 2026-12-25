---
title: "Synra — 架构"
description: "Synra — apps/frontend 渲染共享界面，apps/electron 和 apps/mobile 负责各平台集成。宿主管理插件注册和生命周期。"
project: synra
type: architecture
lang: zh-CN
updated: 2026-12-25
---

# Synra — 架构

`apps/frontend` 渲染共享界面，`apps/electron` 和 `apps/mobile` 负责各平台集成。宿主管理插件注册和生命周期。

## 数据流

~~~text
用户打开功能
  ↓
Vue 前端与插件宿主
  ↓
Web、Electron 或移动端界面
~~~

## 本地开发中，尚未发布

插件 SDK 原型支持在进入插件时调用 `ctx.page.register` 注册页面，并通过 `useSynraNavigate()` 按路径或键名切换页面。两者均需配套宿主。

[源码与说明](https://github.com/synra-app/synra#readme)

[总览](/zh/projects/synra/) · [快速开始](/zh/projects/synra/getting-started) · [常见问题](/zh/projects/synra/faq)
