---
title: "nitro-flash-debug"
description: "将 Nitro 和 H3 的 HTTP 请求及异常交给应用注入的 logger，发送到 Flash Debug。"
project: nitro-flash-debug
type: project
lang: zh-CN
updated: 2026-11-19
---

# nitro-flash-debug

`nitro-flash-debug` 是一个 Nitro 插件，用于记录 HTTP 响应、慢请求和未捕获的异常。它把日志库和追踪 ID 放在 H3 请求上下文里，便于路由处理函数将业务事件写进同一组日志。

日志库由应用传入。配合 `@flash-debug/logger`，可以在本地或远程的 [Flash Debug Inspector](/zh/projects/flash-debug/) 里查看服务端日志。

[GitHub 仓库](https://github.com/flash-debug-js/nitro-flash-debug) · [npm 软件包](https://www.npmjs.com/package/nitro-flash-debug)

[快速开始](/zh/projects/nitro-flash-debug/getting-started) · [架构](/zh/projects/nitro-flash-debug/architecture) · [FAQ](/zh/projects/nitro-flash-debug/faq)
