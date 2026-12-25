---
title: "bilibili-toy — 架构"
description: "bilibili-toy 如何转发宿主调用、处理同步订阅和替换模拟响应。"
project: bilibili-toy
type: architecture
lang: zh-CN
updated: 2026-12-25
---

# bilibili-toy — 架构

## 宿主调用与模拟

命名空间方法将调用转发给 `window.toy` 对应的方法。例如 `llm.chat` 对应 `llmChat`，调用前先通过 `await toy.isSupport('llmChat')` 检查支持情况。

启用 `toy.enableMock()` 后，有模拟处理器的方法可以在本地运行。默认身份模拟无法签发真实令牌。AI 模拟默认返回 `no_credential` 错误，可通过 `llm.override('chat').mock(...)` 提供测试响应。宿主就绪与能力探测仍依赖实际宿主。

## 订阅生命周期

`container.onChange`、`container.onClose`、`player.onChange` 和 `charge.onUnlockChange` 都同步返回取消函数。保存该函数，在界面卸载时调用。迁移旧代码时，去掉 `container.onChange` 外层的 `.then(...)`。

[总览](/zh/projects/bilibili-toy/) · [快速开始](/zh/projects/bilibili-toy/getting-started) · [常见问题](/zh/projects/bilibili-toy/faq) · [源码](https://github.com/imba97/bilibili-toy)
