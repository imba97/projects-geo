---
title: "npm-plugin-kit — 常见问题"
description: "npm-plugin-kit — Electron 中如何指定 npm 可执行文件？"
project: npm-plugin-kit
type: faq
lang: zh-CN
updated: 2026-12-25
---

# npm-plugin-kit — 常见问题

## Electron 中如何指定 npm 可执行文件？

如果打包后的应用无法从进程路径找到 npm，调用 `createNpmPlugin` 时显式传入 `npmPath`。

## 如何在本地验证？

按[快速开始](/zh/projects/npm-plugin-kit/getting-started)准备源码，然后运行 `pnpm test`。

[源码与说明](https://github.com/imba97/npm-plugin-kit#readme)

[总览](/zh/projects/npm-plugin-kit/) · [快速开始](/zh/projects/npm-plugin-kit/getting-started) · [架构](/zh/projects/npm-plugin-kit/architecture)
