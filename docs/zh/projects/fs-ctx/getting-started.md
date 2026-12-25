---
title: "fs-ctx — 快速开始"
description: "fs-ctx — 在两个 Node.js 程序中安装 fs-ctx。在一端修改文件上下文的 ctx.value.count，另一端用相同名称调用 createFileContext 并等待 ctx.ready()。"
project: fs-ctx
type: getting-started
lang: zh-CN
updated: 2026-12-25
---

# fs-ctx — 快速开始

## 从源码运行

~~~bash
git clone https://github.com/imba97/fs-ctx.git
cd fs-ctx
pnpm install
pnpm test
~~~

## 实际用法

在两个 Node.js 程序中安装 `fs-ctx`。在一端修改文件上下文的 `ctx.value.count`，另一端用相同名称调用 `createFileContext` 并等待 `ctx.ready()`。

[源码与说明](https://github.com/imba97/fs-ctx#readme)

[总览](/zh/projects/fs-ctx/) · [架构](/zh/projects/fs-ctx/architecture) · [常见问题](/zh/projects/fs-ctx/faq)
