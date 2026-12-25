---
title: "ci-kit — 常见问题"
description: "排查变更记录缺失，为独立任务选择合适的 ci-kit 包。"
project: ci-kit
type: faq
lang: zh-CN
updated: 2026-12-26
---

# ci-kit — 常见问题

## 为什么日志漏了部分提交？

检查标签名和 CI 拉取历史的深度。构建目录中需要有两个端点及其间的历史。先用 Git 对照范围，再调整分组规则。

## 只写发布说明也要安装整套 CLI 吗？

把 `npx @ci-kit/changelog --from v1.0.4 --out notes.md` 中的标签替换为项目实际版本，即可单独运行变更日志生成器。这个示例无需配置 AI 服务。

[总览](/zh/projects/ci-kit/) · [快速开始](/zh/projects/ci-kit/getting-started) · [架构](/zh/projects/ci-kit/architecture) · [源码](https://github.com/cikit-js/ci-kit)
