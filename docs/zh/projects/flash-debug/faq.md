---
title: "Flash Debug FAQ"
description: "关于本地模式、共享环境变量和日志来源的常见问题。"
project: flash-debug
type: faq
lang: zh-CN
updated: 2026-12-25
---

# Flash Debug FAQ

## 不用 Cloudflare 可以吗？

可以。运行 `npx flash-debug --no-tunnel`，只启动本地 Inspector，也能配合 ADB 和 HDC 查看设备日志。

## 能和 flash-nexus 共用一份 .env 吗？

可以。两者都能读取 `FLASH_NEXUS_MODE`、`FLASH_NEXUS_ZONE` 和 `FLASH_NEXUS_SUBDOMAIN`。Flash Debug 按 CLI 参数、`FLASH_DEBUG_*`、共享和底层环境变量、`flash-debug.config.*`、默认值的顺序取值。

## 应该选哪种采集方式？

设备日志用 ADB 或 HDC。Flutter 应用代码中的事件用 [Dart SDK](/zh/projects/flash-debug-flutter-sdk/)，Nitro 请求与异常用 [Nitro 插件](/zh/projects/nitro-flash-debug/)。

## 为什么批量上报返回 400、401 或 413？

[批量接口](https://github.com/flash-debug-js/flash-debug/blob/v0.5.2/packages/server/server/routes/api/v1/logs/batch.post.ts)要求 `items` 是非空数组。每条记录都要有 `id`、`timestamp`、`level`、`source` 和 `message`。级别可选 `debug`、`info`、`warning` 或 `error`。

- **400** — 检查上述字段，协议版本使用 1。
- **401** — 确认 Bearer 令牌与 `FLASH_DEBUG_INGEST_TOKEN` 一致。
- **413** — 拆分批次。每次请求最多 100 条事件，请求体上限为 1 MiB。

[总览](/zh/projects/flash-debug/) · [快速开始](/zh/projects/flash-debug/getting-started) · [架构](/zh/projects/flash-debug/architecture)
