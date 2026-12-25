---
title: "stagetty — 快速开始"
description: "stagetty — 在 Node.js 命令行项目运行 pnpm add stagetty。用 runStageCommand 执行构建，并显示阶段标题和滚动日志。"
project: stagetty
type: getting-started
lang: zh-CN
updated: 2026-12-25
---

# stagetty — 快速开始

## 从源码运行

~~~bash
git clone https://github.com/imba97/stagetty.git
cd stagetty
pnpm install
pnpm build
~~~

## 实际用法

在 Node.js 命令行项目运行 `pnpm add stagetty`。用 `runStageCommand` 执行构建，并显示阶段标题和滚动日志。

~~~ts
import { runStageCommand } from 'stagetty'

await runStageCommand('Build', 'pnpm', ['build'], {
  cwd: process.cwd(),
  maxLines: 5
})
~~~

[源码与说明](https://github.com/imba97/stagetty#readme)

[总览](/zh/projects/stagetty/) · [架构](/zh/projects/stagetty/architecture) · [常见问题](/zh/projects/stagetty/faq)
