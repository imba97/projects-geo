---
title: "Flash Debug 架构"
description: "Flash Debug 的 CLI、Nitro 服务、Inspector 和日志采集端如何配合。"
project: flash-debug
type: architecture
lang: zh-CN
updated: 2026-11-19
---

# Flash Debug 架构

| 组件 | 职责 |
| --- | --- |
| `flash-debug` CLI | 启动本地服务，按需连接设备并开启隧道。 |
| `@flash-debug/server` | 运行 Nitro，接收日志批次，通过 SSE 向 Inspector 推送记录。 |
| `@flash-debug/inspector` | 渲染日志列表、搜索筛选和结构化日志详情。 |
| 设备适配器与 Logger SDK | 将 logcat、HiLog 和应用事件整理成统一日志格式。 |
| `@flash-nexus/sdk` | 为同一个本地 API 和 Inspector 提供公网入口。 |

日志库将批次发送到 `POST /api/v1/logs/batch`。Inspector 通过 HTTP 读取已有记录，通过 `/api/v1/stream` 接收实时更新。设备适配器还可以声明可调的采集筛选项。上报端只需知道服务地址。

[总览](/zh/projects/flash-debug/) · [快速开始](/zh/projects/flash-debug/getting-started) · [FAQ](/zh/projects/flash-debug/faq)
