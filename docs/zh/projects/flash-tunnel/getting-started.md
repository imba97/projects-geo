---
title: "flash-tunnel 快速开始"
description: "将本地服务接入临时 Cloudflare 隧道，或使用已配置 DNS 的主机名。"
project: flash-tunnel
type: getting-started
lang: zh-CN
updated: 2026-11-19
---

# flash-tunnel 快速开始

使用 Node.js 22.14 或以上版本，确保 `cloudflared` 在 PATH 中。启动本地服务后运行：

~~~bash
npx flash-tunnel --mode quick --url http://127.0.0.1:4317
~~~

会话运行期间，可以用终端输出的公网地址访问该本地服务。

使用已配置 DNS 的主机名时，把 Cloudflare 凭据放在环境变量或 `.env` 里，并显式传入主机名：

~~~bash
npx flash-tunnel --mode named --hostname preview.example.com --url http://127.0.0.1:4317
~~~

需要在启动命名隧道时一起创建 DNS 记录，可以用 [flash-nexus](/zh/projects/flash-nexus/getting-started)。

[总览](/zh/projects/flash-tunnel/) · [架构](/zh/projects/flash-tunnel/architecture) · [FAQ](/zh/projects/flash-tunnel/faq)
