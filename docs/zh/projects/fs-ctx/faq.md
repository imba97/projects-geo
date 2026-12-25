---
title: "fs-ctx — 常见问题"
description: "fs-ctx — 为什么第一次读取为空？"
project: fs-ctx
type: faq
lang: zh-CN
updated: 2026-12-25
---

# fs-ctx — 常见问题

## 为什么第一次读取为空？

首次读值前等待 `ctx.ready()`，并检查上下文名称是否一致、两个进程能否访问同一文件。

## 如何在本地验证？

按[快速开始](/zh/projects/fs-ctx/getting-started)准备源码，然后运行 `pnpm test`。

[源码与说明](https://github.com/imba97/fs-ctx#readme)

[总览](/zh/projects/fs-ctx/) · [快速开始](/zh/projects/fs-ctx/getting-started) · [架构](/zh/projects/fs-ctx/architecture)
