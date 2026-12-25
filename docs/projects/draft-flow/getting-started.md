---
title: "Draft Flow — Getting started"
description: "Check Draft Flow without credentials, then optionally generate a local article preview with a text model."
project: draft-flow
type: getting-started
lang: en
updated: 2026-12-25
---

# Draft Flow — Getting started

## Check the checkout

Use Node.js 22.14 or later and the pnpm version pinned in the project.

~~~bash
git clone https://github.com/imba97/draft-flow.git
cd draft-flow
pnpm install --frozen-lockfile
pnpm check
pnpm dev --help
~~~

The checks run TypeScript, ESLint and Vitest without real service credentials.

## Optional model-backed preview

Set `AI_TEXT_PROVIDER`, `AI_TEXT_MODEL` and `AI_API_KEY` in the local `.env.ai` file. The preview sends source excerpts, instructions and article text to the configured model and may incur charges. Use public material.

~~~bash
pnpm dev doctor ai
pnpm dev preview --topic flash-debug
~~~

The doctor checks for missing values locally. The preview command prints the path to `preview.html` under `out/`. Open it to inspect the article, discussions and review. This command leaves the article on your machine without submitting a WeChat draft.

[Overview](/projects/draft-flow/) · [Architecture](/projects/draft-flow/architecture) · [FAQ](/projects/draft-flow/faq) · [Source](https://github.com/imba97/draft-flow)
