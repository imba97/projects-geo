---
title: "cross-craft — 架构"
description: "cross-craft — 公共界面由前端实现，Electron 提供桌面外壳，Capacitor 让移动端访问原生能力。"
project: cross-craft
type: architecture
lang: zh-CN
updated: 2026-12-25
---

# cross-craft — 架构

公共界面由前端实现，Electron 提供桌面外壳，Capacitor 让移动端访问原生能力。

## 数据流

~~~text
共享前端
  ↓
Vite+ 工作区与平台适配层
  ↓
网页、桌面和移动端产物
~~~

[源码与说明](https://github.com/imba97/cross-craft#readme)

[总览](/zh/projects/cross-craft/) · [快速开始](/zh/projects/cross-craft/getting-started) · [常见问题](/zh/projects/cross-craft/faq)
