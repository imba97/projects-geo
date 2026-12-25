---
title: "qmd-server — 快速开始"
description: "在已有的本地 qmd-server 实例上检查服务响应和关键词查询。"
project: qmd-server
type: getting-started
lang: zh-CN
updated: 2026-12-25
---

# qmd-server — 快速开始

以下步骤要求已有本地实例，并已配置 qmd 可执行文件和索引。当前没有可核验的公开克隆步骤。默认端口为 3000。

~~~bash
curl "http://127.0.0.1:3000/health"
curl "http://127.0.0.1:3000/simple?q=example&limit=5"
~~~

将示例词替换为索引中存在的关键词。健康检查有响应仅说明 HTTP 服务可访问，还需执行查询以验证 qmd 进程。

[总览](/zh/projects/qmd-server/) · [架构](/zh/projects/qmd-server/architecture) · [常见问题](/zh/projects/qmd-server/faq)
