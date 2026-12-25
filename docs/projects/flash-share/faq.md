---
title: "Flash Share — FAQ"
description: "Diagnose missing links and check the scope of a Flash Share session."
project: flash-share
type: faq
lang: en
updated: 2026-12-26
---

# Flash Share — FAQ

## Why can I open a local URL but my colleague cannot?

A loopback address works on the host machine. Check whether `--no-tunnel` was used and whether the tunnel is running. Share the public URL and keep the local process alive during the transfer.

## Which files can people access?

With no path argument the CLI selects the current directory. Start with a dedicated folder and inspect its contents before sharing. Dotfiles are hidden from listings by default. Move sensitive files out of the folder entirely.

[Overview](/projects/flash-share/) · [Getting started](/projects/flash-share/getting-started) · [Architecture](/projects/flash-share/architecture) · [Source](https://github.com/flash-share/flash-share)
