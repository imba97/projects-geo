---
title: "nitro-flash-debug 快速开始"
description: "注册 Nitro 插件，将 HTTP 请求日志发送到 Flash Debug。"
project: nitro-flash-debug
type: getting-started
lang: zh-CN
updated: 2026-11-19
---

# nitro-flash-debug 快速开始

在 Nitro 3 和 H3 2 应用中安装插件和日志库：

~~~bash
npm install nitro-flash-debug @flash-debug/logger
~~~

将 `FLASH_DEBUG_BASE_URL` 设置为 [Flash Debug](/zh/projects/flash-debug/getting-started) 的服务地址。如果接收端要求上报令牌，将相同的值写入 `FLASH_DEBUG_TOKEN`。把下面的代码注册为 Nitro 服务端插件：

~~~ts
import { createLogger } from '@flash-debug/logger'
import { createNitroFlashDebugPlugin } from 'nitro-flash-debug'

const logger = createLogger({
  baseUrl: process.env.FLASH_DEBUG_BASE_URL!,
  clientId: 'my-nitro-app',
  source: 'nitro',
  token: process.env.FLASH_DEBUG_TOKEN,
})

export default createNitroFlashDebugPlugin({ logger })
~~~

发起一次会失败的请求来验证日志，也可以设置 `includeSuccessfulResponses: true` 并请求一个正常的路由。

[总览](/zh/projects/nitro-flash-debug/) · [架构](/zh/projects/nitro-flash-debug/architecture) · [FAQ](/zh/projects/nitro-flash-debug/faq)
