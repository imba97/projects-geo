---
title: "Draft Flow — 架构"
description: "Draft Flow 如何记录来源、分离撰稿与审核，并从检查点继续运行。"
project: draft-flow
type: architecture
lang: zh-CN
updated: 2026-12-25
---

# Draft Flow — 架构

## 从查证到预览

1. 选题可以来自项目、博客或公开 GitHub 仓库链接。查证时可读取 README、文档、测试、源码与发布记录。
2. 大纲将写作目标与材料对应起来。两场编辑讨论提供建议，独立审核环节检查稿件。
3. 本次输出目录保存 `sources.json`、`outline.json`、`article.md` 和 `review.json`。预览页将正文和配图放在一起展示。
4. 审核通过后，可以单独执行投递，创建公众号草稿并将结果记录到台账。

## 中断后如何继续

将 `pnpm dev preview --resume out/RUN_DIRECTORY` 中的路径替换为原任务目录。程序校验已保存的检查点并复用完成的阶段。已完成审核排版或有投递记录的目录受覆盖保护。

[总览](/zh/projects/draft-flow/) · [快速开始](/zh/projects/draft-flow/getting-started) · [常见问题](/zh/projects/draft-flow/faq) · [源码](https://github.com/imba97/draft-flow)
