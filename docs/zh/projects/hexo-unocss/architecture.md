---
title: "hexo-unocss — 架构"
description: "hexo-unocss — 插件把 Hexo 的渲染流程与 UnoCSS 连接起来，根据文章标记中使用的类名生成对应样式。"
project: hexo-unocss
type: architecture
lang: zh-CN
updated: 2026-12-25
---

# hexo-unocss — 架构

插件把 Hexo 的渲染流程与 UnoCSS 连接起来，根据文章标记中使用的类名生成对应样式。

## 数据流

~~~text
Hexo 文章标记
  ↓
建站时集成 UnoCSS
  ↓
文章中使用的原子样式
~~~

[源码与说明](https://github.com/imba97/hexo-unocss#readme)

[总览](/zh/projects/hexo-unocss/) · [快速开始](/zh/projects/hexo-unocss/getting-started) · [常见问题](/zh/projects/hexo-unocss/faq)
