---
title: "nitro-flash-debug 架构"
description: "Nitro 事件钩子、请求上下文及日志库生命周期。"
project: nitro-flash-debug
type: architecture
lang: zh-CN
updated: 2026-11-19
---

# nitro-flash-debug 架构

| 钩子 | 行为 |
| --- | --- |
| `request` | 记录方法、路径、开始时间和追踪 ID，并将日志库放入请求上下文。 |
| `response` | 请求失败、达到慢请求阈值，或开启成功响应日志时，记录 HTTP 事件。 |
| `error` | 记录异常，并标记请求，避免同一个异常再次产生响应日志。 |
| `close` | 关闭通过 `logger` 传入的共享日志库。 |

路由中可通过 `getNitroFlashDebugLogger(event)` 获取日志库并记录业务事件。也可以通过 `resolveLogger(event)` 为不同请求选择不同日志库。这些日志库由应用负责关闭。

[总览](/zh/projects/nitro-flash-debug/) · [快速开始](/zh/projects/nitro-flash-debug/getting-started) · [FAQ](/zh/projects/nitro-flash-debug/faq)
