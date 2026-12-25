---
title: "Get started with Flash Debug Flutter SDK"
description: "Install flash_debug and send an app log to a running Flash Debug server."
project: flash-debug-flutter-sdk
type: getting-started
lang: en
updated: 2026-11-19
---

# Get started with Flash Debug Flutter SDK

Install the logger in your application:

~~~bash
flutter pub add flash_debug
~~~

For a Dart application, use `dart pub add flash_debug`. Start [Flash Debug](/projects/flash-debug/getting-started) and pass the URL reachable from your device to the logger.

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

Use the app's logger lifecycle to call `await logger.close()` when finished. If the receiving server has an ingest token, pass it in `FlashDebugOptions.token`.

[Overview](/projects/flash-debug-flutter-sdk/) · [Architecture](/projects/flash-debug-flutter-sdk/architecture) · [FAQ](/projects/flash-debug-flutter-sdk/faq)
