---
title: "Flash Share — 架构"
description: "本地服务、浏览器客户端和 Cloudflare Tunnel 如何提供目录访问。"
project: flash-share
type: architecture
lang: zh-CN
updated: 2026-12-26
---

# Flash Share — 架构

CLI 选定分享根目录，默认在 `127.0.0.1:4526` 启动 HTTP 服务。Vue 客户端向该服务请求目录列表、预览和下载。下载整个目录时，服务端以流式方式生成 ZIP。

## 公网访问

[Flash Nexus](/zh/projects/flash-nexus/) 协调隧道，[Flash Tunnel](/zh/projects/flash-tunnel/) 转发请求。快速模式创建临时地址，命名模式使用已配置的域名。指定 `--no-tunnel` 后会跳过公网隧道。

[总览](/zh/projects/flash-share/) · [快速开始](/zh/projects/flash-share/getting-started) · [常见问题](/zh/projects/flash-share/faq) · [源码](https://github.com/flash-share/flash-share)
