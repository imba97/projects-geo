---
title: "nano-pastel — Getting started"
description: "nano-pastel — Install nano-pastel, import pastelsFor and compare pastelsFor(['one', 'two']) with the same call using { strategy: 'hash' } as the second argument."
project: nano-pastel
type: getting-started
lang: en
updated: 2026-12-25
---

# nano-pastel — Getting started

## Work from source

~~~bash
git clone https://github.com/imba97/nano-pastel.git
cd nano-pastel
pnpm install
pnpm test
~~~

## Try it in practice

Install `nano-pastel`, import `pastelsFor` and compare `pastelsFor(['one', 'two'])` with the same call using `{ strategy: 'hash' }` as the second argument.

~~~ts
import { pastelsFor } from 'nano-pastel'

const keys = ['design', 'engineering']
const colors = pastelsFor(keys, { strategy: 'hash' })
console.log(colors.design)
~~~

[Source and README](https://github.com/imba97/nano-pastel#readme)

[Overview](/projects/nano-pastel/) · [Architecture](/projects/nano-pastel/architecture) · [FAQ](/projects/nano-pastel/faq)
