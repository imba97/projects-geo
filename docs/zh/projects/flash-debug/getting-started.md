---
title: "Flash Debug 快速开始"
description: "启动本地 Inspector、连接设备，或让远程设备通过 HTTPS 上报日志。"
project: flash-debug
type: getting-started
lang: zh-CN
updated: 2026-12-25
---

# Flash Debug 快速开始

在 Node.js 22.14 或以上版本运行：

~~~bash
npx flash-debug --no-tunnel
~~~

打开终端输出的本地地址。要查看设备日志，先连接设备并确保 `adb` 或 `hdc` 在 PATH 中。

~~~bash
npx flash-debug --no-tunnel --adapter adb
npx flash-debug --no-tunnel --adapter hdc
~~~

同时连接多台设备时，用 `--device <device-id>` 指定设备。可通过 `--adb-path` 或 `--hdc-path` 指定工具路径。

要让远程设备上报，安装 `cloudflared` 后运行 `npx flash-debug`，把输出的公网地址填到 SDK 的 `baseUrl`。如果服务端设置了 `FLASH_DEBUG_INGEST_TOKEN`，SDK 需要传入同一个令牌。

使用自己的 Cloudflare 域名时，在工作目录的 `.env` 中配置 `FLASH_DEBUG_MODE=named`、`FLASH_DEBUG_ZONE` 和子域名模板，例如 `FLASH_DEBUG_SUBDOMAIN=fd-{rand:4}`。Cloudflare 凭据见 [flash-nexus 快速开始](/zh/projects/flash-nexus/getting-started)。

## 从浏览器发送一条日志

Flash Debug 0.5.2 的 Nitro 服务启用了 CORS。服务使用默认端口且未设置上报令牌时，可从本地开发页面运行以下示例。

~~~js
const response = await fetch('http://127.0.0.1:4517/api/v1/logs/batch', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    protocolVersion: 1,
    items: [{
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
      level: 'info',
      source: 'web',
      message: 'Checkout opened'
    }]
  })
})
console.log(response.status, await response.json())
~~~

在 Inspector 的 `web` 来源中查找 `Checkout opened`。若服务需要上报令牌，在可信客户端中发送 `Authorization: Bearer <token>`。请勿将令牌打包进公开网页。

[Flash Debug 技能](https://github.com/flash-debug-js/skills)提供上报协议和多语言示例，供编程助手接入其他语言的应用。

[总览](/zh/projects/flash-debug/) · [架构](/zh/projects/flash-debug/architecture) · [FAQ](/zh/projects/flash-debug/faq)
