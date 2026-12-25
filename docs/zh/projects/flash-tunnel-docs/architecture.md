---
title: "flash-tunnel-docs 架构"
description: "VitePress 文档站的双语目录、检查脚本和部署方式。"
project: flash-tunnel-docs
type: architecture
lang: zh-CN
updated: 2026-11-19
---

# flash-tunnel-docs 架构

英文稿在 `docs/`，简体中文稿在 `docs/zh/`，两者使用相同的路径结构。VitePress 提供共用主题、导航、语言切换和本地搜索。

TypeScript 脚本检查双语页面是否对应，并验证产物中的链接、资源文件和规范 URL。GitHub Actions 构建静态文件，再通过 GitHub Pages 发布。

[总览](/zh/projects/flash-tunnel-docs/) · [快速开始](/zh/projects/flash-tunnel-docs/getting-started) · [FAQ](/zh/projects/flash-tunnel-docs/faq)
