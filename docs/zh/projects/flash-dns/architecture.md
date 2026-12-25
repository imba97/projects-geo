---
title: "flash-dns 架构"
description: "flash-dns 如何解析主机名、检查归属，并通过适配器管理 DNS。"
project: flash-dns
type: architecture
lang: zh-CN
updated: 2026-11-19
---

# flash-dns 架构

配置层使用显式主机名，或根据项目名称和模板生成主机名，然后校验它是否属于目标 DNS zone。核心层比较目标记录与现有状态。

执行计划有 `create`、`update`、`noop`、`conflict` 四种结果。受管理的记录带有归属标记。Cloudflare 适配器负责请求服务商 API，删除操作在执行前核对记录 ID、归属与快照。CLI 和 SDK 共用这些能力。

[总览](/zh/projects/flash-dns/) · [快速开始](/zh/projects/flash-dns/getting-started) · [FAQ](/zh/projects/flash-dns/faq)
