---
title: "Hobo — 常见问题"
description: "排查 Hobo 部署失败，选择清理托管项或恢复原始设置。"
project: hobo
type: faq
lang: zh-CN
updated: 2026-12-26
---

# Hobo — 常见问题

## SSH 能登录，为什么部署仍然失败？

检查远端 Linux 是否为 x64 或 ARM64，并确认用户主目录允许运行辅助程序。签名还需要 GnuPG。重试前查看 `hobo diff dev` 的输出。

## 如何撤销部署？

先关闭转发会话、停止代理服务。用 `hobo restore dev` 预览恢复原设置，或用 `hobo clean dev` 预览清理托管项。确认后给选中的命令加上 `--apply`。服务器离线时，等恢复连接再核对清理结果。

[总览](/zh/projects/hobo/) · [快速开始](/zh/projects/hobo/getting-started) · [架构](/zh/projects/hobo/architecture) · [源码](https://github.com/hobo-rs/hobo)
