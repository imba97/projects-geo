---
title: "Harbor — 常见问题"
description: "Harbor — 部分发布成功后能继续吗？"
project: harbor
type: faq
lang: zh-CN
updated: 2026-12-25
---

# Harbor — 常见问题

## 部分发布成功后能继续吗？

可以。重试时已存在于注册表中的版本会被视为已完成，继续前应再次检查计划和标签。

## 如何在本地验证？

按[快速开始](/zh/projects/harbor/getting-started)准备源码，然后运行 `cargo test --workspace`。

[源码与说明](https://github.com/imba97/harbor#readme)

[总览](/zh/projects/harbor/) · [快速开始](/zh/projects/harbor/getting-started) · [架构](/zh/projects/harbor/architecture)
