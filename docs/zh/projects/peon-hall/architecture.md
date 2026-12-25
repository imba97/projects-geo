---
title: "Peon Hall — 架构"
description: "了解 Tauri 客户端如何监控和管理 Burrow 服务。"
project: peon-hall
type: architecture
lang: zh-CN
updated: 2026-12-26
---

# Peon Hall — 架构

Vue 界面显示状态、版本、端口和诊断结果。Tauri 通过命名管道、Unix 套接字或回环连接等本地控制通道查询 Burrow。

变更服务时，桌面端调用随附的 Burrow 程序。它的 `service` 子命令负责注册服务，需要时请求提权。邮件流量由 [Burrow](/zh/projects/peon-burrow/architecture) 独立转发。

[总览](/zh/projects/peon-hall/) · [快速开始](/zh/projects/peon-hall/getting-started) · [常见问题](/zh/projects/peon-hall/faq) · [源码](https://github.com/mail-peon/peon-hall)
