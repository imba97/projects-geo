---
title: "synra-core — FAQ"
description: "Check version compatibility and diagnose a plugin that builds but fails on a host."
project: synra-core
type: faq
lang: en
updated: 2026-12-26
---

# synra-core — FAQ

## Why does the host reject a valid package?

Verification checks the package. A host also checks the supported contract, permissions and available adapters. Compare the SDK, CLI and host revisions with the [compatibility notes](https://github.com/synra-rs/synra-core/blob/main/STABILITY.md).

## Can I reuse a Web plugin?

Native plugins expose views through Rust/Wasm. Rebuild the interaction with [Starter](https://github.com/synra-rs/synra-plugin-starter). The current renderer does not inject `window.synra`.

[Overview](/projects/synra-core/) · [Getting started](/projects/synra-core/getting-started) · [Architecture](/projects/synra-core/architecture) · [Source](https://github.com/synra-rs/synra-core)
