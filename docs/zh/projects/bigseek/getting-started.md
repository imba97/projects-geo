---
title: "bigseek — 快速开始"
description: "bigseek — 将 Markdown 文章放在 posts/，执行 cargo run --release --bin build-index -- --posts-dir ./posts --output ./search.idx --verify 生成并校验二进制索引。"
project: bigseek
type: getting-started
lang: zh-CN
updated: 2026-12-25
---

# bigseek — 快速开始

## 从源码运行

~~~bash
git clone https://github.com/imba97/bigseek.git
cd bigseek
cargo test --workspace
~~~

## 实际用法

将 Markdown 文章放在 `posts/`，执行 `cargo run --release --bin build-index -- --posts-dir ./posts --output ./search.idx --verify` 生成并校验二进制索引。

[源码与说明](https://github.com/imba97/bigseek#readme)

[总览](/zh/projects/bigseek/) · [架构](/zh/projects/bigseek/architecture) · [常见问题](/zh/projects/bigseek/faq)
