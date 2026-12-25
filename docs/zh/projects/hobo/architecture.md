---
title: "Hobo — 架构"
description: "区分 Hobo 的本机配置、远端持久设置与临时代理访问。"
project: hobo
type: architecture
lang: zh-CN
updated: 2026-12-26
---

# Hobo — 架构

## 本机配置和部署

`hobo collect` 把本地设置收集到配置档案中，`diff` 用它与已登记的服务器做比较。部署期间，Hobo 在远端用户主目录下运行临时辅助程序。服务器需要 Bash、Git、awk 和 GNU coreutils。

## 会话与代理

SSH 会话期间可以转发密钥代理。网络代理功能把远端端口映射到本地代理，可用 `hobo doctor dev --check-proxy` 检查连通性。

多台电脑间同步配置用 `push` 和 `pull`，更新服务器配置用 `deploy` 或 `sync`。详见[架构图](https://github.com/hobo-rs/design-docs)。

[总览](/zh/projects/hobo/) · [快速开始](/zh/projects/hobo/getting-started) · [常见问题](/zh/projects/hobo/faq) · [源码](https://github.com/hobo-rs/hobo)
