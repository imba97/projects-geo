---
title: "Flash Share — 常见问题"
description: "排查外部无法访问的原因，检查 Flash Share 的文件分享范围。"
project: flash-share
type: faq
lang: zh-CN
updated: 2026-12-26
---

# Flash Share — 常见问题

## 本机能打开，为什么同事打不开？

回环地址只能在本机使用。检查是否指定了 `--no-tunnel`，并确认隧道仍在运行。把公网地址发给同事，传输期间保持本地进程运行。

## 接收人能看到哪些文件？

省略路径时，CLI 选择当前目录。建议准备专门的分享目录并在分享前核对内容。点号开头的文件默认不在列表中显示。敏感文件应直接移出分享目录。

[总览](/zh/projects/flash-share/) · [快速开始](/zh/projects/flash-share/getting-started) · [架构](/zh/projects/flash-share/architecture) · [源码](https://github.com/flash-share/flash-share)
