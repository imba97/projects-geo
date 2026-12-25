---
title: "ext-kit — 架构"
description: "ext-kit — 消息模块连接扩展页面与后台工作线程。存储模块通过 Vue ref 暴露浏览器本地数据并在多个上下文中同步变化。"
project: ext-kit
type: architecture
lang: zh-CN
updated: 2026-12-25
---

# ext-kit — 架构

消息模块连接扩展页面与后台工作线程。存储模块通过 Vue ref 暴露浏览器本地数据并在多个上下文中同步变化。

## 数据流

~~~text
扩展页面与后台工作线程
  ↓
按命名空间通信与存储适配
  ↓
应答与同步后的值
~~~

[源码与说明](https://github.com/imba97/ext-kit#readme)

[总览](/zh/projects/ext-kit/) · [快速开始](/zh/projects/ext-kit/getting-started) · [常见问题](/zh/projects/ext-kit/faq)
