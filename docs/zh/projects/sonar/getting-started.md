---
title: "Sonar — 快速开始"
description: "使用 DevEco Studio 构建 Sonar，连接 Navidrome 账号并验证离线播放。"
project: sonar
type: getting-started
lang: zh-CN
updated: 2026-12-25
---

# Sonar — 快速开始

## 构建鸿蒙应用

~~~bash
git clone https://github.com/imba97/sonar.git
cd sonar
~~~

用安装了 HarmonyOS SDK 的 DevEco Studio 打开目录。项目使用 HarmonyOS 6.1.1。同步依赖后，在 IDE 中用自己的证书、描述文件和密钥库完成本地签名配置。请勿将签名文件和密码提交到仓库。

## 连接并验证

1. 在真机或模拟器运行应用，填写服务器基础地址与账号信息。首次连接先使用一个可访问的地址。
2. 搜索一首服务器中已有的歌并播放。如果同一台服务器还有其他入口，再添加备用地址。
3. 从歌曲详情保存歌曲，等待下载完成。断网后从离线曲库播放该歌曲。

[总览](/zh/projects/sonar/) · [架构](/zh/projects/sonar/architecture) · [常见问题](/zh/projects/sonar/faq) · [源码](https://github.com/imba97/sonar)
