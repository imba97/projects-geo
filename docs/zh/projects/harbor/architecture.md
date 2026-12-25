---
title: "Harbor — 架构"
description: "Harbor — Harbor 将依赖排在使用它的包之前。预检会在上传前发现依赖环以及与 publish = false 冲突的配置。"
project: harbor
type: architecture
lang: zh-CN
updated: 2026-12-25
---

# Harbor — 架构

Harbor 将依赖排在使用它的包之前。预检会在上传前发现依赖环以及与 `publish = false` 冲突的配置。

## 数据流

~~~text
工作区清单
  ↓
依赖图与发布预检
  ↓
按顺序排列的待发布包
~~~

[源码与说明](https://github.com/imba97/harbor#readme)

[总览](/zh/projects/harbor/) · [快速开始](/zh/projects/harbor/getting-started) · [常见问题](/zh/projects/harbor/faq)
