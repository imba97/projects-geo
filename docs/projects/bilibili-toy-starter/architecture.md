---
title: "bilibili-toy-starter — Architecture"
description: "How the starter connects Vue routes, mock data, Toy cloud saves and leaderboard updates."
project: bilibili-toy-starter
type: architecture
lang: en
updated: 2026-12-26
---

# bilibili-toy-starter — Architecture

`src/pages/` contains the check-in, leaderboard and About views. Composables manage login, daily check-ins and ranking queries.

1. Wait for the user to log in before reading their record.
2. Read the cumulative count from `ci_total` in the user’s cloud storage.
3. On a valid check-in, update the saved count and submit the score to the leaderboard.

The handlers in `src/mock/` provide browser data during development and previews. In the production container the same views call the Toy platform. Hiding your own entry changes a display preference while keeping the platform score.

`useRankStore` tracks entries and the total participant count. `CheckinShare.vue` uses `src/composables/checkinCard.ts` to render an image, then chooses native sharing or image saving for the current host.

[Overview](/projects/bilibili-toy-starter/) · [Getting started](/projects/bilibili-toy-starter/getting-started) · [FAQ](/projects/bilibili-toy-starter/faq) · [Source](https://github.com/imba97/bilibili-toy-starter)
