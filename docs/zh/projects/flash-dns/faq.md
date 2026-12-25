---
title: "flash-dns FAQ"
description: "关于 DNS 服务商、只读预览与记录归属的常见问题。"
project: flash-dns
type: faq
lang: zh-CN
updated: 2026-11-19
---

# flash-dns FAQ

## 可以只查看变更计划吗？

可以。`npx flash-dns plan` 会告诉你预期操作，不会改动 DNS。使用相同输入重复执行成功的 `ensure`，结果是 `noop`。

## 会不会覆盖别的工具创建的同名记录？

遇到不受管理或归其他调用方所有的记录时，会报告冲突。请在多次 CI 运行间保持项目的所有者 ID 不变。

## 需要安装 cloudflared 吗？

DNS 适配器直接调用 Cloudflare 的 DNS API，不依赖 `cloudflared`。只需要隧道时用 [flash-tunnel](/zh/projects/flash-tunnel/)，需要把两者组合起来时用 [flash-nexus](/zh/projects/flash-nexus/)。

[总览](/zh/projects/flash-dns/) · [快速开始](/zh/projects/flash-dns/getting-started) · [架构](/zh/projects/flash-dns/architecture)
