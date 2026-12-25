---
title: "Peon Burrow — Getting started"
description: "Run a foreground IMAP relay from source and connect the browser extension."
project: peon-burrow
type: getting-started
lang: en
updated: 2026-12-26
---

# Peon Burrow — Getting started

Stop any existing development relay using the same port. With Rust and Cargo installed, run

~~~bash
git clone https://github.com/mail-peon/peon-burrow.git
cd peon-burrow
cargo run -p peon-burrow -- run --foreground
~~~

Check the listener address in the terminal. Enter it in [Mail Peon’s IMAP settings](/projects/mail-peon/getting-started). The default is `ws://127.0.0.1:41316/`. Configure the mail server separately and test a sync. Stop the foreground process with Ctrl+C.

[Overview](/projects/peon-burrow/) · [Architecture](/projects/peon-burrow/architecture) · [FAQ](/projects/peon-burrow/faq) · [Source](https://github.com/mail-peon/peon-burrow)
