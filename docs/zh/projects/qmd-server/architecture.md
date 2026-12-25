---
title: "qmd-server — 架构"
description: "本地 qmd-server 原型如何把请求转换为 qmd 命令并限制结果数量。"
project: qmd-server
type: architecture
lang: zh-CN
updated: 2026-12-25
---

# qmd-server — 架构

Node.js 监听器把请求交给 H3。`/search` 调用 `qmd query` 执行混合搜索，`/simple` 调用 `qmd search` 执行关键词搜索。

适配器通过 `QMD_PATH` 读取可执行文件位置，将查询内容和结果上限作为命令参数传入，再把非空输出行转换为带排名的条目。本地实现的命令超时时间为 30 秒。

[总览](/zh/projects/qmd-server/) · [快速开始](/zh/projects/qmd-server/getting-started) · [常见问题](/zh/projects/qmd-server/faq)
