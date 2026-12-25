---
title: "lodash-imports — 架构"
description: "lodash-imports — 该包提供标识符到模块的映射，自动导入插件在构建时据此为使用到的名称插入导入语句。"
project: lodash-imports
type: architecture
lang: zh-CN
updated: 2026-12-25
---

# lodash-imports — 架构

该包提供标识符到模块的映射，自动导入插件在构建时据此为使用到的名称插入导入语句。

## 数据流

~~~text
Lodash API 名称
  ↓
自动导入配置与源码转换
  ↓
编译模块中的导入语句
~~~

[源码与说明](https://github.com/imba97/lodash-imports#readme)

[总览](/zh/projects/lodash-imports/) · [快速开始](/zh/projects/lodash-imports/getting-started) · [常见问题](/zh/projects/lodash-imports/faq)
