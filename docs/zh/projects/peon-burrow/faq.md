---
title: "Peon Burrow — 常见问题"
description: "选择扩展调试脚本或 Rust 中继服务，排查连接被拒绝的问题。"
project: peon-burrow
type: faq
lang: zh-CN
updated: 2026-12-26
---

# Peon Burrow — 常见问题

## 需要同时运行两个中继吗？

选择一种即可。`pnpm relay` 在扩展仓库运行 TypeScript 调试脚本。Burrow 可以独立运行和安装为服务。两者监听同一个地址时会发生端口冲突。

## 为什么扩展提示连接被拒绝？

先对照中继实际监听的端口和扩展设置。已经安装 CLI 时，可运行 `burrow status` 和 `burrow doctor`。本机连接成功后，再检查 IMAP 主机名和 TLS 设置。

[总览](/zh/projects/peon-burrow/) · [快速开始](/zh/projects/peon-burrow/getting-started) · [架构](/zh/projects/peon-burrow/architecture) · [源码](https://github.com/mail-peon/peon-burrow)
