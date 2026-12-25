---
title: "Flash Debug Flutter SDK 架构"
description: "Dart 日志如何生成事件快照、组成批次并在失败后重试。"
project: flash-debug-flutter-sdk
type: architecture
lang: zh-CN
updated: 2026-11-19
---

# Flash Debug Flutter SDK 架构

`FlashDebugLogger` 在事件入队时创建快照。`attributes` 和 `metadata` 必须兼容 JSON。SDK 按 Flash Debug 日志协议 v1 将批次发送到 `POST /api/v1/logs/batch`。重试时事件 ID 保持不变，便于服务端去重。

SDK 提供队列和体积限制、重试配置、脱敏及错误回调。永久失败的事件通过 `onDrop` 报告。`close()` 会在设定的时限内尝试清空上传队列。接收服务和浏览器 Inspector 独立运行。

[总览](/zh/projects/flash-debug-flutter-sdk/) · [快速开始](/zh/projects/flash-debug-flutter-sdk/getting-started) · [FAQ](/zh/projects/flash-debug-flutter-sdk/faq)
