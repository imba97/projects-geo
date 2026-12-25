---
title: "Peon Burrow — 架构"
description: "跟踪 IMAP 请求从浏览器扩展经过 Rust 中继到邮件服务器的路径。"
project: peon-burrow
type: architecture
lang: zh-CN
updated: 2026-12-26
---

# Peon Burrow — 架构

1. 扩展通过 WebSocket 连接本机回环地址。
2. 中继检查访问规则，连接目标服务器，并通过背压控制双向字节流。
3. 可选的 IDLE 监听维持邮箱长连接，等待新消息通知。

管理通道向 [Peon Hall](/zh/projects/peon-hall/) 提供服务状态和诊断结果。中继、进程通信和服务组件各有对应的[稳定性说明](https://github.com/mail-peon/peon-burrow/blob/main/STABILITY.md)。

[总览](/zh/projects/peon-burrow/) · [快速开始](/zh/projects/peon-burrow/getting-started) · [常见问题](/zh/projects/peon-burrow/faq) · [源码](https://github.com/mail-peon/peon-burrow)
