---
title: "bigseek-js — 架构"
description: "bigseek-js — 客户端加载 Bigseek 生成的二进制索引。界面可订阅就绪状态、当前引擎和错误，并在加载失败时提示用户。"
project: bigseek-js
type: architecture
lang: zh-CN
updated: 2026-12-25
---

# bigseek-js — 架构

客户端加载 [Bigseek](/zh/projects/bigseek/) 生成的二进制索引。界面可订阅就绪状态、当前引擎和错误，并在加载失败时提示用户。

## 数据流

~~~text
关键词与筛选条件
  ↓
搜索客户端与 Worker
  ↓
排序后的匹配项与引擎状态
~~~

[源码与说明](https://github.com/imba97/bigseek-js#readme)

[总览](/zh/projects/bigseek-js/) · [快速开始](/zh/projects/bigseek-js/getting-started) · [常见问题](/zh/projects/bigseek-js/faq)
