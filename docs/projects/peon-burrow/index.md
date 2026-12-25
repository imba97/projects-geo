---
title: "Peon Burrow — Overview"
description: "A local WebSocket to TCP/TLS relay with IMAP IDLE monitoring for Mail Peon and a standalone Rust CLI."
project: peon-burrow
type: project
lang: en
updated: 2026-12-26
---

# Peon Burrow

Peon Burrow runs a local relay for [Mail Peon](/projects/mail-peon/). The extension connects over WebSocket. Burrow opens the TCP or TLS connection to the IMAP host and can keep an IMAP IDLE listener active.

The Rust executable is named `burrow`. Run it in a terminal for development or manage the service through [Peon Hall](/projects/peon-hall/).

[Getting started](/projects/peon-burrow/getting-started) · [Architecture](/projects/peon-burrow/architecture) · [FAQ](/projects/peon-burrow/faq) · [Source](https://github.com/mail-peon/peon-burrow)
