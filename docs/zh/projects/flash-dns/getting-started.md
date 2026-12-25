---
title: "flash-dns 快速开始"
description: "使用 Cloudflare 为项目预览、创建或更新 DNS 记录。"
project: flash-dns
type: getting-started
lang: zh-CN
updated: 2026-11-19
---

# flash-dns 快速开始

使用 Node.js 22.14 或以上版本，设置具有目标 zone 权限的 `CLOUDFLARE_API_TOKEN`。在项目目录保存 `flash-dns.config.json`：

~~~json
{
  "zone": "example.com",
  "project": { "name": "my-app", "id": "ci:my-app" },
  "naming": { "template": "{project}.preview.example.com" },
  "record": { "type": "A", "content": "192.0.2.1" }
}
~~~

将示例域名、主机名模板与文档示例 IP 替换为实际值，同时保持 `project.id` 稳定。

~~~bash
npx flash-dns plan
npx flash-dns ensure
~~~

`plan` 只读取 DNS 并展示计划。`ensure` 可以创建记录，也可以更新归调用方所有的记录。还可以使用 `npx flash-dns init` 生成初始配置。

[总览](/zh/projects/flash-dns/) · [架构](/zh/projects/flash-dns/architecture) · [FAQ](/zh/projects/flash-dns/faq)
