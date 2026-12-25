---
title: "pmpx — 常见问题"
description: "排查插件缺失和混合工作区的项目根目录识别问题。"
project: pmpx
type: faq
lang: zh-CN
updated: 2026-12-26
---

# pmpx — 常见问题

## 为什么返回退出码 3？

检查 `pmpx plugin ls`、项目标记和 PATH 中的原生程序。只安装 pmpx 时，插件列表仍为空。

## 为什么选中了上层项目？

在目标目录运行 `pmpx --no-walk-up --explain install`。用 `-C` 指定目录，用 `--plugin pnpm` 覆盖本次选择，或在 `.pmpx.toml` 里保存项目偏好。

[总览](/zh/projects/pmpx/) · [快速开始](/zh/projects/pmpx/getting-started) · [架构](/zh/projects/pmpx/architecture) · [源码](https://github.com/pmpx-rs/pmpx)
