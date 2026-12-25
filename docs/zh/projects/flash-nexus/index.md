---
title: "flash-nexus"
description: "通过 CLI 或 SDK 协调本地服务、Cloudflare 隧道和 DNS 记录，生成可分享的预览地址。"
project: flash-nexus
type: project
lang: zh-CN
updated: 2026-12-26
---

# flash-nexus

`flash-nexus` 把本地服务变成可分享的预览。它可以启动开发命令，也可以连接已运行的本地服务。临时预览使用 Cloudflare 分配的地址，命名预览使用你自己 Cloudflare 域名下的主机名。

Nexus 负责编排会话。[flash-tunnel](/zh/projects/flash-tunnel/) 转发流量，[flash-dns](/zh/projects/flash-dns/) 管理命名预览的 DNS 记录。[Flash Debug](/zh/projects/flash-debug/) 之类的应用可以通过 `@flash-nexus/sdk` 使用同一套流程。

[GitHub 源码](https://github.com/flash-nexus/flash-nexus) · [npm CLI](https://www.npmjs.com/package/flash-nexus)

已有文件或目录需要分享时，[Flash Share](/zh/projects/flash-share/) 可以直接提供预览和下载。更多配置见 [Flash Nexus 文档](https://flash-nexus.imba97.dev/zh/)。

[快速开始](/zh/projects/flash-nexus/getting-started) · [架构](/zh/projects/flash-nexus/architecture) · [FAQ](/zh/projects/flash-nexus/faq)
