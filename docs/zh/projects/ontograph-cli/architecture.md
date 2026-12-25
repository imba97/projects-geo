---
title: "ontograph-cli — 架构"
description: "ontograph-cli — CLI 按 ID 存储实体，通过带类型的边连接实体。ontograph related 查询相邻实体，ontograph inspect 启动查看器。"
project: ontograph-cli
type: architecture
lang: zh-CN
updated: 2026-12-25
---

# ontograph-cli — 架构

CLI 按 ID 存储实体，通过带类型的边连接实体。`ontograph related` 查询相邻实体，`ontograph inspect` 启动查看器。

## 数据流

~~~text
实体与命名关系
  ↓
图谱存储与遍历
  ↓
搜索结果与关联实体
~~~

[源码与说明](https://github.com/imba97/ontograph-cli#readme)

[总览](/zh/projects/ontograph-cli/) · [快速开始](/zh/projects/ontograph-cli/getting-started) · [常见问题](/zh/projects/ontograph-cli/faq)
