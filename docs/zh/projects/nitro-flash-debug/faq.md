---
title: "nitro-flash-debug FAQ"
description: "关于日志采集范围、追踪 ID 和 Nitro 版本的常见问题。"
project: nitro-flash-debug
type: faq
lang: zh-CN
updated: 2026-11-19
---

# nitro-flash-debug FAQ

## 为什么正常请求没有日志？

默认记录 HTTP 400 及以上的响应，以及耗时至少一秒的请求。通过 `includeSuccessfulResponses` 可以记录其余响应，通过 `slowRequestMs` 可以设置慢请求阈值。

## 能沿用上游服务的追踪 ID 吗？

可以。在请求头传入 `x-trace-id`。插件会优先使用该值，缺省时生成 ID。

## 应该用哪个 Nitro 版本？

选择软件包已声明支持的 Nitro 3 版本，依赖范围包含实际测试过的 `3.0.261103-rc`。

[总览](/zh/projects/nitro-flash-debug/) · [快速开始](/zh/projects/nitro-flash-debug/getting-started) · [架构](/zh/projects/nitro-flash-debug/architecture)
