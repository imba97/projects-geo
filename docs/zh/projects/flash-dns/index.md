---
title: "flash-dns"
description: "支持域名命名、变更预览和记录归属校验的 DNS 管理 CLI 与 SDK。"
project: flash-dns
type: project
lang: zh-CN
updated: 2026-11-19
---

# flash-dns

`flash-dns` 根据项目标识和命名规则生成 DNS 记录，支持 A、AAAA、CNAME 和 TXT。可以在终端或 CI 中预览、应用 DNS 变更，并删除调用方所拥有的记录。

使用 CLI 可以直接管理 DNS。需要嵌入自动化流程时，可组合 `@flash-dns/core` 和 Cloudflare 适配器。[flash-nexus](/zh/projects/flash-nexus/) 的命名预览也调用这套 DNS 能力。

[GitHub 源码](https://github.com/flash-nexus/flash-dns) · [npm CLI](https://www.npmjs.com/package/flash-dns)

[快速开始](/zh/projects/flash-dns/getting-started) · [架构](/zh/projects/flash-dns/architecture) · [FAQ](/zh/projects/flash-dns/faq)
