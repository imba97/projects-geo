---
title: "Spotlight — Getting started"
description: "Spotlight — On Windows with Rust 1.88 or newer, run spotlight capture --json with the built executable. Use the returned capture ID and its coordinate mapping for spotlight show."
project: spotlight
type: getting-started
lang: en
updated: 2026-12-25
---

# Spotlight — Getting started

## Work from source

~~~bash
git clone https://github.com/imba97/spotlight.git
cd spotlight
cargo build --release
./target/release/spotlight.exe doctor
~~~

## Try it in practice

On Windows with Rust 1.88 or newer, run `spotlight capture --json` with the built executable. Use the returned capture ID and its coordinate mapping for `spotlight show`.

[Source and README](https://github.com/imba97/spotlight#readme)

[Overview](/projects/spotlight/) · [Architecture](/projects/spotlight/architecture) · [FAQ](/projects/spotlight/faq)
