---
title: "fs-ctx — 架构"
description: "fs-ctx — 两个进程通过上下文名称定位同一份文件状态。双方观察同一上下文时，任意一端的更改都可以同步给另一端。"
project: fs-ctx
type: architecture
lang: zh-CN
updated: 2026-12-25
---

# fs-ctx — 架构

两个进程通过上下文名称定位同一份文件状态。双方观察同一上下文时，任意一端的更改都可以同步给另一端。

## 数据流

~~~text
进程写入数据
  ↓
文件持久化与变更监听
  ↓
另一进程的响应式状态
~~~

[源码与说明](https://github.com/imba97/fs-ctx#readme)

[总览](/zh/projects/fs-ctx/) · [快速开始](/zh/projects/fs-ctx/getting-started) · [常见问题](/zh/projects/fs-ctx/faq)
