---
title: "flash-tunnel-docs 快速开始"
description: "在本地运行 Flash Nexus 双语文档站。"
project: flash-tunnel-docs
type: getting-started
lang: zh-CN
updated: 2026-11-19
---

# flash-tunnel-docs 快速开始

使用 Node.js 22.14 或以上版本，以及仓库声明的 pnpm 版本。

~~~bash
git clone https://github.com/flash-tunnel/docs.git flash-tunnel-docs
cd flash-tunnel-docs
pnpm install
pnpm dev
~~~

打开 VitePress 输出的本地地址。贡献内容前，可运行 `pnpm check`、`pnpm build` 和 `pnpm check:build`。

[总览](/zh/projects/flash-tunnel-docs/) · [架构](/zh/projects/flash-tunnel-docs/architecture) · [FAQ](/zh/projects/flash-tunnel-docs/faq)
