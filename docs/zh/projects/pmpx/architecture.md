---
title: "pmpx — 架构"
description: "了解 pmpx 如何根据项目标记选择插件并执行原生命令。"
project: pmpx
type: architecture
lang: zh-CN
updated: 2026-12-26
---

# pmpx — 架构

检测阶段先读取已安装插件的清单，无需加载插件代码。锁文件和工作区标记的权重高于通用清单。解析器先判断项目所属生态，再在其中选择具体工具。

## 执行命令

选中的插件翻译操作名和参数。pmpx 启动原生命令并返回它的退出码。`--` 后的内容原样传递，例如 `pmpx run dev -- --port 3000` 会把端口传给开发脚本。

[总览](/zh/projects/pmpx/) · [快速开始](/zh/projects/pmpx/getting-started) · [常见问题](/zh/projects/pmpx/faq) · [源码](https://github.com/pmpx-rs/pmpx)
