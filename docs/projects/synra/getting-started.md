---
title: "Synra — Getting started"
description: "Pair two devices and verify a file transfer in the Windows and Android previews."
project: synra
type: getting-started
lang: en
updated: 2026-12-26
---

# Synra — Getting started

## Pair and transfer

1. Open Synra on two devices on a trusted LAN. Select the other device and approve the pairing request there. Pairing works before any plugin is installed.
2. On Windows, review and enable the [base plugin](https://github.com/synra-rs/synra-plugin-synra). Sync it to the Android preview and approve installation on the phone.
3. Select a small test file in Explorer. On the phone, choose the text and file action, select the computer and request the file.
4. Check the request and the progress indicator. Open **My Files** in the plugin to verify the copy. On Android, save it elsewhere if another app needs it.

## Build the desktop preview

Use MSVC and the Windows SDK. Check out [synra-core](https://github.com/synra-rs/synra-core) beside the app at the `core` revision listed in [native-revisions.ps1](https://github.com/synra-rs/synra/blob/main/scripts/native-revisions.ps1). From the application checkout run

~~~powershell
cargo run --locked -p synra-desktop
~~~

See the [Android build instructions](https://github.com/synra-rs/synra/tree/main/android) for the mobile host.

[Overview](/projects/synra/) · [Architecture](/projects/synra/architecture) · [FAQ](/projects/synra/faq) · [Source](https://github.com/synra-rs/synra)
