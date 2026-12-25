---
title: "bilibili-toy — Architecture"
description: "How bilibili-toy dispatches calls to the host, handles synchronous subscriptions and substitutes mock responses."
project: bilibili-toy
type: architecture
lang: en
updated: 2026-12-25
---

# bilibili-toy — Architecture

## Host calls and mocks

A namespace method forwards the call to the corresponding method of `window.toy`. For example, `llm.chat` uses `llmChat`. Check `await toy.isSupport('llmChat')` first.

After `toy.enableMock()`, methods with mock handlers can run locally. The default identity mock cannot issue a real token. The AI mock reports `no_credential` unless you provide a response through `llm.override('chat').mock(...)`. Host readiness and capability checks still require the host.

## Subscription lifetime

`container.onChange`, `container.onClose`, `player.onChange` and `charge.onUnlockChange` return an unsubscribe function synchronously. Store that function and invoke it when the view unmounts. When migrating from older code, remove the `.then(...)` wrapper around `container.onChange`.

[Overview](/projects/bilibili-toy/) · [Getting started](/projects/bilibili-toy/getting-started) · [FAQ](/projects/bilibili-toy/faq) · [Source](https://github.com/imba97/bilibili-toy)
