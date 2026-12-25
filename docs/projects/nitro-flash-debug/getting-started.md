---
title: "Get started with nitro-flash-debug"
description: "Register the Nitro plugin and send request logs to a running Flash Debug server."
project: nitro-flash-debug
type: getting-started
lang: en
updated: 2026-11-19
---

# Get started with nitro-flash-debug

In a Nitro 3 and H3 2 application, install the plugin and a logger:

~~~bash
npm install nitro-flash-debug @flash-debug/logger
~~~

Set `FLASH_DEBUG_BASE_URL` to the address from [Flash Debug](/projects/flash-debug/getting-started). If the ingest API requires a token, set `FLASH_DEBUG_TOKEN` to that value. Register this as a Nitro server plugin:

~~~ts
import { createLogger } from '@flash-debug/logger'
import { createNitroFlashDebugPlugin } from 'nitro-flash-debug'

const logger = createLogger({
  baseUrl: process.env.FLASH_DEBUG_BASE_URL!,
  clientId: 'my-nitro-app',
  source: 'nitro',
  token: process.env.FLASH_DEBUG_TOKEN,
})

export default createNitroFlashDebugPlugin({ logger })
~~~

Trigger a failing response or set `includeSuccessfulResponses: true` to verify logging with a successful request.

[Overview](/projects/nitro-flash-debug/) · [Architecture](/projects/nitro-flash-debug/architecture) · [FAQ](/projects/nitro-flash-debug/faq)
