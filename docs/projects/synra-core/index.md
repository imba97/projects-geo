---
title: "synra-core — Overview"
description: "Rust libraries and tools for Synra hosts, device pairing, file transfers and permissioned Wasm plugins."
project: synra-core
type: project
lang: en
updated: 2026-12-26
---

# synra-core

synra-core provides the Rust runtime shared by [Synra](/projects/synra/) hosts. It manages pairing, permissions, file transfers and Wasm execution. The workspace is under development.

- **Host developers** integrate the workspace libraries or inspect the headless `synra` and `synra-daemon` entry points.
- **Plugin authors** use `synra-plugin-sdk` and the `synra-plugin` CLI. Start with the [authoring guide](https://synra-app.dev/plugins/getting-started).
- **Device users** can [pair devices in the application](/projects/synra/getting-started) without building the kernel.

[Getting started](/projects/synra-core/getting-started) · [Architecture](/projects/synra-core/architecture) · [FAQ](/projects/synra-core/faq) · [Source](https://github.com/synra-rs/synra-core)
