---
title: "Hobo — 总览"
description: "在远端 Linux 配置 Git，转发本地 SSH、GPG 代理和网络代理，私钥留在本机。"
project: hobo
type: project
lang: zh-CN
updated: 2026-12-26
---

# Hobo

Hobo 在本机准备远端 Linux 开发环境。它复用 Git 身份配置，按会话转发 SSH 和 GPG 代理，还可以把远端端口接到本地网络代理。私钥留在自己的电脑上。

## 适合哪些场景？

- 刚拿到开发机，先预览需要修改的 Git 设置。
- 通过本地代理认证拉取操作，或为远端提交签名。
- 项目结束后，恢复由 Hobo 管理的配置。

命令行参考 [v0.1.4](https://github.com/hobo-rs/hobo/tree/v0.1.4)，使用编程助手时可查看 [Hobo 技能](https://github.com/hobo-rs/skills)。

[快速开始](/zh/projects/hobo/getting-started) · [架构](/zh/projects/hobo/architecture) · [常见问题](/zh/projects/hobo/faq) · [源码](https://github.com/hobo-rs/hobo)
