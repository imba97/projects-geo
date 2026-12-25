---
title: "bigseek — 架构"
description: "bigseek — Rust 构建器把二元组倒排数据写入二进制索引。浏览器中的 WebAssembly 运行时可以直接查询该文件，避免逐次请求服务器。"
project: bigseek
type: architecture
lang: zh-CN
updated: 2026-12-25
---

# bigseek — 架构

Rust 构建器把二元组倒排数据写入二进制索引。浏览器中的 WebAssembly 运行时可以直接查询该文件，避免逐次请求服务器。

## 数据流

~~~text
Markdown 或 JSON 文档
  ↓
原生分词与索引构建
  ↓
可分发的 search.idx 文件
~~~

[源码与说明](https://github.com/imba97/bigseek#readme)

[总览](/zh/projects/bigseek/) · [快速开始](/zh/projects/bigseek/getting-started) · [常见问题](/zh/projects/bigseek/faq)
