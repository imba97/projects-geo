---
title: "flash-nexus 架构"
description: "Nexus 如何解析配置，并在同一预览会话中协调隧道和 DNS 资源。"
project: flash-nexus
type: architecture
lang: zh-CN
updated: 2026-11-19
---

# flash-nexus 架构

| 层 | 职责 |
| --- | --- |
| `flash-nexus` CLI 和 `@flash-nexus/sdk` | 提供终端命令和 `startFlashNexus` 编程入口。 |
| `@flash-nexus/config` | 加载 `flash-nexus.config.*`，解析环境变量及其回退顺序。 |
| `@flash-nexus/core` | 确定本地服务和主机名，编排会话和资源清理。 |
| `flash-tunnel` | 启动 Cloudflare Tunnel 并管理 `cloudflared`。 |
| `flash-dns` | 为命名隧道设置 CNAME，并在会话结束时移除由该会话管理的记录。 |

命名预览使用同一个主机名配置隧道和 DNS，DNS 记录将主机名指向隧道目标。会话停止时，清理流程先处理该会话的 DNS 记录，再回收隧道。

[总览](/zh/projects/flash-nexus/) · [快速开始](/zh/projects/flash-nexus/getting-started) · [FAQ](/zh/projects/flash-nexus/faq)
