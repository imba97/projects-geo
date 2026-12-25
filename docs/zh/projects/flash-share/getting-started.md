---
title: "Flash Share — 快速开始"
description: "先在本机浏览器检查文件，再生成公开分享链接。"
project: flash-share
type: getting-started
lang: zh-CN
updated: 2026-12-26
---

# Flash Share — 快速开始

准备 Node.js 22.14 或更高版本和 pnpm。在含有测试 PDF 的目录里运行

~~~bash
pnpm add -g flash-share
flash-share ./report.pdf --no-tunnel
~~~

打开终端输出的本地地址，检查文件名、预览和下载结果，然后停止进程。确认可以对外分享时，运行 `flash-share ./report.pdf`，把生成的链接发给指定接收人。

分享目录时，显式传入目录路径。使用 `--token <token>` 要求访问口令。仅在需要接收上传时开启 `--write`。

[总览](/zh/projects/flash-share/) · [架构](/zh/projects/flash-share/architecture) · [常见问题](/zh/projects/flash-share/faq) · [源码](https://github.com/flash-share/flash-share)
