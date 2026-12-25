---
title: "bilibili-toy — 常见问题"
description: "解答充电解锁判断、共享存档模拟和排行榜类型迁移问题。"
project: bilibili-toy
type: faq
lang: zh-CN
updated: 2026-12-25
---

# bilibili-toy — 常见问题

## 充电面板打开后可以直接解锁吗？

不可以。`minPrice` 的单位是分。在用户点击后打开面板，仅当查询或监听结果满足 `status === 'ok'` 且 `data?.unlocked === true` 时放行。

## 如何读写共享存档？

使用 `cloud.getShared(storageId, keys)`、`setShared` 和 `removeShared`。默认模拟将共享存档保存在页面内存中，按用户与存档 ID 隔离。持久化行为需在真实宿主中验证。

## 升级后为什么排行榜类型报错？

0.3.0 的自定义 `RankItem` 和 `MyRankResp` 需要补上 `scoreNote`。没有分数说明时填空字符串。

[总览](/zh/projects/bilibili-toy/) · [快速开始](/zh/projects/bilibili-toy/getting-started) · [架构](/zh/projects/bilibili-toy/architecture) · [源码](https://github.com/imba97/bilibili-toy)
