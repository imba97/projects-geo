---
title: "pmpx — FAQ"
description: "Diagnose missing plugins and ambiguous project roots in mixed workspaces."
project: pmpx
type: faq
lang: en
updated: 2026-12-26
---

# pmpx — FAQ

## Why did pmpx return exit code 3?

Check `pmpx plugin ls`, the project markers and the native executable on PATH. Installing pmpx alone leaves the plugin list empty.

## Why did it choose a parent project?

Run `pmpx --no-walk-up --explain install` in the intended directory. Use `-C` to choose a directory, `--plugin pnpm` for a single invocation or `.pmpx.toml` for a project preference.

[Overview](/projects/pmpx/) · [Getting started](/projects/pmpx/getting-started) · [Architecture](/projects/pmpx/architecture) · [Source](https://github.com/pmpx-rs/pmpx)
