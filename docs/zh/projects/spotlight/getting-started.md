---
title: "Spotlight — 快速开始"
description: "Spotlight — 在 Windows 上使用 Rust 1.88 或更高版本构建。用生成的程序执行 spotlight capture --json，将返回的截图 ID 和坐标映射交给 spotlight show。"
project: spotlight
type: getting-started
lang: zh-CN
updated: 2026-12-25
---

# Spotlight — 快速开始

## 从源码运行

~~~bash
git clone https://github.com/imba97/spotlight.git
cd spotlight
cargo build --release
./target/release/spotlight.exe doctor
~~~

## 实际用法

在 Windows 上使用 Rust 1.88 或更高版本构建。用生成的程序执行 `spotlight capture --json`，将返回的截图 ID 和坐标映射交给 `spotlight show`。

[源码与说明](https://github.com/imba97/spotlight#readme)

[总览](/zh/projects/spotlight/) · [架构](/zh/projects/spotlight/architecture) · [常见问题](/zh/projects/spotlight/faq)
