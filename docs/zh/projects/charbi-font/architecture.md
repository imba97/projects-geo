---
title: "charbi-font — 架构"
description: "charbi-font — 扫描器从匹配的文件中收集字符，构建器按字符集裁剪字体，并可将分版本的产物上传到 CDN。"
project: charbi-font
type: architecture
lang: zh-CN
updated: 2026-12-25
---

# charbi-font — 架构

扫描器从匹配的文件中收集字符，构建器按字符集裁剪字体，并可将分版本的产物上传到 CDN。

## 数据流

~~~text
源文件与字体
  ↓
字符收集与子集化
  ↓
各字重的精简字体文件
~~~

[源码与说明](https://github.com/imba97/charbi-font#readme)

[总览](/zh/projects/charbi-font/) · [快速开始](/zh/projects/charbi-font/getting-started) · [常见问题](/zh/projects/charbi-font/faq)
