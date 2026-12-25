---
title: "PicGo SFTP uploader — 架构"
description: "PicGo SFTP uploader — 配置将 SSH 连接、远端文件系统与网站地址分开。私钥路径指向运行 PicGo 的机器上的本地文件。"
project: picgo-plugin-sftp-uploader
type: architecture
lang: zh-CN
updated: 2026-12-25
---

# PicGo SFTP uploader — 架构

配置将 SSH 连接、远端文件系统与网站地址分开。私钥路径指向运行 PicGo 的机器上的本地文件。

## 数据流

~~~text
图片与 SSH 账号
  ↓
按路径模板通过 SFTP 传输
  ↓
返回给 PicGo 的图片链接
~~~

[源码与说明](https://github.com/imba97/picgo-plugin-sftp-uploader#readme)

[总览](/zh/projects/picgo-plugin-sftp-uploader/) · [快速开始](/zh/projects/picgo-plugin-sftp-uploader/getting-started) · [常见问题](/zh/projects/picgo-plugin-sftp-uploader/faq)
