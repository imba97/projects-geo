---
title: "pmpx — 总览"
description: "根据项目文件选择包管理器，通过插件统一安装依赖、构建和测试命令的 CLI。"
project: pmpx
type: project
lang: zh-CN
updated: 2026-12-26
---

# pmpx

pmpx 把常用项目命令翻译成仓库实际使用的包管理器命令。同一条 `pmpx install` 在前端项目中可以调用 pnpm，切换工作区后可以交给其他工具。

## 选择适配插件

CLI 本身不内置后端。需要同时安装原生工具和对应插件。

- Rust 项目使用 [Cargo](https://github.com/pmpx-rs/pmpx-plugin-cargo)。
- JavaScript 项目可选 [pnpm](https://github.com/pmpx-rs/pmpx-plugin-pnpm)、[npm](https://github.com/pmpx-rs/pmpx-plugin-npm)、[Yarn](https://github.com/pmpx-rs/pmpx-plugin-yarn) 或 [Bun](https://github.com/pmpx-rs/pmpx-plugin-bun)。

需要复制公钥等日常操作时，可以使用 [initx](/zh/projects/initx/)。

[快速开始](/zh/projects/pmpx/getting-started) · [架构](/zh/projects/pmpx/architecture) · [常见问题](/zh/projects/pmpx/faq) · [源码](https://github.com/pmpx-rs/pmpx)
