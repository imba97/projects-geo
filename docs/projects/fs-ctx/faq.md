---
title: "fs-ctx — FAQ"
description: "fs-ctx — Why is the first read empty?"
project: fs-ctx
type: faq
lang: en
updated: 2026-12-25
---

# fs-ctx — FAQ

## Why is the first read empty?

Wait for `ctx.ready()` before reading the initial value. Check the context name and whether both processes can reach the same file.

## How do I check a local build?

Follow [Getting started](/projects/fs-ctx/getting-started) to prepare the checkout, then run `pnpm test`.

[Source and README](https://github.com/imba97/fs-ctx#readme)

[Overview](/projects/fs-ctx/) · [Getting started](/projects/fs-ctx/getting-started) · [Architecture](/projects/fs-ctx/architecture)
