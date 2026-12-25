---
title: "h2l-ranking-web — 架构"
description: "h2l-ranking-web — 应用围绕 Vue 组件 处理图片输入和拖动事件。IndexedDB 与 localStorage 保存当前浏览器中的数据。"
project: h2l-ranking-web
type: architecture
lang: zh-CN
updated: 2026-12-25
---

# h2l-ranking-web — 架构

应用围绕 [Vue 组件](/zh/projects/h2l-ranking/) 处理图片输入和拖动事件。IndexedDB 与 localStorage 保存当前浏览器中的数据。

## 数据流

~~~text
本地图片或网址
  ↓
基于 h2l-ranking 的拖拽面板
  ↓
在浏览器中保存分级结果
~~~

[源码与说明](https://github.com/imba97/h2l-ranking-web#readme)

[总览](/zh/projects/h2l-ranking-web/) · [快速开始](/zh/projects/h2l-ranking-web/getting-started) · [常见问题](/zh/projects/h2l-ranking-web/faq)
