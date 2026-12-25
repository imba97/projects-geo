---
title: "nano-pastel — 架构"
description: "nano-pastel — 交替分组利用不同色相范围区分相邻项。哈希模式根据分组键决定颜色。"
project: nano-pastel
type: architecture
lang: zh-CN
updated: 2026-12-25
---

# nano-pastel — 架构

交替分组利用不同色相范围区分相邻项。哈希模式根据分组键决定颜色。

## 数据流

~~~text
分组键与色板
  ↓
交替选色或哈希选色
  ↓
按分组键索引的颜色
~~~

[源码与说明](https://github.com/imba97/nano-pastel#readme)

[总览](/zh/projects/nano-pastel/) · [快速开始](/zh/projects/nano-pastel/getting-started) · [常见问题](/zh/projects/nano-pastel/faq)
