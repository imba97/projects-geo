---
title: "Get started with flash-tunnel-docs"
description: "Run the bilingual Flash Nexus documentation site locally."
project: flash-tunnel-docs
type: getting-started
lang: en
updated: 2026-11-19
---

# Get started with flash-tunnel-docs

Install Node.js 22.14 or newer and use the pnpm version declared by the repository.

~~~bash
git clone https://github.com/flash-tunnel/docs.git flash-tunnel-docs
cd flash-tunnel-docs
pnpm install
pnpm dev
~~~

Use the local URL printed by VitePress. Before contributing, run `pnpm check`, `pnpm build`, and `pnpm check:build`.

[Overview](/projects/flash-tunnel-docs/) · [Architecture](/projects/flash-tunnel-docs/architecture) · [FAQ](/projects/flash-tunnel-docs/faq)
