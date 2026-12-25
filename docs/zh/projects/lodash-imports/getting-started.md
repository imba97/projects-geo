---
title: "lodash-imports — 快速开始"
description: "lodash-imports — 在已有 unplugin-auto-import 的 Vite 项目中安装开发依赖 lodash-imports，将 LodashImports() 加入 AutoImport 的 imports 数组。"
project: lodash-imports
type: getting-started
lang: zh-CN
updated: 2026-12-25
---

# lodash-imports — 快速开始

## 从源码运行

~~~bash
git clone https://github.com/imba97/lodash-imports.git
cd lodash-imports
pnpm install
pnpm test
~~~

## 实际用法

在已有 unplugin-auto-import 的 Vite 项目中安装开发依赖 `lodash-imports`，将 `LodashImports()` 加入 `AutoImport` 的 `imports` 数组。

~~~ts
import { defineConfig } from 'vite'
import AutoImport from 'unplugin-auto-import/vite'
import LodashImports from 'lodash-imports'

export default defineConfig({
  plugins: [AutoImport({ imports: [LodashImports()] })]
})
~~~

[源码与说明](https://github.com/imba97/lodash-imports#readme)

[总览](/zh/projects/lodash-imports/) · [架构](/zh/projects/lodash-imports/architecture) · [常见问题](/zh/projects/lodash-imports/faq)
