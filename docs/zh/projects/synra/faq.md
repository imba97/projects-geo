---
title: "Synra — 常见问题"
description: "排查设备已配对却无法操作的问题，区分原生客户端和早期 Web 实现。"
project: synra
type: faq
lang: zh-CN
updated: 2026-12-26
---

# Synra — 常见问题

## 已经配对，为什么操作仍然不可用？

检查两端是否安装并启用同一插件，再核对权限。检查超时时，对端状态仍然未知。使用 Hotkey 时还要检查前台窗口和目标应用的权限等级。

## 应该从哪个仓库开始？

当前入口是[原生宿主](https://github.com/synra-rs/synra)。[Vue/Electron 项目](https://github.com/synra-app/synra)保留了早期实现。[Tauri 客户端](https://github.com/synra-rs/synra-app)和 [JavaScript 包](https://github.com/synra-rs/synra-js)已注明停止维护。新插件使用 [Rust/Wasm 工具链](/zh/projects/synra-core/getting-started)。

## 能在陌生网络上使用吗？

请使用可信局域网。当前宿主对附件传输有单独的保护机制，文字和插件同步仍依赖可信网络。仅凭配对无法判断所有流量都已加密。

[总览](/zh/projects/synra/) · [快速开始](/zh/projects/synra/getting-started) · [架构](/zh/projects/synra/architecture) · [源码](https://github.com/synra-rs/synra)
