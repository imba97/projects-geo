---
title: "synra-core — 快速开始"
description: "用 Synra 插件 CLI 创建、校验和打包原生 Rust/Wasm 插件。"
project: synra-core
type: getting-started
lang: zh-CN
updated: 2026-12-26
---

# synra-core — 快速开始

按[宿主工具链说明](https://github.com/synra-rs/synra#readme)安装匹配版本的 `synra-plugin` CLI 和 Wasm 编译目标。在空工作目录运行

~~~bash
synra-plugin new @acme/native-demo --template native --dir native-demo
cd native-demo
cargo test
synra-plugin build
synra-plugin verify --dir dist
synra-plugin pack --dir dist --out plugin.synra
~~~

将 `plugin.synra` 导入测试宿主前，先核对申请的权限。可以对照 [Starter](https://github.com/synra-rs/synra-plugin-starter) 查看页面与事件的处理方式。

[总览](/zh/projects/synra-core/) · [架构](/zh/projects/synra-core/architecture) · [常见问题](/zh/projects/synra-core/faq) · [源码](https://github.com/synra-rs/synra-core)
