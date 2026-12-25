---
title: "bilibili-toy-starter — FAQ"
description: "How to preview a Toy, submit updates from Actions and distinguish review from publication."
project: bilibili-toy-starter
type: faq
lang: en
updated: 2026-12-26
---

# bilibili-toy-starter — FAQ

## Why does preview show sample scores?

The starter enables its own mock handlers for both local development and Toy preview links. Check platform scores in the production container.

## Can a tag publish my first Toy?

The [release workflow](https://github.com/imba97/bilibili-toy-starter/blob/main/.github/workflows/release.yaml) updates an existing Toy. For first creation, use the Toy CLI login and preview workflow in the README.

## What happens when I push a version tag?

With repository secrets `TOY_ID` and `TOY_SESSION_TOKEN` configured, a `v*` tag starts tests and a build, then submits the update for platform review. Keep the deployment token in CI. Publication depends on the review result.

## How do I renew a deployment token?

The v1.4.0 workflow uses Toy CLI v0.9.2. After login, run `toy token create <toy-id>` for the same Toy and update the repository secret `TOY_SESSION_TOKEN`. Rotate it before the default 30-day lifetime expires.

[Overview](/projects/bilibili-toy-starter/) · [Getting started](/projects/bilibili-toy-starter/getting-started) · [Architecture](/projects/bilibili-toy-starter/architecture) · [Source](https://github.com/imba97/bilibili-toy-starter)
