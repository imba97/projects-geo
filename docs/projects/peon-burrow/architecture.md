---
title: "Peon Burrow — Architecture"
description: "Follow an IMAP request from a browser extension through the Rust relay to the mail server."
project: peon-burrow
type: architecture
lang: en
updated: 2026-12-26
---

# Peon Burrow — Architecture

1. The extension opens a WebSocket to the loopback listener.
2. The relay checks access rules, connects to the target and moves bytes in both directions with backpressure.
3. An optional IDLE watcher keeps a mailbox connection open for notifications.

The management channel exposes service status and diagnostics to [Peon Hall](/projects/peon-hall/). The relay, IPC and service crates have separate [stability notes](https://github.com/mail-peon/peon-burrow/blob/main/STABILITY.md).

[Overview](/projects/peon-burrow/) · [Getting started](/projects/peon-burrow/getting-started) · [FAQ](/projects/peon-burrow/faq) · [Source](https://github.com/mail-peon/peon-burrow)
