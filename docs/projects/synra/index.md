---
title: "Synra — Overview"
description: "Pair devices on a trusted LAN and use native plugins to exchange files, send text and control desktop shortcuts."
project: synra
type: project
lang: en
updated: 2026-12-26
---

# Synra

Synra connects devices on a trusted local network. Pair a phone and a computer once, then choose which plugins can exchange data or request input. The current [native application](https://github.com/synra-rs/synra) is in development. The desktop uses Rust and GPUI. Android is a Kotlin and Compose preview.

## What can I do after pairing?

| Task | Plugin | What to check |
| --- | --- | --- |
| Send text or fetch a selected file | [Synra](https://github.com/synra-rs/synra-plugin-synra) | Confirm the receiving device and plugin. |
| Trigger Save or Undo on the computer | [Hotkey](https://github.com/synra-rs/synra-plugin-hotkey) | Focus the target window first. |
| Use the phone as a touchpad | [Touchpad](https://github.com/synra-rs/synra-plugin-touchpad) | Physical pointer control still needs device testing. |
| Build a native plugin | [Starter](https://github.com/synra-rs/synra-plugin-starter) | Match the SDK and host revisions. |

Follow the [device guide](https://synra-app.dev/guide/introduction) or explore the [Rust kernel](/projects/synra-core/).

[Getting started](/projects/synra/getting-started) · [Architecture](/projects/synra/architecture) · [FAQ](/projects/synra/faq) · [Source](https://github.com/synra-rs/synra)
