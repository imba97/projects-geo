---
title: "flash-nexus 快速开始"
description: "为已运行的本地服务生成临时地址，或使用自己的 Cloudflare 域名。"
project: flash-nexus
type: getting-started
lang: zh-CN
updated: 2026-12-25
---

# flash-nexus 快速开始

使用 Node.js 22.14 或以上版本，并安装 `cloudflared`。假设本地服务正在监听 5173 端口，运行：

~~~bash
npx flash-nexus --mode quick --url http://127.0.0.1:5173
~~~

如果需要命名预览，在工作目录的 `.env` 里配置以下字段。将示例域名替换为你的 Cloudflare zone，并使用有权管理隧道和 DNS 记录的令牌。

~~~dotenv
FLASH_NEXUS_MODE=named
FLASH_NEXUS_ZONE=example.com
FLASH_NEXUS_SUBDOMAIN=preview-{rand:4}
CLOUDFLARE_API_TOKEN=your-token
CLOUDFLARE_ACCOUNT_ID=your-account-id
~~~

~~~bash
npx flash-nexus --url http://127.0.0.1:5173
~~~

如果也希望由 Nexus 启动本地服务，在 `flash-nexus.config.ts` 或 `flash-nexus.config.json` 中设置 `server.command` 和 `server.port`，之后在该目录直接运行 `npx flash-nexus`。

切换 Cloudflare 账号时先检查选中的环境文件，其中的凭据会覆盖会话继承的同名值。详见[凭据优先级](/zh/projects/flash-nexus/faq)。

[总览](/zh/projects/flash-nexus/) · [架构](/zh/projects/flash-nexus/architecture) · [FAQ](/zh/projects/flash-nexus/faq)
