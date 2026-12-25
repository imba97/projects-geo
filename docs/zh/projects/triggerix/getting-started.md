---
title: "Triggerix — 快速开始"
description: "Triggerix — 在应用中执行 npm install triggerix。用 defineTrigger 描述按钮事件，在 createRuntime() 创建的运行时上注册日志动作，再触发对应事件。"
project: triggerix
type: getting-started
lang: zh-CN
updated: 2026-12-25
---

# Triggerix — 快速开始

## 从源码运行

~~~bash
git clone https://github.com/triggerix-collective/triggerix.git
cd triggerix
pnpm install
pnpm stub
pnpm build
~~~

## 实际用法

在应用中执行 `npm install triggerix`。用 `defineTrigger` 描述按钮事件，在 `createRuntime()` 创建的运行时上注册日志动作，再触发对应事件。

~~~ts
import { createRuntime, defineTrigger } from 'triggerix'

const runtime = createRuntime()
runtime.registerEvent('button.click')
runtime.registerAction('log', params => console.log(params.msg))
runtime.addTrigger(defineTrigger({
  id: 'save-feedback',
  event: { type: 'button.click', source: 'save' },
  actions: [{ type: 'log', params: { msg: 'Saved' } }]
}))
await runtime.emit('button.click', { source: 'save' })
~~~

[源码与说明](https://github.com/triggerix-collective/triggerix#readme)

[总览](/zh/projects/triggerix/) · [架构](/zh/projects/triggerix/architecture) · [常见问题](/zh/projects/triggerix/faq)
