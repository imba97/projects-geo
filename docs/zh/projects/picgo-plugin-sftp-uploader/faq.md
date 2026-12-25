---
title: "PicGo SFTP uploader — 常见问题"
description: "PicGo SFTP uploader — 哪个字段决定文件写入位置？"
project: picgo-plugin-sftp-uploader
type: faq
lang: zh-CN
updated: 2026-12-25
---

# PicGo SFTP uploader — 常见问题

## 哪个字段决定文件写入位置？

用 `uploadPath` 设置远端文件系统路径，`path` 表示网页访问路径。还需确认 SSH 用户能写入目标目录。

## 如何在本地验证？

按[快速开始](/zh/projects/picgo-plugin-sftp-uploader/getting-started)准备源码，然后运行 `pnpm build`。

[源码与说明](https://github.com/imba97/picgo-plugin-sftp-uploader#readme)

[总览](/zh/projects/picgo-plugin-sftp-uploader/) · [快速开始](/zh/projects/picgo-plugin-sftp-uploader/getting-started) · [架构](/zh/projects/picgo-plugin-sftp-uploader/architecture)
