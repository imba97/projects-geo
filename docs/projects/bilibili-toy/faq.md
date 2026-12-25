---
title: "bilibili-toy — FAQ"
description: "Frequently asked questions about charging, shared storage and leaderboard compatibility in bilibili-toy."
project: bilibili-toy
type: faq
lang: en
updated: 2026-12-25
---

# bilibili-toy — FAQ

## Does opening the charging panel mean content is unlocked?

No. The amount in `minPrice` is measured in fen. Open the panel from a user interaction and wait for a query or change event with `status === 'ok'` and `data?.unlocked === true` before granting access.

## How do shared saves work?

Use `cloud.getShared(storageId, keys)`, `setShared` and `removeShared`. The default mock isolates shared saves by user and storage ID in page memory. Test persistence in the real host.

## Why did a score type stop compiling?

In 0.3.0, custom `RankItem` and `MyRankResp` values need `scoreNote`. Use an empty string when there is no note.

[Overview](/projects/bilibili-toy/) · [Getting started](/projects/bilibili-toy/getting-started) · [Architecture](/projects/bilibili-toy/architecture) · [Source](https://github.com/imba97/bilibili-toy)
