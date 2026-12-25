---
title: "Draft Flow — 常见问题"
description: "关于 Draft Flow 入稿与发布、跳过讨论和审核未通过后的处理。"
project: draft-flow
type: faq
lang: zh-CN
updated: 2026-12-25
---

# Draft Flow — 常见问题

## 台账中有记录就代表已发布吗？

入稿日期记录的是创建微信草稿的时间。作者另行决定是否发布。当前流程尚未支持更新微信中已有的原稿。

## 可以跳过讨论吗？

预览时加 `--no-roundtable` 可以跳过两场讨论，独立审核仍会执行。

## 审核没有通过怎么办？

查看 `review.json` 和本地预览。审核未通过时命令以非零状态退出，文件仍然保留。缺少核心依据时，请先补充资料，再发起新任务。

[总览](/zh/projects/draft-flow/) · [快速开始](/zh/projects/draft-flow/getting-started) · [架构](/zh/projects/draft-flow/architecture) · [源码](https://github.com/imba97/draft-flow)
