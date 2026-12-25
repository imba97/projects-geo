---
title: "Spotlight — 架构"
description: "Spotlight — 遮罩压暗目标周围的屏幕，高亮区域允许点击穿透到下方应用。场景文件可以描述多个引导步骤。"
project: spotlight
type: architecture
lang: zh-CN
updated: 2026-12-25
---

# Spotlight — 架构

遮罩压暗目标周围的屏幕，高亮区域允许点击穿透到下方应用。场景文件可以描述多个引导步骤。

## 数据流

~~~text
截图 ID 和矩形坐标
  ↓
原生遮罩与步骤控制
  ↓
带可点击目标的高亮提示
~~~

## 本地开发中，尚未发布

自定义 `buttons` 可指定标签、返回值和动作。原型通过 `status.last_action` 提供最近一次操作结果。

[源码与说明](https://github.com/imba97/spotlight#readme)

[总览](/zh/projects/spotlight/) · [快速开始](/zh/projects/spotlight/getting-started) · [常见问题](/zh/projects/spotlight/faq)
