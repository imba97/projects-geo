---
title: "uno-colors — Getting started"
description: "uno-colors — Add uno-colors to dev dependencies. In uno.config.ts set theme.colors to unoColors({ primary: '#64cc96' }) and inspect the resulting palette."
project: uno-colors
type: getting-started
lang: en
updated: 2026-12-25
---

# uno-colors — Getting started

## Work from source

~~~bash
git clone https://github.com/imba97/uno-colors.git
cd uno-colors
pnpm install
pnpm test
~~~

## Try it in practice

Add `uno-colors` to dev dependencies. In `uno.config.ts` set `theme.colors` to `unoColors({ primary: '#64cc96' })` and inspect the resulting palette.

~~~ts
import { defineConfig } from 'unocss'
import { unoColors } from 'uno-colors'

export default defineConfig({
  theme: {
    colors: unoColors({ primary: '#64cc96' })
  }
})
~~~

[Source and README](https://github.com/imba97/uno-colors#readme)

[Overview](/projects/uno-colors/) · [Architecture](/projects/uno-colors/architecture) · [FAQ](/projects/uno-colors/faq)
