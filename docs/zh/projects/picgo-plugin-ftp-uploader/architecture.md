---
title: "PicGo FTP uploader — 架构"
description: "PicGo FTP uploader — 选中的配置提供服务器与路径模板。适配器把文件写入 uploadPath，再组合 url 与 path 生成链接。"
project: picgo-plugin-ftp-uploader
type: architecture
lang: zh-CN
updated: 2026-12-25
---

# PicGo FTP uploader — 架构

选中的配置提供服务器与路径模板。适配器把文件写入 `uploadPath`，再组合 `url` 与 `path` 生成链接。

## 数据流

~~~text
PicGo 图片与服务器配置
  ↓
FTP 上传与路径展开
  ↓
图片访问地址
~~~

[源码与说明](https://github.com/imba97/picgo-plugin-ftp-uploader#readme)

[总览](/zh/projects/picgo-plugin-ftp-uploader/) · [快速开始](/zh/projects/picgo-plugin-ftp-uploader/getting-started) · [常见问题](/zh/projects/picgo-plugin-ftp-uploader/faq)
