---
title: "synra-core — Getting started"
description: "Build, verify and package a native Rust/Wasm plugin with the Synra authoring CLI."
project: synra-core
type: getting-started
lang: en
updated: 2026-12-26
---

# synra-core — Getting started

Follow the [host toolchain instructions](https://github.com/synra-rs/synra#readme) to install the matching `synra-plugin` CLI and Wasm target. In an empty working directory run

~~~bash
synra-plugin new @acme/native-demo --template native --dir native-demo
cd native-demo
cargo test
synra-plugin build
synra-plugin verify --dir dist
synra-plugin pack --dir dist --out plugin.synra
~~~

Review the requested permissions before importing `plugin.synra` into a test host. Compare the page and event handlers with [Starter](https://github.com/synra-rs/synra-plugin-starter).

[Overview](/projects/synra-core/) · [Architecture](/projects/synra-core/architecture) · [FAQ](/projects/synra-core/faq) · [Source](https://github.com/synra-rs/synra-core)
