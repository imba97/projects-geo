---
title: "bilibili-toy — 总览"
description: "面向 Bilibili Toy 的 TypeScript SDK，封装排行榜、共享存档、用户身份、充电解锁和 AI 对话。"
project: bilibili-toy
type: project
lang: zh-CN
updated: 2026-12-25
---

# bilibili-toy

`bilibili-toy` 为哔哩哔哩 Toy 官方 JavaScript SDK 提供 TypeScript 封装。已有 Toy 页面可直接接入云存档、排行榜、播放器与宿主事件。想从可运行的 Vue 示例开始，可使用 [bilibili-toy-starter](/zh/projects/bilibili-toy-starter/)。

## [0.3.0](https://github.com/imba97/bilibili-toy/tree/v0.3.0) 增加了哪些方法？

| API | 用途 |
| --- | --- |
| `rank.info`、`rank.clear` | 获取榜单和参与总人数，或清除本人在指定榜位的成绩。 |
| `user.identityToken`、`user.tribeeMembership` | 获取交给服务端验证的身份令牌，或查询指定站点的站友身份。 |
| `charge.getUnlock`、`charge.openPanel`、`charge.onUnlockChange` | 查询解锁状态、打开充电面板、监听解锁变化。 |
| `llm.chat` | 在支持的宿主中发起 AI 对话。 |

0.2 系列已加入共享存档、播放器控制和输入检查。调用新接口时还要确认宿主是否支持。

[快速开始](/zh/projects/bilibili-toy/getting-started) · [架构](/zh/projects/bilibili-toy/architecture) · [常见问题](/zh/projects/bilibili-toy/faq) · [源码](https://github.com/imba97/bilibili-toy)
