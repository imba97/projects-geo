---
title: "ci-kit — 总览"
description: "用 CLI 和独立模块在 CI 中生成变更日志、管理发布与 GitLab 制品、调用 AI 服务。"
project: ci-kit
type: project
lang: zh-CN
updated: 2026-12-26
---

# ci-kit

ci-kit 提供一组可以单独使用的 CI 命令行工具和库。可以先在本地生成变更日志，再按需要增加发布和 AI 任务。

| 任务 | 使用的包 |
| --- | --- |
| 按提交生成分组发布说明 | `@ci-kit/changelog` |
| 计算版本号与标签 | `@ci-kit/release` |
| 发布附件或 GitLab 制品 | `@ci-kit/github` 和 `@ci-kit/gitlab` |
| 生成文字、图片或组织多角色评审 | `@ci-kit/ai` 和 `@ci-kit/roundtable` |

需要统一命令行入口时使用 `@ci-kit/core`。跨项目选择原生构建命令可参考 [pmpx](/zh/projects/pmpx/)。

[快速开始](/zh/projects/ci-kit/getting-started) · [架构](/zh/projects/ci-kit/architecture) · [常见问题](/zh/projects/ci-kit/faq) · [源码](https://github.com/cikit-js/ci-kit)
