---
title: "ci-kit — 快速开始"
description: "用两个 Git 标签生成本地变更日志，再接入发布任务。"
project: ci-kit
type: getting-started
lang: zh-CN
updated: 2026-12-26
---

# ci-kit — 快速开始

在包含两个标签和中间提交记录的仓库中运行。把示例标签换成项目的实际版本，并选择未占用的输出路径。

~~~bash
git tag --list
npx @ci-kit/core changelog --from v1.0.4 --to v1.0.5 --out notes.md
~~~

将 `notes.md` 与 `git log --oneline v1.0.4..v1.0.5` 对照。这一步只生成本地文件。发布版本需要另外调用对应平台的发布功能。

[总览](/zh/projects/ci-kit/) · [架构](/zh/projects/ci-kit/architecture) · [常见问题](/zh/projects/ci-kit/faq) · [源码](https://github.com/cikit-js/ci-kit)
