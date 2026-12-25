---
title: "Flash Debug Flutter SDK 快速开始"
description: "安装 flash_debug，并将第一条应用日志发送到 Flash Debug 服务。"
project: flash-debug-flutter-sdk
type: getting-started
lang: zh-CN
updated: 2026-11-19
---

# Flash Debug Flutter SDK 快速开始

在应用中安装：

~~~bash
flutter pub add flash_debug
~~~

纯 Dart 项目使用 `dart pub add flash_debug`。启动 [Flash Debug](/zh/projects/flash-debug/getting-started)，把设备能访问的地址传给日志库。

~~~dart
import 'package:flash_debug/flash_debug.dart';

final logger = FlashDebugLogger(
  const FlashDebugOptions(
    baseUrl: 'https://debug.example.com',
    clientId: 'flutter-app',
  ),
);

logger.info('Profile loaded', type: 'network');
await logger.flush();
~~~

日志库使用完毕后调用 `await logger.close()`。如果服务端设有上报令牌，在 `FlashDebugOptions.token` 中传入对应的值。

[总览](/zh/projects/flash-debug-flutter-sdk/) · [架构](/zh/projects/flash-debug-flutter-sdk/architecture) · [FAQ](/zh/projects/flash-debug-flutter-sdk/faq)
