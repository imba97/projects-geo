---
title: "Flash Debug"
description: "在本地 Inspector 实时查看手机、Flutter 应用和服务端日志。"
project: flash-debug
type: project
lang: zh-CN
updated: 2026-11-19
---

# Flash Debug

Flash Debug 把设备、应用和服务端的日志集中到一个浏览器 Inspector 中。CLI 在电脑上启动 Nitro 服务。你可以直接在本地查看，也可以通过 [flash-nexus](/zh/projects/flash-nexus/) 获取 HTTPS 地址，让远程设备上报日志。

- 用 ADB 采集 Android 的 logcat，用 HDC 采集 HarmonyOS 的 HiLog。
- 应用代码可通过 `@flash-debug/logger` 或 [Flutter SDK](/zh/projects/flash-debug-flutter-sdk/) 发送结构化事件。Nitro 应用可接入 [nitro-flash-debug](/zh/projects/nitro-flash-debug/)。
- Inspector 支持实时搜索与筛选、查看结构化详情，以及复制和粘贴日志原始 JSON。

[GitHub 源码](https://github.com/flash-debug-js/flash-debug) · [npm CLI](https://www.npmjs.com/package/flash-debug)

[快速开始](/zh/projects/flash-debug/getting-started) · [架构](/zh/projects/flash-debug/architecture) · [FAQ](/zh/projects/flash-debug/faq)
