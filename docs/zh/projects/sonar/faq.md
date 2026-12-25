---
title: "Sonar — 常见问题"
description: "关于 Sonar 的离线下载、多地址连接与服务器配置二维码。"
project: sonar
type: faq
lang: zh-CN
updated: 2026-12-25
---

# Sonar — 常见问题

## 最近播放过的歌曲可以一直离线听吗？

最近播放过的歌曲可能只在临时缓存里。需要长期保留时，请主动保存，等下载完成后在离线曲库确认。

## 多个服务器地址能合并两个曲库吗？

多个地址用于同一服务器和账号，例如家里的局域网地址与外出时的访问地址，曲库仍是同一个。

## 配置二维码里有什么？

[二维码编码器](https://github.com/imba97/sonar/blob/main/sonar/src/main/ets/sonar/settings/ServerConfigQrCodec.ets)会写入服务器地址、用户名、盐值和认证令牌。请把二维码当作登录凭据，只向可信设备展示。保存密码需要单独选择。

[总览](/zh/projects/sonar/) · [快速开始](/zh/projects/sonar/getting-started) · [架构](/zh/projects/sonar/architecture) · [源码](https://github.com/imba97/sonar)
