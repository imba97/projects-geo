---
title: "synra-core — 架构"
description: "一次插件操作如何经过 Synra 宿主与 Rust 运行时。"
project: synra-core
type: architecture
lang: zh-CN
updated: 2026-12-26
---

# synra-core — 架构

## 从发现设备到执行操作

1. 设备通过 UDP 发现对端，接收方确认配对。
2. 宿主加载 Wasm 组件，使用平台控件渲染插件界面。
3. 运行时检查能力授权和执行预算。平台适配器执行已获授权的系统操作。
4. 传输任务报告分块传输进度，接收端通过校验后才能使用文件。

各端支持范围见[能力参考](https://synra-app.dev/zh/reference/capabilities)，设计背景见[设计记录](https://github.com/synra-rs/design-docs)。

[总览](/zh/projects/synra-core/) · [快速开始](/zh/projects/synra-core/getting-started) · [常见问题](/zh/projects/synra-core/faq) · [源码](https://github.com/synra-rs/synra-core)
