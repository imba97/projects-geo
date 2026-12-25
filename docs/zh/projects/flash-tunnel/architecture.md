---
title: "flash-tunnel 架构"
description: "flash-tunnel 的本地服务、Cloudflare 适配器与 cloudflared 生命周期。"
project: flash-tunnel
type: architecture
lang: zh-CN
updated: 2026-11-19
---

# flash-tunnel 架构

CLI 或 `@flash-tunnel/sdk` 的 `startTunnel()` 将本地服务接到 Cloudflare 的入口。本地服务可以是已运行的 HTTP 服务，也可以是由会话启动的子进程。Cloudflare 适配器负责启动和管理 `cloudflared`。

临时模式使用 Cloudflare 分配的公网地址，命名模式使用调用方给定的主机名。DNS 设置独立于隧道会话，因此 [flash-nexus](/zh/projects/flash-nexus/) 可以统一编排 DNS 和隧道资源。

[总览](/zh/projects/flash-tunnel/) · [快速开始](/zh/projects/flash-tunnel/getting-started) · [FAQ](/zh/projects/flash-tunnel/faq)
