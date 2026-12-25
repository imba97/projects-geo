---
title: "Peon Hall — 快速开始"
description: "让 Peon Hall 桌面界面连接本地构建的 Peon Burrow。"
project: peon-hall
type: getting-started
lang: zh-CN
updated: 2026-12-26
---

# Peon Hall — 快速开始

按照[上游准备说明](https://github.com/mail-peon/peon-hall#readme)安装 Tauri 2 所需环境、Rust 和 pnpm。把两个仓库放在同一个父目录下。在 Windows 运行

~~~powershell
git clone https://github.com/mail-peon/peon-burrow.git
git clone https://github.com/mail-peon/peon-hall.git
cd peon-burrow
cargo build -p peon-burrow
cd ../peon-hall
pnpm install
pwsh scripts/sync-sidecar.ps1
pnpm tauri dev
~~~

macOS 或 Linux 将 PowerShell 同步步骤换成 `./scripts/sync-sidecar.sh`。在另一个终端[前台运行 Burrow](/zh/projects/peon-burrow/getting-started)，对照面板中的端口和状态。

[总览](/zh/projects/peon-hall/) · [架构](/zh/projects/peon-hall/architecture) · [常见问题](/zh/projects/peon-hall/faq) · [源码](https://github.com/mail-peon/peon-hall)
