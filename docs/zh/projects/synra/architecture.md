---
title: "Synra — 架构"
description: "了解 Synra 宿主与插件如何分工处理设备连接、原生界面和文件存储。"
project: synra
type: architecture
lang: zh-CN
updated: 2026-12-26
---

# Synra — 架构

[Synra 内核](/zh/projects/synra-core/architecture)管理发现、配对、权限和传输任务。桌面端和 Android 宿主根据插件提供的界面描述绘制原生控件，负责调用本机系统能力。

## 文件存到哪里？

发送方把附件投递给配对设备上已启用的同 ID 插件。接收端检查文件权限并请求确认。文件通过校验后，宿主把副本写入插件私有空间，同名文件分开存放。

基础插件负责显示进度、近期任务和已保存的文件。重启后本次运行的记录会清空，已接收的文件仍然保留。Windows 可以定位文件，Android 可以另存。

容量限制和授权规则见[宿主说明](https://github.com/synra-rs/synra#readme)。

[总览](/zh/projects/synra/) · [快速开始](/zh/projects/synra/getting-started) · [常见问题](/zh/projects/synra/faq) · [源码](https://github.com/synra-rs/synra)
