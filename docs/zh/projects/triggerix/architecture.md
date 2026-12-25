---
title: "Triggerix — 架构"
description: "Triggerix — @triggerix/schema 构建规则，校验器检查规则结构。运行时匹配事件、判断条件，再通过注册表找到动作实现。"
project: triggerix
type: architecture
lang: zh-CN
updated: 2026-12-25
---

# Triggerix — 架构

`@triggerix/schema` 构建规则，校验器检查规则结构。运行时匹配事件、判断条件，再通过注册表找到动作实现。

## 数据流

~~~text
事件、条件与动作
  ↓
校验规则并分发事件
  ↓
调用注册的动作
~~~

[源码与说明](https://github.com/triggerix-collective/triggerix#readme)

[总览](/zh/projects/triggerix/) · [快速开始](/zh/projects/triggerix/getting-started) · [常见问题](/zh/projects/triggerix/faq)
