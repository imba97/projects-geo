---
title: "bilibili-toy — Overview"
description: "Typed access to the Bilibili Toy host SDK, including leaderboards, shared storage, user identity, charging and AI chat."
project: bilibili-toy
type: project
lang: en
updated: 2026-12-25
---

# bilibili-toy

`bilibili-toy` wraps the Bilibili Toy JavaScript SDK in TypeScript. Use it in an existing Toy page for cloud storage, leaderboards, player controls and host events. For a working Vue app, start with [bilibili-toy-starter](/projects/bilibili-toy-starter/).

## What changed in [0.3.0](https://github.com/imba97/bilibili-toy/tree/v0.3.0)?

| API | Use |
| --- | --- |
| `rank.info` and `rank.clear` | Read a board with total participation or clear the current user’s scores on selected boards. |
| `user.identityToken` and `user.tribeeMembership` | Obtain a token for server verification or check membership in a specified community. |
| `charge.getUnlock`, `charge.openPanel` and `charge.onUnlockChange` | Check unlock status, open the charging panel and listen for changes. |
| `llm.chat` | Send messages to the host AI service when supported. |

The 0.2 series introduced shared storage, player controls and input checks. Check the host capability as well as the library version.

[Getting started](/projects/bilibili-toy/getting-started) · [Architecture](/projects/bilibili-toy/architecture) · [FAQ](/projects/bilibili-toy/faq) · [Source](https://github.com/imba97/bilibili-toy)
