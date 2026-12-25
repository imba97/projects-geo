---
title: "uni-routefinity — 架构"
description: "uni-routefinity — 路由器在有限的原生页面栈之外记录逻辑路径。当原生栈无法完整表示访问过程时，路由器可根据历史选择回退路径。"
project: uni-routefinity
type: architecture
lang: zh-CN
updated: 2026-12-25
---

# uni-routefinity — 架构

路由器在有限的原生页面栈之外记录逻辑路径。当原生栈无法完整表示访问过程时，路由器可根据历史选择回退路径。

## 数据流

~~~text
导航请求
  ↓
逻辑历史与原生栈策略
  ↓
页面跳转或回退
~~~

[源码与说明](https://github.com/imba97/uni-routefinity#readme)

[总览](/zh/projects/uni-routefinity/) · [快速开始](/zh/projects/uni-routefinity/getting-started) · [常见问题](/zh/projects/uni-routefinity/faq)
