---
title: "Flash Debug Flutter SDK FAQ"
description: "关于 Flutter 与 Dart 支持、上报地址和重试行为的常见问题。"
project: flash-debug-flutter-sdk
type: faq
lang: zh-CN
updated: 2026-11-19
---

# Flash Debug Flutter SDK FAQ

## 纯 Dart 项目能用吗？

可以。在 Dart 项目中运行 `dart pub add flash_debug` 即可。

## baseUrl 应该填什么？

填写设备能访问的 Flash Debug 服务根地址。SDK 会拼接 `/api/v1/logs/batch`。如果在真机上调试，可以使用 Flash Debug CLI 输出的公网地址。

## 网络抖动时会怎样？

重试会保留事件 ID。可以用 `flush()` 主动请求上报，并通过 `onError` 和 `onDrop` 观察错误和已丢弃的事件。

[总览](/zh/projects/flash-debug-flutter-sdk/) · [快速开始](/zh/projects/flash-debug-flutter-sdk/getting-started) · [架构](/zh/projects/flash-debug-flutter-sdk/architecture)
