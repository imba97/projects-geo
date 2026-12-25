---
title: "unplugin-build-stamp — 架构"
description: "unplugin-build-stamp — 插件在构建期间读取元数据。应用可直接读取构建标记，客户端无需执行 Git。"
project: unplugin-build-stamp
type: architecture
lang: zh-CN
updated: 2026-12-25
---

# unplugin-build-stamp — 架构

插件在构建期间读取元数据。应用可直接读取构建标记，客户端无需执行 Git。

## 数据流

~~~text
Git 版本、包版本与构建时间
  ↓
构建插件
  ↓
嵌入应用的构建信息
~~~

[源码与说明](https://github.com/imba97/unplugin-build-stamp#readme)

[总览](/zh/projects/unplugin-build-stamp/) · [快速开始](/zh/projects/unplugin-build-stamp/getting-started) · [常见问题](/zh/projects/unplugin-build-stamp/faq)
