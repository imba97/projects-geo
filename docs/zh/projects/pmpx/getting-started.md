---
title: "pmpx — 快速开始"
description: "安装 pnpm 插件，查看 pmpx 选择包管理器的依据。"
project: pmpx
type: getting-started
lang: zh-CN
updated: 2026-12-26
---

# pmpx — 快速开始

准备 Rust 1.88 或更高版本，并确认 PATH 中能找到 pnpm。在包含 `pnpm-lock.yaml` 的项目中运行

~~~bash
cargo install pmpx
pmpx plugin add pnpm
pmpx plugin ls
pmpx --explain install
~~~

最后一条命令只解释选择结果。确认选中 pnpm 后，运行 `pmpx install` 安装项目依赖。带上包名会改变操作，例如 `pmpx install lodash` 会调用 `pnpm add lodash`。

[总览](/zh/projects/pmpx/) · [架构](/zh/projects/pmpx/architecture) · [常见问题](/zh/projects/pmpx/faq) · [源码](https://github.com/pmpx-rs/pmpx)
