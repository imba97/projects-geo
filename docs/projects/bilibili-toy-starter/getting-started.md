---
title: "bilibili-toy-starter — Getting started"
description: "Run the Bilibili Toy check-in example locally and verify the production build."
project: bilibili-toy-starter
type: getting-started
lang: en
updated: 2026-12-26
---

# bilibili-toy-starter — Getting started

Use Node.js 22.13 or later in the 22.x line, 24.x, or 26 and above. Use the pnpm version listed in `package.json`.

~~~bash
git clone https://github.com/imba97/bilibili-toy-starter.git
cd bilibili-toy-starter
pnpm install
pnpm dev
~~~

Open the Vite URL, normally `http://localhost:5173`. Log in with the demo user, check in and open the leaderboard. Reload the page to verify local state.

## Check the application

~~~bash
pnpm check
pnpm test
pnpm build
~~~

These commands produce a local `dist/` directory. Review submission is a separate operation.

## Check sharing and preview an update

After checking in, open the share card and verify its date and total. Web and preview sessions can save the image. The production Bilibili app opens the native share panel.

Update an existing CLI with `toy upgrade`. For a new Toy, use `pnpm toy:login` and `pnpm toy:publish`. For an existing Toy run `pnpm toy:update <id>` with its ID and inspect the returned `preview_url`.

[Overview](/projects/bilibili-toy-starter/) · [Architecture](/projects/bilibili-toy-starter/architecture) · [FAQ](/projects/bilibili-toy-starter/faq) · [Source](https://github.com/imba97/bilibili-toy-starter)
