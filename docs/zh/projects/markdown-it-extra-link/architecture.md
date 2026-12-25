---
title: "markdown-it-extra-link — 架构"
description: "markdown-it-extra-link — 0.3.1 使用 magic-mark 解析引用，各链接类型分别确定目标地址与标题。文章链接依据配置的文件匹配规则和路由模板生成。"
project: markdown-it-extra-link
type: architecture
lang: zh-CN
updated: 2026-12-25
---

# markdown-it-extra-link — 架构

0.3.1 使用 magic-mark 解析引用，各链接类型分别确定目标地址与标题。文章链接依据配置的文件匹配规则和路由模板生成。

## 数据流

~~~text
类型化行内引用
  ↓
magic-mark 解析与按类型格式化
  ↓
渲染后的链接
~~~

[源码与说明](https://github.com/imba97/markdown-it-extra-link#readme)

[总览](/zh/projects/markdown-it-extra-link/) · [快速开始](/zh/projects/markdown-it-extra-link/getting-started) · [常见问题](/zh/projects/markdown-it-extra-link/faq)
