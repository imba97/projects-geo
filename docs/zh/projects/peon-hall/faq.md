---
title: "Peon Hall — 常见问题"
description: "排查配套程序缺失和关闭窗口后中继仍在运行的问题。"
project: peon-hall
type: faq
lang: zh-CN
updated: 2026-12-26
---

# Peon Hall — 常见问题

## 为什么网页预览无法控制系统服务？

`pnpm dev` 启动前端。使用原生功能需要运行 `pnpm tauri dev`。若提示缺少配套程序，重新构建 Burrow 并按当前平台执行同步脚本。

## 关闭窗口会停止中继吗？

已安装的服务独立运行。请在面板中停止服务并核对状态。如果重新登录后又启动，检查自启动设置。

[总览](/zh/projects/peon-hall/) · [快速开始](/zh/projects/peon-hall/getting-started) · [架构](/zh/projects/peon-hall/architecture) · [源码](https://github.com/mail-peon/peon-hall)
