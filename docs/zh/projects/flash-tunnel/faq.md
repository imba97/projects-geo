---
title: "flash-tunnel FAQ"
description: "关于 Cloudflare 凭据、命名隧道和 DNS 记录的常见问题。"
project: flash-tunnel
type: faq
lang: zh-CN
updated: 2026-11-19
---

# flash-tunnel FAQ

## 临时预览需要准备什么？

安装 `cloudflared`，并启动要分享的本地服务。Quick Tunnel 会分配一个临时公网地址，无需使用自己的 DNS zone。

## flash-tunnel 会创建 DNS 记录吗？

命名模式要求 DNS 已经将该主机名指向隧道。可以用 [flash-dns](/zh/projects/flash-dns/) 管理记录，或者用 [flash-nexus](/zh/projects/flash-nexus/) 一次启动整套命名预览。

## 能在应用里调用吗？

可以。`@flash-tunnel/sdk` 的 `startTunnel()` 返回会话，包含公网地址和 `stop()` 方法。

[总览](/zh/projects/flash-tunnel/) · [快速开始](/zh/projects/flash-tunnel/getting-started) · [架构](/zh/projects/flash-tunnel/architecture)
