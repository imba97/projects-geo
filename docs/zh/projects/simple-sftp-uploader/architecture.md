---
title: "simple-sftp-uploader — 架构"
description: "simple-sftp-uploader — 打包工具先写入输出目录，适配器再传输文件。各构建工具的入口将自身生命周期连接到共享上传逻辑。"
project: simple-sftp-uploader
type: architecture
lang: zh-CN
updated: 2026-12-25
---

# simple-sftp-uploader — 架构

打包工具先写入输出目录，适配器再传输文件。各构建工具的入口将自身生命周期连接到共享上传逻辑。

## 数据流

~~~text
构建产物与部署配置
  ↓
构建钩子与 SFTP 客户端
  ↓
远端服务器文件
~~~

[源码与说明](https://github.com/imba97/simple-sftp-uploader#readme)

[总览](/zh/projects/simple-sftp-uploader/) · [快速开始](/zh/projects/simple-sftp-uploader/getting-started) · [常见问题](/zh/projects/simple-sftp-uploader/faq)
