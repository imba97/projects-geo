---
title: "synra-core — 总览"
description: "为 Synra 宿主提供设备配对、文件传输和 Wasm 插件授权的 Rust 内核与开发工具。"
project: synra-core
type: project
lang: zh-CN
updated: 2026-12-26
---

# synra-core

synra-core 是 [Synra 应用](/zh/projects/synra/)各端共用的 Rust 运行时，管理配对、权限、文件传输和 Wasm 执行。当前工作区仍处于开发阶段。

- **宿主开发者**可以集成工作区内的库，或查看无界面的 `synra` 与 `synra-daemon` 入口。
- **插件作者**使用 `synra-plugin-sdk` 和 `synra-plugin` CLI，详见[插件开发指南](https://synra-app.dev/zh/plugins/getting-started)。
- **设备用户**可以直接[在应用里配对](/zh/projects/synra/getting-started)，无需构建内核。

[快速开始](/zh/projects/synra-core/getting-started) · [架构](/zh/projects/synra-core/architecture) · [常见问题](/zh/projects/synra-core/faq) · [源码](https://github.com/synra-rs/synra-core)
