---
title: "Synra — Architecture"
description: "How Synra splits device connections, native rendering and file storage between the host and plugins."
project: synra
type: architecture
lang: en
updated: 2026-12-26
---

# Synra — Architecture

[Synra Core](/projects/synra-core/architecture) handles discovery, pairing, permissions and transfer tasks. The desktop and Android hosts draw native controls from the plugin view and mediate local OS operations.

## Where files go

A sender addresses the enabled plugin with the same ID on the paired device. The receiver checks its file capability and asks for approval. After verification the host commits a copy to plugin-private storage. Files with identical names remain separate.

The base plugin presents progress, recent tasks and saved files. Restarting clears session history while keeping completed copies. Windows can locate a file and Android can export a copy.

See the [host implementation](https://github.com/synra-rs/synra#readme) for transfer limits and permission rules.

[Overview](/projects/synra/) · [Getting started](/projects/synra/getting-started) · [FAQ](/projects/synra/faq) · [Source](https://github.com/synra-rs/synra)
