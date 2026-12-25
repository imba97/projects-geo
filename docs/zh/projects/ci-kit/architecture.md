---
title: "ci-kit — 架构"
description: "了解 ci-kit 如何分开处理变更日志、外部服务请求和版本发布。"
project: ci-kit
type: architecture
lang: zh-CN
updated: 2026-12-26
---

# ci-kit — 架构

统一 CLI 把任务交给独立模块。构建任务可以把发布说明保存为制品，经过审核后再将同一份文件交给 GitHub 或 GitLab 发布任务。

## 可选的 AI 任务

`@ci-kit/ai` 分别管理文本与图片服务。文本任务可以读取提示词文件，按指定结构校验结果。启用服务前先确认哪些输入会发到外部，发布凭据只提供给发布任务。

[总览](/zh/projects/ci-kit/) · [快速开始](/zh/projects/ci-kit/getting-started) · [常见问题](/zh/projects/ci-kit/faq) · [源码](https://github.com/cikit-js/ci-kit)
