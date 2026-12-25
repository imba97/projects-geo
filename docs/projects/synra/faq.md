---
title: "Synra — FAQ"
description: "Diagnose plugin availability and distinguish current Synra hosts from older web clients."
project: synra
type: faq
lang: en
updated: 2026-12-26
---

# Synra — FAQ

## The device is paired. Why is the action unavailable?

Check whether the same plugin is installed and enabled on both ends. Review its capabilities. A timeout leaves the remote state unknown. For Hotkey, also check the foreground window and the target app’s privileges.

## Which repository should I use?

Start with the [native host](https://github.com/synra-rs/synra). The [Vue/Electron project](https://github.com/synra-app/synra) describes an earlier implementation. The [Tauri client](https://github.com/synra-rs/synra-app) and [JavaScript packages](https://github.com/synra-rs/synra-js) are marked unmaintained. New plugins use the [Rust/Wasm toolchain](/projects/synra-core/getting-started).

## Can I use an untrusted network?

Keep devices on a trusted LAN. The current host documents protected attachment transfers separately from text and plugin synchronization. Pairing alone provides no general guarantee of encrypted traffic.

[Overview](/projects/synra/) · [Getting started](/projects/synra/getting-started) · [Architecture](/projects/synra/architecture) · [Source](https://github.com/synra-rs/synra)
