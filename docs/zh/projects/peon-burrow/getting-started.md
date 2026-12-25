---
title: "Peon Burrow — 快速开始"
description: "从源码前台运行 IMAP 中继，并让浏览器扩展通过它同步邮件。"
project: peon-burrow
type: getting-started
lang: zh-CN
updated: 2026-12-26
---

# Peon Burrow — 快速开始

先关闭占用同一端口的调试中继。准备好 Rust 和 Cargo 后运行

~~~bash
git clone https://github.com/mail-peon/peon-burrow.git
cd peon-burrow
cargo run -p peon-burrow -- run --foreground
~~~

查看终端显示的监听地址，填入 [Mail Peon 的 IMAP 设置](/zh/projects/mail-peon/getting-started)。默认地址为 `ws://127.0.0.1:41316/`。单独配置邮件服务器后，测试一次同步。按 Ctrl+C 停止前台进程。

[总览](/zh/projects/peon-burrow/) · [架构](/zh/projects/peon-burrow/architecture) · [常见问题](/zh/projects/peon-burrow/faq) · [源码](https://github.com/mail-peon/peon-burrow)
