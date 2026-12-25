---
title: "unplugin-build-stamp — 快速开始"
description: "unplugin-build-stamp — 将 unplugin-build-stamp 添加为开发依赖。在 Vite 中注册 unplugin-build-stamp/vite 的默认导出插件，在关于页展示构建标记。"
project: unplugin-build-stamp
type: getting-started
lang: zh-CN
updated: 2026-12-25
---

# unplugin-build-stamp — 快速开始

## 从源码运行

~~~bash
git clone https://github.com/imba97/unplugin-build-stamp.git
cd unplugin-build-stamp
pnpm install
pnpm test
~~~

## 实际用法

将 `unplugin-build-stamp` 添加为开发依赖。在 Vite 中注册 `unplugin-build-stamp/vite` 的默认导出插件，在关于页展示构建标记。

~~~ts
import { defineConfig } from 'vite'
import buildStamp from 'unplugin-build-stamp/vite'

export default defineConfig({
  plugins: [buildStamp()]
})
~~~

[源码与说明](https://github.com/imba97/unplugin-build-stamp#readme)

[总览](/zh/projects/unplugin-build-stamp/) · [架构](/zh/projects/unplugin-build-stamp/architecture) · [常见问题](/zh/projects/unplugin-build-stamp/faq)
