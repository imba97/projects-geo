---
title: "unplugin-build-stamp — Getting started"
description: "unplugin-build-stamp — Add unplugin-build-stamp as a development dependency. For Vite, register the default export from unplugin-build-stamp/vite as a plugin and show the stamp on an About screen."
project: unplugin-build-stamp
type: getting-started
lang: en
updated: 2026-12-25
---

# unplugin-build-stamp — Getting started

## Work from source

~~~bash
git clone https://github.com/imba97/unplugin-build-stamp.git
cd unplugin-build-stamp
pnpm install
pnpm test
~~~

## Try it in practice

Add `unplugin-build-stamp` as a development dependency. For Vite, register the default export from `unplugin-build-stamp/vite` as a plugin and show the stamp on an About screen.

~~~ts
import { defineConfig } from 'vite'
import buildStamp from 'unplugin-build-stamp/vite'

export default defineConfig({
  plugins: [buildStamp()]
})
~~~

[Source and README](https://github.com/imba97/unplugin-build-stamp#readme)

[Overview](/projects/unplugin-build-stamp/) · [Architecture](/projects/unplugin-build-stamp/architecture) · [FAQ](/projects/unplugin-build-stamp/faq)
