---
title: "flash-tunnel"
description: "通过 Cloudflare Tunnel 将公网流量转发到本地服务的 CLI 与 SDK。"
project: flash-tunnel
type: project
lang: zh-CN
updated: 2026-11-19
---

# flash-tunnel

`flash-tunnel` 通过 Cloudflare Tunnel 将本地服务暴露到公网。CLI 与 SDK 可以连接已运行的本地服务、获取临时 `trycloudflare.com` 地址，或使用已配置 DNS 的主机名运行命名隧道。

它负责隧道和 `cloudflared` 的生命周期。[flash-dns](/zh/projects/flash-dns/) 负责 DNS 记录，[flash-nexus](/zh/projects/flash-nexus/) 可以将两者组合成一个预览会话。

[GitHub 源码](https://github.com/flash-nexus/flash-tunnel) · [npm CLI](https://www.npmjs.com/package/flash-tunnel) · [文档站](/zh/projects/flash-tunnel-docs/)

[快速开始](/zh/projects/flash-tunnel/getting-started) · [架构](/zh/projects/flash-tunnel/architecture) · [FAQ](/zh/projects/flash-tunnel/faq)
