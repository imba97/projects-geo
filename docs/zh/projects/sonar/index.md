---
title: "Sonar — 总览"
description: "连接 Navidrome 等自建音乐服务器的鸿蒙播放器，支持离线曲库、统一搜索、多地址选择和故障切换。"
project: sonar
type: project
lang: zh-CN
updated: 2026-12-25
---

# Sonar

Sonar 是一款 HarmonyOS 音乐播放器。登录已有的 Navidrome 或其他兼容 SonicAPI、Subsonic 的服务器后，就可以浏览专辑、搜索歌曲并将音乐下载到设备。

## 在家和外出时怎么用

- 为同一个曲库保存多个地址。网络变化时，Sonar 根据可达性和延迟选择连接地址。
- 在同一页面搜索歌曲和专辑，打开歌曲详情，将想听的歌保留到离线曲库。
- 重新打开应用时恢复队列和播放位置。手动保存的歌曲与自动播放缓存分开管理。

客户端使用 ArkTS 和 ArkUI 开发。首次加载曲库和下载歌曲需要访问兼容的音乐服务器。

[快速开始](/zh/projects/sonar/getting-started) · [架构](/zh/projects/sonar/architecture) · [常见问题](/zh/projects/sonar/faq) · [源码](https://github.com/imba97/sonar)
