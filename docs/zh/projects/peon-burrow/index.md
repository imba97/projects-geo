---
title: "Peon Burrow — 总览"
description: "为 Mail Peon 提供本机 WebSocket 到 TCP/TLS 转发与 IMAP IDLE 监听的 Rust 服务和 CLI。"
project: peon-burrow
type: project
lang: zh-CN
updated: 2026-12-26
---

# Peon Burrow

Peon Burrow 为 [Mail Peon](/zh/projects/mail-peon/) 提供本机中继。扩展通过 WebSocket 连接它，Burrow 再通过 TCP 或 TLS 连接 IMAP 服务器，还能维持 IMAP IDLE 监听。

Rust 可执行程序名为 `burrow`。开发时可以在终端运行，也可以用 [Peon Hall](/zh/projects/peon-hall/) 管理系统服务。

[快速开始](/zh/projects/peon-burrow/getting-started) · [架构](/zh/projects/peon-burrow/architecture) · [常见问题](/zh/projects/peon-burrow/faq) · [源码](https://github.com/mail-peon/peon-burrow)
