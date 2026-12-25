---
title: "Sonar — 架构"
description: "Sonar 如何选择服务器地址、按账号隔离缓存并恢复播放状态。"
project: sonar
type: architecture
lang: zh-CN
updated: 2026-12-25
---

# Sonar — 架构

## 从搜索结果到播放

ArkUI 搜索页汇集歌曲与专辑查询，协议层通过当前可用的地址发送请求。同一个曲库在家中可以使用局域网地址，外出时可以切换到另一个可访问的入口。

播放器记录队列条目、进度和播放模式。网络变化时可以通过可用线路重试。切换地址时会保留暂停状态。

## 本地数据

媒体缓存按服务器与账号隔离。自动缓存达到上限后可以回收文件，用户主动保留的离线歌曲则独立存放。离线曲库在加入播放队列前会检查文件是否仍可用。

[服务器地址处理](https://github.com/imba97/sonar/blob/main/sonar/src/main/ets/sonar/network/api/ServerAddresses.ets) · [离线曲库](https://github.com/imba97/sonar/blob/main/sonar/src/main/ets/sonar/pages/OfflineSongsPage.ets)

[总览](/zh/projects/sonar/) · [快速开始](/zh/projects/sonar/getting-started) · [常见问题](/zh/projects/sonar/faq) · [源码](https://github.com/imba97/sonar)
