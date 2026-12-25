---
title: "Peon Hall — Architecture"
description: "How a Tauri desktop client monitors and manages the Burrow service."
project: peon-hall
type: architecture
lang: en
updated: 2026-12-26
---

# Peon Hall — Architecture

The Vue interface shows status, version, port and diagnostics. Tauri queries Burrow over a local control channel such as a named pipe, Unix socket or loopback connection.

Service changes use the bundled Burrow binary. Its `service` subcommands handle registration, requesting elevation when needed. Mail traffic goes through [Burrow](/projects/peon-burrow/architecture) independently of the GUI.

[Overview](/projects/peon-hall/) · [Getting started](/projects/peon-hall/getting-started) · [FAQ](/projects/peon-hall/faq) · [Source](https://github.com/mail-peon/peon-hall)
