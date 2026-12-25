---
title: "npm-plugin-kit — 架构"
description: "npm-plugin-kit — 宿主 ID 决定安装目录。list() 区分包元数据与工具包的安装记录，方便宿主分别展示。"
project: npm-plugin-kit
type: architecture
lang: zh-CN
updated: 2026-12-25
---

# npm-plugin-kit — 架构

宿主 ID 决定安装目录。`list()` 区分包元数据与工具包的安装记录，方便宿主分别展示。

## 数据流

~~~text
插件包名
  ↓
npm 安装与模块加载
  ↓
供宿主调用的插件导出
~~~

[源码与说明](https://github.com/imba97/npm-plugin-kit#readme)

[总览](/zh/projects/npm-plugin-kit/) · [快速开始](/zh/projects/npm-plugin-kit/getting-started) · [常见问题](/zh/projects/npm-plugin-kit/faq)
