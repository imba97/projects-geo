---
title: "pmpx — Architecture"
description: "How project markers select a backend before a pmpx plugin runs."
project: pmpx
type: architecture
lang: en
updated: 2026-12-26
---

# pmpx — Architecture

Detection reads installed plugin manifests before loading plugin code. A lockfile or workspace marker carries more weight than a generic manifest. The resolver picks a project family, then a backend within it.

## Command execution

The selected plugin translates the verb and arguments. pmpx launches the native command and returns its exit status. Arguments after `--` pass through, so `pmpx run dev -- --port 3000` forwards the port to the development script.

[Overview](/projects/pmpx/) · [Getting started](/projects/pmpx/getting-started) · [FAQ](/projects/pmpx/faq) · [Source](https://github.com/pmpx-rs/pmpx)
