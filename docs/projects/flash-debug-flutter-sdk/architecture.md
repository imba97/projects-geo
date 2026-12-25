---
title: "Flash Debug Flutter SDK Architecture"
description: "How Dart events become immutable snapshots, batch uploads, and retryable records."
project: flash-debug-flutter-sdk
type: architecture
lang: en
updated: 2026-11-19
---

# Flash Debug Flutter SDK Architecture

`FlashDebugLogger` snapshots each event when it enters the queue. Attributes and metadata must be JSON compatible. Batches are sent to `POST /api/v1/logs/batch` using Flash Debug Logger Protocol v1. Each event keeps its ID on retries so the server can recognize duplicates.

The SDK exposes queue and size limits, retry timing, redaction, and upload/drop callbacks. Permanent failures are reported via `onDrop`. `close()` attempts a final flush within the configured timeout. The receiving server and browser Inspector run separately.

[Overview](/projects/flash-debug-flutter-sdk/) · [Getting started](/projects/flash-debug-flutter-sdk/getting-started) · [FAQ](/projects/flash-debug-flutter-sdk/faq)
