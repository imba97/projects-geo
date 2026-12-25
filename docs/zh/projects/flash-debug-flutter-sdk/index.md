---
title: "Flash Debug Flutter SDK"
description: "通过 flash_debug 包将 Flutter 和 Dart 的结构化日志发送到 Flash Debug。"
project: flash-debug-flutter-sdk
type: project
lang: zh-CN
updated: 2026-11-19
---

# Flash Debug Flutter SDK

`flash_debug` 是 Flutter 和 Dart 的日志库。将 `FlashDebugLogger` 指向一个运行中的 [Flash Debug](/zh/projects/flash-debug/) 服务，就能在 Inspector 里查看应用事件、请求详情和异常。

事件可包含类别、结构化内容、设备和会话标识以及错误信息。日志先进入队列，再批量上传。重试时保留同一条日志的 ID。

[pub.dev 软件包](https://pub.dev/packages/flash_debug) · [API 参考](https://pub.dev/documentation/flash_debug/latest/) · [GitHub 仓库](https://github.com/flash-debug-js/flutter-sdk)

[快速开始](/zh/projects/flash-debug-flutter-sdk/getting-started) · [架构](/zh/projects/flash-debug-flutter-sdk/architecture) · [FAQ](/zh/projects/flash-debug-flutter-sdk/faq)
