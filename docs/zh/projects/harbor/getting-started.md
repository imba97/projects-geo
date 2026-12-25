---
title: "Harbor — 快速开始"
description: "Harbor — 通过 cargo install harbor --locked 安装。在 Cargo 工作区根目录运行 cargo harbor plan，检查发布顺序，期间不会上传任何包。"
project: harbor
type: getting-started
lang: zh-CN
updated: 2026-12-25
---

# Harbor — 快速开始

## 从源码运行

~~~bash
git clone https://github.com/imba97/harbor.git
cd harbor
cargo test --workspace
~~~

## 实际用法

通过 `cargo install harbor --locked` 安装。在 Cargo 工作区根目录运行 `cargo harbor plan`，检查发布顺序，期间不会上传任何包。

[源码与说明](https://github.com/imba97/harbor#readme)

[总览](/zh/projects/harbor/) · [架构](/zh/projects/harbor/architecture) · [常见问题](/zh/projects/harbor/faq)
