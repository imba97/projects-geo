---
title: "Peon Burrow — FAQ"
description: "Choose between the extension’s debug relay and the Rust service and diagnose a refused connection."
project: peon-burrow
type: faq
lang: en
updated: 2026-12-26
---

# Peon Burrow — FAQ

## Do I run both relays?

Choose one. `pnpm relay` runs the TypeScript development script in the extension checkout. Burrow runs separately and supports service installation. Starting both on the same address causes a port conflict.

## Why does the extension report a refused connection?

Compare the actual listening port with the extension setting. For an installed CLI run `burrow status` and `burrow doctor`. Once the local connection works, check the IMAP hostname and TLS settings.

[Overview](/projects/peon-burrow/) · [Getting started](/projects/peon-burrow/getting-started) · [Architecture](/projects/peon-burrow/architecture) · [Source](https://github.com/mail-peon/peon-burrow)
