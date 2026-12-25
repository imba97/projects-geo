---
title: "stagetty — Getting started"
description: "stagetty — Run pnpm add stagetty in a Node.js CLI project. Use runStageCommand to run a build with a stage title and a rolling view of its output."
project: stagetty
type: getting-started
lang: en
updated: 2026-12-25
---

# stagetty — Getting started

## Work from source

~~~bash
git clone https://github.com/imba97/stagetty.git
cd stagetty
pnpm install
pnpm build
~~~

## Try it in practice

Run `pnpm add stagetty` in a Node.js CLI project. Use `runStageCommand` to run a build with a stage title and a rolling view of its output.

~~~ts
import { runStageCommand } from 'stagetty'

await runStageCommand('Build', 'pnpm', ['build'], {
  cwd: process.cwd(),
  maxLines: 5
})
~~~

[Source and README](https://github.com/imba97/stagetty#readme)

[Overview](/projects/stagetty/) · [Architecture](/projects/stagetty/architecture) · [FAQ](/projects/stagetty/faq)
