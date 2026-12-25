---
title: "qmd-server — 常见问题"
description: "本地 qmd-server 查询数量限制与健康检查的含义。"
project: qmd-server
type: faq
lang: zh-CN
updated: 2026-12-25
---

# qmd-server — 常见问题

## 一次查询最多返回多少条？

`limit` 默认为 10，适配器将请求数量限制在 100 以内。

## 为什么健康检查正常，搜索却失败？

健康检查返回固定响应。请检查可执行文件位置、运行服务的账号能访问的索引，以及命令是否超时。

[总览](/zh/projects/qmd-server/) · [快速开始](/zh/projects/qmd-server/getting-started) · [架构](/zh/projects/qmd-server/architecture)
