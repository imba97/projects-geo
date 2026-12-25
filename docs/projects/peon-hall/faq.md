---
title: "Peon Hall — FAQ"
description: "Diagnose a missing sidecar or a relay that remains active after closing the GUI."
project: peon-hall
type: faq
lang: en
updated: 2026-12-26
---

# Peon Hall — FAQ

## Why does the web preview lack service controls?

`pnpm dev` starts the frontend. Use `pnpm tauri dev` for native operations. If the sidecar is missing, rebuild Burrow and repeat the platform-specific sync step.

## Does closing the window stop the relay?

An installed service has its own lifecycle. Use the stop control and confirm the reported state. Check autostart separately if it returns after login.

[Overview](/projects/peon-hall/) · [Getting started](/projects/peon-hall/getting-started) · [Architecture](/projects/peon-hall/architecture) · [Source](https://github.com/mail-peon/peon-hall)
