---
title: "Draft Flow — Architecture"
description: "How Draft Flow records evidence, separates writing from review and resumes interrupted runs."
project: draft-flow
type: architecture
lang: en
updated: 2026-12-25
---

# Draft Flow — Architecture

## From evidence to preview

1. Topic selection starts from a project, a blog post or a public GitHub repository URL. Research can draw on README files, docs, tests, code and release notes.
2. The outline links writing goals to source material. Two editorial discussions can contribute suggestions. An independent reviewer checks the draft.
3. The run directory keeps `sources.json`, `outline.json`, `article.md` and `review.json` together. The preview shows how the article and illustrations fit together.
4. After review, a separate delivery operation can create a WeChat draft and record the result in the ledger.

## Resume an interrupted preview

Use `pnpm dev preview --resume out/RUN_DIRECTORY` with the original run directory. The runner validates saved checkpoints and reuses completed stages. A completed or delivered run is protected from overwrite.

[Overview](/projects/draft-flow/) · [Getting started](/projects/draft-flow/getting-started) · [FAQ](/projects/draft-flow/faq) · [Source](https://github.com/imba97/draft-flow)
