---
title: "crate-plugin-kit — 架构"
description: "crate-plugin-kit — 插件提供 cdylib 产物。工具包负责安装与查找，宿主与插件需约定导出的原生接口。"
project: crate-plugin-kit
type: architecture
lang: zh-CN
updated: 2026-12-25
---

# crate-plugin-kit — 架构

插件提供 `cdylib` 产物。工具包负责安装与查找，宿主与插件需约定导出的原生接口。

## 数据流

~~~text
包与目标平台
  ↓
安装插件并动态加载
  ↓
宿主中的原生函数
~~~

[源码与说明](https://github.com/imba97/crate-plugin-kit#readme)

[总览](/zh/projects/crate-plugin-kit/) · [快速开始](/zh/projects/crate-plugin-kit/getting-started) · [常见问题](/zh/projects/crate-plugin-kit/faq)
