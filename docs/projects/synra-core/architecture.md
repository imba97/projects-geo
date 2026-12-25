---
title: "synra-core — Architecture"
description: "Trace a plugin action through a Synra host and the Rust runtime."
project: synra-core
type: architecture
lang: en
updated: 2026-12-26
---

# synra-core — Architecture

## From discovery to execution

1. UDP discovery locates a peer. The receiving device confirms pairing.
2. The host loads a Wasm component and renders its view using platform controls.
3. The runtime checks capabilities and execution budgets. A host adapter performs approved platform operations.
4. Transfer tasks report progress and verify chunks before the receiver can use the file.

See the [capability reference](https://synra-app.dev/reference/capabilities) for host support and [design records](https://github.com/synra-rs/design-docs) for background.

[Overview](/projects/synra-core/) · [Getting started](/projects/synra-core/getting-started) · [FAQ](/projects/synra-core/faq) · [Source](https://github.com/synra-rs/synra-core)
