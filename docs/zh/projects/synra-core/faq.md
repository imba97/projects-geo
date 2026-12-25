---
title: "synra-core — 常见问题"
description: "检查 SDK 版本和宿主支持范围，定位插件构建成功却无法加载的原因。"
project: synra-core
type: faq
lang: zh-CN
updated: 2026-12-26
---

# synra-core — 常见问题

## 插件包通过校验，为什么宿主仍然拒绝？

包校验只覆盖产物。宿主还要检查支持的契约、权限和平台能力。对照[兼容性说明](https://github.com/synra-rs/synra-core/blob/main/STABILITY.md)核对 SDK、CLI 和宿主版本。

## 能复用原来的 Web 插件吗？

原生插件通过 Rust/Wasm 提供界面，可以参照 [Starter](https://github.com/synra-rs/synra-plugin-starter) 重建交互。当前渲染器不再注入 `window.synra`。

[总览](/zh/projects/synra-core/) · [快速开始](/zh/projects/synra-core/getting-started) · [架构](/zh/projects/synra-core/architecture) · [源码](https://github.com/synra-rs/synra-core)
