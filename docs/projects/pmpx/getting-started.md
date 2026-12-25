---
title: "pmpx — Getting started"
description: "Install the pnpm backend and inspect how pmpx chooses a package manager."
project: pmpx
type: getting-started
lang: en
updated: 2026-12-26
---

# pmpx — Getting started

With Rust 1.88 or newer and pnpm on your PATH, open a project with `pnpm-lock.yaml` and run

~~~bash
cargo install pmpx
pmpx plugin add pnpm
pmpx plugin ls
pmpx --explain install
~~~

The last command reports the selection without installing dependencies. Confirm pnpm was selected. Run `pmpx install` to install project dependencies. Adding an argument changes the operation. For example, `pmpx install lodash` maps to `pnpm add lodash`.

[Overview](/projects/pmpx/) · [Architecture](/projects/pmpx/architecture) · [FAQ](/projects/pmpx/faq) · [Source](https://github.com/pmpx-rs/pmpx)
