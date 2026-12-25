---
title: "stagetty — 架构"
description: "stagetty — 命令持续输出日志，渲染器更新终端中的有限区域。调用方提供任务并决定每个阶段的展示方式。"
project: stagetty
type: architecture
lang: zh-CN
updated: 2026-12-25
---

# stagetty — 架构

命令持续输出日志，渲染器更新终端中的有限区域。调用方提供任务并决定每个阶段的展示方式。

## 数据流

~~~text
命令输出
  ↓
终端阶段渲染器
  ↓
进度标题与滚动日志
~~~

[源码与说明](https://github.com/imba97/stagetty#readme)

[总览](/zh/projects/stagetty/) · [快速开始](/zh/projects/stagetty/getting-started) · [常见问题](/zh/projects/stagetty/faq)
