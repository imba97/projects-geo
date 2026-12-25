---
title: "Flash Debug Flutter SDK FAQ"
description: "FAQ about Flutter and Dart support, server addresses, and upload behavior."
project: flash-debug-flutter-sdk
type: faq
lang: en
updated: 2026-11-19
---

# Flash Debug Flutter SDK FAQ

## Does it work without Flutter?

Yes. `flash_debug` also works in Dart applications. Install it with `dart pub add flash_debug`.

## What belongs in baseUrl?

Use the root URL of a reachable Flash Debug server. The SDK appends `/api/v1/logs/batch`. An app on a physical device can use the public URL printed by the Flash Debug CLI.

## How are transient upload failures handled?

Retries keep the same event IDs. Call `flush()` to request an upload and use `onError` and `onDrop` to observe failures and dropped events.

[Overview](/projects/flash-debug-flutter-sdk/) · [Getting started](/projects/flash-debug-flutter-sdk/getting-started) · [Architecture](/projects/flash-debug-flutter-sdk/architecture)
