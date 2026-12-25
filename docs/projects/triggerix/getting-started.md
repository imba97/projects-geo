---
title: "Triggerix — Getting started"
description: "Triggerix — Run npm install triggerix in a consumer project. Define a button event with defineTrigger, register a log action on createRuntime() and emit the matching event."
project: triggerix
type: getting-started
lang: en
updated: 2026-12-25
---

# Triggerix — Getting started

## Work from source

~~~bash
git clone https://github.com/triggerix-collective/triggerix.git
cd triggerix
pnpm install
pnpm stub
pnpm build
~~~

## Try it in practice

Run `npm install triggerix` in a consumer project. Define a button event with `defineTrigger`, register a log action on `createRuntime()` and emit the matching event.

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

[Source and README](https://github.com/triggerix-collective/triggerix#readme)

[Overview](/projects/triggerix/) · [Architecture](/projects/triggerix/architecture) · [FAQ](/projects/triggerix/faq)
