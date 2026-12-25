---
title: "ci-kit — FAQ"
description: "Resolve incomplete changelogs and select the smallest ci-kit package for a job."
project: ci-kit
type: faq
lang: en
updated: 2026-12-26
---

# ci-kit — FAQ

## Why are commits missing?

Check the tag names and the runner’s checkout depth. Both endpoints and their intervening history must be present. Compare the range with Git before changing the grouping rules.

## Do I need the entire CLI for release notes?

Use `npx @ci-kit/changelog --from v1.0.4 --out notes.md` with a tag from your project. This runs the standalone generator. No AI provider configuration is needed for this example.

[Overview](/projects/ci-kit/) · [Getting started](/projects/ci-kit/getting-started) · [Architecture](/projects/ci-kit/architecture) · [Source](https://github.com/cikit-js/ci-kit)
